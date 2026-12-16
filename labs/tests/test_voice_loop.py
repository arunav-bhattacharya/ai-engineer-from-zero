# tests/test_voice_loop.py
"""The voice agent pays only what the caller said and confirmed. No speech model, no language model, no sound."""
import json
from types import SimpleNamespace as NS

import numpy as np
import pytest

from w11 import voice_errors
from w11.voice_interrupt import FRAME, end_of_turn, interruption, played
from w11.voice_loop import VoiceAgent
from w11.voice_values import amount, bill, is_yes, say_amount, say_digits


def wants(bill_id, usd):
    """A model that always asks for the same payment, also when the caller said something else."""
    call = NS(type="tool_use", id="t1", name="request_payment", input={"bill": bill_id, "amount_usd": usd})
    return lambda messages: NS(content=[call], stop_reason="tool_use")


def say(agent, text, heard_to_the_end=True):
    phrases = agent.turn(text)
    agent.spoken(len(phrases) if heard_to_the_end else 1)
    return " ".join(phrases)


@pytest.mark.parametrize("text, cents", [
    ("I want to pay $41.75 on bill 1002.", 4175), ("pay 41 dollars and 75 cents", 4175), ("The amount is 41.75.", 4175),
    ("pay one hundred two dollars and twenty cents", 10220), ("pay $1,456 now", 145600),
    ("I want to pay $14.01976.", None), ("I want to pay for the E56", None)])
def test_an_amount_is_read_or_refused(text, cents):
    assert amount(text) == cents


@pytest.mark.parametrize("text, number", [
    ("on bill 1002.", "1002"), ("on bill 1-0-0-2.", "1002"), ("on bill 2.144", "2144"), ("on Bill 9 8 5 8.", "9858"),
    ("the bill is one zero zero two", "1002"), ("on bill 691.", None), ("on bill 9A58.", None), ("on bill 985 aid.", None)])
def test_a_bill_number_has_four_digits_or_is_refused(text, number):
    assert bill(text) == number


def test_four_digits_are_enough_only_when_the_agent_asked():
    assert bill("No, the pin is 7405.") is None
    assert bill("No, the pin is 7-4-0-5.", asked=True) == "7405"
    assert bill("The amount is $7405.", asked=True) is None


def test_only_a_plain_yes_is_a_yes():
    assert all(is_yes(t) for t in ("Yes.", "Yes, that is right.", "Correct.", "Yes, please.", "Go ahead."))
    assert not any(is_yes(t) for t in ("No.", "Yes, but make it forty.", "That is not right.", "Please wait.", "", "Yes, bill 1003."))


def test_the_spoken_form_reads_back_to_the_same_value():
    for cents in (1300, 3000, 4175, 10220, 99999):
        assert amount("The amount is " + say_amount(cents)) == cents
    assert bill("bill " + say_digits("1002")) == "1002"


def test_no_payment_before_a_yes_and_one_payment_after_two():
    agent = VoiceAgent(wants("1002", 41.75))
    assert "forty-one dollars and seventy-five cents" in say(agent, "pay $41.75 on bill 1002")
    assert agent.paid == []
    assert say(agent, "Yes.").startswith("Done")
    say(agent, "Yes.")
    assert agent.paid == [("1002", 4175)]


def test_a_yes_to_a_read_back_that_was_cut_off_does_not_pay():
    agent = VoiceAgent(wants("1002", 41.75))
    say(agent, "pay $41.75 on bill 1002", heard_to_the_end=False)
    say(agent, "Yes.")
    assert agent.paid == []
    assert "Metro Water" not in agent.history[1]["content"]          # the caller did not hear it, so it is not in the history
    say(agent, "Yes.")
    assert agent.paid == [("1002", 4175)]


def test_an_unclear_reply_pays_nothing_and_gets_the_prompt_again():
    agent = VoiceAgent(wants("1002", 41.75))
    say(agent, "pay $41.75 on bill 1002")
    assert "yes, that is right" in say(agent, "Direct.")              # the transcript of "Correct." on a loud street
    assert agent.paid == []
    say(agent, "Yes, that is right.")
    assert agent.paid == [("1002", 4175)]


def test_a_request_is_found_behind_a_read_and_behind_plain_talk():
    read = NS(type="tool_use", id="t0", name="get_bill", input={"bill": "1002"})
    pay = NS(type="tool_use", id="t1", name="request_payment", input={"bill": "1002", "amount_usd": 41.75})
    talk = NS(type="text", text="I started your payment.")           # a real reply of the small model, and it was false
    for content in ([read, pay], [talk]):
        agent = VoiceAgent(lambda messages, content=content: NS(content=content))
        assert say(agent, "I want to pay $41.75 on bill 1002.").startswith("You want to pay forty-one")
    agent = VoiceAgent(lambda messages: NS(content=[talk]))
    say(agent, "Did I pay $41.75 on bill 1002?")
    assert agent.pending is None


def test_an_invented_amount_is_not_spoken():
    for text, good in (("The amount due is $342.85.", False), ("Forty-one dollars and seventy-five cents is due.", True)):
        agent = VoiceAgent(lambda messages, text=text: NS(content=[NS(type="text", text=text)]))
        assert (say(agent, "How much is due on bill 1002?") == text) is good


def test_a_value_that_only_the_model_has_is_not_used():
    agent = VoiceAgent(wants("1002", 20.00))
    assert "How much" in say(agent, "I want to pay on bill 1002")     # nobody said 20 dollars
    assert "Which bill" in say(VoiceAgent(wants("1002", 41.75)), "pay $41.75 on bill 9A58")


def test_a_correction_changes_the_value_and_needs_a_new_yes():
    agent = VoiceAgent(wants("1002", 14.0))
    say(agent, "pay $14 on bill 1002")
    assert "forty dollars" in say(agent, "No. The amount is $40.")
    assert agent.paid == []
    say(agent, "Yes.")
    assert agent.paid == [("1002", 4000)]


def test_more_than_the_amount_due_is_never_read_back_and_the_call_ends_with_a_person():
    agent = VoiceAgent(wants("1002", 1456.0))
    assert "How much" in say(agent, "pay $1456 on bill 1002")
    for _ in range(3):
        assert "person" not in say(agent, "the amount is $1456")
    assert "person" in say(agent, "the amount is $1456")
    assert agent.paid == [] and agent.pending is None


def test_pause_and_interruption_rules():
    speech, gap = [True] * 10, [False] * 35                           # 200 ms of voice, 700 ms of silence
    assert end_of_turn(speech + gap + speech + [False] * 60, 500) == 700
    assert end_of_turn(speech + gap + speech + [False] * 60, 800) == 1900
    assert interruption([False] * 50 + [True] * 8 + [False] * 20, 200) is None      # a cough of 160 ms
    assert interruption([False] * 50 + speech, 200) == 1200
    second = np.zeros(FRAME * 50)
    assert [played([second, second], ms) for ms in (900, 1000, 1500, None)] == [0, 1, 1, 2]


def test_a_read_back_stops_each_wrong_payment_in_the_recorded_calls():
    rows = [json.loads(x) for x in voice_errors.FILE.read_text().splitlines()]
    rows = [r for r in rows if r["model"] == "base.en"]
    wrong = {p: sum(voice_errors.run(r, p)[0] == "wrong" for r in rows)
             for p in ("pay what you heard", "check the records", "check and read back")}
    assert wrong["pay what you heard"] > wrong["check the records"] >= wrong["check and read back"] == 0

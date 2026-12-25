# tests/test_media_input.py
"""Images and audio as input: the token estimate, the bill reader and the card mask. No vision model, no Whisper, no sound."""
import base64
import io
from types import SimpleNamespace as NS

import pytest
from PIL import Image

from w11 import image_tokens, read_bill, voice_turn
from w11.transcribe import mask_cards

# The table "Resolution and token cost" of the vision docs of Claude: (size, standard size, tokens, high-res size, tokens).
DOCS = [((200, 200), (200, 200), 64, (200, 200), 64), ((1000, 1000), (1000, 1000), 1296, (1000, 1000), 1296),
        ((1092, 1092), (1092, 1092), 1521, (1092, 1092), 1521), ((1920, 1080), (1456, 819), 1560, (1920, 1080), 2691),
        ((2000, 1500), (1269, 952), 1564, (2000, 1500), 3888), ((3840, 2160), (1456, 819), 1560, (2576, 1449), 4784)]


@pytest.mark.parametrize("size, std, std_t, hi, hi_t", DOCS)
def test_fit_gives_the_table_of_the_docs(size, std, std_t, hi, hi_t):
    assert image_tokens.fit(*size, "standard") == std and image_tokens.tokens(*std) == std_t
    assert image_tokens.fit(*size, "high-res") == hi and image_tokens.tokens(*hi) == hi_t


def test_a_tall_image_keeps_its_shape():
    w, h = image_tokens.fit(3024, 4032, "high-res")
    assert h > w and image_tokens.tokens(w, h) <= 4784


# Transcripts that Whisper large-v3-turbo wrote on the test Mac for synthetic voices that read the test card number.
HEARD = ["My card is 4111 1111 1111 1111.", "My card is 4111-1111-1111-1111.", "My card is 4111111111111111111.",
         "My card is for 111-1111-1111-1111.", "My card is for 111. 1111. 1111. 1111.", "My card is 4111-1111-111111.",
         "My card is for 1111, 1111, 1111, 1111.", "My card is 4111 1111 1111 1111 1111."]


@pytest.mark.parametrize("text", HEARD)
def test_the_mask_leaves_only_the_last_four_digits(text):
    out = mask_cards(text)
    assert out.endswith("****1111.") and sum(c.isdigit() for c in out) == 4


@pytest.mark.parametrize("text", ["Please pay my power bill of $84.20 before the due date.", "Payment PAY-0007, due 2026-12-20.",
                                  "Call 602 555 0123 today."])
def test_short_numbers_stay(text):
    assert mask_cards(text) == text


def test_shrink_keeps_the_shape_and_never_grows(tmp_path):
    path = tmp_path / "bill.png"
    Image.new("RGB", (900, 560), "white").save(path)
    assert read_bill.png_base64(path, 120)[1] == (120, 75)
    b64, size = read_bill.png_base64(path, 4000)
    assert size == (900, 560) and Image.open(io.BytesIO(base64.b64decode(b64))).size == (900, 560)


def fake_client(text, seen):
    def create(**kw):
        seen.update(kw)
        return NS(content=[NS(type="text", text=text)], usage=NS(input_tokens=81, cache_read_input_tokens=48))
    return NS(messages=NS(create=create))


def test_the_image_goes_before_the_question():
    seen = {}
    raw, used = read_bill.ask("AAAA", client=fake_client('{"biller": "X"}', seen), model="m")
    blocks = seen["messages"][0]["content"]
    assert [b["type"] for b in blocks] == ["image", "text"] and blocks[0]["source"]["data"] == "AAAA"
    assert raw == '{"biller": "X"}' and used == 129


def test_parse_reads_a_fenced_reply():
    assert read_bill.parse('```json\n{"biller": "CITY POWER CO", "amount_due": 84.2}\n```')["amount_due"] == 84.2
    assert read_bill.parse("I cannot read it.") == {}


def test_problems_flag_the_shape_and_not_the_truth():
    assert read_bill.problems({"biller": "CITY POWER CO", "due_date": "2026-12-20", "amount_due": 84.2}) == []
    # At 100 px the local model wrote this in 3 of 5 runs. The shape is right, so the check passes: the record must catch it.
    assert read_bill.problems({"biller": "CITY POWER CO (FAKE)", "due_date": "2035-12-20", "amount_due": 864.29}) == []
    assert read_bill.problems({"biller": None, "due_date": "20 Dec", "amount_due": "84.20"}) == [
        "biller", "amount_due is not a number", "due_date is not YYYY-MM-DD"]


def test_a_voice_turn_masks_before_the_model_sees_the_text():
    sent, spoken = [], []
    heard, _reply, secs = voice_turn.turn(
        "call.wav", hear=lambda p: "My card is for 111-1111-1111-1111.",
        think=lambda msgs, system, max_tokens: sent.append(msgs[0]["content"]) or "I can help with that.",
        speak=spoken.append)
    assert heard == sent[0] == "My card is for ****1111." and spoken == ["I can help with that."]
    assert set(secs) == {"speech to text", "model", "speech", "total"} and secs["total"] >= secs["model"]

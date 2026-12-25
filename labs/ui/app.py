# ui/app.py: a chat page for the bill-pay bot. Streams from w10/app.py's SSE endpoint and shows sources.
# Start the API first: uv run uvicorn w10.app:app --host 127.0.0.1 --port 8000
# Then:                uv run streamlit run ui/app.py --server.address 127.0.0.1
import json
import os
import uuid

import httpx
import streamlit as st

API = os.getenv("BOT_API", "http://localhost:8000")
ss = st.session_state
ss.setdefault("thread_id", uuid.uuid4().hex[:12])    # one thread per browser session: follow-ups work
ss.setdefault("turns", [])                            # each turn: question, answer, sources, trace id, state


def events(question):
    """Yield (event, data) pairs from the bot's SSE stream."""
    with httpx.stream("POST", f"{API}/ask/stream", timeout=60,
                      json={"question": question, "thread_id": ss.thread_id}) as r:
        r.raise_for_status()                          # a 422 or 5xx before the stream starts
        event = None
        for line in r.iter_lines():
            if line.startswith("event:"):
                event = line.split(":", 1)[1].strip()
            elif line.startswith("data:"):
                yield event, json.loads(line.split(":", 1)[1])


def post(path, **fields):
    """Send feedback or a UI event. A lost signal must never break the chat."""
    try:
        httpx.post(f"{API}{path}", json={"thread_id": ss.thread_id, **fields}, timeout=10).raise_for_status()
    except httpx.HTTPError:
        st.toast("Could not save that. Please try again.")


def send_feedback(trace_id):
    if ss[f"fb-{trace_id}"] is not None:              # 1 = thumbs up, 0 = thumbs down, None = cleared
        post("/feedback", trace_id=trace_id, score=ss[f"fb-{trace_id}"])


def regenerate(turn):
    post("/events", trace_id=turn["trace_id"], event="regenerate")
    ss.queued = turn["question"]                      # ask the same question again on this rerun


def show_footer(turn, last):
    """Everything under an answer: state notes, numbered sources, thumbs, and regenerate."""
    if turn["state"] == "running":                    # still marked running on a rerun: the user pressed stop
        turn["state"] = "stopped"
        if turn["trace_id"]:
            post("/events", trace_id=turn["trace_id"], event="stop")
    if turn["state"] == "stopped":
        st.caption("Stopped. The answer above is incomplete.")
    elif turn["state"] == "error":
        st.error(turn["error"])
    elif turn["refused"]:
        st.info("The help docs do not cover this, so the bot did not guess. Try rephrasing, or contact support.")
    elif turn["weak"]:
        st.warning("Low confidence: no source supports this well. Check the sources before you rely on it.")
    for s in turn["sources"]:
        if s["n"] in turn["cited"]:                   # only the chunks the answer cites
            with st.expander(f"[{s['n']}] {s['title']}"):
                st.write(s["text"])
    if turn["trace_id"] and turn["state"] == "done":
        st.feedback("thumbs", key=f"fb-{turn['trace_id']}", on_change=send_feedback, args=(turn["trace_id"],))
    if last and turn["trace_id"]:
        st.button("Regenerate", key=f"re-{turn['trace_id']}", on_click=regenerate, args=(turn,))


def stream_turn(question):
    turn = {"question": question, "answer": "", "sources": [], "cited": [], "trace_id": None,
            "state": "running", "refused": False, "weak": False, "error": ""}
    ss.turns.append(turn)                             # saved first, so a stopped answer keeps its text
    with st.chat_message("user"):
        st.write(question)
    with st.chat_message("assistant"):
        status = st.status("Thinking...")

        def text_only():
            """Feed tokens to st.write_stream and handle every other event on the side."""
            try:
                for event, data in events(question):
                    if event == "start":
                        turn["trace_id"] = data["trace_id"]
                    elif event == "status":           # search and tool steps appear here
                        status.update(label=data["text"])
                    elif event == "sources":
                        turn["sources"] = data
                    elif event == "token":
                        turn["answer"] += data
                        yield data
                    elif event in ("error", "done"):
                        turn.update(data, state=event)
                        if event == "error":
                            turn["error"] = f"{data['message']} (request {data['request_id']})"
                        return
                turn.update(state="error", error="The connection dropped before the answer finished.")
            except httpx.HTTPError as e:
                turn.update(state="error", error=f"Could not reach the bot ({type(e).__name__}). Try again.")

        st.write_stream(text_only())
        done = turn["state"] == "done"
        status.update(label="Done" if done else "Not finished", state="complete" if done else "error")
        show_footer(turn, last=True)


st.title("Acme BillPay help (fake data)")
st.caption("You are chatting with an AI assistant. It answers from the help docs and can make mistakes.")
# submit_mode="stop" turns the send button into a stop button while an answer streams.
question = st.chat_input("Ask about AutoPay, fees or payments", submit_mode="stop") or ss.pop("queued", None)
for i, turn in enumerate(ss.turns):
    with st.chat_message("user"):
        st.write(turn["question"])
    with st.chat_message("assistant"):
        st.markdown(turn["answer"] or "...")
        show_footer(turn, last=i == len(ss.turns) - 1 and not question)
if question:
    stream_turn(question)

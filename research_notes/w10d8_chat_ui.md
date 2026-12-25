# w10d8: A chat UI with sources and streaming (research notes, read 25 Oct 2026)

## Which Streamlit chat APIs exist now, and how do they behave?

### Takeaway
Streamlit 1.66.1 (PyPI, 21 Oct 2026) has everything the lesson needs: `st.chat_message`, `st.chat_input(submit_mode="stop")` (a built-in stop button), `st.write_stream`, `st.status`, `st.feedback("thumbs")` (0 = down, 1 = up) and `AppTest` for headless tests.

### Cited Findings
- Release dates: 1.66.0 on 14 Oct 2026, 1.65.0 on 2 Oct, 1.64.0 on 15 Sep, 1.63.0 on 1 Sep, 1.59.0 on 6 Jul 2026 — [2026 release notes](https://docs.streamlit.io/develop/quick-reference/release-notes/2026). PyPI latest is 1.66.1 (uploaded 2026-10-21, checked with the PyPI JSON API).
- 1.59.0: "`st.chat_input` gains a `submit_mode` parameter"; `st.write_stream` supports OpenAI Responses API streams too — [2026 release notes](https://docs.streamlit.io/develop/quick-reference/release-notes/2026).
- 1.63.0: `type="step"` for `st.expander` and `st.status` renders "a connected timeline for agent or pipeline progress"; 1.64.0: "Elements stay dimmed after you press Stop, until the run actually finishes"; 1.66.0: Python 3.10 no longer supported — same page.
- `st.chat_input(..., submit_mode="submit" | "disable" | "stop")`. With "stop", "The submit button becomes a stop button. Clicking it stops script execution, similar to clicking 'Stop' in the app's status widget." "disable" "prevents users from interrupting ongoing operations like LLM streaming." — [st.chat_input](https://docs.streamlit.io/develop/api-reference/chat/st.chat_input)
- `st.write_stream(stream, *, cursor=None)`: generators, iterables, OpenAI (Chat Completions and Responses) and LangChain streams; other libraries need a wrapper generator; returns a string if output is text only — [st.write_stream](https://docs.streamlit.io/develop/api-reference/write-magic/st.write_stream)
- `st.status(label, *, expanded=False, state="running", type="default")`; states running/complete/error; `.update(label=, expanded=, state=)` — [st.status](https://docs.streamlit.io/develop/api-reference/status/st.status)
- `st.feedback(options="thumbs", *, key=None, default=None, disabled=False, on_change="rerun", args=None, ...)`; "a return value of 0 indicates thumbs-down, and 1 indicates thumbs-up"; on_change can be a callable — [st.feedback](https://docs.streamlit.io/develop/api-reference/widgets/st.feedback)
- Official tutorial stores feedback in session state history and keys widgets per message — [Collect user feedback about LLM responses](https://docs.streamlit.io/develop/tutorials/chat-and-llm-apps/chat-response-feedback)

### Inferences
- Verified by running: `AppTest.from_file(...)` with `at.chat_input[0].set_value(...)`, `at.expander`, `at.get("feedback")`, `at.button(key=...)` all work on 1.66.1; Playwright confirmed the stop button has data-testid `stChatInputStopButton` (aria-label "Stop script") and that pressing it closes the HTTP stream (server span status "stopped").
- A stop ends the script run; the next rerun must notice the half-finished turn (our UI marks it "stopped" and logs a `stop` event).

### Gaps
- Docs do not say what `st.write_stream` returns when stopped; the lesson does not rely on it.

## How do the alternatives compare (plain HTML+JS, Gradio, Chainlit)?

### Takeaway
Gradio 6.30.0 is the strongest alternative (stop button and like/dislike built in); Chainlit's repo is archived; plain HTML+JS gives full control but you write the SSE reader, stop and feedback yourself.

### Cited Findings
- Gradio 6.30.0 on PyPI (2026-10-08). Source of `gr.ChatInterface.__init__` (read from the 6.30.0 wheel): `stop_btn=True`, `flagging_mode`, `flagging_options=("Like", "Dislike")`, `save_history=False`, `multimodal`; `gr.Chatbot` has `feedback_options=("Like", "Dislike")`; `ChatMessage` `metadata` with `title` shows a message "as a thought", `status="pending"` shows a spinner — [ChatInterface docs](https://www.gradio.app/docs/gradio/chatinterface), [Agents and tool usage guide](https://gradio.app/guides/agents-and-tool-usage) (pages not readable by the fetch tool; facts taken from the installed source).
- Chainlit: "As of May 1st 2025, the original Chainlit team has stepped back from active development"; repo banner says it "was archived by the owner on Oct 15, 2026. It is now read-only." Last PyPI release 2.12.0 (2026-08-25) — [Chainlit on GitHub](https://github.com/Chainlit/chainlit)
- `EventSource` constructor takes a URL (GET); POST bodies need `fetch` with a stream reader — [MDN EventSource](https://developer.mozilla.org/en-US/docs/Web/API/EventSource)

### Inferences
- Pick Streamlit for a Python team that wants a demo or internal tool fast; plain HTML+JS for a product page; Gradio if you want built-in stop/like and Hugging Face hosting; avoid starting new work on Chainlit.

### Gaps
- Could not render gradio.app pages (fetch returned binary; proxy blocks curl).

## JVM options

### Takeaway
Quarkus serves static files from `META-INF/resources`; Vaadin Flow runs on Quarkus via `vaadin-quarkus-extension` and has MessageList/MessageInput.

### Cited Findings
- Static resources: "you must place them in the `META-INF/resources` directory"; guide is for Quarkus 3.40 — [Quarkus HTTP reference](https://quarkus.io/guides/http-reference)
- Vaadin 25 docs: Flow on Quarkus with `com.vaadin:vaadin-quarkus-extension` — [Vaadin Quarkus integration](https://vaadin.com/docs/v25/flow/integrations/quarkus)
- `MessageList.setMarkdown(boolean)` "Sets whether the messages should be parsed as markdown" (default false) — [MessageList javadoc 24.8](https://origin.vaadin.com/api/platform/24.8.0/com/vaadin/flow/component/messages/MessageList.html); Vaadin 25 has an AI chat quickstart using Spring AI with Push and streaming — [Vaadin AI quickstart](https://vaadin.com/docs/v25/building-apps/ai/quickstart-guide)

### Gaps
- Could not confirm a token-append API on `MessageListItem` from the fetched pages, so the lesson does not name one.

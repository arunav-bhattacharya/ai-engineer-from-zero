"""lg/graph.py: the RAG agent of rag_agent/ rebuilt as a LangGraph graph: route, agent, approve, tools, check.
Free, in the main project, on a local model through Ollama (tested with langgraph 1.3.3):
  uv run python -m lg.run
The packages are in pyproject.toml. If your project does not have them: uv add langgraph langgraph-checkpoint-sqlite langchain-openai
Claude is your choice, with your own key: langchain-anthropic 1.7.6 pins anthropic below 2.0, so it runs from
envs/langchain (made by fw/setup_envs.sh), after: uv add --project envs/langchain langgraph langgraph-checkpoint-sqlite
  LG_PROVIDER=claude uv run --project envs/langchain python -m lg.run
"""
import os
from typing import Literal

from langchain_core.messages import AIMessage, HumanMessage, SystemMessage, ToolMessage
from langgraph.graph import END, START, MessagesState, StateGraph
from langgraph.managed import RemainingSteps
from langgraph.types import Command, interrupt

from llm import chat
from rag_agent.agent import DIRECT, SORRY, SYSTEM, finish, route   # same prompts and gates as w08d8
from rag_agent.tools import DOC_TOOLS, NEEDS_APPROVAL, TOOLS, run

PROVIDER = os.getenv("LG_PROVIDER", "ollama")   # "ollama" (free, main project) or "claude" (envs/langchain)
MODEL = os.getenv("LG_MODEL", {"ollama": "qwen3.5:9b", "claude": "claude-sonnet-5-5"}[PROVIDER])
DOC_NAMES = {t["name"] for t in DOC_TOOLS}
DECLINED = "Not executed: the user declined this payment. Ask what they want instead."   # the same words as billpay_agent.py


def chat_model():
    """The model for the agent node. Each connector is imported only when used, so each env needs only its own."""
    if PROVIDER == "claude":
        from langchain_anthropic import ChatAnthropic
        # 4096, not 1024: hidden thinking and the answer share max_tokens (Haiku 5.5 thinks by default).
        return ChatAnthropic(model=MODEL, max_tokens=4096)
    from langchain_openai import ChatOpenAI
    # route() and finish() call llm.chat, which reads LLM_MODEL. Give the router and the checker the agent's model:
    # on our test Mac, a 4b checker turned 18 of 24 drafts into a refusal, and a 9b checker 7 of 24.
    os.environ.setdefault("LLM_MODEL", MODEL)
    # Ollama speaks the OpenAI format. reasoning_effort="none" turns qwen3.5's thinking off, as llm.py does.
    return ChatOpenAI(model=MODEL, base_url="http://localhost:11434/v1", api_key="ollama",
                      reasoning_effort="none", max_tokens=1024)


class State(MessagesState):          # "messages" comes from MessagesState, with the add_messages reducer
    route: str
    turn: int                        # where this turn's question sits in messages
    hits: dict                       # chunk id -> chunk the model saw this turn
    checked: bool
    approved: bool
    remaining_steps: RemainingSteps  # LangGraph fills this in from the recursion limit


def build_graph(model=None, checkpointer=None):
    llm = model or chat_model()
    with_docs, with_all = llm.bind_tools(DOC_TOOLS), llm.bind_tools(TOOLS)

    def route_node(state) -> Command[Literal["agent", "__end__"]]:
        question = state["messages"][-1].text
        new_turn = {"route": route(question), "turn": len(state["messages"]) - 1,
                    "hits": {}, "checked": False, "approved": False}
        if new_turn["route"] == "direct":
            reply = chat([{"role": "user", "content": question}], system=DIRECT, temperature=0)
            return Command(goto=END, update={**new_turn, "messages": [AIMessage(reply)]})
        return Command(goto="agent", update=new_turn)

    def agent_node(state):
        if state["remaining_steps"] <= 3:    # stop politely, leaving steps for the check node
            return {"messages": [AIMessage(SORRY)]}
        bound = with_all if state["route"] == "account" else with_docs
        return {"messages": [bound.invoke([SystemMessage(SYSTEM)] + state["messages"])]}

    def after_agent(state):
        calls = state["messages"][-1].tool_calls
        if not calls:
            return "check"
        return "approve" if any(c["name"] in NEEDS_APPROVAL for c in calls) else "tools"

    def approve_node(state):
        # On resume this node runs again from the top, so nothing above interrupt() may change anything.
        calls = [c for c in state["messages"][-1].tool_calls if c["name"] in NEEDS_APPROVAL]
        answer = interrupt([{"tool": c["name"], "args": c["args"]} for c in calls])
        return {"approved": answer == "yes"}

    def tools_node(state, config):
        user_id = config["configurable"]["user_id"]          # out of band, as in rag_agent/tools.py
        hits, results = dict(state["hits"]), []
        for c in state["messages"][-1].tool_calls:
            if c["name"] in NEEDS_APPROVAL and not state["approved"]:
                text, err, chunks = DECLINED, True, []
            else:
                text, err, chunks = run(c["name"], c["args"], user_id)
            hits.update({ch["id"]: ch for ch in chunks})
            results.append(ToolMessage(text, tool_call_id=c["id"], name=c["name"], status="error" if err else "success"))
        return {"messages": results, "hits": hits, "approved": False}

    def check_node(state) -> Command[Literal["agent", "__end__"]]:
        turn, draft = state["messages"][state["turn"]:], state["messages"][-1]
        if draft.text == SORRY:
            return Command(goto=END)
        tool_msgs = [m for m in turn if m.type == "tool"]
        used_account = any(m.name not in DOC_NAMES and m.status == "success" for m in tool_msgs)
        text, feedback = finish(turn[0].text, draft.text, state["hits"], [m.text for m in tool_msgs],
                                used_account, state["checked"], [])
        if feedback:
            return Command(goto="agent", update={"messages": [HumanMessage(feedback)], "checked": True})
        return Command(goto=END, update={"messages": [AIMessage(text, id=draft.id)]})   # same id replaces the draft

    g = StateGraph(State)
    for name, fn in [("route", route_node), ("agent", agent_node), ("approve", approve_node),
                     ("tools", tools_node), ("check", check_node)]:
        g.add_node(name, fn)
    g.add_edge(START, "route")
    g.add_conditional_edges("agent", after_agent, ["approve", "tools", "check"])
    g.add_edge("approve", "tools")
    g.add_edge("tools", "agent")
    return g.compile(checkpointer=checkpointer)

# w09/fork_try.py: which steps run again when you repair one step in LangGraph? No model call.
import operator
from typing import Annotated, TypedDict

from langgraph.cache.memory import InMemoryCache
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import START, StateGraph
from langgraph.types import CachePolicy

READS = {"plan": ["question"], "ev_for": ["plan_out", "fix"], "ev_against": ["plan_out"], "fees": ["plan_out"],
         "draft": ["ev_for_out", "ev_against_out", "fees_out"], "verify": ["draft_out"]}
EDGES = [(START, "plan"), ("plan", "ev_for"), ("plan", "ev_against"), ("plan", "fees"), ("draft", "verify")]


class State(TypedDict, total=False):
    question: str
    fix: str
    plan_out: str
    ev_for_out: str
    ev_against_out: str
    fees_out: str
    draft_out: str
    verify_out: str


def fork(policy):
    ran = []

    def node(name):
        def step(state):
            ran.append(name)
            return {f"{name}_out": f"{name}({[state.get(k) for k in READS[name]]})"}
        return step

    g = StateGraph(State)
    for name in READS:
        g.add_node(name, node(name), cache_policy=policy(name))
    for a, b in EDGES:
        g.add_edge(a, b)
    g.add_edge(["ev_for", "ev_against", "fees"], "draft")
    app = g.compile(checkpointer=InMemorySaver(), cache=InMemoryCache())
    cfg = {"configurable": {"thread_id": "1"}}
    app.invoke({"question": "late fee?", "fix": "any year"}, cfg)
    ran.clear()
    after_plan = next(s for s in app.get_state_history(cfg) if set(s.next) == {"ev_for", "ev_against", "fees"})
    app.invoke(None, app.update_state(after_plan.config, {"fix": "this year only"}, as_node="plan"))
    return ran


def only_reads(name):
    return CachePolicy(key_func=lambda state: repr([name] + [state.get(k) for k in READS[name]]))


for label, policy in {"no cache": lambda n: None, "default key": lambda n: CachePolicy(), "key of its fields": only_reads}.items():
    ran = fork(policy)
    print(f"{label:18} {len(ran)} steps ran again: {', '.join(sorted(ran, key=list(READS).index))}")

# flow/spec.py: the plan format. A planner (a model or a person) writes a plan as JSON.
# Each step names a worker and its arguments. An argument is a plain value or a reference:
# "$input.NAME" reads a plan input, and "$STEP.FIELD" reads an output of another step.
# check.py checks a plan before any step runs. run.py runs a checked plan.
import json
import pathlib
from dataclasses import dataclass, field


@dataclass(frozen=True)
class Step:
    id: str
    worker: str
    args: dict = field(default_factory=dict)

    def refs(self):
        """(source, name) for each argument that is a reference. source is "input" or a step id."""
        out = []
        for value in self.args.values():
            if isinstance(value, str) and value.startswith("$"):
                source, _, name = value[1:].partition(".")
                out.append((source, name))
        return out


@dataclass(frozen=True)
class Plan:
    goal: str
    inputs: dict
    steps: tuple
    budget_usd: float


@dataclass(frozen=True)
class Worker:
    """A worker that a step can call. cost_usd is the most that one call can cost (0 for plain code)."""
    name: str
    outputs: frozenset
    cost_usd: float
    fn: object                     # an async function that takes the step arguments and returns a dict


def plan_from_dict(d):
    steps = tuple(Step(s["id"], s["worker"], dict(s.get("args", {}))) for s in d["steps"])
    return Plan(d["goal"], dict(d.get("inputs", {})), steps, float(d["budget_usd"]))


def plan_to_dict(plan):
    return {"goal": plan.goal, "inputs": plan.inputs, "budget_usd": plan.budget_usd,
            "steps": [{"id": s.id, "worker": s.worker, "args": s.args} for s in plan.steps]}


def load_plan(path):
    return plan_from_dict(json.loads(pathlib.Path(path).read_text(encoding="utf-8")))


def save_plan(plan, path):
    pathlib.Path(path).write_text(json.dumps(plan_to_dict(plan), indent=1) + "\n", encoding="utf-8")

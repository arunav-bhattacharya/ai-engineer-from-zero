# flow/check.py: the reference checker. It finds every problem before any worker runs,
# and it puts each step after the steps that it reads from. check_starter.py is the exercise.
from flow.check_starter import PlanRejected

__all__ = ["PlanRejected", "check"]


def check(plan, workers):
    """Return the steps in a safe order, or raise PlanRejected with every problem. No worker runs here."""
    problems, by_id = [], {}
    for step in plan.steps:
        if step.id in by_id or step.id == "input":
            problems.append(f"duplicate step: two steps have the id {step.id}")
        by_id[step.id] = step
    needs = {s.id: [] for s in plan.steps}                  # step id -> the step ids that it reads from
    for step in plan.steps:
        if step.worker not in workers:
            problems.append(f"unknown worker: step {step.id} calls {step.worker}")
        for source, name in step.refs():
            if source == "input":
                if name not in plan.inputs:
                    problems.append(f"unbound input: step {step.id} reads $input.{name}, "
                                    f"and the plan has no input {name}")
            elif source not in by_id:
                problems.append(f"unknown step: step {step.id} reads ${source}.{name}, "
                                f"and the plan has no step {source}")
            else:
                giver = workers.get(by_id[source].worker)
                if giver and name not in giver.outputs:
                    problems.append(f"unbound input: step {step.id} reads ${source}.{name}, "
                                    f"and {giver.name} does not return {name}")
                needs[step.id].append(source)
    cycle = find_cycle([s.id for s in plan.steps], needs)
    if cycle:
        problems.append("cycle: " + " -> ".join(cycle) + " (each step reads from the next)")
    cost = sum(workers[s.worker].cost_usd for s in plan.steps if s.worker in workers)
    if cost > plan.budget_usd + 1e-9:
        problems.append(f"excess cost: the steps can cost ${cost:.2f}, and the budget is ${plan.budget_usd:.2f}")
    if problems:
        raise PlanRejected(problems)
    return in_order(plan.steps, needs)


def find_cycle(ids, needs):
    """One cycle as a list of step ids that starts and ends with the same id, or None."""
    state = {i: "new" for i in ids}

    def visit(node, path):
        state[node] = "open"
        for nxt in needs.get(node, []):
            if state.get(nxt) == "open":                    # back to a step on the current path
                return path[path.index(nxt):] + [nxt]
            if state.get(nxt) == "new":
                found = visit(nxt, path + [nxt])
                if found:
                    return found
        state[node] = "done"
        return None

    for i in ids:
        if state[i] == "new":
            found = visit(i, [i])
            if found:
                return found
    return None


def in_order(steps, needs):
    """Kahn's method: take the first step, in the order written, whose sources are all done."""
    done, out, left = set(), [], list(steps)
    while left:
        step = next(s for s in left if all(n in done for n in needs[s.id]))
        out.append(step)
        done.add(step.id)
        left.remove(step)
    return out

# flow/check_starter.py: STARTER WITH A KNOWN GAP, kept on purpose for the plan-check exercise.
# It trusts the plan: it returns the steps in the order that the planner wrote them, and it checks nothing.
# Copy it to flow/check.py and finish check(). Then `uv run python -m flow.selfcheck flow.check` must pass.


class PlanRejected(ValueError):
    """The plan cannot run. problems lists every reason, so the planner can fix all of them at once."""

    def __init__(self, problems):
        super().__init__("; ".join(problems))
        self.problems = list(problems)


def check(plan, workers):
    """Return the steps in an order where each step runs after every step that it reads from.
    Raise PlanRejected before any worker runs if the plan has one of these problems:
      1. a step reads from a step that the plan does not have (unknown step), or names an unknown worker
      2. a step reads an input that the plan does not give, or a field that its source does not return
      3. steps that read from each other in a circle (cycle)
      4. steps that together can cost more than plan.budget_usd (excess cost)
    """
    return list(plan.steps)          # TODO: check the plan, and put each step after the steps it reads from

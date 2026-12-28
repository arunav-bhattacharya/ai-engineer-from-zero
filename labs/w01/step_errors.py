# w01/step_errors.py
# How many of 100 jobs have no error after each step? The rate is an example, and no step repairs an error.
# Run: uv run python w01/step_errors.py
JOBS = 100
RIGHT = 0.9  # each step is right in 90 percent of the tries


def jobs_left(steps, right=RIGHT, jobs=JOBS):
    """Each step takes its share from the jobs that are still right."""
    left = [jobs]
    for _ in range(steps):
        left.append(left[-1] * right)
    return left


if __name__ == "__main__":
    for step, left in enumerate(jobs_left(5)):
        print(f"after step {step}: {left:6.2f} jobs, about {left:.0f}")

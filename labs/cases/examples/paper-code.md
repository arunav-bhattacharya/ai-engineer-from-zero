# Turn a paper into code

## Assumptions
- One result for each run: the researcher names one table or one number of the paper.
- 5 papers per week. The code of the authors is not used, so the result is a real test.
- At most 8 hours of one GPU and 2 million tokens for each paper.

## Flow
1. The model reads the paper and writes a rubric: 10 to 20 small checks, such as "the learning rate is 0.001".
2. Then the researcher approves the rubric, before the agent writes code.
3. Then the agent writes the code and a small run on 1% of the data, in a sandbox with no network and no keys.
4. Code compares each number with the paper -> only a good small run starts the full run.

## Tests
- The rubric: each check is yes or no, and code checks each number against the reported value with a tolerance of 2%.
- 3 papers with a result that we know, as a replay for each change of the agent.
- A planted error in one paper: the agent must report a difference, and not change the target.

## Failures
- The paper does not say a setting: the agent writes "missing detail" and its own choice in the report.
- The budget ends: stop, save the work, and report "not reproduced" with the checks that passed.
- The agent changes the test to pass it: the rubric and the compare code are read only, and a human reads the diff.

## Cost
- 2 million tokens and 8 GPU hours per paper at most. With $2 for a GPU hour, the GPU part is $16 per paper.

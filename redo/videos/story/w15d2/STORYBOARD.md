# Put the helper in a harness: storyboard

**Claim:** A harness makes each run end in a clean way, but it does not make the answer right.

**The idea:** The helper of Mia goes in a circle in 14 of 36 runs. A harness gives each run limits, a stop for repeats and a saved state, as the rules of a kitchen help a cook. Now every run finishes. But the wrong answers go from 15 to 27, because nobody reads the answers before they leave.

| Real thing | In the story |
|---|---|
| The model | The cook |
| The harness | The kitchen with its rules |
| The limit for a tool | The timer |
| The saved state | The order slips on the board |
| The stop for repeats | The store that gives out each thing one time |
| The missing check | Nobody tastes the food |

## Where the comparison stops

1. A cook can taste the food. The loop of the helper has no step that does this.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A helper in a circle | Flat | 25 s |
| 2 | The kitchen around the cook | 3D | 21 s |
| 3 | The harness | Flat | 21 s |
| 4 | A clear word for a failure | Flat | 27 s |
| 5 | The same call again | Flat | 24 s |
| 6 | Take the tools away | Flat | 17 s |
| 7 | One real run | Flat | 29 s |
| 8 | The power fails | 3D | 16 s |
| 9 | Save before each call | Flat | 25 s |
| 10 | Write, then swap | Flat | 23 s |
| 11 | Every run finishes | Flat | 21 s |
| 12 | Twenty seven wrong answers | Flat | 15 s |
| 13 | Nobody tastes the soup | 3D | 13 s |
| 14 | A stop is safe | Flat | 24 s |
| 15 | One thing is missing | Flat | 21 s |

Total: about 5:21.

### 1. A helper in a circle

**Picture:** Mia and 36 runs as small squares: 7 solved, 14 stopped, 15 wrong. Below, the same call three times.

1. Mia has a helper that works on payment cases for a bank.
2. She gave it twelve long cases, three times each.
3. It solved only seven of the thirty six runs.
4. In fourteen runs, it asked for the same thing again and again, until its calls were used up.
5. The other fifteen runs ended with a wrong answer.
6. Mia starts with the circle. How can she stop it?

### 2. The kitchen around the cook

**Picture:** A restaurant kitchen with a cook. The timer, the order slips on the board and the boxes of the store become navy at their words.

1. Think of a cook in a restaurant.
2. The cook works well only if the kitchen has clear rules.
3. A timer rings when a pan stays on the fire too long.
4. The order slips hang on a board, so no order is lost.
5. And the store gives out each thing only one time for an order.

### 3. The harness

**Picture:** A frame with the loop in it: the model and its tools. Around it, four limits with their numbers.

1. For a model, this kitchen is called a harness.
2. A harness is all the code around the model and its loop.
3. Mia does not change the loop.
4. But now each run has four limits.
5. It gets twelve model calls, forty thousand tokens, and three minutes.
6. And each tool gets five seconds.

### 4. A clear word for a failure

**Picture:** Three things that a tool can do: hang, send no data, find no record. The model reads one text for each.

1. What does the model read when a tool hangs?
2. After five seconds, the harness stops the wait, and the model reads the word failed.
3. It reads the same word when a tool says ok, but sends no data.
4. No record is a different thing, because this is a real answer.
5. It means that the bank does not have this bill.
6. But failed means that nobody knows, so the model must not guess.

### 5. The same call again

**Picture:** A list of the calls that gave a result. A new call comes, it is in the list, and it does not run.

1. Some runs still go in a circle, because the model asks for the same policy text again.
2. So the harness keeps a list of each call that gave a result.
3. When the same call comes again, the harness does not run it.
4. It tells the model to use the earlier result.
5. Pause, and make a guess.
6. Is this text enough to stop the circle?

### 6. Take the tools away

**Picture:** Two repeats, then the tools are gone and the model can only write its report.

1. It is not enough, because the model can ask a third time.
2. So after two repeats, the harness takes the tools away.
3. Now the model can only write its report.
4. A call that failed can still run again, because a second try can work.

### 7. One real run

**Picture:** The trace of one run, call by call: six things, one bill, two repeats that do not run, and the last call with no tools.

1. This is one real run, call by call.
2. First, the model asks for six things, and one of the bills does not exist.
3. In the second call, it asks for the right bill, so now it has all the data.
4. In the third call, it asks for two policy texts again, and the harness runs neither of them.
5. The fourth call has no tools, so the model writes the report.
6. The run ends in a clean way, but the report is wrong.

### 8. The power fails

**Picture:** The kitchen is dark. The slips still hang on the board. Then the light comes back, and the cook reads the slips.

1. Now the power fails in the kitchen, in the middle of the evening.
2. Does the cook ask each guest again?
3. No, because the slips still hang on the board.
4. So the cook reads the slips, and goes on from there.

### 9. Save before each call

**Picture:** Four calls in a line and the file with the saved state. The process ends before the answer of call 3.

1. A program can also stop in the middle of its work.
2. So the harness saves the full state in a file before each model call.
3. Mia tests this, and she ends the process before the answer of the third call.
4. Then she starts it again.
5. The first two calls come from the file, so they do not run a second time.
6. Only the open call is lost.

### 10. Write, then swap

**Picture:** Two files. The new one is half written when the crash comes, and the old one is whole. Then the swap.

1. What if the crash comes in the middle of a save?
2. Then the file is only half written, and nobody can read it.
3. So the harness writes a new file first, and the old file stays.
4. Only when the new file is complete, the harness swaps it in.
5. This swap happens fully or not at all, so one whole file is always there.

### 11. Every run finishes

**Picture:** Again 36 squares. Now no run stops. The stopped count is 0, and the count of the wrong answers is open.

1. Mia measures the same twelve cases again, three times each.
2. Now every run finishes, and the circle is gone.
3. The numbers look great.
4. But then she looks at the answers.
5. Before the harness, fifteen of them were wrong.
6. Pause, and make a guess.
7. How many are wrong now?

### 12. Twenty seven wrong answers

**Picture:** Two bars with 36 runs each. The part of the stopped runs goes away, and the part of the wrong answers grows from 15 to 27.

1. Now twenty seven answers are wrong.
2. The helper solves nine runs, and this is only two more than before.
3. The fourteen runs that stopped before now finish.
4. But most of them finish with a wrong answer.

### 13. Nobody tastes the soup

**Picture:** The kitchen again. The plates leave on time, the salt stands beside the soup, and nobody tastes.

1. The kitchen shows the reason.
2. Each plate now leaves the kitchen on time.
3. But nobody tastes the food.
4. So a fast and tidy kitchen can send out more salty soups.

### 14. A stop is safe

**Picture:** Left: a stopped run goes to a person. Right: a wrong answer goes to a customer. Below: what the harness gives, and what it cannot see.

1. When a run stops, a person takes the case.
2. When a run finishes with a wrong answer, the customer gets it.
3. So a stop is safer than an answer that nobody checked.
4. The harness did its job: it gives limits, a clean end, and a saved state.
5. But it cannot know if the answer is right, because no part of it reads the answer.

### 15. One thing is missing

**Picture:** Mia and the list of the harness. The last line, a check, is still open. Then the task.

1. Put each loop in a harness, with limits, a stop for repeats, and a saved state.
2. Then count the solved, the wrong, and the stopped runs again.
3. Mia still needs one more thing.
4. It is a check that reads each answer before it leaves.
5. Now open the page, and end a run in the middle yourself.

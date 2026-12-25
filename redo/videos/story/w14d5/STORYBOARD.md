# Coding drill: storyboard

**Claim:** Read first, take one test at a time, and repair the tool before you add guards.

**The idea:** An agent says that a payment failed, but this payment does not exist. Zoe knows this fault from the post office: the depot says only the word nothing, and the woman at the counter makes a wrong answer from it. The repair is a tool that says what is wrong and where to look. Around it, Zoe learns a method for a coding round on the clock.

| Real thing | In the story |
|---|---|
| The model | The woman at the counter |
| The tool call | The phone call to the depot |
| The result None | The word nothing |
| The error with the next step | No parcel with this number, look at the list under her name |

## Where the comparison stops

1. A woman at a counter can ask a second time. The small model made its answer from the first word.
2. The method, the assistant and the drills have no partner in the post office. They are flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A payment that does not exist | Flat | 22 s |
| 2 | Find, repair, explain | Flat | 11 s |
| 3 | Four kinds of rounds | Flat | 31 s |
| 4 | Real work, not a puzzle | Flat | 18 s |
| 5 | Read first, then one test | Flat | 25 s |
| 6 | How you solve it | Flat | 26 s |
| 7 | The old name | Flat | 29 s |
| 8 | Three habits | Flat | 24 s |
| 9 | What does the tool give back? | Flat | 18 s |
| 10 | The word None | Flat | 24 s |
| 11 | The parcel that nobody has | 3D | 28 s |
| 12 | Who is who | 3D and flat | 23 s |
| 13 | The tool says what is wrong | Flat | 10 s |
| 14 | Eleven of twenty | Flat | 23 s |
| 15 | Four drills | Flat | 25 s |
| 16 | The script keeps the clock | Flat | 30 s |
| 17 | How Zoe works on the clock | Flat | 31 s |

Total: about 6:36.

### 1. A payment that does not exist

**Picture:** The chat with the agent, the list with one real payment, and the clock of the round.

1. Zoe is in a coding round.
2. The interviewer gives her a small bill-pay agent, and a clock starts.
3. A user asks the agent about a payment.
4. The agent answers that this payment did not go through.
5. But a payment with that number does not exist.
6. The agent tells the user something false, and it sounds sure.

### 2. Find, repair, explain

**Picture:** The three jobs of Zoe in a row, and the clock above them.

1. Zoe must find the fault, repair it, and explain each line.
2. So how does she work when the clock runs?
3. Keep that question in mind.

### 3. Four kinds of rounds

**Picture:** Four cards, one for each kind of round, each with its own small picture.

1. First, what can Zoe expect on the screen?
2. Reports from interviewers and candidates describe four kinds of rounds.
3. In the first kind, she gets a project with many files, and an assistant helps her.
4. She fixes a fault, and then she builds something new.
5. In the second kind, one problem grows in levels.
6. In the third kind, she works on a small AI task, such as an agent that never stops.
7. The fourth kind is a practical task: read some input, and apply business rules.

### 4. Real work, not a puzzle

**Picture:** Four drills with their tests at the left, and three rules for practice at the right.

1. None of these is a puzzle.
2. They are small pieces of real work.
3. This lesson has four short drills, and each one has its own tests.
4. Try to practice in the language that the round allows.
5. Practice real tasks, and always with a clock.

### 5. Read first, then one test

**Picture:** Five boxes of the method in a row, and the output of one red test below.

1. Zoe sees code that she does not know.
2. She reads first.
3. Then she says the task back in two sentences, and she asks about each edge that is not clear.
4. After that, she runs one test.
5. It fails, because the code is not there yet.
6. She writes the smallest code that passes it.
7. She reads the real output, and then she takes the next test.

### 6. How you solve it

**Picture:** Two candidates with the same finished task and different results, and the clock.

1. She also talks while she works.
2. Two people who hire engineers report an important detail.
3. Some candidates completed the exercise, and they still got a no.
4. The interviewer also judges how you solve the task.
5. And she watches the time.
6. In reports about one large company, several candidates called time their biggest problem.
7. Read first, run one test, and write only the code that passes it.

### 7. The old name

**Picture:** Ten answers of a model, three of them old, and the error of the old line.

1. In some rounds, an assistant may write a part of the code.
2. But Zoe still owns the result, and the interviewer grades her review.
3. One trap is an old name.
4. A model learns from older code, and then the library changes.
5. We asked a local model ten times for one import, the line that loads a library.
6. In three of the ten runs, it wrote the old name.
7. That line fails on the new version of the library.

### 8. Three habits

**Picture:** Two lines of code with the habits next to them, and the answer that does not count.

1. So Zoe has three habits.
2. She reads the import lines first.
3. She checks the version of the library, or its current documentation.
4. And for each line, she can say in one sentence what it does.
5. One hiring manager gives a clear warning.
6. "The agent chose it" is not an answer.
7. If you cannot explain a line, do not keep it.

### 9. What does the tool give back?

**Picture:** The agent, the tool, the list of payments, and an empty box for the result.

1. Now we go back to the agent.
2. It has a tool that looks up the status of a payment.
3. For the number of the user, the tool finds nothing.
4. Pause, and make a guess.
5. What does this tool give back to the model?

### 10. The word None

**Picture:** The result None, the guess of the model, and two repairs that do not help.

1. It returns the word None, and no sign of an error.
2. So the model must guess.
3. In our first twenty runs, the small local model guessed wrong in nine.
4. It said that the payment did not go through.
5. A higher limit for the steps does not help, because no run reached the limit.
6. A new line in the prompt repairs only the symptom.

### 11. The parcel that nobody has

**Picture:** The post office with Zoe and the woman at the counter, and the man in the depot at the other end of the phone.

1. Zoe saw this fault one time at the post office.
2. She asks the woman at the counter: did my parcel leave?
3. The woman phones the depot, and she reads out the number.
4. The man in the depot looks on the shelf, and he says only: nothing.
5. So the woman tells Zoe: no, your parcel did not leave.
6. It sounds clear, but it is false.
7. Zoe read a wrong number, and no parcel has it.

### 12. Who is who

**Picture:** The objects of the post office above, the parts of the software below, then the better answer of the depot.

1. The woman at the counter is the model.
2. The phone call to the depot is the tool.
3. The word nothing is the word None.
4. A good depot says more: we have no parcel with this number.
5. And it says: look at the list under her name.
6. Now the woman can find the right parcel, and she does not guess.

### 13. The tool says what is wrong

**Picture:** The old line and the new lines of the tool, and the next step that the error names.

1. Zoe repairs the tool.
2. Now it says that this payment does not exist, and it names the tool that lists the real payments.

### 14. Eleven of twenty

**Picture:** The counts of twenty runs before and after, and the three guards in code.

1. After this repair, the same model named the real payment in eleven of twenty runs.
2. The other runs said only that the payment does not exist.
3. That is true, but it is not complete.
4. Then Zoe adds guards in code.
5. They limit the steps and the tokens, and they stop repeated calls.
6. Repair the tool first, and then add guards.

### 15. Four drills

**Picture:** Four cards with the minutes, and the thing that Zoe writes in each.

1. Zoe understands the method now, but she is still slow.
2. So she practices four drills, of eight to twelve minutes each.
3. In the first drill, she writes a function that retries only the right errors.
4. In the second one, she builds a tiny search.
5. The third one is the loop of an agent, with a step limit.
6. The last one checks the answers of a model.

### 16. The script keeps the clock

**Picture:** The line of eight minutes with two voice marks, the tests, the log, and then the model answer.

1. A script prints the task and keeps the clock.
2. It speaks at half time, and again when one minute is left.
3. When Zoe stops, it runs only the tests of that drill.
4. It also writes the result to a log, so she sees when she went over time.
5. Only after her own try does she open the model answer.
6. She explains each line that is different from hers.
7. Try it on the clock first, and read the solution after that.

### 17. How Zoe works on the clock

**Picture:** The method, the three rules, and the practice.

1. How does Zoe work when the clock runs?
2. She reads, she runs one test, and she writes the smallest code that passes it.
3. Own each line, also when an assistant wrote it.
4. When an agent says something false, check first what its tools return.
5. And practice with a clock before the real round.
6. Now go to the practice with the agent on the page.
7. Run it with the fault first, and then with the repair.
8. Your counts can be different from ours.

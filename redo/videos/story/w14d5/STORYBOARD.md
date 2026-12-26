# Coding drill: storyboard

**Claim:** In a coding round, you read first, take one test at a time, repair the cause, and can explain each line, also when an assistant wrote it.

**The idea:** In a coding round, Zoe gets an agent that says something false about a payment that does not exist. She finds the empty result of the tool, writes a red test, repairs the tool with two lines, adds guards, and explains each line on the clock.

| Real thing | In the story |
|---|---|
| The clerk at the counter | The model |
| The phone call to the depot | A tool call |
| The word nothing | An empty result |
| A better answer of the depot | A clear error with the next step |

## Where the comparison stops

1. A clerk can ask again, but a model often fills the gap with a guess. Step 4 says it.
2. The round and the interviewer are a story. The counts of 9, 11 and 3 are real runs of the course with small local models. The red and the green test are a real run of pytest on a short form of the tool.
3. Coding rounds are different in each company. The four kinds come from reports of candidates and interviewers.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | All tests are green, and you get a no |  | 35 s |
| 2 | The agent says something false |  | 31 s |
| 3 | At the post office |  | 26 s |
| 4 | Each part gets its place |  | 29 s |
| 5 | Read first, then one test |  | 35 s |
| 6 | Talk while you work |  | 34 s |
| 7 | Read what the assistant writes |  | 38 s |
| 8 | What does the tool give back? |  | 33 s |
| 9 | Say what is wrong, and what to do next |  | 34 s |
| 10 | Guards for the next fault |  | 36 s |
| 11 | The full job: find the fault |  | 33 s |
| 12 | The full job: red, then green |  | 32 s |
| 13 | The full job: explain each line |  | 35 s |
| 14 | Train with a clock |  | 36 s |
| 15 | Which round do you have? |  | 32 s |
| 16 | Dos and don’ts |  | 35 s |
| 17 | The whole picture, and your turn |  | 30 s |

Total: about 9:24.

### 1. All tests are green, and you get a no

**Picture:** Zoe at home, and beside her the full window of her coding round with the interviewer and a shared editor. Five lines of code grow, and two of them have the mark AI. All tests get green. The interviewer points to line 3, Zoe cannot explain it, and the line turns to clay. At the title, each line has its reason.

1. You are in a coding round. A clock runs, an AI assistant helps you, and your code grows.
2. After forty minutes, all tests are green.
3. Then the interviewer points to one line and asks: why three?
4. You do not know, because the assistant wrote it.
5. You get a no, and your code was right.
6. Coding drills prepare you for this: you train how you work, and not only what you write.
7. In this video, you learn a way to work, you repair an agent, and you train with a clock.

### 2. The agent says something false

**Picture:** A clock with sixty minutes, the chat with the agent, and the list with one real payment.

1. Zoe has such a round today. She has sixty minutes, and the task is a small agent for bills.
2. A user asks: did my payment go through? And the user gives a payment number.
3. The agent answers: no, this payment did not go through.
4. But a payment with this number does not exist. The user only typed a wrong number.
5. So the answer is false, and it sounds sure.
6. Zoe must find the fault, repair it, and explain each step.

### 3. At the post office

**Picture:** A post office with a woman at the counter and a phone. A shelf with parcels in the depot.

1. One day at the post office, Zoe asks at the counter: did my parcel leave?
2. The clerk phones the depot and reads the number aloud.
3. Somebody looks on the shelf, and says only one word: nothing.
4. So the clerk tells Zoe: no, your parcel did not leave.
5. But the number was wrong. No parcel has it. So the clerk said something false, and nobody noticed.

### 4. Each part gets its place

**Picture:** A table: the clerk is the model, the phone call is the tool call, the word nothing is the empty result, a better answer is a clear error.

1. Now put the real parts in their places.
2. The clerk is the model, and the phone call to the depot is a tool call.
3. The word nothing is an empty result. It does not say what is wrong.
4. A better depot says: we have no parcel with this number, look at the list under the name.
5. One thing is different: a clerk can ask again, but a model often fills the gap with a guess.

### 5. Read first, then one test

**Picture:** A circle of five solid blocks: read, say it back, one test, small code, look at the output.

1. How does Zoe start when the clock runs? She does not type. She reads the code and the task.
2. Then she says the task back in two sentences, and she asks about each case that is not clear.
3. Now she writes one test, and she runs it. It is red, because the repair is not there yet.
4. She writes the smallest code that makes it green.
5. She looks at the real output, and only then she takes the next test.
6. So at each moment, she knows what works, also when the time ends.

### 6. Talk while you work

**Picture:** The clock of the round in four parts, and two sentences of Zoe: one says what, the other one says why.

1. The interviewer cannot look into your head. So Zoe says what she thinks.
2. A weak sentence is: now I add an if.
3. A better one is: a wrong number must give an error, so I test this case first.
4. She also looks at the clock. Many candidates say that time was their biggest problem.
5. So she keeps the last ten minutes free, for one more look at the code and for questions.
6. If something is still open then, she says it. A known gap is better than a hidden one.

### 7. Read what the assistant writes

**Picture:** Ten solid blocks, one for each answer of a model: three of them use an old name. An import line with the error.

1. In some rounds, an AI assistant may write a part of the code. But the code is yours.
2. One typical fault is an old name. A library changes, but the model learned much old code.
3. We asked a model on our computer ten times for one import. Three times, it wrote the old name.
4. With the new version, this line stops the program with an error.
5. So Zoe reads the import lines first, and she looks at the version of the library.
6. And for each line, she can say in one sentence why it is there. If not, the line goes out.

### 8. What does the tool give back?

**Picture:** The agent as a glass box: the model asks the tool, and an empty block comes back. The model fills it with a guess.

1. Back to the agent. It has a tool that looks for the status of a payment.
2. For the wrong number, the tool finds no payment, and it gives back the word None.
3. No error comes with it. For the model, this looks like a normal answer.
4. So the model must guess what None means.
5. We ran this twenty times with a small model. Nine times, it said that the payment failed.
6. A longer prompt does not repair the cause. The model still gets no fact.

### 9. Say what is wrong, and what to do next

**Picture:** The empty block becomes a clear error with two parts: no payment with this number; look at the list. The model takes the next step.

1. So Zoe repairs the tool, and not the model. Its new answer has two parts.
2. The first part says what is wrong: no payment with this number.
3. The second part says what to do next: call the tool that lists the payments.
4. And a flag in the result says: this is an error.
5. Now the same model gave no false answer in twenty runs. Eleven times, it named the real payment.
6. The other nine answers were true, but short. So a repair can help and still not be perfect.

### 10. Guards for the next fault

**Picture:** Three gates in front of the loop: eight steps, three equal calls, a limit for tokens. A run in a circle stops at the second gate.

1. The repair helps with this fault. The next one can be different, so Zoe adds three guards.
2. The first guard counts the steps: after eight calls to the model, the run ends.
3. The second one looks for repeats: two equal calls can be a second try, but Zoe stops at three.
4. The third one is a limit for the tokens, so one run cannot cost too much.
5. At each guard, a person takes the case.
6. First repair the cause, and then add the guards. A guard ends a run, but it makes no answer true.

### 11. The full job: find the fault

**Picture:** The list of the job with four questions, and the terminal with the run of the agent: the tool returns None.

1. Now look at the full round, in four questions. Question one: what is wrong?
2. Zoe runs the agent with the question of the user, before she changes anything.
3. She reads the output line by line. The model called the right tool, with the right number.
4. The tool gave back None, and the next line is the false answer.
5. So she says: the model is not the cause. It got no fact.
6. After six minutes, she has the cause, and no new line of code.

### 12. The full job: red, then green

**Picture:** The editor with the test, the terminal with one failed, the repair of three lines, and the terminal with one passed.

1. Question two: how can a test show the fault? She writes one test for the wrong number.
2. The result must be an error, and it must name the next tool.
3. She runs the test, and it is red. Now everybody can see the fault.
4. Question three: what is the smallest repair? The assistant offers a new class with forty lines.
5. Zoe takes two lines of it, because she can explain two lines.
6. She runs the test again, and it is green.

### 13. The full job: explain each line

**Picture:** The code with the three guards, and the question of the interviewer with two answers.

1. Question four: can she explain it? The interviewer points to one number: why three?
2. She says: two equal calls can be a fair second try, and I saw no good run with three.
3. Why a repair and guards? The repair is for this fault, and the guards are for the next one.
4. What is still open? The answer is true now, but it does not always name the real payment.
5. She says how to measure this: twenty runs, and count.
6. The round ends after fifty-five minutes, and each line has a reason.

### 14. Train with a clock

**Picture:** Four thick cards, the drills, with their minutes. A script starts the clock, runs the tests, and writes one line into a log.

1. You cannot learn this way of work in the round. So Zoe trains before.
2. This lesson has four small drills: a retry, a small search, an agent loop, and a test for answers.
3. Each one takes eight to twelve minutes, and it comes with its own tests.
4. A script shows the task and starts the clock. At the end, it runs the tests and writes a log.
5. Only after her own try, she opens the solution, and she explains each line that is different.
6. Then she does the same drill again on another day.

### 15. Which round do you have?

**Picture:** Four cases with their answers.

1. Which kind of round do you get? Ask before, and then train for this one.
2. A project with many files and an assistant? Read first, and check each line of the assistant.
3. One task that grows in levels? Keep the code small, because the next level changes it.
4. A task with a model, such as an agent in a circle? Look first at what the tools give back.
5. A practical task with business rules? Write one example for each rule, and make tests of them.

### 16. Dos and don’ts

**Picture:** Two columns, each rule with its reason.

1. A few rules help in each round.
2. Run the code before you change it, because you must see the fault first.
3. Take one test at a time, because then you always know what works.
4. Say why, and not only what, because the interviewer grades how you think.
5. Do not keep a line that you cannot explain, because somebody will ask.
6. Do not repair the prompt when a tool gives no fact, because the cause stays.
7. Do not open the solution first, because then you do not find it yourself.

### 17. The whole picture, and your turn

**Picture:** The tower again. The interviewer points to the same block, and now it carries its reason. The tower stands. Below: what to do now.

1. Look at the whole picture one more time.
2. Read, say it back, one red test, the smallest code, and a look at the output.
3. When an agent says something false, look first at what its tools give back.
4. Each line in the tower needs a reason, also when an assistant wrote it.
5. Now start the first drill of this lesson, with the clock.
6. Then take one line of your code, and say aloud why it is there.

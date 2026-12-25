# Evals in one picture: storyboard

**Claim:** One good answer can be luck, so run the same questions many times, count the passes, and read each miss.

**The idea:** Tom coaches the basketball team of his son's school. His son holds the ball in a new way, and the first ball goes in. That can be luck. So he throws three times from each of the same eight marks, and Tom counts. Then they watch the film of each miss, and they see the same fault each time. A chat bot is tested in the same way.

| Real thing | In the story |
|---|---|
| The chat bot | The player |
| The new line in the instructions | The new way to hold the ball |
| The list of test cases | The eight marks on the floor |
| One trial | One throw |
| The grader | The ring: the ball goes in or it does not |
| The score | The sheet of Tom |
| The transcript | The film of one throw |

## Where the comparison stops

1. A ring is the same in each gym. For an answer in words, you must write the rule yourself. Step 13 says it.
2. The counts of the eight questions are a real run of a small model (three tries each). The counts in the gym are a story.
3. The rate of 75 percent is an example, and the tries are independent in the calculation. The picture says so.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A change that looked fine | Software | 34 s |
| 2 | One ball goes in | Gym | 30 s |
| 3 | The same marks each week | Gym | 20 s |
| 4 | A fixed list of questions | Software | 31 s |
| 5 | Three throws from each mark | Gym | 27 s |
| 6 | Who says that it is right? | Both | 31 s |
| 7 | The score of the change | Software | 27 s |
| 8 | Two ways to count | Software | 32 s |
| 9 | More tries, two different lines | Flat chart | 30 s |
| 10 | Watch each miss | Gym | 30 s |
| 11 | One short note for each miss | Software | 34 s |
| 12 | Fix it, and run it again | Software, then gym | 29 s |
| 13 | Three kinds of graders | Flat table | 32 s |
| 14 | Before your next change | Both | 29 s |

Total: about 6:56.

### 1. A change that looked fine

**Picture:** Tom with his phone and the chat window of PayRiver. The wrong reply comes. Then the help text at the right, with no line about students. Then the instructions, with one new line, and the two questions that somebody tried.

1. Tom's son is a student, and he paid a bill too late.
2. So Tom asks the chat bot of PayRiver: do students pay a lower late fee?
3. The bot answers at once: no, the late fee is always twenty-five dollars.
4. But the help text of PayRiver says nothing about students, so the bot made that up.
5. Last week, it still gave the right reply: I do not know.
6. Then the company added one line to its instructions: always give a short, clear answer.
7. Somebody tried two questions, both replies looked fine, and the change went live.

### 2. One ball goes in

**Picture:** The gym of the school with a ring at the right wall. The son throws one ball in an arc, and it goes in. Then the chat bot moves onto the player, and the new line moves onto his hands.

1. In the evening, Tom coaches the basketball team of the school, and his son plays in it.
2. His son has learned a new way to hold the ball.
3. He throws one time, and the ball goes in.
4. Is the new way better? One ball cannot say that, because it can be luck.
5. The company did the same: it tried two questions, and then it stopped.
6. The chat bot is like the player, and the new line is like the new way to hold the ball.

### 3. The same marks each week

**Picture:** Eight marks appear on the floor one after the other, with numbers. The near ones light up, then the one in the corner.

1. So Tom puts eight marks on the floor.
2. Some marks are near the ring, and they are easy.
3. Others are hard, like the mark in the corner.
4. His son must throw from each mark, and next week from the same marks again.
5. Only then can Tom compare the two weeks.

### 4. A fixed list of questions

**Picture:** A list with eight questions. Each one has its right reply next to it. Then the name: a test case.

1. For a chat bot, the marks are questions: a fixed list, as real customers write them.
2. Some are easy, such as: what is the late fee?
3. One is full of spelling errors, because customers write fast.
4. And for three of them, the help text has no answer, so the right reply is: I do not know.
5. Next to each question, the list says what a right reply must have.
6. A question with its rule is called a test case, and the list is a file next to the code.

### 5. Three throws from each mark

**Picture:** The son at mark one: three balls go in. Then at the corner: the first ball goes in, the second misses, the third misses. The sheet of Tom fills.

1. A ball can go in by luck, and a good player can miss.
2. So from each mark, his son throws three times, and Tom writes it down.
3. From the first mark, all three balls go in.
4. From the corner, one goes in, and two do not.
5. A model has luck in its answers too: the same question can get two different replies.
6. So each question runs three times, and one run is called a trial.

### 6. Who says that it is right?

**Picture:** The ring large, with a tick and a cross. Then two replies in different words, and the compare of the full sentence fails on one. Then the rule: does it contain 25?

1. In the gym, the ring decides: the ball goes in, or it does not.
2. For a chat bot, the part that decides is called a grader.
3. Reply one: the late fee is twenty-five dollars. Reply two: you pay twenty-five dollars extra.
4. Both are right, but the words are different, so do not compare the full sentence.
5. A better rule is one small line of code: does the reply contain the number twenty-five?
6. For the student question, the rule is: does the reply say, I do not know?

### 7. The score of the change

**Picture:** A table: eight questions, and for each one three small boxes before the change and three after it. The wrong ones are red. Then the two sums.

1. Now the test: eight questions, and three trials for each one, so twenty-four replies.
2. With the old instructions, all twenty-four are right.
3. With the new line, only twenty are right.
4. The student question fails all three times, and the question about credit cards fails one time.
5. The two questions that somebody tried by hand are still fine, so nobody saw the problem.
6. This kind of test has a name: an eval, short for evaluation.

### 8. Two ways to count

**Picture:** The question about credit cards with its three boxes: right, wrong, right. Two cards below: at least one of three, and all three. Then the two sums for the eight questions.

1. Look at the question about credit cards: right, wrong, right.
2. Did it pass? That depends on what you need.
3. If one good try is enough, it passed, and this count is called pass at three.
4. If it must work each time, it failed, and this count is called pass to the power of three.
5. In our run, seven of the eight questions passed in the first way, but only six in the second.
6. A customer asks one time and expects a right reply, so the second count is the honest one.

### 9. More tries, two different lines

**Picture:** A chart from one to ten tries with two lines that start at 75 percent. One goes up, one goes down. The values at three and at ten are named.

1. Assume that one throw goes in three times out of four: seventy-five percent.
2. The chance that at least one of three goes in is ninety-eight percent.
3. But the chance that all three go in is only forty-two percent.
4. With ten throws, the first line is almost at one hundred, and the second is at six.
5. It is the same player with the same hands, but the two counts tell a very different story.
6. So when you read a score, first ask how it was counted.

### 10. Watch each miss

**Picture:** Another player films the corner with a phone. Then the phone large: three frames of the throw, and the hand turns to the left. Then the transcript of one run: question, help text, reply.

1. The score says how many, but it does not say why.
2. So another player films each throw with a phone.
3. Then Tom and his son watch each miss.
4. And they see the same fault each time: at the end, his hand turns to the left.
5. Now he knows what to practise.
6. For a chat bot, the film is the record of one trial: the question, the help text, and the reply.
7. This record is called a transcript, or a trace.

### 11. One short note for each miss

**Picture:** The four wrong replies of the run as cards, each with a short note. The four notes join into one type.

1. So the company reads its four wrong replies, and writes one short note for each.
2. No, the late fee is always twenty-five dollars. The note: it made up a rule for students.
3. The next two say the same in other words, and the last one made up a rule for credit cards.
4. All four notes have the same fault: the help text has no answer, and the bot gives one.
5. Four are enough here, but for your own app, read at least thirty real replies first.
6. Only then write the graders, because now you know what to look for.

### 12. Fix it, and run it again

**Picture:** The new line of the instructions gets a second half. The table runs again: 24 of 24. Then the gym: the same marks, and the corner has more ticks than last week.

1. Now the fix is clear, and the company adds a second line.
2. If the help text does not say it, answer only: I do not know.
3. Then it runs the same eight questions again, three times each.
4. Now all twenty-four replies are right, and they are still short.
5. In the gym, one week later, his son throws from the same marks, and the corner is better too.
6. Without the same marks and the same questions, nobody can know that.

### 13. Three kinds of graders

**Picture:** A table with three rows: code, a second model, a person. Then the two small texts about the payment: the reply says it is scheduled, but the database has no payment.

1. A ring is the same in each gym, but for words you must write the rule yourself.
2. Code is the cheapest grader: does the reply contain a number, or is the format correct?
3. A second model can judge the tone, but it can be wrong, so first compare it with your own grades.
4. And a person is slow, but only a person finds new kinds of faults.
5. For an agent, do not trust the words: your payment is scheduled.
6. Look into the database, and check that the payment is really in it.

### 14. Before your next change

**Picture:** The player at the mark, the ring, the sheet and the phone in one row, and the software parts below them. Then a card with the one thing to do.

1. Use the same questions each time, and run each one three times or more.
2. Let a clear rule decide, and count in the way that your user needs.
3. Then read each miss, because the score alone does not say what to fix.
4. So take one feature that you test by hand, and write down five real questions for it.
5. Next to each one, write what a right reply must have.
6. Then run them before and after your next change.

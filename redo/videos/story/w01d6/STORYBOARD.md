# Evals in one picture: storyboard

**Claim:** One good answer can be luck, so run the same questions many times, count the passes, and read each miss.

**The idea:** Tom is a developer at PayRiver. A teammate changes one line in the instructions of the chat bot. Two questions by hand look fine, and a day later the bot invents a rule. Tom builds an eval: a list of questions with rules, three tries for each one, and a check on each pull request. The basketball team of his son gives the sense of it: the same eight marks, three throws each.

| Real thing | In the story |
|---|---|
| The list of test cases | The eight marks on the floor |
| One trial | One throw |
| The grader | The ring: the ball goes in or it does not |
| The transcript | The film of a miss |

## Where the comparison stops

1. A ring is the same in each gym. For an answer in words, you must write the rule yourself. Step 6 shows it.
2. The counts of the eight questions are a real run of a small model on a laptop (three tries each). The counts in the gym are a story.
3. The rate of 75 percent is an example, and the tries are independent in the calculation. The picture says so.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Two good answers, then a wrong one |  | 43 s |
| 2 | One new line in a pull request |  | 35 s |
| 3 | One ball goes in |  | 24 s |
| 4 | The same marks, three throws each |  | 23 s |
| 5 | A test with the same four parts |  | 34 s |
| 6 | One question with its rule |  | 42 s |
| 7 | Do not compare the full sentence |  | 32 s |
| 8 | Ask each question three times |  | 42 s |
| 9 | Did this question pass? |  | 36 s |
| 10 | More tries, two different lines |  | 32 s |
| 11 | The full job: a red check |  | 41 s |
| 12 | The full job: read each wrong reply |  | 33 s |
| 13 | The full job: repair, and run it again |  | 30 s |
| 14 | Which grader for which question? |  | 45 s |
| 15 | When do you need an eval? |  | 30 s |
| 16 | Dos and don’ts |  | 38 s |
| 17 | The whole picture, and your turn |  | 39 s |

Total: about 9:58.

### 1. Two good answers, then a wrong one

**Picture:** A student at his desk in the night, the phone with the chat bot, and behind the scene the test of the developer as a ladder: each rung is one question. Two rungs get a tick, and the change goes live. The student asks the third question: this rung breaks, and the ball falls to the floor. At the title, the eval tries all the rungs: 3 of 5 are right, so the change does not go live.

1. An AI model writes the answers of your chat bot, and you add one line to its instructions.
2. You try two questions, and both answers are right, so the change goes live.
3. The next day, a student asks something new: do I pay a lower late fee?
4. The bot says no, and it sounds sure. But it knows no rule about students: it made this up.
5. Two questions were not enough, and a user found the fault before you did.
6. You need an eval: a test that asks many questions and counts the right answers.
7. In this video, you build one, you read its score, and it stops a bad change before it goes live.

### 2. One new line in a pull request

**Picture:** Left: Tom at the pull request with one new line for the bot, and two replies that look fine. Right: the chat with the student: the bot says no, but the help text says nothing.

1. Tom is a developer at PayRiver, a company with an app for bills.
2. He works on the chat bot, which answers the customers from a help text.
3. A teammate opens a pull request, a page on GitHub that shows a change to the team.
4. It adds one line to the instructions of the bot: always give a short, clear answer.
5. Tom tries two questions by hand, both replies look fine, and the change goes live.
6. But the help text says nothing about students, so the right reply is: I do not know.

### 3. One ball goes in

**Picture:** The gym of the school. The son throws one ball, and it goes in. Then the eight marks on the floor.

1. In the evening, Tom coaches a basketball team, and his son plays in it.
2. His son has a new way to hold the ball, and the first ball goes in.
3. Is the new way better? One ball cannot say that, because it can be luck.
4. So Tom puts eight marks on the floor, and some are easy and some are hard.

### 4. The same marks, three throws each

**Picture:** The son at the first mark, then in the corner. The sheet of Tom fills with three boxes for each mark. A phone films the misses.

1. From each mark, his son throws three times, and Tom writes it down.
2. From the first mark, all three balls go in, but from the corner, only one.
3. Then they watch the film of each miss, and his hand always turns to the left.
4. Now he knows what to repair, and next week he throws from the same marks again.

### 5. A test with the same four parts

**Picture:** A table with two columns: the gym and the chat bot. It fills row by row: marks and questions, three throws and three tries, ring and rule, film and record. Then the name: eval.

1. Now back to the chat bot of Tom: it needs the same kind of test, with the same four parts.
2. The marks on the floor are a fixed list of questions.
3. Three throws from a mark are three tries of the same question.
4. The ring decides if a ball goes in, and for the bot, a rule in code decides.
5. The film of a miss is the record of one try: the question, the text, and the reply.
6. A test like this has a name: an eval, short for evaluation.

### 6. One question with its rule

**Picture:** The dark editor with cases.jsonl: one line, then more lines. The question and the rule light up. Right: what each kind of question is for.

1. Now Tom builds the test, and he starts with the list of questions.
2. It is a file in the project, next to the code of the bot, and each line is one question.
3. Next to the question, the line says what a right reply must contain.
4. For the late fee, this is the number twenty-five.
5. A question with its rule is called a test case.
6. One question is full of spelling errors, because real customers write fast.
7. And the question about students is in the list too, but the help text has no answer for it.
8. So its rule is: the reply must contain the words, not know.

### 7. Do not compare the full sentence

**Picture:** Two replies with different words. The first rule compares the full text, and one reply fails. The second rule looks for the number, and both pass.

1. How can code know that a reply is right? Ask the bot two times: what is the late fee?
2. Reply one: the late fee is twenty-five dollars.
3. Reply two: you pay twenty-five dollars extra.
4. Both are right, but a rule that compares the full sentence fails for the second one.
5. So change the rule: does the reply contain the number twenty-five?
6. Now both replies pass.
7. The part of the test that says pass or fail is called a grader.

### 8. Ask each question three times

**Picture:** The same question goes to the model three times. The three replies: right, wrong, right. Each one gets a box.

1. A language model writes the replies, and it picks its words with some luck.
2. So the same question can get different replies.
3. Tom asks: is there a fee when I pay by credit card? The help text has no answer.
4. Try one: I do not know, and that is right.
5. Try two: you pay no fee, and that is wrong, because the bot made it up.
6. Try three is right again.
7. With one try, Tom sees only one of these replies, and he can miss the fault.
8. So he writes a script, a small program that asks each question three times.
9. One try is called a trial.

### 9. Did this question pass?

**Picture:** The three boxes at the top. Two cards below: one right reply is enough, and each reply must be right. A tick and a cross. Then who needs which count.

1. Right, wrong, right: did this question pass? That depends on what you need.
2. Some tools give you three drafts, and you pick the best one.
3. Then one right reply is enough, so the question passed, and this count is called pass at three.
4. But a customer asks one time, and that one reply must be right.
5. That can be any of the three tries, so all three must be right, and the question failed.
6. This count is called pass to the power of three, and it is the honest one for a chat bot.

### 10. More tries, two different lines

**Picture:** A chart from one to ten tries with two lines that start at 75 percent. One goes up, one goes down. The values at three and at ten are named.

1. Assume that one try is right three times out of four: seventy-five percent.
2. The chance that at least one of three is right is ninety-eight percent.
3. But the chance that all three are right is only forty-two percent.
4. With ten tries, the first chance is almost one hundred percent, and the second is only six.
5. It is the same bot, but the two counts tell a very different story.
6. So when you read a score, first ask how it was counted.

### 11. The full job: a red check

**Picture:** Left: the list of the job with three questions. Right: the terminal with the run of the old and the new instructions, then the pull request with the red check.

1. Go back to the pull request with the new line, and assume that Tom already has this eval.
2. First, Tom wants to know: does the new line break something?
3. GitHub runs his script for each pull request, before the change goes live.
4. Eight questions with three tries each are twenty-four replies.
5. With the old instructions, all twenty-four are right.
6. With the new line, only twenty are right, so the script ends with an error.
7. GitHub shows a red cross at the pull request, and Tom does not accept the change.
8. The two questions that he tried by hand pass here too, so two questions were not enough.

### 12. The full job: read each wrong reply

**Picture:** The list at the left. Right: the record of one trial, then the four wrong replies with a short note for each one.

1. Next: what went wrong? The score does not say that.
2. So Tom opens the record of each wrong try, and this record is called a transcript, or a trace.
3. It shows the question, the help text, and the reply.
4. He writes one short note for each of the four wrong replies.
5. Three replies made up a rule for students, and one made up a rule for credit cards.
6. All four have the same fault: the help text has no answer, and the bot gives one.

### 13. The full job: repair, and run it again

**Picture:** The list at the left. Right: the instructions in the dark editor with the second line, the terminal with 24 of 24, and the pull request with a green tick.

1. Last: how do they repair it?
2. The teammate adds a second line to the instructions.
3. If the help text does not say it, answer only: I do not know.
4. The same eight questions run again, three times each.
5. Now all twenty-four replies are right, and they are still short.
6. The check is green, and Tom accepts the change.
7. The question about students stays in the list, so this fault cannot come back unseen.

### 14. Which grader for which question?

**Picture:** A table that fills row by row: what you check, the grader, its limit. Last row: the agent and the database.

1. A rule in code is not the only grader, so ask first what you want to check.
2. A number, a word, or a format? Use code, because it is fast and costs almost nothing.
3. The tone of a reply? A second model can judge it, but it can be wrong too.
4. So compare its grades with your own before you trust it.
5. A new kind of fault? Only a person finds it, but a person is slow.
6. And some bots, called agents, also do things for you, such as a payment.
7. The agent can say that the payment is scheduled, but do not trust its reply.
8. Look into the database, and check that the payment is in it.

### 15. When do you need an eval?

**Picture:** Three questions with their answers, one row after the other: only an idea, normal code, a bot that others use.

1. You do not need an eval for everything, so ask three questions.
2. Do you only try an idea? Then ask a few questions by hand, and read the replies.
3. Does your code give the same output each time? Then a normal test is enough.
4. Do other people use your bot, and do you change it? Then you need an eval.
5. Run it for each new instruction, for each new model, and for each change to the help text.

### 16. Dos and don’ts

**Picture:** Two columns that fill line by line.

1. An eval can also fool you, so follow a few rules.
2. Take your first questions from real faults, because your users found them for you.
3. Add questions that have no answer in your text, because there the bot invents one.
4. Read about thirty real replies before you write a grader, so you know what to look for.
5. Do not trust two good replies, because they can be luck.
6. Do not compare full sentences, because a right reply can use other words.
7. And do not show a score alone: say how many tries it had, and how you counted.

### 17. The whole picture, and your turn

**Picture:** The full loop one time: change, eight questions, three tries, grader, green or red, read the wrong replies, repair, and run again. Then a card with the one thing to do.

1. Look at the whole picture one more time.
2. A change comes in, and the script asks the same questions, three times each.
3. The grader says pass or fail for each reply.
4. Green: the change can go live. Red: read each wrong reply, repair the fault, and run it again.
5. One good answer can be luck, so ask the same questions many times.
6. Now take one feature with a model that you test by hand today.
7. Write down five real questions, and next to each one, what a right reply must contain.
8. Then run them before and after your next change.

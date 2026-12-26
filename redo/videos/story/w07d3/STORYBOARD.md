# Building a test set: storyboard

**Claim:** The cases that you practice on cannot prove that you are ready.

**The idea:** Zoe, a developer, adds lines to the prompt of her study bot until twenty test questions pass. Then a student opens an issue: a new question gets a wrong answer. She had the same problem with the theory test of her driving license. After this one comparison, the story is only her work: the issue becomes a case, the case fails, the rule gets repaired, the choice set decides, the holdout checks, and one pull request closes the issue.

| Real thing | In the story |
|---|---|
| The repair set | The exercise sheet with the answers |
| The choice set | The practice test that shows only a score |
| The holdout | The real test |

## Where the comparison stops

1. Zoe gets new questions when she takes the test again. A holdout keeps the same ones, so each run wears it out a little. Step 16 says it.
2. The course, the page, the issue and all questions are examples that we wrote. The answers and counts come from runs on our computer with qwen3.5:4b, read by hand. The scores of Zoe in her driving test are invented.
3. The rule of the crossing (the car from the right goes first) is true in many countries, for a crossing with no signs.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A perfect score, and a wrong answer |  | 44 s |
| 2 | Twenty of twenty, and an issue |  | 33 s |
| 3 | How she got twenty of twenty |  | 37 s |
| 4 | She knew the sheet by heart |  | 27 s |
| 5 | One detail is different |  | 29 s |
| 6 | Three sets, three jobs |  | 47 s |
| 7 | One case is one line |  | 38 s |
| 8 | Twins find a lazy bot |  | 36 s |
| 9 | Not on the page |  | 29 s |
| 10 | Where good cases come from |  | 43 s |
| 11 | The full job: see it fail |  | 29 s |
| 12 | The full job: repair the rule |  | 46 s |
| 13 | The second set decides |  | 29 s |
| 14 | Are twenty cases enough? |  | 46 s |
| 15 | The holdout, then the pull request |  | 45 s |
| 16 | When you need three sets |  | 30 s |
| 17 | Dos and don’ts |  | 47 s |
| 18 | The whole picture, and your turn |  | 34 s |

Total: about 11:08.

### 1. A perfect score, and a wrong answer

**Picture:** A student on steps, the phone with the study bot: one right answer, then a wrong one. Behind the scene, twenty round places with a tick each. The new question fits in none and falls down in red. At the title it gets green and becomes a part of the test set, and the last column of questions gets secret.

1. You build a study bot for a course, and an AI model writes its answers.
2. You test it with twenty questions. All twenty answers are right, so your students get the bot.
3. The next day, a student asks a new question: my report is late, how many points do I get?
4. The bot says forty-five, but sixty-five is right. Your test did not stop this wrong answer.
5. You changed the bot until these twenty questions were right, so the perfect score proved little.
6. You need a better test set: the questions, with right answers, that you check your bot with.
7. In this video, you build one, keep some questions secret, and see when a good score is luck.

### 2. Twenty of twenty, and an issue

**Picture:** The phone of the student with the chat, the issue on GitHub, the course page with the rule, and the terminal of Zoe with 20 of 20.

1. Zoe is a developer, and she made this study bot for a biology course.
2. A student asks a question, and the bot takes the answer from the course page.
3. Zoe has twenty test questions, and a script asks the bot all of them.
4. This morning, a student writes an issue on GitHub, where the team collects its problems.
5. A lab report was worth eighty-five points, but it was two days late.
6. The rule says: ten points less for each day, so sixty-five points are right.

### 3. How she got twenty of twenty

**Picture:** The prompt in the editor with the special line, then the two rows of twenty squares: the known questions and the new ones.

1. Look at the prompt: the text that tells the bot what to do.
2. On the first day, only eleven of the twenty answers were right.
3. So for each wrong answer, Zoe added one line to the prompt.
4. One line says: a report with seventy-five points, sent on Monday at four, gets forty-five.
5. This line repairs one question, but it does not explain the rule.
6. With nine such lines, all twenty answers were right.
7. But the bot only knows these questions by heart.
8. We asked it twenty new ones, and four answers were wrong.

### 4. She knew the sheet by heart

**Picture:** The room of Zoe at home, the exercise sheet, the picture of the crossing with the car from the left.

1. Zoe had the same problem with her driving license.
2. She learned for the theory test at home, with a sheet of twenty questions.
3. The answers were on the back, and she learned them by heart.
4. One picture shows a crossing, and another car comes from the left.
5. She did not need to think, and she said: I go first.
6. After one week, she had twenty of twenty.

### 5. One detail is different

**Picture:** The driving school. Two pictures of the crossing side by side, the wrong answer, and the score 13 of 20.

1. Then she took a practice test at her driving school, with twenty new questions.
2. One picture looked the same, but now the other car came from the right.
3. Zoe answered from memory: I go first.
4. That was wrong, because the car from the right goes first.
5. At the end, the school showed her only a score: thirteen of twenty.
6. She knew the answers of her sheet, but she did not know the rules.

### 6. Three sets, three jobs

**Picture:** Three columns: exercise sheet, practice test, real test. Under each one the set of the bot with its job.

1. The bot has the same problem: it knows only the twenty questions of its test.
2. A test question with its right answer is called a test case.
3. Zoe needs three sets of them, and each case is in one set only.
4. The first is the repair set, like the exercise sheet at home.
5. You read each wrong answer, and you change the bot.
6. The second is the choice set, like the practice test.
7. You see only a score, and it helps you choose between two versions of the bot.
8. The third is the holdout, like the real test: you hold these cases back until the end.
9. So Zoe writes twenty new cases for the choice set, and twenty more for the holdout.

### 7. One case is one line

**Picture:** The editor with testset.jsonl: the parts of the case light up one by one. Right: what each part is for.

1. Now Zoe makes a test case from the issue on GitHub.
2. Her repair set is a file in the project, and each case is one line.
3. First comes the question, in the words of the student.
4. The type is answer, because the course page has the answer.
5. Then comes the fact that a right answer must contain: sixty-five.
6. She does not write a full answer, because the bot can say it in many ways.
7. The source says where the rule is on the course page.
8. Now a script, a small program, can check the answer without her.

### 8. Twins find a lazy bot

**Picture:** A table with two rows, 9:10 and 9:20: the right answer and the answer of the first bot.

1. Some faults hide, and a twin case can find them.
2. A twin is a copy of a case with one detail changed, so that the right answer changes too.
3. One student comes to the exam at nine ten, and asks: can I still start?
4. The twin case has the same question, but at nine twenty.
5. The page allows fifteen minutes, so the right answers are yes and no.
6. The first bot said no to both.
7. If the test has only the second question, no is right, and the fault stays hidden.

### 9. Not on the page

**Picture:** The chat with the invented answer, the course page, and the case with the type refuse.

1. Some questions have no answer on the course page.
2. A student asks: can I write an email to the tutor?
3. The page gives only a room and a time.
4. But the first bot said yes, and it invented this answer.
5. So the type of this case is refuse: the bot must say that the page does not have the answer.
6. Without such cases, a bot that always answers gets a good score.

### 10. Where good cases come from

**Picture:** Three sources from top to bottom, each with a real example, and the file of cases at the right that fills.

1. Where do you find good cases? Take them from real use first.
2. The best ones are real failures, such as the issue about the late report.
3. Next come the questions that students really type, with their mistakes, but without private data.
4. When you have too few, a model can draft more.
5. We did this, and we read each draft.
6. One student asks about a late report, so we keep this question.
7. Another one forgot the microscope, and nobody asks a study bot about that.
8. The model drafts only the question, and you take the right answer from the page.
9. If the model writes both, its mistake looks like the truth.

### 11. The full job: see it fail

**Picture:** Left: the list of the job with five questions. Right: the terminal with the red run.

1. Back to the issue about the late report: now Zoe does the full job.
2. Question one: does the test find the fault now?
3. She runs the script, and it asks the bot all twenty-one questions of the repair set.
4. It looks for the fact in each answer.
5. Twenty answers are right, and the new case fails: sixty-five is not in the answer.
6. This is good, because the test now sees what the student saw.

### 12. The full job: repair the rule

**Picture:** The list of the job. Right: the change in the prompt and on the course page, then the green line and one new red line.

1. Question two: how does she repair the rule, and not only this one question?
2. The rule was on the course page, but in one difficult sentence.
3. So Zoe writes it as a list: for each day, the points that a late report loses.
4. She also takes the nine special lines out of the prompt.
5. Now the bot finds Sunday afternoon in the list: twenty points less, so sixty-five.
6. She runs the script again, and the new case passes.
7. But two other cases fail now, and one of them asks for a third exam.
8. So the new version has nineteen of twenty-one, and the old one has twenty.
9. The old one knows these questions by heart, so this set cannot decide.

### 13. The second set decides

**Picture:** A table: two versions, two sets. The choice set shows only the score.

1. Question three: which version is better, the special lines or the clear rule?
2. Zoe takes the choice set, because its twenty questions are new for both.
3. The version with the special lines gets fifteen of twenty.
4. The version with the clear rule gets nineteen.
5. She looks only at the score, and she does not read the wrong answers.
6. If she reads them, she writes lines for them, and the set becomes a repair set.

### 14. Are twenty cases enough?

**Picture:** Two scales from 50 % to 100 %: the ranges with 20 cases overlap, the ranges with 80 cases do not touch.

1. Question four: is the clear rule really better, or was it only lucky?
2. A score from twenty cases is not exact.
3. Fifteen of twenty is seventy-five percent.
4. But with other questions, it can be as low as fifty-six, or as high as ninety-four.
5. So each score has a range, and here the two ranges overlap.
6. We added sixty new cases to the choice set, and we asked both versions.
7. Of all eighty, the special lines got fifty-seven, and the clear rule got seventy-five.
8. Now the ranges do not touch, and the choice is safe.
9. But four times the cases make a range only half as wide.
10. Start with twenty to fifty cases, and let the set grow.

### 15. The holdout, then the pull request

**Picture:** The list of the job is full. Right: the holdout opens one time, and the pull request shows the case and the repair.

1. Question five: is the bot ready for the students?
2. Before the release, Zoe opens the holdout one time.
3. Eighteen of twenty answers are right, and this is close to the nineteen of the choice set.
4. If it is far below, your repairs fit only the cases that you know.
5. The two wrong answers in the repair set are her next repair.
6. Now she sends the new case and the repair in one pull request.
7. A pull request is a page that shows a change to the team.
8. Her teammate reads the new case and the repair, and says yes.
9. The pull request names the issue, so GitHub closes the issue when the team accepts the change.

### 16. When you need three sets

**Picture:** Three questions from top to bottom, each with its answer at the right.

1. Not each bot needs all three sets, so ask three questions.
2. Do you only try an idea?
3. Then ask five questions by hand, and read the answers.
4. Do you change the bot again and again?
5. Then you need a repair set and a script, because each change can break an old answer.
6. Do you compare two versions, or do other people use the bot?
7. Then add a choice set and a holdout.

### 17. Dos and don’ts

**Picture:** Two columns, four rules each, each with its reason.

1. A test set can also fool you, so follow a few rules.
2. Add a case for each real failure, because the same fault can come back.
3. Take each right answer from the page, not from a model.
4. Check your cases too: when a case has a wrong fact, a right answer fails.
5. When the page changes, change its cases in the same pull request.
6. Do not put the answer to one question into the prompt, because it teaches no rule.
7. Do not read the wrong answers of the choice set.
8. Do not open the holdout each day, because each look tells you a little about it.
9. And do not trust a small lead from twenty cases, because it can be luck.

### 18. The whole picture, and your turn

**Picture:** The trip of one failure from the issue to the pull request, with the three sets. Below: three things to do in the own project.

1. Look at the whole picture one more time.
2. A real failure becomes a case, and the repair set shows that it fails.
3. You repair the rule, and the case passes.
4. The choice set chooses the version, and the holdout checks it before the release.
5. The cases that you practice on cannot prove that you are ready.
6. Now open a project of your own, and find one wrong answer of your bot.
7. Write it as one case, with the fact and the source, and see it fail.

# Cost control and model routing: storyboard

**Claim:** Send easy questions to a small model and hard ones to a large model, and test the answers of both.

**The idea:** Olivia is the developer of an app for choirs. A small model makes the bill twenty times smaller, but a mother gets a wrong answer, and no error comes. The comparison comes one time: the front desk of an animal doctor. Then Olivia writes a rule in code, gives the small model a way up, tests three setups with 24 questions, repairs the rule, and shows cost and answers in one pull request.

| Real thing | In the story |
|---|---|
| The router | The man at the front desk |
| The rule of the router | His two questions |
| The small model | The assistant |
| The large model | The animal doctor |
| Escalation, the way up | The assistant calls the doctor |
| The test with known answers | The doctor looks at some easy cases again |

## Where the comparison stops

1. The assistant knows when a case is too hard. A small model often does not. Steps 4 and 8 say it.
2. The choir and its questions are examples. All replies and counts are real runs on our computer (small: qwen3.5:4b, large: qwen3.5:9b, temperature 0).
3. The cost uses the measured tokens and the example list prices of the lesson (Haiku 5.5 and Sonnet 5.5, October 2026). The dollars for a month are for 10,000 questions a day.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The bill falls, and an answer is wrong |  | 43 s |
| 2 | What does one answer cost? |  | 42 s |
| 3 | The front desk of the animal doctor |  | 28 s |
| 4 | The same desk in the app |  | 33 s |
| 5 | Easy or hard? |  | 37 s |
| 6 | The full job: a rule in code |  | 32 s |
| 7 | The way up |  | 34 s |
| 8 | Wrong, and very sure |  | 34 s |
| 9 | The full job: 24 known questions |  | 32 s |
| 10 | A mistake makes the rule better |  | 36 s |
| 11 | The full job: the pull request |  | 32 s |
| 12 | Where does the router live? |  | 34 s |
| 13 | Do not pay two times |  | 33 s |
| 14 | A limit for each day |  | 32 s |
| 15 | When do you need a router? |  | 26 s |
| 16 | Dos and don’ts |  | 29 s |
| 17 | The whole picture, and your turn |  | 33 s |

Total: about 9:31.

### 1. The bill falls, and an answer is wrong

**Picture:** A high clay column with the bill of the month, 273 dollars. It sinks to a small mint block, 14 dollars. Then a mother with the phone gets the answer: she pays nothing. The page says 9 dollars. Then two models stand side by side, and a sign in front of them sends each question to one of them.

1. An app for choirs answers its singers with a large AI model, and the bill is high.
2. So the team takes a small one. The bill falls from two hundred seventy-three dollars to fourteen.
3. Then a mother asks: my daughter is fourteen, what does she pay for the concert?
4. The app says: she pays nothing. But on the page of the choir, her ticket costs nine dollars.
5. No error comes, so nobody in the team sees this answer.
6. The way out is model routing: easy questions go to the small model, hard ones to the large one.
7. In this video, you build and test a router, so you pay less and know which answers are wrong.

### 2. What does one answer cost?

**Picture:** Olivia, the trace of one question with its tokens, and two price tags. A token of the large model costs 20 times more.

1. Olivia is a developer in this team, and she starts with the price of one question.
2. A model counts text in tokens, small pieces of text, and each token has a price.
3. Every request has two parts: the tokens that go in, and the tokens that come out.
4. Her log shows an average: three hundred twenty-nine tokens in, and twenty-five out.
5. Most of the input is the page with the facts of the choir. It goes in each time.
6. And a token of the large model costs twenty times as much as a token of the small one.
7. So the choice of the model changes the bill more than a shorter prompt.

### 3. The front desk of the animal doctor

**Picture:** The room with the front desk, Olivia on the phone, the dog, the assistant and the doctor.

1. Olivia knows this problem from the doctor of her dog.
2. When she calls, a man at the front desk asks two short questions.
3. A dog with long claws goes to the assistant. A dog with a bad leg goes to the doctor.
4. Sometimes the assistant sees a red paw. Then she stops, and she calls the doctor.
5. And each week, the doctor looks at some easy cases again, to find what nobody saw.

### 4. The same desk in the app

**Picture:** Five rows: desk and router, assistant and small model, doctor and large model, red paw and escalation, second look and test.

1. The app gets the same desk, and it is called a router.
2. It is a few lines of code between the app and the models.
3. The assistant is the small model, and the doctor is the large one.
4. When the small model is not sure, the question goes up. This is called escalation.
5. The weekly look of the doctor becomes a test with known answers.
6. But a small model often does not see its own mistake, so the app needs this test even more.

### 5. Easy or hard?

**Picture:** Two questions as blocks. The first one needs one line of the page. The second one needs two lines and a small sum, and the small model takes the wrong lines.

1. What makes a question hard for a small model?
2. The first question is: when does the rehearsal start?
3. The answer is in one line of the page, and both models say seven.
4. The second question comes from a student: why must I pay thirteen dollars this month?
5. The page has no line for this. The model must take two lines, and put them together.
6. The large model does it: ten dollars for a student, and three because the payment was late.
7. The small model takes a wrong line. It says: twelve dollars are for a lost book.

### 6. The full job: a rule in code

**Picture:** The editor with the function looks_hard. Three questions go through it, two to the small model and one to the large one.

1. Olivia writes a rule that finds such questions.
2. It looks for three words: why, compare and explain.
3. It also looks for a long text, and for two question marks in one message.
4. One sign is enough, and the question goes to the large model.
5. The question about the rehearsal has no sign, so the small model answers it.
6. The student asks why, and this is a sign.
7. No model works for this decision, so the rule itself costs nothing.

### 7. The way up

**Picture:** A question goes to the small model. It says NOT SURE, and the question moves up to the large model. Both are on the bill.

1. A rule does not find every hard question. So the small model gets a way up.
2. Its prompt says: if you are not sure, say not sure.
3. A singer asks: can I come at seven thirty for the concert?
4. The small model says: not sure. The code looks for these two words in each answer.
5. Then it sends the question to the large model, and the answer is no: come at six.
6. You pay both models for this question, so this must happen only for a few of them.

### 8. Wrong, and very sure

**Picture:** The question of the mother runs through both checks. The rule has no sign, the answer has no NOT SURE, and the wrong text reaches her phone.

1. Now look at the question of the mother again, with this router.
2. It has no why and no compare, so the rule sends it to the small model.
3. The small model reads: children under twelve pay nothing. The daughter is fourteen.
4. But it begins with: she pays nothing. Some lines later, the same answer says the opposite.
5. It never says that it is not sure. So the answer goes out, and the mother reads it.
6. The router saves money, but it cannot tell you which answers are wrong.

### 9. The full job: 24 known questions

**Picture:** The terminal with the real counts of three setups. Three columns in 3D show the cost, and under each one the wrong answers.

1. So Olivia writes a test: twenty-four questions of singers, each with its right answer.
2. She runs them three times: only small, only large, and with the router.
3. The small model costs five percent of the large one, but four of its answers are wrong.
4. The large model gives no wrong answer. Two times, it says that it is not sure.
5. The router costs forty-three percent, and two wrong answers come through.
6. The bill shows only the first number. The test shows both.

### 10. A mistake makes the rule better

**Picture:** The two missed questions, the two new words in the rule, and the new result.

1. Which two questions went wrong? Olivia reads them, one after the other.
2. One is about the daughter of fourteen years, and one about a family with three children.
3. Both need the age of a child, so the rule gets two more words: child and daughter.
4. She runs all questions again. Now no answer is wrong, and the cost is forty-nine percent.
5. For the daughter, the large model also says: not sure. Then a person answers the mother.
6. But the two words come from this same test. So Olivia also needs new questions each month.

### 11. The full job: the pull request

**Picture:** The pull request with a table: cost for the month, right answers and wrong answers for three setups. A teammate approves.

1. Olivia opens a pull request, and she puts a table into it, with the bill for one month.
2. Only the large model: two hundred seventy-three dollars, and no wrong answer.
3. Only the small one: fourteen dollars, and four wrong answers.
4. The new router: one hundred thirty-five dollars, and no wrong answer in this test.
5. Her teammate sees the cost and the answers in one place, and approves the change.
6. The questions stay in the project. Each new mistake becomes one more question.

### 12. Where does the router live?

**Picture:** Left: the router in one app. Right: a gateway in front of the models, three apps go through it, and its config file.

1. The change is approved. But where does such a router run? You have two choices.
2. With one app, a function in your own code is enough. Olivia does this.
3. With many apps, put a gateway in front of the models, such as LiteLLM.
4. A gateway is a small server. All apps send their requests to it, and it calls the models.
5. One file lists the models, and one place counts the cost of each app.
6. But the test stays your job, because a gateway does not know the right answers.

### 13. Do not pay two times

**Picture:** Three blocks: the stored answer, the stored start of the prompt, the work for the night, each with its price.

1. The right model answers now, but you can still pay again and again for the same work.
2. Before a concert, many singers ask: when do we come?
3. Store the first answer in a cache, and the next singer gets it without a model.
4. But never store an answer about one person, such as: what do I owe?
5. The page of facts goes in each time. Many providers charge less for a long start that repeats.
6. And work that can wait until tomorrow often costs half the price.

### 14. A limit for each day

**Picture:** A glass that fills up during the day. At 80 percent a message goes to Olivia, at 100 percent the way to the large model closes.

1. One danger stays: a program with a fault can ask all night.
2. So the router adds up the cost of the day, and Olivia sets a limit.
3. At eighty percent, she gets a message, and she can look for the reason.
4. At one hundred percent, the way to the large model closes.
5. In our run, the student then asked again. The small model answered, and it was wrong again.
6. So the limit protects your money. It does not protect the answers.

### 15. When do you need a router?

**Picture:** Three questions in a column, each with the answer at the right.

1. When is a router worth the work? Ask three questions.
2. Is your bill small? Then take one good model, and do something else.
3. Does a small model answer all your test questions? Then use only this one.
4. Are many questions easy, and a few hard? Then build a router.
5. And if a wrong answer can hurt a person, always send this topic to the large model.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do, and three things not to do.

1. Do measure the tokens before you change anything.
2. Do start with a simple rule, and read what it gets wrong.
3. Do show the cost and the wrong answers together.
4. Do test again when a model or a price changes.
5. Do not hope that a small model always says when it is not sure.
6. Do not store answers about one person.
7. Do not celebrate a smaller bill before you read the answers.

### 17. The whole picture, and your turn

**Picture:** The question, the store, the router and the two models in 3D, and the way up. Under it, the table for the own app.

1. So this is the whole picture.
2. A question first goes to the cache, and then to the router.
3. Easy ones go to the small model, hard ones to the large one, and unsure answers go up.
4. A limit protects the day, and a test protects the answers.
5. Now it is your turn.
6. Take twenty real questions of your app, and write down the right answers.
7. Send them to a small model and to a large one. Which ones does the small one get wrong?

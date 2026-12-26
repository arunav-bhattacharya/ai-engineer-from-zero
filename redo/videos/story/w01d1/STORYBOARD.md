# What an AI engineer does: storyboard

**Claim:** An AI engineer builds a product on a model that someone else trained.

**The idea:** Sam is a backend developer. His team wants a support assistant, and his manager sends him three job ads that sound alike. A comparison with a car sorts them: one person builds the engine, one studies the trips, and one buys the engine and builds the car. The AI engineer builds the car. Then Sam does the job for one week: he reads real chats in the trace tool, changes one script, runs the evals and opens a pull request.

| Real thing | In the story |
|---|---|
| The model | The engine |
| The machine learning engineer | The person who builds engines |
| The data scientist | The person who studies trips |
| The AI engineer | The person who builds the car |
| The eval | The brake test with a white line |

## Where the comparison stops

1. An engine gives nearly the same power each time. A model can give a different sentence for the same question. Steps 5 and 9 show it.
2. The numbers of the ads come from the study on the page. A model sorted the ads, so they are close estimates.
3. The week is a sketch, because no study measures the hours. The help pages and the ten questions are a small example, but the two eval results are from real runs.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A great demo, a wrong answer |  | 48 s |
| 2 | Three ads for one job | Flat | 25 s |
| 3 | Two questions for each job | Flat | 34 s |
| 4 | The third kind of person | Flat | 22 s |
| 5 | Engine, trips, car |  | 23 s |
| 6 | Where does the car stop? |  | 22 s |
| 7 | Each job gets its place |  | 32 s |
| 8 | What real jobs ask for | Flat | 32 s |
| 9 | One more slow service | Flat | 21 s |
| 10 | Two answers to one question |  | 34 s |
| 11 | Read real chats first |  | 42 s |
| 12 | Change one thing |  | 31 s |
| 13 | Run the evals |  | 30 s |
| 14 | The change goes live |  | 30 s |
| 15 | Does it need a model? | Flat | 27 s |
| 16 | Six lines before code |  | 42 s |
| 17 | Dos and don’ts |  | 37 s |
| 18 | What an AI engineer does |  | 36 s |

Total: about 9:27.

### 1. A great demo, a wrong answer

**Picture:** A customer, and a large white block, the AI model. In the demo, good answers come out of it. Then a real question gets a wrong answer: the card turns to clay and falls. Three blue parts lock around the block: your rules, tests, limits. Now the right answer comes out.

1. You connect an AI model to your payment app, and in the demo, each answer looks great.
2. Then a real customer writes: I paid two times. When do I get my money back?
3. The app says that it tries the payment again in three days. This answer is wrong.
4. The model writes well, but it does not know the rules of your company.
5. So someone must build the parts around it: your rules, tests for the answers, and a cost limit.
6. This is the job of an AI engineer: to build a product on a model that someone else trained.
7. In this video, you compare this job with two others, and you follow one week of the work.
8. And you see how much of it a developer knows already.

### 2. Three ads for one job

**Picture:** Sam, the message of his manager and three job ads. One question stays open.

1. Sam is a backend developer at a bill-payment company, and his manager sends him three job ads.
2. The manager has one question: which of these three jobs does the team need?
3. The three titles sound alike, but the people do very different work.
4. So what does an AI engineer do all week?
5. And how much of that does a backend developer know already?

### 3. Two questions for each job

**Picture:** A table with the columns starts with and ships. Data scientist and machine learning engineer fill in. Then training: examples go into a model.

1. Sam reads the ads, and the titles do not help him.
2. So he asks two questions about each job.
3. What does this person start with?
4. And what does this person ship?
5. A data scientist starts with business data, and ships reports, forecasts or a small predictor.
6. A machine learning engineer starts with training data, and ships a trained model.
7. A model is a program that sees very many examples, and changes until its guesses get good.
8. This work with the examples is called training.

### 4. The third kind of person

**Picture:** The row of the AI engineer. Below it the assistant in the app: a model inside a product.

1. An AI engineer starts with a model that someone else trained, and ships a product feature on it.
2. The team of Sam needs a support assistant for its app.
3. That is a product feature, so the third kind of person fits.
4. To sort a job, ask what it starts with and what it ships.

### 5. Engine, trips, car

**Picture:** 3D: Sam and his manager. An engine on its stand, a desk with trips, a workshop with a car. Each person has a name card with the work.

1. Sam explains the choice to his manager with a car.
2. The first person builds engines, and this work takes a long time.
3. The second person studies many trips, and learns how people drive.
4. The third person buys a finished engine, and builds a car around it.
5. The third person ends with a car that customers can drive.

### 6. Where does the car stop?

**Picture:** A test track. The car brakes two times and stops in two places. Both are before the white line.

1. This person must also test the car.
2. A driver tests the brakes two times at the same speed.
3. The car stops in a slightly different place each time, and both stops are good.
4. So the test does not ask for one exact place.
5. It asks if the car stops before the white line.

### 7. Each job gets its place

**Picture:** The three places again, now with the names of the jobs. The brake test gets the name eval.

1. Now each job gets its place.
2. The model is the engine, and a machine learning engineer builds it.
3. The data scientist is the person who studies the trips.
4. The AI engineer builds the car around the engine. The car is the product.
5. The brake test has a name too: an eval.
6. An eval is a saved question, with a check on the answer of the model.
7. So the team needs the person who builds the car: an AI engineer.

### 8. What real jobs ask for

**Picture:** 889 ads as a field of small sheets. The guess. Then three bars on one scale: 70, 28.5 and under 2 percent.

1. Is this true for real jobs?
2. One study read eight hundred and eighty-nine ads for AI engineers.
3. Pause, and make a guess.
4. How many of those jobs were mainly about the training of models?
5. Under two percent.
6. About seventy percent were about apps on a model that exists already.
7. Most of the others were platform and backend work around the models.
8. An AI model sorted the ads for the study, so these numbers are close estimates.

### 9. One more slow service

**Picture:** The code of Sam, and the model as one more service: slow, costs money, sometimes wrong. His old skills stand in between.

1. How much of this does Sam know already?
2. Much of it.
3. To his code, the model is one more service that he depends on.
4. It is slow, it costs money for each call, and it is sometimes wrong.
5. Sam knows retries, rate limits and logs, and they all work here.

### 10. Two answers to one question

**Picture:** One question gets two answers. The exact test fails on the second one. The eval checks only the fact.

1. One thing is new for Sam.
2. He asks the assistant two times when a bill is due, and he gets two different sentences.
3. Both are right, because both name the fifth.
4. A normal test compares the exact text, so it fails on the second sentence.
5. An eval checks only the fact: does the answer name the fifth?
6. Both sentences pass, and an answer with a wrong date fails.
7. Think of the brake test: the place can change, but the car must stop before the line.

### 11. Read real chats first

**Picture:** The trace tool with a list of chats and one open trace: the question, the piece that the search found, the wrong answer. Then the notes in groups.

1. Sam takes the job, and he builds a first version of the assistant.
2. Now customers use it. Follow Sam through one week.
3. On the first day, he opens the trace tool. A trace is the saved record of one chat.
4. He reads forty chats, and he writes a note for each mistake.
5. One customer paid the same bill twice, and asks when the money comes back.
6. The assistant says: we try the payment again after three days. This is wrong.
7. The trace shows why: the search found the wrong part of the help pages.
8. This is the largest group of his notes, so this week he works on the search.

### 12. Change one thing

**Picture:** The editor with the script that cuts the help pages. At the right the help page: first cut in the middle of a rule, then cut at the headings.

1. On the second day, Sam opens the script that cuts the help pages into pieces.
2. The assistant searches these pieces, and the model gets the best one.
3. The script makes a cut after one hundred characters, also in the middle of a rule.
4. So the rule about refunds is in three pieces, and no piece has all of it.
5. Sam changes one line. Now the script cuts at the title of each topic.
6. Each piece has one full topic.

### 13. Run the evals

**Picture:** The terminal with two runs: the old pieces and the new pieces. At the right one eval: the question and its fact.

1. Is the new version better? Sam does not guess. He runs his evals.
2. He wrote ten questions when he built the assistant, and for each one, the correct fact.
3. For the question about the money, the fact is: five business days.
4. With the old pieces, seven of the ten answers pass.
5. With the new pieces, nine pass, and the answer about the money is right.
6. One question still fails, so Sam writes it down for later.

### 14. The change goes live

**Picture:** The pull request on GitHub: the change, the reason and the two results. Then the way from a few customers to all customers.

1. At the end of the week, Sam opens a pull request on GitHub.
2. It shows the change, the reason for it, and the two results of the evals.
3. A teammate reads it, and approves it.
4. At first, only a few customers get the new version.
5. Sam watches the traces, and the cost of each chat.
6. If both stay good, all customers get it.
7. This was his week: read, change one thing, test, and watch.

### 15. Does it need a model?

**Picture:** Left: the payment amount and plain code. Right: two messages of customers with the same problem and the model.

1. Then a teammate wants a model in each feature.
2. Sam asks first if the feature needs one.
3. A payment amount must be the same every time, so plain code computes it.
4. But customers describe one problem in many ways.
5. One writes that the autopay did not go through, and another writes that a payment failed.
6. No simple rule catches every form, so a model helps here.

### 16. Six lines before code

**Picture:** The brief of the bill-pay helper: six lines, and each line comes in at its word.

1. The next feature is a helper that prepares payments in the app.
2. Before Sam writes code for it, he writes six lines. They limit the project.
3. The first line names the user. The second line says what the helper may do.
4. It may prepare a payment, but the user must approve it.
5. The third line says how people do this work today.
6. The last three are the cost limit, the worst error, and when the helper asks a person.
7. Each line becomes a test later, so put a number in each limit.
8. You cannot test the word cheap. You can test this: less than one cent for each answer.

### 17. Dos and don’ts

**Picture:** Two columns: three rules to do and three rules not to do, each with its reason.

1. Three rules help you in this job.
2. Read real chats first, because they show you what to repair.
3. Change one thing at a time, so that you know what helped.
4. Run your evals after each change, because a repair can break a different answer.
5. And three things not to do.
6. Do not start with the training of models, because very few of these jobs need it.
7. Do not use a model where a simple rule works.
8. And do not trust a demo: a demo takes a weekend, but reliable behavior takes months.

### 18. What an AI engineer does

**Picture:** The full way: model, assistant, customers, traces, evals. Then the one thing to do today.

1. Now look at the full picture.
2. An AI engineer takes a model that someone else trained, and builds a product with it.
3. Real customers use the product, and each chat leaves a trace.
4. The traces show the mistakes, and one change repairs the largest group.
5. The evals test the change, and then it goes to the customers.
6. Then this circle starts again.
7. Now it is your turn. Take one feature that you want to build with a model.
8. Write its six lines today, with a number in each limit.

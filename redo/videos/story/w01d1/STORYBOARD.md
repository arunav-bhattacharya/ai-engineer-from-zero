# What an AI engineer does: storyboard

**Claim:** An AI engineer builds a product on a model that someone else trained.

**The idea:** Sam gets three job ads that sound alike. He sorts them with two questions: what does the person start with, and what does the person ship? It is like a car. One person builds the engine, one studies the trips, and one buys the engine and builds the car around it. The AI engineer is the builder of the car. Most of the work is to read real outputs and to test each change.

| Real thing | In the story |
|---|---|
| The model | The engine |
| The machine learning engineer | The person who builds engines |
| The data scientist | The person who studies trips |
| The AI engineer | The person who builds the car |
| The eval | The brake test with a white line |

## Where the comparison stops

1. An engine gives nearly the same power each time. A model can give another sentence for the same question. Steps 11 to 13 show it.
2. The numbers of the ads come from the study on the page. A model sorted the ads, so they are close estimates.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Three ads for one job | Flat | 25 s |
| 2 | Two questions for each job | Flat | 29 s |
| 3 | The third kind of person | Flat | 20 s |
| 4 | Engine, trips, car | 3D | 34 s |
| 5 | What real jobs ask for | Flat | 29 s |
| 6 | The skills in the ads | Flat | 23 s |
| 7 | Read real outputs first | Flat | 22 s |
| 8 | One change, then the evals | Flat | 15 s |
| 9 | Little time for prompts | Flat | 17 s |
| 10 | One more slow service | Flat | 20 s |
| 11 | Two answers to one question | Flat | 27 s |
| 12 | Where does the car stop? | 3D | 21 s |
| 13 | Test the fact | Flat | 20 s |
| 14 | Does it need a model? | Flat | 25 s |
| 15 | A demo is not the end | Flat | 10 s |
| 16 | Six lines before code | Flat | 19 s |
| 17 | Three limits | Flat | 17 s |
| 18 | Each line becomes a test | Flat | 14 s |
| 19 | What an AI engineer does | Both | 33 s |

Total: about 6:59.

### 1. Three ads for one job

**Picture:** Sam, the message of his manager and three job ads. One question stays open.

1. Sam is a backend developer at a bill-payment company, and his manager sends him three job ads.
2. The manager has one question: which of these people does the team need?
3. The three titles sound alike, but the people do very different work.
4. So what does an AI engineer do all week?
5. And how much of that does a backend developer know already?
6. Keep that question in mind.

### 2. Two questions for each job

**Picture:** A table with the columns starts with and ships. Data scientist and machine learning engineer fill in. Then training: examples go into a model.

1. Sam reads the ads, and the titles do not help him.
2. So he asks two questions about each job.
3. What does this person start with?
4. And what does this person ship?
5. A data scientist starts with business data, and ships reports, forecasts or a small predictor.
6. A machine learning engineer starts with training data, and ships a trained model.
7. Training means that a program sees a very large number of examples, and changes until its guesses get good.

### 3. The third kind of person

**Picture:** The row of the AI engineer. Below it the assistant in the app: a model inside a product.

1. An AI engineer starts with a model that someone else trained, and ships a product feature on it.
2. The team of Sam needs a support assistant for its app.
3. That is a product feature, so the third kind of person fits.
4. To sort a job, ask what it starts with and what it ships.

### 4. Engine, trips, car

**Picture:** Sam and his manager. An engine on its stand, a desk with trips, a workshop with a car. Then each role gets its name card.

1. Sam explains the choice to his manager with a car.
2. The first person builds engines, and this work takes a long time.
3. The second person studies many trips, and learns how people drive.
4. The third person buys a finished engine, and builds a car around it.
5. The model is the engine, so a machine learning engineer builds it.
6. The data scientist is the person who studies the trips.
7. The AI engineer builds the car, so that customers can drive it safely.
8. So the team needs the person who builds the car.

### 5. What real jobs ask for

**Picture:** 889 ads as a field of small sheets. The guess. Then three bars on one scale: 70, 28.5 and under 2 percent.

1. Is this true for real jobs?
2. One study read eight hundred and eighty-nine ads for AI engineers.
3. Pause, and make a guess.
4. How many of those jobs were mainly about the training of models?
5. Under two percent.
6. About seventy percent were about apps on a model that exists already.
7. Most of the others were platform and backend work around the models.
8. An AI model sorted the ads for the study, so these numbers are close estimates.

### 6. The skills in the ads

**Picture:** Bars with the shares of the study: RAG, prompts, LLM APIs. Then Python with 82.5 percent.

1. The skills in the ads agree with this.
2. The ads ask most for RAG, which finds the right parts of your documents for the model.
3. Then come prompts, and calls to model APIs.
4. Python is the main language, in more than eighty percent of the ads.
5. So learn to build on a model first.
6. Leave the training of models for later.

### 7. Read real outputs first

**Picture:** The conversations as cards. Then the notes go into groups, and the largest group gets the highlight.

1. Now follow Sam through one week.
2. This week is a sketch, because no study measures the hours.
3. On the first day, he reads forty real conversations of the support assistant, and he notes each mistake.
4. Then he puts the notes in groups.
5. The largest group is "found the wrong document", so this week he works on the search.

### 8. One change, then the evals

**Picture:** A document in new pieces, the saved questions with a check on each answer, then the way to the customers and the cost.

1. He changes how the documents are divided.
2. Then he runs his evals, a set of saved questions with a check on each answer.
3. At the end of the week, the change goes to customers, and he watches the cost.

### 9. Little time for prompts

**Picture:** One bar for the development time with 60 to 80 percent, one bar for the ads with 4.5 percent.

1. Very little of this week is prompt writing.
2. Two teachers of evals say that they spend sixty to eighty percent of their development time on errors and evaluation.
3. But under five percent of the ads name evaluation.
4. Read real outputs first, and test each change.

### 10. One more slow service

**Picture:** The code of Sam, and the model as one more service: slow, costs money, sometimes wrong. His old skills stand in between.

1. How much of this does Sam know already?
2. Much of it.
3. To his code, the model is one more service that he depends on.
4. It is slow, it costs money for each call, and it is sometimes wrong.
5. Sam knows retries, rate limits and logs, and they all work here.

### 11. Two answers to one question

**Picture:** The agent asks two times for one payment. Then one question with two answers, and the exact test fails.

1. One old skill becomes more important.
2. An agent is a model that asks your code to run functions.
3. It can ask for the same payment twice, so a repeated call must not pay two times.
4. One thing is new.
5. Ask twice when a bill is due, and you can get two different sentences.
6. Both can be right.
7. A normal test compares the exact text, so it fails on one of them.

### 12. Where does the car stop?

**Picture:** A test track. The car brakes two times and stops in two places. Both are before the white line.

1. The builder of a car has the same problem.
2. A driver tests the brakes two times at the same speed.
3. The car stops in a slightly different place each time, and both stops are good.
4. So the test does not ask for one exact place.
5. It asks if the car stops before the white line.

### 13. Test the fact

**Picture:** The two answers and a wrong one go through the check for the 5th. Two pass, one fails.

1. The answers of the assistant need the same kind of test.
2. An eval checks the fact in the answer, such as the due date.
3. Both sentences name the fifth, so both pass.
4. An answer that only names a late fee does not pass.
5. So test the fact, and let the words change.

### 14. Does it need a model?

**Picture:** Left: the payment amount and plain code. Right: two messages of customers with the same problem and the model.

1. Then a teammate wants a model in each feature.
2. Sam asks first if the feature needs one.
3. A payment amount must be the same every time, so plain code computes it.
4. But customers describe one problem in many ways.
5. One writes that the autopay did not go through, and another writes that a payment failed.
6. No simple rule catches every form, so a model helps here.

### 15. A demo is not the end

**Picture:** A time line: a weekend for a demo, months for reliable behavior. Then the simple rule.

1. Then plan the time.
2. A demo can take a weekend, and reliable behavior takes months.
3. If a simple rule works, use the rule.

### 16. Six lines before code

**Picture:** The brief of the bill-pay helper. The first three lines come in one by one, then the payment waits for the yes of the user.

1. Before Sam writes code, he writes six lines.
2. They limit the project.
3. The first three name the user, the action that the helper may do, and how people do this work today.
4. For example, the helper may prepare a payment, but the payment runs only after the user approves it.

### 17. Three limits

**Picture:** The same brief. The last three lines come in one by one.

1. The other three are limits.
2. One is the cost for each turn, for example under one cent.
3. One is the error that must never happen: a payment without approval.
4. The last line says when the helper stops, and gives the case to a person.

### 18. Each line becomes a test

**Picture:** The real output of the check script. The word cheap gets WEAK, the number gets ok.

1. Without such lines, a project grows until nobody can test it.
2. With them, each line becomes a test later.
3. So put a number in each limit.
4. The word "cheap" cannot become a test.

### 19. What an AI engineer does

**Picture:** Sam with the car and the finished list of the lesson. Then the two things to do.

1. An AI engineer builds a product on a model that someone else trained.
2. Most of the week goes to real outputs, errors and tests.
3. Much of the work around the model is backend work that you know.
4. Sort a job by what it starts with and what it ships.
5. Ask first if a feature needs a model.
6. And write six lines before you write code.
7. Now go to the page, and run the script that sorts the three ads.
8. Then write the six lines for your own project.

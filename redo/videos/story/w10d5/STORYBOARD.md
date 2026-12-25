# Cost control and model routing: storyboard

**Claim:** Send easy questions to a cheap model, hard ones up, and check both.

**The idea:** Each question to the assistant of a choir goes to an expensive model, also the question about the start of the rehearsal. Olivia knows a better way from the animal doctor: a man at the front desk asks two questions, and then the assistant cuts the claws or the doctor looks at the leg. An app does the same with a router, a small model and a large model. The assistant calls the doctor when she sees a red paw, but a small model is often wrong and sounds sure. So a test must check the easy answers too.

| Real thing | In the story |
|---|---|
| The router | The man at the front desk |
| The rule of the router | His two questions |
| The small model | The assistant |
| The large model | The animal doctor |
| Escalation, the way up | The assistant calls the doctor |
| The test with known answers | The doctor looks at some easy cases too |
| A new word in the rule | The third question on the phone |

## Where the comparison stops

1. The assistant knows when a case is too hard. A small model often does not. Step 10 says it.
2. The cache, the lower price for work that waits and the limit for each day have no partner at the animal doctor. Steps 14 and 15 show them flat.
3. The page of the choir and its questions are examples. All replies and counts are real runs on our computer (small: qwen3.5:4b, large: qwen3.5:9b, temperature 0). The cost uses the example list prices of the lesson (Haiku 5.5 and Sonnet 5.5, October 2026) with the measured tokens.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The same price for each question | Software | 25 s |
| 2 | What one answer costs | Software | 30 s |
| 3 | Only the small model? | Software | 33 s |
| 4 | Olivia calls about her dog | 3D | 30 s |
| 5 | Another day, another room | 3D | 27 s |
| 6 | The same desk in the app | Both | 25 s |
| 7 | A rule that costs nothing | Software | 29 s |
| 8 | A red paw | 3D | 25 s |
| 9 | Two words open the way up | Software | 37 s |
| 10 | Wrong, but very sure | Both | 35 s |
| 11 | The doctor looks at easy cases | 3D | 27 s |
| 12 | Test each way | Software | 30 s |
| 13 | A better rule | Software | 32 s |
| 14 | The same question again | Software | 43 s |
| 15 | A limit for each day | Software | 32 s |
| 16 | Try it | Both | 28 s |

Total: about 8:09.

### 1. The same price for each question

**Picture:** A singer with a phone and the chat of the choir. At the right the large model. The question and its short answer. Then Olivia, who pays.

1. The singers of a choir can ask its assistant, day and night.
2. One of them asks: when does the rehearsal start?
3. The app sends this question to a large language model, and the answer comes back: at seven.
4. The choir pays for each answer, and Olivia looks after the money.
5. She sees that this short question goes to an expensive model.
6. Does each question need this model?

### 2. What one answer costs

**Picture:** The page of the choir and the question go into the model as tokens. Two models give the same answer. Two bars in scale: 1 and 20.

1. A model reads and writes tokens, small pieces of text, and each token has a price.
2. For one answer, it reads the page with the facts of the choir, and then the question.
3. We gave this question to two models on our computer, a small one and a large one.
4. Both models said seven, so both answers are right.
5. But on a real price list, a token of a large model costs twenty times as much.
6. So for this question, the choir pays too much.

### 3. Only the small model?

**Picture:** The question of a student. At the left the reply of the small model with two false reasons, at the right the reply of the large one.

1. So can Olivia take the small model for all questions?
2. A student asks: why must I pay thirteen dollars this month?
3. The small model says: twelve dollars for a lost book, and one dollar for a late fee.
4. This is wrong, because the student did not lose a book.
5. The large model finds the reason: ten dollars for the month, and three for a late payment.
6. The small model is too weak for some questions, and the large one is too expensive for the others.
7. So somebody must look at each question first.

### 4. Olivia calls about her dog

**Picture:** Olivia with her dog and her phone. The practice: the front desk, the room of the assistant, the room of the doctor. The dog goes to the assistant.

1. Olivia knows such a decision from her dog.
2. His claws are too long, so she calls the animal doctor.
3. A man at the front desk takes the call, and he asks two questions.
4. Does the dog walk normally, and does he eat?
5. Olivia says yes two times, so the man sends the dog to the assistant.
6. She cuts the claws, and the doctor does not have to come.
7. One hour of the doctor costs much more than one hour of the assistant.

### 5. Another day, another room

**Picture:** The same places. The dog holds one leg up. The same two questions, one no. The dog goes to the doctor.

1. Some weeks later, the dog holds one leg up.
2. Olivia calls again, and the man asks the same two questions.
3. This time the dog does not walk normally.
4. So the man sends him directly to the doctor, and not to the assistant first.
5. The doctor looks at the leg, and he finds a small thorn.
6. The man at the desk is not a doctor, but two simple questions are enough for his decision.

### 6. The same desk in the app

**Picture:** The front desk, the assistant and the doctor. Each real part comes beside its person: the router, the small model, the large model.

1. The app of the choir can also have a front desk.
2. The small model does the job of the assistant: it answers the easy questions.
3. The large model is the doctor, and it gets only the hard questions.
4. The man at the desk becomes a few lines of code between the app and the models.
5. This code is called a router, because it picks the route of each question.

### 7. A rule that costs nothing

**Picture:** The real rule in code. Below it two questions go through it: one to the small model, one to the large model.

1. The router also has simple questions for each message.
2. This real rule looks for three words: why, compare and explain.
3. It also counts the question marks, because two questions in one message are harder.
4. The question about the rehearsal has none of these signs, so it goes to the small model.
5. The student asks why, so this question goes to the large model, and the reason is right.
6. No model reads the question for this decision, so the rule costs nothing.

### 8. A red paw

**Picture:** The room of the assistant, large. She stands at the table with the dog. A red paw. The doctor comes in. Beside it the bill with two lines.

1. Two questions on the phone do not find everything.
2. On his next visit, the dog comes only for his claws again, so he goes to the assistant.
3. But she sees that one paw is red.
4. She does not guess: she stops, and she calls the doctor.
5. Now Olivia pays for the assistant and for the doctor.
6. This is fine, because it happens only with a few dogs.

### 9. Two words open the way up

**Picture:** The sentence in the prompt. A question about 7:30 pm. The small model says NOT SURE, the code finds it, the large model answers.

1. The small model also needs a way to the large one.
2. So its instructions have this sentence: if you are not sure, say not sure.
3. A singer asks: I can only come at seven thirty, is that fine for the concert?
4. In our run, the small model said: not sure.
5. The code finds these two words, and it sends the question to the large model.
6. The large model says no, because all singers must come at six.
7. This way up is called escalation, and the choir pays for both answers.
8. If the large model is not sure either, the question goes to Olivia.

### 10. Wrong, but very sure

**Picture:** The question about the daughter, 14 years. The line of the page. The real reply of the small model with its first and its later sentence. The code looks for NOT SURE and finds nothing.

1. But this way up has a hole.
2. A mother asks: my daughter is fourteen, what does she pay for the concert?
3. The page says: a ticket costs nine dollars, and children under twelve pay nothing.
4. The small model begins with: she pays nothing.
5. Some lines later, the same reply says that she must pay the full price.
6. It never says not sure, so the code sends this reply to the mother.
7. No error comes, and nobody sees the mistake.
8. The assistant sees a red paw, but a small model often does not see its own mistake.

### 11. The doctor looks at easy cases

**Picture:** The room of the assistant with the doctor in it. He looks at a dog that was there only for its claws. Then the front desk gets a third question.

1. The doctor knows that the assistant can also miss something.
2. So each week, he looks at some of the dogs that only she saw.
3. One of them came for his claws, but the doctor finds a sore paw.
4. Nobody asked about it on the phone.
5. So the man at the desk gets a third question: does the dog lick his paw?
6. The doctor checks the easy cases, and the front desk gets better questions.

### 12. Test each way

**Picture:** A table that fills with the voice: small only, large only, the router. Right answers, wrong answers, not sure, cost as a bar.

1. The app needs the same check.
2. We wrote twenty-four questions of singers, and we know the right answer to each one.
3. The small model alone gives eighteen right answers and four wrong ones.
4. The large model gives twenty-two right answers, and two times it says not sure.
5. The router gives twenty-one right answers, for less than half the cost of the large model.
6. But two wrong answers still come through.
7. The bill alone does not show them: only a test does.

### 13. A better rule

**Picture:** The two questions with a wrong answer. Both are about a child. The rule gets two more words. The test runs again: 0 wrong.

1. Which two questions went to the wrong model?
2. One is the question about the daughter of fourteen years.
3. The other one is from a family with three children, and only two of them are under twelve.
4. Both are about the age of a child, so we gave the rule two more words: child and daughter.
5. Then we ran all twenty-four questions again.
6. Now no wrong answer comes through, and the cost is about half of the large model.
7. New questions bring new mistakes, so add each one to the test.

### 14. The same question again

**Picture:** Many singers ask the same question. The first answer is kept in a store. Then a long prompt with an equal start, and a pile of jobs for the night.

1. The right model answers now, but the choir can still pay two times for the same work.
2. Before a concert, many singers ask: when do we come?
3. The app can keep the first answer and give it to all the others, without a model.
4. This store is called a cache, and it is only for answers that are the same for everybody.
5. What do I owe has a different answer for each singer, so it never goes into the cache.
6. For each question, the model also reads the same page of facts again.
7. If this start is long and always equal, some providers read it for a tenth of the price or less.
8. And work that can wait until tomorrow often costs half the price.

### 15. A limit for each day

**Picture:** A bar that fills with the cost of the day. At 80 percent an alert to Olivia, at 100 percent the way to the large model closes. Then the student asks again.

1. One danger is still open: a program with a fault can ask all night.
2. So the router adds up the cost of each answer, and the choir sets a limit for the day.
3. At eighty percent of the limit, Olivia gets a message, and she can look for the reason.
4. At one hundred percent, the router stops all calls to the large model.
5. In our run, the student asked again after that, and the small model gave the wrong reason.
6. So the limit protects the money, but not the answers.

### 16. Try it

**Picture:** A list with four things to do. At the right the front desk, Olivia and her dog.

1. Take twenty real questions of your own app, and write down the right answers.
2. Send all of them to a small model and to a large one, and compare.
3. Then write one simple rule for the hard ones, and give the small model a way up.
4. Test again, and count the wrong answers next to the cost.
5. The choir pays about half now, and the student knows the right reason.
6. And the dog of Olivia walks normally again.

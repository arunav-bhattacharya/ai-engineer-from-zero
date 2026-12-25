# Agent patterns: storyboard

**Claim:** Split one big prompt into small calls with the simplest pattern that passes your tests, and check each plan in code before it runs.

**The idea:** Nina gets a wrong reply from a bot, and one big prompt did four jobs, so nobody can see which job failed. A bank solves this with four desks: one person sorts, one looks up, one writes, one checks. An app does it with small calls to a model, in five patterns. And a large payment needs a second person who compares the form with the rules: in an app, this is plain code that reads the plan first.

| Real thing | In the story |
|---|---|
| One big prompt | One clerk who does four jobs |
| Several small calls | Four desks |
| The lead model | The head of the team |
| The plan of the model | The payment form |
| The check in code | The second person with the rules |

## Where the comparison stops

1. Clerks remember past mistakes. Each call to a model starts fresh.
2. The patterns of Anthropic and the number fifteen come from its two posts of December 2024 and June 2025.
3. The replies of the bot are short examples. The limits and the messages of the plan checker come from the code of the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One prompt, four jobs | Flat | 30 s |
| 2 | One clerk, or four desks | 3D | 32 s |
| 3 | Five patterns connect small calls | Flat | 43 s |
| 4 | Routing: one word picks the path | Flat | 24 s |
| 5 | Three checks at the same time | Flat | 33 s |
| 6 | A lead model splits the task | Flat | 22 s |
| 7 | The head of the team | 3D | 18 s |
| 8 | The most expensive pattern | Flat | 22 s |
| 9 | One writes, one grades | Flat | 33 s |
| 10 | Two risks of the loop | Flat | 20 s |
| 11 | Write the plan before you pay | Flat | 34 s |
| 12 | The second person at the bank | 3D | 22 s |
| 13 | Code checks only your rules | Flat | 20 s |
| 14 | How an agent fails | Flat | 20 s |
| 15 | Keep three scores | Flat | 24 s |
| 16 | The simplest pattern that works | Flat | 30 s |

Total: about 7:05.

### 1. One prompt, four jobs

**Picture:** Nina and the bill bot with a wrong reply. Behind it one big prompt with four jobs in it, each one with a question mark.

1. Nina asks the bill bot a question.
2. Why was I charged a late fee this month?
3. The reply is wrong.
4. One big prompt did the full job.
5. It put a label on her question, looked things up, wrote the reply and checked it.
6. Nobody can see which of these four jobs failed.
7. So nobody knows what to repair.
8. How do you split such a job into parts that you can check?
9. Keep that question in mind.

### 2. One clerk, or four desks

**Picture:** The back office of a bank: one clerk with four jobs. Then four desks in a row, and the letter goes from desk to desk.

1. Nina also writes a letter to her bank, and a wrong reply comes back.
2. One clerk opened the letter, looked at the account, wrote the reply and checked it.
3. Where did the mistake start? The clerk does not know.
4. So the bank gives the work to four people at four desks.
5. The first one sorts the letters, and the second one looks at the account.
6. The third one writes the reply, and the last one checks it.
7. Now the bank can see at which desk a mistake starts.

### 3. Five patterns connect small calls

**Picture:** A table with five small drawings that fills with the voice. Who fixes the path: your code or a model.

1. The team splits the work into several small calls to a model.
2. Now each call has one job, and you can see which one fails.
3. Five common patterns connect such calls.
4. In a chain, each step works on the output of the step before.
5. With routing, a first call sends the question to the right place.
6. With parallel calls, several checks run at the same time.
7. In the fourth pattern, a lead model splits the task for other models.
8. In the fifth, one model writes and another one grades.
9. In the first three, your code fixes the path.
10. In the fourth, a model picks the parts itself.
11. Pick the simplest pattern that passes your tests.

### 4. Routing: one word picks the path

**Picture:** The question goes to the router, the word billing comes out, and code picks one of three prompts. Then the wrong way in red.

1. The question of Nina comes in again.
2. A small first call reads it and returns one word: billing.
3. Your code then picks the billing prompt.
4. This is routing.
5. The danger is a wrong label.
6. If her question goes to the payments prompt, she gets a confident, wrong answer.
7. So test the router alone, with questions whose label you know.

### 5. Three checks at the same time

**Picture:** The draft with three checks beside it. The check on promises stops it. Then three bars on a time line, one after another and at the same time.

1. Next, three checks read the draft at the same time.
2. Is it polite?
3. Is it clear?
4. Does it promise money back?
5. The last check finds a promise, so the draft does not go out.
6. Pause, and make a guess.
7. Three checks run at the same time.
8. What do you save?
9. You save time, and not money.
10. The wait is about as long as the slowest check, but you pay for all three.
11. Parallel calls cut the wait, and not the cost.

### 6. A lead model splits the task

**Picture:** The task of Nina, the lead model, two workers and one merged reply.

1. Now Nina asks for more.
2. She wants to compare a bank payment with a card payment.
3. Nobody wrote a list of steps for that.
4. So a lead model picks the parts itself: the cost and the speed.
5. Two worker models answer, one for each part.
6. Then the lead merges the two answers into one reply.

### 7. The head of the team

**Picture:** The office: the head of the team at her desk, two clerks at their desks. The file goes out in two parts and two notes come back.

1. A bank does the same with a large and unusual case.
2. The head of the team reads the file, and she splits the work.
3. One clerk looks at the cost, and another clerk looks at the time.
4. Then she writes one answer from their two notes.

### 8. The most expensive pattern

**Picture:** Two bars to scale: the tokens of a chat, and fifteen times as many.

1. This pattern fits research, because the next search depends on what the first one found.
2. But it is expensive.
3. Anthropic reported that its research system used about fifteen times the tokens of a chat.
4. Tokens are the pieces of text that you pay for.
5. Use a lead model only when nobody can list the parts in advance.

### 9. One writes, one grades

**Picture:** The writer, the count of words in code, the judge. Round one fails because the date is missing, round two passes.

1. For her next payment, Nina gets a short message.
2. One model writes it, and a second call grades it.
3. The second one is the judge.
4. First, plain code counts the words.
5. A draft that is too long fails at once, for free.
6. Then the judge reads the draft.
7. Does it state the amount and the date?
8. Does it promise nothing extra?
9. The first draft has no date, so the judge says what to repair.
10. The writer tries again, and the second draft passes.

### 10. Two risks of the loop

**Picture:** Left: writer and judge agree on a wrong draft. Right: three rounds and then a person.

1. This pattern has two risks.
2. The writer and the judge can agree on something wrong.
3. So test the judge on drafts that you graded yourself.
4. And a judge that never says yes keeps the loop alive.
5. So set a limit.
6. After three rounds with no pass, a person takes over.

### 11. Write the plan before you pay

**Picture:** The plan with two steps as JSON. Four checks in code. The amount of 900 is over the limit of 500. A new plan.

1. Now Nina wants to pay nine hundred dollars.
2. A bad payment costs money, so a model first writes the full plan, with every step.
3. Nothing runs yet.
4. Then plain code reads the plan.
5. Does each tool exist?
6. Does each step have the right values?
7. Does a step repeat?
8. Is the amount under the limit?
9. The limit is five hundred dollars, so the plan fails.
10. The error goes back to the model, and it writes a new plan.
11. After three plans, a person takes the task.

### 12. The second person at the bank

**Picture:** The office: a clerk with a payment form, a second person with the rules. The form goes back.

1. The bank does the same with a large payment.
2. A clerk writes each step on a form, and no money moves yet.
3. A second person compares the form with the rules of the bank.
4. The amount is over the limit, so the form goes back.
5. The clerk is the model, and the second person is your code.

### 13. Code checks only your rules

**Picture:** The output of the plan checker for six plans. Two payments with two dates pass. The new rule stops them.

1. Do not ask the model if its own plan is good.
2. Code is exact.
3. But code checks only the rules that you wrote.
4. In the lab, a double payment with two different dates still passes.
5. You add the rule that stops it.
6. Check a plan in code before anything runs.

### 14. How an agent fails

**Picture:** A grid of runs with some red ones. Five kinds of failure come in one by one.

1. How often does the agent fail?
2. One run cannot tell you, so run a set of tasks, several times each.
3. An agent fails in a few ways that repeat.
4. The plan is bad, or the tool is wrong.
5. It sends wrong values, it wastes steps, or it does not stop.

### 15. Keep three scores

**Picture:** A score sheet: end state, rejected plans, cost. Few tools with clear names.

1. So keep three scores.
2. First, the end state: is the payment really there?
3. Second, the errors: how many plans did your code reject?
4. Third, the cost: how many steps, tokens and seconds did each task use?
5. More tools bring more wrong choices, so give the agent few tools, with clear names.
6. Name each kind of failure, because each one needs its own check.

### 16. The simplest pattern that works

**Picture:** The six rules come one by one, each with its small drawing. Then the lab with the plan checker.

1. Split one big prompt into small calls, and you can see which part fails.
2. Start with the simplest pattern.
3. Let your code fix the path when you can list the steps.
4. Use a lead model only when you cannot.
5. Put a limit on every loop.
6. And check a plan in code before it touches money.
7. Now go to the lab on the page.
8. Give the plan checker a plan that pays two times, and write the rule that stops it.

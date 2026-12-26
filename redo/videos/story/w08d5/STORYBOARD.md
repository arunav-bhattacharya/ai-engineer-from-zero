# Agent patterns: storyboard

**Claim:** Split one large prompt into small steps, connect them with the smallest pattern that passes your tests, and check each plan in code.

**The idea:** A customer asks one small question, and an AI system starts fifty helpers. Nina has the other extreme: one large prompt with four jobs, and a wrong reply that nobody can explain. The bank with one clerk and then four desks comes one time, near the start. After that, the story is only her work: she splits the prompt, counts each step, repairs two of them, and meets one pattern after the other when a new kind of message needs it.

| Real thing | In the story |
|---|---|
| The label step (router) | The desk that sorts the letters |
| The step that finds the payment | The desk that looks at the account |
| The writer | The desk that writes |
| The check | The desk that reads the reply |

## Where the comparison stops

1. A clerk remembers past mistakes. Each call to a model starts with no memory of the last one.
2. The messages, payments and names are examples. The replies and the counts are from real runs of qwen3.5:4b on a laptop, with 12 to 20 replies for each number. That is a small test.
3. The fifty helpers and the fifteen times are from the report of Anthropic about its research system.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Fifty helpers for one date |  | 36 s |
| 2 | A friendly reply, a wrong rule |  | 30 s |
| 3 | Four jobs in one prompt |  | 29 s |
| 4 | One clerk, then four desks |  | 35 s |
| 5 | The same four desks in code |  | 28 s |
| 6 | Each step gets a score |  | 27 s |
| 7 | Repair one step alone |  | 35 s |
| 8 | The label picks the way |  | 30 s |
| 9 | Three checks at the same time |  | 29 s |
| 10 | When nobody knows the steps |  | 29 s |
| 11 | What a lead costs |  | 36 s |
| 12 | One writes, one judges |  | 36 s |
| 13 | Read the plan before it runs |  | 36 s |
| 14 | The plan goes around the limit |  | 23 s |
| 15 | Code knows only your rules |  | 29 s |
| 16 | Which pattern do you need? |  | 40 s |
| 17 | Dos and don'ts |  | 35 s |
| 18 | The whole picture, and your turn |  | 35 s |

Total: about 9:38.

### 1. Fifty helpers for one date

**Picture:** A customer with a phone. Her small question becomes one block on the floor. It starts a helper, then two, then rows of them, until fifty blocks fill the floor and turn to clay. The answer is one date.

1. A customer asks your app one small question: when is my water bill due?
2. An AI model takes the question, and it starts a helper. Then one more, and one more.
3. Soon, fifty AI helpers look for one date. The customer waits, and you pay for all of them.
4. This really happened, in an early research system of the company Anthropic.
5. For this question, one call was enough. The way you connect such calls is an agent pattern.
6. In this video, you see five patterns, their price, and how to pick the smallest one that works.

### 2. A friendly reply, a wrong rule

**Picture:** The issue on GitHub, the chat of the customer in the phone, and the rule of the company.

1. Nina, a developer, has the opposite problem. Her support bot does all its work in one call.
2. In the morning, she reads an issue. A customer paid the water bill two times, and asked for help.
3. The bot wrote to him: a refund is your choice. A refund is money that goes back.
4. That is wrong. In this company, a person of the team decides about each refund.
5. The reply was friendly and short, so no program stopped it.

### 3. Four jobs in one prompt

**Picture:** The large prompt in the editor with four numbered jobs. A row of replies, some of them clay.

1. Nina opens the prompt, the text that tells the model what to do. It has four jobs.
2. Sort the message, find the payment, write the reply, and check the reply.
3. She sends messages about a refund again, twenty times. Eight replies break the rule.
4. But which job went wrong? Only the last text comes out, so she cannot see it.
5. And a new line for one job can change the other three jobs too.

### 4. One clerk, then four desks

**Picture:** A bank office with one clerk and a wrong letter. Then four desks in a line, and a paper that goes from desk to desk.

1. A bank had the same problem with its letters. One clerk did all: open, look up, write and check.
2. One day, a wrong letter went out. Where did the mistake start? The clerk did not know.
3. So the bank gave the work to four desks. The first one sorts the letters.
4. The second desk looks at the account, the third one writes, and the last one checks.
5. Each desk writes its result on the paper, and gives the paper to the next desk.
6. Now the bank sees at which desk a mistake starts.

### 5. The same four desks in code

**Picture:** The large block splits into four solid blocks in a line. A card moves through them and gets a result at each one.

1. Nina does the same in her app. The large prompt becomes four small steps.
2. The first step sorts the message. It returns one word, the label.
3. The second step finds the payment, the third one writes the reply, and the last one checks it.
4. Each step works on the result of the step before. This is the first pattern: a chain.
5. And between two steps, her code can read the result, and stop.

### 6. Each step gets a score

**Picture:** The log of one message with four results. Then four rows with twelve blocks each: right or wrong.

1. Each step now writes its result into the log, a file with one line for each call.
2. Nina runs twelve messages, and she counts.
3. The label is right only five times. The right payment comes ten times.
4. So now she knows where to work: at the first step, and at the second one.
5. The other two steps stay as they are, and this is the gain of a chain.

### 7. Repair one step alone

**Picture:** The prompt of the label step with one example for each label, and its score before and after. Then two scores of the payment step: the old one and a new one that is worse. An empty result stops.

1. For the label, she adds one example for each word. Then she asks ten new questions.
2. The old prompt had six or seven right. The new one has all ten.
3. For the payment, she tries two other prompts. The score falls to seven, and then to four.
4. So she keeps the old step. Without a score, nobody can see that the new ones are worse.
5. One more thing: when step two found nothing, the writer invented an amount.
6. So her code stops at an empty result, and a person gets the message.

### 8. The label picks the way

**Picture:** A block with one entrance and three ways out: billing, payments, other. A card slides to its handler.

1. The label can do more. Other messages come in, for example a question about a late fee.
2. Nina writes one prompt for bills, and she keeps the chain for payments.
3. Her code reads the label, and it picks the way. This is the second pattern: routing.
4. A wrong label is dangerous: the wrong prompt still writes a reply that sounds sure.
5. So she tests this step alone, and a label that nobody knows goes to a safe reply.

### 9. Three checks at the same time

**Picture:** One reply and three checks as solid blocks. In a line, then side by side. The time gets short, the number of calls stays.

1. Now look at the last step. It asks three questions about each reply.
2. Is it polite? Is it clear? Does it promise money?
3. No check needs another one, so all three run at the same time. The third pattern: parallel calls.
4. Pause, and make a guess. What does Nina save, time or money?
5. She saves time. The wait is about as long as the slowest check.
6. But she still pays for three calls.

### 10. When nobody knows the steps

**Picture:** The question of a customer, a lead block, and three worker blocks that come at their word.

1. One message fits no way of the router: is a bank payment better, or a card?
2. Nina has no list of steps for this question.
3. So a lead model reads it, and it writes the list: the cost, the speed and the risk.
4. Three workers get one part each. A worker is one more call to a model.
5. At the end, the lead makes one reply from the answers. The fourth pattern: a lead with workers.

### 11. What a lead costs

**Picture:** Five solid blocks, the calls. Then the floor of the opening with its many blocks, and a gate that lets only four through.

1. Count the calls for this one reply: one for the list, three for the workers, and one at the end.
2. The lead picks the number of workers, and this is how fifty helpers can start.
3. Anthropic measured such systems: they used about fifteen times the tokens of a chat.
4. Tokens are small pieces of text, and you pay for each one.
5. So let your code set a limit, for example four workers. The lead cannot go over it.
6. You know this pattern from coding assistants that start other agents for a part of the work.

### 12. One writes, one judges

**Picture:** A writer block and a judge block with the rule between them. The draft goes there and back. A counter with three rounds.

1. One of the three checks is hard: does the reply promise money? Many words can say this.
2. So a second call to a model reads the reply, with the rule next to it. This is the judge.
3. The judge says pass or fail, with one short reason.
4. After a fail, the writer gets the reason, and it writes again.
5. The fifth pattern: a writer with a judge. After three rounds with no pass, a person takes over.
6. But test the judge too. Nina graded twenty-four replies, six of them bad. The judge found two.

### 13. Read the plan before it runs

**Picture:** The message of the customer, the plan as three solid blocks, and a gate of code with its rules.

1. Now the bot gets tools: small functions that the model can ask for. One of them pays a bill.
2. A customer writes: pay nine hundred dollars for me. Here, a mistake costs money.
3. So the model first writes the full plan, a list of tool calls, and nothing runs.
4. Then plain code reads the plan. Does each tool exist? Does each step have the right values?
5. And is the amount allowed? The limit is five hundred dollars, so the answer is no.
6. The error goes back to the model, and it writes a new plan.

### 14. The plan goes around the limit

**Picture:** The block with 900 breaks into 500 and 400. Both slide through the gate.

1. Nina runs this five times. In three runs, no plan passes, so a person takes over.
2. But one time, the new plan has two payments: five hundred, and then four hundred.
3. Each one is under the limit, so the code says yes.
4. And one time, the plan pays only five hundred, and it does not tell the customer.

### 15. Code knows only your rules

**Picture:** The check in the editor with two new lines. The two blocks come again, and the gate stays closed.

1. The code did its job. It checks each rule that Nina wrote, and it knows no other rule.
2. So she writes two more. All payments of a plan together must stay under the limit.
3. And the sum must be the amount that the customer asked for.
4. Now both bad plans stop before a tool runs, and the terminal shows the reason.
5. Do not ask the model if its own plan is good. Let code check it.

### 16. Which pattern do you need?

**Picture:** Four questions with their pattern, one row after the other.

1. Start small. Nina wrote the rule in clear words: our team decides, and the customer does not.
2. Then even the large prompt kept this rule, in twelve of twelve replies.
3. So does one call pass your tests? Then stop there.
4. Can you write the list of steps? Then use a chain, in a support bot or in a nightly report.
5. Do you get different kinds of messages? Put a router in front of it.
6. Do some steps not need each other? Then run them at the same time.
7. Does nobody know the steps before the start? Only then use a lead with workers, and a limit.

### 17. Dos and don'ts

**Picture:** Two columns with four rows each.

1. Do give each step one job, and write its result into the log.
2. Do test each step alone, with cases whose answer you know.
3. Do put a limit on workers, rounds and plans.
4. Do let code check all that code can check. It is free, and it does not guess.
5. Do not start with the largest pattern. Each new call costs time and money.
6. Do not trust a judge or a router that you did not test.
7. Do not let a plan move money before code has read it.

### 18. The whole picture, and your turn

**Picture:** The way of a message through the finished app: router, chain of four blocks, lead with a gate, plan check. Below, the work for today.

1. One call is enough at the start. With more kinds of messages, the app of Nina grows.
2. A router picks the way, and a payment goes through the chain of small steps.
3. An open question goes to a lead with four workers at most.
4. A judge reads the replies, and code reads each plan before money moves.
5. Now it is your turn. Take one prompt of your own app that does more than one job.
6. Split it into two steps, write both results into the log, and count which step fails.

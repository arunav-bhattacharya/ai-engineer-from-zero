# Agentic RAG: your RAG bot becomes an agent: storyboard

**Claim:** Send questions that need one search to the simple pipeline, and use an agent only where one result decides the next step. Then check each reply in the code.

**The idea:** Olivia is the developer of a help bot. A teammate wants to replace its fixed pipeline with an agent. She tests both, reads the trace of one wrong reply, repairs two checks, and decides which bot gets which question. The comparison comes one time, near the start: a clerk who treats each slip in the same way, and a librarian who looks at the card first.

| Real thing | In the story |
|---|---|
| The pipeline | The clerk with the slips |
| The agent | The librarian |
| The record of the payment | The card of Olivia |
| The help texts | The books |

## Where the comparison stops

1. A librarian knows when a search goes in circles. A model does not. Step 5 says it.
2. The router, the score and the checks have no partner in the library.
3. All numbers are real runs with qwen3.5:9b on our computers. Another model gives other numbers. The five runs of steps 8, 10 and 11 are one question.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Two bots, two half answers |  | 43 s |
| 2 | The pull request |  | 36 s |
| 3 | The clerk with the slips |  | 22 s |
| 4 | The librarian looks first |  | 22 s |
| 5 | Search becomes a tool |  | 32 s |
| 6 | A router reads it first |  | 33 s |
| 7 | The model writes the search |  | 33 s |
| 8 | One run, step by step |  | 29 s |
| 9 | Why did no check stop it? |  | 37 s |
| 10 | The full job: one more check |  | 27 s |
| 11 | The no that meant something else |  | 33 s |
| 12 | The same test for both bots |  | 34 s |
| 13 | Which bot for which question? |  | 35 s |
| 14 | Dos and don’ts |  | 38 s |
| 15 | The whole picture, and your turn |  | 31 s |

Total: about 8:05.

### 1. Two bots, two half answers

**Picture:** A customer asks one question. It rolls as a ball on two tracks. The straight one passes the rule, but not her payment. The other one passes her payment and falls off before the rule. Two half answers. Then the name of the topic.

1. A customer asks your help bot: my payment failed. Will you try it again?
2. The bot searches the help texts one time and finds the rule. But it never looks at her payment.
3. In a smarter bot, the AI model picks each step. This one looks at her payment first.
4. Then it stops too early. It never reads the rule, and it tells her that no such rule exists.
5. It calls the model three times, not one time, and each bot still gives only half of the answer.
6. The smarter bot has a name: agentic RAG. The model decides when, where and how often to search.
7. In this video, you see how it works, where it goes wrong, and which bot to use for which question.

### 2. The pull request

**Picture:** Olivia at her desk, the pull request of Max on GitHub, and the four fixed steps of the bot of today.

1. Olivia is a developer, and she takes care of the help bot of a bill app.
2. This morning, her teammate Max opens a pull request: replace our bot with an agent.
3. The bot of today finds a help text first, and the model writes the answer from it. This is RAG.
4. It is a pipeline: your code runs the same steps for each question, one after the other.
5. In an agent, the model picks each step. Max writes: it can do more, so it must be better.
6. Olivia does not know if this is true. So she tests both bots before she says yes.

### 3. The clerk with the slips

**Picture:** A library with a clerk. A slip of paper, four books, and a card that nobody reads.

1. Olivia knows the difference from her library, because it has two desks for questions.
2. At the first desk, she writes on a slip of paper: my book is late, so what must I pay?
3. The clerk brings the four best books for each slip, always in the same way.
4. One book has the rules, but the clerk does not look at Olivia’s card.

### 4. The librarian looks first

**Picture:** The same library with the librarian. The card, then the rules, then the list of fees.

1. At the second desk, the librarian looks at Olivia’s card first: her book is two weeks late.
2. Now the librarian knows which rule to look for, and she gets the book with the rules.
3. That book points to a list of fees, so she goes back for the list.
4. Each step depends on the last one, and Olivia gets the full answer.

### 5. Search becomes a tool

**Picture:** The pipeline as four fixed blocks on a rail. The agent: the model in a ring, and the tools around it as blocks.

1. The clerk is the pipeline of today, and the librarian is the agent.
2. For his agent, Max changed one thing: the search becomes a tool.
3. A tool is a function that the model can ask for, and your code runs it.
4. The agent has two tools for the help texts, and three tools for bills and payments.
5. After each result, the model picks again: search, look up a payment, or answer.
6. A model can go in circles and not see it. So the code stops it after six model calls.

### 6. A router reads it first

**Picture:** Three messages, the router as a switch, and three tracks with the tools of each one.

1. Must a simple thank you go through all of this? No, so a router reads each message first.
2. The router is one small call of the model, and it gives the message a label.
3. Thanks, that helped: the label is direct, and the bot answers with no search.
4. How much is the late fee: the label is docs, and the agent gets only the two search tools.
5. My payment failed: the label is account, and the agent gets all five tools.
6. So a question about a fee never comes near the tool that pays a bill.

### 7. The model writes the search

**Picture:** The words of the customer turn into two short searches. Results with a score, and a gate at 0.5.

1. In the pipeline, your code searches with the words of the customer.
2. In the agent, the model writes the search words, for example: retry a failed payment.
3. Each result has a score between zero and one, and a high score means a similar text.
4. If the best score is under zero point five, the tool returns a warning and no text.
5. The question who won the world cup has zero point four four, so it gets no text.
6. But weather tomorrow has zero point five six and passes. So this limit stops only some questions.

### 8. One run, step by step

**Picture:** The terminal with the real steps of one run, and the reply of the bot.

1. Olivia asks the agent about the failed payment, and she reads its trace, the list of all steps.
2. The router writes account, and the model looks up the payment. Its state is failed.
3. Then the model writes its answer, and it never searched the help texts.
4. One reply says that the help texts have no such rule. Another one names a search that never ran.
5. She asks the same question five times, and no reply has the right rule from the help texts.

### 9. Why did no check stop it?

**Picture:** Three gates in a row. The reply passes gate two, because one lookup is enough.

1. The agent has three checks in its code, and each reply must pass them.
2. Check one reads the text numbers in the reply: did the agent really see each of these texts?
3. This reply has no text number, so check one has nothing to stop.
4. Check two asks: is there a source, or did the agent look up a payment?
5. The agent looked up a payment, so this reply passes.
6. Check three asks a second model if the text is enough, but it needs a reply with a source.
7. A check stops only what it looks for, and no check looks for the missing rule.

### 10. The full job: one more check

**Picture:** The editor with the new check in Python, and the result of five runs.

1. So Olivia adds a check. It looks for words in the question, such as fee, late or again.
2. If it finds one, and the reply has no source, the agent must search the help texts first.
3. She runs the question five times again, and in four runs the agent now finds the rule.
4. But all five replies say: I do not know. Why?
5. She reads the trace: check three said no to a good text.

### 11. The no that meant something else

**Picture:** The question, the evidence, and the checker. Its no is the answer to the customer, not to the check.

1. In check three, a second model reads the text that was found, and it must say yes or no.
2. The code asks it: is this text enough to answer the question?
3. The text says that a failed payment is not tried again, so it is enough.
4. But the model writes: no, we do not try it again. That is the answer for the customer.
5. The code reads only the word no, so it throws the good reply away.
6. So Olivia changes the words to enough or missing, and now four of five replies have the rule.

### 12. The same test for both bots

**Picture:** The terminal with the two lines of the compare script, and the bars.

1. One question is not a test, so both bots get the same twenty-one test questions.
2. A reply passes when it has the right facts and the right source.
3. The pipeline passes eighteen, with one call of the model for each question.
4. In four runs, the agent passes thirteen to sixteen, with about four calls each time.
5. With the two repairs, it passes sixteen in both runs.
6. Most of these questions need one search, and the pipeline does that well.
7. So here, more freedom gives more ways to go wrong, and it costs four times as many calls.

### 13. Which bot for which question?

**Picture:** Three questions with their answers.

1. So Olivia does not replace the pipeline. She writes three questions into the pull request.
2. Is one search enough, as for a fee or a rule?
3. Then take the pipeline, because it is cheaper and it passes more tests.
4. Do you know the steps before you start? For the failed payment, yes: the payment, then the rule.
5. So her code looks up the payment, and then the pipeline answers. All five replies have the rule.
6. Does each result decide the next step, in a way that you cannot plan?
7. Then use an agent, with checks and limits, and measure it.

### 14. Dos and don’ts

**Picture:** Two columns, each line with its reason.

1. Follow a few rules when your bot gets this freedom.
2. Give each label only the tools that it needs, so that a mistake stays small.
3. Limit the calls of the model, because a model does not see that it goes in circles.
4. Read the trace of each wrong reply, because the reply alone does not show the cause.
5. Do not trust a source because the reply names it. Check in the code that the text was really read.
6. Do not let a checker say yes or no, when the customer also asks a yes or no question.
7. And do not replace a simple bot before both have the same test.

### 15. The whole picture, and your turn

**Picture:** The router, the two tracks, the checks, and the full answer. Then one thing to do.

1. Look at the whole picture one more time.
2. A question comes in, and the router reads it first.
3. A question about a rule goes to the pipeline: one search, and an answer with its source.
4. For a failed payment, the code looks up the payment first, and then it goes the same way.
5. Only a question with steps that you cannot plan goes to the agent, and the checks read its reply.
6. Now take ten questions from your own users, and mark each one: is one search enough?

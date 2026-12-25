# Agentic RAG: your RAG bot becomes an agent: storyboard

**Claim:** Send questions about rules to the simple pipeline, and keep the agent for questions where one answer decides the next step.

**The idea:** Olivia asks a help chat about a failed payment and gets only half of an answer, because the bot never looks at her payment. In her library, a clerk brings the same kind of books for each slip, but a librarian looks at her card first and then picks the book. The clerk is the pipeline and the librarian is the agent. A test with twenty-one questions shows that the agent is not always the better bot.

| Real thing | In the story |
|---|---|
| The pipeline | The clerk with the slips |
| The agent | The librarian |
| The record of the payment | The card of Olivia |
| The help docs | The books |

## Where the comparison stops

1. A librarian knows when a search goes in circles. A model does not always know it. Step 5 says it.
2. The router, the score and the three gates have no partner in the library. They are flat.
3. The numbers are the measures of the page with one local model. Another model gives other numbers.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Half of an answer | Flat | 22 s |
| 2 | The bot of today | Flat | 26 s |
| 3 | The clerk with the slips | 3D | 24 s |
| 4 | The librarian looks first | 3D | 27 s |
| 5 | Each person in your app | Both | 29 s |
| 6 | Search becomes a tool | Flat | 18 s |
| 7 | The old parts stay | Flat | 13 s |
| 8 | A router reads it first | Flat | 29 s |
| 9 | When the label is not clear | Flat | 20 s |
| 10 | The model writes the search | Flat | 23 s |
| 11 | The limit misses some | Flat | 18 s |
| 12 | The order matters | Flat | 16 s |
| 13 | Three gates in code | Flat | 17 s |
| 14 | The agent stops too early | Flat | 18 s |
| 15 | What the gates do not see | Flat | 22 s |
| 16 | The same test for both bots | Flat | 24 s |
| 17 | Where an agent helps | Flat | 26 s |
| 18 | Which bot for which question | Flat | 32 s |

Total: about 6:44.

### 1. Half of an answer

**Picture:** The help chat of Acme BillPay: the question, the rule, and the payment that nobody checks.

1. Olivia asks the help chat of Acme BillPay about a failed payment.
2. Will you try it again?
3. The bot finds the right rule: it does not retry a returned payment, so she must make a new one.
4. But the bot never checks her payment.
5. It cannot tell her what happened to it, so she gets half of an answer.

### 2. The bot of today

**Picture:** The question of the video, then the fixed path of the pipeline. Her account stays outside.

1. An agent can check the payment and also search the rules.
2. Is the agent then the better bot for every question?
3. Keep that question in mind.
4. The bot of today is a pipeline.
5. Your code runs the same steps for each question.
6. It searches the help docs one time, it refuses if nothing fits, and it answers with sources.
7. No step reads the account of Olivia.

### 3. The clerk with the slips

**Picture:** The library: the clerk at the desk, the slip, the books. The card stays in its box.

1. Olivia knows this from her library.
2. One desk takes each question on a slip of paper.
3. A clerk fetches the four best books, and she reads what comes back.
4. He does the same steps for each slip.
5. Today she writes: my book is late, so what must I pay?
6. He brings the book with the rules, but he does not look at her card.

### 4. The librarian looks first

**Picture:** The same library, with the librarian. The card, then the first book, then the second book.

1. The library also has a librarian.
2. She reads the question, and she looks at the card of Olivia first.
3. The card says that the book is two weeks late.
4. Now she knows which rule she needs, so she gets the book with the rules.
5. That book points to a second one, so she goes back for it.
6. Each step depends on the last one.
7. Now Olivia gets the full answer.

### 5. Each person in your app

**Picture:** Four rows: the object of the library at the left, the part of the app at the right.

1. Now give each person a place in your app.
2. The clerk is the bot of today: one search, and the same steps each time.
3. The librarian is the new bot: the model picks each next step.
4. The card of Olivia is the record of her payment.
5. The books are the help docs.
6. One thing is different: a librarian knows when a search goes in circles.
7. A model does not always know it, so your code must limit the steps.

### 6. Search becomes a tool

**Picture:** The model in the middle, and four things that it can pick.

1. So the team turns search into a tool.
2. A tool is a function that the model can ask for.
3. Now the model picks each next step.
4. It can search, search again with other words, read the account, or answer.
5. This is called agentic RAG.

### 7. The old parts stay

**Picture:** The same boxes, first in a fixed line, then around the model.

1. The old parts stay.
2. The search, the limits and the checks are the same code, and they now sit behind tools.
3. A pipeline fixes the path.
4. An agent picks its path.

### 8. A router reads it first

**Picture:** One message, the router, three labels with what each path gets.

1. If the model picks the steps, it needs a good start.
2. So one small call reads each message first, and gives it a label.
3. This call is the router.
4. A greeting gets a short reply, with no search.
5. A question about rules or fees gets only the search tools.
6. A message about a payment or a bill gets the search tools and the account tools.
7. So a simple question about fees never comes near a payment tool.

### 9. When the label is not clear

**Picture:** The message of Olivia goes to the account path. An unclear one goes to the docs.

1. The message of Olivia names her payment, so the router opens the account path.
2. Sometimes the label is not clear.
3. Then the router picks the docs.
4. One search too many costs little, and a guess in front of a customer can be wrong.
5. Give each path only the tools that it needs.

### 10. The model writes the search

**Picture:** The call of the tool with three searches, the score, the limit.

1. Now the model writes the search words itself.
2. It can send up to three searches at once, one for each part of a question.
3. Each result has a score for how close it is to the question.
4. If the best score is under zero point five, the tool returns a warning and no text.
5. Weak text invites the model to guess.

### 11. The limit misses some

**Picture:** A scale of the score with the limit, and two questions on it.

1. But this limit stops only questions that are far away.
2. In our test, a question about the world cup scored zero point four four, and it was stopped.
3. A question about the weather scored zero point five six.
4. It got four pieces of text about payment times.

### 12. The order matters

**Picture:** First the payment, then the rule. Then the two rules to keep.

1. For Olivia, the order matters.
2. The agent must first learn that her payment failed.
3. Only then does it know which rule to search for.
4. Return no text when the match is weak, and do not trust that limit alone.

### 13. Three gates in code

**Picture:** A reply goes through three gates, one after the other.

1. Before a reply goes out, three gates in code check it.
2. The first refuses a source that the agent never saw.
3. The second refuses a reply with no source and no account check.
4. The third asks another model if the evidence is enough.

### 14. The agent stops too early

**Picture:** The steps of the run: the payment, then no search, then the reply.

1. Olivia asks, and the agent reads her payment.
2. It failed.
3. Then the agent stops, and it never searches for the retry rule.
4. It even says that the docs have no such rule.
5. Pause, and make a guess.
6. Do the gates stop this reply?

### 15. What the gates do not see

**Picture:** The same reply at each gate, and the good replies that a gate stops.

1. They let it out.
2. The agent did check the account, and that is enough for the second gate.
3. No gate asks if a reply about a rule has a source from the docs.
4. The gates also stop good replies.
5. In one run, the checking model refused good evidence five times.
6. A gate stops only what it checks.

### 16. The same test for both bots

**Picture:** Two bars with the same scale, and the calls for each question.

1. Which bot is better?
2. The team gives both bots the same twenty-one test questions, with the same model.
3. The pipeline passes eighteen, with one model call for each question.
4. The agent passes thirteen to sixteen, with about four calls.
5. So it makes more calls, and it does worse on this set.
6. It often stopped before a search, or its checker refused good evidence.

### 17. Where an agent helps

**Picture:** Two kinds of question, and the bot for each one.

1. This does not make the agent useless.
2. Most questions about rules need one search, and the pipeline does that well.
3. The question of Olivia is different, because the rule depends on the state of her payment.
4. So her question goes to the agent.
5. But first the agent needs one more gate, and you build it in the lab.
6. Use an agent where the next step depends on the last answer.

### 18. Which bot for which question

**Picture:** The four rules row by row, then the lab.

1. The agent is not the better bot for every question.
2. On our test, the simple pipeline won, with a quarter of the calls.
3. Send questions about rules to the pipeline.
4. Keep the agent for questions where one answer decides the next step.
5. Let a router pick the path.
6. And remember that a gate stops only what it checks.
7. Now go to the lab on the page.
8. Add the missing gate: a reply about a rule needs a source from the docs.
9. Then count again.

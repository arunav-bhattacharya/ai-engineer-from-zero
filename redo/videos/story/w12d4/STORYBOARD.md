# Add RAG: storyboard

**Claim:** Put the finished RAG bot behind one function, and let each answer leave a note that says what happened.

**The idea:** Zoe is the developer of a helper for a bill app. Its policy part is a stub that gives the same sentence each time, and the finished RAG bot stands in the next folder. The comparison comes one time: the counter of a cloakroom, where guests never see the new racks. Then Zoe connects the bot with one function and one line, sends 21 questions through it, and reads in the trace why three answers are wrong.

| Real thing | In the story |
|---|---|
| The function | The counter of the cloakroom |
| The message and the user id | The ticket |
| The RAG bot | The racks behind the counter |
| The line in the trace | The note of the clerk |

## Where the comparison stops

1. A clerk can see a wrong coat. The function does not see a wrong answer: a test must find it.
2. The answers and counts of the steps 7 to 13 are real runs of the lab (qwen3.5:4b, nomic-embed-text, 21 test questions, one run each).
3. The error of step 8 comes from the API documents of Claude.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The same sentence each time |  | 41 s |
| 2 | One helper, three ways |  | 35 s |
| 3 | The counter of a cloakroom |  | 23 s |
| 4 | One function is the counter |  | 22 s |
| 5 | The full job: the function |  | 34 s |
| 6 | Only the pages of this customer |  | 31 s |
| 7 | The full job: one line |  | 29 s |
| 8 | Who makes the source? |  | 36 s |
| 9 | The full job: 21 questions |  | 30 s |
| 10 | The first fault: the search |  | 33 s |
| 11 | The second fault: the model |  | 32 s |
| 12 | The full job: repair behind the counter |  | 34 s |
| 13 | Three repairs, one after the other |  | 38 s |
| 14 | What can stand behind the counter? |  | 29 s |
| 15 | Which way for which question? |  | 25 s |
| 16 | Dos and don’ts |  | 29 s |
| 17 | The whole picture, and your turn |  | 28 s |

Total: about 8:48.

### 1. The same sentence each time

**Picture:** A customer with the phone gets the same sentence for each question. The helper is a wide block with three slots. A grey stub sits in the first slot, and it turns to clay. The finished RAG bot, a blue block, stands beside it. The stub falls out, and the blue block goes into the slot.

1. A customer asks the helper in your app: how much is the late fee?
2. The helper says: policy answers arrive when you add RAG. That is no help.
3. It gives this sentence to each question, because this part is a stub: code with a fixed answer.
4. But the real bot is finished. It is in the next folder, and nobody connected it.
5. The bot is a RAG bot: a search finds text in your pages, and a model answers from this text.
6. Now you must add RAG to the app, and nothing else may break.
7. In this video, you connect the bot with one function, and you find out why an answer is wrong.

### 2. One helper, three ways

**Picture:** Zoe, and the helper as three rows: policy, account, other. The policy row has a stub.

1. Zoe is the developer of this helper. A router sorts each message into one of three ways.
2. Account is for the bills of a customer, and this way already reads them from the database.
3. Other is for all the rest, and it sends the customer to the support team.
4. Policy is for questions about rules, such as a late fee. The stub is in this way.
5. The RAG bot for these rules has many files, with a search, a model and its checks.
6. Zoe does not write it again, and she does not copy it. She connects it.

### 3. The counter of a cloakroom

**Picture:** The cloakroom of a theatre, Zoe at the counter, the clerk, the coats behind it, and a note.

1. Zoe knows a good connection from the cloakroom of a theatre.
2. She gives a ticket over the counter, and she gets her coat back.
3. Last month, the theatre bought new racks for the coats. No guest saw it. The counter is the same.
4. And the clerk writes a note for each ticket. If a coat is missing, the note gives the reason.

### 4. One function is the counter

**Picture:** Four rows: counter and function, ticket and message, racks and bot, note and trace.

1. In the app, the counter is one function.
2. The ticket is the message, together with the id of the customer.
3. The racks are the RAG bot, and Zoe can change it without a change in the app.
4. The note is a line in the trace, the record of each answer. It says what happened in the bot.

### 5. The full job: the function

**Picture:** The editor with policy.py: a message and a user go in, a text and a note come out.

1. So Zoe writes a new file with one function, and its name is answer.
2. A message and the id of the user go in. The function calls the finished bot.
3. Two things come out. The first one is the text for the customer.
4. The second one is a note: which texts the search found, the source of the answer, and a reason.
5. The stub takes the same input, and it gives the same two things. So the app sees no difference.
6. Such a place, where you can change a part, is called a seam.

### 6. Only the pages of this customer

**Picture:** Two stacks of pages in 3D: pages for all, and one page for the staff that stays outside.

1. One line in this function is about safety. It says that this user is a customer.
2. The help pages have rules for everybody, but one page is only for the staff.
3. It has the codes that take a late fee away.
4. The function gives this role to the search. So the search never opens the staff page.
5. The model cannot tell a secret that it did not get.
6. And the id of the user comes from the login, never from the message.

### 7. The full job: one line

**Picture:** The route table in the editor: the stub goes, the function comes. The terminal shows the first real answer.

1. Now Zoe connects the function. The app has a small table: for each way, the name of a function.
2. She changes one line in it: the stub goes out, and the new function comes in.
3. The other two lines stay as they are.
4. She asks again: how much is the late fee?
5. The answer is thirty dollars, and behind it stands its source: late fees, chunk one.
6. A chunk is one small piece of a page.

### 8. Who makes the source?

**Picture:** Two designs side by side, and the error 400 of one request that asks for both.

1. Zoe must also decide who names the source of an answer. She has two designs.
2. In the first one, Claude does it, with a feature named citations. It returns the quoted words.
3. In the second one, the model writes the id of the chunk, and her own code checks it.
4. Later, the app also needs answers as JSON. One request to Claude cannot have both.
5. That gives an error. The second design has no such limit, and it runs with a local model.
6. She writes this choice, and what she loses with it, into a short record in the project.

### 9. The full job: 21 questions

**Picture:** A field of 21 blocks in 3D. 18 turn mint, 3 turn clay. Under them, the three wrong questions.

1. Does the new way give good answers? Zoe sends twenty-one test questions through it.
2. Eighteen results are fine. Three of these are refusals, and they are right.
3. Three answers are wrong. And each of them names a real source.
4. So a source alone does not make an answer right.
5. Zoe does not change the prompt now. First, she reads the trace of each wrong answer.
6. She asks only one thing: did the search find the text with the right answer?

### 10. The first fault: the search

**Picture:** The question about 9 pm. The four chunks of the trace, and the missing one outside.

1. A customer paid at nine in the evening on the last day. Is that late?
2. The helper says no. But after eight, a payment counts for the next day, so it is late.
3. Zoe opens the trace, and she sees the four chunks that the search found.
4. The rule about the time after eight is not one of them.
5. So the model never saw it. A larger model does not help here.
6. For the most you can pay at once, it says five thousand dollars. The same fault: a missing chunk.

### 11. The second fault: the model

**Picture:** The question about AutoPay after a returned payment. The right chunk is first in the trace, and the answer says the opposite.

1. The third wrong answer is different. A payment came back from the bank. Is autopay still on?
2. The helper says: yes, it is still active.
3. In the trace, the right chunk is even the first one. It says: autopay is paused.
4. So the search did its job, and the model read the text badly.
5. The text is clear. So Zoe can try a better rule in the prompt, or a stronger model.
6. Two wrong answers, two different places to repair. The trace shows which one.

### 12. The full job: repair behind the counter

**Picture:** The help page before and after: two short parts become one. The search test goes from 94 to 100 percent.

1. Zoe repairs the search first. The help page had two short parts about eight in the evening.
2. One part was about payments before eight, and the other one about payments after it.
3. She puts both rules into one part. Now they are one chunk, and the search finds them together.
4. She also gives another part a clearer title: the most you can pay at once.
5. She tests the search alone. Before, it found ninety-four percent of the chunks. Now it finds all.
6. Both repairs changed only the text of the page, and no code.

### 13. Three repairs, one after the other

**Picture:** A table of blocks: the three wrong questions in the rows, and the start and the three repairs in the columns. After each repair, more blocks are mint.

1. Zoe asks the three questions again. One is right now: you can pay at most ten thousand dollars.
2. The answer about nine in the evening is still wrong. But now the right text is in the trace.
3. So the model is the problem here too. Zoe takes a stronger model, and the autopay answer is right.
4. Only the evening question stays wrong. The page has the rules, but it does not say: you are late.
5. She writes this one sentence into the page. Now all three answers are right.
6. She repaired the page, the model, and the page again. Each time, she sent the same questions.

### 14. What can stand behind the counter?

**Picture:** Four blocks that fit into the same slot: hybrid search, a reranker, an agent, a framework.

1. Next month, Zoe wants a better bot. What can she put behind this function?
2. She can add a second model that sorts the results, a reranker.
3. She can take a bot that searches more than one time.
4. She can also take a framework, such as LangChain.
5. Each time, a message goes in, and a text and a note come out.
6. So she can compare the old bot and the new one with the same twenty-one questions.

### 15. Which way for which question?

**Picture:** Three questions in a column, each with the answer at the right.

1. Not every question needs RAG. So first, ask three things.
2. Is the answer in your documents? Then use RAG.
3. Is the answer a value of one customer, such as a bill? Then read the database.
4. Must something happen, such as a payment? Then call your code for it, after the customer agrees.
5. And if nothing fits, a person from the support team is the best answer.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do, and three things not to do.

1. Do put the bot behind one function.
2. Do write a note for each answer, also for a good one.
3. Do test the search first, because this is quick and needs no chat model.
4. Do keep each wrong answer as a test question.
5. Do not change the prompt before you read the trace.
6. Do not trust an answer only because it names a source.
7. Do not let the message say who the user is.

### 17. The whole picture, and your turn

**Picture:** The message goes through the router into the function, the bot behind it, the text and the note. Under it, the table for the own project.

1. So this is the whole picture.
2. A message comes in, and the router picks the way.
3. One function calls the bot, and it gives back a text and a note.
4. The trace shows if the search or the model must get better.
5. Now it is your turn.
6. Find a stub in your own project, and write down what goes in and what comes out.
7. Then connect the real part, with one line.

# Where RAG breaks: storyboard

**Claim:** Look at the text that the search brought to the model before you change the instructions. Then repair the place that failed.

**The idea:** Leo, a developer of a support bot, gets an issue: the bot gives an old cutoff time. A stricter rule does not help. The kitchen comes one time, near the start: a sour soup needs fresh cream, not a new recipe. After that, the story is only the work of Leo: he reads the text in the prompt, finds the old page, writes a test and repairs the index. Then three more issues, each with its own place.

| Real thing | In the story |
|---|---|
| The index | The cold store |
| The search | The kitchen helper |
| The prompt | The counter of the cook |
| The model | The cook |
| The instructions | The recipe on the wall |

## Where the comparison stops

1. A cook can smell that cream is old, but a model does not see that a page is old. Step 16 says it.
2. The kitchen is only in steps 3 to 6. All other steps show software.
3. The issues and the app are examples. The outputs are real: the search and the test of the course lab, and ten tries for each text with a small model on a laptop (qwen3.5:4b).

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The search brings the old page |  | 47 s |
| 2 | The bot says eight |  | 29 s |
| 3 | A stricter rule does not help |  | 30 s |
| 4 | The soup tastes sour |  | 27 s |
| 5 | First, look at the counter | Kitchen | 31 s |
| 6 | Back to the cold store | Kitchen | 33 s |
| 7 | The same places in RAG | Both | 39 s |
| 8 | Look at the text in the prompt |  | 34 s |
| 9 | Both pages are in the index |  | 35 s |
| 10 | Two pages, two answers |  | 32 s |
| 11 | First, a test that fails |  | 33 s |
| 12 | Repair the place that failed |  | 40 s |
| 13 | A question with two facts |  | 46 s |
| 14 | A row without its header |  | 42 s |
| 15 | A staff page for a customer |  | 56 s |
| 16 | Three questions for a wrong answer | Flat | 32 s |
| 17 | Dos and don’ts |  | 50 s |
| 18 | The whole picture, and your turn |  | 36 s |

Total: about 11:12.

### 1. The search brings the old page

**Picture:** A customer in a supermarket, her phone with the chat, and behind the scene two help pages on a shelf, 6 pm and 8 pm. The search, a magnifying glass, goes past the new page and brings the old one to the AI model. Then the name of the topic: the old page is taken out, and the new one goes to the model.

1. A customer asks your support bot: until when can I pay today?
2. An AI model writes the answers, but first, a search looks for the right help page.
3. The new page says six in the evening, but the search goes past it and brings the old one.
4. So the bot says eight, the customer pays at seven, and the payment is late.
5. The bot sounds sure, no error comes, and the next customer gets the same wrong time.
6. This way to answer is called RAG: a search finds the text, and a model writes the answer from it.
7. Here the model did its work well, but it got the wrong text.
8. In this video, you find the place where RAG breaks, repair it, and test it.

### 2. The bot says eight

**Picture:** Leo, the issue on GitHub, the chat of the customer, and the new help page with 6 pm.

1. Leo is a developer, and this support bot for a bill app is his work.
2. A new issue comes in on GitHub: the bot gives the wrong cutoff time.
3. A payment before the cutoff time counts for today, and a later one counts for tomorrow.
4. In the chat, Leo reads the answer of the bot: before eight in the evening.
5. But the company moved the limit to six, and a new help page says so.

### 3. A stricter rule does not help

**Picture:** The editor with the instructions, and one new line in them. Then ten answers with 8 pm.

1. Leo wants a fast repair, so he opens the code of the bot.
2. A model writes the answers, and the instructions tell it how to answer.
3. Leo adds one line to them: always give the correct and current time.
4. On our computer, we tried the same line with a small model, ten times.
5. All ten answers still said eight.
6. The model cannot follow this rule, because it does not know that the time is wrong.

### 4. The soup tastes sour

**Picture:** The kitchen of the hotel with the cook. A plate with soup comes back. Leo tastes it and looks at the recipe on the wall.

1. Leo knows such a fault from his old job, in the kitchen of a hotel.
2. A guest sends back a cream soup, because it tastes sour.
3. Leo tastes it, and the guest is right.
4. First he wants to change the recipe on the wall.
5. That is fast, because he only writes one new line.
6. But the same recipe gave a good soup for a full year.

### 5. First, look at the counter

**Picture:** The counter of the cook, large, with vegetables, salt and a box of cream. The label of the cream: a date of last week.

1. So Leo does not touch the recipe, and he looks at the counter of the cook.
2. Everything for this soup still stands there: the vegetables, the salt and the cream.
3. He reads the label on the cream, and its last day was a week ago.
4. The cook had ten pots on the stove, so he did not smell the cream.
5. He did his work well, but he used old cream.
6. No new recipe can make this cream fresh.

### 6. Back to the cold store

**Picture:** The cold store with its shelves, and the helper with a box. Two boxes of cream side by side, one old and one new. The old one goes away.

1. But how did the old cream come to the counter?
2. The cook cannot leave the stove, so a helper brings him the food.
3. Leo goes with the helper to the cold store.
4. Two boxes of cream stand there, side by side.
5. The new one came this morning, but nobody took the old one away.
6. The helper took the box in front, and that was the old one.
7. So the fault is in the cold store, and Leo throws the old cream away.

### 7. The same places in RAG

**Picture:** Four places in one row: cold store, helper, counter, cook. Under each one, its part in the software. The recipe comes last.

1. The support bot works like this kitchen, and this way to work is called RAG.
2. It means: first search for the right text, then let a model write the answer.
3. The cold store is the index: all the help pages, cut into small pieces.
4. The helper is the search, and it brings the pieces that fit the question.
5. The counter is the prompt, all the text that the model gets.
6. The cook is the model, and it makes the answer from this text.
7. The recipe on the wall is the instructions.
8. A fault can start at each of these places.

### 8. Look at the text in the prompt

**Picture:** The terminal with the real search. Its first four lines come from one page. Under it: that page, with 8 pm.

1. Now Leo does the same with his bot, and he starts with the text in the prompt.
2. In his terminal, he runs the search with the question of the customer.
3. The search prints the best pieces, and the bot takes the first four.
4. All four came from one page, with the name cutoff times.
5. Leo opens this page, and one line says: before eight.
6. The new page with six is not among the four.
7. So the model did its work well, but with an old text.

### 9. Both pages are in the index

**Picture:** The terminal with the list of pages that have the word cutoff, and the two pages side by side.

1. How did the old text come into the prompt?
2. Leo asks for each help page that has the word cutoff, and he gets two files.
3. The team wrote the new page, but nobody deleted the old one.
4. So the pieces of both pages are in the index.
5. The customer typed the word cutoff, and the old page has exactly this word.
6. The search looks for the same words and for a similar meaning, so the old page came first.
7. But the search does not know which page is still true.

### 10. Two pages, two answers

**Picture:** Another question, and now both pages are in the prompt. Ten boxes: 4 times 6 pm, 5 times both, 1 time 8 pm.

1. Even with both pages in the prompt, the answer is not safe.
2. We asked in other words: how late can I pay today, so that it posts the same day?
3. A payment posts when it counts as paid.
4. Now the model saw six and eight, one below the other.
5. Four of ten answers said six, and one said eight.
6. The other five gave both times.
7. So with two pages for one fact, nobody knows which answer the customer gets.

### 11. First, a test that fails

**Picture:** The editor with the test of Leo, and the terminal with its real result: failed.

1. Before the repair, Leo writes a test, so that this fault cannot come back.
2. A test is a small program that checks one thing, and then it says: passed or failed.
3. This test asks the question of the customer and looks at the best four pieces.
4. The new page must be there, and the old page must not be there.
5. Leo runs the test, and it fails, because all four pieces are from the old page.
6. That is good news: now a program can see the fault.

### 12. Repair the place that failed

**Picture:** The terminal: delete the old page, build the index, run the test: passed. Then ten answers with 6 pm, and the pull request.

1. The fault is in the index, so Leo repairs the index.
2. He deletes the old page. Then one command cuts all pages into pieces again, for a new index.
3. He runs the test one more time, and now it passes.
4. We asked the model the same question ten times, and all ten answers said six.
5. The model and the instructions did not change.
6. Leo opens a pull request, a page on GitHub that shows his change to the team.
7. A teammate says yes, and the issue is closed.
8. Keep one page for each fact, and when it changes, delete the old one.

### 13. A question with two facts

**Picture:** The issue. The list of places with a line after place 4: one fact at place 2, the other at place 5. Then two questions, each with place 1.

1. The next issue has another fault: the bot gives only half of an answer.
2. AutoPay is a switch in the app: the app then pays each bill by itself.
3. My payment came back with the code R01, writes the customer. Will AutoPay run next month?
4. The model needs two pieces: what the code means, and what a returned payment does to AutoPay.
5. Leo runs the search: one piece is at place two, but the other one is at place five.
6. The bot takes only four, so one half of the answer is missing.
7. So Leo changes the code: it splits the question into two, and it searches for each half.
8. Now the first piece of each search is the right one.

### 14. A row without its header

**Picture:** The issue. A small table: the row leaves its header. Ten answers to the lonely row, then ten answers with the header.

1. The third issue is about money: the bot says that a payment with a debit card is free.
2. The help page has a table with this row: debit card, three, same day.
3. The header above it tells what each word means: three is a fee in dollars.
4. But the code cut the page into pieces, and the header is in another piece.
5. We gave the model only the row and asked for the fee.
6. Only four of ten answers said three dollars, and four said that it is free.
7. With the header above the row, all ten were right.
8. So repeat the header in each piece of a table.

### 15. A staff page for a customer

**Picture:** The question and the best four pieces, two of them from the staff page. A list of readers in the editor. Then two orders: filter and rank, or rank and filter.

1. The last issue is the worst: the bot showed a page of the staff to a customer.
2. The customer asked: can you cancel a second late fee for me this year?
3. Two of the best four pieces came from a page that only the staff may read.
4. An instruction cannot protect this page: the model can repeat all the text that it gets.
5. So Leo writes a list: who may read each page? A page that is not in the list stays closed.
6. Now the code filters first: it takes out each piece that a customer may not read.
7. Then the search ranks the others: it puts the best one first, and it keeps four.
8. With the filter at the end, two of the four pieces go away, and the model gets only two.
9. With the filter first, the model gets four, and none of them is from the staff page.

### 16. Three questions for a wrong answer

**Picture:** A path of three questions, one after the other. At the right of each one, the part to repair.

1. So a wrong answer needs three questions, always in this order.
2. Is the right text in the prompt?
3. If yes, the search did its work, so repair the instructions or change the model.
4. If not, look into the index: is the right text there?
5. If yes, the search missed it, so repair the search.
6. If not, the page is missing, or it was cut badly, so repair the pages.
7. And if an old page is there too, delete the old page.

### 17. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. Keep a few rules in mind, and the next wrong answer is easier.
2. Read the text in the prompt first, because the fault is often there.
3. Keep one page for each fact, because two pages give two answers.
4. Date each page: a cook can smell old cream, but a model cannot see that a page is old.
5. Put each wrong answer into your tests, so that it cannot come back.
6. Do not start with the instructions, because they cannot repair an old text.
7. Do not trust pieces that you never read: a row with no header helps nobody.
8. Do not protect a page with an instruction, because a user can talk the model out of it.
9. And do not let the bot guess: with no page for a question, it must say so.

### 18. The whole picture, and your turn

**Picture:** The way of the text from the index to the answer, with the four faults of Leo at their places. Under it: three lines for the viewer.

1. Look at the whole way one more time.
2. The index holds the pages, and the search brings the best four pieces into the prompt.
3. The model reads them and writes the answer.
4. Leo had four issues: an old page, a double question, a bad cut and a missing filter.
5. Not one of these faults was in the model.
6. Now take the last wrong answer of your own bot.
7. Print the text that the search brought, and read each line.
8. Then ask the three questions, and repair the place that failed.

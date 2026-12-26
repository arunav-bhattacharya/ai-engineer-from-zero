# Context engineering: storyboard

**Claim:** The model knows only the text of this call. Choose the few pages that this question needs, shorten the chat, put the question last, and count each part.

**The idea:** The folder for a substitute teacher comes one time, in two steps near the start. After that, the story is only the work of Grace, a developer: one wrong answer of the support chat, from the issue to the repair, then the same fault in her coding assistant.

| Real thing | In the story |
|---|---|
| The model | The substitute teacher |
| The context of one call | The folder on the desk |
| The code that builds the context | The teacher who fills the folder |
| The old rule in the manual | The old timetable |
| The question, last | The task for the first hour, the last sheet |

## Where the comparison stops

1. The folder is in steps 3 and 4, and step 5 looks back at it in one sentence. All other steps show software.
2. The ten answers are from a small model on a laptop (qwen3.5:4b), ten tries for each text, with a manual that we wrote for the test. The app, the issue, the code and the log are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The right line under the pile |  | 45 s |
| 2 | The fee of last year |  | 20 s |
| 3 | One line of code changed |  | 36 s |
| 4 | A folder for a substitute teacher |  | 33 s |
| 5 | A thin folder works better |  | 35 s |
| 6 | Two rules for one fee |  | 33 s |
| 7 | More text, less attention |  | 39 s |
| 8 | The name of this work |  | 31 s |
| 9 | First, choose the pages |  | 28 s |
| 10 | Then, shorten the chat |  | 28 s |
| 11 | The question goes last |  | 30 s |
| 12 | The same question again |  | 35 s |
| 13 | Too little is a fault too |  | 29 s |
| 14 | Count each part |  | 31 s |
| 15 | Your coding assistant has a context too |  | 48 s |
| 16 | When do you need this? |  | 34 s |
| 17 | Dos and don’ts |  | 52 s |
| 18 | The whole picture, and your turn |  | 32 s |

Total: about 10:17.

### 1. The right line under the pile

**Picture:** A customer at the window asks for the late fee. In the phone, two date lines: last month, the answer was right, $25. Today, the same question waits for its answer. Behind the scene, page after page of the manual covers the right page, and an old page with $35 lands in front. The answer of today is $35, and it is wrong. Then the extra pages go away.

1. A customer asks your support app for the late fee, and gets the right answer: twenty-five dollars.
2. An AI model writes the answers, and now your code sends it more text: the whole manual.
3. The right page is still there, but an old page is there too, with the fee of last year.
4. Now the app says thirty-five dollars. It sounds sure, it is wrong, and your customer is angry.
5. The model is still the same. Only the text that your code sends to it changed.
6. All this text is the context, and to choose it well is called context engineering.
7. In this video, you learn to pick the right pages, shorten a long chat, and find a mistake early.

### 2. The fee of last year

**Picture:** Grace, the issue on GitHub, and the support chat with the wrong answer next to the statement of the customer.

1. Grace is a developer, and her team builds such an app for bills.
2. This morning, the same problem waits for her as an issue on GitHub.
3. The chat said thirty-five dollars, but the statement of the customer says twenty-five.
4. Last month, the same question got the right answer.

### 3. One line of code changed

**Picture:** The code that builds the text of a call, with the changed line. At the right, the text itself: four blocks, and then the full manual.

1. So Grace opens the code that talks to the model.
2. The model does not know the rules of her company.
3. So for each question, the code builds one long text and sends it to the model: this is a call.
4. The text has instructions, some help pages, the chat until now, and the question.
5. Last month, a teammate changed one line of this code.
6. Before, the code added only the help pages that match the question.
7. Now it adds the full manual each time, so that no rule can be missing.

### 4. A folder for a substitute teacher

**Picture:** A classroom. The substitute sits at the desk with a thick folder. At the right the two timetables.

1. A school has the same problem when a teacher is away for one day.
2. A substitute comes, and he does not know this class.
3. So the teacher leaves a folder on the desk for him.
4. In the morning, he has only five minutes to read it.
5. But to be safe, the folder has everything in it: all plans of the year, and an old timetable.
6. The substitute finds the old timetable first, and he takes the class to the gym at the wrong time.

### 5. A thin folder works better

**Picture:** The folder gets five sheets, one after the other. The old timetable goes into the paper bin. At the end: the folder is the text of one call.

1. The next time, the teacher asks: what does he need for this one day?
2. First the class rules, because they are always the same.
3. Then the new timetable, three pages of the book, and half a page about last week.
4. The task for the first hour comes last.
5. The old timetable goes into the paper bin.
6. Now the substitute can read all of it in five minutes, and the day goes well.
7. The model is like him: it knows only the text that your code sends in this call.

### 6. Two rules for one fee

**Picture:** The manual as a field of small pages with two marked ones: $35 and $25. Under it, the ten answers of the real test.

1. The full manual is like the thick folder: it has two rules for one fee.
2. One page has the fee of last year, and another page has the new one.
3. We made a manual like this, and we asked a small model ten times.
4. Six answers gave the old fee, and only four gave the right one.
5. The old page even names its year, but the model does not know the date of today.
6. It sees two rules, and nothing says which one is true now.

### 7. More text, less attention

**Picture:** A bar of attention with a fixed length. First 5 tokens share it, then 60, and the part of the important one gets thin. Under it, ten real tries with a long manual.

1. A long text has a second problem, also when each page in it is true.
2. The model reads a text as tokens: small pieces, often only a part of a word.
3. For each word of its answer, it divides its attention over all the tokens.
4. The attention has a fixed total, so with more tokens, each one gets a smaller part.
5. So in a long text, the model misses the right line more often.
6. We took out the old page, and the full manual still gave one wrong fee in ten tries.
7. And you pay for each token, with each question.

### 8. The name of this work

**Picture:** At the left, the text of one call, with the name context. At the right, four cards with numbers: choose, shorten, order, count.

1. So the text of a call needs a plan, and this work has a name: context engineering.
2. The context is all the text that the model gets in one call.
3. Your code fills it again for each question, and this work has four parts.
4. Choose the pages that this question needs.
5. Shorten the old part of the chat.
6. Put all the parts in a good order.
7. And count each part, so that you see when it grows.

### 9. First, choose the pages

**Picture:** The manual as a field of 338 small pages. The search marks three of them, and they go into the context. The old page gets a cross.

1. Now Grace repairs the text for this question, one part at a time.
2. First, choose: her code searches the manual for the pages that match the question.
3. The manual has more than three hundred pages, and only three of them go into the context.
4. Then she deletes the old fee page in the manual itself.
5. A search can also find an old page, so you must repair a wrong document at its source.

### 10. Then, shorten the chat

**Picture:** The chat as 32 small bubbles. The last 4 stay. The older 28 become a card with four lines. Under it, two bars: 470 and 91 tokens.

1. Next, the chat: this customer and the app wrote thirty-two messages.
2. The last four stay word for word, because the question belongs to them.
3. For the older ones, a model writes a short summary.
4. The instruction says: keep each date, each amount and each number exactly.
5. So four hundred seventy tokens become ninety-one.
6. The full chat stays in the database, and the app can look there for a detail.

### 11. The question goes last

**Picture:** The blocks go into their order, from top to bottom. At the right, two cards: better answers, lower cost.

1. Now the order: the instructions go first, because they are the same each time.
2. Then the pages, the summary, and the last messages.
3. The question goes last, close to the answer.
4. Anthropic, the company behind Claude, tested this with long documents.
5. With the question at the end, the answers were up to thirty percent better.
6. And the server can keep its work on a start that is always the same, so each call costs less.

### 12. The same question again

**Picture:** The terminal of the test: before and after, ten boxes each, and the two bars, 41,136 and 519 tokens. At the right the pull request and the closed issue.

1. Does it work? Grace asks the question ten times, before and after the repair.
2. With the full manual, four of ten answers were right.
3. With the new context, all ten say twenty-five dollars.
4. The old text had about forty-one thousand tokens, and the new one has five hundred nineteen.
5. She sends her change to the team as a pull request, a page that shows the new code.
6. A teammate says yes, and the issue is closed.
7. The model is the same, and only the text around the question changed.

### 13. Too little is a fault too

**Picture:** The context without the fee page. Ten boxes: nine say that the text does not have it, one makes up a fee. Then the tool that searches the manual.

1. But do not take out too much.
2. In our test, we removed the new fee page too, and asked ten times more.
3. Nine answers said that the text does not give the amount.
4. But one answer made up a fee: five percent of the bill.
5. The model cannot get a missing page by itself.
6. It can look for the page only if you give it a tool, such as a search in the manual.

### 14. Count each part

**Picture:** A log as a table: one row for each day, one column for each part. The pages jump over the limit, and a warning comes.

1. How can you see such a fault before your customers do?
2. Count the tokens of each part, and write the numbers to a log file.
3. On most days, the pages have about three hundred tokens.
4. On the day when someone changes the code, the pages jump to forty thousand.
5. Give each part a limit, and let the program warn you when a part is over it.
6. A rough count is enough: one token is about four letters of English text.

### 15. Your coding assistant has a context too

**Picture:** At the left the terminal with Claude Code, first try and second try. At the right what is in its context: rules file, chat, files, results.

1. The same fault can hit your own work, when an assistant writes code with you.
2. Grace asks Claude Code to add a page to the app, and it copies an old way to write code.
3. Why? Its context has her project rules, the chat, the files that it opened, and command results.
4. One of these files is an old guide, and it disagrees with her project rules.
5. The documentation says: when two instructions disagree, Claude may pick any one of them.
6. So she deletes the old guide, and keeps her project rules short and up to date.
7. Then she starts a new chat, names the two files that matter, and asks again.
8. Now the context has one rule, and the code of the new page follows it.

### 16. When do you need this?

**Picture:** Three questions from top to bottom, and the best choice for each one at the right.

1. How much of this work do you need? Three questions tell you.
2. Is the text short, and is it the same for each question?
3. If yes, write good instructions, and you need nothing more.
4. Do pages, messages or results change with each question?
5. If yes, your code must choose, shorten, order and count.
6. Does one task run for an hour, with a text that grows at each step?
7. If yes, let a summary replace the old steps, and let the model write notes to a file.

### 17. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. These rules help you each time you build a context.
2. When an answer is wrong, read the full text that the model got, because the fault is often there.
3. Repair a wrong page at its source, or it comes back with the next question.
4. Put the parts that stay the same first, and the question last.
5. Give each part a limit, and write its size to your log.
6. Do not send everything to be safe, because more text can hide the right line.
7. Do not put the time or a name at the top, because then the start is new in each call.
8. Do not trust a summary for an exact amount, because it can lose one: look in the full chat.
9. And do not cut the fact that answers the question, because the model can make one up.

### 18. The whole picture, and your turn

**Picture:** The sources at the left, the code of Grace in the middle, the context with its five blocks, the model and the answer. Under it, three things to do today.

1. Look at the whole picture one more time.
2. Your code chooses a few pages, and shortens the chat.
3. It puts the instructions first and the question last, and it counts each part.
4. The model reads only this context, and then it answers.
5. Now take one bad answer of your own program.
6. Print the full text that the model got, and read it from the first line to the last.
7. Take out what this question does not need, and ask again.

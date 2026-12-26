# Tracing: storyboard

**Claim:** A wrong answer can look like a success, so record each step and read down to the first wrong one.

**The idea:** Tom is a developer on call. Support says that the bot told a customer the late fee of last year, and the server log says OK. Tom opens the trace of this one answer, finds the first wrong step, and repairs it. He knows the way from a lamp: the web page said delivered, but he had no parcel, and the list of scans showed the reason.

| Real thing | In the story |
|---|---|
| One question | The parcel |
| The trace | The web page of the parcel with all scans |
| The id of the trace | The parcel number |
| One span | One scan, with a time and a place |
| The old fee page in the search | The old address in the account |
| The model that writes the reply | The driver, who follows the label |
| The status 200 OK | The word delivered |

## Where the comparison stops

1. A parcel goes in one line, but a question can branch into steps inside other steps. The page says it.
2. The shop, the towns and the times of the parcel are examples. The trace is a real run on our computer, with an old page that we put in on purpose.
3. The windows of the ticket and of Phoenix are drawn in a simple form.
4. The week with the alerts is made-up data of the lab.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Green light, wrong answer |  | 46 s |
| 2 | The ticket on Tom's desk |  | 35 s |
| 3 | Delivered, but no lamp | Home | 23 s |
| 4 | One line for each scan | Parcel | 28 s |
| 5 | Read from the top | Parcel | 28 s |
| 6 | Each part has its place | Both | 27 s |
| 7 | The trace of one question | Software | 32 s |
| 8 | How your code writes the list | Code | 28 s |
| 9 | Where the traces live |  | 30 s |
| 10 | From the ticket to the trace |  | 33 s |
| 11 | Down to the first wrong line |  | 31 s |
| 12 | Repair the first wrong step |  | 38 s |
| 13 | A quiet error | Software | 33 s |
| 14 | Do not save each word | Software | 23 s |
| 15 | One bot, many questions | Software | 30 s |
| 16 | When a trace helps |  | 38 s |
| 17 | Dos and don'ts |  | 37 s |
| 18 | The whole picture, and your turn |  | 38 s |

Total: about 9:37.

### 1. Green light, wrong answer

**Picture:** A customer in the park, and the phone says that the late fee is $25. Behind the scene, a question goes in, an answer comes out, the server says OK, and the cover is closed. Then the cover goes away: three steps, and the second one has the old page.

1. A customer asks your support bot: what is the late fee?
2. The question goes in, a green light comes on, and the answer comes out: twenty-five dollars.
3. The customer pays it, but the new fee is thirty, so the bill stays open.
4. The answer is wrong, but the server says OK, because an answer went out.
5. Inside, the bot finds a page, and an AI model writes the answer. But you see only the outside.
6. A trace shows the inside: it is the record of each step behind one answer.
7. Step two found an old page, so the answer had to be wrong.
8. In this video, you see how to write a trace, find the wrong step, and keep private data out.

### 2. The ticket on Tom's desk

**Picture:** Tom, the support ticket, the new rules and the line in the server log.

1. Tom is a developer, and his team builds such an app for a bill company.
2. Today he is on call, so he repairs each problem of the live bot.
3. Support sends him a ticket with the wrong late fee, and the new rules stand next to it.
4. In the server log, Tom finds the line of this question.
5. It says two hundred OK, the normal web code for a success, in under three seconds.
6. So the log cannot help him, and he must look for the wrong step in another place.

### 3. Delivered, but no lamp

**Picture:** The hall in front of the new flat of Tom. An empty door mat. At the right the web page of the parcel with one large word.

1. At home, Tom had the same kind of problem with a lamp.
2. He moved to a new flat last month, and he ordered a lamp in a web shop.
3. The web page of the parcel says: delivered.
4. But no parcel stands at his door.
5. The word delivered does not tell him where his lamp is.

### 4. One line for each scan

**Picture:** Three places in a row: the shop, the depot, the van. At each one the parcel is scanned, and below one line of the list appears.

1. So he opens the full list behind this word.
2. Each place on the way scans the label of the parcel and writes one line.
3. A line has a time, a place and the thing that happened there.
4. The first line comes from the shop.
5. The second line comes from a depot, a hall where parcels go from truck to truck.
6. The last two lines come from the driver.

### 5. Read from the top

**Picture:** The list, large. A mark goes from line to line. The first line has the wrong town. Then the account in the shop with the old address.

1. Tom reads the lines from the top, in the order of the trip.
2. The first line already says: label for Lakeside.
3. Lakeside is the town where he lived before.
4. So the depot and the driver did nothing wrong, because they followed the label.
5. Tom opens his account in the shop, and it still has the old address.
6. The word delivered stands at the end, but the mistake was at the start.

### 6. Each part has its place

**Picture:** Rows: at the left the parcel, at the right the bot.

1. An answer of the bot is also a trip with many stops.
2. One question is the parcel.
3. The full list of its steps is called a trace.
4. One line in this list is called a span: one step with a start and an end.
5. All lines of one question have the same id, like the parcel number.
6. And two hundred OK is the word delivered.

### 7. The trace of one question

**Picture:** The real trace as a tree of four rows: name, time, status.

1. This is a real trace from our computer.
2. We put the fee page of last year into the bot on purpose.
3. The first line is the full answer, and its three steps stand under it.
4. Step one is a model call that writes the question again in clear words.
5. Step two is the search, which finds the texts for this question.
6. Step three is a second model call, and it writes the reply.
7. Each of the four lines says OK.

### 8. How your code writes the list

**Picture:** Three functions with one mark above each. At the right the spans that the marks write.

1. How does your code write such a list?
2. You put a mark on each function that is a step.
3. At the start of the function, the mark opens a span.
4. At the end, it saves the time, the status and the result.
5. A function that runs inside another function gets its line under it.
6. The names of the marks come from an open standard, so many tools can show your trace.

### 9. Where the traces live

**Picture:** The bot at the left sends spans to a window of Phoenix. Below, first a laptop, then a server of the team. At the end the line of the bot log with the trace id.

1. The marks send each span to a trace tool.
2. The tool keeps all spans, and it shows them on a web page.
3. One such tool is Phoenix, which is open source and can run on your laptop.
4. For a team, it runs on a server that all developers can open.
5. The bot also writes the trace id into its own log, next to each answer.
6. So a person can go from one answer to its trace.

### 10. From the ticket to the trace

**Picture:** The ticket with the trace id, the address in a browser, then the trace page with four rows and their times.

1. Now back to the ticket about the late fee.
2. It has the trace id of the wrong answer, because support copied it from the log.
3. Tom puts this id at the end of an address in Phoenix.
4. The page opens with the four lines of this one answer.
5. He sees the time of each step, and the first model call took the most.
6. But he looks for a wrong fee, and all four lines say OK.
7. So he must look into the steps.

### 11. Down to the first wrong line

**Picture:** The rows open one after the other: what went in, what came out. The search row is wrong.

1. To find the mistake, Tom opens each step from the top.
2. The first model call wrote: what is the current late fee?
3. This is right, so he goes down one line.
4. The search found the page of last year, with twenty-five dollars.
5. This is the first wrong line.
6. The second model call read this old page and told the customer twenty-five dollars.
7. So this model did its job, and a new prompt does not help.

### 12. Repair the first wrong step

**Picture:** The folder with the help pages: the old page goes out, the new page comes in. At the right the new trace, and the test in the editor.

1. Tom opens the folder with the help pages and finds only the page of last year.
2. The team wrote a new page, but nobody put it into this folder.
3. So he takes this page out and puts in the new page.
4. Then he builds the search index again, so the search can find the new text.
5. We did this too, and we asked the same question again.
6. Now the search finds the new page, and the bot says thirty dollars.
7. Then Tom adds this question to the tests, so a new mistake with this fee shows in a test first.

### 13. A quiet error

**Picture:** The second real trace: the tool line is red, the model line says OK. At the right the chat with the reply.

1. The trace also shows an error that no user sees.
2. This bot can use a tool: a function of the company that finds a payment.
3. The user asks when a payment will arrive, but the payment number is wrong.
4. The tool does not find this payment, and it stops with an error.
5. The model answers all the same.
6. In one of five runs, it said that the payment was posted today.
7. The model invented this, and only the trace shows the error above it.

### 14. Do not save each word

**Picture:** A question with a card number. Two of three lines of the trace hold it. Then the number is covered.

1. So a trace is useful, but it can also save too much.
2. A user types a card number into the chat.
3. In our test, this number was in two of the three lines.
4. Times, ids and the number of tokens are safe to save.
5. For the text, cover such numbers first, and save it after that.

### 15. One bot, many questions

**Picture:** A line of eight days with one number for each day. The last day falls, and an alert appears.

1. One trace explains one answer, but nobody reads thousands of traces.
2. So count a few things each day, for example the cost and the share of good answers.
3. A second model can check a part of the answers and say good or bad.
4. In this example week, the share of good answers falls on day eight.
5. An alert tells you that something changed.
6. Then open some traces from this day, and read them from the top.

### 16. When a trace helps

**Picture:** A table that fills row by row: the question, and what to open.

1. So when do you open a trace?
2. One answer is wrong: open its trace, and find the step where it went wrong.
3. One answer is slow: open its trace, and find the longest step.
4. A number of the full bot changed: open some traces from that day to see the reason.
5. But a small script with one model call needs no trace tool.
6. Print the text that goes in and the text that comes out, and read both.
7. And a trace does not tell you how many answers are good, because this is the job of your tests.

### 17. Dos and don'ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason.

1. Three things to do, and three things not to do.
2. Give each step its own span, because one span for all shows only the end.
3. Save the trace id with each answer, so you can find the trace of a complaint.
4. Save what the search found, because an old page shows only there.
5. Do not trace only the model call, because the mistake often starts before it.
6. Do not save card numbers or emails, because all developers can open a trace.
7. And do not trust the word OK, because it only means that nothing crashed.

### 18. The whole picture, and your turn

**Picture:** The full drawing: the customer, the bot with its steps, the trace tool, the ticket, Tom. Then three things to do.

1. This is the whole picture.
2. A customer asks the bot, and each step of the answer writes one span.
3. The trace tool keeps the spans, and the trace id leads from the ticket to the right trace.
4. Tom reads from the top and stops at the first wrong line.
5. But a trace shows only the steps that you marked.
6. Now it is your turn: take one wrong answer of your own bot.
7. Write down each step: what went in, and what came out.
8. Then stop at the first wrong line, and repair this step first.

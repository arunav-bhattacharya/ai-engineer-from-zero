# Tracing: storyboard

**Claim:** A wrong answer can look like a success, so record each step and read down to the first wrong one.

**The idea:** The chat bot of a bill company gives Tom the late fee of last year, and the server log says OK. Tom knows this from a lamp: the web page says delivered, but he has no parcel. The list of scans shows the reason in its first line: the old address. A trace is this list for one answer of the bot.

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

1. A parcel goes in one line, but a question can branch into steps inside other steps. Step 14 says it.
2. The shop, the towns and the times of the parcel are examples. The trace is a real run on our computer, with an old page that we put in on purpose.
3. The week with the alerts is made-up data of the lab.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A wrong answer that says OK | Software | 27 s |
| 2 | Delivered, but no lamp | Home | 20 s |
| 3 | One line for each scan | Parcel | 25 s |
| 4 | Read from the top | Parcel | 26 s |
| 5 | Each part has its place | Both | 25 s |
| 6 | The trace of one question | Software | 30 s |
| 7 | Where the time goes | Software | 22 s |
| 8 | Down to the first wrong line | Software | 27 s |
| 9 | Repair the first wrong step | Both | 25 s |
| 10 | How your code writes the list | Code | 26 s |
| 11 | A quiet error | Software | 26 s |
| 12 | Do not save each word | Software | 20 s |
| 13 | One bot, many questions | Software | 23 s |
| 14 | The limit | Both | 20 s |
| 15 | Try it | Software | 12 s |

Total: about 5:53.

### 1. A wrong answer that says OK

**Picture:** Tom with his phone and the chat of the bill company. At the right the page with the rules, then one line of the server log.

1. Tom asks the chat bot of his bill company: what is the late fee now?
2. The bot says twenty-five dollars, but the new rules say thirty.
3. The company looks into its server log and finds one line for this question.
4. It says: two hundred OK, in under three seconds.
5. OK means only that an answer went out, not that the answer is right.
6. So at which point did this answer go wrong?

### 2. Delivered, but no lamp

**Picture:** The hall in front of the new flat of Tom. An empty door mat. At the right the web page of the parcel with one large word.

1. Tom knows this kind of problem from a lamp.
2. He moved to a new flat last month, and he ordered a lamp in a web shop.
3. The web page of the parcel says: delivered.
4. But no parcel stands at his door.
5. The word delivered does not tell him where his lamp is.

### 3. One line for each scan

**Picture:** Three places in a row: the shop, the depot, the van. At each one the parcel is scanned, and below one line of the list appears.

1. So he opens the full list behind this word.
2. Each place on the way scans the label of the parcel and writes one line.
3. A line has a time, a place and the thing that happened there.
4. The first line comes from the shop.
5. The second line comes from a depot, a hall where parcels go from truck to truck.
6. The last two lines come from the driver.

### 4. Read from the top

**Picture:** The list, large. A mark goes from line to line. The first line has the wrong town. Then the account in the shop with the old address.

1. Tom reads the lines from the top, in the order of the trip.
2. The first line already says: label for Lakeside.
3. Lakeside is the town where he lived before.
4. So the depot and the driver did nothing wrong, because they followed the label.
5. Tom opens his account in the shop, and it still has the old address.
6. The word delivered stands at the end, but the mistake was at the start.

### 5. Each part has its place

**Picture:** Rows: at the left the parcel, at the right the bot.

1. An answer of the bot is also a trip with many stops.
2. One question is the parcel.
3. The full list of its steps is called a trace.
4. One line in this list is called a span: one step with a start and an end.
5. All lines of one question have the same id, like the parcel number.
6. And two hundred OK is the word delivered.

### 6. The trace of one question

**Picture:** The real trace as a tree of four rows: name, time, status.

1. This is a real trace from our computer.
2. We put the fee page of last year into the bot on purpose.
3. The first line is the full answer, and its three steps stand under it.
4. Step one is a model call that writes the question again in clear words.
5. Step two is the search, which finds the texts for this question.
6. Step three is a second model call, and it writes the reply.
7. Each of the four lines says OK.

### 7. Where the time goes

**Picture:** The same four rows as bars on one time line.

1. Each span also has a time, so you can draw it as a bar.
2. The full answer takes two point eight seconds.
3. The first model call needs most of this time.
4. The search is so short that its bar is only a thin line.
5. So a trace shows a slow step in the same way as a wrong step.

### 8. Down to the first wrong line

**Picture:** The rows open one after the other: what went in, what came out. The search row is wrong.

1. To find the mistake, open each step from the top.
2. The first model call wrote: what is the current late fee?
3. This is right, so go down one line.
4. The search found the page of last year, with twenty-five dollars.
5. This is the first wrong line.
6. The second model call read this page and gave its number to Tom.
7. So this model did its job, like the driver with the wrong label.

### 9. Repair the first wrong step

**Picture:** At the left Tom changes the address in his account. At the right the old page goes out, the new page comes in, and the second real run says thirty dollars.

1. Tom corrects the address in his account, and the next parcel comes to his door.
2. The company takes out the page of last year and puts in the new page.
3. We did this too, and we asked the same question again.
4. Now the search finds the new page, and the bot says thirty dollars.
5. Then put this question into your tests, so the next old page fails a test first.

### 10. How your code writes the list

**Picture:** Three functions with one mark above each. At the right the spans that the marks write.

1. How does your code write such a list?
2. You put a mark on each function that is a step.
3. At the start of the function, the mark opens a span.
4. At the end, it saves the time, the status and the result.
5. A function that runs inside another function gets its line under it.
6. The names of the marks come from an open standard, so many tools can show your trace.

### 11. A quiet error

**Picture:** The second real trace: the tool line is red, the model line says OK. At the right the chat with the reply.

1. A second trace shows an error that no user sees.
2. The user asks when a payment will arrive, but the payment number is wrong.
3. The tool does not find this payment, and it stops with an error.
4. The model answers all the same.
5. In one of five runs, it said that the payment was posted today.
6. This is made up, and only the trace shows the error above it.

### 12. Do not save each word

**Picture:** A question with a card number. Two of three lines of the trace hold it. Then the number is covered.

1. A trace can also save too much.
2. A user types a card number into the chat.
3. In our test, this number was in two of the three lines.
4. Times, ids and the number of tokens are safe to save.
5. For the text, cover such numbers first, and save it after that.

### 13. One bot, many questions

**Picture:** A line of eight days with one number for each day. The last day falls, and an alert appears.

1. One trace explains one answer, but nobody reads thousands of traces.
2. So count a few things each day, for example the share of good answers and the cost.
3. In this example week, the share of good answers falls on day eight.
4. An alert tells you that something changed.
5. Then open some traces from this day, and read them from the top.

### 14. The limit

**Picture:** At the left the parcel on one line. At the right a tree with branches, and one step that has no mark.

1. One thing is different from the parcel.
2. A parcel goes in one line, from place to place.
3. A question can branch: one step starts two others, and each one can start more.
4. So a trace is a tree, not a line.
5. And it shows only the steps that you marked.

### 15. Try it

**Picture:** Three rows with a small picture.

1. Take one wrong answer of your own bot.
2. Write down each step: what went in, and what came out.
3. Read from the top, and stop at the first wrong line.

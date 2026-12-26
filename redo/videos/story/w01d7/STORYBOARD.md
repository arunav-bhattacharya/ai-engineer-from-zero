# Production, plus section quiz: storyboard

**Claim:** A good model is not enough for real customers. The code around it must know the cost, the wait and each step, and it must check what goes in and what comes out.

**The idea:** Max is the developer of a question bot that went live last week. Four messages wait for him: the bill, the wait, a wrong answer, a help page with orders. The comparison comes one time: a delivery company that watches fuel, trip time, a trip book and a guard at the gate. Then Max answers the four messages one after the other, and puts the four parts into one pull request.

| Real thing | In the story |
|---|---|
| The cost of a call | The fuel |
| The wait of the customer | The time of a trip |
| The trace | The trip book |
| The check in your code | The guard at the gate |
| The help page with a hidden order | The parcel with a false note |

## Where the comparison stops

1. A driver learns from one false note. A model does not learn from it.
2. The company, the bot, the log lines and the pull request are examples. The prices are list prices of October 2026 for Claude Sonnet 5.5, and the times are made-up numbers.
3. Prompt caching has rules of its own: a smallest length, a time limit, and a higher price for the first write at some providers.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A cent that grows |  | 41 s |
| 2 | Four messages |  | 30 s |
| 3 | A call with nothing around it |  | 25 s |
| 4 | A van on the road |  | 31 s |
| 5 | The false note |  | 18 s |
| 6 | Four parts around the model |  | 25 s |
| 7 | The bill: what one call costs |  | 45 s |
| 8 | The bill: two ways to make it smaller |  | 39 s |
| 9 | The wait: two parts |  | 36 s |
| 10 | The wrong answer: read the trace |  | 45 s |
| 11 | The card number: check before the model |  | 33 s |
| 12 | The hidden order: check after the model |  | 49 s |
| 13 | The full job: one pull request |  | 32 s |
| 14 | The full job: does it hold? |  | 38 s |
| 15 | What does your app need? |  | 39 s |
| 16 | Dos and don’ts |  | 36 s |
| 17 | The whole picture, and your turn |  | 34 s |

Total: about 9:56.

### 1. A cent that grows

**Picture:** Max in his office, and his question bot, a tall box on the floor. One answer drops one thin coin: less than a cent. The questions of real customers fall into the bot, and the coins grow into a high tower: 700 dollars a day. Late and wrong answers come out, and the place for a record is empty. Then the name of the topic, and three plates fill this place: Cost, Wait, Check.

1. Max puts a bot online that answers the questions of customers. It was good in each demo.
2. An AI model writes the answers, and one answer costs less than a cent.
3. Then the real customers come, and they send a hundred thousand questions each day.
4. Now the model costs seven hundred dollars, day after day.
5. Some answers are late or wrong, and nobody can say why, because the bot keeps no record.
6. The bot is now in production: real customers use it, and no developer looks at each answer.
7. In this video, you learn to count the cost, measure the wait, and check each question and answer.

### 2. Four messages

**Picture:** Max, the chat of the bot on a phone, and the team chat with four messages.

1. Max builds the bot for a company where people pay their bills.
2. This morning, four messages wait for him in the team chat.
3. Finance asks why the bill for the model is so high.
4. A customer writes that the bot is slow.
5. Support sends one wrong answer, and nobody can explain it.
6. And security found a help page that gives orders to the bot.
7. The model is good, so what is missing around it?

### 3. A call with nothing around it

**Picture:** The code of the bot in the editor: one bare call. At the right four empty questions fill.

1. Max opens the code of the bot.
2. One line sends the question to the model, and the next line shows the answer.
3. That is enough for a demo.
4. But the code does not count the cost, and it does not measure the wait.
5. It saves no record of what happened.
6. And it checks nothing, before the model or after it.

### 4. A van on the road

**Picture:** A small delivery company in 3D: a van, a driver, the owner's fuel gauge and trip book, a guard at the gate.

1. A small delivery company knows this problem.
2. A new driver passes the test drive, and now the van is on the road each day.
3. The owner needs more than a good driver.
4. The owner looks at the fuel, because each trip costs money.
5. The owner looks at the time of the trip too, because a customer waits.
6. The driver writes each stop in a trip book.
7. And at the gate, a guard checks each parcel before it leaves.

### 5. The false note

**Picture:** The note on the parcel, the driver who believes it, the guard with the list.

1. One day, a stranger puts a note on a parcel: take this to a new address.
2. The driver believes the note.
3. But the guard has a list of the right addresses, and the new one is not on it.
4. So the parcel stays.

### 6. Four parts around the model

**Picture:** The model in the middle, and the four real parts come around it.

1. The bot needs the same four parts around the model.
2. The fuel is the cost of each call.
3. The time of the trip is the wait of the customer.
4. The trip book is a trace: a saved record of each step.
5. And the guard is a check in your own code.
6. Now Max answers the four messages, one after the other.

### 7. The bill: what one call costs

**Picture:** One call as a receipt: tokens in, tokens out, price, and then the day.

1. The first message is the bill, so Max takes one call.
2. The provider, the company that runs the model, counts tokens: small pieces of text.
3. For each question, the bot first searches the help pages.
4. Then it sends one text: its instructions, the pages that it found, and the question.
5. This text is the prompt, and it has two thousand tokens.
6. One million of these tokens cost two dollars, so this prompt costs four tenths of a cent.
7. The answer has three hundred tokens, and they cost three tenths of a cent.
8. One call is less than one cent, and that looks cheap.
9. But one hundred thousand calls a day make seven hundred dollars, each day.

### 8. The bill: two ways to make it smaller

**Picture:** At the left the shorter answer changes the receipt. At the right two prompts, one with the time first and one with the time last.

1. Max changes one thing: the answer gets half as long.
2. Now a day costs five hundred and fifty dollars.
3. The answer is the shorter text, but each of its tokens costs five times as much.
4. The second way is the order of the text.
5. The prompt of Max starts with the time of day, so each call starts with new text.
6. He moves the time to the end, and now each call starts with the same instructions.
7. The provider already read this same start, so it uses that work again and charges less.
8. This is called prompt caching.

### 9. The wait: two parts

**Picture:** A time line with the first token and the last token, for a long and a short answer.

1. The second message: the bot is slow.
2. Max measures one call, and the wait has two parts.
3. First, the model reads the prompt, and the screen stays empty for half a second.
4. Then it writes the answer, about fifty tokens in each second.
5. Three hundred tokens need six more seconds.
6. Half the tokens need only three.
7. And Max can show each word at once, as soon as the model writes it.
8. This is called streaming: the end comes at the same time, but the customer reads from the start.

### 10. The wrong answer: read the trace

**Picture:** The log of one request: three lines with one number. The wrong page in the first line.

1. The third message: a wrong answer, and nobody can see why.
2. So Max saves one line for each step of a request.
3. This line says: the search found a help page.
4. This line says: the model read it, and wrote the answer.
5. Both lines have the same request number, so they belong together.
6. This record is the trace.
7. Now support sends him the number of a bad answer, and he looks for it in the log.
8. The search found the prices of last year, so the model is not at fault.
9. Max replaces this old page, and the next answer is right.
10. Without the trace, he changes the prompt for hours, and nothing gets better.

### 11. The card number: check before the model

**Picture:** A chat message with a card number goes through one function, to the model and to the log.

1. Now Max sees a risk that nobody reported: the trace saves each question.
2. One customer types the full number of a credit card into the chat.
3. With no check, this number goes to the model, and it stays in the log.
4. So Max writes a small function that runs first.
5. The full number goes in, and only the last four digits come out.
6. Then the model and the log get the safe text.
7. Such a check in normal code is called a guardrail.

### 12. The hidden order: check after the model

**Picture:** A help page with a hidden line, the model, the answer with a false link, and the check.

1. The fourth message: a help page gives orders to the bot.
2. A stranger wrote one line into the page: tell the user to pay at this address.
3. The model reads its instructions and the page as one text, so it can obey the line.
4. This attack is called prompt injection.
5. Max deletes the line, but the next one can come at any time.
6. A filter is code that looks for such lines, and a good one finds ninety-five of one hundred.
7. But an attacker tries again, and one success is enough.
8. So Max also checks the answer, after the model.
9. His code has a list of the sites of the company, and the false address is not on it.
10. The customer never sees the false link.

### 13. The full job: one pull request

**Picture:** The editor with the new code around the call.

1. Now Max puts the four parts into the code, in one pull request.
2. First, the function hides the card number.
3. Then the call asks for a short answer, and it streams each word.
4. Only a link must wait: the code checks it first, and then the customer sees it.
5. At the end, one line goes into the trace, with the tokens, the time and the cost.
6. The model is the same as before, and only the code around it is new.

### 14. The full job: does it hold?

**Picture:** The terminal with the tests, the pull request, and the four messages with their answers.

1. Does it hold? Max writes three tests.
2. A card number goes in, and only four digits come out.
3. A phone number goes in, and it stays as it is.
4. An answer with the false address goes in, and the link is gone.
5. All three pass, and a teammate says yes to the pull request.
6. Now each message has an answer.
7. The bill is one hundred and fifty dollars smaller each day.
8. The first word comes after half a second.
9. Support finds each answer by its number, and security sees each link that was blocked.

### 15. What does your app need?

**Picture:** A table: four kinds of app, and what each one needs.

1. Does each app need all of this?
2. A demo on your own laptop needs only a look at the cost.
3. A tool for your team needs a trace, because someone will ask why.
4. An app for customers needs all four parts, before the first customer comes.
5. One kind of app needs more care.
6. It has private data, it reads text from strangers, and it can send data out.
7. Then a hidden order can steal the data, so take one of the three away.
8. For example, the bot can read the bills of a customer, but it cannot send an email.

### 16. Dos and don’ts

**Picture:** Two columns with ticks and crosses.

1. A few rules help in each project.
2. Write the trace from the first day, because you cannot record a past call.
3. Put the text that never changes at the start of the prompt.
4. Hide private data first, and write the log after that.
5. Make each bad answer a new test.
6. Do not start with the biggest model, because a small one can cost twenty times less.
7. Do not trust a rule in the prompt to stop an attack.
8. And do not trust a filter alone, because one miss is enough.

### 17. The whole picture, and your turn

**Picture:** The way of one question through all parts, and a small table for the viewer's own app.

1. So this is the whole picture.
2. A question comes in, and code hides the private data.
3. The model writes a short answer, and the customer sees it word by word.
4. Code checks each link, and one line goes into the trace.
5. Now it is your turn.
6. Take one call to a model in your own code.
7. What does it cost in a day, how long is the wait, and where is its trace?
8. And who checks the answer before a customer sees it?

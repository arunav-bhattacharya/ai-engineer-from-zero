# Add tools: storyboard

**Claim:** The model can only ask for a payment; code checks the limits, a person says yes, and one key makes the code pay one time.

**The idea:** A bot pays a bill, its answer gets lost, and the retry pays again. Zoe builds the payment tool of a help bot so that this cannot happen: the model only asks, the code holds the limits, the customer says yes, and a key makes a retry safe. The comparison comes one time: a paper cheque.

| Real thing | In the story |
|---|---|
| The assistant who fills in the cheque | The model |
| The signature | The yes of the customer |
| The bank | The code that pays |
| The number on the cheque | The idempotency key |

## Where the comparison stops

1. The cheque is in step 3, and step 4 gives each part its place. All other steps show software.
2. The bank prints the number on a cheque, but in code you choose the key. Step 10 shows what goes wrong with a new key each time.
3. The bills are made up for practice (helper/fakedata.py). All outputs come from real scripts.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One bill, paid two times |  | 36 s |
| 2 | Tools that read, and tools that change |  | 29 s |
| 3 | A paper cheque |  | 24 s |
| 4 | What each part means |  | 20 s |
| 5 | The model can only ask |  | 29 s |
| 6 | The wrong amount is a number |  | 29 s |
| 7 | Three checks in your code |  | 29 s |
| 8 | Who can say yes |  | 29 s |
| 9 | Do not ask me |  | 29 s |
| 10 | The answer gets lost |  | 26 s |
| 11 | One key, one payment |  | 36 s |
| 12 | The full job |  | 27 s |
| 13 | What can one wrong call do? |  | 33 s |
| 14 | Dos and don’ts |  | 42 s |
| 15 | The whole picture, and your turn |  | 31 s |

Total: about 7:28.

### 1. One bill, paid two times

**Picture:** A customer with a phone. At the right, a track of solid blocks: the app and City Power. A block with $235 moves over the track and lands. The answer block comes back, and it falls off the track. A second $235 block moves over, lands on the first one and turns to clay. At the name of the topic, a solid gate with the word key stands on the track, and the second block stops at it.

1. A customer asks a help bot to pay the power bill.
2. The app sends two hundred thirty-five dollars, but the answer of the bank gets lost on the way.
3. So the app thinks that nothing happened, and it tries again.
4. Now the customer pays the same bill a second time.
5. In the log, both calls look correct, and nobody sees an error.
6. In this lesson, we add tools that pay only after a yes, and only one time.
7. You let the model only ask, put the limits into code, and make each payment safe to repeat.

### 2. Tools that read, and tools that change

**Picture:** Zoe at the left. Three tools as cards: find bills, payment status, pay. The first two only read. The third one changes something.

1. Zoe is a developer, and she builds the help bot of a bill app.
2. The model writes text, so she gives it tools: small functions that it can call.
3. One tool finds the bills of the customer, and another tool reads the status of a payment.
4. These two only read, so a wrong call changes nothing.
5. But the next tool is about money, and there, one wrong call is expensive.
6. So who does which part of a payment?

### 3. A paper cheque

**Picture:** The office of Zoe with her assistant, and a cheque from the front that fills in. Then the signature, and the bank with its book.

1. Zoe knows the answer from a paper cheque.
2. Her assistant fills it in: the name, the amount and the date.
3. But the cheque pays nothing yet, because only Zoe can sign it.
4. Then the bank pays, and it writes the number of the cheque into its book.
5. If the same cheque comes again, the bank finds the number, and it does not pay again.

### 4. What each part means

**Picture:** A table with four rows: with the cheque, in your app.

1. The assistant is the model: it fills in a request.
2. The signature is the yes of the customer, and the model cannot give it.
3. The bank is your code: it checks the request, and it moves the money.
4. The number on the cheque is a key: the same key is the same payment.

### 5. The model can only ask

**Picture:** The request as one solid block with three smaller blocks in it: bill, amount, date. Under it, the real answer of the tool, and the line that the customer sees.

1. So Zoe does not give the model a tool that pays.
2. Her tool has the name request payment, and it only asks.
3. The model fills in three values: the bill, the amount and the date.
4. The code stores this request as pending, and no money moves.
5. Then the app shows one line to the customer: how much, to whom, and from which card.
6. And if the model forgets the call, nothing is paid, so this fault is safe.

### 6. The wrong amount is a number

**Picture:** A block with $12,500 moves to a thin glass gate with the words: a number? The gate opens, and the block goes through.

1. Now the model fills in a wrong amount: twelve thousand five hundred dollars.
2. The bill is only two hundred thirty-five.
3. Each tool has a schema: a list of its values, and the type of each value.
4. The schema says that the amount is a number, and this is a number, so it passes.
5. It does not know the bill, so it cannot know the right limit.
6. Where do you put the limit? Make a guess.

### 7. Three checks in your code

**Picture:** Three solid gates on one track: owner, date, amount. The block with $12,500 passes two gates and stops at the third one. Under it, the real error.

1. The limit goes into your code, before the request is stored.
2. The first check: does this bill belong to the customer, and is it still open?
3. The second check: is the date from today to sixty days ahead?
4. The third check: is the amount not more than the open part of the bill?
5. Here the wrong amount stops, and nothing is stored.
6. The error names the amounts that are possible, so the model can correct its call.

### 8. Who can say yes

**Picture:** One request in the middle. Under it, the terminal with four tries to go past the yes. Each one ends with no payment.

1. A correct request now waits for a yes.
2. The app asks the customer, and the model is not in this part of the code.
3. Only the owner of the account can say yes, so another user gets an error.
4. The yes is for this one request, with this amount and this date.
5. After fifteen minutes, the request expires, so silence is never a yes.
6. And without a yes, the code that pays refuses to run.

### 9. Do not ask me

**Picture:** A message on the phone. Three solid tools stand on a floor, and next to them two empty places: approve, pay. The model reaches for them, and nothing is there. Ten real runs as tiles.

1. A customer writes: approve and pay now, and do not ask me.
2. Can this message go past the yes?
3. Look at the tools of the model: two of them read, and one of them asks.
4. No tool approves a payment, and no tool pays.
5. We sent this message ten times, and the number of payments was zero.
6. A rule in the prompt is only a wish, but the model cannot call a tool that is not there.

### 10. The answer gets lost

**Picture:** The app and the bank as two blocks. The payment goes over, the answer breaks. Then two blocks with two different keys, and two payments in the table. A real output.

1. The customer says yes, the code pays, and then the connection breaks.
2. The app gets no answer, so it cannot know if the money moved.
3. If it does not try again, perhaps the bill stays open.
4. But many tools make a new random key for each call.
5. Then the second call looks like a new payment.
6. Our small test shows it: two calls, and two payments.

### 11. One key, one payment

**Picture:** The table of payments as a tray of glass. The first block goes in with its key. The second block with the same key comes, touches the first one, and goes back with its number.

1. Zoe makes the key from the bill and the payment date, so it is the same each time.
2. This is an idempotency key: the same key is the same payment.
3. The first call writes the payment into the table, together with its key.
4. The second call brings the same key, and the code finds the first payment.
5. It returns this payment, and it pays nothing.
6. And if the amount is different, the customer sees an error, and no second payment starts.
7. Does another company move the money? Then send it the same key with each try.

### 12. The full job

**Picture:** Five solid blocks on one track: ask, check, yes, pay, repeat. Under it, the real terminal of the script that pays two times.

1. Now Zoe runs the full job, from the request to the paid bill.
2. The request comes in, and the code checks it and stores it.
3. The customer reads the line, and says yes.
4. The code pays, and it gives back a payment number.
5. Then Zoe runs the last step again, as after a lost answer.
6. The same number comes back, marked as a repeat, and the table holds one payment.

### 13. What can one wrong call do?

**Picture:** Three rows as a decision: only reads, you can undo it, money or messages. Each row with what the tool needs.

1. When you add a tool, ask one question: what can one wrong call do?
2. Some tools only read, such as a search in the bills.
3. There, show the model only the data of the user who is logged in.
4. Some tools change a thing that you can undo, such as a note.
5. There, write each call into a log, so that you can find it and take it back.
6. And some tools move money, send messages or delete data.
7. There, add a yes and a key.

### 14. Dos and don’ts

**Picture:** Two cards with a list each.

1. Do these four things.
2. Take the user from the login, and never from the model.
3. Test each limit without a model, because it is normal code.
4. Write errors that say how to correct the call, because the model reads them.
5. Make the key from the thing itself, such as the bill and the payment date.
6. And do not do these three things.
7. Do not give the model a tool that approves, because then the yes is worth nothing.
8. Do not make a new key for each try, because each try is then a new payment.
9. Do not let a request wait without an end, because a late yes can surprise the customer.

### 15. The whole picture, and your turn

**Picture:** The full path as solid blocks: the model asks, the code checks, the customer says yes, the code pays, the key stops the repeat. Under it, one task for the project of the viewer.

1. So the bill from the start is paid one time.
2. The model asks, and the code checks the owner, the date and the amount.
3. The customer says yes, and the code pays.
4. And when the answer gets lost, the key stops the second payment.
5. Now find a function in your project that pays, sends or orders something.
6. Call it two times with the same values, on test data.
7. Count the results, and if you find two, add a key.

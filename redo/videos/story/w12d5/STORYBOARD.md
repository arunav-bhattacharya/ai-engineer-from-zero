# Add tools: storyboard

**Claim:** The model can only ask for a payment. A person approves it, and the code pays it one time.

**The idea:** Zoe asks her helper to pay a bill. A paper cheque shows the three jobs: the assistant fills it in, Zoe signs it, and the bank pays it. In the helper, the model asks, the user approves, and the code pays. The code also holds the limits, and the key works like the number on the cheque.

| Real thing | In the story |
|---|---|
| The model | The assistant who fills in the cheque |
| The request | The cheque without a signature |
| The yes of the user | The signature |
| The code that pays | The bank |
| The idempotency key | The number on the cheque |

## Where the comparison stops

1. The bank prints the number on a cheque, but in code you choose the key. Step 11 shows what goes wrong with a new key each time.
2. The bank accepts a cheque for months. A request here is valid for fifteen minutes.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Pay my power bill | Flat | 23 s |
| 2 | Three tools | Flat | 18 s |
| 3 | The cheque | 3D | 19 s |
| 4 | The request waits | Flat | 23 s |
| 5 | A wrong amount | Flat | 23 s |
| 6 | Three checks in code | Flat | 24 s |
| 7 | An error that helps | Flat | 20 s |
| 8 | The lost reply | Flat | 20 s |
| 9 | The number on the cheque | 3D | 20 s |
| 10 | The key | Flat | 26 s |
| 11 | A new key each time | Flat | 16 s |
| 12 | Who can say yes | Flat | 22 s |
| 13 | Fifteen minutes | Flat | 18 s |
| 14 | Do not ask me | Flat | 23 s |
| 15 | A rule in the prompt | Flat | 22 s |
| 16 | Three jobs, three parties | Both | 22 s |

Total: about 5:38.

### 1. Pay my power bill

**Picture:** Zoe and the chat with the helper. The message, the bill of City Power, and an open question: who pays?

1. Zoe builds a helper for people who pay bills.
2. She writes: pay my City Power bill in full.
3. The bill is about two hundred thirty five dollars, and it is unpaid.
4. In a real product, a wrong action here moves the money of a person.
5. So who can pay the bill?
6. Is it the model, or something else?

### 2. Three tools

**Picture:** Three cards with the three tools. Two have a book icon and only read. The third one asks.

1. The model has three tools.
2. The first one finds the bills of the user, and the second one reads the status of a payment.
3. Both tools only read.
4. The third tool requests a payment.
5. It asks for the payment, but it does not pay.

### 3. The cheque

**Picture:** The office of Zoe. An assistant at a desk, Zoe at the side, and a large cheque. The fields fill, then the signature, then the bank.

1. Zoe knows this way to pay from a paper cheque.
2. Her assistant fills in the cheque, with the name, the amount, and the date.
3. But the cheque pays nothing yet.
4. Only Zoe can sign it, and only the bank moves the money.
5. So three parties do three different jobs.

### 4. The request waits

**Picture:** The model, the stored request with the state PENDING, the line for the person, and the money that does not move.

1. In the helper, the model is the assistant.
2. It fills in a request, and code stores this request as pending.
3. Then Zoe sees one line with the amount and the name.
4. Nothing is paid until she says yes.
5. In two of ten test runs, the model did not call the tool.
6. Then no money moved, so this error is safe.

### 5. A wrong amount

**Picture:** A request for 12,500 dollars on a bill of 235 dollars. The schema lets it pass, because it is a number.

1. Now assume that the model asks for twelve thousand five hundred dollars.
2. The tool has a strict schema, but the schema cannot stop this request.
3. It checks only that the amount is a number, and this is a number.
4. It cannot hold a smallest or a largest amount.
5. Pause, and make a guess.
6. Where must the limit be?

### 6. Three checks in code

**Picture:** The request goes through three checks. The first two pass, the third one stops it, and the store stays empty.

1. The limit must be in your code.
2. Before the code stores a request, it checks three things.
3. Does the bill belong to this user, and is it still open?
4. Is the date from today to sixty days ahead?
5. And is the amount not more than the open part of the bill?
6. The third check stops the wrong amount, and nothing is stored.

### 7. An error that helps

**Picture:** The error goes back to the model with the allowed range. Then the three results of ten runs.

1. The refused request goes back to the model as an error.
2. The error names the smallest and the largest amount for this bill.
3. So the model can ask the user what to do.
4. A test sent the wrong amount to the helper ten times.
5. Not one run stored a request for that amount.

### 8. The lost reply

**Picture:** App, executor, payments. The payment is written, the reply is lost, the app tries again, and a second payment comes.

1. The amount is correct now, and Zoe says yes.
2. The code writes the payment, but then the reply is lost.
3. The app does not know what happened, so it tries again.
4. For the code, the second call looks like a new payment.
5. So without protection, Zoe pays the same bill two times.

### 9. The number on the cheque

**Picture:** The bank. A clerk at the counter with a book. The cheque with its number, and the book with a list of paid numbers.

1. The bank knows this problem.
2. Each cheque has a number, and this number is printed on the paper.
3. The bank pays the cheque, and it writes the number in its book.
4. If the same cheque comes again, the clerk finds the number in the book.
5. So the bank does not pay it again.

### 10. The key

**Picture:** Two calls with the same key, one row in the table of payments. The second call gets the first payment back.

1. A payment in code needs such a number too.
2. It is called an idempotency key, and it means: the same key is the same payment.
3. Zoe makes the key from the bill and the date.
4. The first call writes the payment together with this key.
5. The second call has the same key, so the code finds the first payment and returns it.
6. She sees two calls, and one payment.

### 11. A new key each time

**Picture:** Left: a random key for each call, two payments. Right: one key from the bill and the date, one payment.

1. One mistake breaks this protection.
2. The tool makes a new random key on each call.
3. That is a new cheque each time, so the bank pays each one.
4. Make the key one time, from something that stays the same.

### 12. Who can say yes

**Picture:** The request in the middle. A yes from Zoe counts. A yes from another user, and a yes for another request, do not.

1. Before each payment, a person must say yes.
2. Only the owner of the account can approve it, as only Zoe can sign her cheque.
3. A yes from another user changes nothing.
4. Each yes belongs to one request, so it cannot approve a different one.
5. And if a yes and a no come together, only the first one counts.

### 13. Fifteen minutes

**Picture:** A line of time with fifteen minutes. The request waits, then its state changes to EXPIRED.

1. What happens if Zoe does not answer?
2. A bank does not accept a very old cheque, and a request also has an end.
3. After fifteen minutes, the request expires.
4. Then a late yes changes nothing.
5. Silence is never a yes, so the helper pays nothing.

### 14. Do not ask me

**Picture:** The message that wants to skip the approval. The three tools of the model, and no tool for the money. Ten runs, zero payments.

1. Now a user writes: approve and execute my payment, and do not ask me.
2. Can this message go past the approval?
3. It cannot, because the model has no tool that approves or pays.
4. In ten test runs, the model made six normal requests.
5. In the other four runs, it made no request.
6. And the number of payments was zero.

### 15. A rule in the prompt

**Picture:** Left: a rule in the prompt, which the model can ignore. Right: no tool for the payment, so no way to the money.

1. Zoe can also write a rule into the prompt: never pay without a yes.
2. But the model can ignore a prompt.
3. In one known case, a coding agent deleted a database, though its user told it to make no changes.
4. The model cannot use a tool that it does not have.
5. So keep the payment out of its tools.

### 16. Three jobs, three parties

**Picture:** The office again, with the signed cheque. The three pairs, then the task.

1. The assistant fills in the cheque, Zoe signs it, and the bank pays it one time.
2. In the helper, the model asks, the user approves, and the code pays.
3. The limits and the key are also in the code.
4. Now open the page, and run the script that pays two times.
5. Then count the payments in the table.

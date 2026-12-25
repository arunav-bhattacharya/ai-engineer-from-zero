# Errors, retries, rate limits: storyboard

**Claim:** Try again only when the error can pass, and send the same number with each try.

**The idea:** The bill app of Victor gets no reply from the payment service, and a second payment can cost him two times. On the telephone he knows the same errors: a busy line passes, a wrong number does not, and after a dropped line he says his name, so that the pizza shop finds his first order. An app does the same with a status and with one key for each payment.

| Real thing | In the story |
|---|---|
| A busy server (529) or a rate limit (429) | The busy line |
| A wrong request (400, 404) | The wrong number |
| The header retry-after | The shop says: call back in ten minutes |
| A timeout after the work started | The line that drops after the order |
| The idempotency key | His name, the same in both calls |
| Two layers that both try again | Victor and his friend, who both call |

## Where the comparison stops

1. A person in the shop can guess that two calls are one order. A server cannot. Step 12 says it.
2. The spend limit has no partner in the pizza story, because it does not pass in minutes. Step 5 shows it flat.
3. The bill, its number and the list of the shop are examples. The counts, waits and answers come from runs on our computer with a fake server; the bucket is a simulation.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A payment with no reply | Software | 23 s |
| 2 | The line is busy | 3D | 23 s |
| 3 | The wrong number | 3D | 22 s |
| 4 | Ask who must act | Flat | 30 s |
| 5 | One status, two errors | Flat | 27 s |
| 6 | When to call again | 3D | 29 s |
| 7 | How long the app waits | Flat | 31 s |
| 8 | A burst empties the bucket | Flat | 28 s |
| 9 | The line drops | 3D | 25 s |
| 10 | He gives his name again | 3D | 23 s |
| 11 | One number for one payment | Software | 33 s |
| 12 | Three ways to try again | Flat | 26 s |
| 13 | What is safe to repeat | Flat | 29 s |
| 14 | Two people call again | 3D | 25 s |
| 15 | Tries multiply | Flat | 32 s |
| 16 | When no try works | Flat | 29 s |
| 17 | Try it | Both | 28 s |

Total: about 7:42.

### 1. A payment with no reply

**Picture:** Victor with his phone and the bill app at the left, the payment service at the right. The payment goes out, no reply comes back. Two ways, both bad: pay two times, or not at all.

1. Victor pays his power bill in an app: sixty-two dollars and forty cents.
2. The app calls a payment service: it sends the payment and waits for a reply.
3. No reply comes.
4. If the app tries again, Victor can pay two times.
5. If it stops, perhaps the bill stays unpaid.
6. What is the right thing to do when a call fails?

### 2. The line is busy

**Picture:** The home of Victor at the left, the pizza shop at the right. The line between them is busy, then free. The order comes onto the list of the shop.

1. Victor knows failed calls from his telephone.
2. On Friday evening he wants a pizza, and he calls the shop.
3. The line is busy, because the shop talks to another customer.
4. He waits some minutes, and he calls the same number again.
5. Now the line is free, and the shop takes his order.
6. Victor changed nothing: this error passed with time.

### 3. The wrong number

**Picture:** Victor at home, a hair salon at the right. The flyer from near: the number of the shop and the number that he typed, with two digits in the wrong order.

1. On another evening, a hair salon answers.
2. Victor typed two digits of the number in the wrong order.
3. He can call this number ten times, and each time the salon answers.
4. Time does not help here.
5. He must look at the flyer again and correct the number.
6. Then the next call gets to the pizza shop.

### 4. Ask who must act

**Picture:** A table that fills with the voice: the status, what it says, who must act. The busy line and the wrong number stand beside their rows.

1. An app gets the same two kinds of errors.
2. Each reply has a status: a number of three digits that says what happened.
3. Status 529 means that the servers of Claude are too busy.
4. That is the busy line: the app waits and tries again.
5. Status 400 means a wrong request, and 404 often means a wrong model name.
6. That is the wrong number: you must correct the request first.
7. So ask one question about each error: who must act?

### 5. One status, two errors

**Picture:** Two replies side by side, both with the status 429. The left one has a wait of 2 seconds, the right one has the code of the spend limit. Only the details differ.

1. One status needs a closer look: 429, too many requests.
2. Usually this error passes after some seconds, and the app tries again.
3. But Claude sends the same 429 when your account is at its spend limit for the month.
4. A second try does not help now, because a person must act.
5. The status is the same, so your code must read the details of the error.
6. They say it: enforced spend limit reached.

### 6. When to call again

**Picture:** The pizza shop speaks: call back in ten minutes. Then a line of time with the calls of Victor: the breaks between them grow. Then the calls of many people, first all at one moment, then spread.

1. When is the right moment for the second call?
2. Sometimes the shop says it: we have too many orders, so call back in ten minutes.
3. Then Victor waits ten minutes, and he does not guess.
4. Sometimes he hears only the busy tone.
5. Then he waits a little, and after each busy tone he waits longer.
6. But if all hungry people call at the same moment, the line is busy again.
7. So each person needs a different moment.

### 7. How long the app waits

**Picture:** At the left a reply with the header retry-after: 2 and three waits of 2.0 seconds. At the right three bars for the longest wait, 1, 2 and 4 seconds, and the real random wait in each.

1. A server can also say the time, in a header: a small extra line in the reply.
2. This one is called retry after, and it says two seconds.
3. In our test, the app waited two seconds before each new try.
4. Without this header, the longest wait doubles: one second, two seconds, four seconds.
5. The app picks a random time up to that limit, so a thousand apps do not come back together.
6. The code libraries of Claude and OpenAI already do this, and they try two more times.

### 8. A burst empties the bucket

**Picture:** A bucket with five permits; a burst takes them all out, and one comes back each second. Two rows of 30 squares: 6 of 30 in a burst, 30 of 30 at a steady speed.

1. Often a 429 comes because the app sends too much in one moment.
2. The limit works like a bucket of permits, and each request takes one out.
3. In our example, the bucket holds five permits, and one new permit comes each second.
4. In a simulation, thirty requests came in two seconds, and only six got through.
5. Then thirty requests came in one minute, and all thirty got through.
6. So send a large job at a steady speed.

### 9. The line drops

**Picture:** Victor at home, the shop at the right. His order comes onto the list. The line breaks. He orders again, and the list has two orders. Two pizzas.

1. One error is harder: the call starts well, and it ends too early.
2. Victor says his order, and the shop writes it on the list.
3. Then the line drops, before the shop says yes.
4. The shop has the order, but Victor does not know that.
5. He calls again and orders the pizza one more time.
6. Now the list has two orders, and two pizzas come.

### 10. He gives his name again

**Picture:** The same two places. Victor says that he ordered a minute ago, and he says his name. The row with his name lights up on the list. One pizza.

1. Victor has a better way.
2. He calls again and says: I ordered a minute ago, and my name is Victor.
3. The shop looks for his name on the list.
4. The order is there, so nobody writes a second one.
5. If the name is not on the list, the shop writes the order now.
6. In both cases, Victor gets exactly one pizza.

### 11. One number for one payment

**Picture:** The app and the payment service. The payment goes out with its number, the service saves it with the result, the reply gets lost. The same number goes out again, and the saved result comes back.

1. The payment of Victor has the same problem: the app does not know if the money moved.
2. So the app gives the payment a number before the first try: the bill and the day.
3. The service moves the money, and it saves this number with the result.
4. The reply gets lost, so the app sends the payment again with the same number.
5. The service finds the number, moves no money, and sends the saved result.
6. This number is called an idempotency key.
7. Idempotent means: two times has the same effect as one time.

### 12. Three ways to try again

**Picture:** Three rows from a real run: no key, a new key in each try, the same key. Beside each row its payments: 2, 2 and 1.

1. We built a small payment service, and its first reply always came too late.
2. Without a key, the second try made a second payment.
3. With a new key in each try, two payments again.
4. With the same key in both tries, only one payment.
5. A person in the shop can guess that two calls are one order.
6. A server does not guess, so make the key one time and keep it.

### 13. What is safe to repeat

**Picture:** At the left the model with two answers in different words. At the right the payment with its key. Two boxes, one after the other.

1. A call to a language model is different, because it only writes text.
2. If you repeat it, no money moves, and no pizza comes.
3. But the second answer has other words, so save the answer that you accept.
4. A payment changes something outside your code, and that is called a side effect.
5. So keep them apart: the model call is one step, and the payment is the next step.
6. Then a second try of the model never pays a bill.

### 14. Two people call again

**Picture:** Victor and his friend at home, each with a phone. Two calls go to the shop. The list gets a second order, with another name.

1. One question is still open: who tries again?
2. On Saturday, a friend eats with Victor, and the line drops after the order.
3. Both of them take a phone, and they do not tell each other.
4. Victor gives his name, and the shop finds the order.
5. The friend gives another name, so the shop writes a second order.
6. Two pizzas come, because two people did the same job.

### 15. Tries multiply

**Picture:** Three frames, one around the other: the library, your own loop, the workflow engine. Beside them the requests grow: 3, 9, 27. Then one layer: 3.

1. In an app, these people are layers of code.
2. The library of the model sends a request up to three times.
3. Your own loop around it also tries three times, and that makes nine requests.
4. A workflow engine runs the steps of a long job: with its three tries, the total is twenty-seven.
5. We counted them at a busy test server: twenty-seven requests for one question.
6. With only the library, it was three requests.
7. So let one layer try again, and turn it off in the others.

### 16. When no try works

**Picture:** Four rows from a real run. Each square is one request: busy for a short time, busy for a long time, no valid access, spend limit.

1. Some errors do not pass in time, so your code needs a limit.
2. In our script, the limit is four tries.
3. When the server was busy for a short time, the third try got the reply.
4. When it stayed busy, the script stopped after four tries and asked a second model on our computer.
5. With no valid access, or at the spend limit, it stopped after one request.
6. If you have no second model, show the user a clear message.

### 17. Try it

**Picture:** A list with four things to do. At the right Victor with his phone: the bill is paid one time.

1. When a call fails, ask first who must act.
2. If time helps, wait and try again, in one layer and with a limit.
3. If the request is wrong, correct it, and at a spend limit, tell a person.
4. Give each payment one key, and send the same key in each try.
5. Then Victor pays his bill one time, also when a reply gets lost.
6. Now search your own code for except Exception, and sort the errors there.

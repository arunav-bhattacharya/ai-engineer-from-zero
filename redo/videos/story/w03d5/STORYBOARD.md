# Errors, retries, rate limits: storyboard

**Claim:** Try again only when time can repair the error, in one layer and with a limit, and give each payment one key.

**The idea:** Victor builds a bill app. A customer paid two times, and one question to the AI model sent 27 requests. Calls to a pizza shop show the three kinds of failed calls one time, in steps 3 and 4. After that, the story is only the work of Victor: the status, the wait, the key, one layer for the retries, the test with a fake server and the pull request.

| Real thing | In the story |
|---|---|
| A busy server (529) or a rate limit (429) | The busy line |
| A wrong request (400, 401, 404) | The wrong number |
| A timeout after the work started | The line that drops after the order |
| The idempotency key | His name, the same in both calls |

## Where the comparison stops

1. A clerk can guess that two calls are one order, a server cannot. Step 4 says it.
2. The bill, the issue, the times in the log and the pull request are examples. The counts, the waits and the replies come from runs on our computer with fake servers; the bucket is a simulation.
3. A spend limit has no partner in the pizza story. Step 6 shows it flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The customer who paid two times |  | 35 s |
| 2 | Two faults in one evening |  | 39 s |
| 3 | The busy line and the wrong number |  | 24 s |
| 4 | The shop has the order already |  | 35 s |
| 5 | Ask who must act |  | 35 s |
| 6 | One status, two errors |  | 37 s |
| 7 | The server says how long |  | 32 s |
| 8 | Wait longer, and not together |  | 31 s |
| 9 | A burst empties the bucket |  | 32 s |
| 10 | Did the payment happen? |  | 45 s |
| 11 | Three ways to try again |  | 34 s |
| 12 | Tries multiply |  | 32 s |
| 13 | One layer, with limits |  | 35 s |
| 14 | Test it with a server that fails |  | 34 s |
| 15 | Try again, correct it, or stop? |  | 36 s |
| 16 | Dos and don’ts |  | 50 s |
| 17 | The whole picture, and your turn |  | 33 s |

Total: about 9:59.

### 1. The customer who paid two times

**Picture:** A customer, and a bridge with two ways between Your app and the Payment service. The payment of 62.40 dollars goes over the upper way and lands. The reply Paid comes back over the lower way, a plank breaks, and the reply falls down in clay. The app says No reply, then Try again, and a second payment lands in clay: paid two times, 0 errors. Then the name, Retries.

1. A customer pays a bill in your app: sixty-two dollars and forty cents.
2. The money moves, but the reply of the payment service gets lost on its way back.
3. So your app does what many apps do: it sends the payment again.
4. Now the customer paid two times, and your app shows no error.
5. A second try is called a retry: it can save a failed call, and it can also do damage.
6. In this video, you see which errors deserve a retry, how long to wait, and how to pay only once.

### 2. Two faults in one evening

**Picture:** Victor, the issue of the customer on GitHub, and the log of the app: two payments with a timeout between them, then the count of 27 requests.

1. Victor builds a bill app like this one, and he gets an issue: a customer paid two times.
2. He opens the log of that evening and finds two requests for one bill.
3. Between them is a timeout: the app waited, and no reply came.
4. He finds the same habit in the assistant of the app. An AI model, Claude, writes its answers.
5. For one question, the log shows twenty-seven requests to the model, and all of them failed.
6. The server of the model was too busy, and the app made it worse.
7. So Victor must change how his app tries again.

### 3. The busy line and the wrong number

**Picture:** Victor at home, the pizza shop with a busy line, then a hair salon and the wrong number.

1. You know failed calls from the telephone. Victor calls a pizza shop, and the line is busy.
2. He waits some minutes and calls again. The line is free: this error passed with time.
3. On another evening, a hair salon answers, because he typed a wrong number.
4. He can call it ten times, and time does not help. He must correct the number.

### 4. The shop has the order already

**Picture:** The line drops, the order is on the list of the shop, and Victor says his name. Then the three real cases.

1. Once, the shop wrote down his order, and then the line dropped, before the shop said yes.
2. So Victor does not know if his order is on the list.
3. If he only orders again, two pizzas come. So he calls and says his name first.
4. The shop finds his order under this name, and one pizza comes.
5. An app has the same three cases: a busy server, a wrong request, and a reply that got lost.
6. But a clerk can guess that two calls are one order. A server does not guess.

### 5. Ask who must act

**Picture:** A table that fills: the status, what it says, who must act.

1. Each reply of a server has a status: a number of three digits that says what happened.
2. Status 529 means that the servers of Claude are too busy. Time helps, so the app tries again.
3. Status 400 means a wrong request, for example a missing field. It fails each time.
4. Status 401 means a wrong key, and 404 often means a wrong model name.
5. Here time does not help, because a developer must correct something.
6. So ask one question about each error: who must act? Try again only when the answer is time.

### 6. One status, two errors

**Picture:** Two replies side by side, both with the status 429. One more line in the right one makes the difference.

1. One status needs a closer look: 429, too many requests.
2. Usually your app sent them too fast. This is a rate limit, and it passes after some seconds.
3. But Claude sends the same status when your account is at its spend limit.
4. Look at the text of the reply. It has one more line: enforced spend limit reached.
5. Now no second try helps, because a person must act.
6. The library that sends your requests does not see this. In our test, it still sent three.
7. So your own code must read this line, and stop.

### 7. The server says how long

**Picture:** The reply with the header retry-after: 2, and under it a time line with three requests and waits of 2.0 seconds.

1. When time helps, the next question is: how long must the app wait?
2. Often the server says it in a header, a small extra line of the reply.
3. This one is called retry after, and it says two.
4. In our test, the app waited two seconds before each new try.
5. You do not write this code. The libraries of Claude and OpenAI read the header for you.
6. When a call fails, they try two more times. So one call can send three requests.

### 8. Wait longer, and not together

**Picture:** At the top a thousand apps that come back at the same moment; below, bars for the longest wait, and dots that spread out.

1. Without this header, the app must choose the time.
2. Suppose that a thousand apps try again after exactly one second.
3. The busy server gets a thousand requests in one moment, and it fails again.
4. So the longest wait doubles after each failure: one second, two seconds, four seconds.
5. And each app picks a random time below this limit, so the requests do not come together.
6. The longer wait is called backoff, and the random part is called jitter.

### 9. A burst empties the bucket

**Picture:** A bucket with five permits; a burst takes them all out, and one comes back each second. Two rows of 30 squares: 6 of 30 in a burst, 30 of 30 at a steady speed.

1. You can also prevent a 429. Often it comes because the app sends too much in one moment.
2. The limit works like a bucket of permits, and each request takes one out.
3. In our example, the bucket holds five permits, and one new permit comes each second.
4. In a simulation, thirty requests came in two seconds, and only six got through.
5. Then thirty requests came in one minute, and all thirty got through.
6. So send a large job at a steady speed.

### 10. Did the payment happen?

**Picture:** The app and the payment service. Two cases that look the same, then the key BILL-2040:day-28 that goes with the payment and into the list of the service.

1. Now back to the payment. It needs one thing more: a timeout says nothing about the money.
2. Perhaps the request never got to the service, so no money moved.
3. Or the money moved, and only the reply got lost. In the app, both cases look the same.
4. So the service must see that the second request is the same payment.
5. The app gives the payment a key before the first try: the number of the bill, and the day.
6. The service saves this key with the result.
7. When the same key comes again, it moves no money, and it sends the saved result.
8. This is an idempotency key. Idempotent means: two times has the same effect as one time.

### 11. Three ways to try again

**Picture:** The terminal with a real run: no key, a new key in each try, the same key. Beside it the payments: 2, 2 and 1.

1. Victor tests three ways with a small payment service. Its first reply always comes too late.
2. Without a key, the second try makes a second payment.
3. With a new key in each try, the service sees a new payment again.
4. With the same key in both tries, it makes only one payment.
5. So the app makes the key one time, and it sends this key with each try.
6. A question to the model needs no key. A second try moves no money, and it costs only a little.

### 12. Tries multiply

**Picture:** Three places in the code, one around the other: the library, the loop, the workflow engine. Beside them the requests grow: 3, 9, 27.

1. Now to the twenty-seven requests. Victor looks for each place in the code that tries again.
2. The library of the model sends a request up to three times.
3. Around it, a colleague wrote a loop, and it also tries three times. That makes nine.
4. The workflow engine, which runs a job step by step, tries three times too. That is twenty-seven.
5. Each place looks right when you see it alone.
6. Together, they send twenty-seven requests to a busy server for one question.

### 13. One layer, with limits

**Picture:** The change in the editor: the loop goes out, the engine gets one attempt, the client gets two limits, the payment gets its key.

1. Victor keeps one layer: the library, because it reads the header and knows how to wait.
2. He deletes the loop, and he gives the workflow engine only one attempt for this step.
3. Then he sets two limits in the client: two retries, and a timeout of twenty seconds.
4. Without his timeout, the library can wait ten minutes. That is too long for a chat.
5. For a spend limit, he adds a check: the app stops, and it sends him a message.
6. Last, he adds the key to the payment. It is one line.

### 14. Test it with a server that fails

**Picture:** The terminal with the fake server and its counts: 3 requests, 3 requests, 1 payment. Then the pull request.

1. But how do you test an error that comes only on a bad evening?
2. Victor starts a small fake server on his laptop. It fails two times, and then it answers.
3. He asks one question. The app sends three requests, and the third one brings the answer.
4. Then he lets the server fail all the time. The app stops after three requests, not twenty-seven.
5. The test of the payment passes too: two tries, and one payment.
6. He opens a pull request, the checks pass, and a colleague merges it.

### 15. Try again, correct it, or stop?

**Picture:** Three questions, one under the other, each with its answer. Under them the places where a developer meets them.

1. When you see an error in your log, ask three questions, in this order.
2. Can time repair it? A busy server, a rate limit or a timeout can pass. Try again, with a limit.
3. Is the request wrong? Then do not try again. Correct the request, the key or the model name.
4. Is the account at its limit? Stop at once, and tell a person.
5. And if the last try fails too, use a second model, or show the user a clear message.
6. Ask the same questions when you review code that calls a server.

### 16. Dos and don’ts

**Picture:** Two columns: four rules to follow, four things to leave out, each with its reason.

1. Four things to do, and four things to leave out.
2. Do read the status and the text of the error first. They tell you who must act.
3. Do set a limit for the tries and for the time. A user does not wait ten minutes.
4. Do give each payment one key. Then a second try moves no money.
5. Do test with a server that fails. Real errors come at the wrong moment.
6. Do not treat all errors in the same way. A wrong key and a busy server need different answers.
7. Do not try again in two layers, because the tries multiply.
8. Do not make a new key for each try. The service then sees a new payment.
9. Do not try again at a spend limit. Only a person can change it.

### 17. The whole picture, and your turn

**Picture:** A call fails; three ways go out from the question: time, a developer, a person. Under it the payment with its key, and the two things to do.

1. Now the whole picture. A call fails, and your app asks who must act.
2. If time helps, one layer waits and tries again, with a limit.
3. If the request is wrong, a developer corrects it. At a spend limit, a person gets a message.
4. And each payment has one key, so the customer pays one time.
5. Now it is your turn. Search your own code for except Exception, the line that catches every error.
6. For each place that you find, write down who must act.

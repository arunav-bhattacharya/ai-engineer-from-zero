# Fault injection: break it on purpose: storyboard

**Claim:** Break one part of your app on purpose, one at a time. A good run ends with a right result, or with a stop and a clear reason.

**The idea:** An app tells a customer that a payment does not exist, but the bank service was only slow. Mia, the developer, finds this with faults on purpose. The comparison comes one time: a fire drill with one blocked door. After it, only the work of Mia: a wrapper around one service, the normal result, a slow service, an empty answer, a crash, an old text, the pinned hash, the cost, and a drill that runs each night.

| Real thing | In the story |
|---|---|
| A fault on purpose | One blocked door in the drill |
| One fault at a time | Only one door is blocked |
| A stop with a reason | The class stops and calls the teacher |

## Where the comparison stops

1. A teacher sees that a door is wrong. Code sees only what it compares, so step 11 pins a hash.
2. The question of the customer is an example. The counts and the tokens are real runs of the lab with qwen3.5:4b.
3. The price has no time of a person in it. Step 12 says it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The payment that does not exist |  | 29 s |
| 2 | What can break in this app? |  | 28 s |
| 3 | The fire drill |  | 22 s |
| 4 | A fault is a thin wrapper |  | 29 s |
| 5 | First, a normal day |  | 22 s |
| 6 | The bank does not answer |  | 28 s |
| 7 | No record is not the same as no answer |  | 25 s |
| 8 | An empty answer |  | 29 s |
| 9 | A crash in the middle |  | 25 s |
| 10 | The fault that nobody sees |  | 30 s |
| 11 | The pinned hash |  | 26 s |
| 12 | What one solved case costs |  | 30 s |
| 13 | The drill runs each night |  | 24 s |
| 14 | Which fault do you test first? |  | 25 s |
| 15 | Dos and don’ts |  | 29 s |
| 16 | The whole path, and your turn |  | 28 s |

Total: about 7:12.

### 1. The payment that does not exist

**Picture:** A customer asks about a payment. The app says that it does not exist. Three blocks feed the app: the bank, the rules and the model. The bank block is red: it gave no answer. Then the same red goes on purpose, block after block.

1. A customer asks your app: my payment failed, what must I do now?
2. The app says: this payment does not exist.
3. But it does exist. The bank service was only slow, and it gave no answer.
4. All your tests passed, because in a test each service answers.
5. Fault injection closes this gap. You break one thing on purpose, before it breaks by itself.
6. In this video, you see four breaks, what a good app does, and what a solved case costs.

### 2. What can break in this app?

**Picture:** The issue on GitHub, and the parts of the app: the bank data, the policy texts, the model, the letter.

1. Mia is the developer of this app, and the false answer is now an issue on GitHub.
2. She draws the parts. The app reads the payment and the bill from a bank service.
3. It reads the rules from a policy service, and an AI model makes a plan and writes a letter.
4. Before the letter goes out, rules in code compare it with the data.
5. So the bank, the policy or the model can break. And the program itself can stop.

### 3. The fire drill

**Picture:** A school with one door that is blocked. The class stops, and the teacher writes down what happened.

1. A school does not wait for a real fire to test its doors. It has a fire drill.
2. The teacher blocks one door on purpose, and then looks at what the class does.
3. Only one door is blocked, so it is clear what caused the trouble.
4. A good class does not climb out of a window. It stops, and it calls the teacher.

### 4. A fault is a thin wrapper

**Picture:** The three services as blocks. A glass cover goes over one of them. The code of the wrapper stands below.

1. In software, the blocked door is a fault: one thing that you break on purpose.
2. Mia does not change the app, and she does not touch the real bank.
3. She puts a small function around the call to the bank. It holds the call, and gives no answer.
4. The app does not know about it. So it does what it will do on a bad day.
5. And she breaks one thing at a time. With two faults, she cannot know which one made the change.

### 5. First, a normal day

**Picture:** Twelve blocks for twelve runs: ten are green, two are sand. The number of wrong letters is zero.

1. Before the first fault, Mia needs a normal result. She takes six cases, and runs each two times.
2. Ten of twelve runs are solved. Two runs stop, and a person gets the case with a reason.
3. But Mia looks at another number first: the wrong letters that go out to a customer. It is zero.
4. With each fault, this number must stay zero.

### 6. The bank does not answer

**Picture:** The terminal with the real run, and a time line: five seconds, one more try, stop.

1. The first fault: the bank service takes the call, and does not answer.
2. The app has a time limit. It waits five seconds, tries one more time, and then it stops.
3. A second try is safe here, because this call only reads. A call that pays money needs more care.
4. The run gives its reason: no answer in five seconds, do not guess the data.
5. The model never ran. So it cannot invent a bill, and this run costs no tokens.

### 7. No record is not the same as no answer

**Picture:** Two cards side by side. Below, the change in the code.

1. This test also shows the fault from the issue.
2. The old code had one line for each error. It took all of them for: no record of this payment.
3. But no record is an answer. The bank looked, and found nothing.
4. No answer is different. Nobody knows if this payment exists.
5. So Mia gives them two ends. No record is an answer for the customer. No answer goes to a person.

### 8. An empty answer

**Picture:** A green light with an empty box behind it. The app looks into the box, and not only at the light.

1. The second fault is harder to see. The service says that all is well, but it sends no data.
2. Code that looks only at the status goes on with an empty bill.
3. So the app looks at the data too. It is empty, so it tries one more time, and stops.
4. The model can also give an empty reply. Then the app asks for this one part again.
5. In our run, this cost one more call, and no wrong letter went out.

### 9. A crash in the middle

**Picture:** Three blocks for three model calls. The third one is red. The first two stand on a shelf, the saved state.

1. The third fault: the program dies in the middle of a case.
2. Two model calls are finished. The third one, the letter, is open.
3. After each call, the app saved the result in a file. So the next start reads this file.
4. It takes two results from there, and only the letter runs again. This is called a resume.
5. In twelve of twelve runs, the finished calls were kept.

### 10. The fault that nobody sees

**Picture:** Two texts that look the same. One says twenty-five dollars, one says fifteen. The results stay green.

1. The last fault is a quiet one. The policy service sends an old text.
2. The right text has a fee of twenty-five dollars. The old one says fifteen, and it has no date.
3. Mia looks at the results. Nine of twelve runs are solved, and no wrong letter goes out.
4. One run less is normal, because a model is not always the same. So it looks like a good day.
5. The rules in her code corrected the letter. But nobody told her that the policy service is wrong.

### 11. The pinned hash

**Picture:** The approved text gives one short code, the old text gives another one. The gate opens only for the first one.

1. So Mia needs a check for the text itself.
2. A hash is a short code that a program makes from a text. One number changes, and the code changes.
3. Mia writes the hash of the approved text into her app. This is a pinned hash.
4. Each run compares the two codes before the first model call.
5. Now all twelve runs with the old text stop, and they say why. This is the right end.

### 12. What one solved case costs

**Picture:** Bars for the tokens of twelve runs. The two runs that stopped are in the sum too.

1. What does one solved case cost? Tokens are the small pieces of text that you pay for.
2. For the normal day, Mia adds the tokens of all twelve runs, and divides by the ten solved ones.
3. One solved case costs about two thousand three hundred tokens. A crash changes it only a little.
4. With the slow bank, the runs use no tokens. But they solve nothing, so they have no price.
5. And each stopped run takes the time of a person. Write that next to the number.

### 13. The drill runs each night

**Picture:** The command in the terminal, the table of results, and the pull request.

1. Mia does not do this only one time. The faults are a file in the project, next to the tests.
2. One command runs all of them, and it takes some minutes. So it runs each night.
3. It fails if one wrong letter goes out, or if a stop has no reason.
4. The test and the repair go into one pull request. A teammate says yes, and the issue is closed.

### 14. Which fault do you test first?

**Picture:** A list that fills row by row: the kind of service at the left, the first fault at the right.

1. A service that you read from? Start with no answer, and then an empty answer.
2. A service that pays or sends? Test a lost answer: did it pay, or not? Never pay two times.
3. A text that others can change? Test an old version of it.
4. A run that takes many minutes? Stop the program in the middle.
5. A small script that you run by hand needs none of this.

### 15. Dos and don’ts

**Picture:** Two columns that fill row by row, four rules in each, each with its reason.

1. Do write down what you expect before you break a thing.
2. Do give each call to a service a time limit.
3. Do show the reason of each stop.
4. Do test with a copy of the data.
5. Do not break two things at the same time.
6. Do not start with the live system.
7. Do not take each error for an empty result.
8. And do not trust a good result if you do not know its source.

### 16. The whole path, and your turn

**Picture:** The path as blocks: normal, one fault, the end, the repair. Then a sheet with three tasks.

1. Look at the whole path one more time.
2. First comes a normal run, and then one fault.
3. The run must end well: a right letter, or a stop with a reason.
4. If not, you repair the code, and the fault stays as a test.
5. Now take your own project, and list the services that it calls.
6. Put a wrapper around one of them, and let it give no answer.
7. Then read what your user sees.

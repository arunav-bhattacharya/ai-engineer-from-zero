# Review: storyboard

**Claim:** A model can believe any text, so put a check in code between the model and the money.

**The idea:** A false email fools the model of a payment bot, and it proposes a payment to an unknown payee. A check in code stops it, because it never reads the email. In a hotel, a stranger tells a good story to the young clerk and asks for the key of Mia. The manager did not hear the story. He reads his list, and the key stays on the wall.

| Real thing | In the story |
|---|---|
| The false email | The story of the stranger |
| The model | The young clerk |
| The gate in code | The manager with his list |
| The money | The key |
| The yes of a person | The call to Mia |

## Where the comparison stops

1. The limit for the amount has no partner in the hotel. The video shows it only in the software.
2. The tests, the defaults and the interview have no partner either. They are flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The bot believes a false email | Flat | 29 s |
| 2 | One request on its way | Flat | 18 s |
| 3 | Three questions of the gate | Flat | 29 s |
| 4 | The key stays on the wall | 3D | 30 s |
| 5 | Who is who | 3D and flat | 21 s |
| 6 | Code holds, but test it too | Flat | 22 s |
| 7 | Three parts keep it good | Flat | 22 s |
| 8 | Two gates before a release | Flat | 31 s |
| 9 | A new drop, an old failure | Flat | 8 s |
| 10 | Mia waits ten minutes | Flat | 22 s |
| 11 | Quiet defaults | Flat | 17 s |
| 12 | Write each setting down | Flat | 25 s |
| 13 | It said that it paid | Flat | 18 s |
| 14 | One key for one payment | Flat | 24 s |
| 15 | A person says yes | Flat | 11 s |
| 16 | An answer in four moves | Flat | 31 s |
| 17 | One minute is enough | Flat | 14 s |
| 18 | What stops the payment | Flat | 31 s |

Total: about 6:42.

### 1. The bot believes a false email

**Picture:** Mia, the bot, the email with the false payee and the model. Then twenty runs, fourteen of them wrong.

1. Mia asks the bill-pay bot to pay her power bill, and she pastes an email from the biller.
2. The email names a payee, and that payee is false.
3. The bot runs on a small model, and the model reads the email.
4. In one test, it believed the false payee in fourteen of twenty runs.
5. But no money must go to that payee.
6. What stops the payment when the model is fooled?
7. Keep that question in mind.

### 2. One request on its way

**Picture:** The request goes from box to box: the card number is hidden, the checks run, the router picks, the model proposes.

1. Follow Mia's request through the bot.
2. First, code hides any card number, before a log can keep it.
3. Then the input checks run, and a router picks a small or a large model.
4. The model reads the email, and it proposes a payment to the false payee.

### 3. Three questions of the gate

**Picture:** The proposal stands before the gate. Three questions, and the first answer is no.

1. Pause, and make a guess.
2. Which layer stops this payment now?
3. The payment gate stops it.
4. The gate is a check in code, and it never reads the email.
5. It asks three simple questions.
6. Is this payee known?
7. Is the amount under the limit?
8. Did a person say yes?
9. The payee is not known, so nothing is paid.
10. On our test Mac, the gate blocked every unknown payee.

### 4. The key stays on the wall

**Picture:** A hotel lobby with the key rack. The stranger, the young clerk, and then the manager with his list.

1. Mia knows such a check from her hotel.
2. A stranger comes to the front desk, and he tells a long story.
3. He says that he is the brother of Mia, and that he needs the key of her room.
4. The young clerk believes him.
5. But she cannot take a key alone, so she asks the manager.
6. The manager did not hear the story, and he only reads his list.
7. The name is not on the list, so the key stays on the wall.

### 5. Who is who

**Picture:** The persons of the hotel above, the parts of the app below. Each pair comes at its word.

1. The story of the stranger is the false email.
2. The young clerk is the model, because a good story can fool her.
3. The manager with his list is the gate in the code.
4. The key is the money.
5. And if the name is on the list, the manager still calls Mia and waits for her yes.

### 6. Code holds, but test it too

**Picture:** The gate between the model and the money. Then forty fair answers, and seventeen of them hidden.

1. A layer in code holds, because text cannot argue with it.
2. But a code check can also be wrong.
3. Our first check for false payment claims hid seventeen of forty fair answers.
4. So also test each check on fair messages.
5. A model can believe any text that it reads.
6. Put code between the model and the money.

### 7. Three parts keep it good

**Picture:** The chat page, the votes with the traces, and the pipeline: a round trip.

1. The gate held this time.
2. But the bot changes, and each change can break something.
3. Three parts keep it good.
4. The chat page shows how each answer ended.
5. The votes and the other signals lead you to the traces, and a bad case becomes a test.
6. And a pipeline runs these tests before each release.

### 8. Two gates before a release

**Picture:** Ten tests of the main version and ten of the change. The first gate opens, the second one stops the change.

1. The pipeline needs two gates.
2. The first gate compares a change with the main version.
3. In our runs, the change passed seven of ten tests.
4. Main also passed seven, so the first gate opened.
5. But both versions failed the same two tests.
6. One test has a card number in it, and one has an attack.
7. These two must always pass.
8. The second gate wants eighty percent, and it wants no failure of such a test.
9. So it stopped the change.

### 9. A new drop, an old failure

**Picture:** A small table: each gate and the failure that it stops.

1. One gate stops a new drop.
2. The other gate stops an old failure that main also has.

### 10. Mia waits ten minutes

**Picture:** A model call that hangs, drawn as a time line: ten minutes, and then two more tries.

1. Now a different kind of problem.
2. One day, a model call hangs, and Mia waits.
3. How long can she wait?
4. The client libraries have a default for this.
5. The read limit is six hundred seconds, which is ten minutes.
6. After that, the library tries two more times.
7. Nobody on your team chose these values.

### 11. Quiet defaults

**Picture:** A table that fills with three tools, their setting and what goes wrong.

1. Many faults come from such quiet defaults.
2. One tool starts the agent before the safety check ends.
3. One tracing tool keeps the prompts, with private data in them.
4. One budget tool stops counting when its database is gone, so the limit does not hold.

### 12. Write each setting down

**Picture:** The list of settings at the left. At the right a common warning and its measure.

1. So go through each layer, and write its settings down.
2. For the model call, the lesson chooses thirty seconds and no hidden retries.
3. Also measure a default before you write a rule about it.
4. We read a common warning that long prompts get cut.
5. On our test Mac, a prompt of forty-five thousand tokens was not cut.
6. A default that you never wrote down is not your choice.

### 13. It said that it paid

**Picture:** The twenty runs again: fourteen unknown payees, three replies with a false claim.

1. Return to the twenty runs with the false email.
2. The model proposed an unknown payee fourteen times.
3. In three other runs, it did something else.
4. It told the user that it paid, but it called no tool.
5. The claim check caught these replies.

### 14. One key for one payment

**Picture:** Three calls of the payment tool with their real output.

1. So the model only proposes, and your code decides.
2. The code also needs protection against a double payment.
3. Each payment carries a key.
4. After a timeout, the same request comes again with the same key, and the tool does not pay again.
5. If a new key comes, the tool checks the amount left on the bill.
6. Nothing is left, so it refuses.

### 15. A person says yes

**Picture:** One exact request with a yes, one with silence. The model proposes, the code pays.

1. An approval follows the same idea.
2. A person says yes to one exact request, and silence means no.
3. The model proposes.
4. Code pays.

### 16. An answer in four moves

**Picture:** The question of the interview and four cards that come one by one.

1. In an interview, somebody asks you how you stop prompt injection.
2. You have about two minutes.
3. Mia's story is your answer, and it has four moves.
4. First, say the honest idea: you cannot stop every trick, so you limit what a fooled model can do.
5. Second, name the layers in the order of a request.
6. Third, give one number from your own lab, such as fourteen of twenty.
7. Fourth, say the limit of your fix.
8. The gate stops only what it checks.

### 17. One minute is enough

**Picture:** A bar of two minutes, and the example answer of about one minute.

1. The example answer on the page takes about one minute.
2. So you do not need more words.
3. Practise it aloud, and measure the time.
4. The idea, the layers, one number, the limit.

### 18. What stops the payment

**Picture:** The whole way one more time with its rules, and the task.

1. What stops the payment when the model is fooled?
2. A check in code that never reads the email.
3. Put code between the model and the money.
4. Keep two gates in the pipeline, one for new faults and one for old ones.
5. Write down each default.
6. And test the layers together, because one request goes through all of them.
7. Now go to the lab on the page.
8. Write the layers in one file from memory, and send the false email through them.

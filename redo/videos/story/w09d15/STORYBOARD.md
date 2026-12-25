# A code-review agent that starts from a webhook: storyboard

**Claim:** Let a small hook check the sender, give each commit one id, and reply at once; then count the false alarms of the review.

**The idea:** Olivia wants a second reader for each code change, and it must start by itself. A small program gets the event, checks it, starts the work and replies at once. The front desk of a laboratory works in the same way: a number from the label, a receipt at once, and the test in another room. A measurement with known faults shows how far the team can trust the reviewer.

| Real thing | In the story |
|---|---|
| The hook | The front desk of a laboratory |
| The id from the commit | The number from the label of the sample |
| Temporal | The book on the desk |
| The worker with the model | The test room behind the desk |
| The fast reply | The receipt |

## Where the comparison stops

1. A laboratory test has a known quality. The reviewer has one only after a measurement. Step 6 says it.
2. The signature, the hunk and the crash have no partner in the laboratory. Steps 7, 8 and 11 to 14 show them flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A fault that nobody saw | Flat | 25 s |
| 2 | The hook replies at once | Flat | 23 s |
| 3 | Four programs share the work | Flat | 25 s |
| 4 | A front desk for samples | The front desk of a laboratory | 20 s |
| 5 | The same sample again | The front desk of a laboratory | 15 s |
| 6 | From the desk to the hook | Flat | 20 s |
| 7 | A signature on each event | Flat | 26 s |
| 8 | Who sent it, and what it says | Flat | 25 s |
| 9 | One commit, one id | Flat | 28 s |
| 10 | Never report lost work as done | Flat | 19 s |
| 11 | One hunk at a time | Flat | 27 s |
| 12 | What the model does not see | Flat | 22 s |
| 13 | The worker stops | Flat | 21 s |
| 14 | Two hunks wait | Flat | 25 s |
| 15 | Twenty-four small changes | Flat | 21 s |
| 16 | Count the false alarms too | Flat | 26 s |
| 17 | From an event to a review | Flat | 21 s |
| 18 | Send it two times | Flat | 8 s |

Total: about 6:38.

### 1. A fault that nobody saw

**Picture:** A change with one faulty line, a list of bills with the first one skipped, Olivia, and the question of the lesson

1. In Olivia's team, one small code change skipped the first bill in a list.
2. Nobody saw the fault.
3. Now Olivia wants a second reader for each change.
4. An agent must read it, and it must start by itself, with no person at the keyboard.
5. So how does an event on GitHub become one good review, and can the team trust that review?
6. Keep that question in mind.

### 2. The hook replies at once

**Picture:** GitHub, the hook and the model on one line; two time bars: ten seconds, and a review that is much longer

1. When somebody proposes a change, GitHub sends an event to a web address.
2. The small program behind that address is called a hook.
3. GitHub wants a reply within ten seconds.
4. A local model needs much longer for a large change.
5. So the hook does not call the model.
6. It checks the event, starts the work, and replies at once.

### 3. Four programs share the work

**Picture:** Four programs in a row, and the report file at the end

1. Three other programs share the rest.
2. GitHub is the sender.
3. Temporal remembers the work and each finished step.
4. The worker reads the change, and it asks the model about it.
5. The agent only writes a file with its findings.
6. It cannot approve a change, so a wrong review costs some minutes, and not more.
7. Keep the hook small, and do the slow work somewhere else.

### 4. A front desk for samples

**Picture:** Olivia at the desk, Leo with the book, the test room behind; the sample label, the number and the receipt

1. Think of the front desk of a laboratory.
2. Olivia brings a sample, and Leo first checks who she is.
3. He makes a number from the label on the sample, and writes it in his book.
4. He gives her a receipt at once, and she can go.
5. The slow test runs in another room.

### 5. The same sample again

**Picture:** The same tube comes a second time; the number is in the book; the tube does not go to the test room

1. Later, a second tube arrives, with the same label.
2. The same label gives the same number.
3. Leo finds this number in his book, so nobody tests the sample again.
4. He only says that the test already runs.

### 6. From the desk to the hook

**Picture:** Four pairs: desk and hook, number and id, book and Temporal, test room and worker; one limit

1. The hook is the front desk.
2. The number from the label is the id of the review.
3. The book is Temporal, and the test room is the worker.
4. The comparison stops at one point.
5. A laboratory test has a known quality.
6. Our reviewer has one only after somebody measures it.

### 7. A signature on each event

**Picture:** Two rows: the event as it was sent, and the event with one changed character; two signatures compared

1. The address of the hook is public, so a stranger can send an event too.
2. How does the hook know the real sender?
3. GitHub and the hook share a secret.
4. GitHub makes a signature from the secret and the exact text of the event.
5. The hook makes the same signature again, and compares the two.
6. If one character changed, the signatures are different, and the hook refuses the event.

### 8. Who sent it, and what it says

**Picture:** Three checks in order; the event must pass each one

1. Do this before you read anything else.
2. And if nobody set the secret, the hook must not start.
3. But a good signature proves only who sent the event.
4. It does not make the content safe.
5. So the hook accepts only projects from a fixed list, and only a commit number in the right form.
6. First check who sent it.
7. Then check what it says.

### 9. One commit, one id

**Picture:** The same event two times; the id built from three parts; Temporal with one review

1. Somebody presses a button, and GitHub sends the same event again.
2. The second delivery is correct in each detail.
3. Pause, and make a guess.
4. What stops a second review?
5. An id does, and the hook makes it from the work itself.
6. It holds the project, the number of the change, and the commit, its exact version.
7. The second event gives the same id.
8. Temporal already knows it, so no second review starts.

### 10. Never report lost work as done

**Picture:** The hook and a server that is down; reply with success against reply with an error

1. One more case matters.
2. Suppose that Temporal is down, and the hook cannot start the work.
3. Then it must reply with an error.
4. If it replies with success, everybody thinks that the review runs, and nobody looks again.
5. Never report success for an event that you lost.

### 11. One hunk at a time

**Picture:** A diff with hunks; one goes to the model; the copied line comes back, and code finds its number

1. Now the worker needs the change.
2. It asks Git, and Git returns the change in blocks.
3. One block of changed lines is called a hunk.
4. The model gets one hunk at a time.
5. It looks for a fault, and it copies the faulty line.
6. It does not give the line number, because in our first version that number was often wrong.
7. Code finds the copied line in the hunk, and code counts.

### 12. What the model does not see

**Picture:** One long command text against a list; a file with one visible hunk and a hidden second place

1. The worker is careful with Git too.
2. It never builds a command as one long text, because a strange name can start a second one.
3. This way has a price.
4. The model does not see the rest of the file, so a fault that needs two places stays hidden.
5. Let the model judge, and let code count.

### 13. The worker stops

**Picture:** Two lanes of time: the old worker and the new worker with the steps

1. In the middle of a review, we killed the worker on purpose.
2. Then we started a new one.
3. The step with Git did not run again, because Temporal had its result.
4. Two hunks were in work at that moment, and only those two ran again.
5. A hunk that had not started ran one time, as usual.

### 14. Two hunks wait

**Picture:** The same two lanes with the long wait; then the rule for the limit

1. But the new worker did not take the two hunks at once.
2. Temporal cannot see that a worker died.
3. It waits for the time limit of the step.
4. Our limit was five minutes, so the review stood still for five minutes.
5. Now the limit is two minutes.
6. Make each hunk a step of its own, and set the limit a little above your slowest step.

### 15. Twenty-four small changes

**Picture:** Twelve faulty and twelve good changes; three runs; two bars of the found faults

1. The report is ready.
2. Can Olivia's team trust it?
3. Only a measurement can say that.
4. We took twelve small changes with a known fault, and twelve good ones.
5. Two local models read each change three times.
6. The small model found thirty-three of thirty-six faults.
7. The larger one found only nineteen.

### 16. Count the false alarms too

**Picture:** The two bars, and next to them the bars of the false alarms

1. The small model seems better.
2. But it also reported twenty-eight of the thirty-six good changes.
3. A reviewer that complains about everything tells you nothing.
4. The larger model gave only two false alarms.
5. So the larger one is quiet, and it still misses many faults.
6. Its report is a comment for a person, and Olivia decides.
7. Count the false alarms together with the faults that it finds.

### 17. From an event to a review

**Picture:** The whole path, and three rules below

1. How does an event become one good review?
2. A small hook checks the sender, gives the work an id, and replies at once.
3. A worker does the slow part, one hunk at a time.
4. Make the id from the commit.
5. Never report success for lost work.
6. Count false alarms, and let a person decide.

### 18. Send it two times

**Picture:** Olivia at her desk; the command, and one review in the list

1. Now go to the lab on the page.
2. Send the same event two times, and count the reviews.

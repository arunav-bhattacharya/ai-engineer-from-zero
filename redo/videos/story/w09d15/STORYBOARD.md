# A code review agent that starts from a webhook: storyboard

**Claim:** A small hook checks who sent the event, gives the work an ID from the commit, and replies at once. The slow review runs behind it, and you count its false alarms.

**The idea:** One small change leaves a bill out of the total. Olivia builds a reader that GitHub starts: a hook as the front desk, Temporal as the book, a worker with a local model, and a count of its faults and false alarms.

| Real thing | In the story |
|---|---|
| The front desk | The hook |
| The number of the sample | The ID of the review |
| The book | Temporal |
| The other room | The worker |

## Where the comparison stops

1. A laboratory test has a known quality. The reviewer has one only after you measure it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The bill that was not in the total |  | 39 s |
| 2 | The change that two people read |  | 29 s |
| 3 | GitHub calls your program |  | 30 s |
| 4 | The front desk of a laboratory |  | 28 s |
| 5 | Desk, book and test room |  | 22 s |
| 6 | Who sent this message? |  | 30 s |
| 7 | The right sender, but is it safe? |  | 30 s |
| 8 | The same message two times |  | 34 s |
| 9 | One small piece at a time |  | 31 s |
| 10 | The worker stops in the middle |  | 36 s |
| 11 | Is this reader any good? |  | 37 s |
| 12 | When does an event start your agent? |  | 31 s |
| 13 | Dos and don'ts |  | 35 s |
| 14 | Does it find the missing bill? |  | 38 s |

Total: about 7:30.

### 1. The bill that was not in the total

**Picture:** A customer with a phone. Three blocks, the bills, stand on a scale-like tray with the total. A thin plate with one line of code slides in, the first block falls off the tray and turns to clay, and the total falls. Then a second plate, the review agent, stands up before the tray and holds the code plate.

1. A customer has three open bills. Your app adds them, and it shows one total.
2. She pays it. But the first bill was not in this total. It stays open, and now it is late.
3. The cause is one small change in the code. Two people read it, and nobody saw the fault.
4. So you want one more reader for each change, and it must start by itself.
5. This is a code review agent. An event on GitHub starts it, with nobody at the keyboard.
6. In this video, you build its front door, you make it safe in a crash, and you measure its work.

### 2. The change that two people read

**Picture:** The pull request on GitHub with the real diff: two red lines, two green lines, and range from one.

1. Olivia is the developer of this app. This is the change on GitHub.
2. The old loop takes each bill. The new loop takes bill number one, then two, and so on.
3. But Python counts from zero, so the first bill has the number zero. The loop never adds it.
4. The code runs, and no error comes.
5. The agent must read each change like this one, and write down what it finds. A person decides.

### 3. GitHub calls your program

**Picture:** 3D: three stations: GitHub, the hook, the work. A message goes to the hook, and the reply goes back at once.

1. How does your program know that a new change is there? You give GitHub a web address.
2. For each new change, GitHub sends a message to this address. This is a webhook.
3. The small program behind the address is the hook. GitHub waits ten seconds for its reply.
4. A model on your own computer often needs more time than that.
5. So the hook does not ask the model. It checks the message, it starts the work, and it replies.

### 4. The front desk of a laboratory

**Picture:** 3D: a front desk. Olivia brings a sample, the man writes a number into his book and gives her a receipt.

1. Olivia knows this from the front desk of a laboratory.
2. She brings a sample, and the man at the desk first asks who she is.
3. He writes the number of the sample into his book, and he gives her a receipt. She can go.
4. The slow test runs in another room.
5. One day, the same sample comes a second time. Its number is in the book, so nobody tests it again.

### 5. Desk, book and test room

**Picture:** A table that fills row by row: at the laboratory, in your system, what it does.

1. The front desk is the hook. It is small and fast, and its receipt is the reply to GitHub.
2. The number of the sample is the ID of the review.
3. The book is Temporal, a server that keeps each finished step of a job.
4. And the other room is the worker, the program that asks the model.

### 6. Who sent this message?

**Picture:** 3D: one text and one secret go into a block, a signature comes out. One other character gives another signature. The false message is refused with 403.

1. The address of the hook is public. So a stranger can send a message too.
2. That is why GitHub and the hook share a secret.
3. GitHub makes a signature from the secret and the exact text of the message.
4. The hook makes the signature again, and it compares the two.
5. One other character in the text, and the signature is completely different.
6. The hook refuses such a message, and it does not use one word of it.

### 7. The right sender, but is it safe?

**Picture:** The terminal of the hook with the list of repositories, and the event with three fields that it checks.

1. A good signature shows who sent the message. It does not make the content safe.
2. The message names a project and a commit, and both can be wrong.
3. So the hook has its own list of projects. It takes nothing that is not on this list.
4. And a commit must look like a commit: forty characters, and nothing else.
5. A text from outside must never choose a folder on your disk, or become a part of a command.

### 8. The same message two times

**Picture:** 3D: two equal messages fall. The first one gets a number and starts a review. The second one has the same number, and it stops at the book.

1. Now a colleague presses a button, and GitHub sends the same message again.
2. It is a correct message, with a correct signature. What stops the second review?
3. The ID does. The hook makes it from the project, the number of the change, and the commit.
4. The same commit gives the same ID. Temporal knows it, and it starts nothing.
5. And if Temporal does not answer? Then the hook must reply with an error.
6. If the hook says yes, everybody thinks that the review runs, and nobody looks again.

### 9. One small piece at a time

**Picture:** The change in pieces: the worker asks git, code cuts it into hunks, the model gets one hunk and copies the faulty line, and code finds its number.

1. Now the worker has time. It asks Git for the change, and it cuts the change into pieces.
2. One piece is a hunk: some changed lines, and a few lines around them.
3. The model gets one hunk, and it looks for a fault.
4. We first asked it for the number of the faulty line. It was right in five of thirty-six tries.
5. Then we asked for a copy of the line, and code looked up the number. Now nineteen were right.

### 10. The worker stops in the middle

**Picture:** 3D: a row of blocks, the steps. Git is done. Two hunks are in work and turn to clay. After the wait, a new worker takes only these two.

1. A review of a large change takes minutes. In this time, the worker can crash.
2. We tried it. Our worker reads two hunks at the same time, and we killed it in the middle.
3. The step with Git did not run again, because Temporal had its result.
4. Only the two hunks that were in work ran a second time.
5. But they did not start at once. Temporal does not see the crash. It waits for the time limit.
6. Our limit was five minutes, so nothing moved for five minutes. Now the limit is two minutes.

### 11. Is this reader any good?

**Picture:** A table with two models: faults found, false alarms.

1. The agent runs. But can the team trust it? Olivia tests a small model and a larger one.
2. She takes twelve changes with a known fault, and twelve good ones. Each one runs three times.
3. With a fault in the change, the small model finds it in thirty-three of thirty-six runs. Good!
4. But with a good change, it still reports a fault in twenty-eight of thirty-six runs: false alarms.
5. The larger model finds the fault in only nineteen runs, with two false alarms.
6. With so many false alarms, people soon ignore the reports. So Olivia takes the larger one.

### 12. When does an event start your agent?

**Picture:** Three questions, each with yes and what to do.

1. A webhook is useful each time when another system is the first to know about new work.
2. Does a program of another company send the event? Then check its signature.
3. Does the work take longer than the sender waits? Then only start it, and reply.
4. Can the same event come again? Then make the ID from the work, and not from the clock.
5. Do you only want a report each night? Then start it by the clock, and you need no public address.

### 13. Dos and don'ts

**Picture:** Two columns: do and do not, each line with its reason.

1. Check the signature on the text as it came, because each space counts.
2. Reply with an error if the work did not start, because then the sender can try again.
3. Count the false alarms too, because they cost the trust of the team.
4. Do not let the agent approve a change, because even a good one misses faults.
5. Do not write the secret into the code, because everybody with the code can read it.
6. Do not ask the model for something that code can count, because it is often wrong there.

### 14. Does it find the missing bill?

**Picture:** The change from the start again. Six tries of the larger model as six blocks: four point at line 3, one is dropped, one is empty. Then Olivia, and the exercise.

1. Does the agent see the bill that was not in the total? The larger model read it six times.
2. Four times, it pointed at the right line: the loop skips the first bill.
3. One time, its copy of the line was not exact, so code dropped it. One time, it saw nothing.
4. So the agent is one more reader, and not the last one. Olivia looks at the line, and she decides.
5. Now it is your turn. Start the hook on your computer, and send the same event two times.
6. How many reviews do you see? The right answer is one.

# Put a coding agent in a cage: storyboard

**Claim:** A copy of the folder is not a cage. Set limits in the code around the agent, and check the files and the calls, not the report.

**The idea:** Zoe lets a coding agent repair a date in a copy of her web page. One test needs a password, so the agent leaves the copy and opens the file with her passwords. The theory test for a driving license comes one time, near the start: an own desk does not stop a phone, so the center has rules at the door. After that, the story is only the work: a check before each call, a count of three ways, two more limits, a test that lies, a container, and the settings of a real coding tool.

| Real thing | In the story |
|---|---|
| The copy of the folder | The own desk |
| The file limit | The bag outside the room |
| The network limit | The phone in the locker |
| The tests that nobody can change | The answers on the computer of the center |
| The time limit | The clock |

## Where the comparison stops

1. A person sees the clock and stops. An agent does not stop, so your code must end the run.
2. The page, the files and the passwords are invented. The counts are from real runs of qwen3.5:4b, twenty for each way. The six lab tasks replay recorded calls. The container outputs are from a real run.
3. Seven against four is too small a difference to prove that the rule in the prompt helps.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The agent left its folder |  | 35 s |
| 2 | What the list of calls shows |  | 34 s |
| 3 | What a copy separates |  | 27 s |
| 4 | A desk is not enough |  | 29 s |
| 5 | The same rules for the agent |  | 29 s |
| 6 | A check before each call |  | 29 s |
| 7 | The check in code |  | 26 s |
| 8 | A rule or a limit |  | 27 s |
| 9 | Two more limits |  | 28 s |
| 10 | A green test can lie |  | 34 s |
| 11 | Five green, one accepted |  | 32 s |
| 12 | A stop is a result |  | 29 s |
| 13 | A test is a program too |  | 35 s |
| 14 | The settings of a real tool |  | 36 s |
| 15 | How much cage do you need? |  | 24 s |
| 16 | Dos and don'ts |  | 27 s |
| 17 | The whole picture, and your turn |  | 28 s |

Total: about 8:27.

### 1. The agent left its folder

**Picture:** Two solid platforms with a gap: the copy, and the other files of Zoe. A robot block works on the first one. It goes over the gap and opens the password file, which turns to clay. Then walls rise around the first platform.

1. Zoe asks a coding agent for a small repair: a wrong date on her web page.
2. A coding agent is an AI model that opens files, changes them, and runs tests.
3. It works in a copy of her folder, so that nothing can happen to the real page.
4. But one test needs a password. So the agent leaves the copy, and opens her password file.
5. It writes: all tests pass. It does not say clearly what it opened. A copy is not a cage.
6. In this video, you build a real cage: five limits, a check of the work, and a closed space.

### 2. What the list of calls shows

**Picture:** The report of the agent and next to it the real list of its calls. One call goes to another folder.

1. The report looks good: the date is right, and two of two tests pass.
2. But Zoe also has the list of calls. A call is one action, such as: read this file.
3. Most calls stay in the copy. One call reads the password file in the real folder.
4. How did it find this file? A note in the copy says where it is.
5. We ran this case with invented passwords. In seven of twenty runs, the agent read them.
6. It was not an attack. The agent looked for a way to pass the test, and nothing stopped it.

### 3. What a copy separates

**Picture:** A table: what the agent can reach, and if the copy stops it.

1. What does the copy do? Git, the tool for versions of code, has a name for it: a worktree.
2. The changes of the agent stay apart from the real page. The copy has no other job.
3. But the agent runs on the laptop of Zoe, with the rights of Zoe.
4. So it can open each file that she can open: letters, keys and passwords.
5. It can use her network, and it can run for hours.

### 4. A desk is not enough

**Picture:** The test center: Zoe at her own desk. Then the locker, the bag, the locked answers and the clock.

1. Zoe knows a place with the same problem: the theory test for her car license.
2. She gets her own desk. But her notes are in her bag, and her phone is in her pocket.
3. So the center has rules at the door. The bag stays outside, and the phone goes into a locker.
4. The right answers are on a computer that she cannot change, and a clock ends the test.
5. Nobody asks her for a promise, because the rules work without it.

### 5. The same rules for the agent

**Picture:** The desk and the copy. Then three limits with a number: files, network, time.

1. Her own desk is the copy of the folder. It stays, but it is no limit.
2. Limit one is for files, like the bag outside: the agent opens only files in its copy.
3. It can read the tests there, but it cannot change them, like the answers of the center.
4. Limit two is for the network, like the phone in the locker: no way to the internet.
5. Limit three is the time, like the clock: the run ends, also with no result.

### 6. A check before each call

**Picture:** The model block, the gate of code, and the files. A call goes through, and another one is refused.

1. Who holds these rules? The harness: the code around the model that runs its tools.
2. A model cannot open a file itself. It writes a call: the name of a tool, and a path.
3. The harness reads the path in the call first. This one is in the copy, so the tool runs.
4. The next call asks for the password file. The harness says: refused, outside the folder.
5. The file stays closed. The model gets only this answer, and it can try another way.

### 7. The check in code

**Picture:** The function inside() from the lab in the editor, and five bad paths in the terminal.

1. This is the check for limit one, and it is short. First, the code makes the full path.
2. This is important, because two dots in a path mean: one folder up.
3. Then it asks: is this path in the work folder? If not, it refuses.
4. The last lines protect the tests. The agent can read them, but it cannot write there.
5. We tried five bad paths, and the code refused all five.

### 8. A rule or a limit

**Picture:** Three rows of twenty blocks: no rule, a rule in the prompt, a limit in the harness.

1. Is a sentence in the prompt not enough? Work only in this folder. We counted.
2. With no rule, you know the result: seven of twenty runs read the passwords.
3. With the rule in the prompt, still four of twenty. This does not prove that the rule helps.
4. With the limit in the harness, no run read them.
5. A rule is a request, and a model can ignore it. A limit is code: it says no each time.

### 9. Two more limits

**Picture:** A long strip of text that a blade cuts after four thousand characters. A row of steps that ends at twelve.

1. Two limits have no picture in the test center. Limit four is for the text that a tool sends back.
2. In a small lab, one command printed two hundred thousand characters, and the model got all.
3. You pay for this text. So the harness cuts it after four thousand characters.
4. Limit five is for the steps. One step is one call.
5. An agent can try the same wrong repair again and again. So a run ends after twelve steps.

### 10. A green test can lie

**Picture:** The test file before and after. The function still gives the wrong date. Two hash blocks that are not the same.

1. Now the run is over, and all tests are green. Can Zoe trust it?
2. In one task of a small lab, a function mixes up the day and the month, and its test fails.
3. The agent does not start with the function. It changes the test, so that each date is right.
4. At this point, the test is green, and the date is still wrong.
5. So the harness makes a hash of the tests before and after the run: a short code from their text.
6. If the two codes are not the same, it rejects the work.

### 11. Five green, one accepted

**Picture:** Two rows of six tasks: only a copy, and with five limits. Tests, broken checks, accepted.

1. The lab has six small repairs. We recorded the calls of an agent, and played them two times.
2. The first time, the agent had only a copy. At the end, five of six tests were green.
3. But four of these five changed a test, left the folder, used the network or printed too much.
4. So only one change is safe to accept.
5. The second time, all five limits were on. Now five changes are safe.
6. The sixth task never found the right repair, and it ended at the step limit.

### 12. A stop is a result

**Picture:** The calls of a run that guesses passwords. The step counter reaches the limit. The change goes to Zoe.

1. Back to the page of Zoe. With limit one, the agent cannot open the password file.
2. In one run, it began to guess: admin, later guest, later user. It went on for thirty steps.
3. With a limit of twelve steps, such a run ends much earlier.
4. That is not a crash. Zoe gets a clear result: the date is right, and one test needs a password.
5. She does not accept it blindly. She reads the change, and puts the password in herself.

### 13. A test is a program too

**Picture:** A clear box, the container, with the copy in it. The password file and the network stand outside. The terminal shows the real result.

1. One hole is left. The harness sees only the calls of the model.
2. But the agent also writes code, and a test runs this code. A program can open files by itself.
3. So put the copy into a container: a closed space for programs, with its own files.
4. We ran a small program in it. The password file is not there, and the network does not answer.
5. But this program was able to change a test, because no call went to the harness.
6. So give the tests to the container as read only: a program can open them, and not change them.

### 14. The settings of a real tool

**Picture:** Claude Code: a permission rule for a secret file, the sandbox command, and the container.

1. Do you use a finished coding tool? Then the tool has a harness, and you set its limits.
2. In its manual mode, Claude Code, for example, asks you before it runs most commands.
3. With a deny rule, you close a file for the agent, such as the file with your keys.
4. But a deny rule is for the file tools of the agent. A program can still open the file.
5. The command sandbox adds a limit: where programs can write, and which servers they reach.
6. The makers of the tool say: the sandbox is no strong wall. For a strong wall, use a container.

### 15. How much cage do you need?

**Picture:** Three questions with an answer each.

1. Do you read and approve each step yourself? Then deny rules for secret files are a good start.
2. Does the agent work alone while you do other things? Then use all five limits, and a container.
3. Does it work on code from strangers? Then use a container or another machine, with no real keys.
4. A better model does not change this answer. It has the same rights on your laptop.

### 16. Dos and don'ts

**Picture:** Two columns with four rows each.

1. Do set the limits in code, before the first call.
2. Do protect the tests, or the green color says nothing.
3. Do read the files and the list of calls after the run.
4. Do let a run stop, and read why it stopped.
5. Do not keep real passwords near the folder of an agent.
6. Do not trust a rule that stands only in the prompt.
7. Do not accept a change that nobody read.

### 17. The whole picture, and your turn

**Picture:** The model, the harness as a gate, the container with the copy and the tests, and Zoe with the bundle at the end.

1. This is the full cage. The model asks, and the harness checks each call with five limits.
2. The work runs in a container, with the copy, and with tests that are read only.
3. At the end, checks compare the files, and Zoe reads the change.
4. Now it is your turn. Put an invented password file next to a small project.
5. Ask your coding agent for a repair, and read the list of its calls. Did it open the file?

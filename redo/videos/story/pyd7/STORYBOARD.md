# Build: a bill-summary CLI: storyboard

**Claim:** One job for each file, a rule for each field, a client that you pass in, and one key for each file.

**The idea:** Victor's quick script gives a wrong total without an error, and a second start sends the report again. The treasurer of his club puts bad slips into another tray, and gives a letter a number. Victor builds the same into a small tool: four files, rules, a fake client in the tests, two outputs and a key.

| Real thing | In the story |
|---|---|
| A row of the file | A payment slip |
| The message about a bad row | The note in the other tray |
| The request to the server | The letter to the main office |
| The key of the request | The number on the letter |

## Where the comparison stops

1. The office reads the number because a person looks at it. A server does it only if its code saves the key.
2. The key comes from the file. A file with one more row is new work for the server.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Twelve dollars too low |  | 42 s |
| 2 | The quick script |  | 29 s |
| 3 | Ten slips on a desk |  | 22 s |
| 4 | A letter with a number |  | 23 s |
| 5 | Four files, four jobs |  | 29 s |
| 6 | An empty project first |  | 27 s |
| 7 | A rule for each field |  | 28 s |
| 8 | Loud, but not dead |  | 25 s |
| 9 | A test without a server |  | 33 s |
| 10 | Try again, or stop |  | 25 s |
| 11 | Two ways out |  | 30 s |
| 12 | A key from the file |  | 28 s |
| 13 | The same file two times |  | 27 s |
| 14 | When do you build such a tool? |  | 35 s |
| 15 | Dos and don'ts |  | 30 s |
| 16 | The whole picture, and your turn |  | 30 s |

Total: about 7:42.

### 1. Twelve dollars too low

**Picture:** Victor at his desk with the terminal, and behind the scene the way from the file to the finance team. The script prints a total and sends a report. One row is bad, so the total is too low. The report arrives, but the answer gets lost: network failed. He starts the script again, and a second report comes. Then the name, Command-line tool, and one right report.

1. You write a small Python script that adds up the payments of one day.
2. It runs, it prints a total, and it sends this total to the finance team.
3. But the total is twelve dollars too low, because one row in the file is bad, and nobody sees it.
4. Then the network fails, you start the script again, and now finance has two reports.
5. The script was quick to write, but nobody can trust it.
6. You need a command-line tool: a program for the terminal that checks, reports and repeats safely.
7. In this video, you split it into four files, test it with no server, and send one report, not two.

### 2. The quick script

**Picture:** The editor with four lines of Python and the real output. The bad row with the amount minus twelve. Two questions.

1. Victor, a Kotlin developer, wrote this quick script in Python.
2. It reads ten payments, and it adds up all that have the status settled, so the money arrived.
3. One settled row has the amount minus twelve, and the script adds it like all the others.
4. No error comes, so Victor finds out only when finance calls.
5. He wants two things: a bad row must be loud, and a second start must do no harm.

### 3. Ten slips on a desk

**Picture:** The treasurer at a desk with two trays. Eight good slips, two slips with a note.

1. The treasurer of his sports club does the same work with paper.
2. Ten payment slips are on the desk.
3. One slip has an amount below zero, and one slip has no name.
4. These two go into another tray, and a note says what is wrong.
5. The treasurer still adds up the eight good slips.

### 4. A letter with a number

**Picture:** The desk of the treasurer and the main office. Two letters with the same number, one stays.

1. The treasurer sends the total in a letter.
2. It goes to the main office, and no answer comes.
3. Was the letter lost, or only the answer?
4. The treasurer sends a second letter, and it has the same number as the first one.
5. The office sees the same number again, and it keeps only one letter.

### 5. Four files, four jobs

**Picture:** The one block opens into four blocks: models, summary, client, cli. Only one of them has a line to the server.

1. Victor builds his tool in the same way, and first he splits the work.
2. The first file has the rules for the data.
3. The second one does the sums.
4. The third one sends the report, and it is the only one that touches the network.
5. The fourth one reads the command, and prints the result.
6. In Kotlin, he makes a class for each job: here, a file with a few functions is enough.

### 6. An empty project first

**Picture:** The terminal with the four commands and the greeting.

1. He starts with an empty project, and in Python, the tool U V makes it, like Gradle in Kotlin.
2. One command makes the folder, and the next ones add the libraries.
3. The project gets its own place for them, so other projects do not change.
4. Then he runs the empty tool, and it says hello.
5. First make an empty program run, and then add your code, step by step.

### 7. A rule for each field

**Picture:** The editor with the model. The two bad rows from the file, each with the field that breaks a rule.

1. In Kotlin, the compiler checks the types before the program runs.
2. But a file comes in when the program runs, so something must check it at that moment.
3. Victor uses the library Pydantic, and he writes a rule for each field.
4. The amount must be above zero, and the status must be one of the three known words.
5. The amount is an exact decimal number, like Big Decimal, and never a float.

### 8. Loud, but not dead

**Picture:** Ten blocks. Two fall into another tray. The real output of the tool.

1. Now ten rows go through the rules.
2. Row nine has a bad amount, and row ten has three bad fields, but it was never settled.
3. The tool prints one line for each of them, and it goes on.
4. Eight good rows give the total, and now it is right.
5. So a bad row does not stop the work, and it does not hide.

### 9. A test without a server

**Picture:** Two versions of one function. Under them the test puts a fake client into the function, and the real test output.

1. Next, the tool must send the report, and Victor wants to test this without a real server.
2. If the function makes its own network client, each test needs the network.
3. So he passes the client in, as a parameter.
4. The real tool passes a real client, and the test passes a fake one, a small function that answers.
5. The tool must wait between two tries, so he passes in a fake sleep function, too.
6. Four tests run in about one second, and no server is on.

### 10. Try again, or stop

**Picture:** A busy server: wait and try again. A wrong request: stop at once.

1. The fake client can also play a bad day.
2. It says: I am busy, so the tool waits a moment, and tries again.
3. But if the request itself is wrong, the tool stops at once, because a second try cannot help.
4. After three tries, it gives up, and it says why.
5. With a fake client, Victor tests all of this in no time.

### 11. Two ways out

**Picture:** The tool with two pipes. First both texts in one pipe, and the next program stops with the real error. Then two pipes.

1. The tool prints two kinds of text: the report, and the problems.
2. On the screen, both look fine together.
3. But often another program reads the report, as JSON, and now the first line is a problem.
4. So this program stops with an error.
5. Each program has two outputs, one for results and one for errors, and Java has the same two.
6. Victor prints the report to the first one, and the problems to the second one.

### 12. A key from the file

**Picture:** The file goes through a hash and gives a key. The answer of the server gets lost, and the second request has the same key.

1. One question is left: the tool sends the report, and the connection breaks.
2. Did the server save it? The tool cannot know, because perhaps only the answer was lost.
3. So each request carries a key, like the number on the letter.
4. The tool makes this key from the content of the file, with a hash function.
5. This function turns a file into a short text, like a fingerprint: same file, same key.

### 13. The same file two times

**Picture:** The terminal with the real output of two runs. The server holds one report.

1. Now Victor sends the same file two times, to a small server on his own computer.
2. The first time, the server saves the report, and gives it an id.
3. The second time, it knows the key, and it answers: this is a duplicate.
4. It sends back the first id, and it saves nothing new.
5. All nine tests are green, and finance gets one report with the right total.

### 14. When do you build such a tool?

**Picture:** Three places. Then three questions from top to bottom.

1. You need this for a report each night, a file from a partner, or a job in a pipeline.
2. Three questions tell you how much of it you need.
3. Do you run it only one time?
4. Then a quick script is enough, but check the result by hand.
5. Does the data come from other people?
6. Then check each row, and report the bad ones.
7. Does it change something, such as a report or a payment?
8. Then send a key, and test it with a fake client.

### 15. Dos and don'ts

**Picture:** Two columns.

1. Some habits make a small tool strong.
2. Give each file one job.
3. Report each bad row with its number.
4. Pass the network client in.
5. Send the problems to the error output.
6. Do not add up money with float numbers.
7. Do not stop the whole file for one bad row.
8. Do not try again when the request is wrong.
9. And do not make a new key for each try.

### 16. The whole picture, and your turn

**Picture:** The four blocks one more time. Ten rows go in, two fall out, one report arrives. Then three steps.

1. Look at the tool one more time.
2. Ten rows go in, and the rules take two of them out, with a message.
3. The sums use the eight good rows, and the client sends one report with one key.
4. Your turn: make the empty project, and run it.
5. Then build file after file, and go on only when the tests are green.
6. At the end, send the same file two times, and look for the word: duplicate.

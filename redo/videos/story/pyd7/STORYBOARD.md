# Build: a bill-summary CLI: storyboard

**Claim:** A small tool that you can trust has one job for each file, reports its bad rows, tests its network call with a fake client, and sends one key with each try.

**The idea:** Victor builds a tool that reads ten payments, prints a summary and sends it. Two rows are bad and the network can fail. The treasurer of his club does the same work with paper slips, two trays and letters that have a number.

| Real thing | In the story |
|---|---|
| A row of the file | A payment slip |
| The message about a bad row | The note in the other tray |
| The request to the server | The letter to the main office |
| The key of the request | The number on the letter |

## Where the comparison stops

1. The office reads the number because a person looks at it. A server does it only if its code saves the key.
2. The hash of the file is the key, so a file with one more row counts as new work.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A small tool for the terminal | Flat | 16 s |
| 2 | Two things go wrong | Flat | 18 s |
| 3 | Each file has one job | Flat | 18 s |
| 4 | One file touches the network | Flat | 15 s |
| 5 | Four steps, four checkpoints | Flat | 12 s |
| 6 | An empty project | Flat | 25 s |
| 7 | The first checkpoint | Flat | 23 s |
| 8 | Two of ten rows break a rule | Flat | 27 s |
| 9 | Skip the row, count the rest | Flat | 22 s |
| 10 | Ten slips on a desk | 3D | 25 s |
| 11 | Try again, or stop | Flat | 15 s |
| 12 | Pass the client in | Flat | 20 s |
| 13 | Pass the waiting in, too | Flat | 13 s |
| 14 | A report that cannot be read | Flat | 21 s |
| 15 | Two output streams | Flat | 21 s |
| 16 | Did the server save it? | Flat | 23 s |
| 17 | A letter with a number | 3D | 26 s |
| 18 | A key from the file | Flat | 29 s |
| 19 | A tool that he can trust | Flat | 32 s |

Total: about 6:41.

### 1. A small tool for the terminal

**Picture:** Victor. A file of payments, the tool, a summary, a server.

1. Victor knows Kotlin, and he can now write small pieces of Python from memory.
2. Next, he wants a complete tool.
3. It runs in the terminal.
4. It reads a file of bill payments, prints a summary, and sends that summary to a server.

### 2. Two things go wrong

**Picture:** The same picture: two red rows, a broken line to the server, two copies of the summary.

1. But two rows in the file are bad, and the call to the server can fail.
2. If the tool sends the summary again, the server can save it two times.
3. So how does Victor build a small tool that he can trust?
4. Keep that question in mind.

### 3. Each file has one job

**Picture:** Four files side by side, each with its job.

1. Victor does not write one long script.
2. He gives each file one job.
3. The first file describes the data.
4. The second one does the sums.
5. The third one makes the network call.
6. The fourth one reads the command and prints the result.

### 4. One file touches the network

**Picture:** Java classes and Python files. Only one file has a line to the server; the other three get a tick.

1. In Java, each job often gets its own class.
2. In Python, a file with a few functions is enough.
3. Now only one file touches the network.
4. So he can test the other three with no server at all.

### 5. Four steps, four checkpoints

**Picture:** Four steps in a row, each with a gate. A gate that fails leads back to its step.

1. He builds the tool in four steps, and each step ends with a checkpoint.
2. If the checkpoint fails, he repairs that step first.
3. Move on only when the checkpoint passes.

### 6. An empty project

**Picture:** Gradle in Kotlin, UV in Python. Two commands, and two projects with their own libraries.

1. The first step is an empty project.
2. In Kotlin, Victor uses Gradle for this.
3. In Python, a tool with the name UV does the work.
4. One command makes the folder, and one more command adds the libraries.
5. The project gets its own place for its libraries.
6. So another project on the same Mac can use other versions, and the two do not disturb each other.

### 7. The first checkpoint

**Picture:** The course folder with the new project in it. The empty tool prints a greeting.

1. The course folder is also a project.
2. So Victor tells the tool to keep the new project separate.
3. Without that, the tool also changes the project file of the course.
4. Then he runs the empty tool.
5. It prints a short greeting, and that is the first checkpoint.
6. First make an empty program run.
7. Then add your code.

### 8. Two of ten rows break a rule

**Picture:** Ten rows, two red. The data model with its rules checks each row.

1. The file has ten payments, and two of them break a rule.
2. One has a bad amount.
3. The other one has three bad fields.
4. Victor writes a data model with the library Pydantic.
5. In Kotlin, the compiler checks the types in his code.
6. But a file arrives when the program runs, so the model checks each row at that moment.
7. It checks rules too, for example that an amount is above zero.

### 9. Skip the row, count the rest

**Picture:** The terminal with the skipped rows and the report. Exact decimal numbers beside float numbers.

1. If a row is bad, the tool prints a clear message and goes on.
2. The eight good rows still give a summary.
3. The money needs care.
4. Victor uses exact decimal numbers from the first sum to the last.
5. Java developers know this from the Big Decimal type.
6. Report a bad row, and still count the good ones.

### 10. Ten slips on a desk

**Picture:** The treasurer at a desk with two trays. Eight good slips, two slips with a note.

1. Victor knows this work from his sports club.
2. The treasurer has ten payment slips on the desk.
3. One slip has no clear amount, and one slip has no name.
4. These two go into another tray, and a note says what is wrong.
5. The treasurer still adds up the eight good slips.
6. The slips are the rows, and the note is the message of the tool.

### 11. Try again, or stop

**Picture:** A busy server: wait and try again. A wrong request: stop at once.

1. Now the tool sends its summary to a server.
2. The server can be busy, so the tool waits a moment and tries again.
3. But a request that is wrong fails at once, because a second try cannot help.

### 12. Pass the client in

**Picture:** Two functions: one makes its own client, one gets it as a parameter. The test passes a fake client.

1. How does Victor test this without a real server?
2. He does not create the network client inside the function.
3. He passes it in as a parameter.
4. The test then passes a fake client, which answers from a small function.
5. A Quarkus test with a mock client uses the same idea.

### 13. Pass the waiting in, too

**Picture:** The real function waits. The function of the test only writes down the times.

1. He also passes in the function that waits.
2. So the test checks the waiting times, and it does not really wait.
3. Pass the client in, and your tests never touch the network.

### 14. A report that cannot be read

**Picture:** The report and the problem messages come out together, and the next program stops.

1. The tool prints two kinds of text.
2. One is the report.
3. The other one is the problems, such as a skipped row.
4. On the screen, both look fine together.
5. But the report can also be JSON for another program.
6. If a problem message comes first, that program cannot read the text, and it stops.

### 15. Two output streams

**Picture:** The tool with two pipes: the report goes to the next program, the problems go to the screen.

1. So Victor sends them to different places.
2. Each program has two output streams, a normal one and one for errors.
3. The report goes to the normal stream, and the problems go to the error stream.
4. Java has the same two streams.
5. Print results to the normal output, and print problems to the error output.

### 16. Did the server save it?

**Picture:** The answer of the server gets lost. Two cases that look the same for the tool.

1. Victor sends the summary, and the connection breaks.
2. So the tool tries again.
3. Pause, and make a guess.
4. Did the server save the first one?
5. Victor cannot know.
6. Perhaps the server saved it, and only the answer got lost.
7. So each request needs a key that tells the server that it is the same work.

### 17. A letter with a number

**Picture:** The desk of the treasurer and the main office. Two letters with the same number, one stays.

1. The treasurer of a club has the same problem with a letter.
2. The letter with the total goes to the main office, and no answer comes.
3. Was the letter lost, or only the answer?
4. So each letter has a number, and the second letter has the same number.
5. The office looks at the number, and it keeps only one letter.
6. The number on the letter is the key of the request.

### 18. A key from the file

**Picture:** The file goes through a hash function and gives a key. The second request with this key saves nothing new.

1. The tool makes this key from the content of the file.
2. A hash function turns the content into a short text, like a fingerprint.
3. The same file always gives the same key, today and tomorrow.
4. In the lab, Victor sends the same file two times.
5. The second time, the server answers that this is a duplicate.
6. It returns the first id, and it saves nothing new.
7. Send the same key with each try, and a repeat does no harm.

### 19. A tool that he can trust

**Picture:** Victor with four rules. Then the first step for the learner.

1. How does Victor build a tool that he can trust?
2. He builds it in small steps, and a test closes each step.
3. Remember four rules.
4. Give each file one job.
5. Report bad rows, and count the good ones.
6. Pass the network client in, so that tests need no server.
7. And give each request a key, so that a repeat is safe.
8. Now go to the page and start with step one.
9. Make the empty project run, and then build the tool file by file.

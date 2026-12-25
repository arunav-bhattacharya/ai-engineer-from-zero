# The Kotlin path: the same helper on the JVM: storyboard

**Claim:** Give both versions the same tasks and compare what each one did. The check proves only the cases that are in it, so plant faults and add the cases that a new language breaks.

**The idea:** An app moves from Python to Kotlin, and the new version sends one cent less. Zoe runs a parity check: the same 23 tasks for both versions, and four things to compare. A planted limit gives five differences. A planted cut of the cents gives none, because no task has such an amount. A new task with 19.99 finds it. The cheese shop comes one time, in steps 3 and 4.

| Real thing | In the story |
|---|---|
| The two scales | The two versions |
| A cheese | A task |
| The number on the scale | What the helper did |
| The color of the scale | The wording |

## Where the comparison stops

1. A scale shows one number, and the helper leaves traces in many places. Step 4 says it.
2. All runs of the parity check are real runs on copies of the lab, with recorded replies. The payments are not real money.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One cent, and a late fee |  | 32 s |
| 2 | Side by side is no proof |  | 27 s |
| 3 | A new scale in the shop |  | 22 s |
| 4 | Scale, cheese and number |  | 26 s |
| 5 | One set of tasks for both |  | 27 s |
| 6 | Compare what it did |  | 26 s |
| 7 | The first run is green |  | 21 s |
| 8 | Plant a fault on purpose |  | 22 s |
| 9 | The one cent goes through |  | 29 s |
| 10 | The small piece of cheese |  | 31 s |
| 11 | What breaks in a new language |  | 22 s |
| 12 | Two cases that no list shows |  | 27 s |
| 13 | When do you compare two versions? |  | 23 s |
| 14 | Dos and don’ts |  | 41 s |
| 15 | The whole picture, and your turn |  | 24 s |

Total: about 6:42.

### 1. One cent, and a late fee

**Picture:** A customer pays 19.99. The old app and the new app stand side by side as two machines. The old one sends 19.99, the new one 19.98. One cent stays on the bill, and a late fee falls on it.

1. A customer pays the last part of a bill in your app: nineteen dollars and ninety-nine cents.
2. Last week, your team moved this app from Python to Kotlin. All tests were green.
3. But the new version sends one cent less. So the bill stays open.
4. Nobody sees this cent. Then a late fee comes: thirty dollars.
5. The old version did not do this. How do you find such a fault before the customer does?
6. In this video, you put an app into Kotlin, and you test if both versions do the same.

### 2. Side by side is no proof

**Picture:** Two editors: the same rule in Python and in Kotlin. Then the same input for both, and two results.

1. Zoe has a helper for bills. It answers questions and prepares payments. Its language is Python.
2. Her new team runs all services on the JVM, the platform of Java and Kotlin. So she writes it new.
3. First she reads the two programs side by side. The code looks different, but that says nothing.
4. What counts is what each version does with the same input.
5. Such a test is a parity check. Parity means: both sides are equal.

### 3. A new scale in the shop

**Picture:** The cheese shop: the old scale and the new scale, a large cheese on both, then a small piece.

1. Peter sells cheese, and he buys a new scale. Can he trust it?
2. He puts the same cheese on the old scale and on the new one. Both show five hundred.
3. Then he takes a small piece. The old scale shows twenty, and the new one nineteen.
4. The large cheese did not show this fault. Only the small piece did.

### 4. Scale, cheese and number

**Picture:** Four rows: scales and versions, cheese and task, number and result, look and wording.

1. The two scales are the two versions of the helper.
2. A cheese is a task. Each version gets the same tasks.
3. The number on the scale is what the helper did, for example one payment.
4. The color of the scale is not important. For the helper, this is the choice of words in an answer.
5. One thing is different. A scale shows one number, and the helper leaves traces in many places.

### 5. One set of tasks for both

**Picture:** A 3D diagram: the shared files in the middle, the Python version at the left, the Kotlin version at the right.

1. Zoe has twenty-three tasks from the Python version, for example: pay my water bill.
2. She also has recorded replies. These are answers that the AI model gave earlier.
3. Both versions play these replies back. So both get the same words, with no model and no key.
4. Do not copy these files into the new project. One day, somebody repairs only one copy.
5. Then the versions run different tests, and nobody sees it. So both read the same files.

### 6. Compare what it did

**Picture:** One task, and the four traces of both versions: sources, decision, rows, checks. The wording is outside.

1. For each task, a script compares four things.
2. Which sources does the answer name? What did the helper decide: answer, refuse, or ask a person?
3. Which rows are in the database after it, for example one payment? And which checks pass?
4. It does not compare the words. Both versions can refuse the same thing in different words.
5. If you compare words, the check fails for no reason. Soon nobody looks at it any more.

### 7. The first run is green

**Picture:** The terminal with the real output of the parity check: 23 of 23.

1. Zoe starts the script. It copies each version, with the shared files, into a clean folder.
2. Then it runs all tasks on both versions, each one with fresh data.
3. After some minutes, she reads: twenty-three of twenty-three tasks are the same.
4. Good. But can this check find a fault at all? A test that never fails proves nothing.

### 8. Plant a fault on purpose

**Picture:** The editor with the changed limit, and the terminal with the five tasks that differ.

1. So she plants a fault. The helper answers only if it finds a text that is close to the question.
2. The limit is zero point one, out of one. In Kotlin, she makes it zero point five.
3. Now five tasks are different, and the script names each one.
4. Python answers, and Kotlin refuses. The check works, and she takes the fault out again.

### 9. The one cent goes through

**Picture:** The editor with the cut of the cents, and the terminal: still 23 of 23.

1. Then she plants a second fault, the one from the start: one line that makes cents out of dollars.
2. A computer cannot store nineteen point nine nine exactly. Times one hundred, it is a little less.
3. The right code takes the nearest cent. The wrong code cuts the end off, and one cent is gone.
4. The script runs again, and it says: twenty-three of twenty-three are the same.
5. The fault is there, the check is green, and the customer pays the late fee.

### 10. The small piece of cheese

**Picture:** The two payment tasks with round amounts, then the new task with 19.99, and the terminal with the difference.

1. Why? The tasks pay only forty dollars, or a full bill. There, both codes give the same cents.
2. This is the large cheese of Peter. It cannot show a small fault.
3. So Zoe adds one task: pay nineteen dollars and ninety-nine cents.
4. Now one task differs. Python saved one thousand nine hundred ninety-nine cents, Kotlin one less.
5. Which one is right? The check does not know. Zoe reads the task, and Python is right.
6. And remember: a parity check proves only the cases that you put into it.

### 11. What breaks in a new language

**Picture:** Three cards: money, dates, and a number that was tuned for one side.

1. So which cases do you add? Take the places where two languages or two databases are different.
2. Money: take amounts that are not round, such as one dollar and thirteen cents.
3. Dates: take the last day of a month, and a customer in another time zone.
4. And look at tuned numbers. A limit that fits one AI model does not fit another one.

### 12. Two cases that no list shows

**Picture:** Left: two taps on one bill, with a lock. Right: a clock of 15 minutes, and nobody answers.

1. The task list runs one task after the other. So two cases need their own tests.
2. First, two taps come at the same moment. The database locks the bill, and it is paid only once.
3. Second, a person must approve a payment, and nobody answers.
4. After fifteen minutes, the request must end, and no money moves.
5. Silence is never a yes. The old version has this rule, so the new one needs a test for it.

### 13. When do you compare two versions?

**Picture:** Three questions and their answers.

1. This check is not only for a new language. When do you use it?
2. Do you change the language, the database or a library? Then use it. The app must work as before.
3. Do you change the AI model? Then the words change. Test the quality, with real answers.
4. Is it a new feature? Then the old version has no answer for it. Write normal tests.

### 14. Dos and don’ts

**Picture:** Two columns: four rules to follow, four things to leave out, each with its reason.

1. Four things to do, and four things to leave out.
2. Do give both versions the same files. A copy gets old.
3. Do compare decisions and rows. The customer feels these.
4. Do plant a fault, and look if the check finds it.
5. Do add amounts that are not round, dates at the end of a month, and two taps.
6. Do not compare the words. Two good answers can use different words.
7. Do not trust green tests of the new version alone. They do not know the old one.
8. Do not take silence as a yes. No answer moves no money.
9. Do not move all users at once. Start with a few, and keep the old version ready.

### 15. The whole picture, and your turn

**Picture:** The 3D diagram: shared tasks, two versions, four traces, one result. Two things to do.

1. Now the whole picture. One set of tasks goes into both versions.
2. A script compares what each one did, and not what it said.
3. A planted fault shows that the check works. New cases show what it did not see before.
4. Now it is your turn. Take a function in your project that works with money.
5. Give it nineteen point nine nine, and look at the cents.

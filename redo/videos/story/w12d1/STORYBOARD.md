# Pick and scope the project: storyboard

**Claim:** Three jobs and one write action are enough, if you finish them and measure them.

**The idea:** Zoe is a developer, and she builds a project to show to a manager. Her first plan is too big and does not run. The comparison comes one time, near the start: twelve dishes for one evening, and then three. After it, the story is only her work in the repository: three jobs, old parts, one write action, the canvas, the scope file, the script that checks it, and numbers at three levels.

| Real thing | In the story |
|---|---|
| One job of the app | One dish |
| A test with a number | To taste a dish |
| The scope | The menu, and the dishes that you do not cook |

## Where the comparison stops

1. A dinner ends after one evening. An app stays, and somebody must care for it. Step 4 says it.
2. The share of good answers in step 7 is a calculation. It treats each step as independent, and 95 percent is an example.
3. The lines of the script in steps 11 and 13 are real runs of helper/scope_lint.py.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The project that does not run |  | 41 s |
| 2 | A few minutes in your repository |  | 37 s |
| 3 | Twelve dishes for one evening |  | 21 s |
| 4 | The dinner in your project |  | 27 s |
| 5 | Three jobs |  | 32 s |
| 6 | Use what you have |  | 34 s |
| 7 | Each step can fail |  | 34 s |
| 8 | One action that changes something |  | 30 s |
| 9 | Does it need AI at all? |  | 41 s |
| 10 | The scope in one file |  | 31 s |
| 11 | A goal with no number |  | 31 s |
| 12 | Numbers at three levels |  | 33 s |
| 13 | Break it on purpose |  | 35 s |
| 14 | How much scope do you need? |  | 34 s |
| 15 | Dos and don’ts |  | 42 s |
| 16 | The whole picture, and your turn |  | 34 s |

Total: about 8:56.

### 1. The project that does not run

**Picture:** The parts of Zoe's plan stand on each other as a tower of solid blocks. A question of the manager touches the lowest one, and the tower falls. At the end, three blocks stand side by side on one white sheet, the scope.

1. Zoe wants a job as an AI engineer, so she builds a project to show.
2. Her plan is big: five AI agents, many servers, a voice and a web page.
3. Then a manager opens the app and types one question.
4. One part fails, the next part waits for it, and no answer comes.
5. Zoe worked on it for weeks, but the manager sees only an app that does not run.
6. The cure is a scope: one page that says what a project does, and what it does not do.
7. In this video, you see how to cut a plan to three jobs, write a scope, and check it.

### 2. A few minutes in your repository

**Picture:** The project page on GitHub with four things that a reviewer looks for. Two bad projects at the right: too thin and too big.

1. Zoe starts again, with an empty repository on GitHub.
2. What does a manager want to see in a project, in only a few minutes?
3. Some people who hire write about this, and their advice is nearly the same.
4. Show numbers: how many tests pass, what one answer costs, and how long it takes.
5. And show one thing that broke, and how you repaired it.
6. A project with one call to a model and nothing around it is too thin.
7. A project with twelve parts is too big, because you never have time for the numbers.

### 3. Twelve dishes for one evening

**Picture:** A kitchen. Twelve pans on the stove and nothing is ready. Then three dishes on the table.

1. Think of a dinner for your friends.
2. You plan twelve dishes for one evening.
3. Your friends arrive, all the pans are on the stove, and nothing is ready.
4. The next time, you cook three dishes.
5. Now you have time to taste each one, and dinner is on the table.

### 4. The dinner in your project

**Picture:** Four rows: the kitchen at the left, the project at the right.

1. Your project works in the same way.
2. A dish is a job, one thing that the app does for a user.
3. To taste a dish is to test a job, and to write down a number.
4. The menu is the scope, and it also names the dishes that you do not cook.
5. One thing is different: a dinner ends, but an app stays, and somebody must care for it.

### 5. Three jobs

**Picture:** A tray of glass with three solid blocks: answer, look up, prepare a payment. The other ideas stay outside.

1. Zoe writes down all her ideas, and then she keeps three.
2. Her app is a helper for people who pay bills.
3. Job one: it answers a question about the rules, and it names the page.
4. Job two: it looks up the bills of the user.
5. Job three: it prepares one payment, and the user must say yes.
6. Refunds, a voice and more agents go to a list with the name: out of scope.
7. Next to each one, she writes why.

### 6. Use what you have

**Picture:** The terminal with the inventory script, and four old parts that go into the new project.

1. Three jobs are still a lot of work. What does she have already?
2. In this course, she built the search over the help pages, the tests and the bill tools.
3. A small script goes through her folders, and it prints a line for each part.
4. Some lines say okay: the part is there, and the new code can import it.
5. One line says that a part is missing, so she must build this part first.
6. So her time goes into the new things: the approval, the tests and the numbers.

### 7. Each step can fail

**Picture:** A chain of solid blocks, one for each step. Three steps, then twelve. At the right the share of good answers.

1. Why not a fourth job, or a fifth one? Look at one answer of the app.
2. It needs some steps: understand the question, search, call a tool, write the answer.
3. Assume that each step works in ninety-five of one hundred cases.
4. With three steps in a row, eighty-six of one hundred answers are good.
5. With twelve steps, only fifty-four are good. Nearly half of the answers fail.
6. This is a calculation, not a measurement, but you see the direction.
7. Fewer steps give more good answers.

### 8. One action that changes something

**Picture:** The three jobs again. Two only read, one writes. A fourth block with a second write action stays outside.

1. Two of the three jobs only read, so a mistake there gives a wrong text.
2. The third job writes: it changes data or moves money.
3. A mistake there costs real money, so it needs more care.
4. It needs a limit for the amount, a yes from a person, and its own tests.
5. So Zoe takes exactly one write action.
6. A refund is a second one, and it can come later, when the first one is safe.

### 9. Does it need AI at all?

**Picture:** Two questions of a user: one goes to a database query, one to a model. Then the canvas with four marked fields.

1. Before any code, Zoe asks one more question: does this need AI at all?
2. When is my bill due? A query to the database answers this, and it is always right.
3. Why did my payment fail, and what can I do? This needs the rules in words, so a model helps.
4. Such questions stand on one page, the canvas. It has nine fields, and it helps her to think.
5. Four of them need the most care, because an AI app is different there.
6. What does a wrong answer cost? Who checks it?
7. What does one answer cost? And who tests the app again when the model changes?

### 10. The scope in one file

**Picture:** The file SCOPE.md in the editor, section by section.

1. The canvas is for her. The scope is for all: it is the first file in the repository.
2. It has six short parts.
3. The problem and the users: who has which trouble today.
4. The jobs: the three sentences that you know.
5. The success metrics: goals with a number, because a test can check a number.
6. Out of scope: the things that she leaves out.
7. And the data: where it comes from, and that it is not real.

### 11. A goal with no number

**Picture:** The line fast answers in the file, the demo of nine seconds, and the script in the terminal: FAIL, then PASS.

1. In her first version, Zoe writes this goal: fast answers.
2. In a demo, one answer takes nine seconds. Is this fast? Nobody can say.
3. She has a small script that reads the scope, and she runs it.
4. It says: fail, this goal has no number.
5. So she changes the line: under four seconds for ninety-five of one hundred answers.
6. She runs the script again, and it says: pass.
7. Now a test can say yes or no.

### 12. Numbers at three levels

**Picture:** Three levels as solid blocks on each other, and a fence next to them with the guardrails.

1. One number is not enough, so she sets numbers at three levels.
2. The lowest level is the system: nine of ten tests pass, and an answer costs under one cent.
3. Above it is the use: the app solves eight of ten questions without a person.
4. At the top is the result: fewer calls to the support. For this project, it is only a guess.
5. And next to them are guardrails: numbers that must never get worse.
6. For example: payments without a yes from the user, always zero.

### 13. Break it on purpose

**Picture:** The terminal with three runs: five jobs, no guardrail, a full card number. Each one fails.

1. Does the script really find a bad scope? Zoe breaks the file on purpose.
2. She adds two more jobs, and it says: fail, five jobs.
3. She takes the guardrails out, and it fails again.
4. She writes a full card number into the file, and it fails again.
5. This last check matters, because all data in the project must be invented.
6. No documents of an employer, no real customers, no real cards.
7. The users and the bills come from a script, and they are the same in each run.

### 14. How much scope do you need?

**Picture:** Three questions, top to bottom, each with an example and a choice.

1. Where do you use this at work? Ask three questions.
2. Do you only try an idea for a day? Then one sentence with a goal is enough.
3. Do other people wait for it, as with a new feature? Then write the page, and show it to them.
4. Can the app move money, or see private data?
5. Then the page also needs guardrails, a person who says yes, and data that is not real.
6. The script fits into your repository: it can check the scope in each pull request.

### 15. Dos and don’ts

**Picture:** Two columns with four rows each.

1. Now some dos and don'ts.
2. Do choose a project that you need yourself, because then you see its faults.
3. Do give each goal a number, before you write the code.
4. Do write down why a thing is out of scope. A manager will ask you.
5. Do keep notes when something breaks. It is a part of your story.
6. Do not add a second write action, before the first one is safe.
7. Do not use a model where a query gives the right answer.
8. Do not change a goal later, only because the number looks bad.
9. And do not take data from your work, also not for one demo.

### 16. The whole picture, and your turn

**Picture:** The three jobs on the sheet with their numbers, the list at the side, the script and the first commit. Then three tasks.

1. Look at the project of Zoe one more time.
2. It has three jobs, and only one of them can change something.
3. Each goal has a number, and the things that she left out stand on a list.
4. The script says pass, and Zoe makes the first commit.
5. It is a small project, but she can finish it and measure it.
6. Now it is your turn: write down all your ideas, and keep three.
7. Then write the scope, run the script, and break it one time on purpose.

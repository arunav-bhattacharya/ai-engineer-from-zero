# Portfolio workshop: check each project in a clean folder: storyboard

**Claim:** List all that your project needs, and run it in an empty folder before another person does.

**The idea:** You show a project, and it stops on the computer of the reviewer, because one file is not in it. A cooking show has the same problem: the salt is in a drawer, but not on the recipe card. A second, empty kitchen shows the fault. For a project, this kitchen is a clean folder, and the card is a manifest.

| Real thing | In the story |
|---|---|
| The computer of Zoe | The studio |
| The manifest | The recipe card |
| The clean folder | The empty kitchen |
| Kate, the reviewer | The viewer at home |

## Where the comparison stops

1. Soup with no salt still comes to the table. A program without one file stops at once. Step 5 says it.
2. The README and the keys have no partner in the kitchen. They are flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | It works only for you |  | 40 s |
| 2 | The big folder of Zoe |  | 26 s |
| 3 | The kitchen on television |  | 19 s |
| 4 | The empty kitchen |  | 19 s |
| 5 | The same for a project |  | 22 s |
| 6 | Which projects? |  | 21 s |
| 7 | The manifest |  | 24 s |
| 8 | The clean folder |  | 27 s |
| 9 | The first run |  | 22 s |
| 10 | Why a scan is not enough |  | 28 s |
| 11 | One line repairs it |  | 20 s |
| 12 | Is the number still true? |  | 27 s |
| 13 | Four parts and no key |  | 27 s |
| 14 | What do you repair first? |  | 25 s |
| 15 | When do you need this? |  | 25 s |
| 16 | Dos and don’ts |  | 28 s |
| 17 | The whole picture, and your turn |  | 26 s |

Total: about 7:05.

### 1. It works only for you

**Picture:** Two glass boxes: your computer and the computer of Kate. Two solid files are in the first one, and it runs. Only one file goes to the second box, and the program there turns to clay. Then the name of the topic.

1. You want a new job, so you send a link to your best program. On your computer, all tests pass.
2. Kate reads your letter. She likes it, so she copies the program to her computer and starts it.
3. It stops after one second: one file is not there.
4. You have this file on your computer, but you did not send it. And you do not know that.
5. Kate writes one word on her list: broken. And the job goes to another person.
6. So check each project in a clean folder first: an empty folder with only the files of the project.
7. You learn why your computer hides such faults, and how one script finds them.

### 2. The big folder of Zoe

**Picture:** The big folder on the computer of Zoe with many small projects, and a line of code that loads a file from another project.

1. Zoe is a developer, and she wants to show her bill helper: an AI that proposes payments.
2. On her computer, she has one big folder with many small projects.
3. She told Python to look in this folder. So one project can load a file from another one.
4. It works, and Zoe gets no warning.
5. The same is true for packages. She installed one months ago, and she forgot to write it down.

### 3. The kitchen on television

**Picture:** The kitchen of a cooking show: salt in a drawer, a warm oven, and a recipe card with no salt.

1. Zoe knows this problem from a cooking show on television.
2. In the studio, the soup is always good. The salt is in a drawer, and the oven is warm.
3. But nobody wrote the salt on the recipe card.
4. A viewer cooks at home, with only the card, and the soup is bad.

### 4. The empty kitchen

**Picture:** A second, empty kitchen. The cook brings only the things on the card, finds the fault, and writes the salt on the card.

1. So the show has a second kitchen, and it is empty.
2. The cook brings only the things on the card, and he makes the soup one time.
3. It has no salt. Now he sees the fault before a viewer does.
4. He writes the salt on the card, and he cooks again.

### 5. The same for a project

**Picture:** A table with two columns: on television, in the project.

1. Now the same for a project. The studio is the computer of Zoe.
2. The card is a list of all that the project needs. This list is called the manifest.
3. The empty kitchen is the clean folder, and the viewer is Kate.
4. One thing is different: soup with no salt still comes to the table. A program with no file stops.

### 6. Which projects?

**Picture:** Three solid blocks: the main project first, then a small one, then a third one that can wait.

1. First, Zoe chooses. Two or three projects are enough, because nobody looks at ten.
2. Her largest project comes first: the bill helper.
3. The second one is small: a search that Kate can read in ten minutes.
4. A third one can wait until it is finished.
5. Each one must run alone, with no file from another project.

### 7. The manifest

**Picture:** The manifest of the search project in the editor: files, packages, results and tests.

1. For each project, Zoe writes a manifest. It is a small file that a script can read.
2. It names the files and the packages, with their versions.
3. It names the command that shows a result, and the line that this command must print.
4. And it names the tests.
5. What the manifest names is the project. All other files are not a part of it.

### 8. The clean folder

**Picture:** A glass box, the clean folder. Only the files of the manifest go in as solid blocks. The rest of the computer stays outside.

1. Now the script does what Kate does.
2. It makes a new, empty folder, and it copies only the files of the manifest.
3. Then it starts Python with the option S. Now Python does not look in the big folder of Zoe.
4. Five checks run here: the packages, the results, the tests, the README, and the keys.
5. If a file is not in the manifest, the program stops here, and not on the computer of Kate.

### 9. The first run

**Picture:** The terminal with the first run: the packages are fine, one test fails and thirteen pass.

1. Zoe runs the script for her bill helper. She looks at the first three checks.
2. Packages: fine. Results: fine. Tests: thirteen pass, and one fails.
3. On her computer, all fourteen passed.
4. So one file is not in the manifest. Which one?
5. The error gives its name: the starter file. One test compares the helper with this old version.

### 10. Why a scan is not enough

**Picture:** Two lines of code: a normal import that the scan sees, and a load by name that it does not see.

1. For the packages, the script does not run the program. It reads the code: this is a scan.
2. It looks at each import. Is this a file of the project, or a package on the list?
3. So why did the scan not find the starter file?
4. The test loads this file by its name, while the program runs. The scan cannot see that.
5. So use both. The scan is fast, and the clean run finds what the scan does not see.

### 11. One line repairs it

**Picture:** One new line in the manifest, and the second run: all five checks pass.

1. The repair is one line in the manifest: the name of the starter file.
2. Zoe runs the script again. Now all fourteen tests pass, and so do all five checks.
3. She did not change the program. It was right from the start.
4. Only the list was not complete, and now Kate gets the full project.

### 12. Is the number still true?

**Picture:** The README and the terminal with the same result line, compared word for word; an old number turns to clay.

1. Kate also reads the first page of the project, the README. It says: eight of eight answers found.
2. But perhaps Zoe changed the code last week, and now the number is old.
3. So the script runs the result command, and the README must have the same line, word for word.
4. If one digit is different, the check of the README fails.
5. A number in a README is a claim. The clean run is the proof.

### 13. Four parts and no key

**Picture:** The README with its four parts, and a line of code with a key that goes out into the environment.

1. The README needs four parts: the problem, how to run it, the results, and the limits.
2. The script checks that all four are there.
3. The last check looks for secret keys in the files. On GitHub, a stranger can find and use a key.
4. The script does not find each key. So never write a key into the code.
5. Keep it in a setting of your computer, an environment variable. The program reads it at the start.

### 14. What do you repair first?

**Picture:** The report of a bad first draft with five faults, and the order of the repairs.

1. Zoe also kept the first draft of her search. Here, all five checks fail.
2. Where do you start? With the packages and the files.
3. Without them, the program stops at once, so the results and the tests cannot pass.
4. Then repair the README, and take the key out of the code.
5. Was a real key on GitHub? Then delete it where you got it, and make a new one.

### 15. When do you need this?

**Picture:** Three questions from top to bottom, each with its choice at the right.

1. When do you need a clean run?
2. Does another person run your project? Then check it each time before you publish a change.
3. At work, a build server often does it: a computer that starts each test from an empty folder.
4. Is it a small script, only for you? Then you do not need it.
5. And if your program needs a database, use a container: it brings the database with it.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do and three things not to do, each with its reason.

1. Do write one manifest for each project.
2. Do run it in an empty folder before you publish it.
3. Do copy the result line into the README, word for word.
4. Do repair the packages and the files first.
5. Do not trust a project because the tests pass on your computer.
6. Do not write a key into the code, also not for one day.
7. And do not show ten projects. Two good ones are better.

### 17. The whole picture, and your turn

**Picture:** The project, the manifest, the clean folder with five checks, and Kate. Then three things to do.

1. Look at the whole picture one more time.
2. The manifest names the files, the clean folder gets only these, and five checks run there.
3. Only then does Kate see the project.
4. Now it is your turn. Run the check of the bill helper, with the command on the page.
5. Take the starter file out of the manifest, and run it again.
6. Read which check fails, and put the file back.

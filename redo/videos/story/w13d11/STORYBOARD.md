# Portfolio workshop: check each project in a clean folder: storyboard

**Claim:** List all that your project needs, and run it in an empty folder before a reviewer does.

**The idea:** The tests of a project pass on the Mac of Zoe, and they fail for Kate, because one file is not in the project. A cooking show has the same problem: the salt is in the drawer, but not on the recipe card. A second, empty kitchen shows the fault. For a project, this kitchen is a clean folder.

| Real thing | In the story |
|---|---|
| The Mac of Zoe | The studio |
| The manifest | The recipe card |
| The clean folder | The empty kitchen |
| Kate, the reviewer | The viewer at home |

## Where the comparison stops

1. A dish without salt still comes to the table. A program without one file stops at once. The video says so.
2. The README, the keys and the draft have no partner in the kitchen. They are flat.
3. The names of the small files in the big folder are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The first command stops | Flat | 29 s |
| 2 | Her Mac has more | Flat | 29 s |
| 3 | The wrong question | Flat | 23 s |
| 4 | Two or three projects | Flat | 26 s |
| 5 | The manifest | Flat | 26 s |
| 6 | A new, empty folder | Flat | 16 s |
| 7 | The dish always works here | 3D | 20 s |
| 8 | The empty test kitchen | 3D | 20 s |
| 9 | Each part of the show | Both | 19 s |
| 10 | A reading is not enough | Flat | 33 s |
| 11 | Can Kate trust the numbers? | Flat | 26 s |
| 12 | Four parts and no keys | Flat | 34 s |
| 13 | A bad first draft | Flat | 27 s |
| 14 | Then the small repairs | Flat | 25 s |
| 15 | What to remember | Flat | 30 s |

Total: about 6:22.

### 1. The first command stops

**Picture:** Two computers. On the one of Zoe all tests pass, on the one of Kate the first command stops.

1. Zoe wants a job, and Kate reviews her projects.
2. Kate copies the first project, and she runs the first command.
3. It stops.
4. One file is not in the project, so nothing works.
5. Zoe does not understand this.
6. On her own Mac, all the tests pass.
7. Kate has other people to review, so she closes the page.
8. So how can Zoe find such a fault before Kate does?
9. Keep that question in mind.

### 2. Her Mac has more

**Picture:** The big course folder of Zoe with many files. The project takes one file from another place.

1. Why do the tests pass for Zoe and fail for Kate?
2. Zoe's Mac has more than her project lists.
3. She worked on many lessons in one big folder.
4. Python on her Mac can load every file in that folder, from anywhere.
5. So her project uses a file from another place, and Python finds it.
6. She gets no warning.
7. Installed packages do the same.
8. Perhaps she added one months ago, and she forgot to list it.

### 3. The wrong question

**Picture:** Kate has only the project and its packages. The missing file is a gap.

1. Kate has none of that.
2. She has only the files in the project, and the packages that it names.
3. So the tests on Zoe's Mac answer the wrong question.
4. They show that the project works next to all her other files.
5. Kate needs a project that works alone.
6. Your computer can load files that your project does not list.

### 4. Two or three projects

**Picture:** Three project cards that come in one after the other.

1. First, Zoe chooses what to show.
2. Two or three projects are enough.
3. The capstone always comes first.
4. In this course, it is the protected helper for bill payments.
5. Then she adds one or two smaller ones.
6. The search project is a good second one, because a reviewer can read it in ten minutes.
7. The research agent can be the third, after you finish its two lessons.

### 5. The manifest

**Picture:** The list of one project: files, packages, commands and result lines. A script reads it.

1. Then each project gets a list, and this list is called the manifest.
2. It names the files, and the packages with their exact versions.
3. It also names the commands that show a result, and the line that each command must print.
4. The list looks like extra work.
5. But now a script can read it and check the project.
6. What the list names is the project, and nothing else is.

### 6. A new, empty folder

**Picture:** The files on the list go to a clean folder. The rest of the Mac stays outside.

1. Now the script does what Kate does.
2. It makes a new, empty folder, and it copies only the files on the list.
3. Then it runs the project there.
4. Python in this folder cannot see the rest of Zoe's work.

### 7. The dish always works here

**Picture:** The studio of a cooking show: cook, helper, camera, salt on the table. The card does not name the salt.

1. Zoe knows this from a cooking show on television.
2. In the studio, the dish always works.
3. The salt is in the drawer, and a helper has the oven warm.
4. But nobody writes the salt on the recipe card.
5. A viewer at home has only the card, and the dish fails.

### 8. The empty test kitchen

**Picture:** A bare kitchen with only the things on the card. The dish has no salt, so the cook repairs the card.

1. So the show has a second kitchen, and it is empty.
2. The cook brings in only the things on the card.
3. He cooks the dish one time, and it has no salt.
4. Now he sees the fault before any viewer does.
5. He writes the salt on the card, and he cooks again.

### 9. Each part of the show

**Picture:** The same kitchen. Each part gets its name of the project.

1. The studio is Zoe's Mac.
2. The recipe card is the manifest.
3. The empty kitchen is the clean folder.
4. And the viewer is Kate.
5. One thing is different.
6. A dish without salt still comes to the table, but a program without one file stops at once.

### 10. A reading is not enough

**Picture:** The scan says ok. The clean run fails one test, because one file loads by its name.

1. The script also reads the code, and it looks for packages that are not on the list.
2. Pause, and make a guess.
3. Is that enough to find every forgotten file?
4. It is not.
5. In our first run, the helper passed this reading.
6. Then one test failed in the clean folder, and thirteen passed.
7. The code loaded a file by its name, in a way that a simple reading cannot see.
8. Only the real run found it.
9. Run the project where the rest of your files cannot help.

### 11. Can Kate trust the numbers?

**Picture:** The README and the output of the command side by side. A script compares the two lines.

1. The project runs.
2. But Kate also reads the README, the first page of the project.
3. It has numbers in it.
4. Can she trust them?
5. Perhaps Zoe changed the code last week, and the number on the page is old.
6. So the script runs each result command, and it compares.
7. The README must have the same line, word for word.
8. If the numbers differ, the check fails.

### 12. Four parts and no keys

**Picture:** The four parts of the README, and the search for keys in the code.

1. The README also needs four parts.
2. What is the problem?
3. How do I run it?
4. What are the results?
5. And what are the limits?
6. The last check looks for secret keys in the code.
7. It does not find every key.
8. So keep keys out of the code from the start, and let the program read them from its environment.
9. When the project is public, also turn on the secret scan of GitHub.
10. A number in a README is a claim, and the clean run is its evidence.

### 13. A bad first draft

**Picture:** The report of the draft: all five checks fail. The packages and the files are first.

1. The lab has a first draft that is bad on purpose.
2. It fails all five checks.
3. Where do you start?
4. Start with the packages and the files.
5. The draft uses one package that it does not name, and one file that it does not have.
6. The program stops there, so the results and the tests cannot pass.
7. After this repair, you can see if they have faults of their own.

### 14. Then the small repairs

**Picture:** Each FAIL of the report turns into ok, one after the other.

1. Then add the two parts that the README does not have.
2. Take the key out of the code, and remove the file with the secret settings.
3. Each repair is small.
4. And do not wait for the end.
5. Run the check each time before you publish a change.
6. Then Kate always meets a project that works.
7. Repair the dependencies first, and then the rest.

### 15. What to remember

**Picture:** Four cards, one for each idea, and the lab.

1. How can Zoe find such a fault before Kate does?
2. She runs the project in a clean folder, with only the files on its list.
3. Choose two or three projects.
4. Write one list for each, with the files, the packages and the results.
5. Let a script compare the README with the real output.
6. And repair the dependencies first.
7. Now go to the lab on the page.
8. Take one file off the list, and watch the clean run find it.

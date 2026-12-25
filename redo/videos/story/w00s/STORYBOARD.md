# Set up your Mac: storyboard

**Claim:** Set up four parts one time, and let one command check them all.

**The idea:** One missing tool can stop the first lab. So Zoe prepares four parts on her Mac: the tools, a local model, two services in containers and one folder for her code. A cook does the same before a restaurant opens: she goes through the kitchen with one list. Three faults on the list can have one cause, so Zoe repairs the first failure and runs the check again.

| Real thing | In the story |
|---|---|
| The tools | The knives on the wall |
| The Ollama app | The stove |
| The local model | The soup on the stove |
| The containers with the databases | The cold room |
| make doctor | The list of the cook |
| The app is not open: three failures | The gas is off: three faults |

## Where the comparison stops

1. A kitchen needs the list each day. The computer needs it only after a change. Step 16 says it.
2. The folder of the code and the paid key have no partner in the kitchen. Steps 7, 8 and 17 show them flat.
3. The sizes and times are measured on the test Mac of the course.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The first lab needs a computer that is ready | 3D and flat | 29 s |
| 2 | Four parts on one Mac | Flat | 24 s |
| 3 | No key, no bill, six gigabytes | Flat | 25 s |
| 4 | Homebrew installs the other tools | Flat | 24 s |
| 5 | One tool takes care of Python | Flat | 18 s |
| 6 | Two Pythons on one Mac | Flat | 15 s |
| 7 | One folder with a lock file | Flat | 25 s |
| 8 | The settings, the tests and the commit | Flat | 22 s |
| 9 | Ollama runs the models | Flat | 20 s |
| 10 | The model needs the graphics processor | Flat | 17 s |
| 11 | A long text needs more memory | Flat | 27 s |
| 12 | Two services in containers | Flat | 23 s |
| 13 | The signs, and one trap | Flat | 20 s |
| 14 | One command answers the question | Flat | 25 s |
| 15 | The list of the cook | 3D | 28 s |
| 16 | The same places on the Mac | 3D and flat | 26 s |
| 17 | Three failures, one repair | Flat | 28 s |
| 18 | Without a Mac: the dev container | Flat | 29 s |
| 19 | The doctor inside the container | Flat | 12 s |
| 20 | Your next step | 3D and flat | 29 s |

Total: about 7:46.

### 1. The first lab needs a computer that is ready

**Picture:** Zoe at her desk; a list of four empty lines; the question

1. Zoe starts this course on her Mac, and one missing tool can stop her in the first lab.
2. So she prepares the computer first.
3. This takes about two hours, and she can do other work while the large files download.
4. The page has each command.
5. Listen for what each tool does, and for the sign that it works.
6. How does Zoe know, before the first lab, that all of it works?
7. Keep that question in mind.

### 2. Four parts on one Mac

**Picture:** Four cards come one by one, then all in one Mac

1. Zoe sets up four parts.
2. The first part is the tools.
3. The second part is a local model, an AI program that reads and writes text on her own computer.
4. The third part is two services in containers.
5. A container is a sealed package with a program and all that the program needs.
6. The fourth part is one folder for all her code.

### 3. No key, no bill, six gigabytes

**Picture:** Signs for account and key are crossed; a bar of the download; the check of the chip

1. She needs no account, and no key for a paid service.
2. Each lab runs on the local model, at no cost.
3. The downloads are about six gigabytes, and the model is the largest part.
4. These steps are for a Mac.
5. Linux and Windows have a different path, and it comes at the end.
6. So first check your computer: you need an Apple chip, and macOS fourteen or newer.

### 4. Homebrew installs the other tools

**Picture:** A Terminal window and the two folders, right and wrong

1. Homebrew comes first, because it installs the other tools.
2. One command installs a tool or updates it.
3. Homebrew can also tell you the folder where it lives, and that folder is your sign.
4. The page shows the right folder for an Apple chip.
5. The other folder means a mode for Intel computers, and then each tool is slow.
6. In that case, install Homebrew again.

### 5. One tool takes care of Python

**Picture:** uv in the middle, Python and the private folder at its sides, the sign below

1. The next tool has a name of two letters, UV, and it takes care of Python.
2. It gets the version that the project needs, and it keeps the libraries of the project in a private folder.
3. The sign is simple: Python three point thirteen runs one line of code.

### 6. Two Pythons on one Mac

**Picture:** The library goes into one Python, the code runs with the other one

1. A Mac often collects more than one Python.
2. Then a library goes into one of them, and your code runs with another one.
3. So do not install libraries with pip, the basic installer.
4. Let UV own Python.

### 7. One folder with a lock file

**Picture:** The folder tree, the lock file, the check before each run

1. All the code of Zoe goes into one folder, and git keeps the history of that folder.
2. The course gives her a set of starter files.
3. One of them is the lock file.
4. It holds the exact version of each library.
5. Before each run, UV compares the installed libraries with the lock file, and it repairs a difference.
6. So her code runs the same way next month.

### 8. The settings, the tests and the commit

**Picture:** The file .env, the five tests, the line of commits

1. Another file holds plain settings, such as the address of the database.
2. Git ignores this file.
3. How does she know that the folder is right?
4. The libraries install without an error, and the five tests of the starter pass.
5. Commit at the end of each lesson.
6. Then you can go back to a version that worked.

### 9. Ollama runs the models

**Picture:** The code sends a request to Ollama; two models with their sizes

1. Ollama is an app that gets open models and runs them.
2. The code of Zoe sends it a request, and no data leaves her computer.
3. She gets two models.
4. One writes text, and it takes four gigabytes.
5. The other one is small, and it changes text into numbers for search.

### 10. The model needs the graphics processor

**Picture:** Left the app with the graphics processor, right the container without it

1. Ollama runs as a normal app, outside the containers.
2. A model needs the graphics processor for its many multiplications, and on a Mac, a container does not get it.
3. So the sign is this: Ollama says that the loaded model runs one hundred percent on the graphics processor.

### 11. A long text needs more memory

**Picture:** Tokens, the guess, then two bars of memory and the time

1. A model reads text in small pieces, and each piece is a token.
2. In one test, the model got a document of fifty-three thousand tokens.
3. Pause, and make a guess.
4. What did that do to its memory?
5. The memory grew by half, from about four gigabytes to about six.
6. The model read the whole text, and it needed one hundred seconds.
7. So a long input costs memory and time.

### 12. Two services in containers

**Picture:** The engine, one command, then Postgres and Phoenix

1. The databases run in containers, so Zoe installs a container engine.
2. The page uses OrbStack.
3. It is free for personal use, and work use needs a paid licence.
4. Then one command starts two services.
5. Postgres stores data, and an add-on lets it search by meaning.
6. Phoenix records each model call, so that Zoe can read the call later.

### 13. The signs, and one trap

**Picture:** The healthy line and the page; then the address inside a container

1. The signs: the list of containers says that Postgres is healthy, and the page of Phoenix opens in her browser.
2. One trap comes later.
3. Inside a container, the word localhost means that container, and not your Mac.
4. So an app in a container needs a different address for the model, and the page gives it.

### 14. One command answers the question

**Picture:** make doctor and its lines, then the four marks

1. Now the question from the start.
2. How does Zoe know that all of it works?
3. She runs one command, make doctor.
4. It tests each part, and it prints one line for each check.
5. Two marks need no work: OK, and skip, for an optional part.
6. A warning can wait.
7. A failure needs a repair now, and the line under it tells her what to do.

### 15. The list of the cook

**Picture:** The kitchen, the cold room, the list with three faults, one cause

1. A restaurant has the same question each evening, before it opens the doors.
2. The cook goes through the kitchen with one list.
3. The knives hang on the wall, and the cold room is cold.
4. But the stove stays off, the soup is not warm, and the test plate is empty.
5. The list now has three faults, and they have one cause: the gas is off.
6. The cook opens the gas, and then she checks the same list again.

### 16. The same places on the Mac

**Picture:** The kitchen above, the real parts below, one by one

1. The setup of Zoe has the same places.
2. Her tools are the knives on the wall.
3. The stove is the Ollama app, and the soup on it is the local model.
4. The cold room is the containers, because the data stays there until somebody needs it.
5. And make doctor is the list of the cook.
6. A kitchen needs this list each day, but Zoe needs it only after a change.

### 17. Three failures, one repair

**Picture:** The report of the doctor with three failures; the app opens; the three rules for a key

1. Zoe sees three failures, because the Ollama app is not open.
2. The server check fails, and so do the model check and the test chat.
3. She opens the app, and this one repair removes all three.
4. Perhaps you want a paid service later.
5. Its key lets code spend your money.
6. So set a spend limit first, and never put the key in a file.
7. Fix the first failure, and then run the check again.

### 18. Without a Mac: the dev container

**Picture:** Three containers side by side, and the times

1. Without a Mac, you use the dev container.
2. This container holds your tools, and the editor opens your code inside it.
3. The model and Postgres start in containers next to it.
4. The first start downloads about twelve gigabytes.
5. Here the model runs on the normal processor, so it is slower.
6. On the test Mac, the first load of the model took one to four minutes.
7. The course did not measure this path on a Linux computer, or on Windows.

### 19. The doctor inside the container

**Picture:** The lines with skip and warn, and no failure

1. Then run the doctor inside the container.
2. Some lines say skip, and two say warning.
3. That is correct.
4. You are ready when no line shows a failure.

### 20. Your next step

**Picture:** Zoe at her desk with the full list; the next action

1. Zoe knows that her computer is ready, because one command checks each part.
2. Let UV own Python.
3. Keep all the course code in one folder, with git.
4. Run the model as a normal app, and run the databases in containers.
5. If you use a paid key, keep it out of every file.
6. Now go to the page, and install the parts in order.
7. Then run the doctor, and repair the first failure until none is left.

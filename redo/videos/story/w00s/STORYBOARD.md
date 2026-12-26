# Set up your Mac: storyboard

**Claim:** Set up four parts one time, then let one command check them, and repair the first failure first.

**The idea:** Zoe wants to run a small Python program that asks a local model a question. It stops two times, because her Mac is not ready. She needs four parts: the tools, a folder for her code, a local model, and a database in a container. One command, make doctor, checks all of them. It stops early at a fault, so she repairs the first failure and runs the check again.

| Real thing | In the story |
|---|---|
| The tools, the model, the database | The knives, the stove, the cold room |
| The command make doctor | The list of the cook |
| The Ollama app is closed, so nobody can test the model | The gas is off, so nobody can test the soup |
| Repair the first failure, then run the check again | Open the gas, then check the list again |

## Where the comparison stops

1. A kitchen needs the list each evening. The computer needs it only after a change. Step 5 says it.
2. The lines of the report come from the real doctor.py of the course. The last report is shown in part.
3. The model that is not pulled in step 12 is an example of a second fault behind the first one.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One error after the other |  | 39 s |
| 2 | Two errors before the first lab |  | 25 s |
| 3 | The list of the cook |  | 24 s |
| 4 | One fault can hide the next one |  | 31 s |
| 5 | Four parts and one check |  | 41 s |
| 6 | Homebrew installs the tools |  | 40 s |
| 7 | Let uv own Python |  | 33 s |
| 8 | One folder for all the code |  | 33 s |
| 9 | Ollama runs the model |  | 34 s |
| 10 | The database lives in a container |  | 31 s |
| 11 | The full job: run the doctor |  | 32 s |
| 12 | The full job: repair the first failure |  | 36 s |
| 13 | The full job: the program runs |  | 26 s |
| 14 | Which way is right for you? |  | 35 s |
| 15 | Dos and don’ts |  | 40 s |
| 16 | The whole picture, and your turn |  | 34 s |

Total: about 8:53.

### 1. One error after the other

**Picture:** Zoe at her desk at home, in the evening. In her terminal, hello_model.py stops with one error after the other: no uv, no openai package, no connection to the model. Behind the scene, the four parts that her Mac needs: she sees only the next missing one, until midnight. At the title, all four stand there.

1. You want to run your first AI program on your own computer.
2. It stops at once, because one tool is missing.
3. You install the tool and start again, but now the program stops at the next missing part.
4. Each repair shows you only the next error, and you never know how many still wait.
5. The whole evening is gone, and you did not write one line of code.
6. So set up your Mac first: the tools, the code folder, the model and the database.
7. In this video, you set up all four, check them with one command, and find each fault fast.

### 2. Two errors before the first lab

**Picture:** Zoe at her desk; a black Terminal with the command and two errors; the question

1. Zoe is a developer, and she has a small Python file that asks a model one question.
2. She types the command in the Terminal: command not found.
3. She installs the tool and tries again.
4. Now she gets a connection error, and it does not say which part is missing.
5. So Zoe wants one check for the whole computer, before the first lab.

### 3. The list of the cook

**Picture:** A restaurant kitchen in 3D with the cook; the list on a card with its lines

1. A cook in a restaurant has the same problem every evening.
2. The guests come at six, and then each thing in the kitchen must work.
3. So at five, the cook goes through the kitchen with a list.
4. Are the knives on the wall? Yes.
5. Is the cold room cold? Yes.
6. Is the stove on? No, it stays cold.

### 4. One fault can hide the next one

**Picture:** The same kitchen; the lines for stove, soup; the gas opens; the soup has no salt

1. The next line on the list is the soup: is it warm, and does it taste right?
2. But nobody can test the soup, because the stove does not work.
3. So the cook repairs the first fault: the gas was closed, and he opens it.
4. Then he goes through the list again.
5. Now the stove is on, he can taste the soup, and he finds a second fault: no salt.
6. So the first fault can hide the next one.

### 5. Four parts and one check

**Picture:** The Mac of Zoe with four cards: tools, repo, model, database; below them make doctor

1. The Mac of Zoe needs a list like this, and it has four parts.
2. Part one is the tools, such as Git, Python and an editor.
3. Part two is one folder for all her code.
4. Part three is a local model: an AI program that runs on her own computer.
5. Part four is a database in a container, a sealed package with a program and all that it needs.
6. And the list of the cook is one command: make doctor.
7. A kitchen needs its list every evening, but Zoe needs hers only after a change.
8. She needs no account and no key, and each lab costs nothing.

### 6. Homebrew installs the tools

**Picture:** A black Terminal with brew install; round arrows to git, uv, VS Code; the folder check

1. Homebrew is a program that installs other tools, so it comes first.
2. Its own install command is on the page.
3. Zoe types brew install and the names, and one command gets all of them.
4. She gets Git for the history of her code, and VS Code, the editor.
5. She also gets UV, the tool that was missing in the first error.
6. Then she checks one thing: in which folder does Homebrew live?
7. On a Mac with an Apple chip, the answer must be opt homebrew.
8. If it is a different folder, the tools run in a slow mode for old Intel computers.

### 7. Let uv own Python

**Picture:** Left: pip puts a library into one Python, the code runs with another; right: uv run

1. A Mac often has more than one Python.
2. The basic installer, pip, puts a library into one Python.
3. Then the code runs with another one.
4. Python says: no module with this name, but Zoe installed it a minute ago.
5. UV prevents this error.
6. It gets the Python version that the project asks for.
7. And it keeps the libraries of the project in a private folder.
8. So Zoe types UV run before each Python file, and the right Python runs it.

### 8. One folder for all the code

**Picture:** VS Code with the file tree; the lock file; .env and git

1. Zoe gets the starter folder of the course from GitHub, and she opens it in VS Code.
2. Git keeps the history of this folder, so she can go back to a version that worked.
3. The lock file holds the exact version of each library.
4. UV reads it before each run, so the code runs the same way next month.
5. One more file, dot env, holds settings: values that the code needs, such as the database address.
6. Git ignores this file, so the settings stay on her Mac.

### 9. Ollama runs the model

**Picture:** Code on the left sends a request to the Ollama app; model file 4 GB; GPU

1. The model needs a program that runs it, and this program is Ollama.
2. Zoe installs it with Homebrew, and it is a normal app with an icon in the menu bar.
3. One command, ollama pull, downloads the model, a file of four gigabytes.
4. Zoe forgets this command.
5. Her Python program sends the question to an address on her own Mac, and Ollama answers there.
6. No text leaves her computer.
7. But if the app is closed, nobody answers, and that is the connection error from the start.

### 10. The database lives in a container

**Picture:** OrbStack window, one command make up, Postgres and Phoenix; Ollama outside with the GPU

1. Later labs need a database, Postgres, and a tool that records each model call, Phoenix.
2. Zoe does not install them one by one.
3. She installs OrbStack, an app that runs containers.
4. In her folder, she types make up.
5. This one command starts the two services from one file.
6. Why does the model not run in a container too?
7. On a Mac, a container cannot use the graphics processor, and without it the model is slow.

### 11. The full job: run the doctor

**Picture:** VS Code: file tree and a black terminal at the bottom; make doctor; the lines; marks

1. Now Zoe thinks that she has all four parts, but does each part work?
2. She opens the terminal inside VS Code, and she types make doctor.
3. The command tests each part, and it prints one line for each check.
4. OK means that the part works.
5. Skip and warn can wait, because no lab needs these parts today.
6. But one line says fail: nothing answers at the address of Ollama.
7. The line under it gives the repair: open the Ollama app.

### 12. The full job: repair the first failure

**Picture:** The app opens; second run: server ok, model not pulled; third: pulled, test chat ok

1. Zoe opens the Ollama app, and she runs make doctor again.
2. Now the server answers, and the line says OK.
3. But a new line says fail: the model is not there, because she forgot to download it.
4. This fault was there before, but the first one hid it, because the server was off.
5. The repair is under the line again: ollama pull, and the name of the model.
6. She runs the doctor a third time, and it sends the model a small test question.
7. The model answers with one word: ready.

### 13. The full job: the program runs

**Picture:** Terminal: all required checks pass; hello_model.py prints an answer; commit

1. The last line of the report says: all required checks pass.
2. So Zoe runs the small Python file from the start again.
3. UV finds the right Python, the file sends its question, and Ollama gives it to the model.
4. After a moment, the answer is in her terminal.
5. She saves this version of the folder in Git, and her Mac is ready for the first lab.

### 14. Which way is right for you?

**Picture:** Three rows: Mac with Apple chip; Linux or Windows; paid model

1. Do you have a Mac with an Apple chip? Then set it up like Zoe.
2. Do you have Linux or Windows? Then use the dev container of the course.
3. It holds all the tools, and VS Code opens your folder inside it.
4. The model is slower there, because it runs on the normal processor.
5. Do you want a paid model later, such as Claude or GPT?
6. Then you need a key, and the key lets a program spend your money.
7. For this course, the local model is enough.

### 15. Dos and don’ts

**Picture:** Two cards, four rows each

1. A few rules save you hours.
2. Repair the first failure first, because it can hide the next one.
3. Run the doctor after each large change, such as a new version of macOS.
4. Save your work in Git after each lesson, because then you can go back.
5. Set a spend limit before you use a paid key.
6. Do not install libraries with pip, because they can go into the wrong Python.
7. Do not run the model in a container on a Mac, because it is slow there.
8. Do not write a key into a file, because Git can carry it to other people.

### 16. The whole picture, and your turn

**Picture:** Tools, folder, Ollama, containers around make doctor; the loop: run, repair, run again

1. Look at the whole picture one more time.
2. Homebrew gets the tools, and UV takes care of Python.
3. One folder holds the code, Ollama runs the model, and containers run the database.
4. Make doctor checks all of it, and it names the repair for each failure.
5. All downloads together are about six gigabytes, so start them, and do other work.
6. Now go to the page, install the parts in order, and run make doctor.
7. If a line says fail, repair the first one, and run it again.

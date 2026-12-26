# Projects and tooling: storyboard

**Claim:** Let one tool write each library into two files, and any machine can build the same environment again.

**The idea:** A script runs on the Mac of Victor and stops on the Mac of Nina, because he installed a library by hand. The comparison comes one time, near the start: a cake that stays flat, a shopping list and a receipt. After it, the story is only their work: uv add, git, uv sync, uv run, the order of an import, a file that runs when it is imported, settings and tests.

| Real thing | In the story |
|---|---|
| The project file | The shopping list |
| The lock file | The receipt with the exact brands |
| The virtual environment | The cupboard in each home |

## Where the comparison stops

1. The virtual environment also holds its own Python. No cupboard has its own oven. Step 4 says it.
2. The versions are from our run in December 2026. A new run can give newer ones.
3. Import, main guard, settings and tests have no partner in the kitchen, so the film shows only the real code.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | It runs on my Mac |  | 36 s |
| 2 | Read the last line |  | 31 s |
| 3 | The flat cake |  | 23 s |
| 4 | The kitchen in your project |  | 27 s |
| 5 | One command changes three places |  | 31 s |
| 6 | What goes into git? |  | 29 s |
| 7 | Always start with uv run |  | 26 s |
| 8 | How an import finds a file |  | 33 s |
| 9 | An import runs the file |  | 33 s |
| 10 | The main guard |  | 29 s |
| 11 | Settings stay outside the code |  | 35 s |
| 12 | The same tests on two Macs |  | 33 s |
| 13 | What do you start with? |  | 26 s |
| 14 | Dos and don’ts |  | 32 s |
| 15 | The whole picture, and your turn |  | 33 s |

Total: about 7:38.

### 1. It runs on my Mac

**Picture:** Two glass boxes, one for each Mac. Both have the script. The left one also has a solid block with the name httpx. In the right box, this place is empty and red.

1. Nina gets a small Python script from her teammate, and she starts it.
2. It stops at the first line, because a library is missing.
3. On the Mac of her teammate Victor, the same script runs.
4. The code is the same, so the cause is not in the code.
5. Victor installed one library by hand, and no file says so.
6. A uv project repairs this. One tool, uv, writes down each library that the script needs.
7. In this video, you see how to start a project, share it, and test it on two Macs.

### 2. Read the last line

**Picture:** The terminal of Nina with the real error, and the command that Victor typed some weeks ago.

1. Look at the terminal of Nina, and read the last line first.
2. It says: no module named httpx. This is a library that sends web requests.
3. The script calls a payments service, so it needs this library.
4. Some weeks ago, Victor typed one command, pip install, and then he forgot it.
5. In Java and Kotlin this is rare, because Gradle reads all libraries from a build file.
6. Python needs such a file too, and a tool that uses it.

### 3. The flat cake

**Picture:** Two kitchens. The cake of Victor is high, the cake of his sister is flat. Then a shopping list and a receipt go to her.

1. Victor tells his sister on the phone how he bakes a cake.
2. She bakes it at home, and it stays flat, because he forgot one thing: the baking powder.
3. So he sends her two papers: a shopping list, and the receipt with the exact brands.
4. She buys the same things for her own cupboard, and the next cake is right.

### 4. The kitchen in your project

**Picture:** Three rows: the kitchen at the left, the project at the right.

1. A Python project has the same three things.
2. The shopping list is the project file. It names each library that you need.
3. The receipt is the lock file. It has the exact version of each library.
4. The cupboard is the virtual environment: a folder with the libraries for this project alone.
5. One thing is different: this folder also has its own Python. A real cupboard has no oven in it.

### 5. One command changes three places

**Picture:** The command uv add httpx, and three places that change: pyproject.toml, uv.lock and the folder .venv.

1. The tool uv makes all three. First, uv init starts a project, and it notes the Python version.
2. Then Victor types: uv add httpx. Three places change.
3. First, the project file gets one line, with the library and the lowest version that is allowed.
4. Second, the lock file gets the exact version.
5. This library needs other libraries too. In our run, the lock file got six more.
6. Third, uv puts all of them into the folder of this project.

### 6. What goes into git?

**Picture:** Two file blocks go into git. The folder block stays outside. On the other Mac, uv sync builds the folder again.

1. Make a guess: which of the three go into git?
2. The two files go in. The folder does not, because uv can build it again at any time.
3. Nina pulls the change, and she types: uv sync.
4. The tool reads the lock file, and it installs exactly the same versions on her Mac.
5. She starts the script, and now it runs.
6. The build server does the same, so all machines have the same libraries.

### 7. Always start with uv run

**Picture:** Two commands in one terminal. With uv run the script works, with the Python of the Mac it fails.

1. One more habit is important: start each command with uv run.
2. Then your code gets the Python of the project, with its libraries.
3. A Mac also has a Python of its own. Its command is python three, without uv run.
4. But this one does not know your project, so the same script fails again.
5. So if an import fails, look at the start of your command first.

### 8. How an import finds a file

**Picture:** A row of folder blocks in order. The import goes to the script folder first, and then to the libraries. A file with the name json.py hides the real one.

1. How does an import find these libraries? Python looks through a list of folders.
2. The folder of your script comes first, and the libraries of the project come later.
3. This order has a trap. Suppose that you save some notes in a file with the name json.
4. Your next import of json finds your notes, and not the real library.
5. The error is hard to read: the module json has no function with the name loads.
6. So never give your file the name of a library.

### 9. An import runs the file

**Picture:** The file fees.py with a function and a print line. Another file imports it, and the print line runs too.

1. Now a large difference from Kotlin. There, an import only gives you a name.
2. In Python, the first import runs the file, from top to bottom.
3. Look at a small example. This file has a function for a late fee.
4. At its end, Victor prints a quick check, to see if the function works.
5. Another file imports the function, and the quick check runs too. Nobody asked for it.
6. Here it is only a print. But think of a payment in the place of this line.

### 10. The main guard

**Picture:** The same file with one more line. Started directly, the check runs. Imported, it stays quiet.

1. One line repairs this. Look at the new line in the file: it is an if.
2. Python gives each file a name, and the file that you start gets the name main.
3. Victor starts the file himself: the line is true, and the check runs.
4. Another file imports it: the line is false, and the check stays quiet.
5. This line is called the main guard. It does the job of the main function in Kotlin.

### 11. Settings stay outside the code

**Picture:** Two solid gates for two settings. A missing timeout gets a default, a missing region stops the program.

1. On two Macs, the address of the service can be different. So it does not go into the code.
2. It goes into an environment variable: a named text that the shell gives to your program.
3. Some settings are optional. With no timeout, the code takes the default, five seconds.
4. Some settings are required. With no region, the program stops at once and names it.
5. This is better than a guess, because a wrong guess fails later, far from the cause.
6. And a secret key never goes into a file of the project.

### 12. The same tests on two Macs

**Picture:** The test file, a red report with both values, and the green report on two Macs.

1. How does Victor know that the code is right on the other Mac too? Both run the same tests.
2. The tool for this is pytest. A test is a plain function, and its name starts with test.
3. The word assert says what must be true, for example: the late fee is never more than twenty-five.
4. When it is not true, the report shows both sides: the real value and the expected one.
5. Now both have the same code, the same versions and the same six green tests.

### 13. What do you start with?

**Picture:** Three questions, top to bottom, each with an example and a choice.

1. What do you start with at work? Ask three questions.
2. Does another person or a server run this code? Then make a project with uv init.
3. Is it one small file, only for you? Then a comment at the top can name the libraries.
4. Do you need a tool only one time, such as a formatter? Then use uvx for it.
5. It leaves nothing in your project.

### 14. Dos and don’ts

**Picture:** Two columns with four rows each.

1. Now some dos and don'ts.
2. Do add each library with uv add.
3. Do put both files into git in one commit.
4. Do set the Python version when you start a project.
5. Do put code that starts things under the main guard.
6. Do not install a library by hand.
7. Do not put the folder with the libraries into git.
8. Do not name your file like a library.
9. And do not give a required setting a default.

### 15. The whole picture, and your turn

**Picture:** The path from one Mac to the other as solid blocks, and then three tasks.

1. Look at the whole path one more time.
2. Victor adds a library, and uv writes it into two files.
3. The files go into git, and Nina builds the same folder with one command.
4. Both start the script with uv run, and both run the same tests.
5. Now it is your turn. Start a new project, and add one library.
6. Read the two files. Then delete the folder with the libraries, and type uv sync.
7. In a moment, all of them are back.

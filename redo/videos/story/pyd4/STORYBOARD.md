# Projects and tooling: storyboard

**Claim:** Let one tool record each library in two files, and any machine can build the same environment again.

**The idea:** A script runs on the Mac of Victor and stops on the Mac of a teammate, because he installed a library by hand. In his kitchen the same thing happened: his sister baked his cake without the baking powder that he forgot to name. A shopping list and a receipt repair that. A project file and a lock file repair the script.

| Real thing | In the story |
|---|---|
| The library installed by hand | The baking powder that is on no list |
| The project file | The shopping list |
| The lock file | The receipt with the exact brand and size |
| The virtual environment | The cupboard, filled again in each home |

## Where the comparison stops

1. The virtual environment also holds its own Python. No cupboard holds its own oven.
2. The search for an import, the main guard, the settings and the tests have no partner in the kitchen. They are flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The same script, two Macs | Flat | 24 s |
| 2 | One command, and no record | Flat | 30 s |
| 3 | The flat cake | 3D | 20 s |
| 4 | One tool, uv | Flat | 20 s |
| 5 | Three places change | Flat | 29 s |
| 6 | What goes into git? | Flat | 25 s |
| 7 | A list and a receipt | 3D and flat | 28 s |
| 8 | The list of folders | Flat | 27 s |
| 9 | The path is the name | Flat | 19 s |
| 10 | An import runs the file | Flat | 24 s |
| 11 | The main guard | Flat | 24 s |
| 12 | Settings from outside | Flat | 32 s |
| 13 | Safe to read aloud | Flat | 16 s |
| 14 | Same tests, same versions | Flat | 25 s |
| 15 | One test fails on purpose | Flat | 18 s |
| 16 | What the other Mac lacked | Flat | 21 s |
| 17 | Start from nothing | Flat | 9 s |

Total: about 6:32.

### 1. The same script, two Macs

**Picture:** Two terminals: the script runs on the Mac of Victor, and it stops at the first import on the other Mac.

1. Victor writes a small Python script that calls a payments service.
2. On his Mac, it runs.
3. He sends it to a teammate.
4. The teammate starts the same script, and it stops at the first import.
5. An import is the line that loads a library.
6. Python says that this library does not exist.
7. The code is the same on both machines.

### 2. One command, and no record

**Picture:** The install by hand with no file, and the way of Gradle on the JVM.

1. So what does the other Mac lack, and how does a project carry it along?
2. Keep that question in mind.
3. Victor installed the library by hand, with one command.
4. No file recorded that step, so the teammate cannot know.
5. On the JVM, this is rare.
6. Gradle reads a build file, it gets the libraries, and it picks the right Java version.
7. In older Python projects, several tools share this work.
8. One forgotten step gives a different set.

### 3. The flat cake

**Picture:** The kitchen of Victor and the kitchen of his sister. One cake is high, and one cake is flat.

1. Victor knows this from his kitchen.
2. He bakes a cake, and he tells his sister on the phone how he made it.
3. She bakes the same cake at home, and it stays flat.
4. Victor forgot the baking powder, which he bought last week.
5. He used it, but he wrote it on no list.

### 4. One tool, uv

**Picture:** The jobs of uv in a list, and the rule for a library that no file records.

1. This course uses one tool for all of it, with the name U v.
2. It creates the project, it adds libraries, and it runs your code.
3. It also prepares the environment.
4. So you never install a library by hand.
5. If no file records a library, your project does not have it.

### 5. Three places change

**Picture:** The project file, the lock file and the virtual environment, one after the other.

1. Victor repairs his project.
2. He adds the library with U v, and three places change.
3. First, the project file gets one line.
4. It says which library the project needs, and the lowest version that is good.
5. Second, the lock file gets the exact version.
6. It also gets the versions of all the libraries behind it.
7. Third, the library itself goes into a folder.
8. This folder is the virtual environment, and it belongs to this project alone.

### 6. What goes into git?

**Picture:** The three places at the left, git in the middle, and the Mac of the teammate at the right.

1. Pause, and make a guess.
2. Which of these three go into git?
3. The two files go in, and the folder never does.
4. The teammate gets the files and runs one sync command.
5. U v builds the folder again, with exactly the same versions.
6. Now the script starts on both machines.
7. Share the project file and the lock file, and let the tool build the rest.

### 7. A list and a receipt

**Picture:** The two papers go from Victor to his sister, and the full cupboard stays at home.

1. Now Victor sends his sister two papers.
2. The first is the shopping list, with each thing that the cake needs.
3. The second is the receipt from the shop, with the exact brand and size.
4. He does not send his full cupboard by post.
5. She buys the same things, and she fills her own cupboard.
6. The list is the project file, and the receipt is the lock file.
7. The cupboard is the virtual environment.

### 8. The list of folders

**Picture:** Python looks into the folders in order. A file with the name of a library hides the real one.

1. But how does an import find the library?
2. Python has a list of folders, and it looks through them in order.
3. It works like a Java class path.
4. The folder of the script comes first.
5. The libraries of the project come after it.
6. This order has a trap.
7. Suppose that your own file has the name of a library.
8. Your file comes first, so it hides the real one.

### 9. The path is the name

**Picture:** The folders and files of the project, and the import line that comes from the path.

1. In Python, each file is a module, and a folder of modules is a package.
2. Kotlin has a package line at the top of a file.
3. Python does not have it, because the path of the folder is the name.
4. Never give your file the name of a library that you use.

### 10. An import runs the file

**Picture:** The file with the fee function, and the output of an import that nobody asked for.

1. Now comes a large difference from Kotlin.
2. In Kotlin, an import only tells the compiler about names.
3. In Python, an import runs the file, from top to bottom, the first time.
4. Victor has a file with the fee function, and at its end he prints a quick check.
5. Then another file imports the function.
6. The quick check runs too, and nobody asked for it.

### 11. The main guard

**Picture:** The guard in the code, and the two ways to start the file with their results.

1. Python has a guard for this.
2. It is a condition on the name of the module.
3. When Victor starts the file himself, the condition is true, and the check runs.
4. When another file imports it, the condition is false, and the check stays quiet.
5. The guard takes the place of the main function in Kotlin.
6. Put code that starts things under the main guard.

### 12. Settings from outside

**Picture:** Two machines with their own values, and the two ways to read a setting.

1. The address of the service and the timeout differ between the two machines.
2. So these values do not belong in the code.
3. They live in environment variables, as in many Quarkus services.
4. Victor has two ways to read them.
5. An optional setting has a default, so the program can start without it.
6. A required setting has no default.
7. Without it, the program stops at once, and it names the variable.
8. A program that starts with a guessed value fails later, far from the cause.

### 13. Safe to read aloud

**Picture:** The small settings file, the key in one terminal session, and the program that stops.

1. A small file can hold settings that are safe to read aloud.
2. A secret key does not go into that file.
3. In this course, a key stays in one terminal session.
4. Without a required setting, the program must stop at once.

### 14. Same tests, same versions

**Picture:** One test function in the middle, and its report on both machines.

1. How does Victor know that the code also works on the other Mac?
2. Both of them run the same tests, with the same versions from the lock file.
3. A Python test is a plain function, and its name starts with the word test.
4. You write the word assert, and then what must be true.
5. When it fails, the test tool shows both sides, the real value and the expected one.

### 15. One test fails on purpose

**Picture:** Six tests, one changed value, and the report with both sides.

1. On the page, six small tests check the fee.
2. Change one expected value on purpose, and read the report.
3. Keep your tests fast, and give them a fake in place of the real service.
4. The same tests with the same versions give the same answer on each machine.

### 16. What the other Mac lacked

**Picture:** The two Macs again, and the four rules.

1. What did the other Mac lack?
2. One library, and a file that says so.
3. Let U v add each library.
4. Put the project file and the lock file into git, and never the environment folder.
5. Protect code that starts things with the main guard.
6. And let a missing setting stop the program early.

### 17. Start from nothing

**Picture:** The commands of the practice in a terminal, and the two files.

1. Now go to the page, and start a new project from nothing.
2. Add one library, and read the two files.

# Types and validation: storyboard

**Claim:** Let a type checker read your own code, and let a model with rules check all data from outside at the door.

**The idea:** A bill shows a total of 1001.5 for a payment of 100 dollars. Victor, the developer, learns that Python does not read type hints. The comparison comes one time: a warehouse with labels and a receiving desk. After it, only the work of Victor: the type checker in the terminal, in the editor and in the pull request, a value that can be missing, a Pydantic model, one error with four faults, and the way back to the partner or to an AI model.

| Real thing | In the story |
|---|---|
| A type hint | The label on a box |
| A value from outside | The content of the box |
| The Pydantic model | The receiving desk |
| The rules of the fields | The order |
| The error with all faults | The list that goes back with a bad box |

## Where the comparison stops

1. A receiving desk does not change what is in a box. The model also converts a safe text into a number or a date: step 9 shows it.
2. The bill of the customer is an example. The wrong total, the error with four faults and the tests are real runs of the lab.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One thousand dollars too much |  | 33 s |
| 2 | The function looks safe |  | 30 s |
| 3 | A hint is only a note |  | 27 s |
| 4 | A label on a box |  | 25 s |
| 5 | A tool that reads the hints |  | 28 s |
| 6 | Where the checker runs |  | 23 s |
| 7 | A value that can be missing |  | 28 s |
| 8 | The checker cannot see tomorrow |  | 29 s |
| 9 | The model does two jobs |  | 30 s |
| 10 | Four faults, one error |  | 25 s |
| 11 | The list goes back |  | 28 s |
| 12 | The repair in the pull request |  | 27 s |
| 13 | Which record do you use? |  | 24 s |
| 14 | Dos and don’ts |  | 30 s |
| 15 | The whole path, and your turn |  | 28 s |

Total: about 6:56.

### 1. One thousand dollars too much

**Picture:** A customer sees a wrong total. Two blocks, one hundred and one point five, slide together and become one red block: one thousand and one point five. Then a glass gate opens the first block, and a green number comes out.

1. A customer pays one hundred dollars, and the fee is one dollar and fifty cents.
2. But the bill says: one thousand and one dollars and fifty cents.
3. The code has a type for each value, and still no error came.
4. The hundred and the fee were not numbers. They were texts, and Python put them side by side.
5. Validation stops this. It opens each value from outside, and checks it before your code uses it.
6. In this video, you see what types in Python do, and how to check data at the door.

### 2. The function looks safe

**Picture:** The issue on GitHub, and the function in the editor, with its types.

1. Victor is the developer of this bill service, and the wrong total is now an issue on GitHub.
2. He opens the function. It takes an amount and a fee, and it gives back the sum.
3. Each one has the type float, a number with decimals. In Kotlin, a text cannot go in here.
4. But a partner sends the payments as JSON, a text format. In it, the amount stands in quotes.
5. So a text went into a function that wants a number. Why did Python let it in?

### 3. A hint is only a note

**Picture:** The type stands over the function as a paper note. Two texts pass under it, and stick together.

1. The types in Python have the name type hints. A hint is a note for people and for tools.
2. Python itself does not read them when the code runs.
3. So the call goes through. The plus sign meets two texts, and for texts, plus means: join them.
4. One hundred and one point five, side by side, look like one thousand and one point five.
5. This is the bad part: the result looks like a number.

### 4. A label on a box

**Picture:** A warehouse with a receiving desk. A box says plates, but stones are in it.

1. Think of a warehouse. A box comes in, and its label says: plates.
2. The label helps each worker. But this label is wrong, and stones are in the box.
3. If nobody opens the box, the stones go to the shelf.
4. So a good warehouse has a receiving desk. A worker opens each box, and compares it with the order.
5. A bad box goes back, with a list of all its faults.

### 5. A tool that reads the hints

**Picture:** The real output of the type checker in the terminal: two errors in one line.

1. In Python, a type hint is the label. Now you need the worker who reads it.
2. For your own code, this worker is a type checker, for example mypy.
3. It reads your files, and it does not run them. It compares each call with the hints.
4. Victor puts the bad call into a small file. The checker finds two errors: each value is a text.
5. He writes two numbers in place of the texts, and the checker finds no more issues.

### 6. Where the checker runs

**Picture:** The editor with a red line under the call, and the checks of a pull request.

1. You do not want to remember this command. So let it run by itself, in two places.
2. The first place is your editor. It puts a red line under the wrong call while you type.
3. The second place is the pull request. There, a wrong call stops the merge.
4. In Kotlin, the compiler does this for you. In Python, you must switch it on.

### 7. A value that can be missing

**Picture:** The function that writes a name in capital letters. One name is missing, and the program stops. A check at the top repairs it.

1. The checker finds one more fault. Another function writes a company name in capital letters.
2. But a name can be missing. Kotlin has a question mark for this. In Python, you write: or None.
3. None means: no value. It has no capital letters, so the program stops with an error.
4. Victor adds a check at the top. If the name is None, the function gives back the word unknown.
5. After this line, the checker knows that the name is a text.

### 8. The checker cannot see tomorrow

**Picture:** Three gates, and the same bad payment in front of each one. Two gates let it in. The third one stops it.

1. But the checker reads only code. It cannot see the data that the partner sends tomorrow.
2. It needs a check while the program runs. Victor tests three kinds of records with one bad payment.
3. Its amount is the word oops. A typed dict, a dict with hints, takes it.
4. A dataclass, the data class of Python, takes it too. Nobody reads the hints at this moment.
5. The third one is a model of the library Pydantic. It checks each field, and refuses the payment.

### 9. The model does two jobs

**Picture:** The model in the editor. At the side, a text goes in and an exact number comes out, and then each rule gets a tick.

1. So the Pydantic model is the receiving desk of your program. It is a class with fields and rules.
2. First, it converts what is safe. The amount comes in as a text, and goes on as an exact number.
3. Second, it checks the rules. The amount must be above zero, with two decimals at most.
4. The status must be one of three words. And the name of the company must not be empty.
5. You write these rules one time, and each payment gets the same check.

### 10. Four faults, one error

**Picture:** A bad payment in JSON, and the real output of the program: one error with four lines.

1. Now a payment arrives that breaks four rules at the same time.
2. Many programs stop at the first fault. You repair it, and then you see the next one.
3. The model gives one error with all four faults.
4. For each one, you get the name of the field, a short code, and a sentence for people.
5. And if the JSON itself is broken, you get the same kind of error.

### 11. The list goes back

**Picture:** Two loops with the same list: one to the partner, one to an AI model.

1. What do you do with this list? You send it back.
2. The partner sees all faults, and repairs them in one step.
3. With an AI model, you do the same. Its reply is also data from outside, and it can be wrong.
4. Your code checks the reply. If the check fails, the model gets the list, and writes a new reply.
5. This is the main reason to learn this library now. You need it in each AI app of this course.

### 12. The repair in the pull request

**Picture:** The new code with the model at the door, the test, and the pull request.

1. Victor puts the model at the door, in the one place where the JSON comes in.
2. Behind it, each function gets a checked payment, and no longer a text.
3. His first test sends one hundred as a text. Now the total is right: one hundred one point five.
4. The second test sends the word oops, and the payment stops at the door.
5. Both tests pass. A teammate reads the pull request, says yes, and the issue is closed.

### 13. Which record do you use?

**Picture:** A list that fills row by row: the source of the data at the left, the record at the right.

1. Where does your data come from? This question decides.
2. From outside, such as JSON, a file or an AI model? Use a Pydantic model.
3. Your own code makes the values? A dataclass is enough, and it is simple.
4. You only read some fields of a dict, and you want help from the editor? Use a typed dict.
5. And a script with ten lines needs none of them.

### 14. Dos and don’ts

**Picture:** Two columns that fill row by row, four rules in each, each with its reason.

1. Do write a hint for each function.
2. Do run the checker for each pull request.
3. Do check outside data one time, at the door.
4. Do keep money in an exact decimal, and not in a float.
5. Do not trust a hint at run time.
6. Do not check the same data again in each function.
7. Do not hide an error of the checker with a comment.
8. And do not go on with a default value when the check fails.

### 15. The whole path, and your turn

**Picture:** The path as blocks: your code and the checker, the data and the model. Then a sheet with three tasks.

1. Look at the whole path one more time.
2. The checker reads your code before the run.
3. The model checks the data while the code runs, and it converts what is safe.
4. Behind this door, your code gets only checked values.
5. Now find the place in your project where JSON comes in.
6. Write a model for it, with one rule for each field.
7. Then send the word oops as an amount, and read the error.

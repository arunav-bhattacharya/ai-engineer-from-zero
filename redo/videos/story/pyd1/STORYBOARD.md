# Reading Python as a Kotlin developer: storyboard

**Claim:** Python is mostly what a Kotlin developer knows, but the indent is code, the type belongs to the value, and a real zero counts as false.

**The idea:** A customer pays 25 dollars for a fee of zero, and all tests are green. Python is like a rental car in another country: most of it is the same, a few controls are in other places, and no lamp warns you. Victor reviews one Python file, finds the lines that look right in Kotlin, and repairs them.

| Real thing | In the story |
|---|---|
| What you know from Kotlin | The pedals, the wheel and the signs |
| Block, or, range | The few controls in other places |
| No compiler before the run | No lamp before the trip |
| Tests | The lamp that you add yourself |

## Where the comparison stops

1. A car has only one place for each control. In Python, you can often write a line in two ways, and only one of them is safe for a zero.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A fee of zero becomes twenty-five |  | 37 s |
| 2 | A review for Victor |  | 25 s |
| 3 | A car in another country |  | 19 s |
| 4 | No warning before the trip |  | 15 s |
| 5 | Each part has its place |  | 26 s |
| 6 | The full job: find the blocks |  | 34 s |
| 7 | The name has no type, the value has one |  | 27 s |
| 8 | The full job: ask the prompt |  | 30 s |
| 9 | A number in the wrong place |  | 30 s |
| 10 | The full job: ask for the name |  | 27 s |
| 11 | Text and exact money |  | 26 s |
| 12 | Fee or twenty-five |  | 30 s |
| 13 | The full job: the comment in the review |  | 28 s |
| 14 | Three tries, but only two run |  | 28 s |
| 15 | When do you look twice? |  | 26 s |
| 16 | Dos and don'ts |  | 33 s |
| 17 | The whole picture, and your turn |  | 30 s |

Total: about 7:51.

### 1. A fee of zero becomes twenty-five

**Picture:** A block with $0 slides into a machine with the name: fee or 25. On the other side, a block with $25 comes out, and it is red. The customer looks at the phone.

1. You pay your bill on time, and the late fee is zero dollars.
2. But your account shows a late fee of twenty-five dollars.
3. The program has no error, and all its tests are green.
4. One short line of Python made this fee, and a Kotlin developer read this line and approved it.
5. In Kotlin, a line that looks like this one is right.
6. So this video is about reading Python, with the eyes of a Kotlin developer.
7. You see what is the same, which few things are different, and how to find such a line.

### 2. A review for Victor

**Picture:** A pull request with one Python file. Victor looks at it and writes three questions beside it.

1. Victor writes Kotlin in his daily work.
2. Today, a colleague asks him to review two small Python files. They compute the late fee of a bill.
3. He sees no braces, no types, and no main function.
4. To him, the code looks loose. But Python has rules, and they are strict.
5. He can program already. So he needs only the few rules that are different.

### 3. A car in another country

**Picture:** A rental car on the left side of the road. The pedals and the wheel are the same, but two controls have changed places.

1. Think of a rental car in another country.
2. The pedals, the wheel and the road signs are like at home.
3. But some controls are in other places. You want the light, and the wipers start.
4. You do not learn to drive again. You learn these few controls.

### 4. No warning before the trip

**Picture:** The same car on the road. One control is wrong, but no lamp is on. The driver finds it only when the rain starts.

1. One thing more is different in this car.
2. At home, a lamp comes on before the trip when something is wrong.
3. This car has no such lamp. You find a fault only when you use the part.

### 5. Each part has its place

**Picture:** Two columns: the car and Python. Four rows come in one after the other.

1. Python is this car. What Victor knows from Kotlin still works: functions, conditions and loops.
2. The controls in other places are small things, for example the block, and the word or.
3. The missing lamp is the compiler. Python checks the types in a line only when this line runs.
4. So a wrong line can wait for months, until a customer needs it. Tests take the place of the lamp.

### 6. The full job: find the blocks

**Picture:** The file late_fee.py in the editor. The lines under the if stand four spaces to the right.

1. Victor opens the first file. His first question is: where does a block end?
2. In Kotlin, braces show it. In Python, a colon opens a block.
3. The lines below move four spaces to the right, and all of them belong to the block.
4. When a line moves back to the left, the block is over.
5. So the space at the start of a line is code. If it is wrong, the program does something else.
6. And the file needs no main function: Python runs it from top to bottom.

### 7. The name has no type, the value has one

**Picture:** A flag with the name total stands on a block with the number 120. Then the flag moves to a block with the text paid. Each block keeps its type.

1. Next, Victor looks for the types, and he finds none.
2. In Kotlin, a name has a type, and it keeps this type.
3. In Python, a name is only a label on a value. The name total can point to a number.
4. Later, the same name can point to a text, and Python does not complain.
5. But the value itself has a type, always. A number stays a number.

### 8. The full job: ask the prompt

**Picture:** The Python prompt with four real inputs and answers. The last one is an error.

1. When Victor is not sure, he does not guess. He opens the Python prompt and types one line.
2. Seven divided by two gives three point five. In Kotlin, it gives three.
3. For whole numbers, Python has two slashes, and this always rounds down.
4. Then he adds a number to a text. Python stops with an error, because the types do not fit.
5. So Python does check types. But it does this only at the moment when the line runs.

### 9. A number in the wrong place

**Picture:** A tray with four places: balance, days, rate, cap. A block with 25 falls into the third place, and the fee grows from 6 to 25 dollars.

1. The function takes a balance, the days, a rate and a cap. The cap is the highest fee.
2. The rate and the cap have a default, so a caller can leave them out.
3. Now one caller sends a third number, twenty-five, and means the cap.
4. But the third place is the rate. So the program computes with a rate of twenty-five.
5. For this bill, the right fee is six dollars. The customer gets twenty-five, and nothing complains.

### 10. The full job: ask for the name

**Picture:** The first line of the function with a star between days_late and rate. The wrong call gives an error.

1. In Kotlin, a caller can write names, but nobody must do it. Python has a repair for this.
2. Victor puts a star into the list of the parameters.
3. After the star, each caller must write the name of the setting.
4. Now the call with the number alone stops with an error, before a customer pays.
5. And the call with the name is easy to read: cap is twenty-five.

### 11. Text and exact money

**Picture:** The Python prompt: an f-string makes $1,234.50, two floats give a tiny error, two Decimals are exact.

1. The fee is a number, but the customer needs a sentence.
2. Python has string templates, as Kotlin has. You write the letter f before the quotes.
3. A short format adds the comma and two decimals.
4. But a float, the normal number with decimals, has a tiny error, like a Double in Kotlin.
5. So for real money, use the type Decimal, and build it from text.

### 12. Fee or twenty-five

**Picture:** The machine again, open: a gate asks if the value counts as true. 0 and None go the same way, and 25 comes out.

1. In the second file, Victor finds the line from the start: fee or twenty-five.
2. In Kotlin, the Elvis operator looks like this. It replaces only null.
3. The word or in Python asks another question: does the first value count as true?
4. If it does, or takes this value. If not, it takes the second one.
5. And zero counts as false in Python. An empty text does too.
6. So for a fee of zero, this line gives twenty-five.

### 13. The full job: the comment in the review

**Picture:** The line in the pull request with a red mark, the comment of Victor, and the green line that takes its place. Below it a new test.

1. Victor writes a comment on this line: a fee of zero is a real value.
2. Then he gives the repair: twenty-five, only if the fee is None.
3. None is the Python word for null, and the check for it has the word is.
4. He also asks for one test with a fee of zero, because all old tests had a real fee.
5. The colleague changes the line, and the customer pays nothing.

### 14. Three tries, but only two run

**Picture:** A row of numbers from 1 to 4 with a wall. range(1, 3) stops before the 3.

1. One more line in this file is wrong. A payment gets three tries.
2. The loop goes over a range from one to three, and it looks right.
3. But a Python range leaves out its last number. So this loop runs only two times.
4. In Kotlin, one to three with two dots has the last number in it. So this looks right to Victor.
5. For three tries, the range goes from one to four.

### 15. When do you look twice?

**Picture:** A table with four things in a Python file and the question that you ask for each of them.

1. You cannot check each word of a file. So when do you look twice?
2. If you see the word or beside a number, ask: can this number be zero?
3. If a call has two numbers without names, ask: which one is which?
4. If you see a range, count the rounds.
5. And if you see money, ask: is it a Decimal, and was it built from text?

### 16. Dos and don'ts

**Picture:** Two columns with three rules each, each with its reason.

1. Try a line at the prompt, because a guess from Kotlin can be wrong.
2. Give names to your settings, because two numbers look the same.
3. Write a test for zero and one for None, because no compiler does this check.
4. Do not use the word or for a default number, because it replaces a real zero.
5. Do not mix tabs and spaces, because the space is part of the code.
6. And do not use a float for real money, because small errors add up.

### 17. The whole picture, and your turn

**Picture:** Four blocks with the differences: indent, value, or, range. Below them the task.

1. Most of Python is what you know already. Only a few things are different.
2. The space makes the block, and the type belongs to the value.
3. Zero counts as false, and a range leaves out its end.
4. Now it is your turn. Open the Python prompt on your computer.
5. Set a fee to zero, and type the line: fee or twenty-five.
6. Then type the repair, with the check for None, and see the zero stay.

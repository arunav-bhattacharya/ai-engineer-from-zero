# Types and validation: storyboard

**Claim:** Let a type checker read your own code, and let a model with rules check all data from outside at the door.

**The idea:** Types in Python are only notes, so a payment that came in as text goes through the code and gives a wrong total. A hint is like the label on a box in a warehouse: useful, but nobody stops a box with a wrong label. A type checker reads the hints before the run, and a Pydantic model is the receiving desk that opens each box from outside.

| Real thing | In the story |
|---|---|
| The type hint | The label on a box |
| The call that Python lets through | The door where nobody opens the box |
| The Pydantic model | The receiving desk |
| The rules of the fields | The order |
| The error with all faults | The list that goes back with a bad box |

## Where the comparison stops

1. A receiving desk does not change what is in a box. The model also converts a safe text into a number or a date. Step 12 shows it.
2. The type checker and None have no partner in the warehouse. Steps 5 to 8 show them flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A total that cannot be right | Flat | 31 s |
| 2 | Two texts in place of numbers | Flat | 19 s |
| 3 | A hint is only a note | Flat | 22 s |
| 4 | A label on a box | A small warehouse with a door, shelves and boxes | 22 s |
| 5 | A tool that reads the hints | Flat | 25 s |
| 6 | The editor checks too | Flat | 16 s |
| 7 | A name that can be None | Flat | 25 s |
| 8 | Check for None first | Flat | 20 s |
| 9 | One bad row, three records | Flat | 39 s |
| 10 | Where does the data come from? | Flat | 20 s |
| 11 | A receiving desk | A small warehouse with a door, shelves and boxes | 19 s |
| 12 | The desk for a payment | Flat | 30 s |
| 13 | One model, each payment | Flat | 27 s |
| 14 | Four faults, one error | Flat | 22 s |
| 15 | Send the list back | Flat | 20 s |
| 16 | From a hint to a checked object | Flat | 21 s |
| 17 | Find the fault yourself | Flat | 9 s |

Total: about 6:24.

### 1. A total that cannot be right

**Picture:** The payment, the fee and the wrong total in a report; Victor at his desk; the two questions

1. A partner sends payments to Victor's service, and his Python code adds a small fee to each one.
2. One payment is a hundred dollars, and the fee is one dollar and fifty cents.
3. The report shows a total of one thousand and one point five.
4. No error came.
5. And each function in the code has types, so Victor trusted it.
6. How can a wrong value go through code with types?
7. And who can stop it?
8. Keep these two questions in mind.

### 2. Two texts in place of numbers

**Picture:** The function with its hints, the call with two texts, and the question

1. Victor opens the function.
2. The amount has the type float, a number with decimals.
3. The line looks like Kotlin.
4. But the amount came in as a text, and the fee was also a text.
5. Pause, and make a guess.
6. What does Python do at the call?

### 3. A hint is only a note

**Picture:** The two texts join; the result next to the right sum

1. It lets the call through.
2. The types in Python are type hints, and a hint is only a note.
3. Inside the function, the plus sign meets two texts, and it joins them.
4. One hundred and one point five, side by side, look like one thousand and one point five.
5. Python ignores type hints when the code runs.

### 4. A label on a box

**Picture:** The door is open; a box with a wrong label goes to the shelf and nobody opens it

1. A type hint is like the label on a box in a warehouse.
2. The label says plates, so the worker knows how to carry the box.
3. But this box contains stones, and its label is wrong.
4. Nobody at the door opens it, so the wrong box goes to the shelf.
5. The label is useful, but it stops nothing.

### 5. A tool that reads the hints

**Picture:** The checker reads the call before the run; two errors; the repaired call

1. So who reads the hints?
2. A separate tool does it, before the program starts.
3. It is called a type checker.
4. It compares each call with the hints, and it reports each call that does not fit.
5. Victor runs the checker on his file.
6. It finds two errors in one line, because both values are texts.
7. He repairs the call, and the total is right.

### 6. The editor checks too

**Picture:** Three tools in a row: Kotlin compiler, type checker, editor; Python does not start the checker

1. Your editor can do the same check while you type.
2. So the checker does a part of the work that the Kotlin compiler does for you.
3. But Python does not start it.
4. A hint is useful only when a tool reads it.

### 7. A name that can be None

**Picture:** Kotlin and Python side by side; two billers, one with no name; the error

1. Next, one biller has no name.
2. In Kotlin, Victor writes a question mark after the type.
3. In Python, he writes that the value is a text or None.
4. The checker then asks for the same care as Kotlin.
5. Victor's code writes the name in capital letters.
6. If the name is None, the program stops with an error.
7. The checker finds this fault without a run.

### 8. Check for None first

**Picture:** The function with the check; two paths, None and text

1. The repair is a check at the top of the function.
2. If the name is None, the function returns the word "unknown".
3. After that line, the checker knows that the name is a text.
4. This is called narrowing.
5. Say in the type that a value can be None, and check for None first.

### 9. One bad row, three records

**Picture:** One row goes to three records; two let it in, the third one refuses

1. The checker sees only Victor's own code.
2. It cannot see the data that the partner sends tomorrow.
3. That data needs a check while the program runs.
4. Victor makes a test.
5. He takes a row with the word "oops" as the amount, and he gives it to three kinds of records.
6. The first is a typed dict, a plain dict with hints.
7. The row goes in.
8. The second is a dataclass, the data class of Python.
9. The row goes in again.
10. The third is a model from the library Pydantic.
11. It checks each field, and it refuses the row at once.

### 10. Where does the data come from?

**Picture:** Two groups: your own code and the outside; the door between them

1. So the source of the data decides.
2. For values that your own code builds, a dataclass is enough.
3. For data from outside, use a Pydantic model.
4. The reply of an AI model is also data from outside.
5. Check outside data once, at the door, and then pass the checked object on.

### 11. A receiving desk

**Picture:** The same warehouse with a desk at the door; each box is opened; a good one goes to the shelf, a bad one goes back with a list

1. Now the warehouse gets a receiving desk at the door.
2. Each box from outside stops there, and the worker opens it.
3. She compares the content with the order.
4. A good box goes to the shelf.
5. A bad box goes back, with a list of all its faults.

### 12. The desk for a payment

**Picture:** A payment before and after the model: texts become a number and a date; the rules of each field

1. Think of the Pydantic model as a receiving desk.
2. Each payment stops there, and somebody opens it.
3. The desk does two jobs.
4. First, it converts what is safe.
5. The amount arrives as a text, and it becomes an exact number.
6. A date in a text becomes a real date.
7. Second, it applies the rules of each field.
8. The amount must be above zero, with two decimals at most.
9. The status must be one of three words.

### 13. One model, each payment

**Picture:** JSON in, object out, JSON back; the unknown field; the AI reply

1. The same model can read JSON text, and it can write it again.
2. By default, it ignores a field that it does not know.
3. You can also tell it to refuse such a field.
4. Later in the course, you give a model like this to an AI service.
5. Then the reply comes back as a checked object.
6. Write the rules one time, in the model, and each payment gets the same check.

### 14. Four faults, one error

**Picture:** The payment with four bad fields, and the list with four messages

1. Now a payment arrives that breaks four rules.
2. Victor expects one error, then a repair, and then the next error.
3. He gets one error with a list of all four faults.
4. For each fault, it names the field, and it says what is wrong there.
5. Text that is not correct JSON gives the same type of error.

### 15. Send the list back

**Picture:** Two loops: the partner, and the AI model that repairs its reply

1. Victor sends the list back to the partner, and they can repair everything in one step.
2. An AI model can use the same list.
3. When its reply fails the check, your code sends the messages back, and it asks for a new reply.
4. One clear list of faults saves many rounds of repair.

### 16. From a hint to a checked object

**Picture:** The path: own code and type checker, outside data and model; the total cannot come back

1. How did a wrong value go through code with types?
2. The types were only hints, and nobody checked them.
3. Let a type checker read your own code before it runs.
4. Check outside data at the door, with a model that has rules.
5. After that, the total of one thousand and one cannot come back.

### 17. Find the fault yourself

**Picture:** Victor at his desk; two commands

1. Now go to the page, and run the small program with the fault.
2. Then let the type checker find it.

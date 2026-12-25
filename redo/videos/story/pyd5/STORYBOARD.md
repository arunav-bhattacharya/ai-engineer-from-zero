# Errors, HTTP and async: storyboard

**Claim:** Expect each fault by name, close what you open, repeat only what can get better, and let slow calls wait together.

**The idea:** Victor writes a screen that asks a partner about three payments. One amount is not a number, an answer comes late, and three calls take three seconds. At breakfast he does not wait for the kettle before he puts the bread in the toaster: he starts all three things and waits for them together. Async code does the same with the three calls.

| Real thing | In the story |
|---|---|
| The kettle, the toaster and the pan | The three calls |
| Start all three, then wait | gather |
| One cook in the kitchen | One thread |
| He looks only at the pan | A blocking call |

## Where the comparison stops

1. The three things at breakfast all take four minutes, so the numbers are easy. Real calls take different times.
2. The amounts in the test file are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | So much can go wrong | Flat | 28 s |
| 2 | One bad amount | Flat | 26 s |
| 3 | The else branch | Flat | 24 s |
| 4 | A name for the problem | Flat | 21 s |
| 5 | Keep the first cause | Flat | 19 s |
| 6 | Open it with the word with | Flat | 30 s |
| 7 | A helper of your own | Flat | 16 s |
| 8 | A bad answer is no error | Flat | 29 s |
| 9 | The answer comes late | Flat | 20 s |
| 10 | Try again, and wait longer | Flat | 25 s |
| 11 | What never gets better | Flat | 29 s |
| 12 | Three calls at once | Flat | 21 s |
| 13 | Breakfast, one thing at a time | 3D | 21 s |
| 14 | Start all, then wait | 3D | 26 s |
| 15 | The same in the code | Both | 17 s |
| 16 | The word await | Flat | 31 s |
| 17 | Expect each fault | Flat | 29 s |

Total: about 6:52.

### 1. So much can go wrong

**Picture:** Victor and the support screen with three payments. Then the four faults, one after the other.

1. Victor writes a support screen in Python.
2. It asks a partner about three payments, and it must answer in about a second.
3. But each call takes about one second.
4. On a busy day, the partner sometimes says that its service is not available.
5. And in the test file, one amount is not even a number.
6. How does the screen stay correct and fast when so much can go wrong?
7. Keep that question in mind.

### 2. One bad amount

**Picture:** The test file with one row of letters. The script stops, then the code with except skips the row.

1. Victor adds up the amounts of the test file.
2. One amount is only letters.
3. Python cannot make a number from it, so it raises an error, and the script stops.
4. Victor gets no total.
5. Kotlin has try and catch.
6. In Python, the second word is "except".
7. Victor names the one error that he expects.
8. He skips the bad row, and the script goes on.

### 3. The else branch

**Picture:** The code with try, except and else. Only the risky line is in try.

1. Python also has a branch that Kotlin does not have, with the name "else".
2. It runs only when the first part had no error.
3. So Victor puts only the risky line into the try part.
4. The next step goes into the else part.
5. Then he cannot catch a fault of that next step by mistake.
6. Catch the narrowest error that you can.

### 4. A name for the problem

**Picture:** A family tree: Exception, PaymentError, InvalidAmount. Two ways to catch.

1. Python calls this problem a value error.
2. The name says nothing about payments.
3. So Victor defines his own error, with the name invalid amount.
4. It is a small class with almost no code.
5. It belongs to a family, the payment errors.
6. Then a caller can catch one problem, or the whole family.

### 5. Keep the first cause

**Picture:** The error report with both errors and the line between them.

1. But the first error still matters, because it shows the real cause.
2. Python can connect the two.
3. With the word "from", the new error carries the old one with it.
4. The error report then shows both.
5. Give your problem its own name, and keep the first cause.

### 6. Open it with the word with

**Picture:** The connection: open, work, close. An error jumps over the last line. Then the block with the word with.

1. The script now opens a connection.
2. At the end, Victor must close it.
3. But an error in the middle can jump over the last line, and then the connection stays open.
4. Kotlin has a function for this, with the name use.
5. Python has the word "with".
6. You open something with it, and you do your work in the block under it.
7. When the block ends, Python runs the clean-up.
8. It also does this when the block fails.

### 7. A helper of your own

**Picture:** The code of the timing helper with yield and finally.

1. You can also write your own helper, for example to measure the time of a block.
2. Put its clean-up into a finally part.
3. Without that, an error skips it again.
4. If you open something, open it with the word "with".

### 8. A bad answer is no error

**Picture:** The screen, the partner, and the answer 404. Then the method that checks the status.

1. Now the screen calls the partner.
2. This course uses the library HTTPX, which works much like a Kotlin web client.
3. Two things can surprise Victor.
4. First, a bad answer is not an error by itself.
5. If the partner does not know a payment, it sends the status four oh four, not found.
6. Python gives that back as a normal response.
7. One extra method checks the status, and it raises an error when the status is bad.

### 9. The answer comes late

**Picture:** Two time lines: five seconds of the library, one second in the test.

1. Second, an answer can come late.
2. By default, the library waits five seconds, and then it gives up.
3. That is too long here, so Victor sets the limit himself.
4. In the test on the page, the call stops after one second with a timeout error.
5. Check the status, and set the timeout yourself.

### 10. Try again, and wait longer

**Picture:** Four tries on a time line, each wait double the one before.

1. On a busy day, the partner answers with five oh three.
2. It means that the service is not available now.
3. A second try can help.
4. Victor writes a small loop.
5. The first two tries fail, and the third one gets the answer.
6. Between the tries, the loop waits, and each wait is double the one before.
7. After four tries, it gives up.

### 11. What never gets better

**Picture:** Two columns: repeat, and do not repeat. Below, a payment with the same key in both tries.

1. But some errors never get better.
2. A bad request stays bad, so the loop does not repeat it.
3. It repeats only timeouts, lost connections, server errors and the answer "too many requests".
4. A write needs one more thing.
5. If the script sends a payment two times, the work can happen two times.
6. So each try carries the same key, and the partner can see the repeat.
7. Repeat only what can get better, and stop after a few tries.

### 12. Three calls at once

**Picture:** Two time lines: one call after the other, and three calls together.

1. Three calls, one after the other, take about three seconds.
2. Most of that time, the program only waits.
3. Kotlin has coroutines for this, and Python has almost the same idea.
4. A function can be async.
5. One thread starts all three calls, and it waits for them together.
6. The answers arrive after about one second.

### 13. Breakfast, one thing at a time

**Picture:** The kitchen of Victor. The kettle, then the toaster, then the pan: twelve minutes.

1. Victor knows this from his breakfast.
2. He needs hot water, toast and eggs, and each of them takes four minutes.
3. First he waits for the kettle.
4. Then he puts the bread in the toaster, and he waits again.
5. Last, he makes the eggs.
6. After twelve minutes he can eat, but the water is cold.

### 14. Start all, then wait

**Picture:** The same kitchen. All three are on at the same time: four minutes.

1. The next morning, he switches on the kettle, the toaster and the pan.
2. Now all three work at the same time, and Victor waits.
3. When one of them is ready, he takes it, and then he waits for the others.
4. After about four minutes, his breakfast is on the table.
5. Victor is still one person, and he does not work faster.
6. He only stopped the waste of time between the things.

### 15. The same in the code

**Picture:** Four pairs: the kitchen at the left, the code at the right.

1. The kettle, the toaster and the pan are the three calls.
2. Victor is the one thread that runs the code.
3. When he starts all three and waits, that is the function gather.
4. And each await is a moment when he can look after another thing.

### 16. The word await

**Picture:** The call without await: no request leaves. Then the normal sleep that blocks all three calls.

1. But Python has a trap.
2. Pause, and make a guess.
3. What happens if Victor calls an async function and forgets the word "await"?
4. Nothing runs.
5. Kotlin refuses to compile a wrong call, but Python only gives a warning.
6. The request never goes out.
7. A second trap is a normal sleep inside async code.
8. It blocks the one thread, and all the other calls stop with it.
9. Use async when many slow calls can wait together, and never forget the await.

### 17. Expect each fault

**Picture:** The six rules beside Victor, then the next action.

1. How does the screen stay correct and fast?
2. It expects each fault, and it waits for all three calls together.
3. Catch narrow errors, and give your own problems a name.
4. Open things with the word "with".
5. Set a timeout, and repeat only what can get better.
6. And write await before each async call.
7. Now go to the page, and start the fake partner service.
8. Run the three calls one by one, and then all at once.

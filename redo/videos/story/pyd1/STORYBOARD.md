# Reading Python as a Kotlin developer: storyboard

**Claim:** In Python, the indent is code, the type lives on the value, and a real zero counts as false.

**The idea:** Victor writes Kotlin and reviews a small Python file about late fees. Python is like a rental car in another country: most things are the same, and a few controls sit in odd places. One of them charges a customer 25 dollars for a fee of zero.

| Real thing | In the story |
|---|---|
| Python | A rental car in another country |
| What Victor knows from Kotlin | The pedals, the wheel and the road |
| Indent, None, or, range | The few controls in odd places |
| An error only when the line runs | No warning light before the trip |

## Where the comparison stops

1. In a car you see the odd control when you touch it. A wrong line in Python can stay hidden for a long time, so you need tests.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A loose file | Flat | 25 s |
| 2 | What is new? | Flat | 9 s |
| 3 | A car in another country | 3D | 22 s |
| 4 | The indent is code | Flat | 26 s |
| 5 | From top to bottom | Flat | 18 s |
| 6 | A name points at a value | Flat | 27 s |
| 7 | No warning light | 3D | 23 s |
| 8 | Two kinds of division | Flat | 24 s |
| 9 | Twenty-five in the wrong place | Flat | 33 s |
| 10 | The star asks for a name | Flat | 19 s |
| 11 | A sentence with a value | Flat | 17 s |
| 12 | A tiny error | Flat | 16 s |
| 13 | Decimal from text | Flat | 13 s |
| 14 | Fee or twenty-five | Flat | 35 s |
| 15 | Ask for None | Flat | 21 s |
| 16 | Three tries | Flat | 21 s |
| 17 | Try it at the prompt | Flat | 19 s |
| 18 | What Victor reads in a new way | Flat | 23 s |
| 19 | Your turn | Flat | 8 s |

Total: about 6:37.

### 1. A loose file

**Picture:** Victor and the file late_fee.py. Under it, a bill with a fee of zero, one line, and a charge of 25 dollars.

1. Victor writes Kotlin.
2. A teammate asks him to review a small Python file that works out late fees.
3. The file has no braces, no types and no main function.
4. To Victor, it looks loose, but the tests pass.
5. Then he sees a bill with a fee of zero.
6. The customer must pay nothing.
7. But one line of the file charges twenty-five dollars.

### 2. What is new?

**Picture:** Victor and the six questions of the lesson.

1. What must a Kotlin developer read in a new way, so that he finds this line?
2. Keep that question in mind.

### 3. A car in another country

**Picture:** A car on a street with Victor. At the right, its wheel with two levers: lights and wipers changed places.

1. Think of a rental car in another country.
2. The pedals, the wheel and the road are the same as at home.
3. Only a few controls sit in odd places.
4. Victor wants the lights, and the wipers start.
5. He can drive already, so he learns only these few controls.
6. Python is such a car for a Kotlin developer.

### 4. The indent is code

**Picture:** The same block in Kotlin with braces and in Python with a colon and an indent.

1. Victor's first question is simple.
2. Where does a block start, and where does it end?
3. In Kotlin, braces show it.
4. In Python, a colon opens the block, and the lines under it move to the right.
5. When the lines move back, the block ends.
6. So the empty space at the start of a line is a part of the code.
7. Use four spaces for each level.

### 5. From top to bottom

**Picture:** A small file that runs line by line. At the right, what it does not need, and how names look.

1. The rest of the file is lighter than he expects.
2. Python runs a file from top to bottom.
3. You need no class and no main function.
4. Names use small letters with an underscore between the words.
5. The indent decides which lines belong together.

### 6. A name points at a value

**Picture:** The name total points at 120, then at the text paid. Below, a text plus a number stops with an error.

1. Victor sees no types, so he thinks that Python does not care about them.
2. It does.
3. In Python, a name has no type.
4. Each name works like a var in Kotlin.
5. Now it can point at a number, and later at a text.
6. But each value has a type, and Python checks it when the line runs.
7. If you add a text and a number, Python stops with an error.

### 7. No warning light

**Picture:** The car on the street and its dashboard with a dark warning light. At the right, a wrong line that waits for a customer.

1. The rental car has one more difference.
2. No warning light comes on before the trip.
3. You see a wrong part only when you use it.
4. Python works in the same way, because it checks a line only when that line runs.
5. So a wrong line can stay hidden, until a customer needs it.
6. For this reason, each file needs tests.

### 8. Two kinds of division

**Picture:** A table of three divisions, and a number line that shows how minus three point five goes down to minus four.

1. Numbers have one surprise.
2. In Kotlin, seven divided by two gives three.
3. In Python, the normal division gives three point five.
4. For whole numbers, Python has a second operator, with two slashes.
5. That one always rounds down.
6. So minus seven by two gives minus four, and Kotlin gives minus three.
7. The type belongs to the value, and not to the name.

### 9. Twenty-five in the wrong place

**Picture:** The function with its four places. A call puts 25 in the third place, the rate.

1. Now Victor reads the function for the late fee.
2. It has two settings, a rate and a cap.
3. The cap is the highest fee that a customer can pay.
4. Both have a default value, and a caller can name them, as in Kotlin.
5. But a caller can also leave out the names.
6. One caller sends the number twenty-five, and means the cap.
7. The third place in the list is the rate.
8. So Python reads twenty-five as the rate.
9. Nobody complains, and the fee is wrong.

### 10. The star asks for a name

**Picture:** The list of parameters with a star. A call without the name stops, a call with the name works.

1. Python has a repair that Kotlin does not have.
2. You put a single star into the list of parameters.
3. After the star, each caller must write the name.
4. A call without the name stops with an error.
5. When two settings look alike, make the caller write the name.

### 11. A sentence with a value

**Picture:** An f-string, its parts, and the text that comes out.

1. The fee is a number, but the customer needs a sentence.
2. Python has string templates, as Kotlin has.
3. You put the letter f before the quotes, and a value goes inside braces.
4. A short format after the value adds commas, and it keeps two decimals.

### 12. A tiny error

**Picture:** 0.1 plus 0.2 in the prompt, and a scale that is not level.

1. Money needs more care.
2. The normal Python number with decimals is the same as a Double in Kotlin.
3. Zero point one plus zero point two is not exactly zero point three.
4. The error is tiny, but money must be exact.

### 13. Decimal from text

**Picture:** Two ways to build a Decimal: from a number with the error, from a text without it.

1. For real money, use the type Decimal, which is like BigDecimal.
2. Build it from a text, and not from a normal number.
3. Use Decimal for money, and build it from text.

### 14. Fee or twenty-five

**Picture:** The line fee or 25, the list of the values that count as false, and the bill that becomes 25 dollars.

1. Now we come to the bill with a fee of zero.
2. The code says: fee or twenty-five.
3. Pause, and make a guess.
4. Why does this line charge the customer?
5. In Python, any value can stand in a condition.
6. Zero counts as false.
7. An empty text and an empty list count as false, and so does None, the Python word for null.
8. The word "or" takes the first value if it counts as true.
9. If not, it takes the second one.
10. The fee is zero, so the customer pays twenty-five.

### 15. Ask for None

**Picture:** A table: a fee of None, 0 and 6 with the old line and with the check for None.

1. To Victor, the line looks like the Elvis operator in Kotlin.
2. But that operator replaces only null.
3. This line also replaces a real zero.
4. The repair is a direct question: is the fee None?
5. Only then does the code use the default.
6. When zero is a real value, check for None.

### 16. Three tries

**Picture:** Two ranges as rows of numbers: 1 to 3 gives two tries, 1 to 4 gives three.

1. One more trap waits.
2. A payment gets three tries, so Victor writes a loop over a range from one to three.
3. It runs only two times.
4. A Python range leaves out its last number.
5. Kotlin has the same behavior with the word "until".
6. So three tries need a range from one to four.

### 17. Try it at the prompt

**Picture:** Victor and the prompt with the loop and its three lines of output.

1. Victor finds this fast, because he does not guess.
2. Python has a prompt where you type one line, and you get the answer at once.
3. He tries the loop there before he puts it into the file.
4. If you are not sure about a line, try it at the prompt.

### 18. What Victor reads in a new way

**Picture:** The six rules of the lesson, one for each question.

1. What must a Kotlin developer read in a new way?
2. The indent is code.
3. The type lives on the value.
4. And zero counts as false, so a real zero can disappear.
5. Name your settings, and use Decimal for money.
6. Check for None when zero is a real value.
7. And remember that a range leaves out its end.

### 19. Your turn

**Picture:** Victor at the prompt with the first lines of the practice.

1. Now go to the first practice on the page.
2. Open the Python prompt, and type each line by hand.

# Data every day: storyboard

**Claim:** Python has the data tools of Kotlin, but a method that changes a list in its place returns None, so never store its result.

**The idea:** A shelf with books: a helper puts the books in order on the shelf itself, and gives nothing back.

| Real thing | In the story |
|---|---|
| The list | The shelf with books |
| bills.sort() | A helper who sorts the shelf itself |
| None | Nothing in the hand |

## Where the comparison stops

1. The shelf shows only the method sort. The function sorted makes a new list, and a person cannot copy a shelf in one moment.
2. A dataclass gives a shape to the data. It does not check the values.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The lost list | Flat | 25 s |
| 2 | A piece of a list | Flat | 24 s |
| 3 | Count from the end | Flat | 21 s |
| 4 | A bill with no status | Flat | 28 s |
| 5 | A fault or a normal case | Flat | 25 s |
| 6 | Read from the middle | Flat | 32 s |
| 7 | One value after the other | Flat | 22 s |
| 8 | Python counts for you | Flat | 18 s |
| 9 | Two lists side by side | Flat | 25 s |
| 10 | What does sort return | Flat | 30 s |
| 11 | Put the shelf in order | 3D | 20 s |
| 12 | Two ways to sort | Flat | 21 s |
| 13 | Give the bill a shape | Flat | 34 s |
| 14 | One limit stays | Flat | 16 s |
| 15 | The rules to keep | Flat | 28 s |

Total: about 6:08.

### 1. The lost list

**Picture:** A teammate sends Victor a file with six bills. Victor sorts them and prints the result: only the word None.

1. A teammate sends Victor a file with six bills.
2. Which ones are still open, and how much is that in total?
3. Python has the same tools as Kotlin, but with small differences.
4. Victor sorts the bills, and he prints the result.
5. The list is gone.
6. Python prints only the word None.
7. What happened to his list?
8. Keep that question in mind.

### 2. A piece of a list

**Picture:** Six bills in a row with the numbers zero to five. A slice from one to three takes two of them.

1. Victor starts with the list.
2. It works like a mutable list in Kotlin, and it counts from zero.
3. Python has one short way to take a piece of it.
4. This is called a slice.
5. You name a start and a stop, and Python leaves out the stop.
6. So a slice from one to three gives two items, item one and item two.

### 3. Count from the end

**Picture:** A card number with sixteen digits. The last four stay, the others become stars.

1. A negative number counts from the end.
2. Minus one is the last item.
3. This helps with a card number.
4. A slice from minus four to the end gives the last four digits.
5. Victor puts twelve stars before them, and the card is safe to show.
6. The start is in, and the stop is out.

### 4. A bill with no status

**Picture:** One bill as a dict: keys at the left, values at the right. The brackets stop with an error, get gives a default.

1. Each bill is a dict.
2. That is the Python name for a map, with keys and values.
3. One bill in Victor's test has no status.
4. What happens when he reads it?
5. He can choose.
6. With square brackets, Python stops with a key error, and it names the missing key.
7. With the method get, Victor gives a default.
8. If the bill has no status, the program continues with the word "due".

### 5. A fault or a normal case

**Picture:** Kotlin gives null, Python stops. Two cards: a key that must exist, and an optional key.

1. Kotlin has a small trap for him here.
2. In Kotlin, square brackets on a map give null for a missing key.
3. In Python, they stop the program.
4. If each bill must have the key, use the brackets, and let a fault show itself.
5. If the key is optional, use get.
6. A missing key is a fault or a normal case, and you decide which one.

### 6. Read from the middle

**Picture:** The comprehension in three coloured parts. Below, six bills go through the filter and four come out.

1. Now the teammate wants the numbers of all bills that are due.
2. Victor thinks of filter and map.
3. Python does both in one expression, a comprehension.
4. It has three parts, and it is easiest to read from the middle.
5. The middle is the loop: for each bill in the list.
6. Then comes the filter: only if the status is due.
7. The front says what goes into the new list, and here it is the number of the bill.
8. Four of the six bills come out.

### 7. One value after the other

**Picture:** The five open amounts go one by one into a sum. The total is 1,545.28 dollars.

1. Inside a sum, the same form builds no list.
2. It gives one value after the other, as a sequence does in Kotlin.
3. So one line also gives the total of the open bills.
4. If the line needs two loops and two conditions, write a normal loop.
5. Read the loop first, then the filter, and then the result.

### 8. Python counts for you

**Picture:** The loop with enumerate at the left. The numbered list at the right.

1. Next, the teammate wants a number in front of each bill, from one to six.
2. Victor does not need a counter of his own.
3. The function enumerate gives the number and the bill together, in one pair.
4. He takes the pair apart into two names, in the loop itself.

### 9. Two lists side by side

**Picture:** Three bill numbers and two amounts. Zip makes two pairs, and the third bill disappears. Strict gives an error.

1. The function zip walks through two lists side by side.
2. It makes pairs from them, as in Kotlin.
3. But if one list is shorter, zip stops at its end, and it says nothing.
4. So a bill can disappear, and nobody sees it.
5. One extra option, called strict, turns this into an error.
6. Let Python count for you, and use strict when two lists must match.

### 10. What does sort return

**Picture:** The line bills = bills.sort(). The name points at the list, then at None.

1. Now we find the lost list.
2. The largest bill must come first, so Victor calls the method sort.
3. He stores the result in the same name.
4. Pause, and make a guess.
5. What does this method return?
6. It returns None.
7. The method sorts the list itself, in its place, and it gives nothing back.
8. So the name of the list now points at None.
9. The next line fails, and that error is far from the real fault.

### 11. Put the shelf in order

**Picture:** A shelf with books of different heights. Emma puts them in order and goes away with empty hands.

1. Think of a shelf with books.
2. Victor asks Emma to put the books in order.
3. Emma does it on the shelf itself.
4. Now the shelf is in order, but Emma gives nothing to Victor.
5. If Victor writes down what he got, he writes: nothing.
6. That is the method sort.

### 12. Two ways to sort

**Picture:** The function sorted leaves the old list and gives a new one. The code names the amount and asks for the largest first.

1. Python has a second way.
2. The function sorted leaves the old list as it was, and it returns a new one.
3. You can tell it which field to compare, such as the amount.
4. You can also ask for the largest first.
5. If a method changes the list in its place, do not store its result.

### 13. Give the bill a shape

**Picture:** The JSON text becomes a dict. Then the dataclass with four fields, and what Python writes for it.

1. The bills came from a JSON file.
2. Python reads this text, and it gives Victor lists and dicts.
3. For a quick script, that is enough.
4. But now the bills go through more and more code.
5. A dict has no fixed shape, and a wrong key shows itself late.
6. So Victor writes a dataclass.
7. It is the data class of Kotlin.
8. He names the fields, and Python writes the constructor, the print form and the comparison.
9. He can also make the fields read-only, and make a copy with one change.

### 14. One limit stays

**Picture:** The field amount has the type float. The word oops goes in, and Python says nothing.

1. One limit stays.
2. A dataclass has types for its fields, but Python does not check them.
3. The word "oops" goes in as an amount, without any error.
4. A dataclass gives your data a shape, but it does not check the values.

### 15. The rules to keep

**Picture:** Four rules on cards with Victor. Then the task on the page.

1. What happened to Victor's list?
2. He stored the result of a method that returns None.
3. Use sorted when you want a new list.
4. A slice leaves out its stop.
5. Use brackets for a key that must exist, and get for an optional one.
6. And read a comprehension from its middle.
7. Now go to the page, and load the six bills.
8. Filter them, and then sort them by hand at the Python prompt.

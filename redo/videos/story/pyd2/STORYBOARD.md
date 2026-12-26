# Data in Python: lists, dicts and classes: storyboard

**Claim:** Python has the data tools of Kotlin with small differences. The method sort changes the list in its place and returns None, so do not store its result.

**The idea:** An app says that no bill is open, because one line stored the result of sort. Victor finds the line, learns the daily tools for lists and dicts, and gives the bill a class.

| Real thing | In the story |
|---|---|
| The shelf | The list |
| Emma works on the shelf | The method sort, with the result None |
| A new stack on the table | The function sorted, with a new list |
| Empty hands | None |

## Where the comparison stops

1. The new stack holds the same books, not copies of them: if you change a bill, both lists show it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | No open bills |  | 40 s |
| 2 | The line that lost the list |  | 29 s |
| 3 | Books on a shelf |  | 29 s |
| 4 | Two ways to sort |  | 23 s |
| 5 | The repair |  | 29 s |
| 6 | Take a piece of a list |  | 31 s |
| 7 | A bill with no status |  | 34 s |
| 8 | Six bills in, four ids out |  | 33 s |
| 9 | One total, and no list between |  | 27 s |
| 10 | Sort by what? |  | 30 s |
| 11 | Pairs that say nothing |  | 25 s |
| 12 | A shape that shows a mistake |  | 39 s |
| 13 | List, dict or class? |  | 28 s |
| 14 | Dos and don'ts |  | 33 s |
| 15 | Five open bills |  | 27 s |

Total: about 7:38.

### 1. No open bills

**Picture:** Victor at his laptop. The app shows five open bills. He adds one line of Python, the largest bill must come first, and the page says: You have no open bills. Behind it the five bills stand in a list. The line puts them in order, and then they all go. One word stays: None. At the title the line gets its repair, and the five bills come back in order.

1. You add one line to your bill app: the largest bill must come first.
2. You start the app, and it says: you have no open bills.
3. But five bills are open, and the largest one is more than a thousand dollars.
4. Your app had the right list. Then one line of Python put it in order, and the list was gone.
5. No error came. Python did exactly what the line says.
6. So this video is about data in Python: lists, dictionaries, and your own classes.
7. You find the lost list, you learn the tools of each day, and you see when a class is better.

### 2. The line that lost the list

**Picture:** The editor with three lines of the app, and the terminal with the word None.

1. Victor must repair the app. He knows Kotlin well, and Python is new for him.
2. This line must put the largest bill first. It calls the method sort, and it stores the result.
3. Victor prints the result. It is not a list. It is None, the null of Python.
4. The next line asks if the list is empty. Here, Python treats None like an empty list.
5. So the app tells the customer that nothing is open.

### 3. Books on a shelf

**Picture:** A shelf with books. Emma puts them in order on the shelf itself. Victor holds out his hands, and they stay empty.

1. It is the same in an office. Victor asks Emma to put the books on a shelf in order.
2. Emma moves the books on the shelf itself. Now they stand in order.
3. But she does not bring him anything. Victor stands there with empty hands.
4. He can also ask for something else: a stack in the right order, on his own table.
5. Then the shelf stays as it was, and he has something in his hands.

### 4. Two ways to sort

**Picture:** A table that fills row by row: at the shelf, in Python, what you get back.

1. The shelf is the list, and Emma has two ways to work.
2. In the first way, she works on the shelf. This is the method sort. Its result is None.
3. In the second way, she makes a new stack. This is the function sorted. Its result is a new list.
4. The empty hands are the result that Victor stored.

### 5. The repair

**Picture:** The change in the editor: one red line, one green line. The phone shows five bills, the largest first.

1. The repair is small. Victor calls sorted, and he stores the new list.
2. Now the customer sees five open bills, and the largest one is at the top.
3. Other methods work like this too. Append puts a new bill into the list, and it returns None.
4. So look first at what a method returns, and only then store it.
5. And if a name is None by surprise, look for such a method some lines above.

### 6. Take a piece of a list

**Picture:** 3D: five blocks in a row with the numbers zero to four. A frame takes the first three. Below: a card number with stars.

1. The start screen has room for three bills only. Victor takes a piece of the list, a slice.
2. He names a start and a stop. The start is in, and the stop is out.
3. So a slice from zero to three gives the bills zero, one and two.
4. A negative number counts from the end. With minus four, he gets the last four digits of a card.
5. He puts twelve stars before them, and the full card number never comes on the screen.

### 7. A bill with no status

**Picture:** The editor with two ways to read a key, and the terminal: KeyError, and due.

1. Look at one bill. It is a dict, the map of Python: a key leads to a value.
2. One day, a partner sends a bill with no status. What does Python do?
3. With square brackets, the program stops with a key error. In Kotlin, the same form gives null.
4. With the method get, Victor can name a value for this case, a default. He reads: due.
5. If each bill must have the key, take the brackets, because then a mistake shows itself.
6. If the key is optional, take get.

### 8. Six bills in, four ids out

**Picture:** 3D: six blocks with their status. Two of them fall away, and the other four become ids.

1. The file has six bills: one is paid, one is late, and four are due. Support wants these four ids.
2. In Kotlin, this is filter, and then map. Python has one expression for both, a comprehension.
3. Read it from the middle. The middle is the loop: for each bill in the list.
4. At the end is the filter: only if the status is due. Two of the six bills fall away.
5. And at the front is the result: take the id. Out comes a new list with four ids.

### 9. One total, and no list between

**Picture:** The same line with a sum around it: the values go one by one into a total.

1. How much is still open, due and late together? The same form also works inside a sum.
2. Here, Python builds no list. It takes one amount after the other, like a sequence in Kotlin.
3. Python adds them, and the total of the five open bills comes out.
4. If such a line needs two loops and two conditions, write a normal loop.
5. The next person must read it too.

### 10. Sort by what?

**Picture:** 3D: five blocks with their amounts. A small function takes the amount from each one, and the blocks change places.

1. Back to the sort. How does Python know that largest means the amount, and not the date?
2. You give it a key, a small function. For each bill, it returns the value to compare.
3. Such a function with no name is a lambda. In Kotlin, you write it in braces.
4. It can also return a pair, such as status and date. Python compares the first value.
5. Only when two bills are equal there, it looks at the second one.

### 11. Pairs that say nothing

**Picture:** 3D: three ids and two amounts. Zip makes two pairs, and the third id falls away. With strict, an error comes.

1. A partner sends two files: one with three ids, and one with the amounts.
2. The function zip goes through both lists, and it makes pairs.
3. But one amount is missing. Zip stops at two pairs, and the third bill is gone, with no error.
4. With the option strict, Python stops with an error.
5. This is the lost list again: a mistake must be loud.

### 12. A shape that shows a mistake

**Picture:** The editor: a dict with a wrong key takes it. A dataclass with the same mistake gives an error.

1. A program grows, and many places read and write the same bill. Then one key has a wrong letter.
2. A dict takes it, and now it has two amounts: the old one, and a wrong key beside it.
3. So Victor writes a class for the bill, with a name and a type for each field.
4. In Python, this is a dataclass. It is like a data class in Kotlin.
5. Now he makes each bill from its row. With a wrong key in the row, Python stops at once.
6. One limit stays. Python does not check the types, so a word goes in as an amount.

### 13. List, dict or class?

**Picture:** Three questions, each with yes and what to do.

1. You make this choice each time when data comes into your program.
2. Do you have many equal things in an order? Take a list.
3. Do you find a value by its name, or do the keys change? Take a dict.
4. Does the same shape go through a lot of code? Then write a dataclass.
5. And if you only ask if something is there, take a set. It also drops all doubles.

### 14. Dos and don'ts

**Picture:** Two columns: do and do not, each line with its reason.

1. Use sorted when you store the result, because sort returns None.
2. Use strict with zip, because a shorter list must not hide a bill.
3. Read a key with brackets if it must be there, because a mistake then stops at the right place.
4. Do not count with your own number in a loop, because enumerate gives the number and the bill.
5. Do not write long comprehensions, because nobody can read them.
6. Do not trust the types of a dataclass, because Python does not check them.

### 15. Five open bills

**Picture:** The customer with the right list, and one thing to do in the terminal.

1. The customer opens the app again. Five bills are open, and the largest one is at the top.
2. Victor changed one line, and he knows why.
3. Now it is your turn. Open Python in the terminal, and make a list of three numbers.
4. Store the result of sort, and print it. Then do the same with sorted.
5. You see the difference one time, and you do not forget it.

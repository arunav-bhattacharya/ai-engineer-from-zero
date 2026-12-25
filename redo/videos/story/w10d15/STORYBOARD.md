# Cost per successful task: storyboard

**Claim:** Count the tokens of all runs, also the failed ones, and divide by the runs that pass.

**The idea:** A small, cheap model gets the question of Alice wrong in most tries. Alice knows this from her old printer: a card at home costs half the price, but most cards are spoiled. So she counts all the cards and divides by the clean ones. An app does the same with tokens and right answers.

| Real thing | In the story |
|---|---|
| The small model | The old printer at home |
| The large model | The printer in the copy shop |
| A token | A sheet of paper |
| The price of a token | The price of a sheet |
| A task with a right answer | A clean card |
| The help pages in each call | The test sheet before each batch |
| The check of an answer | The look of Alice at each card |

## Where the comparison stops

1. Alice sees a spoiled card at once, but a wrong answer can look clean. Step 13 says it.
2. A printer never prints the old sheets again, but each call of a model reads everything again. Step 9 says it.
3. The prices of the cards and of the tokens are examples. The runs are real, on our computer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One right answer | Software | 28 s |
| 2 | Twenty invitations | Home | 20 s |
| 3 | Six cards | Home | 18 s |
| 4 | The price of a clean card | Home | 25 s |
| 5 | Each part has its place | Both | 29 s |
| 6 | Thirty tries | Software | 27 s |
| 7 | Count all, divide by the right ones | Software | 24 s |
| 8 | Two numbers that look better | Software | 25 s |
| 9 | Everything again | Software | 30 s |
| 10 | The test sheet | Both | 27 s |
| 11 | The large model | Software | 27 s |
| 12 | Two numbers to compare | Both | 27 s |
| 13 | A wrong answer looks clean | Both | 20 s |
| 14 | Try it | Software | 27 s |

Total: about 5:54.

### 1. One right answer

**Picture:** Alice with her phone and the chat of the bill app. At the right the two models with their names.

1. Alice asks the bill app: did my water payment go through, and what is left to pay?
2. A small, cheap model writes: yes, your payment went through.
3. But the payment failed, and she still has to pay about forty-two dollars.
4. In our test, the small model got this question wrong in most tries.
5. A large model gets it right more often, but it has a higher price.
6. So which model costs less for one right answer?

### 2. Twenty invitations

**Picture:** Alice at home next to her old printer, and at the right the copy shop. The price of one card under each place.

1. Alice knows this question from paper.
2. She plans a party, and she wants to print twenty invitations on thick card.
3. Her old printer at home needs thirty cents for one card, with the ink.
4. The copy shop takes sixty cents for one card.
5. So at home, a card looks like half the price.

### 3. Six cards

**Picture:** The printer, large. Card after card comes out and goes into a row at the right: two with a stripe, two crooked, two clean.

1. She starts at home with a test sheet, to see if the ink comes out.
2. Then she prints six cards.
3. Two cards have a stripe of ink.
4. Two more are crooked, because the card is too thick for this printer.
5. Only two cards are clean.

### 4. The price of a clean card

**Picture:** The six cards. Four fly into the bin. The sum appears line by line.

1. The four spoiled cards go into the bin, but she paid for them too.
2. Six cards for thirty cents each cost one dollar eighty.
3. She has two clean cards, so one clean card costs ninety cents.
4. And the test sheet comes on top.
5. In the copy shop, all the cards are clean, so one clean card costs sixty cents.
6. So Alice takes her party to the copy shop.

### 5. Each part has its place

**Picture:** Rows: at the left the printer, at the right the model.

1. An app with a model pays for its answers in the same way.
2. The old printer is the small model, and the copy shop is the large one.
3. A sheet of paper is a token: a small piece of text that a model reads or writes.
4. The price of a sheet is the price of a token.
5. A clean card is a task with a right answer.
6. So the number that we need is called the cost per successful task.

### 6. Thirty tries

**Picture:** Three question cards, one under the other. At the right of each one the line of code that checks its answer.

1. To get this number, we ran a real test with the small model.
2. It got three questions, ten times each.
3. The first one is simple: how much is due on this bill?
4. The second one is the messy question of Alice.
5. The third one asks about a gas bill, but she has no gas bill, so the model must say so.
6. A few lines of code check each answer, like Alice looks at each card.

### 7. Count all, divide by the right ones

**Picture:** Thirty small boxes in three rows, with a tick or a cross. Then the division, then three bars.

1. The thirty tries used about seventy-five thousand tokens.
2. Twenty-two answers passed the check, and eight did not.
3. Now divide all the tokens by the right answers.
4. One right answer costs about three thousand four hundred tokens.
5. For the simple question, it is two thousand five hundred.
6. For the question of Alice, it is more than eight thousand, because six of ten tries failed.

### 8. Two numbers that look better

**Picture:** Three bars in scale: divided by all tries, failed tries left out, and the full count.

1. From the same tries, you can also make two numbers that look better.
2. Divide by all thirty tries, and you get two thousand five hundred.
3. But then a failed answer counts like a right one.
4. Or leave out the failed tries, and you get two thousand three hundred.
5. But then you forget the cards in the bin.
6. Only the full count shows the price of a right answer.

### 9. Everything again

**Picture:** Three bars, one for each call. Each one has the same large part and grows a little.

1. Why does one answer need so many tokens?
2. Because for one question, the app calls the model more than once.
3. In this try, the question of Alice needed three calls.
4. The first call reads the question and all the help pages of the company.
5. Then the app looks up data, and the second call reads everything again, with this data.
6. The third call reads everything once more.
7. A printer does not do this, because it never prints the old sheets again.

### 10. The test sheet

**Picture:** The printer with its test sheet at the left. At the right the bars with and without the help pages.

1. Before each batch of cards, Alice prints a test sheet.
2. The help pages are like this test sheet, because each call pays for them again.
3. So we took the pages out and ran the test again.
4. About the same number of answers passed.
5. But one right answer now costs less than half of the tokens.
6. If a question needs one of the pages, this cut breaks the answer, so test after each cut.

### 11. The large model

**Picture:** Two rows of ten boxes, and two bars in scale.

1. Now the large model gets the same questions, also without the pages.
2. Both models get the simple question right each time.
3. But the question of Alice is hard, and the small model is right in one or two of ten tries.
4. So its price for one right answer is about thirteen thousand tokens.
5. The large model needs only three thousand five hundred.
6. Counted in tokens, the small model loses, like the old printer.

### 12. Two numbers to compare

**Picture:** A table with two pairs: the printers and the models. Under each pair the product as two bars.

1. But the company pays in dollars, not in tokens.
2. At home, Alice needs three cards for a clean one, and the copy shop takes two times the price.
3. Three is more than two, so the old printer loses.
4. The small model needs four times the tokens.
5. But with our example prices, a token of the large model costs twenty times as much.
6. Four is less than twenty, so here the small model wins.

### 13. A wrong answer looks clean

**Picture:** A spoiled card at the left. At the right a real answer of the small model, with a mark on the wrong bill.

1. One thing is different.
2. Alice sees a spoiled card at once.
3. This real answer looks clean, but the amount belongs to another bill.
4. So each question needs a check that knows the right answer.
5. Without a check, you cannot count the right answers, and you do not know their price.

### 14. Try it

**Picture:** Five rows, one for each thing to do.

1. Take three questions of your own app: a simple one, a messy one, and one without an answer.
2. Write a small check for each one.
3. Run each question ten times, and add up the tokens of all the tries.
4. Then divide by the answers that pass.
5. Read the failed answers too, because a check can be too strict.
6. Now change one thing, a shorter text or another model, and run the test again.

# Cost per successful task: storyboard

**Claim:** Count the tokens of all tries, also the failed ones, and divide by the right answers.

**The idea:** A team wants to change to a model that is twenty times cheaper for each token. Olivia, the reviewer, wants the price of a right answer. Alice had the same question with an old printer: the cheap card was the expensive one. Olivia tests three questions, ten times each, and puts the table into the pull request.

| Real thing | In the story |
|---|---|
| A try | A card from the printer |
| An answer that is right | A clean card |
| The small model | The old printer at home |
| The large model | The copy shop |

## Where the comparison stops

1. Alice sees a bad card at once. A wrong answer can look right, so code must check it.
2. All runs are real, on our computer, with qwen3.5:4b as the small and qwen3.5:9b as the large model. The dollars are examples: the prices of Haiku 5.5 and Sonnet 5.5.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The cheap model tries again |  | 38 s |
| 2 | A change of one line |  | 30 s |
| 3 | Six cards from the old printer |  | 25 s |
| 4 | The price of a clean card |  | 24 s |
| 5 | The same sum for an app |  | 25 s |
| 6 | Three questions, thirty tries |  | 34 s |
| 7 | Divide by the right ones |  | 26 s |
| 8 | Two numbers that mislead |  | 28 s |
| 9 | Each call reads everything again |  | 28 s |
| 10 | Take the pages out |  | 23 s |
| 11 | Now the large model |  | 30 s |
| 12 | Four times or twenty times |  | 32 s |
| 13 | The table in the pull request |  | 31 s |
| 14 | When do you need this number? |  | 30 s |
| 15 | Dos and don'ts |  | 30 s |
| 16 | The whole picture, and your turn |  | 32 s |

Total: about 7:46.

### 1. The cheap model tries again

**Picture:** Olivia at her laptop. In the terminal, two bars show the price of the large and the small model. She asks the small model the question of a customer two times, and the check says two times: failed. Behind the scene, each try is paid, and no answer is right. At the title the third try is right, and one right answer costs three tries.

1. Your app pays an AI model for each answer, so your team finds one that costs twenty times less.
2. Before the change, Olivia asks it a customer question: did my water payment go through?
3. The cheap model says yes, but the payment failed.
4. She asks again, the answer is wrong again, and you pay for each try.
5. So how much does one right answer really cost?
6. It is called the cost per successful task: count all tries, and divide by the right ones.
7. In this video, you measure it, you see two numbers that mislead, and you choose the model.

### 2. A change of one line

**Picture:** The pull request: one line changes the model. The comment of a teammate: 20 times cheaper. Olivia asks for a number.

1. The change is one line in a pull request: the small model takes the place of the large one.
2. A teammate writes: each token costs twenty times less, so we can merge it today.
3. A token is a small piece of text, and you pay for each one that the model reads or writes.
4. Olivia, the developer who reviews it, asks one question: how often is the small one right?
5. Nobody knows, so she wants a test before the merge.

### 3. Six cards from the old printer

**Picture:** A room with an old printer. Six cards come out: two with a stripe, two crooked, two clean.

1. Alice had the same question last week, with paper.
2. She needs invitations for a party, and her old printer at home takes thirty cents for a card.
3. The copy shop takes sixty cents, so at home a card looks like half the price.
4. She prints six cards: two have a stripe of ink, and two more are crooked.
5. Only two cards are clean.

### 4. The price of a clean card

**Picture:** The six cards. Four fly into the bin. The sum appears line by line.

1. The four bad cards go into the bin, but she paid for them too.
2. Six cards for thirty cents each cost one dollar eighty.
3. She has two clean cards, so one clean card costs ninety cents.
4. In the copy shop, each card is clean, so a clean card costs sixty cents.
5. The cheap printer is the expensive one.

### 5. The same sum for an app

**Picture:** A formula out of blocks: the tokens of all tries, divided by the right answers. The line of code that checks an answer.

1. Olivia does the same sum for the app.
2. A card is one try, and a clean card is an answer that is right.
3. So she adds the tokens of all tries, and divides them by the right answers.
4. For this, code must know if an answer is right.
5. She writes a small check: the payment failed, and forty-one dollars seventy-five are still due.

### 6. Three questions, thirty tries

**Picture:** Three rows with ten blocks each. Blue tries turn green or red.

1. One question is not enough, so she takes three, and asks each one ten times.
2. A simple one: how much is due on this bill?
3. A messy one, in the words of a real customer: did it go through, and what is left to pay?
4. And one without an answer: this customer has no gas bill, so the model must say so.
5. The small model gets twenty-two of thirty right.
6. The simple question is right each time, the messy one four times, and the last one eight times.

### 7. Divide by the right ones

**Picture:** The real output of the script in the terminal. Then three bars: all three, simple, messy.

1. Now the sum: the thirty tries used about seventy-five thousand tokens.
2. Divide them by twenty-two, and one right answer costs about three thousand four hundred.
3. For the simple question, it is two thousand five hundred.
4. For the messy question, it is more than eight thousand, because six of ten tries failed.
5. So the price of a model is not one number: it depends on the question.

### 8. Two numbers that mislead

**Picture:** Three bars in scale: divided by all tries, failed tries left out, and the full count.

1. From the same tries, you can also make two numbers that look better.
2. Divide by all thirty tries, and you get two thousand five hundred.
3. But then a wrong answer counts like a right one.
4. Or leave out the failed tries, and you get two thousand three hundred.
5. But then you forget the cards in the bin.
6. Only the full count shows the price of a right answer.

### 9. Each call reads everything again

**Picture:** Three glass trays, one for each call. Each one holds the same large block, the help pages, and one block of data more.

1. Why does one answer need so many tokens?
2. For one question, the app calls the model more than once.
3. The first call reads the question and all the help pages of the company.
4. Then the app looks up the payment, and the second call reads everything again, with this data.
5. The third call reads everything one more time.
6. So each page in the prompt costs you three times.

### 10. Take the pages out

**Picture:** Two trays: with the pages 22 right, without them 21. Two bars: 3,403 and 1,385 tokens.

1. These three questions do not need the help pages, so Olivia takes them out.
2. She runs the same thirty tries again.
3. The small model gets twenty-one right, so nearly nothing is lost.
4. But one right answer now costs less than half of the tokens.
5. Test after each cut, because another question can need one of the pages.

### 11. Now the large model

**Picture:** Two rows of ten blocks: the messy question on the small and on the large model. Under them two bars: 13,320 and 3,462 tokens.

1. Now the large model gets the same questions, also without the pages.
2. Both models get the simple question right each time.
3. The messy question is different: now the small model is right in one or two of ten.
4. So one right answer costs it about thirteen thousand tokens.
5. The large model is right in six of ten, and it needs only three thousand five hundred.
6. Counted in tokens, the small model loses, like the old printer.

### 12. Four times or twenty times

**Picture:** A scale out of blocks: four times the tokens on one side, twenty times the price on the other.

1. But the company pays in dollars, and not in tokens.
2. On the messy question, the small model needs four times the tokens.
3. With our example prices, each token of the large model costs twenty times as much.
4. Four is less than twenty, so in dollars the small model wins, unlike the old printer.
5. But this is only the price of the tokens.
6. The customer gets eight or nine wrong answers of ten, and each one can cost you a call to support.

### 13. The table in the pull request

**Picture:** The pull request again, with a table of real numbers and the decision: a router.

1. Olivia puts a small table into the pull request, and now the team can decide.
2. For simple questions, the small model is right each time, so it can do them.
3. For messy questions, the large model stays, because a wrong answer costs more than tokens.
4. So it is not one model or the other: a router looks at each question, and sends it to one.
5. She runs the whole test three times, and writes down the lowest and the highest number.

### 14. When do you need this number?

**Picture:** Three places. Then three questions from top to bottom.

1. You need this number before you change a model, a prompt, or the documents in it.
2. Three questions help you to start.
3. Can code see if an answer is right?
4. Then write the check first, and test with real questions.
5. Do you pay for each token?
6. Then compare in dollars, with the prices of today.
7. Can a wrong answer harm somebody?
8. Then the right answers come first, and the price comes second.

### 15. Dos and don'ts

**Picture:** Two columns.

1. Some habits keep this number honest.
2. Count each try, also the failed ones.
3. Look at each kind of question alone.
4. Run the test three times.
5. Read the failed answers, because a check can be too strict.
6. Do not compare only the price of a token.
7. Do not leave out the failed tries.
8. Do not trust one single run.
9. And do not cut the prompt without a new test.

### 16. The whole picture, and your turn

**Picture:** The scale of the opening one more time: all tries on the left side, the right answers on the right side. Then three steps.

1. Look at the cheap model one more time.
2. All tries go into the count, the right ones and the wrong ones.
3. Divide by the right ones, and you know the price.
4. Then look at the harm of a wrong answer, and choose the model.
5. Your turn: take three questions of your own app, and write a check for each one.
6. Run each question ten times, and add up all the tokens.
7. Then change one thing, and compare the two numbers.

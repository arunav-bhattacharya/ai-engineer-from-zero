# Hide the number before the copy: storyboard

**Claim:** Hide the number before the first copy, because each later copy keeps it.

**The idea:** Zoe types her card number into a support chat. The team hides it on the screen, but the prompt, the log and the trace already have the full number. Her friend Carl makes the same mistake with his bank statement: he makes five copies for five landlords, and then he covers the account number. Zoe covers the number first and then copies. So the app masks the message at its entry, before the first copy.

| Real thing | In the story |
|---|---|
| The card number | The account number on the statement |
| The mask at the entry of the app | The black pen before the copy machine |
| The prompt, the log and the trace | The five copies |
| The last four digits | The end of the number that stays visible |
| A mask that is only on the screen | Carl, who covers his page after the copies |
| A tool that turns a token into the number | The key of the drawer with the original statement |

## Where the comparison stops

1. Zoe sees each copy that she makes. An app makes copies that nobody sees, such as a log line. Step 2 shows them, and step 17 says to search for them.
2. Zoe sees each number on the page and knows what it is. The code knows only the forms that it was written for: steps 11 to 13.
3. The card numbers are public test numbers. The account numbers, the names and the messages are examples that we wrote. The counts are real runs of qwen3.5:4b with pii.py and tracer.py of the lesson.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Hidden on the screen | Software | 27 s |
| 2 | One message, many copies | Software | 36 s |
| 3 | Carl copies first | 3D | 30 s |
| 4 | The pen came too late | Both | 26 s |
| 5 | Zoe covers first | 3D | 28 s |
| 6 | Mask at the entry | Both | 30 s |
| 7 | Four steps in code | Software | 28 s |
| 8 | Count again | Software | 30 s |
| 9 | Hidden or removed | Software | 29 s |
| 10 | Two copies, one number | Both | 37 s |
| 11 | Too much black | Both | 26 s |
| 12 | The last digit is a check | Software | 32 s |
| 13 | What the check cannot do | Software | 32 s |
| 14 | Mask first, then cut | Software | 27 s |
| 15 | The key to the full number | Both | 35 s |
| 16 | What others keep | Both | 29 s |
| 17 | Try it | Both | 32 s |

Total: about 8:34.

### 1. Hidden on the screen

**Picture:** Zoe beside the support chat with her full card number and the answer of the model. At the right the screen of a support worker, with only the last four digits.

1. Zoe pays her bills with an app, and this month it charged her card twice.
2. She asks in the support chat, and she types her full card number.
3. A model writes the answer, and a support worker can read the chat too.
4. On the screen of the worker, the app shows only the last four digits.
5. The team says: the number is hidden, so it is safe.
6. But where is the full number now?

### 2. One message, many copies

**Picture:** The message at the left. The prompt, the log, the trace and the answer come one after the other, each with the full number. Then the count.

1. We built such an app on our computer, and we followed the message.
2. First, the app puts the message into the prompt: the text that goes to the model.
3. Next, it writes the message and the answer into a log: a file about each chat.
4. It also saves a trace: a record of each step in the app.
5. And the model can repeat the number in its answer, as it did here.
6. So we counted: one in the prompt, two in the log, four in the trace, and one in the answer.
7. The app hid the number only on the screen.

### 3. Carl copies first

**Picture:** The copy shop with Zoe and Carl. At the right the bank statement of Carl and five small copies that go to the landlords. Then the black line on his page only.

1. At the same time, Zoe and her friend Carl look for a flat together.
2. They ask for five flats, and each landlord wants to see that they can pay.
3. So Carl prints his bank statement, and he makes five copies in a copy shop.
4. He sends them to the five landlords.
5. Then Zoe asks him: did you cover your account number?
6. Carl takes a black pen, and he covers the number on his page.
7. But the five landlords already have the full number.

### 4. The pen came too late

**Picture:** Three pairs in rows: the message and the statement, the copies of the app and the five copies, the clean screen and the page with the black line. Then the claim.

1. The app and Carl made the same mistake.
2. The message of Zoe is like the bank statement of Carl.
3. The prompt, the log and the trace are like his five copies.
4. And the clean screen is like his own page with the black line.
5. The page looks safe, but the pen did not change the copies.
6. So hide the number before the first copy, because each later copy keeps it.

### 5. Zoe covers first

**Picture:** The copy shop with Zoe at the copy machine. At the right her statement close up: the pen covers the number, the last four digits stay. Then five clean copies.

1. Zoe prints her bank statement too, but she takes the pen first.
2. A landlord needs her name and her income, but he does not need the account number.
3. So she covers it, and she leaves only the last four digits.
4. Zoe has two accounts, and these digits show her which account it is.
5. Then she makes five copies, and each copy has the black line.
6. She used the pen one time, and all five copies are safe.

### 6. Mask at the entry

**Picture:** The message goes through the entry of the app. The mask changes the number. Then the prompt, the log and the trace get the masked text. Below each part its partner in the copy shop.

1. In the app, the right place is the entry: the first code that gets the message.
2. Here, the code replaces the card number with a short text that has the last four digits.
3. This is the mask, and it does the work of the black pen.
4. After the mask, the app makes its copies, as the copy machine does.
5. So the prompt, the log and the trace get only the masked text.
6. The model can explain a double charge without the card number.

### 7. Four steps in code

**Picture:** The function safe_chat as short real code. At the right what each step has: the masked message, the prompt, the masked answer, the log line.

1. In the code, this is one function with four steps.
2. First, it masks the message of the user, before other code can read it.
3. Only the masked text goes to the model.
4. The answer gets a mask too, because a model can also write a card number.
5. At the end, the function writes the two masked texts into the log.
6. If a developer moves the log line to the top, the full number is in the file again.

### 8. Count again

**Picture:** Two groups of rows with ten squares: the mask only on the screen, and the mask at the entry. At the right the real answer to the masked question.

1. We asked the question of Zoe ten times in each version of the app.
2. With the mask only on the screen, all ten prompts, logs and traces had the full number.
3. In two of the ten answers, the model repeated it.
4. With the mask at the entry, the number was in none of these places.
5. And the answer still helps: it tells Zoe to look at her payments in the app.
6. The support worker still knows the card, because the last four digits are there.

### 9. Hidden or removed

**Picture:** Two columns. Left masking: a screen with hidden digits and a database with all digits. Right truncation: a stored copy where the digits are gone. Below sixteen places for digits and what can stay.

1. How many digits can stay?
2. An app can hide digits on a screen, and still have the full number in a database.
3. The name for this is masking.
4. An app can also remove digits from the stored copy, and then nobody can bring them back.
5. The name for this is truncation.
6. The payment industry has a rule: of sixteen digits, a stored copy keeps twelve at most.
7. A model needs less, because the last four digits are enough.

### 10. Two copies, one number

**Picture:** Above Carl and two pages of his statement: on one the start is covered, on the other one the end. Below two stored forms of one card number, and the sixteen digits together.

1. Two safe copies can still make a problem.
2. Carl sends a landlord a page, and he covers the start of the number.
3. One week later, he sends a second page, and there he covers the end.
4. The landlord puts the two pages together, and he can read the full number.
5. Two systems can do the same: one keeps the first eight digits and the last four.
6. The other one keeps the first six, and the digits from nine to twelve.
7. Each copy follows the rule, but together they show all sixteen digits.
8. So use one form of the number in all places.

### 11. Too much black

**Picture:** Carl with a page where all numbers are black, and the landlord who gives it back. At the right the support chat with an order number, and the screen of the worker without it.

1. Now the app must know which numbers it has to hide.
2. This time Carl is careful, and he covers all the numbers on his page.
3. The landlord sends it back, because he cannot see the income.
4. An app can make the same mistake.
5. Zoe asks about a late order, and the order number has sixteen digits too.
6. If the app hides each long number, the support worker cannot find the order.

### 12. The last digit is a check

**Picture:** The card number as sixteen digits. Below the doubled digits and the sum of thirty. Then the order number with the sum of sixty-four.

1. A card number has a check inside: its last digit comes from the other digits.
2. The name is Luhn check, after the man who invented it.
3. Start at the right, and double every second digit.
4. If a result is more than nine, subtract nine, and then add all the digits.
5. For the card of Zoe, the sum is thirty.
6. It ends in zero, so the number passes, and the code hides it.
7. For the order, the sum is sixty-four, so the code does not change the number.

### 13. What the check cannot do

**Picture:** At the left ten squares, one of them passes. At the right four texts that went through the code, and what came out.

1. We tested one hundred thousand random numbers, and about one in ten passed the check.
2. So the code still hides some order numbers, but far fewer than before.
3. And a number that passes is not always a real card.
4. The code also misses some card numbers.
5. We typed one with dots and one in words, and the code did not change them.
6. It does not find names and addresses, because they have no check digit.
7. So test the mask with your own examples, and count what it misses.

### 14. Mask first, then cut

**Picture:** A long message with a cut line through the card number. Below two orders of the work: cut and then mask, mask and then cut, each with the real end of the saved text.

1. The order of the work is also important in the trace.
2. Our trace keeps only the first three hundred characters of a text.
3. In this long message, the cut goes through the card number.
4. If the mask comes after the cut, it sees only a part of the number.
5. It does not find a card there, so fourteen digits stay in the trace.
6. If the mask comes first, only the last four digits can stay.

### 15. The key to the full number

**Picture:** At the left Zoe at home with a drawer. At the right the vault, the app with its token, and the agent with a tool that gives the number back.

1. The payment system still needs the full number, so one place must keep it.
2. This place is the vault: a database with a lock, and very few programs can open it.
3. The app gets only a token: a random code in place of the number.
4. Zoe does the same at home: the original statement is in a locked drawer.
5. Each person with the key can read it.
6. Some agents have a tool that is such a key: it changes the token into the number.
7. Then the agent can read card data, so do not give it this tool.

### 16. What others keep

**Picture:** Three rows. A landlord with the copy, the provider of the model with its rules, and the chat with a notice that it is an AI.

1. Zoe also asks each landlord how long he keeps her copy.
2. Ask the provider of your model the same question.
3. The provider of Claude, for example, can keep a chat for two years if a safety check marks it.
4. Our app sends a chat with a card number only to a local model.
5. So this chat never leaves the computer.
6. The law has rules too: in the EU, a chatbot must tell people that it is not a person.

### 17. Try it

**Picture:** A list with things to do. At the right the new flat with Zoe and Carl, and the copies of the other landlords. Then the claim.

1. Send a public test card number to your own app.
2. Then search for it in each place that saves text: logs, traces and test data.
3. Send an order number too, and check that you can still read it.
4. Delete the old logs, because they still have the full numbers.
5. In the end, one landlord said yes, and Zoe and Carl got the flat.
6. The other four still have a copy from Zoe, but not her account number.
7. Hide the number before the first copy, because each later copy keeps it.

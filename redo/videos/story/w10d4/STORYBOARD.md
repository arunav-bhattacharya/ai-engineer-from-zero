# PII and privacy: storyboard

**Claim:** A mask on the screen comes too late, because the app already copied the number; hide it one time at the entry, before the prompt, the log and the trace.

**The idea:** The support screen hides a card number, but one message left eight full copies in the app. Victor finds them, puts one mask at the entry, uses the Luhn check to tell a card from an order number, and closes two ways back: a cut before the mask, and a tool that opens the vault. The comparison comes one time: a pen and a copy machine.

| Real thing | In the story |
|---|---|
| The card number | The account number on the statement |
| Prompt, log, trace | The five copies |
| The clean screen | The page of Carl |
| The mask at the entry | The pen of Zoe, before the copies |

## Where the comparison stops

1. The copy shop is in step 3, and step 4 gives each part its place. All other steps show software.
2. Zoe sees each copy that she makes. An app makes copies that nobody sees, such as a log line.
3. The company is the story. The card number is a public test number. The counts come from real runs on our computer (qwen3.5:4b, w10/pii.py, w10/safe_chat.py).

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Eight copies of one number |  | 38 s |
| 2 | Where the copies come from |  | 34 s |
| 3 | A pen and a copy machine |  | 29 s |
| 4 | What each part means |  | 21 s |
| 5 | One mask at the entry |  | 26 s |
| 6 | Four steps in code |  | 29 s |
| 7 | Ten messages, two versions |  | 25 s |
| 8 | Which numbers are cards? |  | 25 s |
| 9 | The last digit is a check |  | 31 s |
| 10 | What the check cannot do |  | 29 s |
| 11 | Mask first, then cut |  | 29 s |
| 12 | The key to the vault |  | 30 s |
| 13 | What do you have to hide? |  | 32 s |
| 14 | Dos and don’ts |  | 39 s |
| 15 | The whole picture, and your turn |  | 32 s |

Total: about 7:29.

### 1. Eight copies of one number

**Picture:** A customer with a phone. At the right, a machine: the app. The card number goes in as a solid block, and eight copies come out in a fan. A dark cover drops only on the first one, the screen. The others stay readable and turn to clay. At the name of the topic, the cover comes down before the machine, and all the copies are covered.

1. A customer types a full card number into the chat of your app.
2. The support screen hides the number, so your team thinks that it is safe.
3. But before that, the app made copies: in the prompt, in the log and in the trace.
4. In our test, one message left eight full copies, and no person had planned them.
5. Now one lost log file is enough, and a stranger has the card number.
6. The cure is a PII mask: it hides personal data, such as this number, before the first copy.
7. In this video, you find all the copies, hide the right numbers, and close the ways back.

### 2. Where the copies come from

**Picture:** Victor at the left. The path of one message through the app, with a counter at each place.

1. Victor is a developer, and he follows one message through this app.
2. First, the app puts the message into the prompt, the text for the model, and this is copy one.
3. Then it writes a log, a file about each chat, and there he finds the number two times.
4. The trace is a record of each step in the app, and it has the number four times.
5. And in this chat, the model repeated the number in its answer, so that makes eight.
6. The screen is the last place, and only there somebody thought about the number.

### 3. A pen and a copy machine

**Picture:** A copy shop: Carl with his bank statement, five copies, and a black pen.

1. Carl looks for a flat, and five landlords want to see his bank statement.
2. He makes five copies first, and he sends them away.
3. Then he takes a black pen, and he covers the account number on his own page.
4. His page looks safe, but the five landlords can still read the number.
5. His friend Zoe takes the pen first, and then she makes her five copies.
6. She used the pen only one time, and all five copies are safe.

### 4. What each part means

**Picture:** A table with four rows: in the copy shop, in your app.

1. The account number is the card number in the message.
2. The five copies are the prompt, the log, the trace and each other place that saves text.
3. The page of Carl is the clean screen, and it changes nothing for the copies.
4. The pen of Zoe is the mask at the entry, the first code that gets the message.

### 5. One mask at the entry

**Picture:** A track of solid blocks: message, mask, then prompt, log and trace. Behind the mask, each block shows only the last four digits.

1. So Victor puts the mask at the entry of the app, before all other code.
2. There, a short text replaces the full number: the word card, and the last four digits.
3. Now the app makes its copies, and each copy gets only this short text.
4. The support worker still knows the card, because the last four digits are there.
5. And the model can still help, because it does not need the full number.

### 6. Four steps in code

**Picture:** The editor with the real function, line by line.

1. In the code, this is one function with four steps.
2. First, it masks the message, before other code can read it.
3. Then it sends only the masked text to the model.
4. It masks the answer too, because a model can also write a card number.
5. At the end, it writes the log, with the masked texts and the number of masked cards.
6. If somebody moves the log line to the top, the full number is back in the file.

### 7. Ten messages, two versions

**Picture:** Two rows of glass trays: mask on the screen, mask at the entry. Prompt, log, trace and answer, with ten tiles each.

1. Victor sends the same question ten times to each version of the app.
2. In the old version, all ten prompts, all ten logs and all ten traces have the full number.
3. In two of the ten answers, the model repeats it.
4. In the new version, the number is in none of these places.
5. And the answers are still useful, because the question is about a payment, not about digits.

### 8. Which numbers are cards?

**Picture:** A chat with a card number and an order number. Both have sixteen digits. The simple rule hides both, and the support worker cannot find the order.

1. Now the mask must know which numbers it has to hide.
2. A simple rule is: hide each number with sixteen digits.
3. But the next customer asks about a late order, and this order number has sixteen digits too.
4. The simple rule hides it, and the support worker cannot find the order.
5. Such a mistake is a false alarm, and with many of them, somebody turns the mask off.

### 9. The last digit is a check

**Picture:** The digits of a card as solid blocks. Every second one is doubled, and the sum appears. Under it, the order number.

1. A card number has a check inside, because its last digit comes from the other digits.
2. The check has the name of the man who invented it: the Luhn check.
3. You start at the right, and you double every second digit.
4. If a result is more than nine, you subtract nine, and then you add up all the digits.
5. For our card, the sum is thirty, and it ends in zero, so the code hides the number.
6. For the order, the sum is sixty-four, so the number stays readable.

### 10. What the check cannot do

**Picture:** One hundred thousand random numbers as a bar: one tenth passes. Then three texts that the code does not change.

1. The check is not perfect, so Victor tests it.
2. He takes one hundred thousand random numbers, and about one in ten passes the check.
3. So the code still hides some order numbers, but far fewer than before.
4. It also misses some card numbers: one had dots between the digits, and one was in words.
5. And it finds no names and no addresses, because they have no check digit.
6. So test the mask with texts of your own, and count what it misses.

### 11. Mask first, then cut

**Picture:** A row of digit blocks and a blade: the cut goes through the card number. The mask after the cut sees only fourteen digits and does nothing. Then the other order.

1. The number can also come back, and the first way is a cut.
2. To save space, the trace keeps only the first three hundred characters of a text.
3. In one long message, this cut goes through the card number.
4. If the mask comes after the cut, it sees only fourteen digits, and that is no card.
5. So these fourteen digits stay in the trace, and anyone can read them.
6. If the mask comes first, only the last four digits can be left.

### 12. The key to the vault

**Picture:** A solid vault with the full number. A token goes to the app. An agent with a key opens the vault.

1. The second way back is a tool.
2. The payment system still needs the full number, so it keeps it in a vault, a locked database.
3. The app gets only a random code for it, and this code is a token.
4. A token from the vault is safe, because without the vault it says nothing.
5. But some agents have a tool that changes the token back into the number.
6. This tool is the key to the vault, so do not give it to an agent.

### 13. What do you have to hide?

**Picture:** Three questions with an answer.

1. What do you have to hide in your app? Ask three questions about each text.
2. Can the text have a card number, an account number or an email address?
3. Then mask it at the entry, before the first copy.
4. Does somebody really need the full number?
5. Then keep it in one vault, and give the app only a token.
6. Does the text go to another company, such as the provider of a model?
7. Then ask how long this company keeps your texts, or use a local model for them.

### 14. Dos and don’ts

**Picture:** Two columns, each line with its reason.

1. Four things help.
2. Search all your files for a test card number, because you do not know each copy.
3. Mask the answer too, because a model can repeat what it read.
4. Use one short form in all places, because two different halves make a full number.
5. Delete the old logs, because the new mask does not change them.
6. And do not do these three things.
7. Do not hide the number only on the screen, because the copies are already there.
8. Do not cut a text before the mask, because the mask cannot find half a number.
9. Do not hide each long number, because people still need their order numbers.

### 15. The whole picture, and your turn

**Picture:** The full path as solid blocks: message, mask, prompt, log, trace, answer, and the vault apart. Under it, one task for the project of the viewer.

1. Look at the message one more time.
2. The mask stands at the entry, and it hides only the numbers that pass the check.
3. The prompt, the log, the trace and the answer get the last four digits.
4. The full number is only in the vault, and no agent has the key.
5. Now send a public test card number to an app of your own.
6. Search for it in the logs, in the traces and in your test data.
7. Each file that you find is one more copy to clean.

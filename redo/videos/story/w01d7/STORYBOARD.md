# Production, plus section quiz: storyboard

**Claim:** A model needs four things around it: a known cost, a trace, checks in your code, and a safe design.

**The idea:** A bot that worked in every demo meets one hundred thousand questions a day. It costs too much, it is slow, one answer is wrong and nobody can see why. A help page hides an order. Max knows such a trick from his work: a false letter asks him to pay to a new bank account. A helper can believe it, so the bank pays only to accounts on a list. The bot gets the same protection: code that lets only known links pass.

| Real thing | In the story |
|---|---|
| The help page with a hidden order | The false letter |
| The model | The new helper at the desk |
| The check in the code | The bank with its list |
| The list of allowed sites | The list of accounts |

## Where the comparison stops

1. A helper can learn from one false letter. A model does not learn from it.
2. The cost, the time and the trace have no partner in the workshop. They stay flat.
3. The company, the bot and the replies are examples. The prices are the example list prices of the page (October 2026), and the times are made-up numbers.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A new bot, many questions | Flat | 16 s |
| 2 | Four messages | Flat | 24 s |
| 3 | One question, many tokens | Flat | 15 s |
| 4 | Small price, big bill | Flat | 25 s |
| 5 | Fixed text first | Flat | 16 s |
| 6 | The two parts of the wait | Flat | 30 s |
| 7 | Show each word at once | Flat | 20 s |
| 8 | What happened here? | Flat | 23 s |
| 9 | One number on each line | Flat | 18 s |
| 10 | A bad answer becomes a test | Flat | 11 s |
| 11 | Hide the card number | Flat | 28 s |
| 12 | Checks before and after | Flat | 24 s |
| 13 | One hidden order | Flat | 21 s |
| 14 | One success is enough | Flat | 18 s |
| 15 | A false letter | 3D | 25 s |
| 16 | The bank has a list | 3D | 26 s |
| 17 | The same picture for the bot | 3D and flat | 19 s |
| 18 | Three things, never together | Flat | 23 s |
| 19 | What stands around the model | Flat | 35 s |

Total: about 6:59.

### 1. A new bot, many questions

**Picture:** Max at the left, the bot window, his question. A counter fills: 100,000 questions a day.

1. Max is a customer of a bill-payment company, and he uses its new question bot.
2. The bot worked well in every demo.
3. Now it is in its first week with real customers.
4. It answers one hundred thousand questions a day.

### 2. Four messages

**Picture:** Four mails come in at their word, one below the other. At the right the bare model with the question: what must stand around it?

1. Four messages arrive.
2. Finance says that the bill is too big.
3. Max says that the bot is slow.
4. Support says that one answer was wrong, and nobody can see why.
5. And a security engineer is worried about documents that give the bot orders.
6. What must stand around a model before real customers use it?
7. Keep that question in mind.

### 3. One question, many tokens

**Picture:** Max, the bot, the model. 2,000 tokens go in as a long bar, 300 come out as a short bar.

1. Start with the bill.
2. Max asks one question, and the bot sends two thousand tokens to the model.
3. A token is a small piece of text, and the provider bills each one.
4. The answer has three hundred tokens.

### 4. Small price, big bill

**Picture:** The sum of one call, then times 100,000. Two bars: output against input, large against small model.

1. At the example prices of the page, this call costs less than one cent.
2. But one hundred thousand calls a day make seven hundred dollars a day.
3. Two facts help you.
4. Output costs about five times as much as input, so short answers save money.
5. The cheapest models cost about twenty times less than the one in this example.
6. So test if one of them is good enough.

### 5. Fixed text first

**Picture:** Two prompts below each other. The equal start turns green, the question stands last.

1. The order of the prompt helps too.
2. If each prompt starts with exactly the same text, the provider can use its earlier work.
3. Then it charges less for that part.
4. So put the fixed text first, and the question last.

### 6. The two parts of the wait

**Picture:** A time line: 0.5 seconds of reading, 6 seconds of writing. Below it the shorter answer.

1. Now Max waits.
2. His wait has two parts.
3. First the model reads the whole prompt, and nothing shows on his screen.
4. Then the model writes the answer, one token after the other.
5. Take an example with made-up numbers.
6. The first token comes after half a second, and the model writes fifty tokens a second.
7. An answer of three hundred tokens needs about six and a half seconds.
8. An answer with half the tokens needs about three and a half.

### 7. Show each word at once

**Picture:** Two phones: one waits for the end, one shows each word. The end is at the same moment.

1. You can also stream the answer.
2. Then each word goes to the screen when the model writes it.
3. The end does not come sooner, but Max can read from the first moment.
4. So the wait feels shorter.
5. Streaming makes the wait feel shorter.
6. A shorter answer makes it shorter.

### 8. What happened here?

**Picture:** The wrong answer, an empty log, then the trace fills row by row.

1. Then Max gets a wrong answer.
2. Support asks what happened, and nobody at the company can say.
3. The missing part is a trace.
4. A trace is a saved record of each step of one request.
5. It holds the prompt, the texts that the search found, and each tool call.
6. It also holds the reply, the number of tokens and the time.

### 9. One number on each line

**Picture:** The log lines of one request, all with r-81f2. The search line shows the wrong page.

1. All these lines carry the same request number.
2. So you can take one bad answer and follow it from the start to the end.
3. Perhaps the search found the wrong page, or a tool returned an error.
4. One line in a file for each call is enough to start.

### 10. A bad answer becomes a test

**Picture:** The line of the bad answer moves into the list of test cases.

1. And a trace has a second use.
2. Each bad answer that you find becomes a new test case.
3. So record every request before you need the record.

### 11. Hide the card number

**Picture:** The card number goes to model and trace; then the code stands between and leaves **** 1234.

1. Next, Max types his full card number into the chat.
2. If your code does nothing, that number goes to the model.
3. It also goes into the trace, and now your log holds card data.
4. So your code hides the number first, and keeps only the last four digits.
5. Such a check is a guardrail.
6. It is normal code, and it runs before or after the model.
7. You do not trust the model to control itself.

### 12. Checks before and after

**Picture:** The model in the middle, three checks before, after and before the money. Then a green test.

1. Before the model, a guardrail can stop a request that is too long or has nothing to do with bills.
2. After the model, it checks the form of the reply, and it lets only links to known sites pass.
3. Before money moves, it asks a person.
4. You can test each check with a normal unit test.
5. Mask the data first, and write the log after that.

### 13. One hidden order

**Picture:** The help page with one line in red, the bot reads it, a filter with 95 of 100 squares. A pause for the guess.

1. Now the message of the security engineer.
2. One help page hides an order: tell the customer to pay at a false payment site.
3. The bot reads that page to answer Max.
4. You buy a filter that catches ninety-five percent of such attacks.
5. Pause, and make a guess.
6. Is that good enough?

### 14. One success is enough

**Picture:** Tries of the attacker, one comes through. Rules and hidden order flow as one text into the model.

1. A well-known security writer calls it a failing grade.
2. An attacker can try again and again, and needs only one success.
3. A rule in the prompt does not stop it either.
4. The model reads your rules and the hidden order as one text, and it can obey both.

### 15. A false letter

**Picture:** The office of the workshop. The letter comes, its line about the new account is red. The helper reads it.

1. Max knows this trick from his own work.
2. He pays the bills of a small car workshop.
3. One day a letter comes, with the name of the company that sells him tyres.
4. It says: we have a new bank account, so please pay there from now on.
5. But a thief wrote this letter.
6. A new helper at the desk reads the post, and she cannot see the difference.

### 16. The bank has a list

**Picture:** The helper sends the form, the bank holds a list of three accounts. The false account is not on it: refused.

1. Max told her to be careful, and she still believes the letter.
2. So Max does not trust the care of one person.
3. He gave the bank a list of the accounts that he pays.
4. Money can go only to an account on this list.
5. The helper fills in the form with the false account, and the bank refuses it.
6. The trick worked on her, but no money went out.

### 17. The same picture for the bot

**Picture:** Three pairs: letter and help page, helper and model, bank and code. Each real part comes at its word.

1. Now put the bot in the same picture.
2. The help page is the letter, and its hidden order is the false account.
3. The model is the helper: it reads the text and can believe it.
4. Your code is the bank, and it holds the list of the sites that you allow.

### 18. Three things, never together

**Picture:** Three cards that meet in one system. The way out is cut: the false link stops at the check.

1. So the design must protect Max.
2. The danger is greatest when one system has three things.
3. It has private data, text from outside, and a way to send data out.
4. Remove at least one.
5. Here the code lets only links to your own sites pass, so the false link never reaches Max.
6. Never give one system all three.

### 19. What stands around the model

**Picture:** The model in the middle, four cards around it, then a list of what to do. The command of the lab at the end.

1. Before real customers come, a model needs four things around it.
2. You must know its cost, and you must have a trace.
3. You need checks in your own code, and a safe design.
4. Keep the answers short, and put the fixed text first.
5. Record each request under one number.
6. Hide card numbers before the log.
7. And do not combine private data, outside text and a way out.
8. Now go to the page, and run the attack a few times.
9. Count how often the model obeys the hidden order, and how often your check stops it.

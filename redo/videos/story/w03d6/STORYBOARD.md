# Cost, latency, caching: storyboard

**Claim:** You pay for each token that the model reads and writes. Keep the start of the text the same, and the server does not read it again at the full price.

**The idea:** Kate builds the support chat for the tea shop of her family. The usage page shows four times the plan, because each question sends the full chat again. The cash book of the shop shows how finished work is kept, one time, near the start. Then the story is only her work: print the usage of each call, find the time in the first line of the prompt, move it to the end, and see the cache work.

| Real thing | In the story |
|---|---|
| The model on the server | The bookkeeper |
| The text of the prompt, from the start to the end | The lines of the cash book, from top to bottom |
| The prompt cache | The balances that are already in the book |
| The new question, last in the prompt | The new sale, on the last line |
| A small change at the start, such as the time | The new amount in line one |
| The invoice | The hours that the bookkeeper bills |

## Where the comparison stops

1. The balances stay in the book for years, but a prompt cache lives only some minutes. Step 16 says it.
2. The usage page and its two amounts are examples. The prices are example prices of October 2026. The outputs of the calls are real runs with qwen3.5:4b.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The same text, read again and again |  | 41 s |
| 2 | The usage page |  | 29 s |
| 3 | You pay for tokens | Flat | 28 s |
| 4 | Each question sends the full chat | Flat | 28 s |
| 5 | The cash book of the shop | Both | 31 s |
| 6 | A mistake in line one | Both | 25 s |
| 7 | How a model reads | Flat | 28 s |
| 8 | The prompt cache | Both | 26 s |
| 9 | Five calls on our computer | Software | 33 s |
| 10 | Print the usage of each call |  | 34 s |
| 11 | The time in the first line |  | 32 s |
| 12 | Move the time to the end |  | 33 s |
| 13 | The price of one chat | Flat | 26 s |
| 14 | What the cache saves | Flat | 25 s |
| 15 | Why the customer waits | Flat | 30 s |
| 16 | Cache, batch, or a small model |  | 39 s |
| 17 | Dos and don’ts |  | 40 s |
| 18 | The whole picture, and your turn |  | 33 s |

Total: about 9:21.

### 1. The same text, read again and again

**Picture:** Kate, a developer, and stairs of blocks. Each column is what the model reads for one question: a copy of the full column before it, and one new block. The first line lies at the bottom of each column and turns clay: read twenty times. The invoice is four times higher than the plan. Then the name: with a cache, only the new block of each column has the full price.

1. Kate has an app with a chat, and an AI model reads the chat and writes the answers.
2. For each new question, the model reads the full chat again, from the first line.
3. After twenty questions, it read the first line twenty times, and Kate paid for each time.
4. At the end of the month, the invoice is four times higher than her plan.
5. And her customers wait, because a long answer takes time too.
6. This is about cost, about latency, which is the wait, and about caching: to keep finished work.
7. You see what you pay for, how a cache cuts the price, and what breaks it.

### 2. The usage page

**Picture:** Kate, the usage page of the company that runs the model, with the plan and the real cost, and a table by day: input tokens and output tokens.

1. Kate is a developer, and she builds the support chat for the tea shop of her family.
2. This morning, she opens the usage page of the company that runs the model.
3. The plan for this month was one hundred dollars, and the page shows four hundred.
4. The number of customers is the same, and the model is the same, but the chats are longer.
5. In the table, one number is very large: the input tokens.

### 3. You pay for tokens

**Picture:** A question goes into the model and an answer comes out, both cut into tokens. The word input at the left, output at the right. Then the two example prices.

1. The company counts tokens: a token is a word or a piece of a word.
2. Input tokens are the ones that the model reads.
3. Output tokens are the ones that the model writes.
4. On one Claude model, one million input tokens cost two dollars, and one million output tokens ten.
5. So one token that it writes costs as much as five that it reads.
6. These are example prices, because prices change.

### 4. Each question sends the full chat

**Picture:** Rows of blocks. Question 1 sends a short row. Question 2 sends the same row and more. The rows grow like stairs, up to question 20.

1. A model does not remember the chat.
2. So with each new question, the program of the shop sends the full chat again.
3. The first question sends one thousand three hundred tokens, with the instructions of the shop.
4. The second one sends one thousand nine hundred, because the first question and its answer go too.
5. Question twenty sends twelve thousand seven hundred.
6. All together, the model reads one hundred forty thousand tokens.

### 5. The cash book of the shop

**Picture:** The tea shop: shelves with tins, the counter, Kate, and a bookkeeper at a small table with an open book. At the right, a page of the book with amounts and balances. A new line at the bottom.

1. In the shop, Kate has a cash book on paper.
2. A bookkeeper writes it for her, and he gets paid by the hour.
3. Each line has an amount and the new balance: the money in the cash box after this line.
4. A new sale of twelve dollars goes on the last line.
5. He takes the last balance, two hundred thirty, and adds twelve.
6. That is one sum, because the balance of all the lines above is already there.

### 6. A mistake in line one

**Picture:** The same page. The amount in line one changes from 100 to 90. One balance after the other turns red and gets a new number, from top to bottom. The clock on the wall moves.

1. One evening, Kate finds a mistake in line one.
2. The day started with ninety dollars, not with one hundred.
3. Now each balance below this line is wrong too.
4. So the bookkeeper must work them all out again, from top to bottom.
5. The change is small, but Kate pays for all these hours.
6. A change in the last line costs almost nothing.

### 7. How a model reads

**Picture:** A row of tokens. Under each token a small box with numbers, filled from left to right. Lines go back only to the tokens before. A new token at the end leaves the others as they are.

1. A model works in the same order, from the first token to the last.
2. For each token, it works out a set of numbers.
3. These numbers depend only on the tokens before, as a balance depends only on the lines above.
4. So when new text comes at the end, all the numbers before it are still right.
5. But if nobody keeps them, the model must work them all out again for each question.

### 8. The prompt cache

**Picture:** The server with a shelf: the numbers of the first tokens go onto it. The next question takes them from there. The name with its two words. An answer with a cross: it is not kept.

1. So the server can keep the numbers for some minutes.
2. This is called a prompt cache.
3. The prompt is all the text that the program sends to the model.
4. A cache keeps finished work, so that nobody must do it again.
5. In the cash book, this is the column with the balances.
6. The cache does not keep answers: the model writes each answer new.

### 9. Five calls on our computer

**Picture:** Five rows, one for each call: a bar for the tokens that the model read new and a bar for the tokens from the cache, with the real numbers. The time at the side.

1. We tried this on our computer, with a small model and a list of two hundred rules.
2. Each call sent the same rules, almost four thousand tokens, and a new question at the end.
3. The first two calls read all of it, and each one took more than four seconds.
4. Call three read only twenty-one new tokens, and the rest came from the cache.
5. It took less than one second.
6. So a cache saves most of the work, if the start of the text is the same.

### 10. Print the usage of each call

**Picture:** The code of the shop with three new lines, and the log with one line for each call.

1. In the app of Kate, the start is the same too. So does her cache work?
2. Each answer of the model has a small part with the name usage, and it holds these numbers.
3. She adds two lines to her program, so that each call writes its usage into the log.
4. Then she asks four questions in the chat, and she looks at the log.
5. The number for the cache is zero, or almost zero, in each line.
6. So the server reads the full text new, each time.

### 11. The time in the first line

**Picture:** The file with the prompt in the editor. Its first line has the time. Then the five calls of our test with the time at the top.

1. So why does the cache not work? Kate opens the file with the prompt.
2. The first line has the time, and this line is different in each call.
3. It is the mistake in line one again: nothing below it can stay.
4. We put the time at the top of our test too.
5. Then each of the five calls read all the tokens, and took about five seconds.
6. A cache only works when the start is exactly the same, letter by letter.

### 12. Move the time to the end

**Picture:** The change as a diff: the time leaves the first line and goes to the end. Then the log of the same four questions, with large numbers for the cache.

1. Kate moves the time from the first line to the last message, next to the new question.
2. Now the text that never changes comes first: the instructions and the long documents.
3. Then comes the chat until now, and the new question goes last.
4. The start that stays the same is called the prefix.
5. She asks the same four questions again, and now the log shows large numbers for the cache.
6. On Claude, the call also needs one setting, cache control. Without it, nothing is kept.

### 13. The price of one chat

**Picture:** Two bars: input 28 cents, output 6 cents. Then two chats side by side: one question for half a cent, twenty questions for 34 cents.

1. Now work out the price of this chat.
2. The model reads for twenty-eight cents, and it writes for only six cents.
3. That is thirty-four cents for one chat.
4. A chat with one question costs about half a cent.
5. So twenty questions do not cost twenty times more, they cost sixty times more.
6. Most of this money pays for text that the model read before.

### 14. What the cache saves

**Picture:** Three prices for one million tokens: normal 2 dollars, write 2.50, read 0.10. Then the chat with 20 questions: 34 cents becomes 10 cents.

1. The company also has a price for the cache.
2. To write into it costs a little more than normal input: two dollars fifty, and not two dollars.
3. To read from it costs only ten cents.
4. So the input of the long chat falls from twenty-eight cents to less than five.
5. With the answers, the chat costs about ten cents, and not thirty-four.

### 15. Why the customer waits

**Picture:** Two bars with real times: 3,996 tokens read in 4.6 seconds, 249 tokens written in 3.5 seconds. Then a short answer next to a long one, and the hidden tokens of a model that thinks.

1. The customers also have to wait for the answer.
2. Our small model read about four thousand tokens in less than five seconds.
3. But it needed three and a half seconds to write only two hundred forty-nine, one after the other.
4. So one written token took as long as twelve that it read.
5. Some models also think before they answer, and these hidden tokens are output too.
6. So ask for a short answer, for example two sentences.

### 16. Cache, batch, or a small model

**Picture:** Three questions from top to bottom, each with the best choice at the right.

1. When do you use which one? First: do many calls start with the same long text?
2. Then use the cache, but on Claude it often lives for only five minutes after its last use.
3. Second: does nobody wait for the answer, for example at night?
4. Then send all the calls as one batch: it can take a day, and it costs half the price.
5. Third: is the work easy, for example a label for a message?
6. Then try a small model, because it can cost twenty times less.
7. And if your prompts are short and your chats are few, change nothing.

### 17. Dos and don’ts

**Picture:** Two columns: four things to do and three things not to do, each with its reason.

1. Do write the usage of each call into your log, because the invoice comes too late.
2. Do put the text that never changes first.
3. Do ask for a short answer, because each written token costs more and takes longer.
4. Do look at the price for a full chat, and not for one question.
5. Do not put a time, a name or a number of a request into the first line.
6. Do not change old messages in the chat, because all the text after the change is read new.
7. And do not trust a cache that you did not measure, because it fails with no error.

### 18. The whole picture, and your turn

**Picture:** The way of one call: the prompt in its order, the cache, the model, the answer, and the usage in the log. Then three things to do.

1. So this is one call: the part that stays the same comes from the cache.
2. The model reads only the new text at the full price, and then it writes the answer.
3. The usage goes into your log, and it shows if the cache works.
4. Now open your own program, and look at the first line of the prompt.
5. If a date or a name changes there, move it to the end.
6. Then ask two questions, and see if the number for the cache goes up.

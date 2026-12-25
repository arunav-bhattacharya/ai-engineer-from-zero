# Cost, latency, caching: storyboard

**Claim:** You pay for each token that the model reads and writes. Keep the start of the text the same, and the server does not read it again at the full price.

**The idea:** The support chat of Kate's tea shop costs four times her estimate, because each new question sends the full chat again. In the shop, a bookkeeper keeps a paper cash book. A new sale needs one sum, but a change in line one means that each balance below it must be worked out again. A prompt cache works in the same way.

| Real thing | In the story |
|---|---|
| The model on the server | The bookkeeper |
| The text of the prompt, from the start to the end | The lines of the cash book, from top to bottom |
| The prompt cache | The balances that are already in the book |
| The new question, last in the prompt | The new sale, on the last line |
| A small change at the start, such as the time | The new amount in line one |
| The invoice | The hours that the bookkeeper bills |

## Where the comparison stops

1. The balances stay in the book for years, but a prompt cache lives only some minutes. Step 13 says it.
2. The wait and the batch have no partner in the cash book, so steps 14 and 15 are flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Four times the estimate | Software | 26 s |
| 2 | You pay for tokens | Flat | 27 s |
| 3 | Each question sends the full chat | Flat | 26 s |
| 4 | The price of one chat | Flat | 24 s |
| 5 | The cash book of the shop | Both | 28 s |
| 6 | A mistake in line one | Both | 23 s |
| 7 | How a model reads | Flat | 26 s |
| 8 | The prompt cache | Both | 24 s |
| 9 | Five calls on our computer | Software | 30 s |
| 10 | What the cache saves | Flat | 23 s |
| 11 | The time in the first line | Both | 29 s |
| 12 | What goes first, what goes last | Flat | 27 s |
| 13 | A cache has a short life | Both | 25 s |
| 14 | Why the customer waits | Flat | 28 s |
| 15 | Work that can wait | Flat | 27 s |
| 16 | Look at your first line | Both | 30 s |

Total: about 7:03.

### 1. Four times the estimate

**Picture:** Kate with her phone. The page of her tea shop with a support chat, the model at the side. Then the invoice with the estimate and the real amount as two bars.

1. Kate has a small tea shop, with a web page and a support chat.
2. A model writes the answers, and Kate pays the company that runs the model.
3. After the first month, the invoice is four times her estimate.
4. The number of customers is the same, and the model is the same.
5. Only one thing is different: the chats are longer.
6. So why does a longer chat cost so much more?

### 2. You pay for tokens

**Picture:** A question goes into the model and an answer comes out, both cut into tokens. The word input at the left, output at the right. Then the two example prices.

1. The company counts tokens: a token is a word or a piece of a word.
2. Input tokens are the ones that the model reads.
3. Output tokens are the ones that the model writes.
4. On one Claude model, a million input tokens cost two dollars, and a million output tokens cost ten.
5. So one token that it writes costs as much as five that it reads.
6. These are example prices, because prices change.

### 3. Each question sends the full chat

**Picture:** Rows of blocks. Question 1 sends a short row. Question 2 sends the same row and more. The rows grow like stairs, up to question 20.

1. A model does not remember the chat.
2. So with each new question, the program of the shop sends the full chat again.
3. The first question sends one thousand three hundred tokens, with the instructions of the shop.
4. The second one sends one thousand nine hundred, because the first question and its answer go too.
5. Question twenty sends twelve thousand seven hundred.
6. All together, the model reads one hundred forty thousand tokens.

### 4. The price of one chat

**Picture:** Two bars: input 28 cents, output 6 cents. Then two chats side by side: one question for half a cent, twenty questions for 34 cents.

1. Now work out the price of this chat.
2. The model reads for twenty-eight cents, and it writes for only six cents.
3. That is thirty-four cents for one chat.
4. A chat with one question costs about half a cent.
5. So twenty questions do not cost twenty times more, they cost sixty times more.
6. Most of this money pays for text that the model read before.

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
2. In call one, the model read all three thousand nine hundred tokens, and this took more than four seconds.
3. Call two did not find the cache yet, and it read all of them again.
4. Call three read only twenty-one new tokens, and the rest came from the cache.
5. It took less than one second.
6. So look at the numbers of your calls, and do not guess.

### 10. What the cache saves

**Picture:** Three prices for one million tokens: normal 2 dollars, write 2.50, read 0.10. Then the chat with 20 questions: 34 cents becomes 10 cents.

1. The company also has a price for the cache.
2. To write into it costs a little more than normal input: two dollars fifty, and not two dollars.
3. To read from it costs only ten cents.
4. So the input of the long chat falls from twenty-eight cents to less than five.
5. With the answers, the chat costs about ten cents, and not thirty-four.

### 11. The time in the first line

**Picture:** The prompt of the shop as a page. In line one: a clock time that changes. All lines below turn red, as the balances did. Then the real result of five calls.

1. But the program of the shop writes the time into the first line of the prompt.
2. This line is short, but it is different in each call.
3. It is the mistake in line one again: nothing below it can stay.
4. We put the time at the top of our test too.
5. Then each of the five calls read all the tokens, and took about five seconds.
6. A cache only works when the start is exactly the same, letter by letter.

### 12. What goes first, what goes last

**Picture:** The prompt as a column. Tools, instructions and long documents go to the top, then the chat, then the time and the new question. A line marks the end of the part to keep.

1. So put the text in the order of the cash book.
2. First comes the text that never changes: the tools, the instructions and the long documents.
3. Then comes the chat until now.
4. The new question goes last, and the time goes there too.
5. The start that stays the same is called the prefix, because pre means before.
6. On Claude, a small mark in the call says where the part to keep ends.

### 13. A cache has a short life

**Picture:** The cash book with its years, and a clock with five minutes. A customer writes, goes to lunch, and comes back: the cache is empty.

1. One thing is different: the balances in the book stay for years.
2. A prompt cache often lives for only five minutes, and each use starts this time again.
3. So when a customer goes to lunch and comes back, the cache is empty.
4. The next question pays the higher price for the write again.
5. And on Claude, a short prompt under about five hundred tokens is not kept at all.

### 14. Why the customer waits

**Picture:** Two bars with real times: 3,996 tokens read in 4.6 seconds, 249 tokens written in 3.5 seconds. Then a short answer next to a long one, and the hidden tokens of a model that thinks.

1. The customers also have to wait for the answer.
2. Our small model read about four thousand tokens in less than five seconds.
3. But it needed three and a half seconds to write only two hundred forty-nine, one after the other.
4. So one written token took as long as twelve that it read.
5. Some models also think before they answer, and these hidden tokens are output too.
6. So ask for a short answer, for example two sentences.

### 15. Work that can wait

**Picture:** Six notes go out together as one job, and a moon shows the night. The results return in another order: 5, 2, 6, 1, 4, 3. Each has its number, and the program sorts them.

1. Some work has no customer who waits.
2. Each night, the shop gives a label to each message of the day.
3. The program can send all of them as one job, and this is called a batch.
4. It comes back in one day or less, for half the price.
5. But the results can come back in a different order.
6. So each message has its own number, and the program puts each label back in its place.

### 16. Look at your first line

**Picture:** The pairs of the story in two columns. Then the prompt of the viewer, with a date in the first line that moves to the end, and the count of the cache goes up.

1. Now Kate knows why: the model read the same text again and again.
2. The lines of the book are the text, and the balances are the cache.
3. The invoice did not show this, but each answer comes with its number of tokens.
4. So open your own program, and look at the first line of the prompt.
5. If a date or a name changes there, move it to the end.
6. Then ask two questions, and see if the number for the cache goes up.

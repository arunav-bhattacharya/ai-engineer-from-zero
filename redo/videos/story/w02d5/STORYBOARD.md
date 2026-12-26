# Attention: storyboard

**Claim:** Each token compares itself with every token before it, so more text means more work. Send only the text that helps.

**The idea:** Grace builds the chat assistant of an app that pays bills. The first word of an answer comes after almost three seconds, because her code sends nine help pages. The film shows what a model does with this text: each token takes a share from each token before it. At a party, Grace also asks each guest about her leak, and takes most from the plumber. At the end, she sends two pages, and measures again.

| Real thing | In the story |
|---|---|
| A token | Grace, who asks |
| The tokens before it | The guests who are already there |
| The share | The time for each talk |
| The new numbers of the token | The mix of answers that Grace takes home |

## Where the comparison stops

1. Grace can skip a guest, but a token scores each earlier token.
2. The scores, the shares and the mix come from a small example with made-up numbers (toy_attention.py). The table in step 10 has random numbers, so only its zeros have a meaning.
3. The times in steps 1 and 14 are real runs with qwen3.5:4b on one busy laptop. They do not grow four times for twice the text, because a model also does work that grows only two times.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The first word comes too late |  | 45 s |
| 2 | Three seconds before the first word |  | 38 s |
| 3 | One word, two meanings |  | 37 s |
| 4 | Grace asks at a party |  | 35 s |
| 5 | A token does the same | Flat | 30 s |
| 6 | A lookup from your own code |  | 37 s |
| 7 | Query, key and value |  | 31 s |
| 8 | One score for each token | Flat | 36 s |
| 9 | Scores become shares | Flat | 25 s |
| 10 | The shares make the mix | Flat | 32 s |
| 11 | Only the tokens before it |  | 29 s |
| 12 | Many rounds side by side | Flat | 28 s |
| 13 | Twice the text, four times the work |  | 33 s |
| 14 | Read all, then write one by one |  | 41 s |
| 15 | Grace sends less text |  | 40 s |
| 16 | Where you meet attention |  | 38 s |
| 17 | Dos and don’ts |  | 39 s |
| 18 | The whole picture |  | 33 s |

Total: about 10:24.

### 1. The first word comes too late

**Picture:** A customer on a balcony, and a shelf with the name AI model. The words of the question stand on it, and the answer comes late. Nine help pages fall on the shelf and become words, and each word sends an arc back to each word before it, until the arcs are a clay hill. Then the name of the topic: the last word looks back and takes most from three words, and the words that do not help go away.

1. A customer asks your support app one short question: my card expired. What can I do now?
2. An AI model must answer, but nothing comes. One second. Two seconds. Almost three seconds.
3. Then the first word comes. The answer is right, but by now the app looks broken.
4. The question was short, but your code also sent nine help pages to the model, just in case.
5. To understand a word, the model compares it with every word before it. More text, much more work.
6. This is attention: each word looks back, and takes what it needs from the words before it.
7. In this video, you see how attention works, why long text is slow, and how to make it fast.

### 2. Three seconds before the first word

**Picture:** Grace at her laptop, the chat window of the assistant that waits, the prompt with nine help pages, and the log line with the reading time.

1. Grace builds a chat assistant for an app that pays bills. For now, the model runs on her laptop.
2. A customer writes: the card was declined because it had expired. What can I do now?
3. The answer starts late, so Grace opens the prompt, the full text that her code sends to the model.
4. Her code puts all nine help pages into it, and then the question.
5. The log shows where the time goes: the model reads this text before it writes one word.
6. Why does it take so long? For this, look at what a model does with one small word.

### 3. One word, two meanings

**Picture:** The sentence of the customer as tokens, and a second sentence from a log. The word “it” has the same list of numbers in both.

1. In the message of the customer, the word “it” means the card.
2. A model reads tokens, small pieces of text, and in this example each word is one token.
3. It changes each token into a list of numbers, and these numbers stand for its meaning.
4. Look at another sentence: the build was slow because it had no cache.
5. Now the word “it” means the build.
6. But at the start, the token has the same numbers in both sentences.
7. So these numbers cannot say what the word means, and the token needs something from its neighbors.

### 4. Grace asks at a party

**Picture:** A living room with four guests. Grace goes from one to the next. At the right the time for each talk, and what she takes home.

1. How does it take something from them? Think of a party. Grace comes, and at home she has a leak.
2. Four guests are there before her, and she says hello to each one.
3. Each guest says a job: a baker, a plumber, a teacher, a nurse.
4. The plumber knows about leaks, so Grace talks longest with the plumber.
5. The teacher had such a leak too, so she listens there for some minutes.
6. She came with one question, and she goes home with a mix of answers, most of it from the plumber.

### 5. A token does the same

**Picture:** The tokens in a row. The last one, it, sends a line to each token before it. The line to card is thick. Then the word attention comes in.

1. The token “it” does the same with the tokens before it.
2. It looks at the tokens card, was, declined and because, one after the other.
3. It takes most from the token that matches best, and here that is card.
4. It takes a little from the others.
5. After this, its numbers have a part of the meaning of card.
6. This step is called attention, because the token listens more to one word than to the others.

### 6. A lookup from your own code

**Picture:** The editor with a small Python dictionary and its output: one exact match, one error. Then the same lookup with shares.

1. How does a token find the one that matches? Start with a lookup from your own code.
2. This dictionary in Python holds the fees of the app: a key, and the value behind it.
3. Her code asks for the key “late”, and it gets one value: thirty dollars.
4. It asks for the key “overdue”, and it gets an error, because no key is exactly the same.
5. Attention is a softer lookup. It compares the question with every key.
6. Then it takes a share of every value: much from a good match, and little from a bad one.

### 7. Query, key and value

**Picture:** Three rows. The token at the left, its list of numbers at the right, with the names query, key and value. Each row says its job.

1. For this lookup, each token makes three short lists from its own list of numbers.
2. The query is the question of a token. For the word “it”, it is: which thing do I mean?
3. The key is what the question is compared with. The key of card says: I am a thing.
4. The value is what a token gives to the others.
5. Nobody writes these lists by hand.
6. The model learns in its training how to make them.

### 8. One score for each token

**Picture:** The query of it at the left: 3.0, 0.4, 0.0. At the right the keys of the five tokens, one row each. The scores fill in: 1.73, 0.02, 0.58, 0.05, 0.87.

1. Look at the numbers of a small example.
2. The program compares the query of “it” with the key of card: the score is one point seven three.
3. It multiplies the first numbers of both lists, then the second, then the third.
4. It adds the results, and divides the sum by a fixed number to keep it small.
5. With the key of was, the score is almost zero.
6. It does this for each token, and also for the token “it” itself.
7. A high score means that the question and the key match well.

### 9. Scores become shares

**Picture:** The same five rows. Next to each score a bar grows: 47.6%, 8.6%, 15.0%, 8.8%, 20.0%. At the bottom one bar of 100% with the five parts.

1. Then the program changes the scores into shares, and together they are one hundred percent.
2. Card gets about forty-eight percent, more than all the others.
3. The token “it” keeps twenty percent for itself.
4. Declined gets fifteen, and the two other words get about nine each.
5. The shares are always one hundred percent, so more for one token is less for all the others.

### 10. The shares make the mix

**Picture:** The values as two bars for each token: thing and action. The five values flow into one box: 0.57 thing, 0.18 action. The box goes into the token it.

1. With these shares, the program mixes the values.
2. In this small example, a value has two numbers: how much a thing, and how much an action.
3. The value of card is all thing, and the value of declined is mostly action.
4. Card has the largest share, so the mix is mostly thing.
5. The token “it” adds this mix to its own numbers.
6. Now the token knows more than at the start: it means a thing, and most of that comes from card.

### 11. Only the tokens before it

**Picture:** The table of the program: rows look, columns are looked at. The places of later tokens are zero.

1. The word “it” took its shares only from itself and the words before it. This is a fixed rule.
2. In this table, each row is a token that looks, and the numbers are its shares.
3. A zero means: this token comes later, so it gets no share.
4. The reason is simple: when a model writes, the next words do not exist yet.
5. This rule is called causal mask, because it covers all the later tokens.

### 12. Many rounds side by side

**Picture:** One small grid becomes a row of grids with the name heads. Then three layers above each other with arrows from one to the next.

1. One such round finds only one kind of match.
2. So a model does many of them side by side, and each one is called a head.
3. Each head learns to look for something else.
4. One older large model, GPT-3, has ninety-six heads in each layer.
5. All heads together make one layer. The next layer does it all again with the new numbers.
6. Large models have dozens of these layers.

### 13. Twice the text, four times the work

**Picture:** Three tokens with their pairs, six tokens with their pairs. Then the triangles for one thousand and two thousand tokens.

1. Now count the work. Each token compares itself with each token before it, and with itself.
2. Three tokens need six scores: one, then two, then three.
3. Six tokens need twenty-one scores, more than three times as many.
4. A longer text comes closer to four times. One thousand tokens need about half a million.
5. Two thousand tokens need about two million, and this for each head in each layer.
6. This is one reason why long texts are slow, and why each model has a limit.

### 14. Read all, then write one by one

**Picture:** The prompt is read in one block. Its keys and values go into a store. Then the answer grows token by token, and each new token makes only its own pair.

1. Then why does only the first word take so long?
2. Before the first word, the model reads the full prompt. Each token gets its key and its value.
3. A new word does not change these lists, because the old tokens never look at it.
4. So the program saves them, and each new word makes only its own.
5. This store is the KV cache: K is for key, V is for value, and a cache is a store.
6. So the first word waits for the full prompt, and the next words come faster.
7. The store needs memory for each token, so a long text also fills the memory.

### 15. Grace sends less text

**Picture:** The editor with the change in the prompt code: two pages for nine. The terminal with the two measurements.

1. Now Grace knows what to change. Most of the nine pages do not help with an expired card.
2. For a first test, she selects the two pages that help, by hand. Later, a search can do this.
3. One page is about failed payments, and one is about payment methods.
4. She puts her most important rule at the end, close to the question.
5. Then she measures again, with the same question and the same model.
6. Before, the model read for two point eight seconds. Now it reads for one point one seconds.
7. With fewer tokens, each token has less to compare, and the customer waits less.

### 16. Where you meet attention

**Picture:** Three places in the daily work: the log, the prompt code, the memory setting. For each one: long text or short text, and what to do.

1. You do not write attention code at work, but you meet its effects in three places.
2. The first is the log: the answer starts late. Look at the number of tokens in the prompt.
3. The second is the code that builds a prompt. Does each part help with this question?
4. The third is the memory, if the model runs on your own computer. A long text fills the store.
5. Is your prompt short, and does the answer start at once? Then change nothing.
6. Do you need one hundred pages? Do not send them all. Search first, and send the best parts.

### 17. Dos and don’ts

**Picture:** Two columns with three rules each.

1. Three things to do. Before you change a prompt, count its tokens, and measure the first word.
2. Send only the text that helps with the question.
3. Put the most important rule at the start, or close to the question, and test it.
4. And three things not to do. Do not leave a key rule in the middle of a long text.
5. It shares the one hundred percent with thousands of other tokens.
6. Do not send more pages only because the model has room for them.
7. And do not use the shares to explain an answer. Most heads are hard to read.

### 18. The whole picture

**Picture:** One drawing: the prompt, the tokens with their shares, the store, the answer. Then your turn with three steps.

1. Here you see it all in one picture. The prompt becomes tokens.
2. Each token takes a share from each token before it, most from the best match.
3. So the word “it” finds the card, and the model can answer the customer.
4. But each extra page gives each token more to compare, and the first word comes later.
5. Now open the longest prompt in your own project, and count its tokens.
6. Take out one part that does not help, and measure the time to the first word again.

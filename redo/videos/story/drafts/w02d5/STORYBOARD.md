# Attention: storyboard

**Claim:** Each token compares itself with every token before it, so more text means more work. Send only the text that helps.

**The idea:** Grace builds the chat assistant of an app that pays bills. The first word of an answer comes after almost three seconds, because her code sends nine help pages. The film then builds attention from the simplest try, with one table of five words and three numbers each. Equal shares fail. A comparison of what each word is fails. A mix of the own numbers fails. One query with two questions fails. Each failure is a number from a small program, and each one asks for exactly one new part. Only then this part gets its name: query, key, softmax, value, head, layer. At a party, Grace also asks each guest about her leak, and takes most from the plumber. At the end, she sends two pages, and measures again.

| Real thing | In the story |
|---|---|
| A token | Grace, who asks |
| The tokens before it | The guests who are already there |
| The share | The time for each talk |
| The new numbers of the token | The mix of answers that Grace takes home |

## Where the comparison stops

1. Grace can skip a guest, but a token scores each earlier token.
2. The numbers of steps 6 to 16 come from a small example with made-up numbers (labs/w02/attention_steps.py). In it, the key of a word is the same as its own numbers. The table in step 14 has random numbers, so only its zeros have a meaning.
3. The times in steps 2 and 20 are real runs with qwen3.5:4b on one busy laptop.
4. The model also gives each token its position. The film leaves this out, and the page says it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The first word comes too late |  | 43 s |
| 2 | Three seconds before the first word |  | 37 s |
| 3 | One word, two meanings |  | 36 s |
| 4 | Grace asks at a party |  | 34 s |
| 5 | A token does the same | Flat | 28 s |
| 6 | First try: the same share for all |  | 42 s |
| 7 | The shares must come from the numbers |  | 37 s |
| 8 | Second try: compare what each word is |  | 33 s |
| 9 | Two lists: query and key |  | 38 s |
| 10 | Third try: the query meets each key | Flat | 33 s |
| 11 | Scores become shares | Flat | 39 s |
| 12 | A third list: the value |  | 46 s |
| 13 | The mix changes the token | Flat | 34 s |
| 14 | Only the tokens before it |  | 36 s |
| 15 | One round answers one question |  | 41 s |
| 16 | The next round starts with better numbers |  | 42 s |
| 17 | The full way of one token |  | 36 s |
| 18 | Twice the text, four times the comparisons |  | 37 s |
| 19 | Read all, then write one by one |  | 39 s |
| 20 | Grace sends less text |  | 42 s |
| 21 | Where you meet attention |  | 37 s |
| 22 | Dos and don’ts |  | 40 s |
| 23 | The whole picture |  | 32 s |

Total: about 14:22.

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
2. It compares itself with card, with was, with declined and with because.
3. It takes most from the token that matches best, and here that is card.
4. It takes a little from the others.
5. After this, its numbers have a part of the meaning of card.
6. This step is called attention, because the token listens more to one word than to the others.

### 6. First try: the same share for all

**Picture:** The table of the five words, three numbers each. Five equal parts slide into one mix, and most of it is "small word".

1. How can a program do this? It can only calculate with numbers, so look at the numbers first.
2. In this small example, each word has three: thing, action, and small word.
3. Card is all thing. Declined is mostly action. And “it” is mostly a small word.
4. Now the simplest try: take the same share from each of the five words, also from “it” itself.
5. The result is mostly small word, with zero point five four. Thing gets only zero point three two.
6. So the useful word is lost in the mix, and “it” still does not say what it is.
7. And in a text with one thousand words, card is only one part of a thousand.

### 7. The shares must come from the numbers

**Picture:** Empty share boxes with a question mark. Then the lists of "it" and "card": pair by pair they meet, are multiplied, and fall into one sum.

1. So card needs a large share, and the others need small ones. Who decides that?
2. Nobody can write the shares by hand, because each sentence is different.
3. The program has only the numbers, so the shares must come from them.
4. For this, it must compare two lists, and get one number: how well do they match?
5. The way is short. Multiply the numbers of each pair, and add the results.
6. For “it” and card, this gives zero point four.
7. This is called the dot product. With lists of a similar size, a larger number is a better match.

### 8. Second try: compare what each word is

**Picture:** The list of "it" goes down the table. Then the rows sort: it, was, because, card, declined. The column "small word" is marked.

1. Now the second try. Compare the list of “it” with the list of each word.
2. The best match is “it” itself. The next ones are was and because.
3. They are all small words, so their lists are alike.
4. Card gets only zero point four.
5. The calculation is right, but the question is wrong.
6. The word “it” does not look for a word like itself. It looks for a thing.
7. What a word is, and what it looks for, are two different facts. One list cannot hold both.

### 9. Two lists: query and key

**Picture:** One list becomes two: the query of "it" (3.0, 0.4, 0.0) and the key of each word. Small round pictures of the party: the leak, the jobs. Two learned tables at the bottom.

1. So each token gets two lists.
2. The first list says what the token looks for. Here, “it” looks for a thing.
3. This list has the name query, because it is the question of the token.
4. The second list says what the token is, so that others can find it. This is the key.
5. Think of the party: the leak of Grace is the query, and the job of each guest is the key.
6. The model makes both lists from the numbers of the token. For this, it has two large tables.
7. Nobody writes these tables by hand. The model learns them in its training.

### 10. Third try: the query meets each key

**Picture:** The query goes from key to key. For card: 3.0 x 1.0 = 3.0, then 3.0 / 1.73 = 1.73. At the end the order of the second try stands beside the new one.

1. This is the third try. The query of “it” meets the key of each token.
2. First the key of card: three times one is three, and the rest is zero.
3. The program divides this by a fixed number. Without it, long lists give very large scores.
4. So the score of card is one point seven three. The score of was is almost zero.
5. It does this for each token, and also for “it” itself.
6. And now card is first. Its numbers did not change. Only the question changed.

### 11. Scores become shares

**Picture:** Three scores: 2, 1, -1. Dividing gives -50% in red. e to the power makes three bars above zero, and then 71, 26 and 4 percent. Then the five words with their shares.

1. A score is not a share yet. All shares together must be one hundred percent.
2. The simple way divides each score by the sum. But a score can be below zero.
3. Take three scores: two, one, and minus one.
4. The last one gets minus fifty percent, and that is not a share.
5. So the program first uses a function that is always above zero: e to the power of the score.
6. Then it divides by the sum, and the last one gets four percent.
7. Both steps together have the name softmax.
8. In our example, card gets forty-nine percent, much more than any other word.

### 12. A third list: the value

**Picture:** The five lists with their shares flow into a mix. "Small word 0.32" turns red. Then each word gets a third list without this number, and the mix is clean.

1. Now mix the lists of the five words again, with these shares.
2. Thing is the largest number now, with zero point five nine.
3. But small word is still there, with zero point three two. It came along with the other words.
4. This number helps to find a token. But it says nothing about the meaning.
5. So what a token gives is one more fact, and it needs a third list. This is the value.
6. At the party, the value was the advice of the guest.
7. With the values, the mix has only what helps: much thing, and a little action.
8. You know these names from a dictionary in Python: a key finds a value.
9. Here, each key gives a share of its value.

### 13. The mix changes the token

**Picture:** The own list of "it", plus the mix, gives the new list. The bar of "thing" grows from 0.40 to 0.99.

1. What does “it” do with this mix?
2. It adds the mix to its own numbers, so it keeps what it knew.
3. Before, its number for thing was zero point four. Now it is almost one.
4. So the token knows more than at the start: it means a thing, and most of that comes from card.
5. This is one full round of attention: a query, many keys, the shares, and a mix of the values.
6. A real model does the same, but its lists have thousands of numbers that no person can read.

### 14. Only the tokens before it

**Picture:** The table with the words of the sentence as rows and columns. A cover slides over the places of the later tokens, and they are zero.

1. The word “it” took its shares only from itself and the words before it.
2. In a model that writes text, this is a fixed rule.
3. In this table, each row is a token that looks, and the numbers are its shares.
4. A zero means: this token comes later, so it gets no share.
5. In training, the model must guess each next word. A token that looks ahead sees the answer.
6. So the program takes out the scores of all later tokens, before the softmax.
7. This rule is called causal mask, because it covers all the later tokens.

### 15. One round answers one question

**Picture:** One round with both questions: two bars of the same height, in red. Then two rounds side by side, each with one clear bar. They join into one list.

1. One round answers one question. For “it”, the question was: which thing do I mean?
2. A second question is: what happened to this thing? For that, the important word is declined.
3. What if one query asks both? Then thing and action come out almost the same, and nothing is clear.
4. So the model does two rounds side by side, and each one has its own query, keys and values.
5. The first round still finds card. In the second one, declined gets fifty-five percent.
6. Each such round is called a head. The results of all heads come together in one list.
7. In a real model, the question of a head is seldom so clear.

### 16. The next round starts with better numbers

**Picture:** Two floors. On the first floor "it" takes from card, and "expired" sees only the old "it". On the second floor "expired" looks at the new "it", and a part of card goes up.

1. Look at the last word of the sentence: expired. What expired?
2. The word expired looks back, and it finds “it”.
3. But all tokens look at the same time. So expired still sees the old numbers of “it”.
4. One more head does not help, because each head sees the same old numbers.
5. So the model does the full round one more time, now with the new numbers.
6. Now “it” holds a part of card, and through “it”, expired learns about the card.
7. One such repeat is called a layer. It also has a second part, which works on each token alone.
8. An older large model, GPT-3, has ninety-six layers, and ninety-six heads in each one.

### 17. The full way of one token

**Picture:** One map with three fields: ask (own numbers, query, key), share (scores, softmax, shares), give (values, mix, new numbers). Then copies to the side for heads and upward for layers.

1. This is the full way of one token, in one picture.
2. From its own numbers, the model makes a query, a key and a value.
3. The query meets its own key and the keys before it, and this gives the scores.
4. The scores become shares, and the shares mix the values.
5. The mix changes the numbers of the token, and the next layer starts with them.
6. Many heads do this side by side, and many layers do it one after the other.
7. After the last layer, the numbers of the last token give the next word.

### 18. Twice the text, four times the comparisons

**Picture:** Three tokens with their pairs, six tokens with their pairs. Then the triangles for one thousand and two thousand tokens.

1. Now count the work. Each token compares itself with each token before it, and with itself.
2. Three tokens need six scores: one, then two, then three.
3. Six tokens need twenty-one scores, more than three times as many.
4. A longer text comes closer to four times. One thousand tokens need about half a million.
5. Two thousand tokens need about two million, and this for each head in each layer.
6. This is one reason why long texts are slow, and why each model has a limit.
7. The rest of the work only doubles, so the time grows less than four times.

### 19. Read all, then write one by one

**Picture:** The prompt is read in one block. Its keys and values go into a store. Then the answer grows token by token, and each new token makes only its own pair.

1. Then why does only the first word take so long?
2. Before the first word, the model reads the full prompt. Each token gets its key and its value.
3. A new word does not change these lists, because the old tokens never look at it.
4. So the program saves them, and each new word makes only its own.
5. This store is the KV cache: K is for key, V is for value, and a cache is a store.
6. So the first word waits for the full prompt, and the next words come faster.
7. The store needs memory for each token, so a long text also fills the memory.

### 20. Grace sends less text

**Picture:** The editor with the change in the prompt code: two pages for nine. The terminal with the two measurements.

1. Now Grace knows what to change. Most of the nine pages do not help with an expired card.
2. For a first test, she selects the two pages that help, by hand. Later, a search can do this.
3. One page is about failed payments, and one is about payment methods.
4. She also puts her most important rule at the end, close to the question.
5. This is for the answer, not for the time.
6. Then she measures again, with the same question and the same model.
7. Before, the model read for two point eight seconds. Now it reads for one point one seconds.
8. With fewer tokens, each token has less to compare, and the customer waits less.

### 21. Where you meet attention

**Picture:** Three places in the daily work: the log, the prompt code, the memory setting. For each one: long text or short text, and what to do.

1. You do not write attention code at work, but you meet its effects in three places.
2. The first is the log: the answer starts late. Look at the number of tokens in the prompt.
3. The second is the code that builds a prompt. Does each part help with this question?
4. The third is the memory, if the model runs on your own computer. A long text fills the store.
5. Is your prompt short, and does the answer start at once? Then change nothing.
6. Do you need one hundred pages? Do not send them all. Search first, and send the best parts.

### 22. Dos and don’ts

**Picture:** Two columns with three rules each.

1. Three things to do. Before you change a prompt, count its tokens, and measure the first word.
2. Send only the text that helps with the question.
3. Put the most important rule at the start, or close to the question, and test it.
4. And three things not to do. Do not leave a key rule in the middle of a long text.
5. In tests, many models miss a line in the middle more often than one at the start or the end.
6. Do not send more pages only because the model has room for them.
7. And do not use the shares to explain an answer. Most heads are hard to read.

### 23. The whole picture

**Picture:** One drawing: the prompt, the tokens with their shares, the store, the answer. Then your turn with three steps.

1. Here you see it all in one picture. The prompt becomes tokens.
2. Each token takes a share from each token before it, most from the best match.
3. So the word “it” finds the card, and the model can answer the customer.
4. But each extra page gives each token more to compare, and the first word comes later.
5. Now open the longest prompt in your own project, and count its tokens.
6. Take out one part that does not help, and measure the time to the first word again.

# Attention: storyboard

**Claim:** Each token compares itself with every token before it, so more text means more work. Send only the text that helps.

**The idea:** Grace builds the chat assistant of an app that pays bills. The first word of an answer comes after almost three seconds, because her code sends nine help pages. The film then builds attention from the simplest try, with one table of five words and three numbers each, where 1 is yes and 0 is no, so that a beginner can check each result in the head. Equal shares fail. A comparison of what each word is fails. A mix of the own numbers fails. One query with two questions fails. Each failure is a number from a small program, and each one asks for exactly one new part. Only then this part gets its name: query, key, softmax, value, head, layer. At a party, Grace also asks each guest about her leak, and takes most from the plumber. At the end, she sends two pages, and measures again.

| Real thing | In the story |
|---|---|
| A token | Grace, who asks |
| The tokens before it | The guests who are already there |
| The share | The time for each talk |
| The new numbers of the token | The mix of answers that Grace takes home |

## Where the comparison stops

1. Grace can skip a guest, but a token scores each earlier token.
2. The numbers of steps 6 to 23 come from a small example with made-up numbers (labs/w02/attention_steps.py): 1 is yes and 0 is no. In it, the key table leaves each word as it is, and both layers use the same tables. A real model has new tables in each layer. The word "The" is not in the table, because the example has only five words. Percentages are rounded.
3. The times in steps 2 and 28 are real runs with qwen3.5:4b on one busy laptop.
4. The model also gives each token its position. The film leaves this out, and the page says it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The first word comes too late |  | 43 s |
| 2 | Three seconds before the first word |  | 37 s |
| 3 | One word, two meanings |  | 36 s |
| 4 | Grace asks at a party |  | 34 s |
| 5 | A token does the same | Flat | 28 s |
| 6 | A word as three numbers |  | 39 s |
| 7 | First try: the same share for all |  | 49 s |
| 8 | When do two words match? |  | 47 s |
| 9 | Add the points of all places |  | 41 s |
| 10 | Second try: compare what each word is |  | 34 s |
| 11 | Two lists: query and key |  | 38 s |
| 12 | A table makes the query |  | 73 s |
| 13 | Who writes these tables? |  | 48 s |
| 14 | Third try: the query meets each key | Flat | 54 s |
| 15 | A score is not a share yet | Flat | 48 s |
| 16 | Softmax: scores become shares |  | 60 s |
| 17 | Mix again with these shares |  | 41 s |
| 18 | A third list: the value |  | 40 s |
| 19 | The mix changes the token | Flat | 44 s |
| 20 | Only the tokens before it |  | 36 s |
| 21 | Heads: two questions at the same time |  | 69 s |
| 22 | A second round asks a new question |  | 57 s |
| 23 | What the second round finds |  | 42 s |
| 24 | Each round is a layer |  | 31 s |
| 25 | The full way of one token |  | 43 s |
| 26 | Twice the text, four times the comparisons |  | 37 s |
| 27 | Read all, then write one by one |  | 39 s |
| 28 | Grace sends less text |  | 42 s |
| 29 | Where you meet attention |  | 37 s |
| 30 | Dos and don’ts |  | 40 s |
| 31 | The whole picture |  | 32 s |

Total: about 22:18.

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

### 6. A word as three numbers

**Picture:** The table of the five words fills row by row: three questions, 1 is yes and 0 is no.

1. How can a program do this? A program cannot read a word. It can only calculate with numbers.
2. So ask three questions about each word. Is it a thing? Is it an action? Is it a small word?
3. One means yes, and zero means no.
4. Card is a thing. So its numbers are one, zero, zero.
5. Declined is an action. So its numbers are zero, one, zero.
6. Was, because and “it” are small words here. Their numbers are zero, zero, one.
7. A real model has thousands of numbers for each word, and no person writes them.
8. But it uses them in the same way.

### 7. First try: the same share for all

**Picture:** Five equal parts. The column thing is calculated, then the column small word. The mix is mostly small word.

1. “It” means the card. But its own numbers say only: this is a small word.
2. So “it” must mix the numbers of all five words, its own numbers too.
3. The simplest try is the same share for each word. One of five words is twenty percent.
4. Look at the first column, thing. Only card has a one there.
5. Twenty percent of one is zero point two. The other four words have a zero, so they add nothing.
6. Now look at the last column, small word. Three words have a one there.
7. Zero point two, three times, is zero point six.
8. So the mix is mostly small word, and only a little thing. The card is lost in it.
9. And in a text with one thousand words, card is only one of one thousand.

### 8. When do two words match?

**Picture:** One place of two words, as two numbers. Adding gives a point to a pair that does not match. Multiplying gives a point only for one and one.

1. So card must get a larger share than the others. But how can the program know this?
2. It has only the numbers. So it must compare two words, and give points when they match.
3. Look at one place only: thing. Two words match there if both have a one.
4. First, try to add. One plus one is two. That looks right.
5. But one plus zero is also one. So this pair gets a point, and it does not match.
6. So a sum is the wrong calculation here.
7. Now multiply. One times one is one. One times zero is zero, and zero times zero is zero.
8. This is what we need: a point comes only if both words have a one.
9. And this is the reason why attention multiplies.

### 9. Add the points of all places

**Picture:** Two lists stand one above the other. Place by place they are multiplied, and then added. First it and was, then it and card.

1. A word has three places. So multiply at each place, and then add the points.
2. Do it one time by hand, with “it” and was.
3. The first place: zero times zero is zero. The second place: again zero.
4. The third place: one times one is one.
5. Now add the points. Zero plus zero plus one is one.
6. Next, take “it” and card. What do you get?
7. The ones stand at different places. So each place gives zero, and the sum is zero.
8. So one number now says how well two words match. A larger number is a better match.
9. This calculation has the name dot product.

### 10. Second try: compare what each word is

**Picture:** The list of it goes down the table. Was, because and it get a 1, card and declined get a 0.

1. Now the second try. Compare the list of “it” with the list of each word.
2. The word was gives one. The word because gives one. And “it” with itself also gives one.
3. They are all small words, so their lists are the same.
4. Card gives zero.
5. The calculation is right, but the question is wrong.
6. The word “it” does not look for a word like itself. It looks for a thing.
7. What a word is, and what it looks for, are two different facts. So we need two lists.

### 11. Two lists: query and key

**Picture:** The token it gets two lists: what it looks for (3, 0, 0) and what it is (0, 0, 1). The leak and the plumber of the party stand beside them.

1. So each token gets two lists.
2. The first list says what the token looks for. Here, “it” looks for a thing.
3. So we give it a three at thing, and a zero at the two other places.
4. A larger number is a stronger wish. We choose this three by hand.
5. This list has the name query, because it is the question of the token.
6. The second list says what the token is, so that others can find it. This is the key.
7. Think of the party: the leak of Grace is the query, and the job of each guest is the key.

### 12. A table makes the query

**Picture:** A table with three rows: a thing looks for an action, an action and a small word look for a thing. The numbers of it take one time the third row. The result is 3, 0, 0.

1. But where does this query come from? The model calculates it from the numbers of the word.
2. For this, it has a table, with one row for each number of the word.
3. Here, this is a row for thing, a row for action, and a row for small word.
4. Each row says what such a word looks for.
5. A thing looks for an action: what happened to me? So its row has a three at action.
6. An action looks for a thing. And a small word, such as “it”, also looks for a thing.
7. Now take the numbers of “it”: zero, zero, one.
8. It is not a thing and not an action. So the first two rows must not count.
9. It is a small word. So the third row must count fully.
10. Multiplication does exactly this. Zero times the first row, and zero times the second row.
11. And one time the third row.
12. Add the three results. You get three, zero, zero, and this is the query of “it”.
13. So the table turns what a word is into what this word looks for.
14. Such a table of numbers has the name matrix, and this calculation is a matrix multiplication.

### 13. Who writes these tables?

**Picture:** The table of the key leaves each word as it is. Then a table with random numbers changes a little after each wrong guess, until its rows help.

1. The key has its own table too. In our example, it gives each word back without a change.
2. So the key of card says: I am a thing.
3. And who writes the numbers of these tables? In a real model, no person does it.
4. Before the training, all these numbers are random. So the model asks useless questions.
5. Then it reads a text, and guesses each next word. Many guesses are wrong.
6. For each number, the program asks: does the guess get better with a little more, or a little less?
7. Then it moves each number a little in the better direction. This happens again and again.
8. At the end, the rows ask questions that help.
9. But these numbers are very hard to read. So we wrote our small table by hand.

### 14. Third try: the query meets each key

**Picture:** The query goes from key to key. For card: 3 x 1 = 3. For was: 3 x 0 = 0. Then the order of the second try stands beside the new one.

1. This is the third try. The query of “it” meets the key of each token.
2. First the key of card. The wish for a thing is three, and card is a thing.
3. Three times one is three points. The other places give zero, so the score of card is three.
4. Now the key of was. The wish is still three, but the word was is not a thing.
5. Three times zero is zero. A strong wish gives nothing if the word does not have it.
6. At small word, was has a one. But “it” does not look for this: zero times one is zero.
7. So a score has a clear meaning: how much of my wish does this word have?
8. The words declined, because and “it” are not things either, so their score is also zero.
9. And now card is first. Its numbers did not change. Only the question changed.

### 15. A score is not a share yet

**Picture:** Three scores as bars: 2, 1 and -1. Each one is divided by the sum. The last one goes below the line: -50%.

1. Card has the score three, and the others have zero. But how much does “it” take from each word?
2. For this, it needs shares, and all shares together must be one hundred percent.
3. The simple way divides each score by the sum of all scores.
4. But a real model also has numbers below zero in its lists. So a score can be below zero too.
5. Look at another example with three scores: two, one, and minus one.
6. Their sum is two. So the first share is two of two, one hundred percent.
7. The second one is one of two, fifty percent.
8. And the last one is minus one of two. That is minus fifty percent.
9. But nobody can take less than nothing. So first, each score must become a number above zero.

### 16. Softmax: scores become shares

**Picture:** A ladder of scores: 3, 2, 1, 0, -1 give 20, 7.4, 2.7, 1, 0.4. Each step up multiplies by e, each step down divides. Then the five words: 20, 1, 1, 1, 1, the sum 24, and the shares.

1. For this, the program uses a function from mathematics: e to the power of the score.
2. The letter e is a fixed number, about two point seven. And the score one gives e itself.
3. Each step up multiplies by e. So two gives seven point four, and three gives about twenty.
4. Each step down divides by e. So zero gives one, and minus one gives zero point four.
5. The result gets smaller and smaller, but it is always above zero. This is what we need.
6. Now our five words. Card has the score three, so it gets twenty.
7. The other four words have the score zero, so each one gets one.
8. Add the five results. Twenty, and four times one, is twenty-four.
9. Then divide by this sum. Card gets twenty of twenty-four, and that is eighty-three percent.
10. Each other word gets one of twenty-four, about four percent.
11. These two steps together have the name softmax: first e to the power, then divide by the sum.

### 17. Mix again with these shares

**Picture:** The table with the shares 83, 4, 4, 4, 4. The column thing gives 0.83, the column small word gives 0.12.

1. Now mix the lists of the five words again, with these shares.
2. The first column, thing. Only card has a one there, and its share is eighty-three percent.
3. So the mix gets zero point eight three for thing. In the first try, it was only zero point two.
4. The last column, small word. Three words have a one there, with four percent each.
5. Four percent, three times, is twelve percent. So small word gets zero point one two.
6. It only says: this is a small word. This helps to find a token, but it tells “it” nothing new.
7. So in our example, a token does not give this number to the others.

### 18. A third list: the value

**Picture:** The table of the value: the row of a small word has only zeros. The mix is clean. A dictionary in Python finds one value.

1. What a token gives is one more fact. So it needs a third list, and this is the value.
2. At the party, the value was the advice of the guest.
3. The value also has its own table.
4. A thing gives: I am a thing. And an action gives: I am an action.
5. But the row for a small word has only zeros. So here, a small word gives nothing.
6. With the values, the mix has only what helps: much thing, and a little action.
7. You know these names from a dictionary in Python: a key finds a value.
8. Here, each key gives a share of its value.

### 19. The mix changes the token

**Picture:** The own list of it, plus the mix, gives the new list. The bar of thing grows from 0 to 0.83.

1. What does “it” do with this mix?
2. It adds the mix to its own numbers, so it keeps what it knew.
3. Before, its number for thing was zero. Zero plus zero point eight three is zero point eight three.
4. Its number for small word stays one.
5. So “it” is still a small word. But now it also says: I mean a thing.
6. And this part comes from card.
7. This is one full round of attention: a query, many keys, the shares, and a mix of the values.
8. A real model does the same, but its lists have thousands of numbers.
9. It also divides each score by a fixed number, because long lists give very large scores.

### 20. Only the tokens before it

**Picture:** The table with the words of the sentence as rows and columns. A cover slides over the places of the later tokens, and they are zero.

1. The word “it” took its shares only from itself and the words before it.
2. In a model that writes text, this is a fixed rule.
3. In this table, each row is a token that looks, and the numbers are its shares.
4. A zero means: this token comes later, so it gets no share.
5. In training, the model must guess each next word. A token that looks ahead sees the answer.
6. So the program takes out the scores of all later tokens, before the softmax.
7. This rule is called causal mask, because it covers all the later tokens.

### 21. Heads: two questions at the same time

**Picture:** The word declined has two questions: which thing, and which small word. One query: 20, 20 and 1, so 49 percent for each. Two rounds side by side: 20 of 22, so 91 percent for each.

1. So far, a word had one question. But it can have two. Look at the word declined.
2. It sees three words: card, was, and itself.
3. The first question: what was declined? The answer is card.
4. The second question: is it now, or in the past? The small word was gives the answer.
5. What if one query has both wishes? Then card and was both have the score three.
6. So e to the power gives twenty, twenty, and one. The sum is forty-one.
7. Twenty of forty-one is forty-nine percent. So each answer gets only about a half.
8. This is why the model does two rounds side by side.
9. Each round has its own tables, and so its own query.
10. In the first round, only card has the score three. Twenty of twenty-two is ninety-one percent.
11. In the second round, was gets ninety-one percent.
12. Here, the table of the value is different, so a small word gives something too.
13. Each such round is called a head. The results of all heads come together in one list.
14. In a real model, the question of a head is seldom so clear.

### 22. A second round asks a new question

**Picture:** The numbers of it are new: 0.83 for thing. The table now takes a part of the first row too, and the query gets a second wish: an action.

1. Now go back to “it”. After one round, it knows: I mean a thing.
2. But what happened to this thing? “It” did not ask this in the first round.
3. At that time, it did not know that it means a thing.
4. So the model does the full round one more time, now with the new numbers.
5. The numbers of “it” are now zero point eight three for thing, and one for small word.
6. In our example, we use the same table again. But now two rows count most: thing, and small word.
7. Zero point eight three times three is two point five.
8. This is a wish for an action, and it is new.
9. One time three is three. So the wish for a thing is still there.
10. Add the rows. The new query is about three, two point five, and zero.
11. This is why the model calculates with a table: new numbers give a new question.

### 23. What the second round finds

**Picture:** The new numbers of declined: 0.9 thing, 1 action. The new query meets them: 2.7 plus 2.5 is about 5. The share of declined grows from 4 to 29 percent.

1. All words did their first round at the same time. So declined has new numbers too.
2. It is still an action. And it took a part of card, so it has zero point nine at thing.
3. Now the new query of “it” meets declined. Three times zero point nine is two point seven.
4. Two point five times one is two point five.
5. Together, the score is about five. In the first round, it was zero.
6. So the share of declined goes from four percent to twenty-nine percent.
7. Card still has the largest share.
8. And “it” takes a part of declined. Now it knows: I mean a thing, and this thing was declined.

### 24. Each round is a layer

**Picture:** The two rounds stand one above the other as two layers. Then the second part of a layer, and the stack of GPT-3.

1. Each such full round is called a layer, and the first round is one too.
2. Each layer starts with the results of the layer before it. So it can ask something new.
3. In a real model, each layer also has its own tables. So it learns its own questions.
4. A layer has a second part too.
5. It works on each token alone, and changes its numbers one more time.
6. An older large model, GPT-3, has ninety-six layers, and ninety-six heads in each one.

### 25. The full way of one token

**Picture:** One map with three fields: ask (own numbers, query, key), share (scores, softmax, shares), give (values, mix, new numbers). Then copies to the side for heads and upward for layers.

1. This is the full way of one token, in one picture.
2. From its own numbers, the model makes a query, a key and a value.
3. The query meets its own key and the keys before it, and this gives the scores.
4. The scores become shares, and the shares mix the values.
5. The mix changes the numbers of the token, and the next layer starts with them.
6. Many heads do this side by side, and many layers do it one after the other.
7. A real model also uses the place of each token in the text. Our example leaves this out.
8. After the last layer, the numbers of the last token give a chance for each possible next word.

### 26. Twice the text, four times the comparisons

**Picture:** Three tokens with their pairs, six tokens with their pairs. Then the triangles for one thousand and two thousand tokens.

1. Now count the work. Each token compares itself with each token before it, and with itself.
2. Three tokens need six scores: one, then two, then three.
3. Six tokens need twenty-one scores, more than three times as many.
4. A longer text comes closer to four times. One thousand tokens need about half a million.
5. Two thousand tokens need about two million, and this for each head in each layer.
6. This is one reason why long texts are slow, and why each model has a limit.
7. The rest of the work only doubles, so the time grows less than four times.

### 27. Read all, then write one by one

**Picture:** The prompt is read in one block. Its keys and values go into a store. Then the answer grows token by token, and each new token makes only its own pair.

1. Then why does only the first word take so long?
2. Before the first word, the model reads the full prompt. Each token gets its key and its value.
3. A new word does not change these lists, because the old tokens never look at it.
4. So the program saves them, and each new word makes only its own.
5. This store is the KV cache: K is for key, V is for value, and a cache is a store.
6. So the first word waits for the full prompt, and the next words come faster.
7. The store needs memory for each token, so a long text also fills the memory.

### 28. Grace sends less text

**Picture:** The editor with the change in the prompt code: two pages for nine. The terminal with the two measurements.

1. Now Grace knows what to change. Most of the nine pages do not help with an expired card.
2. For a first test, she selects the two pages that help, by hand. Later, a search can do this.
3. One page is about failed payments, and one is about payment methods.
4. She also puts her most important rule at the end, close to the question.
5. This is for the answer, not for the time.
6. Then she measures again, with the same question and the same model.
7. Before, the model read for two point eight seconds. Now it reads for one point one seconds.
8. With fewer tokens, the model has less to calculate, and the customer waits less.

### 29. Where you meet attention

**Picture:** Three places in the daily work: the log, the prompt code, the memory setting. For each one: long text or short text, and what to do.

1. You do not write attention code at work, but you meet its effects in three places.
2. The first is the log: the answer starts late. Look at the number of tokens in the prompt.
3. The second is the code that builds a prompt. Does each part help with this question?
4. The third is the memory, if the model runs on your own computer. A long text fills the store.
5. Is your prompt short, and does the answer start at once? Then change nothing.
6. Do you need one hundred pages? Do not send them all. Search first, and send the best parts.

### 30. Dos and don’ts

**Picture:** Two columns with three rules each.

1. Three things to do. Before you change a prompt, count its tokens, and measure the first word.
2. Send only the text that helps with the question.
3. Put the most important rule at the start, or close to the question, and test it.
4. And three things not to do. Do not leave a key rule in the middle of a long text.
5. In tests, many models miss a line in the middle more often than one at the start or the end.
6. Do not send more pages only because the model has room for them.
7. And do not use the shares to explain an answer. Most heads are hard to read.

### 31. The whole picture

**Picture:** One drawing: the prompt, the tokens with their shares, the store, the answer. Then your turn with three steps.

1. Here you see it all in one picture. The prompt becomes tokens.
2. Each token takes a share from each token before it, most from the best match.
3. So the word “it” finds the card, and the model can answer the customer.
4. But each extra page gives each token more to compare, and the first word comes later.
5. Now open the longest prompt in your own project, and count its tokens.
6. Take out one part that does not help, and measure the time to the first word again.

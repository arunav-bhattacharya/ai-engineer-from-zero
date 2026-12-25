# Attention: storyboard

**Claim:** Each token looks at all earlier tokens and takes most from the ones that match. So a text of double length needs about four times the work.

**The idea:** Grace writes to her bank: the card was declined because it had expired. The model must find out that the word “it” means the card. Grace also comes to a party in a house, and at home her washing machine leaks. She says hello to each guest who is there, talks longest with the plumber, and goes home with a mix of advice. A token does the same with the tokens before it.

| Real thing | In the story |
|---|---|
| A token | A guest |
| The query | The question that a guest brings |
| The key | What a guest says first: name and job |
| The value | What a guest tells you |
| The weight | The share of time for each talk |
| The new numbers of the token | The mix of advice that Grace takes home |
| The causal mask | The order of arrival: you greet only the people who are there |
| The KV cache | The guests do not greet each other again when a new guest comes |

## Where the comparison stops

1. Grace can skip a guest, but a token scores each earlier token. Step 14 says it.
2. The scores, shares and the mix are the output of a small example with made-up numbers (toy_attention.py). The table in step 10 has random numbers, so only its zeros have a meaning.
3. Heads and layers have no partner at the party, so step 11 is flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | What does this word mean? | Software | 24 s |
| 2 | Each word starts alone | Flat | 28 s |
| 3 | Grace comes to a party | Party | 28 s |
| 4 | She goes home with a mix | Party | 24 s |
| 5 | A token does the same | Flat | 27 s |
| 6 | A question, a name, an answer | Both | 28 s |
| 7 | One score for each token | Flat | 28 s |
| 8 | Scores become shares | Flat | 24 s |
| 9 | The shares make the mix | Flat | 29 s |
| 10 | Only the guests who are there | Party and flat | 29 s |
| 11 | Many rounds side by side | Flat | 25 s |
| 12 | Twice the text, four times the work | Both | 25 s |
| 13 | Nobody says hello twice | Both | 32 s |
| 14 | A large party, short talks | Both | 30 s |
| 15 | Give it less to read | Both | 29 s |

Total: about 6:49.

### 1. What does this word mean?

**Picture:** Grace with her phone. The app of her bank, her message. The word it lights up, then the word card, and a thin line goes from one to the other. The model comes out behind the window.

1. Grace wants to pay with her card, and the payment fails.
2. She writes to the app of her bank: the card was declined because it had expired.
3. You know at once that the word “it” means the card.
4. The app sends the sentence to a model, and the model must find this too.
5. So how does a model know what such a small word means?

### 2. Each word starts alone

**Picture:** The sentence as tokens in a row. Below, the token “it” with a short list of numbers. Then a second sentence about a bus: the same token, the same numbers.

1. A model reads tokens, small pieces of text, and in this example each word is one token.
2. It changes each token into a list of numbers.
3. Look at another sentence: the bus was late because it had a flat tire.
4. Now the word “it” means the bus.
5. But at the start, the token has the same numbers in both sentences.
6. So these numbers cannot say what the word means, and the token needs something from its neighbors.

### 3. Grace comes to a party

**Picture:** A living room with a sofa, a table with drinks and a garland. Four guests stand there. Grace comes in at the door. She goes from one guest to the next, and at each one a card with the job shows.

1. In the evening, Grace goes to a party in the house of a friend.
2. At home, her washing machine leaks, and she does not know what to do.
3. Four guests are there before her.
4. She does what most people do: she goes to each guest and says hello.
5. Each guest says a name and a job: a baker, a plumber, a teacher, a nurse.
6. The plumber knows about leaks, so Grace talks longest with the plumber.

### 4. She goes home with a mix

**Picture:** The same room. At the right, a paper with the name What Grace takes home fills, one line for each guest. The line of the plumber has the longest bar.

1. The plumber says: the hose is old, so buy a new one.
2. The teacher had such a leak too, and says: first close the water tap.
3. The baker and the nurse tell Grace a little about their day.
4. So Grace hears something from each guest, but most of it comes from the plumber.
5. She came with a question, and she goes home with a mix of answers.

### 5. A token does the same

**Picture:** The tokens in a row. The last one, it, sends a line to each token before it. The line to card is thick, the others are thin. Then the word attention comes in below.

1. The token “it” does the same with the tokens before it.
2. It looks at the tokens card, was, declined and because, one after the other.
3. It takes most from the token that matches best, and here that is card.
4. It takes a little from the others.
5. After this, its numbers have a part of the meaning of card.
6. This step is called attention, because the token listens more to one word than to the others.

### 6. A question, a name, an answer

**Picture:** Three rows. At the left Grace or the plumber with a card of words, at the right the token with a small list: query, key, value.

1. For this, each token makes three lists of numbers, and each list has its own job.
2. The query is the question that a token brings, as Grace asks: who knows about a leak?
3. The key says what a token is, as a guest says: I am a plumber.
4. The value is what a token gives, as the plumber gives advice.
5. Nobody writes these lists by hand.
6. The model learns in its training how to make them.

### 7. One score for each token

**Picture:** The query of it at the left: 3.0, 0.4, 0.0. At the right the keys of the five tokens, one row each. The scores fill in: 1.73, 0.02, 0.58, 0.05, 0.87.

1. Look at the numbers of a small example.
2. The program compares the query of “it” with the key of card: the score is one point seven three.
3. It multiplies the numbers in pairs, adds them, and divides the sum to keep it small.
4. With the key of was, the score is almost zero.
5. It does this for each token, and also for the token “it” itself.
6. A high score means that the question and the key match well.

### 8. Scores become shares

**Picture:** The same five rows. Next to each score a bar grows: 47.6%, 8.6%, 15.0%, 8.8%, 20.0%. At the bottom one bar of 100% with the five parts.

1. Then the program changes the scores into shares, and together they are one hundred percent.
2. Card gets about forty-eight percent, more than all the others.
3. The token “it” keeps twenty percent for itself.
4. Declined gets fifteen, and the two other words get about nine each.
5. Grace has only one evening too, so a long talk with one guest leaves less time for the others.

### 9. The shares make the mix

**Picture:** The values as two bars for each token: thing and action. The five values flow into one box: 0.57 thing, 0.18 action. The box goes into the token it.

1. With these shares, the program mixes the values.
2. In this example, a value has two numbers: how much a thing, and how much an action.
3. The value of card is all thing, and the value of declined is mostly action.
4. Card has the largest share, so the mix is mostly thing.
5. The token “it” adds this mix to its own numbers.
6. Now the token knows more than at the start: it means a thing, and most of that comes from card.

### 10. Only the guests who are there

**Picture:** The room: a guest who is not there yet stands pale outside the door. Then the table from the program at the right: rows look, columns are looked at, with empty places for the later tokens.

1. Grace can greet only the guests who are already there.
2. She cannot talk to a guest who comes one hour later.
3. A token also looks only at the tokens before it and at itself.
4. In this table, each row is a token that looks, and a zero is a token that comes later.
5. The reason is simple: when a model writes, the next words do not exist yet.
6. This rule is called causal mask, because it covers all the later tokens.

### 11. Many rounds side by side

**Picture:** One small grid becomes a row of grids with the name heads. Then three layers above each other with arrows from one to the next.

1. One such round finds only one kind of match.
2. So a model does many of them side by side, and each one is called a head.
3. Each head learns to look for something else.
4. One older large model, GPT-3, has ninety-six heads in each layer.
5. The next layer starts with the new numbers, and does it all again.
6. Large models have dozens of these layers.

### 12. Twice the text, four times the work

**Picture:** Two rings of guests, 10 and 20, with a line for each greeting: 45 and 190. Then two squares for the tokens: 1,000 and 2,000, the second one four times as large.

1. Now count all the greetings at a party.
2. With ten guests, that is forty-five greetings.
3. With twenty guests, it is one hundred ninety, about four times as many.
4. With tokens it is the same: one thousand tokens need about five hundred thousand scores.
5. Two thousand tokens need about two million.
6. This is one reason why long texts are slow, and why each model has a limit.

### 13. Nobody says hello twice

**Picture:** The room: a new guest comes and goes round, the others stay. Then the flat row: the saved keys and values of the old tokens in a box, and only the new token makes a new pair.

1. When a new guest comes, the other guests do not greet each other again.
2. A model that writes an answer adds one token after the other.
3. The keys and values of the older tokens do not change, because they cannot see the new one.
4. So the program saves them, and only the new token makes its own.
5. This store is the KV cache: K is for key, V is for value, and a cache keeps things for later.
6. It saves much time, but it needs more memory with each new token.

### 14. A large party, short talks

**Picture:** The share bar of a small party and of a large party: the part of the plumber gets thin. Then a long prompt with one rule in the middle that turns pale.

1. At a very large party, Grace has only a short time for each guest.
2. So the talk with the plumber gets short too.
3. In a long text, the shares get small in the same way.
4. Then an important rule in the middle can get very little weight.
5. One thing is different: Grace can skip a guest, but a token scores each token before it.
6. And the shares do not explain why a model gave an answer, because most heads are hard to read.

### 15. Give it less to read

**Picture:** The pairs one last time: guest and token, question and query, job and key, advice and value. Then the message of Grace with the right answer. Then a long prompt that gets shorter, with its rule at the start.

1. So a guest is a token, and the question of Grace is the query.
2. The job that a guest says is the key, and the advice is the value.
3. In this way, the word “it” finds the card, and the bank can offer Grace a new one.
4. Now open the longest prompt that you use.
5. Take out all the text that does not help with the question.
6. Then look for your most important rule, and do not leave it in the middle.

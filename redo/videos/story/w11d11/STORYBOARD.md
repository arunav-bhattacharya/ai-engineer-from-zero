# Long context without quadratic cost: storyboard

**Claim:** If each token reads all earlier tokens, twice the text is almost four times the work. A window makes it cheap, but it forgets, so test a fact from page two.

**The idea:** Nina gives a long rental contract to a chat app, and the app misses a rule on page two. In a hospital, the nurse of each shift reads only the last four pages at the bed, because the time is short. The ward doctor reads the full file, because the doctor decides when Nina goes home. A model does the same with window layers and global layers.

| Real thing | In the story |
|---|---|
| A token | One page of the file |
| A window layer: each token reads only the last few | The nurses, one for each shift |
| The memory of a window layer, with a fixed number of places | The clipboard with four pages |
| A global layer: each token reads all before it | The ward doctor |
| The memory of a global layer, which grows with each token | The full file on the desk of the doctor |
| The rule that the model misses | The line about the third floor, on page two |

## Where the comparison stops

1. A layer also gives its result to the next layer, so a weak trace of page two can still arrive. Step 11 says it.
2. Attention sinks have no partner in the hospital, so step 12 shows them flat.
3. The answer in step 1 is an example. The counts, the memory and the tests in step 14 are real runs on our computer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The rule on page two | Software | 31 s |
| 2 | Each token looks back | Software | 28 s |
| 3 | One more page for each shift | Hospital | 31 s |
| 4 | The clipboard at the bed | Hospital | 29 s |
| 5 | The way home | Hospital | 27 s |
| 6 | One person reads all pages | Hospital | 24 s |
| 7 | Each part has its place | Both | 31 s |
| 8 | A window of four | Software | 27 s |
| 9 | One more line of code | Code | 29 s |
| 10 | A long text saves more | Software | 26 s |
| 11 | A summary of a summary | Software | 31 s |
| 12 | The first tokens must stay | Software | 34 s |
| 13 | Nurses and a doctor in one model | Both | 30 s |
| 14 | One fact in three places | Software | 32 s |
| 15 | Try it | Both | 27 s |

Total: about 7:16.

### 1. The rule on page two

**Picture:** Nina with her phone and the chat app. She sends the contract, and the answer says that it has no rule about dogs. At the right page two of the contract opens with the rule. Below, the text fits into the limit of the model.

1. Nina wants to rent a flat, and the contract has more than forty pages.
2. She gives it to a chat app and asks: can I keep a dog?
3. The app answers: the contract does not say anything about dogs.
4. But page two has this rule: the tenant must not keep dogs.
5. The model in the app can take thirty-two thousand tokens: small pieces of text.
6. The contract has only twenty-eight thousand, so it fits.
7. Why does the model not find the rule on page two?

### 2. Each token looks back

**Picture:** A row of twelve tokens. Under it a grid fills row by row: one read, two reads, twelve reads. Beside it the grid for twenty-four tokens, with squares of the same size.

1. A model works in layers, one after the other.
2. In a layer, each token looks back at all tokens before it, and this is called attention.
3. Take a short text with twelve tokens.
4. The first token reads only itself, the second reads two, and the last one reads all twelve.
5. Together, that is seventy-eight reads.
6. A text with twenty-four tokens needs three hundred.
7. So twice the text is almost four times the work.

### 3. One more page for each shift

**Picture:** A hospital room with Nina in bed and a nurse. At the right the pages that each nurse reads grow as columns: one, two, up to twelve.

1. Nina once saw the same problem in a hospital.
2. She had a broken leg, and she stayed there for some days.
3. The first page of her file is about the leg, and each shift adds one more page.
4. Say that each nurse reads the full file when the shift starts.
5. The first nurse reads one page, and the twelfth nurse reads twelve.
6. Twelve nurses read seventy-eight pages, the same number as before.
7. If Nina stays twice as long, the nurses read three hundred pages.

### 4. The clipboard at the bed

**Picture:** The same room, now with a clipboard at the bed. At the right the clipboard from the front with four places. A new page comes in, and the oldest one leaves.

1. A nurse has many patients, and only a few minutes when the shift starts.
2. So a clipboard hangs at the bed, with the last four pages of the file.
3. When a new page comes, the oldest of the four leaves the clipboard.
4. Now each nurse reads four pages at most, and twelve nurses together read forty-two.
5. For most things this is enough: the last night, the pain, the next medicine.
6. And if Nina stays longer, a nurse still reads only four pages.

### 5. The way home

**Picture:** Nina stands beside the bed on crutches. The four pages on the clipboard are good, and a taxi is ordered. Then page two appears alone, far from the clipboard: third floor, no lift.

1. One morning, Nina can go home.
2. The last four pages look good: little pain, and she walks well on crutches.
3. So the nurse prepares everything, and a taxi comes at two o'clock.
4. But page two says: Nina lives on the third floor, and the house has no lift.
5. She cannot climb three floors on crutches yet.
6. This page left the clipboard long ago, so the nurse does not see it at the bed.

### 6. One person reads all pages

**Picture:** The desk of the ward doctor with the full file. The doctor finds page two. Then Nina learns to climb stairs, and the taxi comes one day later.

1. The ward doctor has the full file on the desk.
2. The doctor decides when a patient goes home, and reads all pages before that.
3. On page two, the doctor finds the third floor without a lift.
4. So Nina first learns to climb stairs on crutches, and she goes home one day later.
5. Not every nurse needs the full file, but one person must read all pages.

### 7. Each part has its place

**Picture:** Left the hospital, right the model. Row by row: page and token, nurses and window layer, clipboard and small memory, doctor and global layer, full file and growing memory.

1. A model can share the work in the same way.
2. A page of the file is a token.
3. The nurses are a window layer: each token reads only the last few tokens.
4. The clipboard is the memory of this layer, with a fixed number of places.
5. The ward doctor is a global layer: each token reads all tokens before it.
6. The full file is the memory of this layer, and it grows with each new token.
7. This memory of a layer is called the KV cache.

### 8. A window of four

**Picture:** The same row of twelve tokens and the same grid as before, now with a window that moves down. The rule stands in token three, the question in token twelve.

1. Look again at the text with twelve tokens, now with a window of four.
2. Each token reads itself and the three tokens before it.
3. That is forty-two reads, not seventy-eight.
4. Now put the rule about dogs into token three, and the question of Nina into the last token.
5. The last token reads only tokens nine to twelve.
6. The rule stands outside this window, so the last token does not see it directly.

### 9. One more line of code

**Picture:** The lines of the program at the left. At the right its real output: the count and the last row for each picture.

1. A small program draws these pictures, and one line of its code makes the difference.
2. The first rule says: a token reads only itself and the tokens before it.
3. The second rule adds the window, so each token reads only the last few.
4. We ran the program, and without the window it counted seventy-eight reads.
5. The last token has twelve marks, one for each token that it reads.
6. With the window it counted forty-two, and the last token has only four marks.

### 10. A long text saves more

**Picture:** Two bars on one scale for a text of 131,072 tokens: full attention goes over the full width, the window is a small piece. Below the same for a short text.

1. How much does a window save with a real text?
2. Take a text with one hundred thirty-one thousand tokens, as long as a thick book.
3. In one layer, full attention needs eight point six billion reads.
4. A window of four thousand tokens needs only half a billion.
5. That is sixteen times less work.
6. And for a text of twice this length, the window needs only about twice the work.

### 11. A summary of a summary

**Picture:** Layers as rows of tokens, one above the other. A path climbs from layer to layer and goes back one window each time. The colour of the rule becomes paler with each layer.

1. Here the picture of the nurses has a limit.
2. A layer gives its result to the next layer, and this result is a kind of summary.
3. So the second layer can look back a little further, and the third layer further again.
4. The model Mistral 7B has thirty-two layers, each with a window of four thousand tokens.
5. In theory, a trace of page two can travel through all these layers to the end.
6. But it arrives as a summary of a summary, and small details get lost.

### 12. The first tokens must stay

**Picture:** The grid with the window. The first two columns light up: each token reads them too. The rule in token three stays outside.

1. A window has one more problem, and the hospital has nothing like it.
2. A model gives a lot of attention to the first tokens of a text, even if they mean nothing.
3. Researchers call them attention sinks.
4. When the window drops these tokens, the answers of the model become very bad.
5. So each token also reads the first two, and our small picture now has fifty-seven reads.
6. This keeps the model stable, also in a very long chat.
7. But the rule about dogs is in token three, so the last token still does not see it.

### 13. Nurses and a doctor in one model

**Picture:** Thirty-four layers as thin bars: twenty-nine light, five navy. Below the memory in scale: with five global layers, with only global layers, and a model with only windows.

1. So many new models use both kinds of layers.
2. Gemma three from Google, in its small version, has thirty-four layers.
3. Twenty-nine of them are window layers, and five are global layers.
4. For the text of a thick book, all layers together need two point six gigabytes of memory.
5. If every layer reads everything, the same model needs seventeen gigabytes.
6. Mistral 7B has only window layers, and half a gigabyte is enough for any length.
7. But then no layer keeps page two.

### 14. One fact in three places

**Picture:** A table with three models and three places: start, middle, end. The cells fill with the real results.

1. Does a model find page two? Test it with one fact in three places.
2. We trained two very small models to find one number in a short text.
3. The first one has only window layers, and it found the number only near the end.
4. The second one has one global layer, and it found the number in all three places.
5. Then a larger model on our computer read the contract of Nina, with the rule in three places.
6. Eight of its layers read everything, and it found the rule each time.

### 15. Try it

**Picture:** Left the clipboard and the full file, right three rows with what to do. Then the last sentence.

1. The number on a model card says how much text goes in, not what the model finds.
2. So open the config file of your model, and count the global layers.
3. Then take your longest text, and put one fact at the start, in the middle and at the end.
4. Ask for this fact each time, and compare the answers.
5. A window makes a long text cheap, but one part of the model must still read page two.

# One decoder block, with shapes: storyboard

**Claim:** A right shape does not prove right data, so check the values too.

**The idea:** Jack splits a table of numbers into two heads, and every shape is right, but each head gets the wrong numbers. He knows the mistake from a trip of his team: he cut one stack of sheets in the middle, so the hotel kitchen got a room sheet. The repair is the same in both worlds: first a row for each person or token, then one column for each side.

| Real thing | In the story |
|---|---|
| A token | A colleague |
| One half of its eight numbers | One sheet |
| The stored order of the numbers | The stack, person after person |
| The two heads | The kitchen and the front desk |
| Reshape, then swap the axes | A row for each colleague, then one column for each side |

## Where the comparison stops

1. The comparison explains only the split into heads. The norm, the feed-forward network, softmax and the rotation have no partner in it; they are flat.
2. People see a wrong sheet when they read it. Code does not see wrong numbers: no error comes.
3. The loss curve and the scores of the softmax step are examples. The shapes, the row sums, the score 2.8867 and the parameter counts come from the scripts of the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The code runs | Flat | 16 s |
| 2 | The loss never falls | Flat | 16 s |
| 3 | Three tokens, eight numbers each | Flat | 28 s |
| 4 | Blocks in a chain | Flat | 24 s |
| 5 | Attention with two heads | Flat | 15 s |
| 6 | The direct cut | Flat | 30 s |
| 7 | One stack, two desks | 3D | 25 s |
| 8 | The right number, the wrong sheets | Both | 21 s |
| 9 | A row for each colleague | 3D | 19 s |
| 10 | Divide first, then swap | Flat | 17 s |
| 11 | Add to the input | Both | 21 s |
| 12 | A norm, then a wider list | Flat | 19 s |
| 13 | The larger half | Flat | 16 s |
| 14 | Scores become parts of one | Flat | 16 s |
| 15 | Two places for one function | Flat | 16 s |
| 16 | A quiet bug | Flat | 27 s |
| 17 | Attention ignores the order | Flat | 29 s |
| 18 | Only the distance counts | Flat | 24 s |
| 19 | What to remember | Flat | 32 s |

Total: about 6:49.

### 1. The code runs

**Picture:** Jack beside his code. Each line gets a tick. At the right a table of squares with its rows and columns.

1. Jack writes the attention part of a language model from scratch, for a talk to his team.
2. The code runs, and every shape looks right.
3. A shape is the size of a table of numbers: how many rows, and how many columns.

### 2. The loss never falls

**Picture:** A chart of the loss draws a flat line. Below it: shapes right, result wrong.

1. Then the training starts.
2. The loss, the number that measures the mistakes, never falls.
3. So the model learns nothing.
4. How can every shape be right, and the result still be wrong?
5. Keep that question in mind.

### 3. Three tokens, eight numbers each

**Picture:** Three word cards. Each one gets a row of eight squares. The table goes through a block, and a table of the same size comes out.

1. Jack makes the model very small, so that he can follow each number.
2. His text has three tokens, the small pieces of text that a model reads.
3. First, each token becomes a list of eight numbers.
4. So the text is now a table with three rows and eight columns.
5. This table goes into a decoder block, the part that a language model repeats many times.
6. A table of the same size comes out: three rows and eight columns.

### 4. Blocks in a chain

**Picture:** One block after the other, up to number 32, with the same shape between them. At the end the table of scores.

1. This is the key fact of the design.
2. Because the size stays the same, the output of one block can go directly into the next one.
3. A real model, Llama three with eight billion numbers, has thirty-two such blocks.
4. At the end, a last step gives each token one score for each token in its vocabulary.
5. A block keeps the shape, so you can stack many blocks.

### 5. Attention with two heads

**Picture:** Arrows from the third token to the tokens before it. Then two heads, and each one gets half of each row.

1. Inside the block, attention lets each token take information from the tokens before it.
2. Several heads do this side by side.
3. A head is one small copy of attention, and each head gets a part of every token.

### 6. The direct cut

**Picture:** The six halves in their stored order. The cut falls in the middle. Head one gets 1a, 1b, 2a.

1. Jack has two heads, so each head must get four of the eight numbers of each token.
2. He cuts the table directly into two pieces.
3. Pause, and make a guess.
4. What does the first head get?
5. It gets all of token one, and the first half of token two.
6. The computer reads the numbers in their stored order, and it does not know what a token is.
7. The shape is exactly right, and the numbers are in the wrong place.

### 7. One stack, two desks

**Picture:** Three colleagues with two sheets each, the stack, the hotel kitchen and the front desk. The stack is cut, and three sheets go to each side.

1. Jack knows this mistake from a trip with his team.
2. Three colleagues fill in two sheets each.
3. The food sheet is for the hotel kitchen, and the room sheet is for the front desk.
4. He puts all six sheets in one stack, person after person.
5. Then he cuts the stack in the middle.
6. The kitchen gets three sheets, and the front desk gets three sheets.

### 8. The right number, the wrong sheets

**Picture:** The sheets at the kitchen and at the front desk, two of them are red. Then each object gets its real name: token, half of a list, head.

1. Each side has the right number of sheets, so nobody complains.
2. But the kitchen has a room sheet, and the food sheet of the third colleague is at the front desk.
3. In the model, each colleague is a token, and each sheet is one half of its eight numbers.
4. The kitchen and the front desk are the two heads.

### 9. A row for each colleague

**Picture:** The sheets lie in three rows of two. The first column goes to the kitchen, the second one to the front desk.

1. So Jack takes all the sheets back, and he gives each colleague a row of two sheets.
2. Now he takes the first sheet of each row for the kitchen, and the second one for the front desk.
3. The kitchen has all the food sheets, and the front desk has all the room sheets.

### 10. Divide first, then swap

**Picture:** The real code in two parts. The table is divided into halves, then each head gets one column of halves.

1. The repair has two steps.
2. First divide each token into its two halves.
3. Then swap two axes of the table, so that each head gets one half of every token.
4. A right shape does not prove right data.
5. Test the values too.

### 11. Add to the input

**Picture:** The input goes past attention and comes together with the change. Then a document and the people who add to it.

1. After attention, the block does not replace its input.
2. It adds its result to the input.
3. Think of a document that thirty-two people edit one after the other.
4. Each person adds a few changes, and nobody deletes the text.
5. So the first signal passes through all the blocks, and a deep model can learn.

### 12. A norm, then a wider list

**Picture:** Bars that are too different become calm. A row of eight squares becomes sixteen, and then eight again.

1. Before each half of the block, one more step keeps the numbers in a stable range.
2. This step is a norm.
3. The second half is the feed-forward network.
4. It works on each token alone.
5. It makes the list of numbers longer, changes it, and makes it short again.

### 13. The larger half

**Picture:** Two bars in scale: 176 million and 42 million. Then input plus change.

1. Attention has the famous name, but this second half is larger.
2. In each block of the Llama model, it holds about one hundred and seventy-six million numbers.
3. Attention holds about forty-two million.
4. So each block adds a change, and the input stays.

### 14. Scores become parts of one

**Picture:** Three scores go through softmax and become three parts of one bar.

1. Now the scores must become the next token.
2. A function with the name softmax does this.
3. It changes a row of scores into parts that add up to one.
4. A model uses it in two places, and people often confuse them.

### 15. Two places for one function

**Picture:** The path of the model. Softmax one is inside the block, softmax two at the end, each with its result.

1. The first softmax is inside attention.
2. It decides how much each earlier token counts.
3. The second one is at the end of the model.
4. It gives each token of the vocabulary a probability, and the next token comes from there.

### 16. A quiet bug

**Picture:** The temperature is connected to the second softmax only. Then the real row sums of the bug, and the four bugs of the script.

1. Temperature is the setting that makes answers more or less varied.
2. It acts only on the second softmax, and attention stays the same.
3. This place has a quiet bug too.
4. If the softmax runs along the wrong side of the table, no error comes.
5. The page has a script with four such shape bugs, and only one of them stops the program.
6. So for each softmax, ask what its parts add up over.

### 17. Attention ignores the order

**Picture:** Two sentences with the same words. Then a dial for each token, with a larger angle at each position.

1. One thing is still missing.
2. Attention alone does not know the order of the tokens.
3. For its scores, "dog bites man" and "man bites dog" are the same set.
4. Most open models add the order with a rotation.
5. The method has the name RoPE.
6. It turns the numbers of each token by an angle and the angle grows with the position of the token.
7. Then attention compares two tokens, and only the difference between their angles counts.

### 18. Only the distance counts

**Picture:** Two pairs of dials, five and three, 105 and 103, with the same angle between them and the same score. A fast and a slow dial.

1. So take the positions five and three, and then one hundred and five and one hundred and three.
2. Both pairs are two steps apart, so both get the same score.
3. Some numbers turn fast, and they track near tokens.
4. Others turn slowly, and they track far ones.
5. With this rotation, a score depends on the distance between two tokens, and not on their place.

### 19. What to remember

**Picture:** Six cards, one for each idea of the lesson. Then the script with four bugs.

1. Every shape in the code of Jack was right, but each head got the wrong numbers.
2. A direct cut mixed the tokens, and no error came.
3. A block keeps the shape, so blocks stack.
4. Each block adds its change to the input.
5. Temperature acts only on the last softmax.
6. And a rotation gives attention the distance between tokens.
7. Now go to the page, and run the script with the four shape bugs.
8. Repair them one at a time, and check the values after each repair.

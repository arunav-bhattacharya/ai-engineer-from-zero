# One decoder block, with shapes: storyboard

**Claim:** A right shape does not prove right data. So test one value that you know, not only the size of the table.

**The idea:** Jack writes one decoder block from scratch, because his team runs a model on its own server. The code runs, but the loss stays the same: a direct cut gives each head the wrong numbers. The comparison comes one time: six sheets of three hotel guests in one stack. Then the film goes through the block with three tokens, and Jack finds three quiet bugs with tests on the values.

| Real thing | In the story |
|---|---|
| A token | A guest |
| One half of its eight numbers | One sheet |
| The row of numbers in memory | The stack, guest after guest |
| The two heads | The kitchen and the desk |
| Reshape, then swap the axes | A row for each guest, then one column for each place |

## Where the comparison stops

1. The comparison explains only the cut into heads. The norm, the feed-forward network, the softmax and the rotation have no partner in it.
2. A cook sees a wrong sheet when he reads it. Code does not see wrong numbers, and no error comes.
3. The loss, the parts of the softmax row and the sum with 2.0 and 0.1 are examples. The shapes, the row sums and the parameter counts come from the scripts and the worked example of the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The rows that mix |  | 41 s |
| 2 | The code runs, and learns nothing |  | 27 s |
| 3 | A shape |  | 35 s |
| 4 | One block, two heads |  | 38 s |
| 5 | One stack of sheets |  | 28 s |
| 6 | A row for each guest |  | 19 s |
| 7 | The direct cut |  | 35 s |
| 8 | Two steps in the code |  | 34 s |
| 9 | A score for each pair |  | 41 s |
| 10 | Add, do not replace |  | 29 s |
| 11 | The larger half |  | 31 s |
| 12 | From the last block to the next token |  | 28 s |
| 13 | The order of the tokens |  | 40 s |
| 14 | The full job: test the values |  | 38 s |
| 15 | The full job: two more quiet bugs |  | 32 s |
| 16 | When do you need this? |  | 32 s |
| 17 | Dos and don’ts |  | 37 s |
| 18 | The whole picture, and your turn |  | 35 s |

Total: about 9:59.

### 1. The rows that mix

**Picture:** Jack at his desk, the terminal with the run of block.py and then the training with a loss that stays, and behind the scene his block of a language model. Three rows go in, one for each word. Three rows come out, but each one has the pieces of two words. Then the name of the topic, and the pieces go to their right places.

1. Jack builds one part of a language model, the kind of AI that writes text.
2. He sends in three words: dog bites man. The model works with numbers, so each word is one row.
3. A new table comes out. It has the right size, and the program shows no error.
4. But look at the colors: each row now has the numbers of two words.
5. So the model trains for hours, and it learns nothing.
6. This part is the decoder block: a language model sends each text through many of them.
7. In this video, you build one, find this silent fault, and write a test that catches it.

### 2. The code runs, and learns nothing

**Picture:** Jack, the editor with his block, the terminal with the training.

1. The team of Jack runs a language model on its own server, and he wants to know what is inside.
2. So he writes this block from scratch, and he trains a very small model with it.
3. The number that measures the mistakes is the loss, and it must fall.
4. But the loss stays the same, and the terminal shows no error.
5. So Jack does not know where to look.

### 3. A shape

**Picture:** A small table of numbers with its shape, first with three rows, then with two.

1. Perhaps a table in the code has the wrong size, so Jack checks the sizes first.
2. His text has three tokens: the small pieces of text that a model reads.
3. The model keeps eight numbers for each token.
4. So the text is a table with three rows and eight columns.
5. Python shows this size with one word, shape: three, eight.
6. With a text of two tokens, the shape is two, eight.
7. A shape is only the size of a table. It says nothing about the numbers in it.

### 4. One block, two heads

**Picture:** The table goes into the block, the two heads inside, and a table of the same size comes out.

1. A table goes into the block, and a table of the same size comes out.
2. So the output of one block can go directly into the next one.
3. The first part of the block is attention.
4. In attention, each token takes information from the tokens before it.
5. Two heads do this side by side, and a head is one small copy of attention.
6. The two heads share the work, so each head gets four of the eight numbers of each token.
7. Jack must cut the table for the two heads, and this is the place of his mistake.

### 5. One stack of sheets

**Picture:** A hotel in 3D: Jack at the front desk with six sheets in one stack, a pile for the kitchen and a pile for the desk.

1. The same mistake can happen at the front desk of a hotel.
2. Three guests fill in two sheets each: a food sheet and a room sheet.
3. All six sheets lie in one stack, guest after guest.
4. The clerk cuts the stack in the middle: three sheets for the kitchen, and three for the desk.
5. The number is right, but the kitchen has a room sheet, and one food sheet is missing.

### 6. A row for each guest

**Picture:** The sheets in three rows of two, then one column goes to the kitchen and one to the desk.

1. So the clerk starts again, and gives each guest a row of two sheets.
2. Then the clerk takes the first column for the kitchen, and the second column for the desk.
3. Now the kitchen has all the food sheets, and the desk has all the room sheets.

### 7. The direct cut

**Picture:** The wrong line in the editor, the row of all numbers in memory, and the two heads.

1. Jack uses reshape, a function that cuts a table into a new shape.
2. His line asks for two heads, three tokens and four numbers.
3. The computer keeps the numbers in one long row, token after token.
4. So reshape cuts this long row in the middle, and each head gets twelve numbers.
5. The first head gets all of token one, and then the first half of token two.
6. It gets nothing of token three.
7. The shape is right, so no error comes, but the numbers are in the wrong place.

### 8. Two steps in the code

**Picture:** The right line in the editor, the table with a row per token and two halves, then the two heads.

1. The code needs the same two steps.
2. A guest is a token, and a sheet is one half of its eight numbers.
3. First, reshape to three tokens, two halves, four numbers.
4. Now each row is still one token.
5. Then swap the first two axes, and an axis is one direction of the table.
6. The first head gets the first half of each token, and the second head gets the second half.
7. The wrong line had the same shape: two, three, four. Only now the numbers are right.

### 9. A score for each pair

**Picture:** One head: three tokens against three tokens, the later ones closed, one row as parts of one.

1. Another bug can hide in the next lines, so Jack follows the numbers through the block.
2. A head gives each pair of tokens a score: how much does one token need the other?
3. Three tokens give a table of nine scores.
4. A token must not see the tokens after it, so the code closes these cells.
5. Then a function called softmax changes each row into parts that add up to one.
6. For example, token three takes six tenths from token two and three tenths from token one.
7. The last tenth comes from token three itself.
8. With these parts, the head mixes the numbers of the tokens.

### 10. Add, do not replace

**Picture:** A row of numbers, a small change, and the sum.

1. Now attention has a result, and it does not replace the input.
2. It adds the result to the input.
3. For example, the input is two, the result is one tenth, and the output is two point one.
4. This is called a residual connection.
5. So the first text is not lost, also after thirty-two blocks.
6. And before each part, a norm keeps the numbers in a stable range, not too big and not too small.

### 11. The larger half

**Picture:** The feed-forward network: eight numbers, sixteen, eight. Then two bars with the size of attention and feed-forward.

1. The second part of the block is the feed-forward network.
2. It works on each token alone: eight numbers become sixteen, and then eight again.
3. The team of Jack runs a real model: Llama three, with eight billion parameters.
4. Parameters are the numbers that a model learns, and they fill the memory of the server.
5. In each block, attention has about forty-two million of them.
6. The feed-forward network has about one hundred and seventy-six million, four times as many.

### 12. From the last block to the next token

**Picture:** The last row of the table becomes scores for ten tokens, then probabilities, and one token wins.

1. After the last block, the model needs the next token.
2. It takes the row of the last token, and it gives a score to each token that it knows.
3. The small model knows ten tokens, so the row has ten scores.
4. Then a second softmax changes the scores into probabilities.
5. Temperature, the setting that you know from an API, acts only here.
6. It does not change the softmax inside attention.

### 13. The order of the tokens

**Picture:** Two sentences with the same words, then two arrows that turn with the position.

1. One part is still missing: attention does not see the order of the tokens.
2. Dog bites man, and man bites dog: the same three tokens give the same scores.
3. Two numbers make a point, and the model can turn a point by an angle.
4. So it turns the numbers of each token, and the angle grows with the position.
5. Attention compares two tokens, and only the difference of their angles counts.
6. Take positions five and three, and then one hundred and five and one hundred and three.
7. Both pairs are two steps apart, so both get the same score.
8. This method is called RoPE.

### 14. The full job: test the values

**Picture:** The four questions at the left. At the right the assert and the terminal.

1. Jack knows each step of the block now, so he can test his code with four questions.
2. First: do the shapes fit?
3. Yes, and this is the easy case, because Python stops with an error when they do not fit.
4. Second: does each head hold the right numbers?
5. He takes one token that he knows, and he compares its first half with the row in head one.
6. An assert does this, and an assert stops the program when something is false.
7. With the old line, the test fails at once.
8. With the two steps, it passes.

### 15. The full job: two more quiet bugs

**Picture:** The last two questions, the row sums, the closed cells, and the loss that falls.

1. Third: does each row of the softmax add up to one?
2. No, because his softmax runs down the columns, and not along the rows.
3. He changes this setting, and each row adds up to one.
4. Fourth: can a token see a later token?
5. Yes, because Jack forgot to close these cells, and now he adds the line.
6. So he had three bugs, and not one of them gave an error.
7. Jack trains the small model again, and now the loss falls.

### 16. When do you need this?

**Picture:** Three questions with a choice for each one.

1. Do you need this in your daily work?
2. Do you only send texts to the API of a provider?
3. Then you need no shapes, and this picture of a block is enough.
4. Do you run a model on your own server?
5. Then read its config file, because these sizes tell you how much memory it needs.
6. Do you change the code of a model, or train one?
7. Then write the shape next to each line, and test the values too.

### 17. Dos and don’ts

**Picture:** Two columns with ticks and crosses.

1. A few rules help with each table of numbers.
2. Start with three tokens, because you can check them by eye.
3. Write the shape as a comment next to each line.
4. Test one value that you know, because a right shape can hold wrong numbers.
5. Say for each softmax what adds up to one.
6. Do not use reshape to swap two axes, because it only cuts the row again.
7. Do not wait for an error, because most of these bugs are quiet.
8. And do not start a long training before the small test passes.

### 18. The whole picture, and your turn

**Picture:** The way of three tokens through the block, with the shape at each point.

1. So this is the whole picture.
2. Three tokens go in as a table, and each head gets one half of each token.
3. Attention mixes the tokens, and the feed-forward network works on each one alone.
4. Each part adds its result, and a table of the same size comes out.
5. Now it is your turn.
6. Find one reshape in your own code or in the script of this lesson.
7. Which value do you know, and where must it be after the cut?
8. Write one assert for it.

# LoRA (intuition): storyboard

**Claim:** LoRA does not change the model. It trains a small add-on beside the frozen weights, and that add-on works only with its own model.

**The idea:** Nina wants the model on her computer to give each message a label, but a full training does not fit in the memory. She knows this from her eyes: to read a bus number, nobody operates on the eye. The optician starts with an empty test frame, puts in one thin lens after another, and asks: better or worse? LoRA does the same with a small adapter beside the frozen weights.

| Real thing | In the story |
|---|---|
| The model with its frozen weights | Nina's eye |
| The adapter (B times A) | The glasses |
| B starts at zero: no change | The empty test frame |
| The training examples | The letters on the wall |
| The loss, which must become smaller | Nina's answer: better or worse |
| The rank: how many kinds of change fit | The number of kinds of correction in the lens |
| The merge into the weights | Laser surgery: the correction goes into the eye |

## Where the comparison stops

1. Glasses change the light before it gets to the eye. LoRA adds its correction beside the weights, inside each layer. Step 14 says it.
2. The memory numbers do not fit the glasses, so the video shows them as flat bars.
3. The three memory bars are estimates. The replies, the scores, the loss and the peak of memory are real runs on our computers.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A long text, but no label | Software | 30 s |
| 2 | The full training does not fit | Software | 29 s |
| 3 | A bus number, far away | Street | 21 s |
| 4 | Better or worse? | Optician | 29 s |
| 5 | Each part has its place | Both | 28 s |
| 6 | A narrow path beside the weights | Software | 35 s |
| 7 | One column and one row | Software | 30 s |
| 8 | The training | Software | 29 s |
| 9 | The same message again | Software | 27 s |
| 10 | Two kinds of lens | Optician | 22 s |
| 11 | The rank | Software | 35 s |
| 12 | Now the training fits | Software | 30 s |
| 13 | Only for her eyes | Both | 28 s |
| 14 | Glasses or laser surgery | Both | 27 s |
| 15 | First the prompt, then LoRA | Both | 28 s |

Total: about 7:08.

### 1. A long text, but no label

**Picture:** Nina with the window of the model on her computer. At the right her six labels. The real reply of the model is long and has no label.

1. At work, Nina reads the messages of customers and puts one of six labels on each.
2. She wants the model on her own computer to do this for her.
3. One customer does not understand an extra fee on the rent bill.
4. The right label is: late fee.
5. But the model writes a long text with many options, and no label.
6. In our test, it gave the right label for zero of forty-eight messages.
7. How can the model learn this small habit?

### 2. The full training does not fit

**Picture:** The model as a grid of numbers. Below one bar for the memory: the weights, their next move, the notes. The bar goes over the line of 27 GB.

1. A model is a very large set of numbers, and these numbers are called weights.
2. Training shows the model many examples, and it moves the weights a little each time.
3. Full training moves all of them, so the computer must keep notes for each weight.
4. That is about sixteen bytes of memory for one weight.
5. Nina's model is small, but it has two billion weights, so it needs thirty-two gigabytes.
6. Her computer can use only about twenty-seven gigabytes for this work.

### 3. A bus number, far away

**Picture:** Nina at a bus stop. The bus comes, and its number is a gray spot. Then the shop of the optician.

1. Nina also has a problem with her eyes.
2. She waits for her bus, and she cannot read its number from far away.
3. Nobody operates on an eye only to read a bus number.
4. So Nina goes to an optician.
5. The optician does not change her eye, and puts something small in front of it.

### 4. Better or worse?

**Picture:** The room of the optician: Nina in the chair, the letters on the wall. At the right the test frame and the letters as Nina sees them. They become clearer step by step.

1. First, the optician puts an empty test frame on her nose.
2. It has no lens yet, so Nina sees the same as before.
3. She looks at the letters on the wall.
4. The optician puts in one thin lens and asks: better or worse?
5. Her answer tells the optician which lens comes next.
6. After some small steps, she can read the letters.
7. Nina gets a small pair of glasses, and her eye is the same as before.

### 5. Each part has its place

**Picture:** Rows: at the left the parts of the eye test, at the right the parts of the training.

1. Nina's model can also get something small, and this method is called LoRA.
2. The eye is the model with all its weights.
3. The weights are frozen: the training does not change one of them.
4. The glasses are the adapter: a small set of new numbers beside the weights.
5. The letters on the wall are the training examples: messages with the right label.
6. And better or worse is the loss: one number for the distance from the right label.

### 6. A narrow path beside the weights

**Picture:** One layer: a list of numbers goes through the large grid. Below it the narrow path with A and B. Both results meet at a plus sign.

1. Where do these new numbers go?
2. A model has many layers, and each layer has large grids of weights.
3. The message is now a list of numbers, and the grid makes a new list from it.
4. LoRA adds a narrow path beside the grid, with two thin grids: A and B.
5. The same list also goes through this path, and the path gives a small correction.
6. The layer adds the correction to the result of the large grid.
7. At the start, each number in B is zero, so the correction is zero too, like the empty test frame.

### 7. One column and one row

**Picture:** A grid of four by four. One column and one row fill it. Then a real grid in scale, with two thin lines beside it.

1. How can so few numbers correct a large grid?
2. Take a small grid with four rows and four columns: sixteen numbers.
3. LoRA keeps only one column and one row: eight numbers.
4. Multiply each number of the column by each number of the row, and all sixteen places are full.
5. A real grid can have four thousand rows and four thousand columns.
6. That makes almost seventeen million numbers.
7. Eight pairs for this grid hold only sixty-five thousand, less than half of one percent.

### 8. The training

**Picture:** A pile of messages with labels goes into the model with its adapter. At the right the real loss as bars at the steps 1, 25, 50, 75 and 100.

1. We trained an adapter for the six labels on our own computer.
2. The model saw one hundred ninety-two messages with the right label.
3. After each small group, the training measures the loss.
4. Then it moves only the numbers of the adapter, so that the loss becomes smaller.
5. On new messages, the loss was almost six at the start.
6. After twenty-five steps, it was zero point one.
7. After that, it did not become smaller, so more steps did not help.

### 9. The same message again

**Picture:** The same window with the same message, now with the adapter beside the model. The reply is one label. Below 48 small squares: 40 are right.

1. Now the same model gets the same message again, with the adapter beside it.
2. It answers with one label: late fee.
3. In our test, forty of forty-eight labels were right.
4. All eight mistakes were one kind of message: stop my automatic payment.
5. So the next training needs more examples of this kind.
6. Take the adapter away, and the model writes its long text again.
7. Its own weights did not change.

### 10. Two kinds of lens

**Picture:** The letters as Nina sees them, three times: without a lens, with one kind of lens, with two kinds. A third kind changes nothing.

1. One kind of lens is not always enough.
2. The first lens is against the blur, and the letters are better.
3. But Nina still does not see lines in one direction clearly.
4. So the optician puts in a second kind of lens, and now the letters are clear.
5. A third kind of lens does not make them better.

### 11. The rank

**Picture:** One, two and four pairs of a column and a row. Below each one its real loss as a bar.

1. In LoRA, the number of these kinds is called the rank.
2. The name means low-rank adaptation: a correction with only a few kinds of change.
3. One column with one row is rank one, and two pairs are rank two.
4. For a small test, we made a task that needs two kinds of change.
5. With rank one, the loss stops at about half.
6. With rank two, it goes down to zero.
7. Rank four also goes down to zero, but it has twice as many numbers.
8. So a rank that is higher than the task needs does not help.

### 12. Now the training fits

**Picture:** The bar of step 2 and two new bars on the same scale: LoRA and QLoRA. Then the peak of the real run.

1. Look again at the memory of Nina's computer.
2. The frozen weights need no notes, so two bytes for each weight are enough.
3. Only the adapter needs notes, and it has less than one percent of the numbers.
4. So the training needs about four gigabytes, and not thirty-two.
5. QLoRA stores the frozen weights in shorter numbers, and then it needs only one and a half.
6. The results inside the layers come on top, so our real run used almost fifteen gigabytes.
7. That still fits.

### 13. Only for her eyes

**Picture:** Nina reads with her glasses, her father does not see well with them. At the right the adapter file on its own model, and on two other models.

1. The adapter is one small file of sixty-seven megabytes.
2. Nina's glasses are right for her eyes, but her father does not see well with them.
3. An adapter also works only with its own model.
4. If another model has grids of a different size, the tool stops with an error.
5. If the size is the same, you get no error, but the replies can be wrong.
6. So keep the exact name of the model together with the file.

### 14. Glasses or laser surgery

**Picture:** Left: the glasses, and one model with three adapters. Right: laser surgery, and one model with the correction in its weights. Then the limit.

1. You can keep the adapter beside the model, like glasses.
2. Then one model can work with many adapters, one for each job.
3. Or you add the correction to the weights one time, and this is called a merge.
4. A merge is like laser surgery: the correction goes into the eye itself.
5. But the picture of the glasses has a limit.
6. Glasses change the light before the eye, but LoRA adds its correction inside each layer.

### 15. First the prompt, then LoRA

**Picture:** Three bars on one scale: 0, 37 and 40 of 48. Then the eye with the glasses, and the model with its adapter. Then the command of the test.

1. Before you train a model, try a longer prompt.
2. With a rule for each label in the prompt, the same model got thirty-seven of forty-eight right.
3. The adapter got forty, with only one line of prompt.
4. LoRA does not change the model.
5. It trains a small add-on beside the frozen weights, and this add-on works only with its own model.
6. Now run the small test with rank one and with rank two, and compare the loss.

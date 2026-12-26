# LoRA: storyboard

**Claim:** LoRA does not change the model. It trains a small add-on beside the frozen weights, so the training fits into a normal computer, and the add-on works only with its own model.

**The idea:** Nina's label job gets long texts and no label. A full training does not fit into her computer. She trains an adapter, stops at the right step, tests it with new messages, and puts one small file into her app.

| Real thing | In the story |
|---|---|
| The eye | The frozen weights |
| The glasses | The adapter |
| The letters on the wall | The examples |
| Better or worse? | The loss |

## Where the comparison stops

1. Glasses change the light before the eye. An adapter works inside each layer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The training that does not fit |  | 38 s |
| 2 | The label job |  | 30 s |
| 3 | What a full training moves |  | 30 s |
| 4 | At the optician |  | 30 s |
| 5 | Glasses for a model |  | 27 s |
| 6 | A second way through the layer |  | 32 s |
| 7 | Eight numbers fill sixteen places |  | 31 s |
| 8 | Start the training |  | 25 s |
| 9 | Watch the loss, and stop |  | 28 s |
| 10 | The same test again |  | 34 s |
| 11 | How large must it be? |  | 34 s |
| 12 | Now it fits |  | 32 s |
| 13 | One small file in your app |  | 30 s |
| 14 | Keep it beside, or build it in |  | 26 s |
| 15 | Do you need LoRA? |  | 30 s |
| 16 | Dos and don'ts |  | 35 s |
| 17 | The whole picture, and your turn |  | 29 s |

Total: about 8:40.

### 1. The training that does not fit

**Picture:** A customer with a phone. The message flies into a thick block, the model, and a long clay text falls out. Then the block grows for the training, and it does not fit into the frame of the computer. It gets small again, a thin blue plate slides in front of it, and one short label comes out.

1. A customer writes to your app: why is there an extra fee on my bill?
2. The model in your app must answer with one label, late fee. But it writes a long text.
3. So no team gets the message, and the customer waits for days.
4. You can train it. But a full training needs thirty-two gigabytes, and your computer has less.
5. LoRA is another way of training. It trains only a small add-on, and the model stays as it is.
6. In this video, you see how LoRA works, how to train it, and how to use it in your app.

### 2. The label job

**Picture:** The issue, Nina, and the log of the job: the message, the long reply of the model, no label. Then the count: 0 of 48.

1. Nina is the developer of this app. A small model runs on her own computer.
2. For each message, her program expects one of six labels, such as late fee.
3. The log shows what comes back: a long text with many ideas, and no label.
4. She tests forty-eight messages with one line of prompt. Not one label is right.
5. The model knows what a late fee is. But it does not have this habit: one label, and nothing else.

### 3. What a full training moves

**Picture:** 3D: a glass box with number blocks, the weights, and three note blocks for each one. The bar grows to 32 and passes the line of the computer at 27.

1. A model is a large set of numbers, called weights. This one has two billion of them.
2. Training shows the model many examples, and it moves the numbers a little after each group.
3. A full training moves all of them. For each number, the computer must keep notes.
4. This is about sixteen bytes for one weight, so thirty-two gigabytes for this small model.
5. The computer of Nina can use twenty-seven. So the training does not even start.

### 4. At the optician

**Picture:** 3D: the room of the optician. Nina sits in the chair with an empty test frame. Lenses go into it, and the letters on the wall get clear.

1. Must you change the large thing itself? Nina knows another way: her glasses.
2. The number of her bus was not clear for her. But nobody changed her eye.
3. The optician put an empty frame on her nose, and then one thin lens after another.
4. Each time came the same question: better or worse?
5. After a few small steps, the letters on the wall were clear.
6. The glasses are light, and her eye is the same as before.

### 5. Glasses for a model

**Picture:** A table that fills row by row: at the optician, in the model, what to remember.

1. LoRA is glasses for a model.
2. The eye is the model. Its weights are frozen, so the training does not move them.
3. The glasses are the adapter: a small set of new numbers beside the weights.
4. The letters on the wall are the examples: messages with the right label.
5. And better or worse is the loss: a number that says how far an answer is from the right one.

### 6. A second way through the layer

**Picture:** 3D: a large block, the grid of weights, and beside it a narrow way through two thin plates A and B. Two streams meet at a plus.

1. Where do the new numbers go? A model has many layers, and each layer has a large grid of weights.
2. The text arrives as a list of numbers. The grid makes a new list from it.
3. LoRA adds a narrow second way beside the grid. It has two thin grids, A and B.
4. The same list goes both ways. At the end, the layer adds the two results.
5. At the start, B is full of zeros. So the second way adds nothing, like the empty frame.

### 7. Eight numbers fill sixteen places

**Picture:** 3D: a column of four blocks and a row of four blocks. Their products fill a grid of sixteen blocks.

1. How can two thin grids correct a large one? Look at a small case with sixteen places.
2. Take the thinnest form of A and B: one row and one column. These are eight numbers.
3. Multiply each number of the column with each number of the row. Now all sixteen places are full.
4. In a real layer, the grid has almost seventeen million places.
5. With eight rows in A and eight columns in B, LoRA keeps only sixty-five thousand numbers for it.

### 8. Start the training

**Picture:** The settings file in the editor, and the terminal with the command: less than one percent of the numbers can move.

1. Now Nina trains. She has one hundred ninety-two other messages with the right label.
2. She writes a small file with the settings: the model, the examples, and where to save the adapter.
3. Then one command starts the training on her own computer.
4. The first lines of the log are important. Less than one percent of the numbers can move.
5. All other numbers are frozen.

### 9. Watch the loss, and stop

**Picture:** A line of the loss for the examples and one for new messages. At step 25 the second one is lowest, and then it goes up.

1. The log shows two numbers. One is the loss on the examples.
2. The other one is the loss on new messages, not in the examples. This is the important one.
3. After twenty-five steps, it is at its lowest: about zero point one.
4. Then it goes up again, but the first number still falls to zero.
5. Now it only learns the examples by heart. So Nina keeps the adapter from step twenty-five.

### 10. The same test again

**Picture:** 3D: two trays with 48 blocks: no label right, forty right. Under them the long prompt with thirty-seven.

1. Now she runs the forty-eight test messages again, with the adapter. They were not in the examples.
2. Forty labels are right. The model did not change, and the prompt is still one line.
3. All eight mistakes are of one kind: a customer wants to stop the automatic payment.
4. So she adds more examples of this kind before the next training.
5. She also tests a long prompt with a rule for each label, and no adapter. Thirty-seven are right.
6. This is close. So always try the long prompt first.

### 11. How large must it be?

**Picture:** 3D: pairs of a column and a row. Under them the results of rank one, two and four.

1. How thick must A and B be? The number of their pairs, one column with one row, is the rank.
2. Rank one can learn one kind of change. Rank two can learn two kinds.
3. We made a small task that needs two kinds of change.
4. With rank one, half of the error stays. With rank two, it goes to zero.
5. Rank four also gets to zero, but it keeps two times as many numbers.
6. So more rank than the task needs does not help. It only gives more room.

### 12. Now it fits

**Picture:** Three bars of memory: full training 32, LoRA 4.3, with a small base 1.5, and the line of the computer at 27.

1. Why does this training fit? The frozen weights need no notes, so two bytes for each are enough.
2. Only the small adapter needs all the notes.
3. So the training needs about four gigabytes, and not thirty-two.
4. You can also keep the frozen weights in shorter numbers. This is called QLoRA.
5. Then it is one and a half gigabytes. The results between the layers come on top.
6. With them, our real training took fifteen gigabytes at the highest point. That still fits.

### 13. One small file in your app

**Picture:** The folder with the adapter, and the code that loads the model with it. The name of the model stands next to the adapter.

1. The result is one file with sixty-seven megabytes.
2. The program of Nina loads the model and the adapter together. No other line changes.
3. But an adapter works only with the model that it was trained with.
4. With a model of another size, the program stops with an error.
5. With another model of the same size, no error comes, and the labels can be wrong.
6. So write the exact name of the model next to the file.

### 14. Keep it beside, or build it in

**Picture:** 3D: left one model with three adapters that change places. Right the adapter goes into the model and is gone.

1. You can use an adapter in two ways.
2. Keep it beside the model. Then one model can do many jobs, each one with its own adapter.
3. Or add it to the weights one time. This is called a merge.
4. After a merge, you have a normal model, and each program can load it.
5. But now it is a full copy of the model for only one job.

### 15. Do you need LoRA?

**Picture:** Three questions, each with yes and what to do.

1. You use LoRA for a fixed form, a fixed tone, or a label job with thousands of messages each day.
2. Does a longer prompt do the job? Then do not train.
3. Does the model need new facts, such as your prices? Then give it the text in the prompt.
4. Is it a habit, and do you have some hundred good examples? Then train an adapter.
5. Do only some messages come each day? Then the long prompt is cheap enough.

### 16. Dos and don'ts

**Picture:** Two columns: do and do not, each line with its reason.

1. Keep some messages out of the training, because only these show the truth.
2. Save the adapter at many steps, because the last one is often not the best one.
3. Start with a small rank, because more room also learns the examples by heart.
4. Do not judge by the loss alone, because your program needs right labels.
5. Do not move an adapter to a new version of the model, because it fits only the old one.
6. Do not train with private data, because the adapter can remember it and tell another customer.

### 17. The whole picture, and your turn

**Picture:** A track: examples, training, test, app. Then one thing to do.

1. Look at the full way one more time.
2. The model stays frozen. The training fills two thin grids beside each large one.
3. The test with new messages decides, and one small file goes into your app.
4. Now run the small test from the page. It needs no model and only some seconds.
5. Change the rank from four to one, and look at the error.
6. Then you see how much one pair can learn.

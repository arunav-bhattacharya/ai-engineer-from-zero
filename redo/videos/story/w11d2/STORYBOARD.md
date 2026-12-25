# Quantization: storyboard

**Claim:** Quantization stores each weight in fewer bits, so a model gets smaller and faster, but a little detail is lost for good.

**The idea:** Jack wants a model on his own laptop, but it needs all sixteen gigabytes. The same model also exists in a file of five. Jack knows the trick from the T-shirts of his youth group. He does not send the exact measure of each child to the shop. He sends a size, and the size chart of the shop says what it means. The shirt is a little loose, and nobody can get the exact measure back.

| Real thing | In the story |
|---|---|
| A weight | The exact measure of one child |
| The small whole number in the file | The size |
| The scale | The size chart |
| The rounding error | A shirt that is a little loose |
| One very large weight | Jack, who is much larger than the children |
| One scale for each small group | One chart for children, one for adults |
| A job that needs the detail | A diving suit |

## Where the comparison stops

1. A weight can be negative, and a child cannot. The sum in steps 6 and 7 is shown flat.
2. The speed and the room for the open chat have no partner in the shop. They are shown flat.
3. The sizes and the charts are the story. The table with a million numbers is a test of the lesson with random numbers and twenty large ones that we put in, not a real model. The speeds come from the table of llama.cpp, and the quality from a study of Llama 3.1 models.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Too large for the laptop | Software | 33 s |
| 2 | What one number costs | Flat | 30 s |
| 3 | T-shirts for the group | Shirt shop | 29 s |
| 4 | What gets lost | Shirt shop | 26 s |
| 5 | Sizes for weights | Both | 26 s |
| 6 | Four weights by hand | Flat | 32 s |
| 7 | And back again | Flat | 27 s |
| 8 | One chart for everybody | Shirt shop | 29 s |
| 9 | Small groups | Flat | 36 s |
| 10 | Smaller is also faster | Flat | 25 s |
| 11 | What does it cost? | Both | 32 s |
| 12 | Read the file name | Software | 26 s |
| 13 | Does it fit now? | Software | 27 s |
| 14 | Try it | Both | 28 s |

Total: about 6:45.

### 1. Too large for the laptop

**Picture:** Jack with his laptop, and a list with names, phone numbers and allergies. A line around the laptop: the list stays here. A block of 16 comes to the laptop and fills all of its memory. Then a small block of 5 with the same name.

1. Jack has a list of the children in his youth group, with phone numbers and allergies.
2. He wants to ask a model: who cannot eat nuts? But this list must not leave his laptop.
3. So the model must run on the laptop itself.
4. It has eight billion weights: the numbers that it learned in training.
5. In their normal form, they need sixteen gigabytes.
6. The laptop has sixteen for everything, so the model does not fit.
7. But the same model also comes in a file of about five gigabytes. What is gone from it?

### 2. What one number costs

**Picture:** One weight: 0.0213. Sixteen small fields for its bits. The sum: 8 billion times 2 bytes = 16 GB. The fields go down to eight, then to four, and the sum goes down with them. Then sixteen marks on a line.

1. A weight is a number like zero point zero two one three.
2. A computer stores it in bits, and a bit is a zero or a one.
3. The normal form has sixteen bits, and that is two bytes for each weight.
4. Two bytes for eight billion weights are sixteen gigabytes.
5. With about four bits for each weight, the file is only about five gigabytes.
6. But four bits give only sixteen different values.
7. How can sixteen values stand for eight billion different numbers?

### 3. T-shirts for the group

**Picture:** Jack with a list of children. First the exact measures with a tape: 67.4, 71.8, 63.1. They go away. Then one small number for each child. At the right the shop with its size chart on the wall.

1. Jack knows an answer to this from the T-shirts of his group.
2. A tailor measures each child around the chest, for example sixty-seven point four centimeters.
3. For a T-shirt, nobody does that.
4. Jack writes only a size for each child, and that is one small number.
5. The shop has a size chart on the wall.
6. The chart says how many centimeters each size has.
7. So a short list and one chart are enough for all the shirts.

### 4. What gets lost

**Picture:** A child in a shirt that is a little loose: 67.4 in the child, 69 in the shirt. The exact number fades from the list, only the size stays. Then a diving suit with a question mark.

1. The child has sixty-seven point four around the chest, and the shirt is made for sixty-nine.
2. It is a little loose, and nobody cares.
3. But look at the list: it has only the size now.
4. From the size alone, Jack cannot get the exact measure back. It is lost for good.
5. For a T-shirt, this is fine.
6. For a diving suit, it can be a problem, because it must fit exactly.

### 5. Sizes for weights

**Picture:** At the left: measure, size, chart, loose shirt. At the right: weight, small whole number, scale, rounding error. A line joins each pair at its word.

1. The small file of the model does the same with its weights.
2. The exact measure is the weight.
3. The size is a small whole number, and the file stores only this one.
4. The size chart is the scale: it says how large one step is.
5. The loose shirt is the rounding error: the small difference to the first number.
6. This is called quantization: exact numbers become a few fixed steps.

### 6. Four weights by hand

**Picture:** Four numbers in a row: 0.12, -0.31, 0.05, 0.27. The largest gets the highlight. 0.31 / 7 = 0.044. Then the four small numbers come in below: 3, -7, 1, 6. The file: four small fields and one scale.

1. Now do it by hand, with four weights.
2. The largest one is zero point three one, if you ignore the minus sign.
3. We do not use all sixteen values, only the whole numbers from minus seven to seven.
4. So divide the largest weight by seven, and one step is zero point zero four four.
5. This step is the scale.
6. Then divide each weight by the step, and round it to a whole number.
7. You get three, minus seven, one and six. The file stores these and the scale.

### 7. And back again

**Picture:** The way back: 3 × 0.044 = 0.13 beside 0.12. Then all four pairs on one line of numbers: the exact point and the nearest mark, with a small gap between them.

1. To use a weight, the computer multiplies the small number by the scale.
2. Three times the step is zero point one three, and the exact weight was zero point one two.
3. This is close, but it is not equal.
4. The largest weight comes back exactly, because the scale was made from it.
5. All the others move to the nearest step.
6. So small steps give small errors, and large steps give large ones.

### 8. One chart for everybody

**Picture:** Jack stands beside the children, and he is much larger. One chart with seven wide steps must hold all of them. All the children land on the same size. Then the chart splits into two: children, adults.

1. Now Jack wants a shirt too, and he is much larger than the children.
2. Say that the shop has one chart with only seven sizes, from the smallest child to Jack.
3. Then each step is very large, and almost all the children get the same size.
4. The chart is right for Jack, and bad for all the others.
5. That is why real shops have one chart for children and one for adults.
6. Each chart has small steps for its own group.

### 9. Small groups

**Picture:** A field with many small numbers and a few very large ones. One scale: almost the full field turns to zero, 92.6%. Then the field splits into groups of 128, each with its own scale, and the numbers come back.

1. Weights have the same problem, because a few of them are much larger than the rest.
2. We made a table with a million small numbers, and we put twenty very large ones in it.
3. With one scale for the full table, ninety-three percent of the small numbers became zero.
4. Then we used one scale for each group of one hundred twenty-eight numbers.
5. Now a small number was wrong by only about thirteen percent of its size, on average.
6. That is why a real file stores many scales.
7. They need room too, so four bits are really a little more than four.

### 10. Smaller is also faster

**Picture:** Three rows for one 8B model: 16 bits, 8 bits, 4 bits. The bar for the file gets shorter: 15.0, 8.0, 4.6 GiB. The bar for the speed gets longer: 29, 51, 72 tokens per second.

1. A smaller file has a second advantage.
2. For each new token, a small piece of text, the model reads all its weights from memory.
3. If the weights have fewer bytes, this takes less time.
4. One test used the same model in three forms.
5. With sixteen bits, it wrote twenty-nine tokens in a second.
6. With eight bits, it wrote fifty-one, and with about four bits, seventy-two.

### 11. What does it cost?

**Picture:** A scale of quality with three marks close together: 8-bit with a point, 8-bit whole numbers, 4-bit. Beside it the T-shirt and the diving suit. A list with your own questions.

1. Is the small model worse? A large study measured it, with the Llama 3.1 models.
2. One form with eight bits still has a decimal point, and it lost almost nothing.
3. The form with whole numbers and eight bits lost about one to three percent.
4. And four bits came close to eight.
5. So for most jobs, four bits are a good start.
6. But this is an average, and your job can be the diving suit.
7. So test the small model with your own questions before you use it.

### 12. Read the file name

**Picture:** Two real names from a download page: e4b-it-q4_K_M, 6.6 GB, and e4b-it-bf16, 16 GB. The part with the bits lights up. Then the sum: weights in billions × bits / 8 = gigabytes.

1. On a download page, the name of a file tells you all this.
2. Q4 in a name means about four bits, and Q8 means about eight.
3. The number sixteen means the normal form.
4. You can also calculate the size yourself.
5. Take the weights in billions, multiply by the bits, and divide by eight.
6. The result is in gigabytes. The real file is a little larger, because it also stores the scales.

### 13. Does it fit now?

**Picture:** The memory of the laptop as one bar of 16. The weights take 5, the open chat takes 4 more, and other programs get their part. Beside it the list of the children, still on the laptop.

1. Back to the laptop of Jack, with its sixteen gigabytes.
2. The small file takes about five of them.
3. The model also needs memory for the open chat, and this part grows with the text.
4. In our example, a very long text needs about four more.
5. Together this is about nine, so some room is left for his other programs.
6. Now Jack can ask the model about his list, and the list stays on his laptop.

### 14. Try it

**Picture:** Two files of one model side by side: 4 bits and 8 bits. Twenty questions, and two columns to fill in. At the left the group in its new shirts.

1. Look at a model on your own computer, and find the bits in its name.
2. Calculate its size, and compare it with the size of the file.
3. Then load the same model with eight bits, if it fits.
4. Give both the same twenty questions from your work, and count the right answers.
5. If the two counts are almost the same, keep the small one.
6. Fewer bits are good, as long as your own answers stay right.

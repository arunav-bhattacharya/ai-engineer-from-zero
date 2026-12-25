# Shrinking vectors: storyboard

**Claim:** Use small codes to find candidates, and full vectors to rank them. Then measure the recall.

**The idea:** Ten years of support tickets give one billion vectors, and no normal server holds them. Sam knows the way out from his search for a flat: he looks through small photos, and he opens the full page only for the best ones. A vector index does the same with tiny codes in memory, full vectors on a disk and a second look.

| Real thing | In the story |
|---|---|
| The small codes in memory | The small photos |
| The full vectors on a disk | The full pages |
| The rescore | The second look of Sam |
| Thirty candidates | Thirty pages that he opens |
| A larger index | More flats on the website |

## Where the comparison stops

1. Sam sees that a photo is not clear. A small code gives no sign of its loss. Step 10 says it.
2. All recall numbers are real runs on a synthetic test index of the lesson. Real vectors give other numbers.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Ten years of tickets | Flat | 23 s |
| 2 | Less detail, less memory | Flat | 15 s |
| 3 | Small photos of flats | 3D | 22 s |
| 4 | Where the terabytes come from | Flat | 22 s |
| 5 | Four ways to shrink | Flat | 25 s |
| 6 | One byte for each number | Flat | 19 s |
| 7 | Four times smaller | Flat | 26 s |
| 8 | One bit for each number | Flat | 19 s |
| 9 | Search small, then look again | Flat | 32 s |
| 10 | The second look | Both | 22 s |
| 11 | Pieces and a codebook | Flat | 28 s |
| 12 | Same space, more meaning | Flat | 21 s |
| 13 | The first numbers count most | Flat | 18 s |
| 14 | Cut, then one byte | Flat | 19 s |
| 15 | The index grows | Flat | 23 s |
| 16 | More photos, longer list | 3D | 18 s |
| 17 | The plan for a billion | Flat | 26 s |
| 18 | As small as your recall allows | Flat | 31 s |

Total: about 6:48.

### 1. Ten years of tickets

**Picture:** Sam, the help bot, and the pile of tickets. One billion chunks, more than three terabytes, and a server that is too small.

1. Sam runs the help bot of a bill app.
2. Now a product manager has a new wish.
3. The bot must search every support ticket of the last ten years.
4. That gives about one billion chunks, or short pieces of text.
5. The search index is in memory, and this one needs more than three terabytes.
6. No normal server has that.

### 2. Less detail, less memory

**Picture:** A vector with full numbers becomes shorter. The right ticket drops out of the list.

1. Sam can store each vector with less detail.
2. But then the search can miss the right ticket.
3. So how small can the index become, before the search gets too bad to use?
4. Keep that question in mind.

### 3. Small photos of flats

**Picture:** Sam at his desk. The website with many small photos, then one full page with size and price.

1. Sam knows this problem from his own search for a flat.
2. The website shows a small photo of each flat, so he can look through hundreds of them quickly.
3. But a small photo does not show enough for a choice.
4. So he opens the full page only for the best thirty, and there he compares the size and the price.

### 4. Where the terabytes come from

**Picture:** One vector with 768 numbers of four bytes, times one billion, plus the links between neighbours.

1. Each chunk has a vector, a list of numbers that holds its meaning.
2. Here, a vector has seven hundred sixty-eight numbers, and each number takes four bytes.
3. For a billion vectors, that is about three terabytes.
4. A fast index also stores links between vectors that are near each other.
5. The links need two hundred fifty-six gigabytes more.

### 5. Four ways to shrink

**Picture:** The four formats with their size, and the recall as ten squares.

1. To make this smaller, you store each number with fewer bits.
2. This is called quantization.
3. The lesson tries four ways on a test index with twenty thousand vectors.
4. For each way, you measure the recall.
5. That is the share of the true best ten that the search still finds.
6. Each way saves memory, and each way loses something.
7. So measure the loss.

### 6. One byte for each number

**Picture:** The range of one number from -0.12 to 0.12, cut into steps, and the value 0.031 that becomes step 160.

1. The first way is gentle.
2. Store each number in one byte, and not in four.
3. One byte can hold two hundred fifty-six different values.
4. So you find the smallest and the largest value of each number, and you cut the range into steps.
5. Then you store only the step.

### 7. Four times smaller

**Picture:** Two bars for the size, ten squares for the recall, and a value outside of the range.

1. The vectors are now four times smaller.
2. But each value moved a little, and close neighbors can change places.
3. On the test index, the recall is about ninety-two percent.
4. So one true neighbor in twelve is gone.
5. Find the range on enough vectors.
6. If you use only a few, values outside the range are cut off.
7. One byte per number is the first thing to try.

### 8. One bit for each number

**Picture:** Real numbers become ones and zeros. The bar shrinks 32 times.

1. Now the hard way.
2. Keep only one bit for each number.
3. The bit says if the number is above zero.
4. The vector is now thirty-two times smaller.
5. Pause, and make a guess.
6. How many of the true best ten does the search still find?

### 9. Search small, then look again

**Picture:** Bits find thirty candidates, the full vectors rank them, and the best ten stay.

1. On the test index, it finds only forty-two percent.
2. More than half is gone, because one bit cannot tell a large number from a tiny one.
3. But Sam can repair most of this with a second look.
4. The search uses the bits to find thirty candidates, and not ten.
5. Then it reads the full vectors of these thirty, and it ranks them again.
6. This step is called a rescore.
7. Now the recall is eighty-eight percent.
8. Use small codes to find candidates, and full vectors to rank them.

### 10. The second look

**Picture:** The website of Sam at the left, the memory and the disk at the right.

1. The search works like Sam on the website.
2. The small photos are the small codes, and they are in memory.
3. The full pages are the full vectors, and they can stay on a slower disk.
4. His second look is the rescore.
5. But Sam sees that a photo is not clear, and a small code gives no sign of its loss.

### 11. Pieces and a codebook

**Picture:** A vector cut into pieces. Each piece gets the number of the nearest entry of the codebook.

1. With one bit per number, a vector takes ninety-six bytes.
2. Can the same ninety-six bytes hold more of the meaning?
3. Yes, with product quantization.
4. It cuts each vector into ninety-six pieces.
5. From your own data, it learns a list of typical pieces for each position.
6. This list is called a codebook.
7. Then it stores each piece as the number of the most similar entry in the list.
8. One number takes one byte.

### 12. Same space, more meaning

**Picture:** Bars of the recall for one bit and for product quantization, alone and with a rescore.

1. The result is as small as before, but it fits your data better.
2. On the test index, the recall is fifty-five percent.
3. With a rescore, it is almost ninety-seven percent.
4. The price is slower math than with one byte per number.
5. A code that learns from your data keeps more meaning in the same space.

### 13. The first numbers count most

**Picture:** A news story with the main facts in the first line, and a vector that is cut after 256 numbers.

1. Do you need all the numbers?
2. Some models put the most useful meaning into the first numbers.
3. A news story does the same, with the main facts in the first line.
4. With such a model, Sam can keep the first two hundred fifty-six numbers, and drop the rest.

### 14. Cut, then one byte

**Picture:** The cut vector gets its length back, and then each number becomes one byte: 256 bytes.

1. After the cut, each vector must get the length one again, so that the scores stay comparable.
2. He can also combine two ways.
3. If he stores each number in one byte, the vector is twelve times smaller than the original.
4. Cut a vector only if its model was trained for the cut.

### 15. The index grows

**Picture:** Twenty thousand rows, then fifty thousand. The recall falls, and a longer short list repairs it.

1. Sam now has a good result on twenty thousand vectors.
2. Then the index grows to fifty thousand, and he changes nothing else.
3. With one bit and a rescore, the recall falls from eighty-eight to fifty-five percent.
4. Why?
5. More vectors means more close neighbors, and thirty candidates are not enough.
6. With one hundred candidates, the recall is ninety-nine percent.

### 16. More photos, longer list

**Picture:** Sam at the desk again. The wall of photos is larger, and the best flat is number forty.

1. The website with the flats grows too.
2. With many more flats, a lot of the small photos look nearly the same.
3. The best flat can now be number forty on his list, so thirty full pages are not enough.
4. Sam opens one hundred pages, and then he finds it.

### 17. The plan for a billion

**Picture:** Memory and disk with their parts: bits, links, full vectors.

1. For his billion tickets, the bits need about ninety-six gigabytes, and not three terabytes.
2. The links still need two hundred fifty-six.
3. The full vectors can go to a cheaper disk, because only the rescore reads them.
4. With fewer than a few million vectors, do none of this.
5. They fit in memory as they are.
6. Measure the recall on your own vectors before you ship, and again when they grow.

### 18. As small as your recall allows

**Picture:** The order of the choice, then the task.

1. How small can you make the index?
2. It can be as small as your recall allows, and only a measurement tells you that.
3. Try one byte per number first.
4. For thirty-two times less, use tiny codes, and always rank them again with the full vectors.
5. When the index grows, take more candidates.
6. These numbers come from an artificial test index, so yours will differ.
7. Now go to the task on the page.
8. Shrink the index, let it grow, and bring the recall back.

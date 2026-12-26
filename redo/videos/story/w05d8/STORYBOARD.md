# Shrinking vectors: storyboard

**Claim:** Use small codes to find candidates, and full vectors to rank them. Then measure the recall.

**The idea:** Sam is the developer of a help bot. Its search index is too large for the memory of the server. He makes it smaller, good results are lost, and a second look with the full vectors brings them back. The comparison comes one time, near the start: small photos and full pages of flats. After it, the story is only his work: one byte, one bit, the rescore in Postgres, and the test again when the index grows.

| Real thing | In the story |
|---|---|
| The small codes in memory | The small photos |
| The full vectors on the disk | The full pages |
| The rescore | The pages of the best thirty flats |

## Where the comparison stops

1. Sam sees that a photo is not clear. A small code gives no sign of its loss. Step 5 says it.
2. All recall numbers are real runs on the synthetic test index of the lesson (labs/w05/shrink_index.py). Steps 11 and 12 are a real run of the same vectors in Postgres 18.7 with pgvector 1.0.0. Real vectors give other numbers.
3. The range of the third number in step 7 is an example. The number of flats is an example.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The right ticket is gone |  | 43 s |
| 2 | Seventy-eight megabytes today |  | 37 s |
| 3 | Small photos of flats |  | 23 s |
| 4 | The second look |  | 23 s |
| 5 | The same for an index |  | 33 s |
| 6 | Why a vector is so large |  | 29 s |
| 7 | One byte for each number |  | 36 s |
| 8 | What does it cost? |  | 31 s |
| 9 | One bit for each number |  | 34 s |
| 10 | First the bits, then the full vectors |  | 34 s |
| 11 | The full job: two changes in Postgres |  | 33 s |
| 12 | The index grows |  | 37 s |
| 13 | Numbers from a list |  | 35 s |
| 14 | Fewer numbers |  | 34 s |
| 15 | When do you shrink an index? |  | 30 s |
| 16 | Dos and don’ts |  | 39 s |
| 17 | The whole picture, and your turn |  | 33 s |

Total: about 9:24.

### 1. The right ticket is gone

**Picture:** Sam at his desk, and the search index as a row of five cards with fine bars, one card for a ticket. The case with the name Server, 16 GB, holds less than half of the row of 39 GB. The cards become narrow, with three thick bars, and all fit. But two of them look the same now: the question lands on the wrong one, in clay, and the bot says You paid one time. Then the name, Quantization: the two cards come out again in full detail, and the right one gets a tick.

1. Sam wants his help bot to search all old support tickets: ten million pieces of text.
2. The search index for them needs thirty-nine gigabytes of memory, but his server has only sixteen.
3. So Sam makes the index smaller: he stores each number in it with much less detail.
4. Now it fits, and the search is fast. But the ticket with the right answer is not found.
5. No error comes, so the bot gives a wrong answer, and it sounds sure.
6. To store numbers with less detail is called quantization. It needs a second look with full detail.
7. In this video, you see how to shrink an index, what you lose, and how to get it back.

### 2. Seventy-eight megabytes today

**Picture:** Sam, a ticket in pieces, and the size of the index in psql. Then the same sum for ten million pieces.

1. Look at this story from the start. Sam is a developer, and his bot answers questions about bills.
2. For each question, it searches old support tickets in a Postgres database.
3. Each ticket is cut into pieces. Each piece has a vector, a long list of numbers for its meaning.
4. Sam loads twenty thousand pieces as a test, and he asks Postgres for the size of the index.
5. The index is the part that makes the search fast, and it has seventy-eight megabytes.
6. All tickets give five hundred times as many pieces, so the index needs thirty-nine gigabytes.

### 3. Small photos of flats

**Picture:** Sam at home with a laptop, and a website with many flats: a full page and small photos.

1. Sam knows a similar problem from the time when he looked for a flat.
2. The website had four hundred flats, and each one had a full page with plans, sizes and prices.
3. Nobody can read four hundred full pages in one evening.
4. But the list showed one small photo of each flat, so he looked at all of them quickly.

### 4. The second look

**Picture:** Thirty photos are marked, thirty full pages open, and ten stay.

1. A small photo is not enough for a choice, because two flats can look nearly the same.
2. So Sam picked the best thirty by their photos, and only for these he opened the full page.
3. There he compared the sizes and prices, and he found the best ten.
4. With the photos alone, he misses some of the best ones.

### 5. The same for an index

**Picture:** Two columns: the flats at the left, the index at the right.

1. A search index can work in the same way.
2. The full page is the full vector, with all its detail.
3. The small photo is a small code: the same vector with much less detail.
4. The small codes stay in memory, where the search looks through them quickly.
5. The full vectors stay on the disk, and the search reads them only for the best results.
6. One thing is different: you see when a photo is not clear, but a small code gives no such sign.

### 6. Why a vector is so large

**Picture:** One vector as a row of solid blocks, one number is four bytes. The links lie beside it.

1. First, look at one vector of Sam’s index.
2. It has seven hundred sixty-eight numbers, and each number takes four bytes.
3. That is about three thousand bytes for one short piece of text.
4. The index also stores links: each vector knows some vectors that are near it.
5. The search follows these links to the best results. Smaller numbers do not make the links smaller.
6. So two things fill the memory: the numbers and the links.

### 7. One byte for each number

**Picture:** A ruler with 256 marks. One number moves to the nearest mark, and only the mark is stored.

1. The first way to save memory is gentle: store each number in one byte, not in four.
2. One byte holds two hundred fifty-six different values, so think of a ruler with that many marks.
3. Look at the third number: it is always between minus zero point one two and zero point one two.
4. So the ruler covers only this range, and each number moves to the nearest mark.
5. For example, zero point zero three one goes to mark one hundred sixty.
6. The computer stores only this mark, and the vector is four times smaller.

### 8. What does it cost?

**Picture:** Twelve results as blocks, one of them falls out. The recall as a number.

1. Each number moved a little, so is the search still good?
2. Sam asks two hundred test questions, and for each one he knows the true best ten results.
3. He counts how many of these ten the smaller index still finds. This share is called recall.
4. With one byte for each number, the recall is about ninety-two percent.
5. So about one good result in twelve is gone.
6. That is a small loss, and for many projects this first step is enough.

### 9. One bit for each number

**Picture:** Eight numbers turn into eight bits. Two vectors stand one above the other, and two bits are different.

1. Now the hard way: store only one bit for each number.
2. The bit is one if the number is above zero, and it is zero if not.
3. Take eight numbers of a vector: they become eight bits, and that is only one byte.
4. To compare two vectors, the computer counts the bits that are different. Here, two are different.
5. This is very fast, and the vector is thirty-two times smaller.
6. But a large and a tiny number get the same bit. Pause, and make a guess: what is the recall?

### 10. First the bits, then the full vectors

**Picture:** The small codes in a tray of glass, the disk with the full vectors, thirty candidates and ten results.

1. With the bits alone, the recall is only forty-two percent: more than half of the results are lost.
2. Now comes the second look, as with the flats.
3. The search uses the bits to find thirty results, not only ten. They are called candidates.
4. Then it reads the full vectors of these thirty from the disk, and it ranks them again.
5. This second step has the name rescore, and only the best ten stay.
6. Now the recall is eighty-eight percent, and only the small codes and the links stay in memory.

### 11. The full job: two changes in Postgres

**Picture:** The editor with the new index and the new query, and the sizes in psql.

1. Sam does this in his own database, with two changes.
2. First, he creates a new index, and the function binary quantize turns each vector into bits.
3. This index has eight megabytes, not seventy-eight, and most of it is links now.
4. Then he changes the search: the inner part takes the thirty best by their bits.
5. The outer part ranks these thirty with the full vectors, and it returns ten.
6. For ten million pieces, the new index needs about four gigabytes, so it fits on his server.

### 12. The index grows

**Picture:** The tray gets longer, the good result lies outside of the first thirty. With one hundred candidates it is inside.

1. Sam is careful, so he loads more tickets and runs the same test again.
2. Now the index has fifty thousand pieces, and he changed nothing else.
3. The recall falls from eighty-eight to fifty-five percent. Why?
4. More pieces mean more near neighbors, so a good result is often not in the best thirty.
5. So Sam takes one hundred candidates, and the recall goes up to ninety-nine percent.
6. With an older pgvector, the search stops at forty results, so raise this limit there.
7. And for ten million pieces, he must measure again and find the right number.

### 13. Numbers from a list

**Picture:** A vector is cut into pieces. Each piece finds the most similar one in the codebook, and only its place is stored.

1. Two more ways exist, and you meet them in other search databases.
2. The first one cuts a vector into ninety-six small pieces.
3. For each place in the vector, it learns a list of typical pieces. These lists are the codebook.
4. Then it stores one byte for each piece: the number of the most similar piece in its list.
5. It is as small as the bits, but on this test it finds more: ninety-seven percent with a rescore.
6. Its name is product quantization. Use it when your database has it, for example Qdrant.

### 14. Fewer numbers

**Picture:** The row of blocks is cut after 256 numbers, and the rest falls away.

1. The second way keeps fewer numbers.
2. Some models put the most important part of the meaning into the first numbers of a vector.
3. With such a model, Sam can keep the first two hundred fifty-six numbers and drop the rest.
4. After the cut, bring all vectors back to the same length, so that you can compare them.
5. Do this only with a model that was trained for it, or the search loses too much.
6. In our test, this cut had a recall of seventy-seven percent, with no rescore.

### 15. When do you shrink an index?

**Picture:** Three questions with their answers.

1. Many indexes do not need this, so ask three questions.
2. Does your index fit into memory, with room for more?
3. Then change nothing, because full numbers give the best recall.
4. Is half of the memory enough? For Sam, it is not.
5. Then take two bytes for each number. In our test in Postgres, almost nothing was lost.
6. Do you need much less memory?
7. Then use bits with a rescore, and measure the recall.

### 16. Dos and don’ts

**Picture:** Two columns, each line with its reason.

1. Follow a few rules when you shrink an index.
2. Measure the recall before and after, with questions from your own users.
3. Keep the full vectors, because the rescore needs them.
4. Take more candidates when the index grows, and measure again.
5. Count the links too, because small codes do not make them smaller.
6. Do not use bits without a rescore, because more than half of the good results can be lost.
7. Do not wait for an error, because a lost result gives none.
8. And do not trust the numbers from the test of another team, because your vectors are different.

### 17. The whole picture, and your turn

**Picture:** The question, the small codes in the server, the disk, and the ten results. Then one thing to do.

1. Look at the whole way one more time.
2. A question comes in, and the bot turns it into a vector.
3. The search compares its bits with the small codes in memory, and it takes the best candidates.
4. Then it reads their full vectors from the disk, ranks them again, and returns ten.
5. The index now fits on the server, and the right ticket is back.
6. Now ask your own database for the size of its index, and calculate it for ten times more data.

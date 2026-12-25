# Similarity search: storyboard

**Claim:** Score each text, sort in the right direction, keep the best few, and set your own limit.

**The idea:** A bot finds a text with a score and a sort. The score compares only the direction, as two walkers who both go north-east. But some tools give a similarity and others a distance. A swimming competition has both kinds of numbers: a low time wins the race, and high points win the diving. It also gives three medals on a slow day, so the national final has a limit. A bot needs such a limit too.

| Real thing | In the story |
|---|---|
| The direction of a vector | The direction of a walker |
| A distance | The time in the race |
| A similarity | The points in diving |
| Top k | The three medals |
| The threshold | The limit of the national final |

## Where the comparison stops

1. Two walkers have two directions on a map. A vector has hundreds. The video does not say more about it.
2. The index and its recall have no partner in the swim hall. They are flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One question, six scores | Flat | 30 s |
| 2 | Search is a sort | Flat | 25 s |
| 3 | Ten lines of Python | Flat | 11 s |
| 4 | Two walkers, one direction | 3D and flat | 27 s |
| 5 | The dot product rewards length | Flat | 28 s |
| 6 | Similarity or distance | Flat | 23 s |
| 7 | Low times win, high points win | 3D | 23 s |
| 8 | Read the sign before you sort | Flat | 19 s |
| 9 | One chunk, or twenty | Flat | 24 s |
| 10 | Top k: start with three to five | Flat | 13 s |
| 11 | A question that no document answers | Flat | 23 s |
| 12 | Three medals, also for slow swimmers | 3D | 23 s |
| 13 | A threshold for each model | Flat | 28 s |
| 14 | Find your own limit | Flat | 14 s |
| 15 | An index can miss some | Flat | 24 s |
| 16 | Search longer, find more | Flat | 17 s |
| 17 | A small bot needs no index | Flat | 12 s |
| 18 | The whole search one more time | Flat | 32 s |

Total: about 6:35.

### 1. One question, six scores

**Picture:** Nina and the help bot, the six documents with their scores. The wrong order puts the worst one on top.

1. Nina asks the help bot of her bill app: when does automatic payment happen?
2. The bot has six short documents, and one of them has the answer.
3. The bot gives each document a score.
4. One number is high, and another number is low.
5. If the bot reads these numbers the wrong way, Nina gets the worst document.
6. No error comes.
7. So how does a bot use scores to find the text that Nina needs?
8. Keep that question in mind.

### 2. Search is a sort

**Picture:** The question becomes a vector, each chunk gets a score, the list is sorted, and the weak ones go out.

1. The bot compares the question of Nina with every chunk, which is a short piece of a document.
2. Then it sorts the scores, and it keeps only the best ones.
3. Before that, a model turns the question into a vector, a list of numbers that holds the meaning.
4. The chunks already have their vectors, from the same model.
5. At the end, the bot also drops each chunk with a weak score.

### 3. Ten lines of Python

**Picture:** The three lines that do the work, and what a database adds.

1. All of this is about ten lines of Python.
2. A database adds speed and filters, but the idea stays the same.
3. Similarity search is a sort.

### 4. Two walkers, one direction

**Picture:** Two walkers on a meadow go north-east, two and ten kilometers. Next to them, two vectors with the same angle.

1. What does a score measure?
2. Think of two people who walk north-east.
3. One walks two kilometers, and the other walks ten.
4. The distance is different, but the direction is the same.
5. A vector is like that.
6. The meaning is in its direction, and not in its length.
7. Cosine similarity compares only the direction.
8. One means the same direction, and zero means that the texts are not related.

### 5. The dot product rewards length

**Picture:** The three vectors of the page. The long one wins, then all get the length one.

1. A faster score is the dot product.
2. It multiplies the matching numbers, and it adds them up.
3. But it also rewards length.
4. A long vector that points the wrong way can win against the right one.
5. The repair is to give each vector the length one.
6. This is called normalizing.
7. After that, the dot product and the cosine are the same number.
8. Normalize once, and then use the dot product everywhere.

### 6. Similarity or distance

**Picture:** Two scales: Python with a similarity, the database with a distance. The same chunk on both.

1. Is a high number good or bad?
2. It depends on the tool.
3. Your Python code returns a similarity.
4. A high similarity is good.
5. But a database usually returns a distance, and a low distance is good.
6. Take a chunk with a similarity of zero point nine six.
7. Its cosine distance is only zero point zero four.

### 7. Low times win, high points win

**Picture:** The swim hall. Nina at the table, one list for the race and one for diving. The wrong sort gives gold to the slowest.

1. A swimming competition has the same two kinds of numbers.
2. Nina helps at the table, and she writes the list of the winners.
3. In the race, she notes a time, and the lowest number wins.
4. In diving, she notes points, and the highest number wins.
5. If she sorts the times from high to low, the slowest swimmer gets the gold medal.

### 8. Read the sign before you sort

**Picture:** The list of the bot in the wrong order, and then the clear name of the column.

1. Now think of a bot that sorts distances from high to low.
2. The worst chunk comes first, and Nina gets it.
3. Nothing fails.
4. So give each column a clear name, distance or similarity.
5. Convert between them in one place only.
6. Read the sign before you sort.

### 9. One chunk, or twenty

**Picture:** Two prompts: one chunk that misses, twenty chunks that are too many. An answer that needs two.

1. The order is right now.
2. How many chunks go to the model?
3. If you keep only one, one mistake of the search loses the answer.
4. If you keep twenty, the prompt is long.
5. Each reply costs more, and the model can choose a wrong chunk that sounds right.
6. And some answers need two chunks, for example a fee and a time limit.

### 10. Top k: start with three to five

**Picture:** The name of the number, the defaults of three Java frameworks, and the place to start.

1. The number that you keep is called top k.
2. Common Java frameworks use three, four or five as the default.
3. Start with three to five short chunks, and measure with your own questions.

### 11. A question that no document answers

**Picture:** Nina asks about the weather in Paris. Three weak chunks come back all the same.

1. Now Nina asks the bot about the weather in Paris.
2. No document has the answer.
3. Pause, and make a guess.
4. How many chunks does the search return?
5. It returns the same number as before.
6. Top k always gives you the same number, also when none of them is good.
7. Then the model can answer from the wrong text.

### 12. Three medals, also for slow swimmers

**Picture:** The swim hall again: three medals on a slow day, and the limit of the national final.

1. The swimming competition also gives three medals each time.
2. The three best swimmers get them, also on a day when all of them are slow.
3. But the national final has a limit: a swimmer must be faster than one minute.
4. On a slow day, nobody goes to the final.
5. And each race has its own limit, because a long race takes more time.

### 13. A threshold for each model

**Picture:** The limit cuts the weak chunks. Then the ranges of two models, and a copied limit that drops everything.

1. In the bot, a threshold does the job of that limit.
2. It is a minimum score, and each weaker chunk is dropped.
3. Then the bot can say: I do not know.
4. Do not copy the number from a blog.
5. Each model has its own range of scores.
6. In one test, related words scored about zero point four five with the newer OpenAI models.
7. A limit of zero point eight drops almost everything there.

### 14. Find your own limit

**Picture:** Two groups of questions on one scale, and the limit in the gap.

1. So write questions that your documents answer, and some that they do not.
2. Note the best score of each one.
3. Set the limit between the two groups, and do it again when you change the model.

### 15. An index can miss some

**Picture:** Exact search and an index over the same dots: four of the true five.

1. With a million chunks, a full comparison is slow.
2. So a database uses an index, which skips most of the vectors.
3. It is fast, but it can miss some of the best chunks.
4. Exact search compares everything, so it gives the true result.
5. Compare the index with it.
6. If the index finds four of the true best five, its recall is eighty percent.

### 16. Search longer, find more

**Picture:** Bars of the measured recall for two lengths of the candidate list.

1. You can tell the index to check more candidates.
2. Then it finds more, and it gets slower.
3. In our tests, the default setting gave a recall between sixty-four and eighty-eight percent.
4. With a much longer candidate list, it was ninety-eight percent or more.

### 17. A small bot needs no index

**Picture:** The six documents of Nina and the exact search, then a large set with an index that is measured.

1. The small bot of Nina needs no index.
2. Exact search is instant there, and it misses nothing.
3. Measure the index against exact search, and tune it after that.

### 18. The whole search one more time

**Picture:** The way from the question to the best chunks with the five rules, then the task.

1. A bot scores each text against the question, sorts the scores, and keeps only the best ones.
2. A minimum score stops the weak ones.
3. Normalize each vector.
4. Know if your number is a distance or a similarity.
5. Keep three to five chunks at the start.
6. And set the threshold from your own questions, for each model again.
7. Now go to the task on the page.
8. Add two questions that the documents answer, and one that they do not, and see if the limit moves.

# Vector databases: storyboard

**Claim:** An index goes from neighbor to neighbor and skips most rows, so the search is fast. But it can miss the best row with no error, so you count what it misses.

**The idea:** Peter builds a market for used farm tools. The search by meaning reads all rows. He makes an HNSW index, reads the plan, and counts the true results.

| Real thing | In the story |
|---|---|
| Each person knows only a few others | Each offer has links to a few offers that are close to it |
| The next call goes to a person who is closer to the press | The search goes to the neighbor that is closer to the question |
| The man that nobody named | The row that the index misses |

## Where the comparison stops

1. A person can say who is better in general. An index knows only distances between numbers.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The search that reads everything |  | 39 s |
| 2 | Slow, and nobody made a mistake |  | 30 s |
| 3 | Close in meaning, close in numbers |  | 42 s |
| 4 | Somebody who knows the press |  | 34 s |
| 5 | The man that nobody named |  | 35 s |
| 6 | From neighbor to neighbor |  | 28 s |
| 7 | Large steps first, then small ones |  | 35 s |
| 8 | Why it can miss the best one |  | 28 s |
| 9 | Look at more candidates |  | 29 s |
| 10 | The index in the terminal |  | 29 s |
| 11 | Count what it misses |  | 41 s |
| 12 | The index that nobody uses |  | 35 s |
| 13 | The filter that eats results |  | 33 s |
| 14 | Where you meet this |  | 34 s |
| 15 | Do you need an index? |  | 24 s |
| 16 | Dos and don'ts |  | 36 s |
| 17 | The whole picture, and your turn |  | 34 s |

Total: about 9:24.

### 1. The search that reads everything

**Picture:** A customer in a chair at a window, and a large tray with many small tiles, the offers of a market. A block with a question goes over all tiles, and other questions wait. Then it takes a short way of three jumps and finds a good ladder at once, but the best ladder stays unseen and turns clay. Then the name of the topic, and one more jump finds it too.

1. A customer asks your market for a light wooden ladder. It has three hundred thousand offers.
2. For this one question, the database reads all of them, one after the other.
3. Many people ask at the same moment, so they wait in a line, and each new offer makes it longer.
4. An index is a short way: it skips most offers. It is fast, but it can miss the best ladder.
5. This is the work of a vector database: it stores meaning as numbers, and finds what is close.
6. In this video, you make a slow search fast, you prove it, and you count what it misses.

### 2. Slow, and nobody made a mistake

**Picture:** Peter, the issue on GitHub, and the terminal with the query plan of Postgres: it reads the full table.

1. Peter is a developer, and he builds this market for used farm tools.
2. This morning, an issue on GitHub says that the search gets slower each month.
3. Peter opens the terminal of his database, Postgres, and asks for the plan of the query.
4. A plan is a list of the steps that the database takes, with the time of each one.
5. The slow step has the name sequential scan: Postgres reads the full table, row by row.

### 3. Close in meaning, close in numbers

**Picture:** A small table: two offers with three numbers each, the numbers of the question, and the distance of each offer. Then the query that sorts by this distance.

1. Why does it read each row? Look at two offers and one question.
2. A model turned each text into a list of numbers, and such a list is a vector.
3. Real ones have hundreds of numbers. In this small example, each one has three.
4. The numbers of the question and the wooden ladder are nearly the same, so the distance is small.
5. The apple press has very different numbers, so its distance is large.
6. The query sorts the rows by this distance and keeps the best ten.
7. To sort them all, it must read them all.
8. This way is exact search. It is slow, and it never misses.

### 4. Somebody who knows the press

**Picture:** 3D: the barn with the old apple press, and Peter with a phone. A long list of workshops, and his first call.

1. Peter knows a faster way from his own life.
2. In the barn of his family stands an old apple press, and it does not turn any more.
3. He can phone every workshop in the country. This finds the best person, but it takes months.
4. So he asks one dealer, and the dealer names a woman who repairs old tractors.
5. She names a man who repairs wine presses, and he names a man for apple presses.
6. Each person knows only a few others, but each call brings Peter closer.

### 5. The man that nobody named

**Picture:** A table that fills row by row: in real life, in the database, what it does. At the end the old man in the next village.

1. After these four calls, his press turns again.
2. Later, he meets an old man from the next village, who built such presses for thirty years.
3. This man knows more than all the others, but nobody in the chain knew him.
4. A database can search in the same way. Each offer is a person, and the question is the press.
5. An index is the address book: it stores for each offer a few other offers that are close to it.
6. And it has the same risk: the best one can stay out.

### 6. From neighbor to neighbor

**Picture:** A plate of glass with offers as small blocks and links between them. The search starts at one, goes to a closer one, and stops.

1. Now follow one search in the index.
2. It starts at one offer, a garden chair, and compares only the neighbors of this offer.
3. The ladder of steel is closer to the question, so the search goes there.
4. Its neighbors come next, and the wooden ladder is closer again.
5. No neighbor of the wooden ladder is closer, so the search stops.
6. It compared only nine offers, and it skipped all the others.

### 7. Large steps first, then small ones

**Picture:** Three plates of glass, one over the other: few offers at the top, all offers at the bottom. The search goes down from plate to plate.

1. With many offers, small steps from neighbor to neighbor take too long.
2. So the index has layers. The top layer has only a few offers, and its links are long.
3. There, one step goes from chairs to tools.
4. Then the search goes down one layer, and the steps get smaller: from tools to ladders.
5. The bottom layer has all offers, and here the search finds the closest one.
6. This index has the name HNSW.
7. In full: hierarchical navigable small world. So it is a net of neighbors, in layers.

### 8. Why it can miss the best one

**Picture:** The bottom plate again. The search stops at a good ladder. A better one stands at another place, with no link to it, and it turns to clay.

1. What happens if the best ladder has no link to the place where the search stops?
2. The search sees only neighbors, and none of them is closer. So it stops, and it is sure.
3. The best ladder stands at another place, and nobody looked there.
4. The answer has ten good offers, and it looks complete.
5. So this search is approximate: it comes near the exact answer, and often it is the same.

### 9. Look at more candidates

**Picture:** A tray of glass with forty candidates, then one hundred. Beside it the number of true results for twenty questions.

1. The real index does one more thing, and it makes this risk smaller.
2. It does not follow only one offer. It keeps a list of the best ones so far, the candidates.
3. In Postgres, this list has forty places, if you do not change it.
4. With more places, the search looks at more neighbors, so it finds more, and it takes more time.
5. But how do you know if forty is enough? You must count.

### 10. The index in the terminal

**Picture:** The terminal: one command makes the index. The same plan again: an index scan. Two bars: the time before and after.

1. Now Peter repairs the search. He writes one command: create index, with the type HNSW.
2. Postgres works for one minute, and then the index is ready.
3. He runs the same query again and reads the plan.
4. The slow step is gone. The plan now says index scan.
5. Before, one question took about a tenth of a second. Now it is about fifty times faster.
6. But fast is only one half of the job.

### 11. Count what it misses

**Picture:** A table with twenty questions as tiles: ten true results for each. With forty candidates one question finds nothing. With one hundred all are green.

1. Peter takes twenty questions and runs each one two times.
2. First with exact search, and this gives him the true best ten. Then with the index.
3. He counts how many of the true results the index also found. This share has the name recall.
4. With forty candidates, it found one hundred ninety of two hundred.
5. That looks good, but all ten misses are in one question. This customer got none of the best ten.
6. With one hundred candidates, it found all two hundred, and it was still fast.
7. So Peter sets one hundred with one line of code, and he writes both results into the pull request.

### 12. The index that nobody uses

**Picture:** Two queries that differ in one sign, and their plans side by side: index scan and sequential scan.

1. Two mistakes make no error, so you must know them.
2. The first one is the distance. Postgres can measure it in different ways.
3. An index is made for one of these ways only.
4. Peter made his for the cosine distance. In the query, it has the first sign here.
5. A teammate writes another query with the second sign, for the straight distance.
6. Postgres cannot use the index for it, so it reads the full table again, and tells nobody.
7. So look at the plan after each change of the query.

### 13. The filter that eats results

**Picture:** A tray with forty candidates. A filter keeps only region three. Only four blocks are left, and six places stay empty.

1. The second mistake is a filter.
2. A customer wants only offers from one region. Only one offer in ten is from there.
3. The index brings its forty candidates first, and then the filter takes out all other regions.
4. About four offers are left, but the page has ten places. When we tested it, two to nine came back.
5. A new version of the add-on goes on with the search until it has ten.
6. So check your version, and count the rows that come back.

### 14. Where you meet this

**Picture:** Four real places: the bot that reads company documents, the search field, the similar products, the coding assistant. Then Postgres, Oracle and a special database.

1. You meet this search in many programs.
2. A help bot uses it to find the right document, before the model writes an answer.
3. A shop uses it for similar products, and a team uses it to find old tickets about the same bug.
4. The vectors often stay in the database that the company already runs.
5. Postgres needs a free add-on for it, with the name P G vector. Oracle has it built in.
6. Other databases do only this job. The lesson Inside a vector database looks into one.

### 15. Do you need an index?

**Picture:** Three questions, each with yes or no and what to do.

1. Before you make an index, ask three questions.
2. Do you have only some thousand texts? Exact search is fast enough, and it misses nothing.
3. Does a filter leave only a few rows? Make a normal index on this filter, and search them exactly.
4. Do you have many rows, and is the query slow? Then make the index, and count what it misses.

### 16. Dos and don'ts

**Picture:** Two columns: do and do not, each line with its reason.

1. Read the plan before and after, because no error tells you that the index is not used.
2. Count the true results with your own questions, because a good number can hide a bad question.
3. Use the same distance in the index and in the query, or the index does not help.
4. Do not look only at the time, because a fast wrong answer is still wrong.
5. Do not trust a short list. Count the rows after each filter.
6. Do not move to a new database only for this. First try the one that you run.

### 17. The whole picture, and your turn

**Picture:** The board of the opening between the question and the ten results: exact search at the left, the index at the right. Then one thing to do.

1. Look at the full trip one more time.
2. A model turns the question into numbers, and the database looks for the closest ones.
3. Exact search reads all rows. The index goes from neighbor to neighbor, and it can miss some.
4. Now take five real questions of your own project.
5. Run each one with exact search and with the index.
6. Write down two numbers: the time, and the share that the index found.
7. If the share is too low, raise the number of candidates, and measure again.

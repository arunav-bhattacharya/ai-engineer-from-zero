# Inside a vector database: storyboard

**Claim:** A delete only leaves a mark. The space comes back when the database copies the live rows.

**The idea:** Grace is the developer of the support app of a card company. She deletes 3,000 of 10,000 help texts because the disk is almost full, and the table keeps its size. The comparison comes one time: a paper member book, where a crossed-out line still takes its place until she copies the live lines. Then she counts the dead rows of her table, runs the cleanup and plans the full copy for the night.

| Real thing | In the story |
|---|---|
| A row: a short text and its vector | A line in the member book |
| A segment | A page of the book |
| A tombstone | A line through a name |
| Compaction | The copy onto clean pages |
| The write-ahead log | The pad next to the phone |
| The size of the store | The number of pages |

## Where the comparison stops

1. Grace stops when she finds a name, but a search in the database must visit each segment. Step 11 says it.
2. The sizes of the steps 1, 2 and 9 and the dead rows of step 8 come from one test on a laptop: Postgres 18 with pgvector 1.0.0, 10,000 rows with 768 random numbers each, and the automatic cleanup turned off. The steps 6, 7 and 10 come from a small program that only counts rows.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The delete that frees nothing |  | 43 s |
| 2 | Grace looks at the size |  | 30 s |
| 3 | The member book |  | 28 s |
| 4 | Clean pages |  | 22 s |
| 5 | The same in the database |  | 32 s |
| 6 | Ten thousand rows |  | 32 s |
| 7 | When the copy runs |  | 33 s |
| 8 | The full job: count the dead rows |  | 36 s |
| 9 | The full job: get the space back |  | 38 s |
| 10 | A crash in the middle |  | 32 s |
| 11 | How a search moves |  | 36 s |
| 12 | How much RAM it needs |  | 37 s |
| 13 | More than one computer |  | 27 s |
| 14 | Which database do you need? |  | 29 s |
| 15 | Dos and don’ts |  | 37 s |
| 16 | The whole picture, and your turn |  | 36 s |

Total: about 8:48.

### 1. The delete that frees nothing

**Picture:** Grace at her desk, her terminal with psql, and the disk as a round disk with twelve parts that turns below an arm. Five parts are other data, five are the help texts, two are free. She deletes three texts: they get a cross and stay. A correction gives one more cross and one new part. Then the disk is full, and a new text finds no place. Then the name, Vector database: the parts with a cross become free again.

1. The disk of a search app is almost full, so Grace deletes three thousand old texts.
2. The database says that it is done. But the disk has no more free space than before.
3. Then she corrects one thousand texts, and now the database needs even more space.
4. No warning comes. One day the disk is full, and the app can save nothing more.
5. Her texts are in a vector database: a store that finds a text by its meaning.
6. A delete there only puts a mark on the text, and the text itself stays on the disk.
7. In this video, you see why, how to get the space back, and how to choose a database.

### 2. Grace looks at the size

**Picture:** Grace, the phone with the support app, and the terminal with the size of the table after each step.

1. Grace builds the support app of a card company. It finds its answers in ten thousand help texts.
2. They are in one table of Postgres, a well-known database that can also search by meaning.
3. Grace opens the terminal and asks for the size of this table.
4. Before the delete, it was eighty-four megabytes, and after the delete it is still eighty-four.
5. After the one thousand corrections, it is ninety-two.
6. So where are the old texts now?

### 3. The member book

**Picture:** Grace at the table with a paper book. Lines, one is crossed out, and the same name comes again at the end.

1. Grace knows this from a paper book: the member list of her swim club.
2. Each member has one line, and ten lines fill a page.
3. When a member leaves, she draws a line through the name, but nobody can write in this place again.
4. When a phone number changes, she crosses out the old line and writes a new one at the end.
5. So the book gets longer, while the club gets smaller.

### 4. Clean pages

**Picture:** Two books on the table: the old one with crossed-out lines, and the new one with fewer pages.

1. One quiet evening, Grace takes a new book, and she copies only the live lines.
2. Seven pages are enough now, and the old book had eleven.
3. While she copies, both books lie on the table, so she needs space for two.
4. Only when the copy is complete, the old book goes into the paper bin.

### 5. The same in the database

**Picture:** Four rows: a line and a row, a page and a segment, the pen and a tombstone, the clean copy and compaction.

1. The database works in the same way.
2. A line in the book is a row: one help text and its vector.
3. A vector is a list of numbers that stands for the meaning of the text.
4. A page is a segment: many vector databases keep their rows in such parts, each with its own index.
5. A line through a name is a mark on a dead row, and this mark is called a tombstone.
6. And the copy onto clean pages is called compaction.

### 6. Ten thousand rows

**Picture:** The tower of segments: ten blocks, then dead parts in them, then an eleventh block. At the right the two counters.

1. To see it, we wrote a small program that works like such a database and counts its rows.
2. Ten thousand new rows fill ten segments.
3. Then it deletes three thousand rows, and each one stays with a tombstone.
4. It also changes one thousand rows. Each of them leaves a dead row and adds a new one.
5. Now the store holds eleven thousand rows, and four thousand of them are dead.
6. That is more than one third, and each search must step over them.

### 7. When the copy runs

**Picture:** The old tower at the left, the job in the middle, the new tower of seven blocks at the right.

1. The copy does not run after each delete, because it is a lot of work.
2. A background job looks at the dead share of each segment.
3. In Qdrant, a well-known vector database, the limit is twenty percent.
4. Over this limit, the job copies the live rows into a new segment, and then it removes the old one.
5. In our program, eleven segments become seven, with no dead row.
6. But with only five percent deleted, no segment is over the limit, and all the dead rows stay.

### 8. The full job: count the dead rows

**Picture:** The terminal with the live and the dead rows of the table, and the setting that a teammate turned off.

1. Now to the table of Grace. Postgres has no segments, but a delete leaves dead rows there too.
2. Postgres keeps a count of them, so one short query is enough.
3. It shows seven thousand live rows and four thousand dead ones.
4. Postgres has a job that cleans up on its own, autovacuum, and it starts at about one fifth.
5. So why did it not run? Its last date is empty, and Grace looks at the settings of the table.
6. A teammate turned the job off for a large import, and nobody turned it on again.

### 9. The full job: get the space back

**Picture:** The terminal with VACUUM and VACUUM FULL, and three towers: 92 MB, 92 MB, 58 MB.

1. Grace turns the automatic job on again, and she runs the same cleanup by hand: vacuum.
2. It makes the places of the dead rows free for new rows, but the size stays at ninety-two.
3. That is enough for most tables, because the next texts fill these places.
4. The full cleanup copies the live rows into new files, and the size falls to fifty-eight.
5. But nobody can use the table during this copy, and the disk needs space for the old and new files.
6. So Grace runs it one time, at night, and she writes the commands into the notes of the team.

### 10. A crash in the middle

**Picture:** A log at the left, the store at the right. The power fails, and the last lines of the log go into the store again.

1. What if the power fails while the database changes a row?
2. The database writes each change into a log first, and only then into a segment.
3. This is the write-ahead log: a list of all changes, in their order, on the disk.
4. Our program made fourteen thousand changes, and then we stopped it like a crash.
5. The last fifteen hundred were not yet in the segments.
6. But the log had them, so the program did these changes again, and no row was lost.

### 11. How a search moves

**Picture:** One question goes to three segments. In each one it jumps from point to point. Then one list with the best results.

1. Now look at a search, because dead rows and small segments make it slow too.
2. In a segment, each row is a point, and links connect it with its neighbors.
3. The question of a customer gets a vector too, so it is also a point.
4. The search jumps from neighbor to neighbor, always nearer to the question.
5. A database with segments must do this in each one, and then it makes one list of all the results.
6. So many small segments make a search slow, and the copy joins them into a few large ones.

### 12. How much RAM it needs

**Picture:** Four columns: 333, 102, 35 and 10 gigabytes, with the price of each one.

1. Each jump goes to another place, so a search is fast when all points and links are in RAM.
2. For one hundred million texts, that is three hundred and thirty-three gigabytes.
3. Shorter numbers need only one hundred and two gigabytes, but the search misses a few more texts.
4. With only a zero or a one for each number, thirty-five gigabytes are enough.
5. But then the search must check its best results again, with the full numbers from the disk.
6. With the links on a fast disk, ten gigabytes are enough, but each search waits for this disk.

### 13. More than one computer

**Picture:** A tower that splits into three parts on three computers, and a copy of each part.

1. Sometimes one computer is still too small, and then the database splits the rows.
2. Each part is a shard, and each computer holds one.
3. A question goes to every shard, so the slowest computer decides how long the customer waits.
4. A copy of a shard on another computer is a replica.
5. If one computer fails, the replica still gives the answer, but each copy needs its own memory.

### 14. Which database do you need?

**Picture:** Three questions in a column, and the answer to each one at the right.

1. Which database do you need? Start with the one that your team runs already.
2. For some million texts, Postgres is often enough, and all your data stays in one place.
3. For hundreds of millions, or a very short wait, take a database that was made for vectors.
4. If your rows change all day, look first at how each database cleans up.
5. For the ten thousand texts of Grace, the table in Postgres is the right place.

### 15. Dos and don’ts

**Picture:** Two columns: four things to do, and three things not to do.

1. Do watch the dead rows, as you watch the free space of the disk.
2. Do keep free space for the copy, because old and new files exist side by side.
3. Do run a full cleanup only after a large delete, and at a quiet time.
4. Do count your vectors and their size before you choose a product.
5. Do not think that a delete frees the disk.
6. Do not turn the automatic cleanup off for an import and then forget it.
7. Do not take a second database only because it has the word vector in its name.

### 16. The whole picture, and your turn

**Picture:** A change goes into the log, then into the store. The dead rows go into the copy job, and a smaller store comes out.

1. So this is the whole picture.
2. Each change goes into the log first, and then into a segment.
3. A delete leaves a dead row, and the row stays until a job copies the live ones.
4. The normal cleanup makes room for new rows, and only the copy gives the space back to the disk.
5. Now it is your turn.
6. Open one table of your own project and count its live and dead rows.
7. Then ask two things: when did the last cleanup run, and is there free space for a copy?

# Inside a vector database: storyboard

**Claim:** A delete only leaves a mark. The space comes back when the database copies the live rows.

**The idea:** Grace deletes old texts from the help bot of her school, but the bill stays the same. She also keeps the member list of her swim club in a paper notebook. A crossed-out line still takes its place on the page, until she copies the live names onto clean pages. A vector database works in the same way.

| Real thing | In the story |
|---|---|
| A row: a short text and its vector | A line in the member book |
| A segment | A page of the book |
| A tombstone | A line through a name |
| Compaction | The copy onto clean pages |
| The write-ahead log | The pad next to the phone |
| The size of the store | The number of pages |

## Where the comparison stops

1. Grace stops when she finds the name, but a search in the database must visit each segment. Step 11 says it.
2. The sizes of step 2 and step 9 come from one test on a laptop: Postgres with pgvector 0.8.7, 10,000 rows with 768 random numbers each, and automatic cleanup turned off. Steps 7, 8 and 10 come from a small program that only counts rows.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The bill stays the same | Software | 24 s |
| 2 | We tried it | Flat | 24 s |
| 3 | The member book | Swim club | 23 s |
| 4 | A line through the name | Swim club | 24 s |
| 5 | Clean pages | Swim club | 22 s |
| 6 | The same in the database | Both | 25 s |
| 7 | Ten thousand rows | Flat | 25 s |
| 8 | When the copy runs | Flat | 28 s |
| 9 | Back to our test | Flat | 25 s |
| 10 | The pad next to the phone | Both | 31 s |
| 11 | How a search moves | Flat | 30 s |
| 12 | The search can miss | Flat | 27 s |
| 13 | The net needs memory | Flat | 32 s |
| 14 | Even less memory | Flat | 37 s |
| 15 | More than one computer | Flat | 24 s |
| 16 | Five questions first | Flat | 27 s |
| 17 | Count the dead rows | Both | 31 s |

Total: about 7:39.

### 1. The bill stays the same

**Picture:** Grace with her phone, and the help bot of the school with a question of a parent. At the right, the store with many short texts, and two bills with the same length.

1. Grace is a teacher, and she runs the help bot of her school.
2. Parents ask it about holidays, lunches and school trips.
3. The bot searches in ten thousand short texts, and the school pays for the space that they need.
4. Many of the texts are old, so Grace deletes three thousand of them.
5. Next month, she opens the bill, and it is the same.

### 2. We tried it

**Picture:** Three bars, one under the other: after 10,000 texts, after the delete, after the change of 1,000 texts. The second bar is as long as the first, and the third is longer.

1. We tried the same thing with a real database.
2. Ten thousand texts took eighty-four megabytes.
3. We deleted three thousand of them, and the size stayed the same.
4. Then we changed one thousand texts, and the size went up to ninety-two.
5. So a delete saved nothing, and a change cost more space.
6. To see why, look at a list that Grace keeps on paper.

### 3. The member book

**Picture:** The indoor pool of the swim club with Grace next to it. Then her table with the notebook. At the right, one page of the book with ten lines.

1. In the evening, Grace looks after the members of a swim club.
2. She keeps the member list in a paper notebook.
3. Each member has one line, with a name and a phone number.
4. Ten lines fill one page, and a new member goes on the next free line.
5. The club has one hundred members, so the book has ten full pages.

### 4. A line through the name

**Picture:** The page again. Lines go through three names, then one phone number changes: the old line gets a line through it, and a new line appears on page 11. Eleven small pages, with the dead lines grey.

1. After the summer, thirty members leave the club.
2. Grace writes with a pen, so she cannot use their lines again.
3. She only draws a line through each name.
4. Ten other members have a new phone number.
5. For each of them, she crosses out the old line and writes a new one at the end.
6. Now the book has eleven pages, but only seventy members.

### 5. Clean pages

**Picture:** Grace at her table with two books. The live lines move from the eleven old pages to seven clean pages. Then the old book goes into the paper bin.

1. When she looks for a name, her eyes must pass all the dead lines too.
2. So one quiet evening, she takes a new book.
3. She copies only the live lines, and they fill seven pages.
4. While she copies, both books lie on the table.
5. Only when the copy is complete, the old book goes into the paper bin.

### 6. The same in the database

**Picture:** Four rows. At the left a part of the book, at the right the same part of the database, with its name.

1. The database of the school bot works in the same way.
2. One line is one row: a short text and its vector, a list of numbers that stands for the meaning.
3. One page is a segment, a small part of the store with its own search index.
4. The line through a name is a mark on a row, and its name is tombstone.
5. The copy onto clean pages is called compaction.

### 7. Ten thousand rows

**Picture:** Ten segments as boxes full of small marks. 3,000 marks become grey, then 1,000 more, and an eleventh box fills up. The counters at the right change.

1. A small program can count the rows for us.
2. Ten thousand new rows fill ten segments.
3. Then it deletes three thousand rows, and each one stays with a tombstone.
4. It also changes one thousand rows, so each of these leaves a dead row and adds a new one.
5. Now the store holds eleven thousand rows, and four thousand of them are dead.
6. That is more than one third.

### 8. When the copy runs

**Picture:** One bar for the dead share of a segment, with a line at 20%. Then eleven boxes become seven. At the bottom, the case with 5% deleted: nothing happens.

1. The copy does not run after each delete.
2. A background job looks at the dead share of each segment.
3. In Qdrant, a well-known vector database, the limit is twenty percent.
4. Over this limit, the job copies the live rows into a new segment, and removes the old one.
5. In our program, eleven segments become seven, with no dead row.
6. But with five percent deleted, no segment is over the limit, and all the dead rows stay.

### 9. Back to our test

**Picture:** The three bars of step 2, and two more: the normal cleanup, 92, and the full copy, 58.

1. Now back to our real database, with ninety-two megabytes.
2. It was Postgres, and it has two ways to clean up.
3. The normal cleanup gives the dead places to new rows, but the size stays at ninety-two.
4. The full cleanup copies the live rows into new files, and the size falls to fifty-eight.
5. But during this copy, nobody can use the table, and the old and the new files both need space.

### 10. The pad next to the phone

**Picture:** Grace's table with a phone and a small pad. A change goes on the pad first, then into the book. At the right, the log with 14,000 changes, and the last 1,500 marked.

1. One more thing lies on the table of Grace: a small pad, next to the phone.
2. When a member calls, she writes the change on the pad first, and later into the book.
3. If somebody interrupts her, the change is still on the pad.
4. A database has such a pad too: the write-ahead log.
5. Our program made fourteen thousand changes, and then we stopped it like a crash.
6. The last fifteen hundred were not yet in the segments, but the log had them, so no row was lost.

### 11. How a search moves

**Picture:** One segment as a net of points. The question is a point too. The search jumps along the links, nearer each time. Then three segments, each with its best points, and one list.

1. Now look into one segment.
2. Each row is a point, and it has links to its neighbors, so the points make a net.
3. A question has its own vector, so it is also a point.
4. The search starts at one point and jumps from neighbor to neighbor, always nearer to the question.
5. Grace stops when she finds the name, but this search must visit each segment.
6. Then the database puts all the results into one list, so many small segments make a search slower.

### 12. The search can miss

**Picture:** The same net with another question. The search jumps along the links and stops. The nearest point stays pale: it has no link to the last point. At the right, the text that the search found and the best text, and the word recall.

1. In each segment, the search is fast, because it looks at only a few of the points.
2. It stops when no neighbor is nearer to the question.
3. But a nearer point can stand close by, with no link to this place.
4. Then the search misses the best text, and it gives you another one.
5. Such a search is called approximate.
6. The share of the best texts that it finds is called recall.

### 13. The net needs memory

**Picture:** The net in the RAM. Then the first two of four rows for 100 million vectors: full numbers, 333 GB, and shorter numbers, 102 GB. Each row has its cost for the recall.

1. Each jump goes to another place, so the net must be in RAM, the fast memory of the computer.
2. For one hundred million vectors, that is about three hundred and thirty-three gigabytes.
3. This way keeps the full numbers, so each distance is exact, but so much RAM is expensive.
4. The second way keeps shorter numbers, and one hundred and two gigabytes are enough.
5. It saves more than two thirds of the RAM.
6. The cost is a small loss of recall: the search misses a few more of the best texts.

### 14. Even less memory

**Picture:** The same table with rows three and four: 1 bit for each number, 35 GB, and the net on a fast disk, 10 GB. Under it, the second check of the third way, and then the published test of the fourth way.

1. The third way keeps only one bit for each number, and thirty-five gigabytes are enough.
2. But one bit says very little, so the bits alone miss many of the best texts.
3. So the search takes a longer list, and compares it again with the full numbers on a disk.
4. This second check brings back most of the best texts, but not all.
5. The fourth way puts the net itself on a fast disk, and ten gigabytes of RAM are enough.
6. Its cost is time, because each search reads from the disk.
7. In a published test, it still found the best text in ninety-five of one hundred searches.

### 15. More than one computer

**Picture:** The rows split into four shards on four computers. A question goes to all four. Then each computer gets a copy of another shard, and one computer fails.

1. When one computer is too small, the database splits the rows.
2. Each part is a shard, and each computer holds one.
3. A question goes to every shard, so the slowest one decides how long you wait.
4. A copy of a shard on another computer is a replica.
5. If one computer fails, the replica still gives the answer.
6. But each copy needs its own memory.

### 16. Five questions first

**Picture:** A list with five questions, one after the other. At the right, the answers for the school bot.

1. Before you choose a database, answer five questions.
2. How many vectors do you have, and how long are they?
3. How often do rows change or go away?
4. Which filters do you need, for example one school or one class?
5. How fast must the answer come?
6. And which database does your team run already?
7. For ten thousand rows of a school, a table in the Postgres that you have is enough.

### 17. Count the dead rows

**Picture:** Grace with her phone and the counter of live and dead rows. The compaction runs, and the bar gets shorter. Then the three things for you.

1. Grace now looks at two numbers: the live rows and the dead rows.
2. The dead share is over the limit, so she starts the copy at night, when nobody asks the bot.
3. In the morning, the store is smaller.
4. Do the same with your own store: count its dead rows, and ask when the last copy ran.
5. And keep free space, because the old and the new rows exist side by side for a time.
6. A delete only leaves a mark, and the space comes back with the copy.

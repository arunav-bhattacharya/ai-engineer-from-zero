# Graph search and graph memory in Postgres: storyboard

**Claim:** When no single text has the answer, follow the links from fact to fact.

**The idea:** Daniel asks the help bot of his bill app which bank gets the payment to a water company, and the bot names the wrong bank: one note names the company, another one names the bank, and the search finds only the first. He knows this from his family book. The card of his grandfather names his mother, and her card names the village. So he draws a family tree and follows the lines. In the same way, two tables in Postgres hold names and links, and one query follows them.

| Real thing | In the story |
|---|---|
| An entity | The card of one person, or a village |
| A link | The line from Karl to his mother |
| The vector search that finds the start | Daniel, who finds the first card in the box |
| One hop | The step along one line |
| A hub with too many links | The village with hundreds of names |
| The dates of a link | The years on a line |

## Where the comparison stops

1. Daniel knows which line to follow next. A query follows all lines, so it needs a limit. Step 11 says it.
2. The family, the village, the companies, the networks and the banks are invented. The search results, the answers, the counts and the walks are real runs with qwen3.5:4b, nomic-embed-text and Postgres on our computer.
3. The count of the callers in step 16 comes from the lesson; it changes when the lab gets new files.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The wrong bank | Software | 28 s |
| 2 | Two facts in two notes | Software | 23 s |
| 3 | The search stops at the first | Software | 31 s |
| 4 | One card names the next one | Family | 28 s |
| 5 | Daniel draws the lines | Family | 24 s |
| 6 | The same lines for payments | Both | 25 s |
| 7 | Two tables hold the graph | Software | 24 s |
| 8 | One query follows the links | Software | 30 s |
| 9 | A question with no name | Both | 30 s |
| 10 | Three ways, one test | Software | 28 s |
| 11 | A village with hundreds of names | Family | 29 s |
| 12 | One hub, fourteen thousand paths | Software | 32 s |
| 13 | Anna moves to the city | Family | 29 s |
| 14 | The old link gets an end date | Software | 29 s |
| 15 | Who writes the links? | Software | 29 s |
| 16 | A graph of your code | Software | 28 s |
| 17 | Try it | Software | 25 s |

Total: about 7:52.

### 1. The wrong bank

**Picture:** Daniel and the chat window of his bill app. His question and the real wrong answer. At the right the two banks: no account at Harbor Bank, the right one is Cedar Bank.

1. Daniel paid the water bill of his mother in an app, but the company still waits for the money.
2. He wants to call the bank that settles this payment: there, the money arrives.
3. So he asks the help bot: which bank settles the payments to Orchard Water?
4. The bot says: Harbor Bank.
5. Daniel calls Harbor Bank, but Orchard Water has no account there.
6. The right answer is Cedar Bank, so why does the bot name another one?

### 2. Two facts in two notes

**Picture:** The two notes that hold the answer, one above the other. ClearPath is in both. At the right the pile of 106 notes.

1. The bot searches in one hundred and six short notes, and the answer needs two of them.
2. The first note says: payments to Orchard Water go through ClearPath.
3. ClearPath is a payment network: a firm that carries money to the banks.
4. The second note says: ClearPath settles its payments at Cedar Bank.
5. No single note names the water company and its bank together.

### 3. The search stops at the first

**Picture:** The real top five of the search, and the second note on place eight, below the line. At the right the model and its answer.

1. The search compares each note with the question, and it takes the five closest ones.
2. The first note is at the top, because it names Orchard Water.
3. The second note does not name Orchard Water, so it is only on place eight.
4. But a note about another network is in the list: RiverPay settles at Harbor Bank.
5. The model gets only these five notes, and it takes the bank from the wrong one.
6. In our test, the search found both notes for only ten of twenty-four such questions.

### 4. One card names the next one

**Picture:** The room of Daniel with a box of cards on the table. At the right the two cards, one after the other.

1. Daniel has the same kind of question for his family book.
2. He wants to know where the mother of his grandfather lived.
3. His family keeps a box with one card for each relative.
4. The card of his grandfather Karl names no village, but it names his mother: Anna Berg.
5. So Daniel looks for the card of Anna, and it says: she lived in Oakfield.
6. No card has the full answer, but the first card names the next one.

### 5. Daniel draws the lines

**Picture:** The family tree: Karl, Anna and the village Oakfield as 3D objects, with two lines between them. Daniel at the left.

1. Daniel does not want to search in the box for each new question, so he draws a family tree.
2. Each person and each village gets one place on it.
3. A line goes from Karl to Anna, and this line means: mother.
4. The next line goes from Anna to Oakfield, and it means: lived in.
5. Now Daniel starts at Karl and follows two lines to the village.

### 6. The same lines for payments

**Picture:** The family tree above. Below it, in the same columns, the water company, the network and the bank, with the names of the parts.

1. The app can draw such lines for its payments.
2. Each thing with a name is an entity: Orchard Water, ClearPath and Cedar Bank.
3. A line between two entities is a link, and each link has a type, such as paid through.
4. One step along a link is a hop, so the bank is two hops away from the water company.
5. All entities and links together are a knowledge graph.

### 7. Two tables hold the graph

**Picture:** The table of entities at the left, the table of links at the right with the two real rows. The column with the number of the note lights up last.

1. A graph needs no special database, because two tables in Postgres are enough.
2. The first table holds the entities, with one name in each row.
3. The second table holds the links: from where, which type, and to where.
4. Each link also keeps the number of its note.
5. So the bot can show the source of each fact, and the table refuses a link with no note.

### 8. One query follows the links

**Picture:** The real query, shortened. At the right the walk: the water company, the network, the bank, with the number of hops.

1. How does a program follow the links of a graph?
2. One query in the database can do it, and it uses its own result again: a recursive query.
3. It starts at Orchard Water.
4. Then it takes each link that leaves this entity, and it arrives at ClearPath.
5. It does the same from ClearPath, and it arrives at Cedar Bank.
6. The limit is two hops, so the query stops.
7. The model gets the two notes behind these links, and it answers: Cedar Bank.

### 9. A question with no name

**Picture:** The question about the water company of Lakeview. The search finds the note with the name, and the links give the rest. At the end the box of cards and the tree of Daniel.

1. But where does the walk start when the question has no exact name?
2. Daniel can also ask: which bank settles the payments to the water company of Lakeview?
3. No entity has this name, so the graph alone finds nothing.
4. Now the search helps, because its closest note says that Orchard Water is this company.
5. The search finds the start, and the links give the rest.
6. Daniel does the same: he finds the first card in the box, and then he follows the lines.

### 10. Three ways, one test

**Picture:** A table with three kinds of questions and three ways. Each row comes at its sentence.

1. We tested the search, the graph, and both together on the same notes.
2. For questions with one hop, the search found the note each time, so a graph adds nothing.
3. For two hops, the search had both notes for ten of twenty-four questions, and the graph for all.
4. With no name in the question, each way alone completed none.
5. Both together completed twenty-two of twenty-four.
6. So count your questions with two hops before you build a graph.

### 11. A village with hundreds of names

**Picture:** The village Oakfield in the middle, with Anna. Lines go out to many people. Then only the people with the name Berg stay.

1. Daniel looks for more relatives, so he follows the line from Anna to her village, Oakfield.
2. But hundreds of people lived in this village, and a line goes to each of them.
3. Such a place with very many lines is called a hub.
4. If Daniel follows each line, the whole village is in his family tree.
5. But he is a person, and he takes only the people with the name Berg.
6. A query does not choose, so it follows each line.

### 12. One hub, fourteen thousand paths

**Picture:** Three bars on one scale: 35 paths, 14,030 paths, 117 paths. At the left a small drawing of the people and the shared device.

1. We made a test graph with two thousand people, and each person had links to three others.
2. A walk with three hops followed only thirty-five paths.
3. Then we added one shared device, for example a computer in a library, with a link to each person.
4. The same walk now followed fourteen thousand and thirty paths, and it reached all the people.
5. With at most ten links at each step, it followed one hundred and seventeen paths.
6. This limit also cuts good links, so choose which ones stay, for example the newest.

### 13. Anna moves to the city

**Picture:** Anna in the middle, the village at one side, the city at the other. The old line gets its end year, the new line its start year.

1. Facts also change: in an old letter, Daniel reads that Anna moved to the city in 1938.
2. He does not remove the line to Oakfield, because it was true for many years.
3. He writes the end on it: until 1938.
4. Then he draws a new line to the city, and it starts in 1938.
5. His grandfather was born in 1931, so at that time Anna still lived in Oakfield.
6. With the years, each question gets the line of its own time.

### 14. The old link gets an end date

**Picture:** Two notes that disagree, and the real answer of the model. Then the two rows of the table with their dates, and the two walks.

1. In November, Orchard Water moves from ClearPath to another network, TrustWire.
2. Now two notes say different things, and the search brings both.
3. In our test, the model took the old note and answered: ClearPath.
4. The graph closes the old link with an end date, and it adds a new link with a start date.
5. For a payment in December, the walk now ends at Union Crest Bank.
6. For the October payment of Daniel, it still ends at Cedar Bank.

### 15. Who writes the links?

**Picture:** Three sources. Then one note, the wrong name that the model wrote, the broken path, and the check with the names of the tables.

1. Somebody must write the links of a graph.
2. If the facts are already in tables, your code copies them, and that needs no model.
3. If the facts are in texts, a model can read each note and write its link.
4. But in our test, it wrote one name as: Payments to Pioneer Water.
5. Then one company is two entities, and the path ends between them.
6. So the code compares each name with your own tables, and then all thirty-two links were right.

### 16. A graph of your code

**Picture:** The function in the middle, its callers in three rings. The counts 83, 58 and 40.

1. Code also has links: each function is an entity, and each call to another function is a link.
2. A parser is a program that reads code by fixed rules, and it writes these links with no model.
3. Before you change a function, ask who depends on it.
4. In our lab code, eighty-three functions call the chat function, and a text search can find them.
5. The graph also finds the next two hops: ninety-eight more functions that the change can break.

### 17. Try it

**Picture:** The claim with its small path. Then three things to do, and the two results of the count.

1. When no single text has the answer, follow the links from fact to fact.
2. But a graph is work, so first look at your questions.
3. Take thirty real questions from your work.
4. Count how many need two facts from two texts.
5. If you find only a few, keep the search.
6. If you find many, make the links for these facts, and set a limit for the hops.

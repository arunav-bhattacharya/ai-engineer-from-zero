# Graph search and graph memory in Postgres: storyboard

**Claim:** When no single text has the answer, follow the links from fact to fact.

**The idea:** A bot names the wrong bank, because the answer needs two notes and the search finds one. The comparison comes one time, near the start: a box with family cards and a family tree. After it, the story is only the work of Tom, the developer: the log of the search, a graph that each editor has, two tables in Postgres, a recursive query, a test of three ways, hubs, end dates, and who writes the links.

| Real thing | In the story |
|---|---|
| An entity | A person or a village |
| A link | A line in the family tree |
| One hop | One step along a line |
| The knowledge graph | The family tree |

## Where the comparison stops

1. You know which line to follow. A query follows all of them. Step 4 says it.
2. The companies, networks and banks are invented. The searches, answers, counts and walks are the real runs of the page.
3. The count of the callers comes from our copy of the labs, and it changes with new files.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The bot names the wrong bank |  | 38 s |
| 2 | Look at the log of the search |  | 38 s |
| 3 | One card names the next one |  | 25 s |
| 4 | The family tree in your data |  | 33 s |
| 5 | You use a graph already |  | 28 s |
| 6 | Two tables are enough |  | 26 s |
| 7 | One query follows the links |  | 33 s |
| 8 | The search finds the start |  | 27 s |
| 9 | Test three ways |  | 28 s |
| 10 | One name with too many links |  | 31 s |
| 11 | A fact gets an end date |  | 29 s |
| 12 | Who writes the links? |  | 36 s |
| 13 | Do you need a graph? |  | 27 s |
| 14 | Dos and don’ts |  | 32 s |
| 15 | The whole picture, and your turn |  | 31 s |

Total: about 7:42.

### 1. The bot names the wrong bank

**Picture:** Two notes as solid blocks: Orchard Water to ClearPath, and ClearPath to Cedar Bank. The bot takes a wrong block, Harbor Bank. Then the two notes join into one path.

1. Daniel paid Orchard Water, but the money did not arrive. He asks a help bot: which bank got it?
2. The bot says: Harbor Bank. Daniel calls this bank, but his money is not there.
3. The right answer is Cedar Bank, and the bot has all the facts for it.
4. But the facts stand in two notes, and the search finds only one of them.
5. This needs a graph search: from the first fact, you follow a link to the next one.
6. In this video, you see how to build a graph in Postgres, follow its links, and when it pays off.

### 2. Look at the log of the search

**Picture:** The issue on GitHub, and the log of the search with the ranks of the notes.

1. Tom is the developer of this bot. He gets an issue, and he opens the log of the search.
2. On the first place is a note that helps: payments to Orchard Water go through ClearPath.
3. ClearPath is a payment network, a firm that carries money to the banks.
4. The note about its bank is only on place eight, and the bot reads five notes.
5. The reason is simple: this note does not name Orchard Water, so it is not close to the question.
6. In the test of Tom, the search found both notes for only ten of twenty-four such questions.

### 3. One card names the next one

**Picture:** A box with family cards. The card of Karl names Anna, the card of Anna names the village. Then a family tree with two lines.

1. Think of a box with one card for each person of your family.
2. Where did the mother of your grandfather live? The card of the grandfather names only her: Anna.
3. The card of Anna names the village. No card has the full answer, but one names the next one.
4. So you draw a family tree one time, and after that you only follow the lines.

### 4. The family tree in your data

**Picture:** Four rows: the family tree at the left, the graph at the right.

1. Your notes can become such a tree.
2. A person or a village is an entity: a thing with a name, such as Orchard Water.
3. A line is a link between two entities, and each link has a type, such as paid through.
4. One step along a line is a hop. From Orchard Water, the bank is two hops away.
5. All of it together is a knowledge graph.
6. One thing is different: you know which line to follow, but a query follows all of them.

### 5. You use a graph already

**Picture:** An editor with one function. Its callers come as solid blocks, and then the callers of the callers.

1. You know such a graph from your editor.
2. Before you change a function, you ask: who calls it?
3. Each function is an entity, and each call is a link.
4. In our course code, eighty-three functions call the chat function. A text search finds them too.
5. But who calls these callers? With two more hops, there are ninety-eight more functions.
6. Your change can break them, and no text search shows them.

### 6. Two tables are enough

**Picture:** A terminal with psql: the table entities and the table links with three rows.

1. Now Tom builds this for the notes of his bot. He needs only two tables in Postgres.
2. The first table has one row for each name.
3. The second table has the links: from where, which type, and to where.
4. Each link also has the number of its note, so the bot can show the source.
5. A link without a note is not possible: the table refuses it.

### 7. One query follows the links

**Picture:** The path as three solid blocks. The query starts at Orchard Water and goes one hop at a time.

1. How does a program walk along the links? One query can do it, step by step.
2. It is a recursive query: it takes its own result and starts again from there.
3. It starts at Orchard Water, and it takes each link that leaves this place.
4. So it comes to ClearPath. Then it does the same again, and it comes to Cedar Bank.
5. The limit is two hops, so it stops there.
6. The model gets the two notes behind these links, and now it answers: Cedar Bank.

### 8. The search finds the start

**Picture:** A question without a name. The vector search finds one note, and the links lead from this note to the bank.

1. But where does the walk start? Often the question has the name, and code can find it.
2. Daniel can also ask: which bank gets the money for the water company of Lakeview?
3. No entity has this name, so the graph alone finds nothing.
4. Now the search by meaning helps. Its closest note says: Orchard Water is this company.
5. So the search finds the start, and the links find the rest.

### 9. Test three ways

**Picture:** A table with three kinds of questions and three ways. Solid bars show how many questions got all their notes.

1. Is this better? Tom tests the search, the graph, and both together.
2. With one hop, the search finds the note each time. The graph adds nothing.
3. With two hops, the search has both notes for ten of twenty-four questions. The graph gets all.
4. Without a name, each way alone gets zero. Together, they get twenty-two of twenty-four.
5. So a graph does not replace the search. It helps with one kind of question.

### 10. One name with too many links

**Picture:** A small group of people blocks. One shared device comes, and links go to all of them. The number of paths grows from 35 to 14,030.

1. A graph has a trap: one name with very many links. This is called a hub.
2. In a test with two thousand people, each one had three links. Three hops gave thirty-five paths.
3. Then we added one shared computer with a link to each person.
4. The same walk now had fourteen thousand paths, and it reached all the people.
5. An answer with everybody in it says nothing.
6. So limit the hops, and limit the links at each step.

### 11. A fact gets an end date

**Picture:** The link to ClearPath gets an end date, and a new link to TrustWire starts. A payment in October and a payment in December take different links.

1. Facts change. In November, Orchard Water moves to a new network, TrustWire.
2. Now two notes say different things. In our test, the model took the old one.
3. In the graph, Tom does not delete the old link. He gives it an end date.
4. Then he adds the new link, and it starts on the same day.
5. The query checks the day. In December, the walk ends at a new bank, in October at Cedar Bank.

### 12. Who writes the links?

**Picture:** Three sources of links as solid blocks: your tables, a parser, a model with a check.

1. Somebody must write the links. There are three ways, and the first one is the best.
2. Your tables already have links: each foreign key is one. Code copies them, and they are right.
3. For code, a parser writes the links. This is a program that reads code by fixed rules.
4. For notes, a model can write the links, but some names are wrong.
5. It wrote payments to Pioneer Water, and not Pioneer Water. For the graph, these are two companies.
6. So code compares each name with your tables. After this check, all thirty-two links were right.

### 13. Do you need a graph?

**Picture:** Three questions, top to bottom, each with an example and a choice.

1. Do you need a graph at work? Ask three questions.
2. Is the answer in one text? Then keep your search, and make the search better.
3. Does the answer need two facts from two texts? Then count such questions in your log.
4. Are there many? Then build the links for these facts only.
5. Do your walks need many hops over billions of links? Only then look at a graph database.

### 14. Dos and don’ts

**Picture:** Two columns with four rows each.

1. Now some dos and don'ts.
2. Do keep the source of each link.
3. Do give each link a start date and an end date.
4. Do compare each name with your own tables.
5. Do set a limit for the hops.
6. Do not build the graph first and look for questions later.
7. Do not follow all links of a hub.
8. Do not delete an old link. Close it.
9. And do not mix the links of two users.

### 15. The whole picture, and your turn

**Picture:** The way of a question as four solid blocks, and then three tasks.

1. Look at the whole way of a question.
2. The search finds the start, and the query follows the links.
3. The notes behind the links go to the model, and the model answers with a source.
4. Tom closes the issue, and Daniel gets the right bank.
5. Now it is your turn. Take thirty real questions from your log.
6. Count how many need two facts from two texts.
7. With this number, you know if a graph is worth the work.

# Approximate search: storyboard

**Claim:** An index goes from neighbour to neighbour and compares only a few texts, so it is fast, but it can miss the best one.

**The idea:** An online market finds a ladder for Peter in a million offers at once, because it does not compare them all. Peter does the same for the old apple press of his grandfather. He does not phone every workshop in the country. He asks a dealer who knows many people, and each person names somebody who is nearer to his press. After four calls he has a good man. Later he meets a better one at the market: nobody in the chain knew him.

| Real thing | In the story |
|---|---|
| The question | The old apple press |
| A stored text | A person who repairs machines |
| The links of a text to its neighbours | The people whom this person knows |
| The top layer with long links | The dealer who knows people everywhere |
| The bottom layer with short links | The people who repair presses |
| No neighbour is nearer: stop | "I do not know anybody better" |
| The number of candidates (ef_search) | A list with more names |
| Exact search | A call to every workshop |

## Where the comparison stops

1. People choose what they say. An index only compares lists of numbers, and it cannot warn you. Step 9 says that no error comes.
2. The filter and the database have no partner in the story of the press. They are shown flat.
3. The market and its offers are the story. The recall comes from a test of the lesson: 10,000 random lists of 64 numbers, 5 questions, best 10. Real text is usually easier.
4. How the database keeps this index up to date (new rows, deletes, clean copies) is in the video Inside a vector database. This one does not repeat it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A million offers | Software | 26 s |
| 2 | Compare with all | Flat | 34 s |
| 3 | The old press | Farm | 25 s |
| 4 | Who do you know? | Farm | 32 s |
| 5 | Why four calls are enough | Farm | 26 s |
| 6 | The same in an index | Both | 31 s |
| 7 | Large steps first | Both | 28 s |
| 8 | The name | Flat | 25 s |
| 9 | The man nobody knew | Both | 28 s |
| 10 | Keep more names | Both | 28 s |
| 11 | Count what you miss | Flat | 30 s |
| 12 | The filter that eats results | Software | 32 s |
| 13 | Do you need an index? | Flat | 29 s |
| 14 | Try it | Both | 26 s |

Total: about 6:41.

### 1. A million offers

**Picture:** Peter with his laptop. The page of an online market, and his words in the search line. A counter: 1,000,000 offers. The list of results is there at once.

1. Peter has a small apple farm, and he needs a used ladder.
2. He types into an online market: light wooden ladder for old apple trees.
3. The market has a million offers, but the list is there at once.
4. How can a program compare his words with a million offers so fast?
5. It does not do that.
6. It looks at a small part of the offers, and it skips all the others.

### 2. Compare with all

**Picture:** The question as a row of numbers. It meets each offer, one after the other, and each one gets points. Then the work for one million offers, and many people with a question at the same moment.

1. Before the search, a model turns each offer into a list of numbers.
2. If two lists have a small distance, the two texts have a similar meaning.
3. The simple way is to compare the question with each offer, and to keep the best ten.
4. This is called exact search, and it never misses.
5. With thirty-two thousand lists, one test needed about a millisecond on a laptop.
6. With a million, one question needs more than seven hundred million multiplications.
7. And many people search at the same moment, so all this work comes again for each one.

### 3. The old press

**Picture:** The yard of the farm with apple trees. In the barn an old apple press, and its wheel does not turn. Beside it a thick phone book with workshops. A long row of small telephones.

1. Peter has a search of his own.
2. In his barn stands the old apple press of his grandfather, and it does not turn any more.
3. Somewhere, a person knows exactly this kind of press.
4. He can phone every workshop in the country, one after the other.
5. Then he is sure to find the best person, but it takes months.
6. This is exact search, and nobody does it.

### 4. Who do you know?

**Picture:** A chain from left to right: the yard of a dealer with old farm machines, a woman with tractors, a man with wine presses, a man with apple presses. Each call draws one line. The press is at the right.

1. Peter does what most people do: he asks somebody who knows many people.
2. He phones a dealer who buys old farm machines in the whole country.
3. The dealer does not repair anything, but he knows a woman who repairs old tractors.
4. She does not repair presses, but she knows a man who repairs presses for wine.
5. He names another man, who repairs apple presses of exactly this maker.
6. And this man says: I do not know anybody who is better for it.
7. After four calls, Peter has his man.

### 5. Why four calls are enough

**Picture:** The same chain, now with the small address book of each person: three or four names. At each call the nearest name gets the highlight. The steps get shorter.

1. Nobody in this chain has a full list.
2. Each one knows only a few other people, and most of them do similar work.
3. But at each call, Peter asks the same question.
4. Do you know anybody who is nearer to my press?
5. The first calls make large steps, from all machines to old ones that somebody repairs.
6. The later calls make small steps, from presses to this one maker.

### 6. The same in an index

**Picture:** At the left the chain of people. At the right dots on a field, each joined to a few near dots. The question is a mark. The walk goes from dot to dot, and each step is nearer.

1. A search can do the same, but it needs an index: extra data that shows it the way.
2. Each offer in the market is like a person, and the question is the press.
3. In the index, each offer has links to a few offers that are similar to it.
4. The search starts at one offer, and it compares only the neighbours with the question.
5. Then it goes to the nearest one, and it looks at the neighbours of that one.
6. When no neighbour is nearer, it stops.

### 7. Large steps first

**Picture:** Three layers over each other. At the top few dots with long links, at the bottom all dots. The walk makes two long steps, goes down, and ends with short ones. The dealer stands beside the top layer.

1. Peter did not know anybody who repairs a press, so he started with the dealer.
2. The dealer knows people in many kinds of work, so from him you can go anywhere.
3. The index has layers for this.
4. The top layer has only a few offers, and their links are long.
5. The bottom layer has all the offers, and their links are short.
6. The search starts at the top, and when no step helps, it goes down one layer.

### 8. The name

**Picture:** The four letters come in one at a time. Each one gets its word and a small picture: layers, a path, two people with a friend between them.

1. HNSW is the name of this index, and it has three parts.
2. Hierarchical means that it has layers.
3. Navigable means that you can find your way in it.
4. In a small world, a few friends of friends connect almost everybody, like the four calls of Peter.
5. This kind of search is approximate: it comes near the exact answer.
6. But why is it not always equal to it?

### 9. The man nobody knew

**Picture:** The market stall of Peter with the press beside it. An old man looks at the press and smiles. The chain from before is pale, and no line goes to him. At the right a dot near the question with no path to it.

1. In autumn, the press turns again, and Peter shows it at the market.
2. An old man stops, and he says: I built these for thirty years.
3. He lives in the next village, but nobody in the chain knew him.
4. The same thing happens in an index.
5. The search stops, because no neighbour is nearer, but a better offer is somewhere else.
6. And no error comes. The list looks good, but the best offer is not in it.

### 10. Keep more names

**Picture:** The notepad of Peter: first one name, then five. He follows each one. At the right the real setting: hnsw.ef_search = 40. The walk gets wider.

1. What can Peter do better next time?
2. He can write down more than one name, and ask all of them.
3. This means more calls, but a smaller risk that he misses the best person.
4. The index has one number for this: how many candidates the search keeps on its way.
5. In the search add-on for the database Postgres, it is forty if you do not change it.
6. A larger number finds more, and it takes more time.

### 11. Count what you miss

**Picture:** The true ten from the exact search, beside the ten of the index. The same ones get a line. Then three bars with a range: 24 to 58, 64 to 88, 98 to 100 percent.

1. How do you know what the index misses? You ask the exact search.
2. It is slow, but it gives you the true best ten.
3. Then count how many of these ten the index also found. This share is called recall.
4. We tried it with ten thousand random lists of numbers.
5. With forty candidates, the index found between sixty-four and eighty-eight percent.
6. With two hundred, it found almost all of them.
7. Random lists are harder than real text, so real numbers are usually better.

### 12. The filter that eats results

**Picture:** Forty small offers come out of the index. A filter keeps every tenth one. Four are left, and six places of the list stay empty. Then the setting that goes on until ten are there.

1. One more thing can go wrong: a filter.
2. Say that Peter wants to see only offers from his region, and that is one offer in ten.
3. In an older version of the Postgres add-on, the index first brings its forty candidates.
4. Only then the filter removes the offers from other regions, and about four are left.
5. Peter asked for ten, and again no error comes.
6. In our test, between two and eight came back.
7. The new version continues until it has ten, so check your version, and count the rows.

### 13. Do you need an index?

**Picture:** A table with two columns, exact and index. It fills row by row: finds all, speed with thousands, speed with millions, what to check.

1. So do you need an index at all?
2. If Peter has the numbers of only three workshops, he just calls all three.
3. With some thousand texts, exact search is fast, and it misses nothing.
4. With millions of texts, you need an index.
5. Then ask your database if it really uses it.
6. If you measure the distance in another way than the index, the database reads every row.
7. Then the search gets slow, and nobody tells you.

### 14. Try it

**Picture:** Two lists of ten side by side, and a counter for the same ones. Below them the dial with 40. At the left Peter with the press, and juice runs into a jug.

1. Take twenty real questions of your users.
2. Run the exact search, and keep the best ten texts for each one.
3. Then run the index, and count how many of the ten are there.
4. If too many are not there, raise the number of candidates, and measure the time.
5. Stop when both numbers are good enough for your users.
6. A fast answer is only useful if you know what it can miss.

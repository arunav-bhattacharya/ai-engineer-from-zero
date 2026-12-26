# Similarity search: storyboard

**Claim:** Know if your number is a distance or a similarity before you sort, keep the best few, and stop the weak ones with your own limit.

**The idea:** The help bot of a bill company puts the lunch page first and the right page last, because the query sorts a distance as if it were a similarity. A swimming competition has both kinds of numbers: a low time wins the race, and high points win in diving. It also gives three medals on a slow day, so the national final has a limit.

| Real thing | In the story |
|---|---|
| A distance | The time in the race |
| A similarity | The points in diving |
| Top k | The three medals |
| The threshold | The limit of the national final |

## Where the comparison stops

1. The direction of a vector has no partner in the swim hall. It is shown with small numbers.
2. The index and its recall have no partner either.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The right page came last |  | 42 s |
| 2 | The lunch page is first |  | 30 s |
| 3 | Low times win, high points win |  | 23 s |
| 4 | Three medals, and a limit |  | 20 s |
| 5 | Each part has its place |  | 30 s |
| 6 | Where the number comes from |  | 37 s |
| 7 | A long vector can win |  | 35 s |
| 8 | Similarity or distance |  | 31 s |
| 9 | The full job: one wrong word |  | 33 s |
| 10 | The full job: a test that stays |  | 25 s |
| 11 | One page, or twenty |  | 31 s |
| 12 | A question that no page answers |  | 29 s |
| 13 | Find your own limit |  | 37 s |
| 14 | An index can miss some |  | 31 s |
| 15 | When to use it |  | 27 s |
| 16 | Dos and don'ts |  | 28 s |
| 17 | The whole picture, and your turn |  | 32 s |

Total: about 8:40.

### 1. The right page came last

**Picture:** A customer on the street asks when automatic payment happens. Six help pages stand on a staircase. They get numbers and jump into a line: the page AutoPay goes from the first step down to the last one, and the lunch page goes up to the first. The bot reads only the first three. AutoPay turns to clay, and the bot says: I do not know. Then the name of the topic.

1. A customer asks your help bot: when does automatic payment happen?
2. The bot searches six help pages, and one of them has the answer.
3. It gives each page a number, puts the pages in a line, and keeps the first three.
4. But the lunch page of the office comes first, and the right page comes last.
5. So the right page never reaches the AI model, and the bot says: I do not know. No error comes.
6. This is similarity search: it sorts texts by how close their meaning is to the question.
7. In this video, you see how to read the numbers, how many pages to keep, and which are too weak.

### 2. The lunch page is first

**Picture:** Daniel, the issue of the support team, and the log of the search with three pages and their numbers.

1. Daniel is a developer, and he builds such a bot for a bill company.
2. Support opens an issue: the bot does not know when automatic payment happens.
3. Daniel knows that the answer is there, on the page with the name autopay.
4. He opens the log of the search, and the lunch page of the cafeteria stands on top.
5. It also has the highest number of all pages.
6. So he must find out what this number means.

### 3. Low times win, high points win

**Picture:** The swim hall with two lists: times of a race and points in diving. The wrong sort gives gold to the slowest.

1. Think of a swimming competition, because it has two kinds of numbers.
2. In the race, you write down a time, and the lowest number wins.
3. In diving, you write down points, and the highest number wins.
4. Now somebody sorts the times of the race from high to low.
5. So the slowest swimmer gets the gold medal.

### 4. Three medals, and a limit

**Picture:** The podium with three medals on a slow day, and the limit of the national final.

1. The competition gives three medals for each race.
2. The three best swimmers get them, also on a day when all of them are slow.
3. But the national final has a limit: a swimmer must be faster than one minute.
4. On a slow day, nobody goes to the final.

### 5. Each part has its place

**Picture:** Two columns: the competition and the search. Five rows come in one after the other.

1. Each question is a new race, and the help pages are the swimmers.
2. A time is a distance: how far the page is from the question. A low number is good.
3. Points are a similarity: how close the page is to the question. A high number is good.
4. The three medals are called top k: the number of pages that you keep.
5. And the limit of the final is a threshold: a page must be at least so good.

### 6. Where the number comes from

**Picture:** The question and three pages as lists of three numbers. The numbers at the same place are multiplied, and the sum is the score.

1. Where does the number of a page come from?
2. An embedding model turns each text into a vector: a list of numbers that holds its meaning.
3. A real list has hundreds of numbers. Take only three, so that you can check the result.
4. Multiply the numbers at the same place, and add the results.
5. For the question and page A, you get zero point nine six.
6. Page B gives zero point eight, and page C gives only zero point three six.
7. So page A is the closest one, and this sum is called the dot product.

### 7. A long vector can win

**Picture:** Three solid arrows from one point. Page B gets twice as long and wins, then all get the length one.

1. Now change one thing: make the vector of page B two times as long.
2. It still points in the same direction, so nothing in its meaning changes.
3. But its score goes from zero point eight to one point six.
4. Page B wins now, only because its vector is long.
5. So give each vector the length one. This is called normalizing.
6. After that, only the direction counts, and the score is called cosine similarity.
7. One means the same direction. A lower number means that the two meanings are further apart.

### 8. Similarity or distance

**Picture:** One solid scale from zero to one, the same page on it two times: as a similarity and as a distance.

1. The number that you just saw is a similarity, and a high number is good.
2. But a database often gives you a distance, and a low number is good.
3. The cosine distance is one minus the similarity.
4. For the question of the customer, the autopay page has a similarity of zero point seven four.
5. Its distance is zero point two six.
6. So the same page has the highest number in one list, and the lowest number in the other.

### 9. The full job: one wrong word

**Picture:** The query of the bot in the editor, the result in the terminal, and the diff with one changed line.

1. Back to the issue: Daniel opens the query that finds the pages.
2. The database, Postgres, returns the cosine distance, but the query calls it only score.
3. And the query sorts from high to low, as if a high number were good.
4. So the page with the largest distance comes first, and this is the lunch page.
5. Daniel takes out the word for high to low, and he gives the column its real name: distance.
6. Now the autopay page comes first, with the lowest number.

### 10. The full job: a test that stays

**Picture:** The test file, its failure, its pass, and the pull request with the review.

1. The next developer can make the same mistake, so Daniel adds a test.
2. It asks one question, and it checks that the autopay page comes first.
3. With the old query, the test fails, and it names the lunch page.
4. With the new query, it passes.
5. He opens a pull request with both files, and a teammate can see the reason in the test.

### 11. One page, or twenty

**Picture:** The line of blocks before the gate: the gate opens for one, for all, and then for three to five.

1. The order is right now. How many pages go to the model?
2. If you keep only one, one mistake of the search loses the answer.
3. If you keep twenty, each answer costs more, and a wrong page can confuse the model.
4. And some questions need two pages, for example one for a fee and one for a time limit.
5. Three common frameworks keep three, four and five pages by default.
6. Start there, and measure with your own questions.

### 12. A question that no page answers

**Picture:** The weather question, three weak pages go through the gate, then a bar in the gate stops them.

1. Now a customer asks the bot about the weather in Paris.
2. No help page has the answer.
3. Pause, and make a guess: how many pages does the search return?
4. It returns three pages, as before, because top k does not ask how good they are.
5. The best one has a similarity of only zero point four nine.
6. A threshold stops such weak pages, and then the bot can say: I do not know.

### 13. Find your own limit

**Picture:** Five good questions and three others on one scale, and the limit in the gap between them.

1. Which number is the right threshold?
2. Do not copy it from a blog, because each model has its own range of scores.
3. Daniel asks five questions that his pages answer, and he writes down the best score of each one.
4. The lowest of them is zero point seven four.
5. Then he asks three questions that no page answers. The highest score is zero point five one.
6. So he sets the limit between the two groups, at zero point six three.
7. More questions make this limit better, and with another model, he must do it all again.

### 14. An index can miss some

**Picture:** Exact search checks all pages. The index checks some of them and finds four of the true best five.

1. Daniel has six pages, so his search can compare the question with all of them.
2. This is called exact search, and it misses nothing.
3. With a million pages, a database uses an index, which skips most of them.
4. It is fast, but it can miss some of the best pages.
5. So take some test questions, and compare the index with exact search.
6. If it finds four of the true best five on average, its recall is eighty percent.

### 15. When to use it

**Picture:** A table with four cases and what fits.

1. When is similarity search the right tool?
2. The customer uses other words than the page: this is its strong side.
3. The question has an exact code, such as an error number: use a normal text search.
4. The answer is a value in a table, such as a balance: ask the database directly.
5. You have only a few hundred pages: a sort in your own code is enough, with no index.

### 16. Dos and don'ts

**Picture:** Two columns with three rules each, each with its reason.

1. Write distance or similarity into the name of the column, so nobody must guess.
2. Keep a test with a real question and its right page.
3. Measure the threshold again when you change the model.
4. Do not sort before you know which end is good.
5. Do not take a threshold from another model.
6. And do not trust a log with no errors, because a wrong order is not an error.

### 17. The whole picture, and your turn

**Picture:** The way from the question over the line of blocks and the gate to the model. Below it the task.

1. This is the whole search one more time.
2. The question becomes a vector, and each page gets a number.
3. The pages stand in a line with the best one first, and only the first few go on.
4. The threshold stops the weak ones, and the model answers from the rest.
5. Now it is your turn: open a project with a search, and find the line that sorts.
6. Is the number a distance or a similarity? Write this word into the name.

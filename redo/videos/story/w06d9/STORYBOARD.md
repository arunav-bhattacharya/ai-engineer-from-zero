# RAG beyond text: tables, SQL and images: storyboard

**Claim:** A total needs a query on all rows, and code limits that query.

**The idea:** Daniel asks the help bot of his bill app how much he paid for water. The search brings four payments, so the bot adds only four. He knows this problem from his family book: four old letters name four houses, but the street book in the city archive lists all fourteen. In the archive he looks into the catalogue, writes a slip, and the archivist reads the slip first and brings copies. In the same way, a model writes a query for the database, and code reads the query before it runs.

| Real thing | In the story |
|---|---|
| The rows in the database | The books on the shelves of the archive |
| The four texts that a search brings | The four letters at home |
| The schema | The catalogue |
| The query | The request slip |
| The check of the query in code | The archivist, who reads the slip first |
| Read-only access | Copies, never the originals |
| An error that goes back | The slip that comes back: no such number |

## Where the comparison stops

1. The database adds the rows by itself, but Daniel counts the houses. Step 7 says it.
2. The time limit has no partner in the archive. It stays flat.
3. The payments, the prices and the chart are invented. The search, the queries, the errors, the sums, the score and the description of the chart are real runs with qwen3.5:4b and nomic-embed-text on our computer.
4. The first wall (the check with sqlglot) comes from the lab of the lesson. The other three walls ran for this video. For the delete query, walls 1 and 3 were off; for the other two queries, only wall 1 was off.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Four payments are not a year | Software | 24 s |
| 2 | The search brings a sample | Software | 28 s |
| 3 | Four letters from grandfather | Archive | 29 s |
| 4 | One slip, one book | Archive | 23 s |
| 5 | Each part has its place | Both | 27 s |
| 6 | What the model sees | Software | 29 s |
| 7 | The model writes the query | Software | 30 s |
| 8 | The archivist reads first | Archive | 27 s |
| 9 | Four walls around a query | Software | 29 s |
| 10 | Three bad queries | Software | 29 s |
| 11 | The slip comes back | Archive | 23 s |
| 12 | The error goes back | Software | 28 s |
| 13 | No error, and still wrong | Software | 28 s |
| 14 | Questions with known answers | Software | 28 s |
| 15 | A table in a document | Software | 31 s |
| 16 | A picture has no text | Software | 26 s |
| 17 | Try it | Software | 22 s |

Total: about 7:39.

### 1. Four payments are not a year

**Picture:** Daniel and the chat window of his bill app. His question and the wrong answer. At the right the real list of eleven water payments with the true sum.

1. Daniel pays his bills in an app, and a help bot answers his questions.
2. He asks: how much did I pay for water this year?
3. The bot says: one hundred and seventy-one dollars.
4. Daniel looks at the list of his payments, and he finds eleven payments for water.
5. Together, they are four hundred and sixty-six dollars.
6. Why does the bot miss so much money?

### 2. The search brings a sample

**Picture:** The payments as small cards. The search takes the best four, and the model adds them. One of the four is from the year before.

1. The bot keeps each payment as a short text.
2. A search compares these texts with the question, and it takes the four closest ones.
3. All four are payments for water, but one of them is from last year.
4. The model gets only these four texts, so it adds four amounts.
5. A search finds similar texts, and it does not check that each one fits.
6. But a total needs each payment that fits, and no other payment.

### 3. Four letters from grandfather

**Picture:** Daniel at home with four letters. Each letter names one house of the old street. Then the shelves of the city archive with the street books.

1. Daniel meets the same problem when he writes a book about his family.
2. He wants to know how many houses stood in the street of his grandfather.
3. At home he has four letters, and each letter names one house.
4. But his grandfather wrote only about the houses of his friends.
5. The full list is in the city archive, in an old street book with each house.
6. Visitors do not walk to these shelves, so Daniel must ask for the book.

### 4. One slip, one book

**Picture:** The catalogue on a computer, the request slip, the counter with the archivist, and then the reading table with the copies. Daniel counts fourteen houses.

1. First, Daniel looks into the catalogue of the archive.
2. It tells him which books exist and what each book holds.
3. He writes the number of the right book on a request slip.
4. The archivist reads the slip and brings copies of the pages.
5. Daniel counts each house in his street, and he finds fourteen.
6. The letters gave him four of them.

### 5. Each part has its place

**Picture:** Rows: at the left the thing from the archive, at the right the part of the software.

1. The payments of Daniel also have a place with a full list: a database.
2. A database holds tables, as the archive holds its books.
3. The model writes a request for the database, and this slip is called a query.
4. The language of the query is SQL.
5. The catalogue is the schema: a description of the tables and their columns.
6. And the archivist is a piece of code that reads each query first.

### 6. What the model sees

**Picture:** The description that the model gets: the name of the view, the columns, real values, and one sentence about a row. At the right the original tables, which the model does not see.

1. The model does not know this database, so the code gives it a description.
2. It describes a view: a table with clear names that shows only the payments of Daniel.
3. The six columns have names that explain themselves, such as payee and amount.
4. Real values help too, because the water company is called City Water.
5. One sentence says what a row means: only posted payments moved money.
6. With hundreds of tables, a search first picks the few that fit the question.

### 7. The model writes the query

**Picture:** The real query, line by line. At the right the rows go through three conditions, and eleven stay. The result: 466.

1. Now the model reads the question and the description, and it writes this query.
2. It asks for the sum of the amounts.
3. Three conditions choose the rows: a water company, a date in this year, and the status posted.
4. The database looks at each row, and eleven rows fit.
5. Daniel counted the houses himself, but the database also adds the eleven amounts.
6. It sends back one number: four hundred and sixty-six.
7. With this number, the model writes the answer for Daniel.

### 8. The archivist reads first

**Picture:** The counter with the archivist and the slip. Four rules appear at the right, one after the other.

1. In the archive, a slip does not open each door.
2. The archivist reads it first and looks for a clear request for one book.
3. Some files stay closed, for example the papers of people who are still alive.
4. Daniel gets copies, and the original book stays on its shelf.
5. He can also take only a few books at one time.
6. These rules protect the archive, also from a visitor who makes a mistake.

### 9. Four walls around a query

**Picture:** The query at the left, the database at the right. Four walls come between them, each one at its sentence.

1. A model also makes mistakes, and a bad text can push it to a bad query.
2. So four walls stand between the query and the database.
3. At the first wall, code reads the query and accepts only one request that reads data.
4. At the second wall, the connection is read-only, so nobody can change a payment.
5. The third wall is a list of the views that a query can open.
6. The fourth wall is a limit: two seconds and fifty rows.

### 10. Three bad queries

**Picture:** Three real bad queries, the walls that were switched off, and the real message of the database for each one.

1. Do these walls hold when another wall fails?
2. We switched some walls off and sent three bad queries to the database.
3. The first query tried to delete payments, and the read-only connection stopped it.
4. The second query asked for card numbers, and this table is not on the list.
5. The third query was so large that the limit stopped it after two seconds.
6. A rule in the prompt is only a request, but the model cannot change these walls.

### 11. The slip comes back

**Picture:** Daniel at the counter. The slip with an old number comes back with a note. He looks into the catalogue and writes the new number.

1. On another day, Daniel copies a book number from an old list.
2. The archivist gives the slip back, because no book has this number.
3. Now Daniel knows what is wrong.
4. He looks into the catalogue again and writes the right number.
5. But what happens with a wrong number that exists?
6. Then the archivist brings the wrong book, and nobody warns him.

### 12. The error goes back

**Picture:** The loop: the model, the first query, the error of the database, the second query, the result. A counter of tries at the right.

1. A query can also come back with an error.
2. For a test, we gave the model an old name for one column.
3. Its query asked for the amount, and the database said: no such column.
4. The code sent this error to the model, together with the real column names.
5. The second query used the right name, and the database sent the right sum.
6. Each try costs a model call, so the code stops after three tries.

### 13. No error, and still wrong

**Picture:** The short description of a row. The query runs, the result is 518. The two July payments: one failed, one posted.

1. The worst query is the one that runs and gives a wrong number.
2. For a test, the description said only this about a row: one payment.
3. The new query did not look at the status, and its sum was five hundred and eighteen dollars.
4. In July, one payment failed, and Daniel paid two days later.
5. The query added both payments, but only one of them moved money.
6. No wall stopped it, and no error came back.

### 14. Questions with known answers

**Picture:** A test set: twelve questions with a correct query each. The two results are compared. The score without and with the sentence about posted payments.

1. To find such faults, write a small test.
2. Collect some questions, and write a correct query for each one.
3. Then run both queries and compare the rows that come back.
4. Do not compare the queries, because two different queries can both be right.
5. Our test has twelve questions, and with the short description, five results matched.
6. With the sentence about posted payments, seven results matched.
7. The name of this score is execution accuracy.

### 15. A table in a document

**Picture:** The price page of the water company with its table. The text of the PDF: the row without lines, and ten answers. Then the row with its header, and ten answers.

1. Some answers do not stand in a database.
2. The price of water stands in a table on a page, so the search must find this page.
3. A program takes the text out of the page, and the lines of the table are gone.
4. We gave the model only one row and asked for a price, and two of ten answers were right.
5. With the header above this row, all ten were right.
6. So keep a table in one piece, or repeat its header in each piece.

### 16. A picture has no text

**Picture:** The chart from the water bill. The text of this page: zero characters. Then the real description of the chart by the local model, and the question that finds it.

1. The bill of Daniel also has a chart of the water that he used in each month.
2. We took the text out of this page, and we got zero characters.
3. So the search cannot find the chart.
4. But a model that reads images can describe it in words.
5. Our model wrote that July has the highest use, with twenty cubic metres.
6. Now a question about the month finds this description.

### 17. Try it

**Picture:** Three sources with their ways: rows, a table on a page, a picture. Then the claim and three things to do.

1. A total needs a query on all rows, and code limits that query.
2. A table on a page stays in one piece, and a picture gets a description.
3. Now look at an assistant that you know.
4. Ask it for a total that you can check yourself.
5. If the number is wrong, count how many rows the model got.

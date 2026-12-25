# RAG beyond text: tables, SQL and images: storyboard

**Claim:** A search brings a sample, so a total needs a query. Let the model write it, let your code and your database limit it, and test the rows.

**The idea:** A customer gets a wrong total, because the bot adds four of eleven payments. Daniel, the developer, builds a small tool for the support team: a model writes the query, code checks it, a database user that can only read runs it, and twelve known questions test it. The archive with its street book and the request slip comes one time, in steps 3 and 4. At the end, the same thought for a table on a page and for a picture.

| Real thing | In the story |
|---|---|
| Four letters | The texts that a search brings |
| The street book | The database |
| The request slip | The query |
| The archivist who reads it first | The check in the code |

## Where the comparison stops

1. Daniel counts the houses himself, but a database adds the rows. Step 4 says it.
2. The numbers come from runs with qwen3.5:4b on invented payments: 171, 466 and 518 dollars, three tries, five and seven of twelve, two and ten of ten.
3. Step 9 is a real run on Postgres 18. The fake lab uses SQLite, with a read-only file and a list in place of the user.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Four of eleven payments |  | 34 s |
| 2 | The same question each week |  | 27 s |
| 3 | Four letters, or the street book |  | 27 s |
| 4 | The slip is the query |  | 21 s |
| 5 | The model writes, your code runs |  | 25 s |
| 6 | What the model must see |  | 34 s |
| 7 | The query, line by line |  | 25 s |
| 8 | Four walls around a query |  | 33 s |
| 9 | A user that can only read |  | 27 s |
| 10 | The error goes back |  | 28 s |
| 11 | No error, and still wrong |  | 24 s |
| 12 | Twelve questions with known answers |  | 34 s |
| 13 | A table on a page |  | 28 s |
| 14 | A picture has no text |  | 26 s |
| 15 | Search, query, or picture? |  | 27 s |
| 16 | Dos and don’ts |  | 45 s |
| 17 | The whole picture, and your turn |  | 26 s |

Total: about 8:12.

### 1. Four of eleven payments

**Picture:** A tall glass box with eleven payments as blue blocks. The bot takes only four of them out, and one of the four is from last year and turns to clay. The reply says 171 dollars, the right sum is 466.

1. A customer asks your bill app: how much did I pay for water this year?
2. This year has eleven water payments. The help bot finds only the four closest texts.
3. It adds the four amounts, and it says: one hundred and seventy-one dollars.
4. The right sum is four hundred and sixty-six. The bot sounds sure, and no error comes.
5. A search finds similar texts. A total needs each row: that is a query, a request to the database.
6. In this video, you let a model write the query, stop a bad one, and find a wrong one.

### 2. The same question each week

**Picture:** Daniel, a message of the support team, and a query that he writes by hand each week.

1. Daniel is the developer of this app. Each week, the support team writes to him.
2. How much did this customer pay for water? How many payments failed in July?
3. Each time, he writes a small query by hand, and he sends the number back.
4. The help bot cannot do it. It searches texts, and it always takes the four closest ones.
5. So Daniel wants a small tool: support asks in normal words, and the tool reads the database.

### 3. Four letters, or the street book

**Picture:** A desk with four old letters, then the archive with its street book and the archivist.

1. Daniel knows this problem from a family book. How many houses stood in the old street?
2. At home he has four letters, and each one names one house. So he counts four.
3. But the city archive has a street book with every house. Visitors cannot go to the shelves.
4. So Daniel writes a request slip. The archivist reads it first, and then she brings a copy.
5. He counts again, and now he finds fourteen houses.

### 4. The slip is the query

**Picture:** Four rows: letters and search, street book and database, slip and query, archivist and the check in the code.

1. The letters are the texts that a search brings. The street book is the database.
2. The slip is the query, and the archivist is the code that reads it first.
3. The archive differs in one thing: Daniel counted the houses himself.
4. A database counts and adds for you. So the model never has to do the sum.

### 5. The model writes, your code runs

**Picture:** Three parts in a row: write, check and run, answer. Between them the question, the query, the number.

1. The tool has three parts. First, the model gets the question, and it writes a query.
2. This is called text to SQL. SQL is the language of the database.
3. Then normal code takes the query, checks it, and runs it.
4. The database sends a number back, and the model writes one sentence with it.
5. The model never touches the database. It only writes a text, and your code decides.

### 6. What the model must see

**Picture:** A card with the description of a view: columns, two real values, and one sentence about a row.

1. The model does not know your tables. So the tool sends a description with each question.
2. Daniel does not show the real tables. He makes a view: a saved query that looks like a table.
3. The view has only the payments of one customer. The code picks this customer, never the model.
4. Its names explain themselves: payee, amount in dollars, paid on, status.
5. He adds real values, so the model writes City Water, and not a name that it made up.
6. And one sentence says what a row means: only posted payments, the finished ones, moved money.

### 7. The query, line by line

**Picture:** The editor with the query. Each line lights up at its words, and the rows in the glass box answer.

1. Now the model writes this query. Read it with me, line by line.
2. Take the sum of the amounts, from the view with the payments.
3. Keep a row only if it is for water, from this year, and posted.
4. Eleven rows fit. Three water payments of last year stay out, and one that failed.
5. The sum is four hundred and sixty-six dollars. That is the right answer for support.

### 8. Four walls around a query

**Picture:** A query as a block goes through four gates of glass. Three bad queries fall at different gates.

1. But a model can also write a bad query, by mistake or because a text told it to.
2. So four walls stand in front of the data. Wall one: code reads the query.
3. It lets one read request through, and nothing that changes data.
4. Wall two: the connection can only read. Wall three: a list of the views that it can open.
5. Wall four: a limit. The query stops after two seconds, and it brings at most fifty rows.
6. For a test, Daniel sends bad queries past wall one. The other three walls stop them.

### 9. A user that can only read

**Picture:** The psql terminal: four lines that make the user, then two requests that Postgres refuses.

1. The strongest place for a wall is the database itself.
2. Daniel makes a database user for the tool, and he gives it one right: read this view.
3. Then he tries it as this user. The view works.
4. He asks for the card numbers, and Postgres says: permission denied.
5. He tries to delete a payment, and he gets the same words.
6. A rule in the prompt is only a request. The model cannot change this one.

### 10. The error goes back

**Picture:** The terminal with the first query, the error, the real names of the columns, and the second query.

1. Some queries fail, and that is the easy case. The database says what is wrong.
2. Here the model used an old name for a column. The error says: no such column.
3. The tool sends this error back to the model. Alone, it did not help: three tries failed.
4. Then Daniel also sent the real names of the columns, and the second try worked.
5. Each try costs a call and some seconds. So the tool stops after three, and it says so.

### 11. No error, and still wrong

**Picture:** Two queries side by side. One forgets the status, and its sum is 518, because one failed payment counts.

1. The worst query runs well and gives a wrong number.
2. Daniel takes one sentence out of the description: only posted payments moved money.
3. Now the sum is five hundred and eighteen dollars. No wall stops it, and no error comes.
4. In July, one payment failed, and the customer paid again two days later.
5. The query added both. For the model, a failed payment looked like a payment.

### 12. Twelve questions with known answers

**Picture:** A table of tests: the rows of the model next to the right rows, five and then seven that match.

1. How do you find such a fault? With a small test.
2. Daniel writes twelve questions, and for each one a query that he checked himself.
3. The test runs both queries, and it compares the rows. It does not compare the text.
4. Two different queries can both be right. Only the rows must be the same.
5. Without the sentence, five of twelve match. With the sentence, seven match.
6. This score is called execution accuracy. Seven of twelve is too low for customers.
7. So support sees the query next to each number, and Daniel repairs the description.

### 13. A table on a page

**Picture:** One row of a price table alone, then the same row with its header. 2 of 10 and 10 of 10.

1. Some numbers are not in a database. The prices stand in a table on a help page.
2. A program cuts the page into pieces, and one piece is only this row: three numbers with no names.
3. The model got this row and a question about a price. Two of ten answers were right.
4. Then it got the row with the header above it. All ten were right.
5. So keep a table in one piece, or repeat its header in each piece.

### 14. A picture has no text

**Picture:** A water bill with a chart. The text of the page is empty. A model describes the chart, and the search finds it.

1. And a picture? The water bill has a chart of the use in each month.
2. Daniel takes the text out of this page, and he gets zero characters.
3. So the search cannot find the chart. A model that reads images can describe it.
4. It writes: July has the highest use. Daniel saves this sentence next to the picture.
5. Now a question about the month finds the sentence, and with it the chart.

### 15. Search, query, or picture?

**Picture:** Three questions, each with its way.

1. Which way do you take? Look at the question.
2. Is the answer a sentence on a page, such as a rule? Then search the texts.
3. Is it a total, a count or a status? Then let the model write a query.
4. Is it in a chart or a scan? Then describe the picture first, and search the description.
5. And if one report comes back each week, write the query yourself and save it. You need no model.

### 16. Dos and don’ts

**Picture:** Two columns: four rules to follow, four things to leave out, each with its reason.

1. Four things to do, and four things to leave out.
2. Do show the model a view, and not your real tables. A view hides what is private.
3. Do give the tool a user of its own that can only read.
4. Do send the real column names with an error. Then the model can repair its query.
5. Do show the query next to the answer. A person can check it.
6. Do not let the model add numbers. The database adds the rows that you ask for.
7. Do not trust a query because it runs. A wrong sum gives no error.
8. Do not put your safety into the prompt. Put it into code and into the database.
9. Do not cut a table row from its header. Numbers with no names say nothing.

### 17. The whole picture, and your turn

**Picture:** The question, the model, the four walls and the glass box with the payments. Then two things to do.

1. Now the whole picture. The model gets the question and a description, and it writes a query.
2. Four walls check it, and the database finds each row that fits.
3. The right sum comes back, and a small test tells you how often this works.
4. Now it is your turn. Ask an assistant for a total that you can check yourself.
5. If the number is wrong, count the rows that it got. Were they all?

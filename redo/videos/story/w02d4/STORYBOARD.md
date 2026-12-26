# Embeddings: storyboard

**Claim:** An embedding gives each text a place, and texts that people use in similar ways stand near each other. So a search can find a page that uses other words. Near does not always mean the same.

**The idea:** Emma is a developer of a card app. Her help search finds nothing, because the customer uses other words than the page. The supermarket comes one time, near the start: a clerk finds a product from its use. After that, the story is only the work of Emma: numbers for each page, a new query, a test, then when to use embeddings, and the dos and don’ts.

| Real thing | In the story |
|---|---|
| A text, such as a help page | A product |
| The embedding, a list of numbers | The place: aisle, shelf, meter |
| The embedding model | The clerk, who knows where each thing belongs |

## Where the comparison stops

1. The supermarket is in steps 3 and 4, and step 5 looks back at it in one sentence. All other steps show software.
2. The card app, the issue and the six help pages are examples. All scores, the query, the script and the test are a real run with nomic-embed-text in Ollama and Postgres 18 with pgvector on a laptop. The flat map holds about half of the difference between the texts.
3. The text pairs in step 9 are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The page that nobody found |  | 42 s |
| 2 | The issue on GitHub |  | 25 s |
| 3 | The search compares words |  | 30 s |
| 4 | Emma asks a clerk |  | 33 s |
| 5 | Each product has a place | Supermarket | 29 s |
| 6 | A place for a text |  | 36 s |
| 7 | The pages get their places |  | 29 s |
| 8 | The question gets a place |  | 39 s |
| 9 | How near is near? |  | 39 s |
| 10 | Who decides the places? |  | 31 s |
| 11 | The whole sentence counts |  | 33 s |
| 12 | The full job: save the numbers |  | 37 s |
| 13 | The full job: search and test |  | 38 s |
| 14 | Near is only a hint |  | 36 s |
| 15 | When to use embeddings |  | 30 s |
| 16 | Dos and don’ts |  | 49 s |
| 17 | The whole picture, and your turn |  | 35 s |

Total: about 9:48.

### 1. The page that nobody found

**Picture:** A customer on the street, and the card app on the phone: her card changes from ready to refused. She opens the help page and types into the search field: my card got rejected. The line says 0 results, and the list stays empty. Behind the scene, the word rejected goes from help page to help page, and it also goes past the right one, Payment declined. At the title, the question and the page get a list of numbers, and the right page goes to the top.

1. In a shop, a customer pays by card, and the card machine says no.
2. So the customer opens the help of your card app and types: my card got rejected.
3. The search looks for these words on each help page, and it goes past the right one.
4. That page says payment declined. It means the same, but it uses other words.
5. So the app shows no results, and the customer stands there without help.
6. An embedding repairs this: it is a list of numbers that stands for the meaning of a text.
7. In this video, text becomes numbers, a search uses them, and you see when it finds a wrong page.

### 2. The issue on GitHub

**Picture:** The same help page of the card app on the phone, with the search field and 0 results, the issue on GitHub, Emma, and the help page that nobody finds.

1. Emma is a developer, and her team builds such a card app.
2. This morning, an issue about this customer waits for her on GitHub.
3. Emma types the words of the customer, and she sees zero results too.
4. But the app has a help page for this problem, and its title is payment declined.
5. Why does the search not find this page?

### 3. The search compares words

**Picture:** The query in the editor, then the words of the customer and the words of the page, side by side.

1. Emma opens the code of the search.
2. It asks the database for pages that have all the important words of the customer.
3. The customer wrote card, rejected and shop.
4. But the page says payment, declined and store.
5. Here, rejected and declined mean the same, but their letters are different.
6. Emma can write a list of such words, but each new customer uses other ones.
7. She needs a search that compares the meaning.

### 4. Emma asks a clerk

**Picture:** A supermarket with two aisles. The phone of Emma with the app: no product found. Emma comes with a basket. The clerk walks with her to the shelf for baking. Right: the shelf from the front, with flour, yeast and baking powder.

1. In a supermarket, a clerk solves the same problem.
2. Emma wants to bake a cake, but she does not know the name of one product.
3. In the app of the supermarket she types: powder that makes a cake rise.
4. The app finds nothing, because no product has this name.
5. So she asks a clerk in the supermarket.
6. The clerk understands what she wants to do, and walks with her to a shelf.
7. The baking powder stands there, next to the flour and the yeast.

### 5. Each product has a place

**Picture:** The same supermarket. The shelf for baking lights up, then the shelf with soap. Right: the front of the shelf, and three number boxes: aisle 4, shelf 2, meter 3.

1. How does the clerk find it without the name?
2. Each product has a place, and this place follows from its use.
3. Flour, yeast and baking powder are for baking, so they stand near each other.
4. Soap has another use, so it stands in another aisle.
5. Three numbers give the place of the baking powder: aisle four, shelf two, meter three.
6. So the clerk needs only the use, and then the place is clear.

### 6. A place for a text

**Picture:** A help page goes into the embedding model on the laptop of Emma, and a list of numbers comes out. Below: three numbers of a shelf next to 768 numbers.

1. Texts can have places too, and the place of a text is a list of numbers.
2. The name of this list is embedding.
3. The program that makes the list is an embedding model.
4. It reads a text and gives back numbers, and it writes no words.
5. Emma takes a small free model, and it runs on her own laptop.
6. A shelf needs three numbers, but this model gives seven hundred sixty-eight for each text.
7. Think of the supermarket: the text is like the product, and the model is like the clerk.

### 7. The pages get their places

**Picture:** Left: the six help pages go one by one through the embedding model. Right: a map. For each page a dot comes, with its title.

1. First, Emma gives each help page to the embedding model.
2. For each page, the model gives back one list of numbers.
3. She saves each list, so she does this work only one time.
4. Now each page has a place on a map.
5. The page about your bill and the page about your statement stand near each other.
6. This map is flat, so it shows only a part of the seven hundred sixty-eight numbers.

### 8. The question gets a place

**Picture:** The words of Emma go through the same model. A navy dot comes on the map. Lines go to the pages. The nearest is payment declined, 0.65. New card 0.60, password 0.45.

1. Emma tries the search with the words of the customer.
2. The same model reads the question and gives back its numbers.
3. So the question has a place on the same map.
4. The search looks for the page that is nearest to the question.
5. It is the page payment declined.
6. Each page gets a score, and a high score means near: this page has zero point six five.
7. The page about a new card gets zero point six, and the page about passwords zero point four five.
8. The important words are all different, but the right page comes first.

### 9. How near is near?

**Picture:** Two axes. A dot at 1, 2 and a dot at 3, 4. Two arrows from zero. The small angle between them. Right: the scale of the cosine from 0 to 1, with 0.98.

1. How does a program measure this score?
2. Take only two numbers for each text, because we can draw them.
3. The first text has the numbers one and two, and the second has three and four.
4. Draw an arrow from zero to each of them.
5. The two arrows point almost the same way, so the angle between them is small.
6. A formula with the name cosine changes this angle into a score.
7. A score of one means the same direction, and these two arrows get zero point nine eight.
8. The same formula works for lists of seven hundred sixty-eight numbers.

### 10. Who decides the places?

**Picture:** Left: three pairs of texts. Right: their places. The two texts of a pair move closer, the other texts move away.

1. Who decides which texts stand near each other?
2. The makers of the embedding model collected many pairs of texts.
3. The two texts of a pair belong together, such as a question and its answer.
4. Then they trained the model: a program changed its numbers again and again.
5. Each change moves the two texts of a pair closer, and it pushes other texts away.
6. After millions of pairs, texts that people use in similar ways are near each other.

### 11. The whole sentence counts

**Picture:** The sentence about the savings account at the left. Two sentences at the right: river bank and bank account. The word bank is marked in both. The scores 0.67 and 0.92 as bars.

1. The model reads the whole sentence, because one word can mean two things.
2. A bank can be the side of a river, or a company that keeps your money.
3. Emma compares two sentences with this one: I opened a savings account.
4. The sentence about the bank account gets zero point nine two.
5. The sentence about the river bank gets zero point six seven, although it has the same word.
6. Even this wrong sentence is not near zero, so compare the scores with each other.

### 12. The full job: save the numbers

**Picture:** Four questions at the left. At the right: the table in Postgres with the new column, the script in the editor, the run in the terminal.

1. Now Emma can repair the search, and the job has four questions.
2. Question one: where do the numbers of the pages go?
3. The help pages are in a table of the database, so Emma adds one column to this table.
4. The database is Postgres, and a free extra with the name pgvector can store such lists.
5. Question two: how do the numbers get into the column?
6. Emma writes a short script that gives each page to the model and saves the list.
7. She starts it in her terminal, and all six pages get their numbers.

### 13. The full job: search and test

**Picture:** The same four questions. At the right: the old and the new line of the query, the first three rows, the test and the pull request.

1. Question three: how does the search find the nearest page?
2. Emma changes the query. A query is a line of code that asks the database for something.
3. The old line compares words, and the new line puts the page with the highest score first.
4. The first page is now payment declined, the page that the customer needs.
5. Question four: does the new search work, and how does it stay correct?
6. Emma writes a test: the words of the customer must find this page.
7. The test passes, so she opens a pull request, and a teammate reads her change on GitHub.

### 14. Near is only a hint

**Picture:** Two pairs of sentences with their scores: 0.98 for opposite meanings, 0.76 for the same meaning.

1. Can Emma trust each high score? She scores two pairs of sentences.
2. My payment went through, and my payment did not go through: this pair gets zero point nine eight.
3. But the two sentences mean the opposite.
4. Pay my bill, and settle my card balance: this pair gets only zero point seven six.
5. But these two sentences mean the same.
6. So a high score tells her that two texts have the same topic.
7. It does not promise the same meaning, but for a help search, the same topic is often enough.

### 15. When to use embeddings

**Picture:** Three questions from top to bottom, and the best choice for each one at the right.

1. Not each search needs embeddings, so ask three questions first.
2. Do people type an exact code, such as a payment number?
3. If yes, a search by words is better, because it finds the exact code.
4. Do people describe a thing in their own words?
5. If yes, use embeddings, as Emma does for the help pages.
6. Do your users do both?
7. If yes, use the two searches together, and the lesson Hybrid search shows how.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. Embeddings give wrong results with no error message, so follow a few rules.
2. Use the same model for the pages and for the questions.
3. Save the name of the model next to the numbers, so you know which model made them.
4. When the text of a page changes, make its numbers again.
5. Test the search with real questions, and write down the right page for each one.
6. Do not mix the numbers of two models, because each model has its own map.
7. Do not copy a lowest score from a blog, because each model gives other scores.
8. Do not trust a score for the word not, or for an amount of money.
9. And do not send private texts to a model on the internet before your company says yes.

### 17. The whole picture, and your turn

**Picture:** The path of the pages and the path of the question through the same model, the database in the middle, and a table for the project of the viewer.

1. Look at the whole picture one more time.
2. The embedding model turns each help page into numbers, and the database saves them.
3. When a customer asks, the same model turns the question into numbers.
4. The database finds the nearest page, and the app shows it.
5. So the customer finds the page with other words, and Emma closes the issue.
6. Now take one text from your own project, and write two questions that it answers.
7. Score both questions with a local model, and see which one is nearer to the text.

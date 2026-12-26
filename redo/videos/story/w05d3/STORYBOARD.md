# Embedding models: storyboard

**Claim:** Use one embedding model with its labels for the pages and for the questions, or the search finds wrong pages without an error.

**The idea:** Sam runs the help bot of a bill app. A teammate changes the embedding model only for the questions, and the bot reads wrong pages without an error. Sam finds the line in the config file, chooses a model with a small test, writes its name in one place, and saves it with the vectors.

| Real thing | In the story |
|---|---|
| An embedding model | A library with its own system |
| A vector | The number of a shelf |
| Two models | Two libraries with two systems |
| The vector of a question from another model | The shelf number of the city, used in the town |

## Where the comparison stops

1. Nobody can say what each number of a vector means. Step 4 says it.
2. The labels, the length and the price have no partner in the library. Their steps show the real thing.
3. The six test questions and the scores with and without the label are a real run with nomic-embed-text. The prices are list prices from October 2026.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The bot that reads the wrong page |  | 42 s |
| 2 | One line in a config file |  | 26 s |
| 3 | Shelf forty in two libraries |  | 27 s |
| 4 | Each part gets its place |  | 27 s |
| 5 | What the model does |  | 31 s |
| 6 | Two models, two directions |  | 42 s |
| 7 | A label before each text |  | 37 s |
| 8 | Run it, or rent it |  | 33 s |
| 9 | How long is a vector? |  | 33 s |
| 10 | After a cut, normalize |  | 43 s |
| 11 | The full job: choose a model |  | 32 s |
| 12 | The full job: one place for the name |  | 32 s |
| 13 | The full job: a safe change |  | 30 s |
| 14 | Which model, and when? |  | 30 s |
| 15 | Dos and don’ts |  | 37 s |
| 16 | The whole picture, and your turn |  | 36 s |

Total: about 8:58.

### 1. The bot that reads the wrong page

**Picture:** A signpost with a block on its pole, model A, and three help pages. The arrow of the question points to the page about late fees. A teammate puts model B on the pole, the arrow swings to the page about the debit card, and the bot gives a wrong answer. Then the name of the topic. At the end model A is back, and the arrow is right again.

1. A customer asks the help bot of your bill app: can I skip the late fee?
2. A small AI model turns the question into an arrow, and the arrow points to the right help page.
3. Then a teammate changes this model, but only for the questions.
4. Now the arrow of the same question points to the page about debit cards.
5. The bot reads the wrong page and gives a wrong answer, and no error appears.
6. You need to know embedding models: they turn a text into numbers that stand for its meaning.
7. In this video, you choose one, call it in the right way, and keep both sides the same.

### 2. One line in a config file

**Picture:** Sam, the issue on GitHub, the terminal with git diff, and the config file with two names of models.

1. Sam is a developer, and he runs this help bot for a company with an app for bills.
2. An issue on GitHub says that the bot reads wrong pages since yesterday.
3. All tests pass, so Sam compares the code with the last version.
4. One line is new: the model for the questions has another name.
5. The model for the pages is still the old one.

### 3. Shelf forty in two libraries

**Picture:** The city library with shelf 40, pipes and taps. Then the small library of the town, where shelf 40 has cook books.

1. Sam knows this mistake from two libraries.
2. In the big city library, he finds a book about water taps, and it stands on shelf forty.
3. Then he goes to the small library of his own town, and he walks to shelf forty.
4. The shelf is there, but it is full of cook books.
5. Each library has its own system, so a number works only in the library that gave it.

### 4. Each part gets its place

**Picture:** A table: the library is the embedding model, the shelf number is the vector, the two libraries are the two models.

1. Now put the real parts in their places.
2. The library is the embedding model, because it gives each text a place.
3. The number of the shelf is the list of numbers that the model gives, and its name is vector.
4. The two libraries are the two models: one for the pages, and one for the questions.
5. One thing is different: nobody can explain what each number of a vector means.

### 5. What the model does

**Picture:** A text goes as a block into a box of glass, the embedding model, and a long row of numbers comes out.

1. What does an embedding model do? A text goes in, and a vector comes out.
2. This one gives seven hundred sixty-eight numbers, for three words and also for three paragraphs.
3. It writes no words, and it is much smaller than a chat model.
4. The same text gets the same vector, so Sam sends each page only one time and saves the result.
5. A long page is first cut into chunks, short pieces of text, and each chunk gets its own vector.

### 6. Two models, two directions

**Picture:** A plate with the chunks and the arrow of a question. The arrow of the old model points to the right chunk. The arrow of the new model points to nothing useful.

1. Think of a vector as an arrow: texts with a similar meaning point in a similar direction.
2. With one model, the question about the late fee points almost like the chunk about late fees.
3. The search gives each chunk a score: the closer the directions, the higher the score.
4. Another model has its own directions, so its arrow means nothing for these chunks.
5. Both models of Sam give seven hundred sixty-eight numbers, so the database can still compare them.
6. The search always gives a best chunk, but now its score is only noise.
7. Only a vector of another length stops the database with an error, and you see the fault at once.

### 7. A label before each text

**Picture:** Two texts, each with its label in front: search_document for a chunk, search_query for a question. The scores with and without the label.

1. The model is not the only thing that must match. Some models also need a label before each text.
2. This model learned with two labels: search document for a chunk, and search query for a question.
3. Why? A question is short, and it asks. The chunk with the answer is longer, and it tells.
4. The labels show the model that these two different texts belong together.
5. Sam leaves out the label of the question as a test: the score goes down, and no error appears.
6. Each model has its own rule, so read its page before you use it.

### 8. Run it, or rent it

**Picture:** A table with two ways: on your own computer, and rented over the internet. Questions: cost, text, first step.

1. Where does the model run? You have two ways.
2. You can run it on your own computer, with a program such as Ollama.
3. Then a call costs nothing, and your text stays with you.
4. Or you rent a model over the internet, and you pay for each token, a small piece of text.
5. That is cheap too: ten thousand help pages cost about sixteen cents with a small model.
6. The real cost is time, because with a new model, you must make all vectors again.

### 9. How long is a vector?

**Picture:** Two solid blocks: 768 numbers and 3,072 numbers. The gate of the index is 2,000 numbers wide, and the long block does not go through.

1. Each model gives vectors of one length, and a longer vector takes more space.
2. One million vectors of the small model need about three gigabytes in the database Postgres.
3. A large model gives three thousand seventy-two numbers, and this is four times the space.
4. An index makes the search fast, but in Postgres it takes two thousand numbers at most.
5. So the long vector does not fit into the index.
6. Ask the model for fewer numbers, or store each one in half the space, with less precision.

### 10. After a cut, normalize

**Picture:** A solid arrow with the numbers 3 and 4 and the length 5. It becomes the length 1. A cut makes it 0.6, and normalizing makes it 1 again.

1. Sam can also make a vector shorter himself, to save space.
2. Some models put the most useful meaning into the first numbers, so he can cut off the rest.
3. But a cut has a catch. Take a very small vector: three and four. Its arrow has the length five.
4. The fastest score only multiplies and adds, and it is right only for arrows with the length one.
5. So divide both numbers by five. This is called normalize: same direction, but the length is one.
6. Now cut off the second number. The arrow is too short: its length is only zero point six.
7. So normalize again after each cut, or you cannot compare the scores.

### 11. The full job: choose a model

**Picture:** The list of the job with four questions, and the terminal with the small test of six questions.

1. Back to the issue. Sam wants a search that nobody can break with one line.
2. Question one: which model is right for this bot?
3. The questions of customers are private, so the model must run on a server of the company.
4. Then Sam writes six real questions, each with its right chunk, and a small script tests the model.
5. It finds the right chunk for all six.
6. Six are enough for a start, but for a real choice, take twenty to fifty.

### 12. The full job: one place for the name

**Picture:** The file embedding.toml with the name and the labels, the two programs that read it, and the table with a column for the model.

1. Question two: how do both sides always use the same model?
2. Sam writes the name of the model and its two labels into one file.
3. The script for the pages and the code for the questions both read this one file.
4. Question three: how does he see which model made a vector?
5. The table in the database gets two new columns: the model and the label of each vector.
6. If they are different from the file, the bot stops with a clear error.

### 13. The full job: a safe change

**Picture:** The arrow points to the right page again. The two tables, old and new, the test, and the pull request.

1. First, Sam puts the old name back, and the question finds the page about late fees again.
2. Question four: what if the team wants the new model later?
3. Then a script makes all vectors again in a new table, and the bot still uses the old table.
4. The same test questions run on both tables, and only a better result goes live.
5. Sam opens a pull request, a page on GitHub that shows his change, and a teammate says yes.

### 14. Which model, and when?

**Picture:** Four questions with their answers.

1. Which kind of model do you take? Ask four questions.
2. Is your text private, or do you want to start today? Run a small model on your own computer.
3. Do you not want to run a server? Rent a model, and first check the rules for your data.
4. Do your users write in many languages? Test a model that learned many languages.
5. Do people search for an exact bill number? Then a normal database query is enough.

### 15. Dos and don’ts

**Picture:** Two columns, each rule with its reason.

1. A few rules keep your vectors useful.
2. Use the same model and the same labels on both sides, because each model has its own directions.
3. Save the name of the model with the vectors, so that you know what made them.
4. Normalize after each cut, because the fastest score needs the length one.
5. Do not choose a model only from a public ranking, because your questions are different.
6. Do not take long vectors without a test, because more numbers are not always better.
7. Do not send private text to a rented model before your company says yes.

### 16. The whole picture, and your turn

**Picture:** Pages and question go through the same box of glass into the database, and the nearest chunk comes out. Below: what to do now.

1. Look at the whole picture one more time.
2. Each chunk goes through the embedding model with its label, and its vector goes into the database.
3. The question goes through the same model with the other label. The search finds the best chunk.
4. Use one model with its labels on both sides, or your bot reads wrong pages without an error.
5. Now open a project with such a search, and find the name of the model on both sides.
6. Write this name next to your vectors, and add one test that compares the two names.

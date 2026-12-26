# Build: first RAG bot, part 1: storyboard

**Claim:** The bot searches a copy of your pages, the index. Build it before the question comes, with one model, and build it again after each change.

**The idea:** A customer gets an old fee, because the bot searches a copy of the pages. Daniel builds this copy: he cuts seven help pages into chunks, turns them into numbers, saves three files, and searches them. The list at the back of a thick book shows one time, in steps 3 and 4, why somebody does the slow work before. After that, the story is only the work of Daniel, up to the change of the fee and the job on GitHub.

| Real thing | In the story |
|---|---|
| The help pages | The pages of the book |
| The index | The list at the back |
| Ingest | The person who made the list |
| The search | Daniel with his finger on the list |
| An index that is not built again | The list of an old edition |

## Where the comparison stops

1. The list of a book matches words, the search matches meaning. Step 4 says it.
2. The scores, the sizes, the messages and the old fee in step 13 are from real runs of the labs with nomic-embed-text. The mix of two models is not measured: the course has only one embedding model.
3. The bill app and its fee are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The old fee in the copy |  | 37 s |
| 2 | Seven pages, and no search |  | 35 s |
| 3 | The list at the back of a book |  | 30 s |
| 4 | The list is the index |  | 29 s |
| 5 | Two programs, two moments |  | 24 s |
| 6 | Cut a page into pieces |  | 36 s |
| 7 | Turn a piece into numbers |  | 28 s |
| 8 | Three files on the disk |  | 24 s |
| 9 | One question, 27 scores |  | 27 s |
| 10 | When no page fits |  | 36 s |
| 11 | The same model for both |  | 34 s |
| 12 | Two commands |  | 25 s |
| 13 | The page changes |  | 26 s |
| 14 | File, database, or no index? |  | 34 s |
| 15 | Dos and don’ts |  | 53 s |
| 16 | The whole picture, and your turn |  | 34 s |

Total: about 8:33.

### 1. The old fee in the copy

**Picture:** A customer at his car, and a low cabinet with three drawers, the copy of the bot. On the cabinet stands the help page, and its late fee changes from 30 to 25 dollars. But the bot opens a drawer, and the card in it still says 30 dollars, in clay. Then the name of the topic, and the card gets the new fee too.

1. This morning, you changed the late fee on your help page from thirty to twenty-five dollars.
2. Now a customer asks the help bot of your app: how much is the late fee?
3. The bot does not read your page. It looks into its own copy, and this copy has the old fee.
4. So it says thirty dollars. It sounds sure, and no error comes.
5. This copy is the index: your pages, cut into pieces that a program can search by meaning.
6. In this video, you build such an index, you search it, and you keep it up to date.

### 2. Seven pages, and no search

**Picture:** The folder with seven files, the question of the customer in the phone, and a grep in the terminal that finds nothing.

1. Daniel is a developer, and he builds the help bot for a bill app.
2. The bot has seven short help pages in a folder.
3. A customer asks: can you waive my late fee? To waive a fee means to cancel it.
4. Daniel searches the folder for the words waive my late fee, and nothing comes back.
5. But one page has the answer: you can ask us to waive one late fee every twelve months.
6. The words are different, and the meaning is the same. So the bot must search by meaning.

### 3. The list at the back of a book

**Picture:** A living room with Daniel, a thick health book, and from near the list at its back.

1. Daniel knows a good search from a thick book at home. One evening, he has a cough.
2. He does not read six hundred pages. He opens the list at the back of the book.
3. The list says: cough, page two hundred and twelve.
4. Somebody made this list before he needed it. So he has the right lines in a moment.
5. But once, he used the list of an old edition, and it sent him to a page about burns.

### 4. The list is the index

**Picture:** Four rows: the pages, the list, the person who made it, Daniel who looks into it.

1. In the bot, the help pages are the book, and the index is the list at the back.
2. The person who made the list is a program. It is called ingest.
3. Daniel with his finger on the list is a second program: the search.
4. One thing is different. The list matches words, and the bot matches meaning.
5. And each change of a page is a new edition, so somebody must make the list again.

### 5. Two programs, two moments

**Picture:** A line of time: ingest before the questions, the search at each question, the index between them.

1. So the work has two parts, at two different moments.
2. Ingest runs before the first question. It reads all pages, and it takes some seconds.
3. It writes the index into a folder on the disk.
4. The search runs for each question, and it must be fast.
5. It opens only the index, and never the pages. Remember this for later.

### 6. Cut a page into pieces

**Picture:** The page late-fees.md with four headings. It falls into four blocks. One block from near with its first line.

1. What does ingest do with a page? Look at the page about late fees.
2. It has four headings, and the text under each one is about one thing.
3. So ingest cuts it there, and this page gives four pieces.
4. Such a piece is called a chunk. The seven pages give twenty-seven chunks.
5. One chunk says only: the late fee is thirty dollars. But which page is it from?
6. So ingest puts the title of the page and the heading in front: late fees, fee amount.
7. Now each chunk makes sense when it stands alone.

### 7. Turn a piece into numbers

**Picture:** The words late fee go into a small model, and a row of numbers comes out: 0.010, 0.005, and so on, 768 in all.

1. A program cannot compare meaning, but it can compare numbers.
2. So a small model turns each chunk into a long row of numbers. This row is called a vector.
3. For the words late fee, our model gives seven hundred and sixty-eight numbers.
4. Texts with a similar meaning get similar numbers. So the search only compares numbers.
5. The lesson Embeddings explains these numbers. For the bot, you only need to save them.

### 8. Three files on the disk

**Picture:** Three trays of glass: the vectors, the texts, the settings. Row 5 of the first belongs to item 5 of the second.

1. At the end, ingest saves three files.
2. The first file has the vectors, one row for each chunk.
3. The second file has the texts, in the same order. So row five belongs to text five.
4. The third file has the settings: the name of the model, and the length of a vector.
5. These three files together are the index.

### 9. One question, 27 scores

**Picture:** The question becomes a vector, each chunk gets a score, and the best four stay. Real scores.

1. Now the customer asks again: can you waive my late fee?
2. The same small model turns the question into a vector.
3. The search compares it with all rows. Each chunk gets a score, and higher is better.
4. The chunk with the answer is first, with 0.82. Its heading is courtesy waiver.
5. The next chunk has only 0.68. The search returns the best four, with their text and their page.

### 10. When no page fits

**Picture:** Three questions with their best scores on one scale, and a limit between them.

1. The search always finds a best chunk, also when no page has the answer.
2. Daniel asks: how do I bake bread? The best chunk is about a bank account, with 0.52.
3. So the search needs a minimum score. The first guess of Daniel is 0.5, and the bread gets through.
4. A real question, is my password safe, gets 0.59.
5. So he sets the minimum between the two, at 0.55. Below it, the bot must say: I do not know.
6. Two questions are not enough. Ask ten that your pages answer, and ten that they do not.

### 11. The same model for both

**Picture:** Two rows of numbers of the same length from two models, a score with no meaning, and the settings file with the name of the model.

1. One mistake makes the index useless, and it can come with no error.
2. Each model has its own way to turn meaning into numbers.
3. Suppose that model A made the index, and model B turns the question into numbers.
4. If the rows have the same length, the search still gives scores. But they mean nothing.
5. So ingest writes the name of its model into the settings file, and the search reads it there.
6. If the length is wrong, the search stops with a clear message: build the index again.

### 12. Two commands

**Picture:** The terminal with both programs: 27 chunks, then the four scores.

1. Daniel now has two small Python files, and he runs them in the terminal.
2. The first command builds the index: twenty-seven chunks, each with its row of numbers.
3. The second command asks the question of the customer.
4. Four lines come back, and the courtesy waiver is at the top.
5. The bot does not write an answer yet. That is part two of this build.

### 13. The page changes

**Picture:** The editor with the changed fee, the search with the old fee, ingest again, the search with the new fee, and the rule in the pipeline.

1. Then the company changes the late fee, and Daniel edits the page.
2. He asks the bot, and it finds thirty dollars, the old fee, with a high score.
3. You know the reason: the search never opens the pages.
4. He runs ingest again, and now the bot finds twenty-five dollars.
5. But people forget such a command. So GitHub runs it after each change of a help page.

### 14. File, database, or no index?

**Picture:** Three questions, one under the other, each with its answer.

1. Do you always need an index? Ask three questions.
2. Do all pages together fit into one prompt, and stay short? Then send them all.
3. You pay for all that text at each question, but you need no search.
4. Do you have some hundred pages, and one program? Then the three files are enough.
5. Do many programs write at the same time, or do you have a million chunks? Then use a database.
6. Then ingest writes to the database, and the search reads from it. The bot stays the same.

### 15. Dos and don’ts

**Picture:** Two columns: four rules to follow, four things to leave out, each with its reason.

1. Four things to do, and four things to leave out.
2. Do look at the pages before you index them. An old copy in the folder gives an old answer.
3. Do put the title and the heading into each chunk. Then it makes sense alone.
4. Do save the name of the model with the index. The search needs the same one.
5. Do build the index again after each change. It is a copy, and it does not know about your edit.
6. Do not choose the minimum score by feeling. Measure it with your own questions.
7. Do not trust a high score alone. The old fee had a high score too.
8. Do not start with a database server. For a small folder, it only adds work.
9. Do not cut a page in the middle of a sentence. Cut at a heading or a paragraph.

### 16. The whole picture, and your turn

**Picture:** The pages, ingest, the three files, the search and the customer. Under it two things to do.

1. Now the whole picture. Ingest cuts the pages into chunks, and turns each one into numbers.
2. It saves the numbers, the texts and the name of the model.
3. For each question, the search uses the same model, and returns the best chunks.
4. And after each change of a page, ingest runs again. Then the customer hears the new fee.
5. Now it is your turn. Take a folder of your own notes, and build its index.
6. Then change one note, and ask for it. Do you get the old text?

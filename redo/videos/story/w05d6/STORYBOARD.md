# Build: first RAG bot, part 1: storyboard

**Claim:** Build the index before the question comes, write the name of its model into it, and build it again after each edit.

**The idea:** The help bot of a bill app cannot search seven short help pages, so it cannot answer Nina. At home she has a thick health book, and the list of words at its back sends her to the right page at once, because somebody made that list before. A program does the same for the bot. But a list from an old edition sends Nina to a wrong page with no alarm, and in the same way an index and a question from two different models give only noise.

| Real thing | In the story |
|---|---|
| The seven help pages | The pages of the health book |
| The index | The list of words at the back |
| Ingest | The work of the person who made the list |
| The search | Nina looks into the list |
| Vectors of another model | The list of an old edition |
| The file with the settings | The name of the edition on the list |

## Where the comparison stops

1. The list of a book matches the same word. The search of the bot matches meaning, so it can also find a page that only sounds related.
2. The scores of step 11 are examples. The number of chunks, the size of a vector and the size of the files are from the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Seven pages, and no way in | Flat | 29 s |
| 2 | Two programs | Flat | 28 s |
| 3 | The list at the back of a book | 3D | 28 s |
| 4 | Read the folder first | Flat | 19 s |
| 5 | Cut each page at its headings | Flat | 17 s |
| 6 | Three files on the disk | Flat | 34 s |
| 7 | Two ideas of meaning | Flat | 17 s |
| 8 | No error, only noise | Flat | 20 s |
| 9 | A list from the old book | 3D | 24 s |
| 10 | The index names its model | Flat | 18 s |
| 11 | Nina asks again | Flat | 24 s |
| 12 | Set the minimum score | Flat | 27 s |
| 13 | A file is enough | Flat | 24 s |
| 14 | The index is a copy | Flat | 23 s |
| 15 | The two programs again | Flat | 26 s |
| 16 | Build it now | Flat | 10 s |

Total: about 6:07.

### 1. Seven pages, and no way in

**Picture:** Nina, the help bot and her question. At the right, a folder with seven files. The bot sees only names.

1. Nina asks the help bot of her bill app: can you waive my late fee?
2. She wants to know if the company can cancel it.
3. The company has seven short help pages, and one of them has the answer.
4. But the bot cannot search them.
5. For the bot, they are only files in a folder.
6. So what must you build, so that the bot can find the one sentence that Nina needs?
7. Keep that question in mind.

### 2. Two programs

**Picture:** One sentence on one page. Ingest at the left makes an index before the question, search at the right uses it.

1. Nina does not need a page.
2. She needs one sentence from one page, and the bot must find it.
3. You build two programs for this.
4. The first is called ingest.
5. It works before any question comes.
6. It turns the pages into an index that a program can search.
7. The second is the search itself.
8. It runs for each question.
9. The written answer comes in part two of this build.

### 3. The list at the back of a book

**Picture:** Nina in her living room with the thick health book. The list of words and the page with the right lines.

1. Nina uses an index at home too, in her thick health book.
2. One evening she has a cough, but she does not read six hundred pages.
3. She turns to the list of words at the back of the book.
4. The list says: cough, page two hundred and twelve.
5. She opens this page, and she finds the right lines.
6. Somebody made the list before the book came to her, and ingest does the same for the bot.

### 4. Read the folder first

**Picture:** The seven files with three checks: old versions, copies, strange text.

1. Before you start, read the pages.
2. They are short, and the company in them is not real.
3. Search for old versions, for copies, and for text that does not belong there.
4. This set is clean.
5. The index is only as good as the folder that it reads.

### 5. Cut each page at its headings

**Picture:** The page about late fees falls into four chunks. Each one starts with title and heading.

1. Ingest does the slow work one time.
2. It cuts each page at its headings.
3. Each piece is a chunk, and the seven pages give twenty-seven chunks.
4. Every chunk starts with the title of its page and its heading, so it makes sense alone.

### 6. Three files on the disk

**Picture:** Chunks go through the embedding model and become rows of numbers. Then three files. Row five and text five light up.

1. Then an embedding model turns each chunk into a vector.
2. A vector is a list of seven hundred and sixty-eight numbers.
3. The numbers hold the meaning of the text.
4. Ingest sends many chunks in one request, because that saves calls.
5. At the end, it saves three files.
6. One has the vectors, one has the texts, and one has the settings.
7. The vectors and the texts are in the same order.
8. So when row five gets a good score, text five is the match.
9. Do the slow work before the question comes.

### 7. Two ideas of meaning

**Picture:** The saved index of model one, and a question that goes through model two.

1. The file with the settings looks unimportant, but it prevents the worst bug in a bot like this.
2. Think of a teammate who changes the embedding model for the questions.
3. The teammate forgets the saved index.
4. The two models have different ideas of meaning.

### 8. No error, only noise

**Picture:** Two cases: other size gives an error, the same size gives scores with no sense.

1. Pause, and make a guess.
2. Does the bot stop with an error?
3. Only if the two vectors have different sizes.
4. If the sizes are equal, no error comes.
5. The bot returns scores, but they are noise.
6. Nina can get a page that does not mention her fee.

### 9. A list from the old book

**Picture:** Nina, the new book and the old list. Page 212 is now about burns.

1. The health book can have the same problem.
2. Nina buys the new edition, and now each topic has another page.
3. But she still looks into the list of her old book.
4. It sends her to page two hundred and twelve again.
5. No alarm rings, but this page is now about burns.
6. So a good list has the name of its edition on it.

### 10. The index names its model

**Picture:** The real settings file. Search reads the name and the size from it.

1. So ingest writes the name of the model into the settings file.
2. The search reads the name from there.
3. It also checks the size, and it stops with a clear message if the size is wrong.
4. Read the model from the index, never from the settings of the moment.

### 11. Nina asks again

**Picture:** The question becomes a vector, 27 rows get a score, the best four stay, one is under the minimum.

1. Now Nina asks again.
2. The same model turns her question into a vector.
3. The bot compares this vector with all twenty-seven rows, and each row gets a score.
4. It keeps the best four.
5. Then it drops each one with a score under a set minimum.
6. The chunk about a courtesy waiver is near the top, and that is the text that Nina needs.

### 12. Set the minimum score

**Picture:** A line of scores: questions with an answer at the right, others at the left, and the limit between them.

1. Each result has the text, its source and its score.
2. The next step, the written answer, needs nothing more.
3. The first minimum score is zero point five, and it is only a guess.
4. To set it well, ask some questions that the pages answer, and some that they do not.
5. Note the best score each time.
6. Then put the limit between the two groups.
7. Tune the minimum score with your own questions.

### 13. A file is enough

**Picture:** 83 KB in a small file, microseconds, and a database that waits. Only the search file changes.

1. Do you need a database for this?
2. No.
3. All the vectors together are about eighty-three kilobytes.
4. One search takes a few microseconds.
5. A database server has nothing to speed up at this size.
6. If the bot grows later, you can move the vectors into a database.
7. Only the search file changes.
8. The programs that call it stay the same.

### 14. The index is a copy

**Picture:** The fee on the page changes from 30 to 35 dollars, the index still has 30. Then a new build.

1. But remember one thing.
2. The index is a copy of the pages.
3. If someone changes the late fee on a page today, the bot still finds the old fee.
4. The search never reads the pages themselves.
5. The repair is cheap.
6. Delete the index, and build it again.
7. Run ingest again after every edit of a page.

### 15. The two programs again

**Picture:** Ingest above, search below, the index between them.

1. The bot needs two programs.
2. One builds the index before Nina asks.
3. The other searches it for each question.
4. Ingest cuts the pages at their headings, and it turns each chunk into a vector.
5. It saves them with the name of the model.
6. The search uses that same model, keeps the best four, and drops the weak ones.
7. After an edit, you build the index again.

### 16. Build it now

**Picture:** The three commands of the task.

1. Now go to the task on the page.
2. Build the index, ask a question that no page answers, and set the minimum score.

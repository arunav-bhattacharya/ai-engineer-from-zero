# Fresh answers: edits, access and caches: storyboard

**Claim:** Use a stored answer only for the same reader and the same question, and only while its source is unchanged.

**The idea:** A support bot gives a customer an old late fee, because it takes a stored answer and does not look at the changed help page. Leo, the developer, knows the problem from a hotel desk, where the notes with prices got old. He gives each text a version, stores the source and the reader with each answer, makes three checks before a stored answer goes out, and writes a test: ask, change the page, ask again.

| Real thing | In the story |
|---|---|
| The search index | The binder with the hotel rules |
| The cache | The box of notes |
| A stored answer | One note |
| The version of a text | The date of a page |
| The versions in the index | The list on the first page of the binder |
| The reader | The mark guest or staff |

## Where the comparison stops

1. The receptionist reads the note and sees that it is about another question. The cache sees only a score. Steps 7 and 12 say it.
2. The app, the issue and the pull request are examples. The answers, versions, scores and test results come from the labs of the lesson. They use a simple word-based score and no language model, so a real model gives other scores.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The old price comes back |  | 44 s |
| 2 | The page is right, the answer is wrong |  | 30 s |
| 3 | The answer comes from a store |  | 35 s |
| 4 | What the store knows |  | 26 s |
| 5 | The notes at the hotel desk |  | 30 s |
| 6 | A date on each note |  | 27 s |
| 7 | The same parts in the bot |  | 31 s |
| 8 | A version for each text |  | 33 s |
| 9 | The source goes with the answer |  | 30 s |
| 10 | Three checks |  | 28 s |
| 11 | Why the reader counts |  | 35 s |
| 12 | Is it the same question? |  | 39 s |
| 13 | The test: change the page |  | 31 s |
| 14 | The full job: from issue to release |  | 32 s |
| 15 | When to store an answer |  | 30 s |
| 16 | Dos and don’ts |  | 38 s |
| 17 | The whole picture, and your turn |  | 29 s |

Total: about 9:08.

### 1. The old price comes back

**Picture:** A customer in the supermarket asks for the late fee, and the phone gives the old one, $25. Then the app takes $30. Behind the scene, the help page has the new price, $30, but the bot takes the stored answer, and each customer gets the old one. Then the bot looks at the page first, and the store gets the new answer.

1. At noon, a company changes its help page: the late fee goes from twenty-five to thirty dollars.
2. In the evening, a customer asks the support bot for the fee, and it says: twenty-five dollars.
3. So the customer expects this fee, but the app takes thirty dollars, and a complaint comes in.
4. The page is right, but the bot did not look at it: it took a stored answer.
5. No error comes, and each customer with this question gets the old number.
6. This lesson is about fresh answers: a stored answer goes out only if its page did not change.
7. You see how an answer gets old, which three checks stop it, and how to test your own bot.

### 2. The page is right, the answer is wrong

**Picture:** Leo with an issue, the merged pull request of noon, and his search for the late fee in the terminal.

1. Leo is the developer of this support bot, and he gets an issue: the bot gives an old late fee.
2. He opens the pull request from noon, and it changed one line in the help page.
3. It is merged, and the search index of the bot has the new text.
4. So Leo asks the search for the late fee, and it finds thirty dollars.
5. The page is right and the search is right, but the answer is wrong.

### 3. The answer comes from a store

**Picture:** The way of a question: the store, the search, the model. With a stored answer, the question turns back at the store.

1. Then Leo reads the log of the bot, and for this question it says: cache hit.
2. A cache is a store for finished work, and this one keeps full answers.
3. For a new question, the bot searches the help pages, and a model writes the answer.
4. Each search and each model call costs time and money, so the bot stores the answer.
5. When the question comes again, the bot takes the stored answer and goes no further.
6. So a cache hit means: no search, no model, and no look at the page.

### 4. What the store knows

**Picture:** The stored entry with two fields. What is missing: the page, the version, the reader. A line of time with a limit of one day.

1. Leo looks at the entry in the store, and he finds two fields: the question and the answer.
2. It does not say which page the answer came from, so the bot cannot see that it is old.
3. Can a time limit help, for example one day?
4. Then the old answer goes away, but only the next day.
5. Until then, each customer gets the wrong number.

### 5. The notes at the hotel desk

**Picture:** The hotel lobby with the binder, the box of notes, a guest, and the new page.

1. Leo knows this problem from a hotel where he worked as a student.
2. Many guests ask what an extra bed costs, and the answer is in a thick binder.
3. So the receptionist writes it on a note, and she puts the note into a box.
4. Then the price changes, and a new page goes into the binder, but nobody looks into the box.
5. The next guest hears the old price, because the note is a second copy.

### 6. A date on each note

**Picture:** The note, the list of pages with their dates, and the mark for staff.

1. So each note gets the number and the date of its page.
2. The first page of the binder is a list of all pages with their dates.
3. The receptionist compares the two dates, and this takes only a few seconds.
4. If they are different, she throws the note away and reads the page.
5. Some notes are only for the staff, so each note also gets a mark: guest or staff.

### 7. The same parts in the bot

**Picture:** A table with two columns: at the desk, in the bot.

1. Now the same in the bot. The binder is the search index, with the text of all help pages.
2. The box is the cache, and one note is one stored answer.
3. The date is the version of a text, and the mark is the reader.
4. One thing is different: the receptionist reads the note and sees if it is about another question.
5. The bot does not read. It has only a score for two questions, and you see this problem later.

### 8. A version for each text

**Picture:** Two solid blocks of one page. At noon, only the block with the fee turns into version two.

1. Leo starts with the index, where the help pages are cut into small pieces, the chunks.
2. Each chunk now gets a version, and it goes up only when the text of this chunk changes.
3. We ran the change from noon: the page has two chunks, and only the fee gets version two.
4. Each chunk has a list of numbers for the search, its vector, and only this chunk gets a new one.
5. If somebody deletes a page, its chunks and their vectors go out of the index too.

### 9. The source goes with the answer

**Picture:** The stored answer with four fields, and the chunk in the index with its version.

1. Then Leo changes what the bot stores: four fields and not two.
2. They are the question, the answer, the reader, and the source.
3. The source names each chunk that the answer used, with its version: here late fees, version one.
4. When the question comes again, the bot looks up the version in the index.
5. There it finds version two, so the stored answer is old.
6. This look is fast: it needs no search and no model.

### 10. Three checks

**Picture:** Three gates of glass in a row. The stored answer goes through the first two and falls at the third.

1. So the bot makes three checks before it uses a stored answer.
2. One: was the answer stored for a reader with the same rights?
3. Two: is it the same question?
4. Three: is each source still there, in the same version, and can this reader still read it?
5. If all three say yes, the customer gets the stored answer at once.
6. If one says no, the bot searches the help pages again.

### 11. Why the reader counts

**Picture:** A worker and a customer ask the same question. The answer from the staff page must not go to the customer.

1. Why does the reader count? The support team of the company uses the same bot.
2. A worker asks for a rule about late fees. The bot finds it on a staff page and stores it.
3. Then a customer asks the same question.
4. If the store does not know the reader, this customer gets the rule for the staff.
5. So the bot takes only answers that it stored for a reader with the same rights.
6. And if a worker loses the right to read the page, the third check stops the old answer.

### 12. Is it the same question?

**Picture:** Two pairs of questions with the same score, and two limits.

1. The second check is the hard one, because two people use different words for one question.
2. So the bot gives two questions a score up to one, and a limit says how high it must be.
3. Late fee and late fee amount get zero point seven seven, and one answer is right for both.
4. AutoPay on and AutoPay off also get zero point seven seven, but they need two different answers.
5. So a low limit takes both pairs, and one customer gets a wrong answer.
6. A high limit takes none, and the bot searches again. This costs a little, but the answer is right.

### 13. The test: change the page

**Picture:** The test file, a red run with the old cache, a green run with the three checks, and four changes.

1. Now Leo writes a test for the case from the issue: ask, change the page, and ask again.
2. He runs it with the old cache, and the test is red: the answer still says twenty-five dollars.
3. Then he adds the three checks, and the test is green.
4. We also ran a full day with an edit, a deleted page, a lost right, and a second reader.
5. The old cache gave a wrong answer in all four cases, and the new one in none.

### 14. The full job: from issue to release

**Picture:** The pull request of Leo, the test in CI, the log with hit, miss and stale, and the empty store.

1. Leo opens a pull request with the checks and the test, and the test runs on each new change.
2. The old entries have no source, so he empties the store one time after the release.
3. And the bot writes one word into the log for each question: hit, miss, or stale.
4. Stale means that an answer was there, but it was old.
5. If the log never says stale, he looks at the third check, because pages always change.
6. Then he closes the issue.

### 15. When to store an answer

**Picture:** Three questions from top to bottom, each with the best choice at the right.

1. When is a store for answers a good idea?
2. Do many people ask the same thing, and does the answer come from a page? Then store it.
3. Is the answer about one person, such as a balance? Then ask the database each time.
4. Did the bot say that it does not know? Do not store this: a new page can answer it tomorrow.
5. And if only few questions come again, you do not need a cache at all.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do and three things not to do, each with its reason.

1. Do store the source and its version with each answer.
2. Do check the right to read at each question, because it can change in one minute.
3. Do start with a high limit for the score, and test it with real questions.
4. Do delete the vector of a chunk when you delete its text.
5. Do not trust a time limit alone, because the old answer lives until the time is over.
6. Do not use only the question to find an answer, because the reader counts too.
7. And do not store an answer with no source, because you can never check it.

### 17. The whole picture, and your turn

**Picture:** The question, the three checks, the stored answer or the way to search and model. Then a small test.

1. Look at the whole way one more time.
2. A question comes in, and the bot looks for a stored answer.
3. Same reader, same question, same version: then it uses this answer.
4. If not, it searches, the model writes a new answer, and the bot stores it with its source.
5. Now test your own bot: ask a question, change the page, and ask again.
6. If the old answer comes back, add the three checks.

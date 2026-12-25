# Fresh answers: edits, access and caches: storyboard

**Claim:** Use a stored answer only for the same question and the same reader, and only while its page is unchanged.

**The idea:** The support bot of a bill app gives Leo an old price, because it takes a stored answer and does not look at the new help page. In Leo's hotel, the receptionist writes answers from a thick binder on small notes. When a page changes, the note is old. So each note has the number and the date of its page, and a mark for guest or staff, and she checks them each time.

| Real thing | In the story |
|---|---|
| The search index | The binder with the hotel rules |
| The cache | The box of notes on the counter |
| A stored answer | One note |
| The version of a text | The date of a page |
| The versions in the index | The list on the first page of the binder |
| The reader scope | The mark guest or staff on the note |
| A new, filtered search | The receptionist opens the binder and reads the page |

## Where the comparison stops

1. The receptionist reads the note and sees that it is about another question, but the cache sees only a score. Step 14 says it.
2. The answers, versions and scores come from the test program of the lesson. It has a simple word-based score and no language model, so a real model gives other scores.
3. In the test, a stored answer belongs to one person and the role of this person. The mark on the note is only a role.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The old price comes back | Software | 24 s |
| 2 | The bot has a second way | Flat | 28 s |
| 3 | The question of many guests | Hotel | 22 s |
| 4 | A note for the next guest | Hotel | 23 s |
| 5 | Leo changes the price | Hotel | 22 s |
| 6 | A page number and a date | Both | 22 s |
| 7 | Compare the two dates | Hotel | 31 s |
| 8 | A note for staff only | Hotel | 26 s |
| 9 | The same parts in the bot | Both | 25 s |
| 10 | One stored answer | Flat | 26 s |
| 11 | Three checks in the code | Code | 25 s |
| 12 | The same day, with the checks | Software | 27 s |
| 13 | Four traps | Flat | 25 s |
| 14 | Is it the same question? | Both | 34 s |
| 15 | Test your own bot | Both | 23 s |

Total: about 6:24.

### 1. The old price comes back

**Picture:** Leo with his phone and the chat of the bill app. At the right, the help page: $25 becomes $30 at noon. The bot says $25 two times.

1. In the morning, Leo asks the support bot of his bill app: what is the late fee?
2. The bot says: the late fee is twenty-five dollars.
3. At noon, the company changes its help page from twenty-five to thirty dollars.
4. In the evening, Leo asks the same question again.
5. The bot still says twenty-five dollars.
6. Leo pays this amount, and now five dollars are missing.

### 2. The bot has a second way

**Picture:** Below, the long way: question, search in the help pages, model, answer. Above it, the short way: a store with finished answers.

1. For a new question, the bot searches the help pages, and a model writes the answer.
2. The search already has the new page with thirty dollars.
3. But each search and each model call costs time and money.
4. So the bot also keeps its finished answers in a store.
5. When the same question comes again, it takes the stored answer and does not search.
6. Leo gets the old number, because the bot never looked at the new page.

### 3. The question of many guests

**Picture:** The lobby of the hotel: the receptionist, the thick binder and a guest. At the right, the binder opens and one page is marked.

1. Leo knows this problem from the front desk of his hotel.
2. Many guests ask the same question: what does an extra bed cost?
3. The answer is in a thick binder with all the rules of the hotel.
4. The receptionist opens the binder, looks for the right page, and reads it.
5. This takes a minute, and the other guests must wait.

### 4. A note for the next guest

**Picture:** The receptionist writes a small note. The note flies into a box on the counter. The binder stays closed.

1. So she writes the answer on a small note: extra bed, forty dollars.
2. She puts the note into a box on the counter.
3. The next guest asks the same question, and she takes the note.
4. The answer is there in a few seconds, and the binder stays closed.
5. But this note is a second copy, and only the binder has the first one.

### 5. Leo changes the price

**Picture:** A new page with $50 flies into the binder. The note in the box still says $40, and the receptionist reads it.

1. Then Leo changes the price from forty to fifty dollars.
2. He puts a new page into the binder, but he forgets the box with the notes.
3. A guest asks, and the receptionist reads the old note: forty dollars.
4. Later, the guest finds fifty dollars on his bill, and he is angry.
5. The binder was right, and the note was wrong.

### 6. A page number and a date

**Picture:** The page with its date at the bottom, the note with two new lines, and the first page of the binder: a list of pages and dates.

1. So Leo makes a new rule for the notes.
2. Each page of the binder has a number and a date.
3. Now each note must show the same number and the same date.
4. The first page of the binder is a list: all the pages, with their dates.
5. For each new page, Leo writes the new date into this list.

### 7. Compare the two dates

**Picture:** The note and the list side by side. The two dates differ. The note goes out, page 12 says $60, and a new note comes in.

1. In June, the price goes up again, to sixty dollars, and Leo puts in a new page.
2. Then a guest asks for the price of an extra bed.
3. The receptionist takes the note, and it says: page twelve, first of March.
4. Then she looks at the list, and it says: page twelve, first of June.
5. The two dates are different, so the note is old.
6. She throws it away, reads page twelve, and says: sixty dollars.
7. Then she writes a new note with the new date.

### 8. A note for staff only

**Picture:** A second note with a rule for staff. The guest hears it. Then each note gets a mark: guest or staff.

1. The box also has a note that is only for the staff.
2. It says: after a complaint, staff can give the extra bed for free.
3. One evening, a new receptionist reads this note to a guest.
4. Now this guest complains too, because he wants a free bed.
5. So each note also gets a mark: guest or staff.
6. Each receptionist looks at this mark first, and only then reads the note aloud.

### 9. The same parts in the bot

**Picture:** Left the binder, the box and one note. Right, the same parts of the bot with their names.

1. The support bot has the same parts.
2. The binder is the search index: it holds the text of all the help pages.
3. The box is the cache: the store for finished answers.
4. One note is one stored answer.
5. The date is the version of the help text, for example version one.
6. The mark is the reader: the person who asked, and the role of this person.

### 10. One stored answer

**Picture:** The stored answer of Leo with its four fields. At the right, the index with version 2 of the same text.

1. Look at the answer that the bot stored in the morning.
2. It needs four fields: the question, the answer, the reader and the source.
3. The source is the text about late fees, in version one.
4. But the index has version two, because the company changed this text at noon.
5. So one look at the version shows that the answer is old.
6. This look needs no search and no model.

### 11. Three checks in the code

**Picture:** The lookup function of the cache, a little shorter. One check after the other gets the highlight, with its name at the right.

1. The code does three checks before it uses a stored answer.
2. First, it takes only the answers for this reader.
3. Then it looks for the same question.
4. Last, it looks at each source: the version must be the same, and this reader can still read it.
5. Only after all three checks, the bot uses the stored answer.
6. If one check fails, the bot searches the help pages again.

### 12. The same day, with the checks

**Picture:** The day of Leo as a line: morning, noon, evening. In the evening, the old answer goes out and $30 comes.

1. We ran the same day again, now with the three checks.
2. In the morning, the bot stores its answer: twenty-five dollars, version one.
3. At noon, the help page changes, and the index has version two.
4. In the evening, the bot finds the stored answer, but its version is old.
5. So it removes this answer, searches again, and says: thirty dollars.
6. Leo asks one more time, and now the right answer comes from the store.

### 13. Four traps

**Picture:** A table with four rows: what happened, the bot without the checks, the bot with the checks.

1. Our test has four traps for the bot.
2. One page changed, and one page was deleted.
3. One worker lost the right to read a page for staff.
4. And a customer asked the same question that a worker asked before.
5. Without the checks, the bot gave a wrong answer all four times.
6. With the checks, it used no old answer, and it searched again each time.

### 14. Is it the same question?

**Picture:** The receptionist with a note. Then two pairs of questions on one line, both at 0.77. The strict line stands at 0.9.

1. One check is harder for the bot than for the receptionist.
2. She reads the note, and she sees if it is about another question.
3. The cache only gets a score for two questions, and one point zero means a full match.
4. AutoPay on and AutoPay off: this pair gets zero point seven seven.
5. Late fee and late fee amount: this pair also gets zero point seven seven.
6. The first pair needs two answers, and the second pair needs only one.
7. So be strict: one more search costs little, but a wrong answer costs trust.

### 15. Test your own bot

**Picture:** The note in the middle with its three questions. Then the test for you in three steps.

1. A stored answer is a second copy, and it does not change with the page.
2. So check three things each time: the question, the reader and the page.
3. If your bot stores its answers, make a small test.
4. Ask a question, change the help page, and ask the same question again.
5. If the old answer comes back, your bot needs the three checks.

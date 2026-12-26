# Chunking: storyboard

**Claim:** Cut your pages where a topic ends and give each piece a header, because the search and the model read each piece alone.

**The idea:** Helen repairs the payment app at night, and the bot for the runbooks of her team gives a dangerous answer: the chunk that it got lost the start of a warning. The move to a new flat comes one time, near the start: one room, one box, a full label. After that, the story is only her work: read the chunks, cut at the headings, put a header on each one, clean the folder, and ask again.

| Real thing | In the story |
|---|---|
| One part of a page, under its heading | A room |
| A chunk | A moving box |
| The list of numbers for a chunk | The label on the box |
| The header of a chunk | Two more words on the label: for the bed |

## Where the comparison stops

1. Helen can open a box and look. The bot gets only the chunks that the search picks. Step 6 says it.
2. The runbooks are examples. The five chunks, the three chunks and the four answers of the bot are real: chunkers.py with 30 words and 10 of overlap, nomic-embed-text and qwen3.5:4b on one Mac, one chunk for each answer.
3. The percent numbers come from a study of 2024 by Chroma.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The warning that fell away |  | 44 s |
| 2 | One wrong yes at night |  | 37 s |
| 3 | The bot reads only a piece |  | 30 s |
| 4 | Why do we cut a page? |  | 40 s |
| 5 | One large box, one small bag |  | 35 s |
| 6 | One room, one box, a full label |  | 25 s |
| 7 | From boxes to chunks |  | 34 s |
| 8 | Cut by count |  | 32 s |
| 9 | Read the five chunks |  | 36 s |
| 10 | Cut at the headings |  | 39 s |
| 11 | A header on each chunk |  | 40 s |
| 12 | How large is a good chunk? |  | 46 s |
| 13 | Clean the pages first |  | 41 s |
| 14 | The full job: a better cut |  | 30 s |
| 15 | The full job: ask again |  | 44 s |
| 16 | When to cut, and how |  | 38 s |
| 17 | Dos and don’ts |  | 43 s |
| 18 | The whole picture, and your turn |  | 39 s |

Total: about 11:12.

### 1. The warning that fell away

**Picture:** Helen in her office, and a help page on a board. A small block Script cuts the page into three pieces. The piece with the warning falls to the floor and turns clay, and only the lower piece goes to the help bot: yes, restart the program. Then the name of the topic, and the two pieces are one again, with a header.

1. At night, all payments stop, and a developer asks the help bot: can I restart the program?
2. The help page has the answer, but it is long, so a script cuts it into pieces for the search.
3. One cut goes through a sentence, and its start falls away: the warning to stop the import first.
4. An AI model gets only the lower piece, and it writes: yes, restart the program.
5. It sounds sure, but now customers pay two times, and no error comes.
6. These pieces are called chunks, and to cut a page into them is called chunking.
7. In this video, you see where to cut, what to write on each piece, and how to test it.

### 2. One wrong yes at night

**Picture:** Helen, the alarm, the bot in the team chat with its real answer, and the runbook with the line that the bot did not see.

1. The developer is Helen, and the alarm on her phone says: the payment queue is stuck.
2. The queue is a list of payments that wait, and a program, the worker, sends them.
3. Her team has forty runbooks on GitHub. A runbook is a page that tells how to repair one problem.
4. A bot reads the runbooks, and it tells Helen: yes, you can restart the worker.
5. Helen opens the runbook, and she finds the line that the bot left out: stop the import job first.
6. The import job is another program, and it writes payments into the same queue.

### 3. The bot reads only a piece

**Picture:** The runbook at the left, the piece that the search picked, and the first words of the piece in red.

1. The bot did not read the full runbook.
2. Last week, a script cut each page into pieces. Tonight, a search picked one piece for her.
3. One piece of a page is called a chunk.
4. This chunk starts in the middle of a sentence. Its first words are: job first.
5. Which job? The words, stop the import job, are only in the chunk before.
6. The model reads only this chunk, so it cannot know what to stop.

### 4. Why do we cut a page?

**Picture:** A short text and a long runbook go through the embedding model. Both lists have the same length.

1. So why does a script cut the pages at all?
2. The search compares meanings, and for this it needs numbers.
3. An embedding model does this: it reads a text, and it writes a list of numbers for its meaning.
4. The list has the same length for one line and for twenty pages.
5. So a long page with many topics gets a list that says a little of everything.
6. A question about one command then fits this page weakly.
7. A short chunk with one topic fits much better, so the cut is necessary.
8. But the place of the cut decides if the chunk is good.

### 5. One large box, one small bag

**Picture:** The comparison starts: the old house, one very large box with the label various, and a small bag with the label screws.

1. You know this problem from a move to a new flat.
2. When Helen moved, her nephew took one very large box and put in things from every room.
3. On the label he wrote: various.
4. On the first evening she wanted a cup of tea, but no box said kettle.
5. He also packed a very small bag with six screws, and on it he wrote: screws.
6. Helen held the bag and asked: for which piece of furniture?
7. The large box had too many subjects, and the small bag lost its subject.

### 6. One room, one box, a full label

**Picture:** The same house, now with one box for each room. The bag gets a longer label.

1. Helen packed the other things again, room by room.
2. When a room ended, the box ended too, even if it was not full.
3. The kitchen had too many things for one box, so it got two.
4. On the small bag she wrote a little more: screws, for the bed.
5. Now each box had one subject, and each label made sense alone.

### 7. From boxes to chunks

**Picture:** A table with two columns: at the move, in the software. One row at a time.

1. Now put the software in the place of the boxes.
2. A room is one part of a page, under its heading.
3. A box is a chunk.
4. The label is the list of numbers, because the search compares only this list.
5. The words, for the bed, are one more line in the chunk. It is called the header.
6. One thing is different: Helen can open a box and look.
7. The bot cannot look into the other chunks, because it gets only the ones that the search picks.

### 8. Cut by count

**Picture:** The runbook as a row of ninety-eight words in three colours, and under it the five chunks of the script.

1. The script of the team uses the simplest cut: it counts words.
2. It takes thirty words, then it moves on by twenty and takes thirty again.
3. So ten words come two times, and this is called overlap.
4. A short sentence at the cut is then complete in one of the two chunks.
5. The runbook has ninety-eight words, and the script makes five chunks.
6. This cut works for any text, but it is blind: it does not see where a topic ends.

### 9. Read the five chunks

**Picture:** The terminal with the real chunks of the script. Three of them get a mark: two topics, which job, the night row.

1. Helen prints the five chunks in her terminal, and she reads each one alone.
2. Chunk two has the end of one topic and the start of the next one.
3. Chunk three is the one that the bot got: it says job first, but not which job.
4. Chunk four has the start of a table: who to call, by day and by night.
5. But the cut goes through the table, so the row for the night is missing.
6. Each chunk is real text from the page, but not one of them is safe to use alone.

### 10. Cut at the headings

**Picture:** The Markdown file in the editor with its three headings, and three chunks with one topic each. Under it the tool of LangChain.

1. The runbooks are Markdown files, and in Markdown a heading starts with a number sign.
2. This page has three parts: check the queue, restart the worker, and who to call.
3. One topic ends where the next heading starts, so the new script cuts there.
4. Now the page gives three chunks, and each one has one topic.
5. The warning and the command are in the same chunk, and the table is complete.
6. You do not have to write this cut: LangChain has a tool for it, the Markdown header text splitter.
7. If one part is too long, cut it again inside, by count.

### 11. A header on each chunk

**Picture:** Two runbooks have a part with the same name. Then each chunk gets its header line.

1. The team has another runbook, for the email queue, and it also has a part: restart the worker.
2. With emails, a restart is safe at any time. With payments, it is not.
3. The search and the model read each chunk alone, so they cannot see which queue it is.
4. So the script writes one line on top of each chunk: the name of the page, then the heading.
5. This line is the header: payment queue is stuck, restart the worker.
6. The header goes into the list of numbers, and into the text that the model reads.
7. Now both know which worker this chunk is about.

### 12. How large is a good chunk?

**Picture:** The test by Chroma: what the search found, and how much of it was useful.

1. The three chunks of Helen are short. Is short better?
2. Chroma, a company that makes a database for such searches, measured it.
3. It counted in tokens, and a token is a small piece of a word.
4. With eight hundred tokens in a chunk, the search found eighty-five percent of the needed text.
5. With two hundred tokens, it found eighty-eight percent, so almost the same.
6. But each chunk also brings text that nobody needs, and here the difference is large.
7. Of one hundred tokens from the small chunks, seven were useful.
8. Of one hundred tokens from the large chunks, not even two were useful.
9. So start with about two hundred tokens, and then test other sizes with your own questions.

### 13. Clean the pages first

**Picture:** The folder of runbooks with a copy and an old version, and a table row that turns into a full line.

1. A good cut of an old page is still an old answer.
2. So Helen looks at the folder of forty files. A small script lists the ones that look wrong.
3. One file is almost a copy of another one, so she keeps only one of them.
4. One file has an old year in its name, so she takes it out.
5. The table needs one more repair, because a row makes no sense without its column names.
6. So the new script writes each row as one full line: time, night, team, on call.
7. And text in a picture must become real text, because the script cannot read a picture.

### 14. The full job: a better cut

**Picture:** A list of five questions with an answer and a tick. At the right: the chunk, the headings, the header, the row.

1. Now the full job, in five questions. The first four repair the chunks.
2. Question one: what did the bot read? A chunk that lost the start of the warning.
3. Question two: where does the topic end? At the next heading, so she changes the cut.
4. Question three: does the chunk make sense alone? With the header, it names the queue.
5. Question four: is the table complete? Each row is now one full line, also the row for the night.

### 15. The full job: ask again

**Picture:** The same list. At the right: the script makes new lists, and the bot gives two correct answers.

1. The old lists of numbers belong to the old chunks, so Helen runs the script again.
2. An embedding model makes a new list for each new chunk.
3. Question five: is the answer correct now? She asks the same question.
4. The search picks the chunk with the header: payment queue is stuck, restart the worker.
5. And the bot says: no, you must first stop the import job.
6. She asks one more question, and the old chunks had no answer for it: who can help me at night?
7. Now the bot finds the full line, and it names the team on call.
8. The model is the same and the question is the same. Only the cut is new.

### 16. When to cut, and how

**Picture:** Three questions from top to bottom, and the best choice for each one at the right.

1. Not every bot needs chunks, so ask three questions first.
2. Do all your pages fit into the context, the text that the model can read at one time?
3. If yes, send all the pages with each question, and cut nothing.
4. The company Anthropic says that this works for up to about five hundred pages.
5. Do your pages have headings? Runbooks and help pages have them.
6. If yes, cut at the headings, and put a header on each chunk.
7. Is it text with no parts, for example a long chat?
8. Then cut by count, with a little overlap.

### 17. Dos and don’ts

**Picture:** Two columns: four things to do, three things not to do, each with its reason.

1. A few rules keep your chunks good.
2. Read twenty chunks alone before you trust a cut, because a bad cut gives no error.
3. Put the page name and the heading on each chunk, because this costs nothing.
4. Keep the file name with each chunk, so the bot can show where its answer comes from.
5. Test each new cut with real questions. The lesson Evaluating RAG shows how.
6. Do not copy a chunk size from another team, because your pages are different.
7. Do not cut through a table, because a row without its names says nothing.
8. Do not keep old chunks after a new cut, because the search can still pick them.

### 18. The whole picture, and your turn

**Picture:** The way from the pages to the answer in five pictures. Under it: what the viewer can do today.

1. Look at the whole picture one more time.
2. First clean the pages, then cut them at the headings, and put a header on each chunk.
3. An embedding model makes a list of numbers for each chunk.
4. The search picks the best chunks, and the model reads only these.
5. So each chunk must make sense alone.
6. Now take one page of your own project, and cut it with a script.
7. Print the chunks, read each one alone, and ask: do I know what this is about?
8. If you do not know it, the search does not know it either.

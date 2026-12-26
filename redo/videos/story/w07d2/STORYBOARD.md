# Error analysis: storyboard

**Claim:** Read the bad answers one by one, group them, count them, then repair.

**The idea:** Rosa is the developer of the help bot of an online hat shop. The bot gives wrong answers, and she thinks about a larger model. The shop had a similar problem one time: thirty hats came back. After that comparison, the story is only her work: read thirty records, write one note for each, group and count, open one GitHub issue, repair, count again.

| Real thing | In the story |
|---|---|
| The record of one answer (a trace) | A parcel that came back |
| The first fault, in one note | The note for each hat |
| The failure types | The piles on the table |
| The larger model | Better wool |

## Where the comparison stops

1. A parcel shows its fault at once. In an answer of a bot, a person must read the record from the top to find the first fault. Step 7 shows it.
2. The shop, its hats and its parcels are examples. The answers and the counts come from runs on our computer: ten help texts and thirty questions that we wrote, two local models, faults marked by hand.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The wrong answers pile up |  | 42 s |
| 2 | The issue on GitHub |  | 34 s |
| 3 | A score does not tell you why |  | 28 s |
| 4 | Thirty hats come back |  | 28 s |
| 5 | Piles on the table |  | 31 s |
| 6 | This is error analysis |  | 34 s |
| 7 | The record of one answer |  | 36 s |
| 8 | Read from the top |  | 42 s |
| 9 | One note for each answer |  | 40 s |
| 10 | Thirteen notes, four groups |  | 37 s |
| 11 | One issue for the largest group |  | 31 s |
| 12 | Larger model or better search? |  | 41 s |
| 13 | Repair, then count again |  | 35 s |
| 14 | One dangerous answer |  | 40 s |
| 15 | When to read, and how much |  | 31 s |
| 16 | Dos and don’ts |  | 49 s |
| 17 | The whole picture, and your turn |  | 34 s |

Total: about 10:13.

### 1. The wrong answers pile up

**Picture:** A customer at a car, the phone with the chat, and behind the scene the AI model of the help bot. Wrong answers fall out of the model and pile up. A larger model comes as an idea with a broken line: each answer costs more, and a question mark asks if it helps. Then the name of the topic, the idea goes away, and the pile sorts itself into three stacks, each with its name and its count.

1. A customer writes to your shop: when does my hat get here?
2. Your help bot answers with an AI model, and it says: in fourteen days.
3. It sounds sure, and it is wrong: a hat arrives in one week at most.
4. More customers ask, and the wrong answers pile up.
5. Somebody in your team says: take a larger model. But then each answer costs more.
6. And nobody can say if it helps, because nobody looked at the reason.
7. Error analysis finds the reason: read the wrong answers, group them, and count.
8. In this video, you learn to take notes on each answer, group them, and find the first repair.

### 2. The issue on GitHub

**Picture:** Rosa, the issue on GitHub, the chat in the phone, the help page with the true days, one line of the settings and the larger model with a question mark.

1. Rosa is a developer, and she built the bot of an online shop for hats.
2. This morning, an issue on GitHub says that the bot is wrong, but it does not say why.
3. The help page is right: two days to send a hat, and three to five days in the post.
4. So the right answer is there, and the bot does not give it.
5. In the settings file, one line names the model.
6. Before she pays for a larger one, Rosa must know if it repairs this.

### 3. A score does not tell you why

**Picture:** The wrong answer at the left. At the right a score of one to five, with no line for the real fault. Below: first read, then measure.

1. Some teams start with a score: each answer gets one to five points.
2. This feels like progress, because now they have a number.
3. But look at the answer with the fourteen days.
4. Perhaps it gets two points, and Rosa still does not know what to repair.
5. No line of the score names the real fault: the days are wrong.
6. So read the answers first, and decide later what you measure.

### 4. Thirty hats come back

**Picture:** The room of the shop with its wool, the owner and thirty parcels. At the right the first idea, better wool, and then what the owner does: open each parcel and write one note.

1. Last month, the same shop had a similar problem, but with its hats.
2. Thirty parcels came back, and the owner of the shop wanted to buy better wool.
3. But good wool costs a lot of money, and nobody knew why the hats came back.
4. So the owner did one thing first: open each parcel, and look at the hat.
5. Each hat got one short note: too small, wrong color, or too late.

### 5. Piles on the table

**Picture:** A long table. The hats go onto piles, and each pile gets its name and its number. One small hat stays alone. At the right the size table with one corrected line.

1. Then the owner put the hats with a similar note on the same pile, and counted them.
2. Fourteen were too small, eight had the wrong color, and seven came too late.
3. One baby hat was alone, because it had a loose button.
4. The largest pile showed the reason: the size table of the shop was wrong.
5. The owner corrected one line in it, and that cost no money.
6. With better wool and the old table, the hats come back again.

### 6. This is error analysis

**Picture:** A table with two columns: the shop at the left, the bot at the right. One row for each line.

1. Rosa can do the same with her bot, and this work is called error analysis.
2. Each parcel is one answer of the bot that somebody must open and read.
3. The note is the first fault: the first thing that went wrong in this answer.
4. Each pile is a failure type: one kind of fault that the bot makes.
5. The number on the pile is the count, and it shows Rosa where to start.
6. And the larger model is like the better wool: perhaps useful, but not the first step.

### 7. The record of one answer

**Picture:** The bot from left to right: question, search in ten help texts, model, answer. Below: the record with its three parts, Langfuse, and the file with thirty records.

1. To read an answer, Rosa must know how the bot made it.
2. The shop has ten help texts, for example about delivery, returns and sizes.
3. For each question, a search picks the help text that fits best.
4. Then the model reads this text and writes the answer.
5. The bot saves question, help text and answer together, and this record is called a trace.
6. Rosa keeps her traces in Langfuse, a tool that stores them and shows them.
7. She exports thirty of them to a CSV file, a table that each spreadsheet can open.

### 8. Read from the top

**Picture:** One record from near. The eye goes from the top to the bottom and stops at the help text. At the left the text that was needed, then the note and the mark.

1. Rosa reads the first record from the top, and she stops at the first fault.
2. The question is clear: how long until the hat arrives?
3. But the search picked the text about returns, and not the text about delivery.
4. That is the first fault, so her note says: wrong help text.
5. The fourteen days came after it, because the model never saw the text about delivery.
6. So she writes only the first fault, because its repair often removes the later ones too.
7. She also marks the answer as pass or fail.
8. A score from one to five needs more time, because people disagree about a three or a four.

### 9. One note for each answer

**Picture:** The spreadsheet with real questions. Rosa fills the columns result and note, one row after the other. Below: thirty squares, seventeen green and thirteen red.

1. Rosa opens the file in a spreadsheet, and she adds two columns: result and note.
2. One buyer asks if a hat can go to Canada. The bot says yes, and that is right: a pass.
3. Another buyer needs the hat by Saturday, and today is Wednesday.
4. The bot says yes, but the help text says three to five days in the post.
5. Here the text was right, so her note says: right text, used badly.
6. The next buyer asks for a gift wrap. No help text names it, but the bot invents an answer.
7. She reads all thirty, and she has seventeen passes and thirteen notes.

### 10. Thirteen notes, four groups

**Picture:** The thirteen notes go into four rows with a name, squares and a count. At the right the terminal with the real output of the small count script.

1. Rosa reads her thirteen notes together, and she puts similar notes in one group.
2. In five answers, the search picked the wrong help text.
3. In four answers, no help text names the subject, and the bot invented something.
4. In three answers, the text was right, but the model used it badly.
5. And one answer was dangerous, so it is a group of its own.
6. She writes the name of the group into the file, and a small script counts them.
7. Four to eight groups are enough: with twenty small groups, you do not see what matters.

### 11. One issue for the largest group

**Picture:** The issue on GitHub, line by line: its title with the count, the five questions with the text that came and the text that was needed, and when the work is done.

1. The largest group comes first, so Rosa writes one new issue on GitHub for it.
2. The title names the fault and the count: search picks the wrong help text, five of thirty.
3. Then come the five questions, each with the text that came and the text that the bot needs.
4. The last line says when the work is done: all five questions get the right text.
5. The first issue said only that the bot is bad, but this one says what to repair.

### 12. Larger model or better search?

**Picture:** A table with three rows: the small model, the larger model, the better search. For each one the faults in total and the five of the largest group.

1. Before she repairs the search, Rosa tests her first idea, the larger model.
2. It gets the same questions and the same search, and the faults go from thirteen to ten.
3. But in the largest group all five faults stay, because this model gets the wrong text too.
4. Then she takes the small model again, and she repairs the search.
5. It now brings three help texts and not one, so the right one is more often among them.
6. And each text starts with a question in the words of a buyer, so the search finds it more easily.
7. After this repair, all five questions get the right text.

### 13. Repair, then count again

**Picture:** The new count: twelve faults in three groups, with another group at the top. Then the last row: better search and larger model, six.

1. The five search faults are gone, but the total only goes from thirteen to twelve.
2. With three texts to read, the small model makes new mistakes.
3. So Rosa makes the groups again, and now another one is the largest.
4. In eight answers, the right text is there, but the model uses it badly.
5. For this fault, a larger model is a good idea.
6. With the better search and the larger model together, only six answers have a fault.
7. So repair one group, count again, and then choose the next one.

### 14. One dangerous answer

**Picture:** The chat with the question about the loose buttons and the weak answer. At the right the test in the editor, and the gate before a new version.

1. Go back to the first count: one group had only one answer, so it stood in the last place.
2. A buyer writes: the buttons on the baby hat are loose, what now?
3. The bot says: take the hat off before your baby sleeps.
4. That is not enough: a baby can swallow a button, so the baby must not wear this hat at all.
5. So Rosa does not wait for the count, and she writes a test with this question.
6. The bot must pass it before each new version goes to the buyers.
7. The lesson Building a test set shows how to make such tests.

### 15. When to read, and how much

**Picture:** Three situations from top to bottom, and what to do at the right. Below: thirty, then about one hundred.

1. When do you need error analysis?
2. If the answers are bad and you do not know why, read them.
3. If you change the model, the instructions or the search, read some answers again.
4. If the bot stops with an error message, you do not need it, because the log shows the reason.
5. And how many answers must you read? Start with thirty.
6. If you still find new kinds of fault, read more: often, this needs about one hundred.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. Some rules keep this work useful.
2. Read the answers yourself, or ask a person who knows the right answer.
3. Read some answers at random, and also the longest, the slowest and those with a complaint.
4. Write each note in your own words, because a fixed list hides new faults.
5. Test your repair on new questions too, because the old ones helped you to make it.
6. Do not ask a model to read first: it does not know your shop, and its groups are too general.
7. Do not write two faults in one note, because then you cannot count them.
8. Do not buy a larger model before the count: for Rosa, it did not help the largest group.
9. And do not put a dangerous fault last, only because it is rare.

### 17. The whole picture, and your turn

**Picture:** The loop: read, note, group, count, repair, and back to read. Below: the first three things to do in the own project.

1. Look at the whole work one more time.
2. Rosa reads the record of each answer from the top, and she notes the first fault.
3. She groups the notes, counts each group, and repairs the largest one.
4. Then she reads again, because the next round shows other faults.
5. Now it is your turn: export thirty answers of your own bot.
6. Mark each one as pass or fail, and write the first fault in your own words.
7. Then count, and write one issue for the largest group.

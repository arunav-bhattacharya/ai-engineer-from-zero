# Build: improve your bot: storyboard

**Claim:** Change one piece at a time, and ask the same questions before and after it. Then you know which piece helps.

**The idea:** Olivia is the developer of a help bot. Her new bot has six new pieces, and each one passed its own test, but together they rank the right text lower than the old bot. The comparison comes one time: a cake with three changes on one day. Then she adds one piece at a time, keeps the ones that help, and leaves the new search out. The numbers come from a real run.

| Real thing | In the story |
|---|---|
| The old bot | The old recipe |
| Ten test questions | The same four friends |
| Hit rate and mean reciprocal rank | Their points |
| One new piece | One change in the recipe |
| Six pieces at once | Three changes on one day |

## Where the comparison stops

1. Friends get tired of cake, but a test can run a hundred times.
2. The numbers of the steps 1, 9 and 10 come from one run of the lab on a laptop: 9 help pages, 34 chunks, nomic-embed-text and qwen3.5:4b, ten questions and five follow-ups. The second sorting (rerank) was off. Step 11 uses the nine example questions of the lesson. The three ranks of step 8 are an example.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Better pieces, worse bot |  | 39 s |
| 2 | A pull request with six pieces |  | 32 s |
| 3 | Three changes in one cake |  | 19 s |
| 4 | One change for each cake |  | 21 s |
| 5 | The bot is the cake |  | 25 s |
| 6 | One question goes in |  | 35 s |
| 7 | One gate before, one gate after |  | 33 s |
| 8 | Two numbers for a search |  | 36 s |
| 9 | The full job: both bots, ten questions |  | 33 s |
| 10 | The full job: one piece at a time |  | 35 s |
| 11 | Is the new search bad? |  | 34 s |
| 12 | The full job: numbers in the pull request |  | 27 s |
| 13 | A wrong answer: read the log |  | 33 s |
| 14 | How much do you test? |  | 29 s |
| 15 | Dos and don’ts |  | 30 s |
| 16 | The whole picture, and your turn |  | 32 s |

Total: about 8:12.

### 1. Better pieces, worse bot

**Picture:** Olivia at her desk. In her terminal, the small tests pass, and then the old and the new bot get the same ten questions: 0.90 for the old one, 0.80 for the new one. Behind the scene, the new bot with six switches, all on, and nobody knows which one is the reason. At the title, one after the other goes on, and the bad one is found.

1. Olivia builds a new help bot with six new pieces, and each piece passed its own test.
2. She puts all of them together. Then the old bot and the new bot get the same ten questions.
3. The new bot must win. But it puts the right help text lower in the list, and answers go wrong.
4. Six changes came at the same time, so nobody knows which one is the reason.
5. The way out is one change at a time, with the same questions before and after it.
6. In this video, you compare two bots with two numbers, find the bad change, and read a log.

### 2. A pull request with six pieces

**Picture:** Olivia, the pull request on GitHub with six files, the green tests, and the comment of a teammate.

1. Go back one day. Olivia is a developer, and her team builds the help bot of a bill app.
2. An AI model writes the answers, and a search brings the right texts from the help pages to it.
3. Today she opens a pull request with a rewriter, a filter, a new search, a sorter and two gates.
4. All small tests are green. Then a teammate writes: is this bot better than the old one?
5. Olivia has no answer, because nobody has run the six pieces together.

### 3. Three changes in one cake

**Picture:** Olivia in the kitchen, the flat cake, and the three changes on a card.

1. Olivia knows this trouble from her kitchen.
2. She wanted a better apple cake, so she took new flour, less sugar and more heat.
3. The cake came out flat and dry.
4. She did not know which change spoiled it, because she made all three on one day.

### 4. One change for each cake

**Picture:** Three cakes one after the other, each with one change and the points of four friends.

1. So she went back to the old recipe, and the next cake got only the new flour.
2. The same four friends ate it, and each friend gave it points.
3. The points went up, so the new flour stayed.
4. Then came less sugar, and the points went down, so she dropped this change.

### 5. The bot is the cake

**Picture:** Four rows: the old recipe and the old bot, the friends and the questions, the points and the two numbers, one change and one piece.

1. Olivia now does the same with her bot.
2. The old recipe is the old bot, and she keeps it, so she can compare.
3. The four friends are ten test questions, the same ones for each bot.
4. The points are two numbers, and they come from a small program.
5. And one change in the recipe is one new piece in the bot.

### 6. One question goes in

**Picture:** A question goes through the rewriter, the filter and the search.

1. But first, follow one question through all pieces of the new bot.
2. Helen is a customer, and she asked until when she can pay. Now she types: and on weekends?
3. The rewriter makes a full question from it: what about payment deadlines on weekends?
4. The filter takes away the pages that a customer must not read.
5. Then the new search looks for the same words and for the same meaning, and it brings four texts.
6. The texts come from the pages in small pieces, and such a piece is called a chunk.

### 7. One gate before, one gate after

**Picture:** The first gate, the model, and the second gate. Two questions go through it: one gets an answer, one is refused.

1. Next comes the first gate: does one of these chunks have nearly the same meaning as the question?
2. If not, the bot says that it does not know, and the model does no work.
3. If yes, the sorter, a second model, can sort the chunks again.
4. Then the model writes the answer, and it names the chunks that it used.
5. The second gate checks these names, and a false name stops the answer.
6. At the end, the bot writes one line about this question into a log.

### 8. Two numbers for a search

**Picture:** Three questions with the place of the right text: first, second, and nowhere. The two numbers grow from them.

1. How do you give points to a search? Take three questions, and look at the list for each one.
2. The right text is in first place, then in second place, and the third list does not have it.
3. Number one is the hit rate: how often is the right text in the first four places?
4. Here it is two of three.
5. Number two also looks at the place: first place gives one point, and second place gives a half.
6. The average of these points is the mean reciprocal rank. Here it is one half.

### 9. The full job: both bots, ten questions

**Picture:** The terminal with the real result of the two searches, and two columns: 0.90 and 0.80.

1. Now Olivia writes ten questions, and for each one she notes the page with the answer.
2. A small program gives them to both searches.
3. The hit rate is the same: both searches find the right page for all ten questions.
4. But the second number falls, from zero point nine to zero point eight.
5. For two questions, the right text moved from first place to second place.
6. So the new search did not help with these questions, and the small tests did not show it.

### 10. The full job: one piece at a time

**Picture:** The old bot on its column. One block after the other comes on it, with its test and its result. The new search block goes away again.

1. So Olivia goes back to the old bot, and she adds one piece at a time.
2. The rewriter gets five short questions, as from Helen. Before, four worked, and now all five do.
3. The filter gets a question about a secret code of the staff. The old bot told it to a customer.
4. The new bot does not, so the filter stays.
5. The first gate changes nothing here, because the old bot stops a question about football too.
6. The new search makes the second number smaller, so it stays out for now.

### 11. Is the new search bad?

**Picture:** Two searches and the question about an overdue bill. Then the result of another test: 5 of 8 and 8 of 8.

1. Is the new search a bad search? No, the result depends on your pages and your questions.
2. The lesson has another test, with customers who use other words than the pages.
3. One customer asks about an overdue bill, but the page says late.
4. A search for the same words does not find this page.
5. The new search also looks at the meaning, and it finds the page for eight of eight questions.
6. The search for the same words finds only five. So test with the words of your own customers.

### 12. The full job: numbers in the pull request

**Picture:** The pull request with a table of four changes, their numbers and the approval.

1. Olivia makes the pull request smaller: only the rewriter and the filter go in.
2. She writes the numbers into it: the test, the result before and the result after.
3. Now her teammate can check each change, and approves it.
4. The other four pieces wait for a test that shows what they bring.
5. And the ten questions stay in the project, so the next change gets the same test.

### 13. A wrong answer: read the log

**Picture:** The log of the bot, one line for each question, and four fields with the question that each one answers.

1. Next week, a customer gets a wrong answer. Where does Olivia look first?
2. She looks into the log, because the bot writes one line for each question.
3. First, she compares the question with the rewritten one: did it keep its meaning?
4. Then she reads the chunks: did the right one come back, and did the answer name it?
5. Then she looks at the note: did a gate stop the answer?
6. The last field is the time, so she also sees what each piece costs.

### 14. How much do you test?

**Picture:** Three questions in a column, and the answer to each one at the right.

1. How much test does a change need?
2. For a new color of the chat window, look at it one time, and you are done.
3. A change in the search, the prompt or the model needs your questions, before and after it.
4. If the bot can show private data or move money, add questions that must be refused.
5. And with only ten questions, a difference of one can be luck, so write more of them.

### 15. Dos and don’ts

**Picture:** Two columns: four things to do, and three things not to do.

1. Do keep the old bot, because without it you cannot compare.
2. Do use the same questions before and after each change.
3. Do take real questions from the log, with the words of your customers.
4. Do write the numbers into the pull request.
5. Do not turn on six pieces at the same time.
6. Do not keep a piece only because it was a lot of work.
7. Do not trust a good feeling after three questions.

### 16. The whole picture, and your turn

**Picture:** A circle: one change, the same questions, two numbers, keep or drop. Under it, the table for the own project.

1. So this is the whole picture.
2. You change one piece, and you ask the same questions again.
3. Two numbers show if the change helped, and then you keep it or you drop it.
4. The log brings you the next questions.
5. Now it is your turn.
6. Write ten questions for a bot or a search of your own, with the page that has the answer.
7. Then count: how many right texts are in the first four, and in which place?

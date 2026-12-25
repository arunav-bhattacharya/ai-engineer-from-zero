# Build: improve your bot: storyboard

**Claim:** Run all pieces together, change one thing at a time, and measure old and new with the same questions.

**The idea:** Each piece of the new help bot passed its own test, but nobody ran them together. Two numbers compare the old search and the new one on the same questions. Helen learned the same with a cake: three changes on one day spoiled it, and she did not know which one. So she made one change for each cake, and the same four friends gave points.

| Real thing | In the story |
|---|---|
| The old bot | The old recipe |
| The test questions | The same four friends |
| Hit rate and rank | Their points |
| One new feature | One change in the recipe |
| Three features at once | New flour, less sugar and more heat on one day |

## Where the comparison stops

1. Friends get tired of cake, but a test can run a hundred times. Step 11 says it.
2. The gates and the log have no partner in the kitchen. Steps 6, 15 and 16 show them flat.
3. The numbers of keyword and hybrid search come from the nine example questions of the lesson. The three ranks of step 7 are an example.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Each piece passed its own test | Flat | 24 s |
| 2 | Is the new bot better? | Flat | 11 s |
| 3 | A line of good stations | 3D | 19 s |
| 4 | One program calls all the pieces | Flat | 24 s |
| 5 | One question goes in | Flat | 16 s |
| 6 | One gate before, one gate after | Flat | 36 s |
| 7 | Two numbers for a search | Flat | 30 s |
| 8 | Three changes at once | Flat | 28 s |
| 9 | Three changes in one cake | 3D and flat | 23 s |
| 10 | One change for each cake | 3D and flat | 20 s |
| 11 | The bot is the cake | 3D and flat | 23 s |
| 12 | The user has other words | Flat | 21 s |
| 13 | Five of eight, eight of eight | Flat | 19 s |
| 14 | A wrong answer in both | Flat | 16 s |
| 15 | One line for each turn | Flat | 24 s |
| 16 | Where to start with a wrong answer | Flat | 23 s |
| 17 | Measure both bots | Flat and 3D | 29 s |

Total: about 6:28.

### 1. Each piece passed its own test

**Picture:** Helen and the help bot; the pieces come with a tick; the old bot at the end

1. Helen asks your new help bot a question.
2. You built this bot piece by piece: a better search, a rewriter for short questions, a filter for private pages, and more.
3. Each piece passed its own test.
4. But Helen never meets one piece.
5. She meets the whole bot, and nobody has run the pieces together.
6. You also have the old bot, which is simpler.

### 2. Is the new bot better?

**Picture:** The old bot and the new bot side by side with one open question

1. So how do you know that the new bot is better than the old one?
2. Keep that question in mind.
3. A good feeling is not an answer.

### 3. A line of good stations

**Picture:** A factory line with three stations; the second one gets a bent part

1. Think of a factory line where each station passed its own test.
2. The product can still be bad at the end, because one station changes what the next one gets.
3. Your bot is like that.
4. If the rewriter changes the meaning of a question, the search looks for the wrong thing.

### 4. One program calls all the pieces

**Picture:** The files at the left go into one new program; the old bot stays beside it

1. So you write one new program that calls all the pieces in order.
2. The index and the first search stay as they were.
3. You do not build the index again, unless a page changes.
4. Keep the old bot also, under another name.
5. You need it to compare the answers.
6. Good pieces do not prove a good bot.
7. Run them together.

### 5. One question goes in

**Picture:** The short question, the complete question, then the pages that Helen can read

1. Follow one question of Helen through the bot.
2. She types a short follow-up question.
3. First, the rewriter makes a complete question from it.
4. Then a filter keeps only the pages that she is allowed to read, and the search ranks them.

### 6. One gate before, one gate after

**Picture:** A path with gate one, the optional sorting, the model, gate two and the log

1. Now comes the first gate.
2. If nothing is similar enough to her question, the bot refuses here, and it writes no answer.
3. If something is, a second model can sort the results again.
4. This step is optional.
5. Then the model writes the answer, and it names the chunks that it used.
6. A chunk is a short piece of a page.
7. The second gate checks those names.
8. If they are bad, the bot refuses.
9. At the end, the bot writes the turn into a log.
10. One gate stands before the answer, and one stands after it.

### 7. Two numbers for a search

**Picture:** Three questions with their first four results; the share and the average grow below

1. Is the new bot better?
2. Give the old search and the new search the same questions, and compare two numbers.
3. The first number is the hit rate.
4. It is the share of questions where the right page is in the top four.
5. The second number tells you how high the right text stands in the list.
6. The first place counts one, the second place counts a half, and a miss counts zero.
7. The average of these is called the mean reciprocal rank.

### 8. Three changes at once

**Picture:** Three switches go on, the answers get worse, the cause is hidden

1. Now you turn on three new features at once, and the answers get worse.
2. Pause, and make a guess.
3. Which feature is the cause?
4. You cannot know.
5. Three changes at once hide the cause.
6. So add one feature, measure, and then add the next.
7. The test on the page has only six questions, so a difference of one question can be luck.
8. Keep only the features that move the numbers.

### 9. Three changes in one cake

**Picture:** Helen in her kitchen with the oven; the recipe with three changes; the flat cake

1. Helen had the same trouble with her apple cake.
2. She wanted a better cake, so she took new flour, less sugar and more heat.
3. The cake came out flat and dry.
4. She did not know which change spoiled it, because she made all three on one day.
5. So she went back to her old recipe, and she kept that card on the table.

### 10. One change for each cake

**Picture:** The table with friends; a row for each cake with its points

1. The next cake got only the new flour.
2. The same four friends ate it, and each friend gave it points.
3. The points went up, so the new flour stayed.
4. The next cake got less sugar, the points went down, and Helen dropped that change.
5. Now she knew the effect of each change.

### 11. The bot is the cake

**Picture:** Each object of the kitchen gets its real part

1. Your bot needs the same careful work.
2. The old recipe is your old bot.
3. The four friends are your test questions, the same ones each time.
4. Their points are the hit rate and the rank.
5. And one change in the recipe is one new feature.
6. Friends get tired of cake, but a test can run a hundred times.

### 12. The user has other words

**Picture:** The question with overdue, the page with late; keyword search finds nothing

1. Is the more complex search worth it?
2. Keyword search finds the same words.
3. Hybrid search does this too, but it also searches by meaning.
4. Helen asks about an overdue bill, but the pages say late.
5. Keyword search finds nothing.
6. The bot says that it does not know, although the answer is on a page.

### 13. Five of eight, eight of eight

**Picture:** Two rows of eight squares, one for each question with an answer

1. The lesson tests both with nine questions, and eight of them have an answer.
2. Keyword search finds the right page for five of the eight.
3. Hybrid search finds it for all eight.
4. In this small test, a list of similar words, made by hand, takes the place of a real model.

### 14. A wrong answer in both

**Picture:** The question about crypto lands on the page with the word pay

1. But hybrid search does not solve everything.
2. Both searches give a wrong answer about crypto, because the word pay is on another page.
3. A minimum score can stop that.
4. Hybrid search wins where the user and the pages use different words.

### 15. One line for each turn

**Picture:** The log line, field by field, with the question that each field answers

1. Tomorrow, Helen gets a wrong answer.
2. How do you find the reason?
3. You read the log.
4. The bot writes one line for each turn, and each field answers one question.
5. What did the search really get, after the rewrite?
6. Which chunks came back, and which ones did the answer name?
7. Which gate refused?
8. How many seconds did it take?

### 16. Where to start with a wrong answer

**Picture:** Three checks in order, then the seconds with and without the sorting

1. Start with the rewrite.
2. If it kept the meaning, check the chunks.
3. If the right chunk came back and a gate refused, check your minimum score.
4. The log also shows the price of a feature.
5. Run the same question with the extra sorting and without it, and compare the seconds.
6. Keep the log, because your next test questions come from it.

### 17. Measure both bots

**Picture:** Helen, the two bots with their numbers, the task

1. You know that the new bot is better only when you measure both bots on the same questions.
2. Run the pieces together, not only alone.
3. Add one feature at a time, and keep only what moves the numbers.
4. When an answer is wrong, read its line in the log, and start with the rewrite.
5. Now go to the task on the page.
6. Write ten questions of your own, and note the numbers of the old search and the new one.

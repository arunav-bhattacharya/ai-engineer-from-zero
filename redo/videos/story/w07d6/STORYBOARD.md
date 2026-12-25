# Evaluating RAG: storyboard

**Claim:** Score the search and the answer apart, because one total score cannot tell you which of the two to repair.

**The idea:** The help bot tells Jack thirty days, but the help page says sixty. Is the search bad, or the model? In his youth group, one person packs the bag for the tent, and another one builds it. The tent falls down, and Jack wants to train the builder. But first he compares the bag with the parts list, and the ropes are not in it.

| Real thing | In the story |
|---|---|
| The question | The order: the large tent |
| The help pages | The store room |
| The search | The person who packs the bag |
| The texts in the prompt | The bag |
| The model | The person who builds the tent |
| The answer | The tent |
| The texts that a question needs, written down before | The parts list of the tent |
| A right answer from memory | Stones in place of the pegs |

## Where the comparison stops

1. The packer can learn from the parts list. A search never sees the list of right texts: you use it only to check.
2. The bag has all the parts of one tent. The place of a text in the list (first or fourth) has no partner in the bag, so the video leaves this score out.
3. The question of Jack, its four texts and the wrong answer are the worked example of the lesson, not a count of many runs. The counts for the bag are the story.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Thirty days or sixty? | Software | 28 s |
| 2 | Two halves | Flat | 25 s |
| 3 | The tent falls down | Camp | 25 s |
| 4 | The bag and the list | Camp | 27 s |
| 5 | The same two jobs | Both | 26 s |
| 6 | Two scores for the bag | Camp | 29 s |
| 7 | Jack's question in numbers | Software | 29 s |
| 8 | A score for the answer | Software | 30 s |
| 9 | Stones in place of pegs | Camp | 29 s |
| 10 | Four cases | Both | 31 s |
| 11 | Faithful, but wrong | Software | 29 s |
| 12 | After the repair | Software | 25 s |
| 13 | A question with no answer | Both | 35 s |
| 14 | Try it | Both | 25 s |

Total: about 6:32.

### 1. Thirty days or sixty?

**Picture:** Jack with his phone. His question in the chat, with two parts. The answer: up to $10,000, up to 30 days ahead. At the right the help page: 60 days. Then three tools with a question mark: prompt, model, search.

1. Jack wants to plan the payments for the summer camp of his youth group.
2. He asks a bot: how far ahead can I plan a payment, and how much can I pay at once?
3. The bot says: ten thousand dollars, and thirty days ahead.
4. The first part is right, but the help page says sixty days.
5. So what do you repair in this bot?
6. Do you write a new prompt, take a larger model, or change the search?

### 2. Two halves

**Picture:** The bot opens. At the left the search, at the right the model, and four texts between them. A red mark goes first to one half, then to the other. Above them one total score that shows only: worse.

1. A bot like this has two halves.
2. First, a search picks four short texts from the help pages.
3. Then a model reads these four texts, and it writes the answer.
4. Each half can fail: the search misses a text, or the model uses a good text badly.
5. If you look only at the answer, you know that something is wrong.
6. But you do not know where.

### 3. The tent falls down

**Picture:** A meadow with a tent that hangs to one side. The person who built it stands beside it. Jack comes with a book: how to build a tent. Behind them the store room.

1. Jack knows this from the practice days of his group.
2. One person goes to the store room, and packs a bag for the large tent.
3. Another person gets the bag, and builds the tent on the meadow.
4. Today the tent stands badly, and after some minutes it falls down.
5. Jack wants to show the builder how to do it better.
6. But first, he looks into the bag.

### 4. The bag and the list

**Picture:** The open bag, and its parts on the grass. The parts list of the tent in the hand of Jack: poles, cloth, pegs, ropes. Three get a green mark. The ropes get a red one.

1. The maker of the tent gives a list of its parts, and Jack has this list.
2. The tent needs poles, a cloth, pegs and ropes.
3. Jack compares the bag with the list.
4. The poles, the cloth and the pegs are there, but the ropes are not.
5. It was the first tent of this builder, so nobody noticed it.
6. More practice for the builder does not help. The repair is in the store room.

### 5. The same two jobs

**Picture:** Above: the store room, the packer, the bag, the builder, the tent. Below in the same places: help pages, search, four texts, model, answer. Last, the parts list and the list of right texts.

1. The bot has the same two jobs.
2. The store room is the help pages, and the search is the person who packs.
3. The bag is the prompt: the text that the model gets, with the four texts in it.
4. The builder is the model, and the tent is the answer.
5. And the parts list? You must write it yourself.
6. For each test question, a person writes down which texts it needs.

### 6. Two scores for the bag

**Picture:** The bag again. A count: 3 of 4 parts of the list. Then a football and an old radio come out. A second count: 3 of 5 things in the bag are useful.

1. Now give the bag its own score.
2. The tent needs four parts, and three of them are in the bag.
3. This share is the recall: how much of what you need is there.
4. In the bag are also a football and an old radio, and nobody needs them for a tent.
5. So three of five things are useful, and this share is the precision.
6. Extra things are not free: they take room, and the builder must look through them.

### 7. Jack's question in numbers

**Picture:** The four real texts of the example in a list: Limits, Editing or cancelling, Duplicate check, Same-day posting. The first is green. A fifth card outside of the list: Scheduling ahead. Recall 1/2, precision 1/4.

1. The question of Jack needs two texts.
2. One is about the limits, and one is about payments in the future.
3. The search brought four texts, and only the text about the limits is right.
4. So the recall is one of two, and the precision is one of four.
5. The text with the sixty days was not there, so the model never saw it.
6. This check needs no person and no chat model. Code compares the names of the texts.

### 8. A score for the answer

**Picture:** The answer comes apart into two cards: up to $10,000, and up to 30 days ahead. Each card looks for its place in the four texts. One finds it, one does not. Faithfulness 1/2.

1. The second half gets its own score too.
2. Cut the answer into its claims, and look for each one in the texts.
3. Ten thousand dollars for one payment: this is in the text about the limits.
4. Thirty days ahead: this is in none of the four texts.
5. So one of two claims has a source.
6. This score is called faithfulness: the answer is true to its texts.
7. The model did not find the number, so it wrote one that sounds right.

### 9. Stones in place of pegs

**Picture:** Another day. A bag with no pegs. The tent stands, and large stones hold its cloth. Then wind and rain at night. Beside it a right answer with no text behind it.

1. One case is strange: a part is not in the bag, but the tent stands.
2. The pegs are missing, and the builder took stones from the meadow.
3. Today this works, but in a storm it does not.
4. A model can do the same.
5. The right text is not there, but the model knows the answer from its training.
6. Then the company changes the rule, and the answer is suddenly old.
7. So a right answer can hide a bad search.

### 10. Four cases

**Picture:** A table with two rows and two columns: bag good or bad, tent good or bad. Each field gets a small picture and what to do.

1. So ask two things: were the right texts there, and was the answer right? This gives four cases.
2. A good bag and a bad tent: repair the prompt, or try a stronger model.
3. A bad bag and a bad tent: repair the search first.
4. A bad bag and a good tent: this was luck, so repair the search too.
5. Both are good: keep this question, and ask it again after each change.
6. Jack's question had a bad bag and a bad tent, so a new prompt does not help.

### 11. Faithful, but wrong

**Picture:** Two real help texts: late payment $30, returned payment $25. The question asks for the first, the answer gives the second.

1. One mistake hides from faithfulness.
2. The help pages have two fees: thirty dollars for a late payment, twenty-five for a returned one.
3. Say that Jack asks about the late payment, and the bot says twenty-five.
4. The number is in the texts, so the answer is faithful, but it is the wrong fee.
5. Every word has a source, but it answers a different question.
6. So also write down the fact that each answer must have, and let code look for it.

### 12. After the repair

**Picture:** The list of texts again. The card Scheduling ahead comes in at place two. The answer changes from 30 to 60. Both scores go to full. The prompt has a small lock.

1. Back to the question of Jack.
2. In our example, somebody repairs the search, and nobody touches the prompt.
3. Now the text about payments in the future comes at place two.
4. The model reads it, and it says sixty days.
5. The recall is two of two, and each claim has a source.
6. The question stays in the test, so that this mistake cannot come back in silence.

### 13. A question with no answer

**Picture:** The bot with a question about the weather, and four weak texts. Beside it the bag, and it must stay empty. A line for the similarity moves up and down, with two counts beside it.

1. Some questions have no answer in your pages.
2. Somebody asks the bot about the weather, and no help text fits. The bag must stay empty.
3. But a search always finds something that is a little similar.
4. So you set a line: a text that is not similar enough does not go to the model.
5. If this line is too high, real questions get no text.
6. If it is too low, weak texts go through, and the model can answer from them.
7. So count the real questions that get a right text, and the strange ones that get no text.

### 14. Try it

**Picture:** A sheet with twenty lines: question, texts that it needs, fact that it needs. Two columns fill, bag and tent. At the left the tent stands, and the ropes are tight.

1. Write down twenty questions that your users ask.
2. For each one, write down the texts that it needs, and the fact that the answer must have.
3. First run only the search, and count the right texts.
4. Then run the full bot, and check the answers.
5. Put the two results side by side, and begin with the search.
6. Look into the bag before you blame the builder.

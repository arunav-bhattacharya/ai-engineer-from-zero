# Next-token prediction and temperature: storyboard

**Claim:** A model picks each token by weighted chance. The temperature changes the odds, and also at zero the same answer is not a promise.

**The idea:** A guest comes to Emma's café each day. He likes the soup best, but he also takes other dishes, so Emma knows his taste and still cannot say what he orders today. On a short work break he nearly always takes the soup, and on a free day he tries more. One day the soup and the pie are nearly equal for him, a pie for another table goes past, and he orders the pie. A model picks its next token in the same way: by chance, with a temperature, and not always the same at zero.

| Real thing | In the story |
|---|---|
| The model | The guest |
| The tokens that can come next | The dishes on the menu |
| The chance of each token | How often he takes each dish |
| The pick | The dish that he orders today |
| The temperature | The time that he has: a short break or a free day |
| The questions of other people in the batch | The pie for another table that goes past him |
| Code that expects the same text | Emma, who fills the bowl before he orders |

## Where the comparison stops

1. The guest has a reason for his choice. The pick of a token has no reason: it is a random number and a list of chances. Step 4 says it.
2. All chances and counts of tokens are measured with a small model on a laptop (qwen3.5:4b). The other dials (top-p, top-k, penalties) were off, so only the temperature changed. Step 9 explains top-p with the measured chances: its p of 70% is an example, not a run.
3. The scores of step 8 are calculated from the measured chances. A score has no fixed zero, so only the gaps count. The picture says so.
4. The laptop had no other users, and still its numbers moved a little (steps 10 and 12). Step 13 gives the main cause on a large server: the batch.
5. The orders of the guest are part of the story, not a measurement.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Two boards, two lines | Software | 30 s |
| 2 | A guest who likes the soup | Café | 24 s |
| 3 | A menu of tokens | Both | 32 s |
| 4 | One random pick | Software | 32 s |
| 5 | One word changes the rest | Software | 27 s |
| 6 | A short break, a free day | Café | 26 s |
| 7 | The name of this setting | Software | 27 s |
| 8 | What the number does | Software | 31 s |
| 9 | A small group: top-p | Software | 39 s |
| 10 | At zero, the best token wins | Software | 30 s |
| 11 | A pie for another table | Café | 25 s |
| 12 | Two tokens, nearly equal | Software | 27 s |
| 13 | Why do the numbers move? | Software | 38 s |
| 14 | Where can you set it? | Software | 33 s |
| 15 | Keep the answer that you like | Both | 31 s |

Total: about 7:32.

### 1. Two boards, two lines

**Picture:** Emma at her laptop, the chat window, and two menu boards at the right. The Friday line goes onto the first board. The Monday line comes, and it is different. A question mark stays on the second board.

1. Emma has a café with two menu boards: one at the door, and one at the counter.
2. On Friday, she asks the chat app on her laptop for one short line about her tomato soup.
3. She likes the answer, and she writes it on the first board.
4. On Monday, she asks the same question again, for the second board.
5. She did not change one word, but now the answer is a different line.
6. Why does the same question not give the same answer?

### 2. A guest who likes the soup

**Picture:** The café with Emma and one guest at his table. At the right the menu with four dishes. His last ten orders come in as small marks: five soups, two pastas, two salads, one pie.

1. One guest comes to Emma's café each day, and he always sits at the same table.
2. The menu has four dishes: soup, pasta, salad and pie.
3. He likes the soup best, so in ten visits he orders it five times.
4. But he also takes the pasta, the salad, and one time the pie.
5. Emma knows his taste well, and she still cannot say what he orders today.

### 3. A menu of tokens

**Picture:** The guest at his table stays at the left, and the name card says: Model = guest. At the right the bars of the tokens grow, one at each word: Start 37%, Fresh 20%, Today 14%, Warm 6.5%, all others 22%.

1. The app uses a model, the part that writes the answer, and the model is like this guest.
2. Its menu is a long list of tokens: small pieces of text. Many of them are full words.
3. The model reads Emma's question, and it gives each token a chance to come first.
4. With the small model on her laptop, the word Start gets thirty-seven percent.
5. Fresh gets twenty, Today gets fourteen, and Warm gets six and a half.
6. All the other tokens share the rest, and most of them get almost nothing.

### 4. One random pick

**Picture:** The bars become one long line, divided by chance. A pointer with a random number comes down: on Friday into the part of Start, on Monday into the part of Fresh.

1. Now the app picks one of these tokens, and it picks by chance.
2. Put the chances on one line: Start gets the longest part, and Warm gets a short part.
3. Then the computer takes a random number, and this number points to one place on the line.
4. On Friday it points to the part of Start, so the first word is Start.
5. On Monday it points to the part of Fresh, so the first word is Fresh.
6. The guest has a reason for his choice, but this pick has no reason.

### 5. One word changes the rest

**Picture:** Two rows of token cards, Friday and Monday, that go two ways from one question. Under the second token its real chance: your 91%, roasted less than 1%. At the right the count: 20 tries, 19 different lines.

1. Then the model reads the text again, with the new word in it, and it gives new chances.
2. After Start, the word your gets ninety-one percent.
3. After Fresh, the word tomato gets forty-six percent, and roasted gets less than one.
4. But a small chance can win too, and on Monday the pick is roasted.
5. So the two lines go two different ways, token after token.
6. Twenty tries of the same question gave nineteen different lines.

### 6. A short break, a free day

**Picture:** The café again. At the right a sheet with two parts: ten orders on work days, nine of them soup, and ten orders on free days, with all four dishes.

1. The guest does not choose in the same way each day.
2. On a work day his break is short, and he has no time for a bad lunch.
3. So he takes the soup, nine times out of ten.
4. On a free day he has time, and he likes to try things, so he often takes another dish.
5. The menu is the same, and his taste is the same. Only the time is different.

### 7. The name of this setting

**Picture:** A slider with the name temperature. Three groups of bars, one for each value: 0.2, 1 and 1.5. The counts are real: Start 96, 40 and 18 times in 100 tries. At the end three strange words from the run at 1.5.

1. The app has a number for this, and its name is temperature.
2. A low temperature is like the short break: Start comes ninety-six times in one hundred tries.
3. At temperature one, the chances stay as the model gave them, and Start comes forty times.
4. A high temperature is like the free day: Start comes only eighteen times.
5. Then the other tokens win more often, and some of them do not fit a menu at all.

### 8. What the number does

**Picture:** A small table: the scores of Start and Fresh and the gap between them. Then the same scores divided by 0.2, and divided by 1.5. The gap grows from 0.6 to 3, and shrinks to 0.4.

1. How can one number do this?
2. The model first gives each token a score, and a better token gets a higher score.
3. The app divides each score by the temperature, and then it turns the results into chances.
4. Start has the score four, and Fresh has three point four, so the gap is small.
5. Divide by zero point two, and the gap is five times larger: Start wins nearly each time.
6. Divide by one point five, and the gap is smaller, so the other tokens win more often.

### 9. A small group: top-p

**Picture:** The chances of the first word with their sum, row by row. A line under the third row, where the sum reaches 70%. At the right the small group of three, and a group with one word.

1. Another number, top-p, can keep the strange words out.
2. The app puts the tokens in order, the best one first, and it adds their chances.
3. When the sum reaches the number p, it stops.
4. With p at seventy percent, Start, Fresh and Today are enough: their sum is seventy-one.
5. So the app picks one of these three, and all the other tokens are out.
6. After Start, the word your has ninety-one percent, so this group has only one word.
7. A sure model gets a small group, and a model that is not sure gets a large group.
8. Change the temperature or top-p, but do not change the two together.

### 10. At zero, the best token wins

**Picture:** The slider at zero. The same line, 24 marks. At the right the bars of Start and Fresh with a small band where the chance of Start moved: from 34% to 37%.

1. Emma wants the same line two times, so she sets the temperature to zero.
2. Now the app makes no random pick. It always takes the token with the best chance.
3. On her laptop, the same line came twenty-four times out of twenty-four.
4. But look at the chance of Start: it moved between thirty-four and thirty-seven percent.
5. The question was the same each time, and still the numbers moved a little.
6. Start is far in front of Fresh, so this small move changes nothing.

### 11. A pie for another table

**Picture:** The café on a work day. Emma fills a bowl. At the right two bars: how much he likes the soup and the pie today, nearly equal. The waiter walks past him with a pie, the second bar gets a little longer, and he orders the pie.

1. Today the guest has only a short break, so Emma is sure that he takes the soup.
2. She fills a bowl before he orders.
3. But today he likes the soup and the pie nearly the same.
4. A waiter carries a fresh pie to another table, and it goes past him.
5. He smells it, and he orders the pie.
6. Now Emma holds a bowl of soup that nobody ordered.

### 12. Two tokens, nearly equal

**Picture:** The start of the long text in grey. Then the two tokens like and and, with their chances: 38% and 33% in thirteen runs, 36% and 36% in seven runs. The text divides into two ways, and at the end five sheets.

1. The same thing happens to the model.
2. Emma asks for a longer text about her soup, and the temperature stays at zero.
3. In twenty tries, the first thirty-three tokens were always the same.
4. At the next place, two tokens were nearly equal, and the small move was enough.
5. Thirteen times the first one won, and seven times the second one won.
6. After that the texts went different ways, and Emma had five different texts.

### 13. Why do the numbers move?

**Picture:** A server with a group of questions: one from Emma, and others from other people. Then a code panel: three numbers added in two orders, and two results. Then the small pie next to the question of another person, and the count 1,000 runs, 80 answers.

1. On Emma's laptop, the numbers moved most often right after another question.
2. A large chat app runs on a server, and this server works for many people at the same time.
3. It puts their questions into one group, a batch, and the size of this batch changes all the time.
4. The size changes the order of many small sums, and a computer rounds each result.
5. Add three numbers in a different order, and the last digit can change.
6. So the question of another person is like the pie for another table. It can change your answer.
7. One team ran one question one thousand times at zero, and got eighty different answers.

### 14. Where can you set it?

**Picture:** A table that fills with the voice: a model on your own computer, the newest Claude models, the newest Gemini models, and what each one does with a temperature. Below it the effort, and then the way for the tone: the question.

1. Not each model takes a temperature from you.
2. A model on your own computer takes it.
3. The newest Claude models refuse it with an error.
4. The newest Gemini models ignore it.
5. The same is true for top-p, so send these numbers only to a model that takes them.
6. The newest Claude models have another setting, the effort: how hard the model works on an answer.
7. The effort does not change how random the answer is.
8. So write the tone and the length that you want into your question.

### 15. Keep the answer that you like

**Picture:** Emma with the two boards, and now both have the Friday line. At the right a list for the viewer: save the answer, check the meaning. Then the guest and the line with the parts one more time, and one thing to do.

1. Now Emma keeps the line from Friday, and she copies it onto the second board.
2. Do the same in your code: save each answer that you need again.
3. And a test must check the meaning of an answer, not the exact words.
4. Remember the guest and his menu: the model gives chances, and the app picks one token by chance.
5. The temperature changes these chances, and zero is not a promise.
6. Ask your chat app one question two times, and find the first word that is different.

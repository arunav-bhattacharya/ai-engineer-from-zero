# Next-token prediction and temperature: storyboard

**Claim:** The model gives each token a chance, and the app picks one. So test the facts of an answer, not its exact words.

**The idea:** A test of the menu app is green on one run and red on the next, and nobody changed the code. The café guest comes one time: he likes the soup best, and still he sometimes orders another dish. After that, the story is only the work of Emma, a developer: she looks at the chances of the tokens, sets the temperature, finds that zero is no promise, and repairs the test.

| Real thing | In the story |
|---|---|
| The model | The guest |
| The tokens | The dishes on the menu |
| The chance of a token | How much he likes a dish |
| The pick | His order today |
| The temperature | The time that he has |

## Where the comparison stops

1. The café is in steps 3 and 4. All other steps show software.
2. The guest has a reason for his choice. The pick of a token is a random number and a list of chances: step 6.
3. All chances and counts of tokens are real runs of qwen3.5:4b on a laptop, with top-p and top-k off. The two random numbers of step 6 and the pull request are examples.
4. The scores of step 9 are calculated from the measured chances. Only the gaps between them count.
5. The step with the thousand runs is from Thinking Machines, 2025 (Qwen3-235B).
6. Top-p, logprobs and stop sequences are on the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Same question, another answer |  | 43 s |
| 2 | Green yesterday, red today |  | 27 s |
| 3 | A test for the exact words |  | 30 s |
| 4 | A guest who likes the soup |  | 35 s |
| 5 | The same in the app |  | 30 s |
| 6 | Chances for the first word |  | 32 s |
| 7 | One random pick |  | 33 s |
| 8 | One word changes the rest |  | 30 s |
| 9 | The number that Emma can set |  | 29 s |
| 10 | What the number does |  | 36 s |
| 11 | Zero gives the best token |  | 33 s |
| 12 | Two tokens, nearly equal |  | 34 s |
| 13 | Why do the numbers move? |  | 41 s |
| 14 | A test that checks the facts |  | 42 s |
| 15 | Which models take the number? |  | 31 s |
| 16 | Which way for your job? |  | 34 s |
| 17 | Dos and don’ts |  | 39 s |
| 18 | The whole picture, and your turn |  | 30 s |

Total: about 10:08.

### 1. Same question, another answer

**Picture:** Emma at her desk. In her terminal, the test of the menu app passes yesterday and fails today, and git diff shows no change. Behind the scene, a wheel with words: yesterday it stops at Start, today at Fresh. Then the name of the topic, and a slider for the temperature: at High, the unlikely words get larger pieces.

1. Your app asks an AI model for one line about tomato soup, and you like the answer.
2. The next day it asks exactly the same question, and a different line comes back.
3. You changed nothing, but now your test is red, and nobody can release the app.
4. This is normal for a model: it spins a wheel for each word, and likely words get more space.
5. This is next-token prediction: a token is a word or a part of it, and chance picks each one.
6. One setting, the temperature, says how often an unlikely word can win.
7. In this video, you see how the wheel works, what temperature does, and how to test such an app.

### 2. Green yesterday, red today

**Picture:** The menu app on a phone, a form with one field. Emma at her laptop beside a pull request on GitHub. Yesterday the test was green, and today it is red. The list of changed files is empty.

1. Emma is a developer, and her app writes one line for the menu board of a café.
2. The owner types what is in the kitchen, and a language model writes the line.
3. Yesterday, all tests of the app were green on GitHub.
4. Today one test is red, and Emma did not change the code.
5. The model and the question are the same too, so she opens this test.

### 3. A test for the exact words

**Picture:** The editor with the test: it compares with one saved line. Under it the saved line and the new line. Then twenty tries, nineteen different lines.

1. Emma opens the test, and it is short.
2. It asks for a line about tomato soup, and it compares the answer with a saved line.
3. The saved line starts with the word Start, and the new line starts with Fresh.
4. She asks the same question twenty times in her terminal.
5. She gets nineteen different lines, so this test must fail nearly each time.
6. To repair it, Emma must know how a model chooses its words.

### 4. A guest who likes the soup

**Picture:** 3D, the only step with the café: one guest, four dishes. His last ten visits, then a short break and a free day.

1. A model chooses a bit like a guest in a café, so look at one guest who comes each day.
2. He likes the soup best, but in ten visits he orders it only five times.
3. The other times he takes the pasta, the salad or the pie.
4. On a work day his break is short, so he takes the soup nine times out of ten.
5. On a free day he has time, and he tries the other dishes more often.
6. His taste is the same, and only the time is different.

### 5. The same in the app

**Picture:** A table that fills row by row: guest and model, dishes and tokens, taste and chance, order and pick, free time and temperature.

1. A model writes in the same way, so give each part its place.
2. The guest is the model.
3. The dishes are tokens: small pieces of text, and many of them are full words.
4. How much he likes a dish is the chance of a token.
5. His order is the pick: one token out of many.
6. And his free time is a setting with the name temperature.
7. From here on, look only at the app.

### 6. Chances for the first word

**Picture:** At the left the question goes into the model. At the right the bars of the tokens grow one by one: Start 37%, Fresh 20%, Today 14%, Warm 6.5%, all others 22%.

1. Emma runs the model on her laptop with Ollama, a program for open models.
2. The app sends the question, but the model does not write a full sentence at once.
3. It has a long list of tokens, and it gives each one a chance to come first.
4. Here the word Start gets thirty-seven percent.
5. Fresh gets twenty, Today gets fourteen, and Warm gets six and a half.
6. All the other tokens share the rest, and most of them get almost nothing.

### 7. One random pick

**Picture:** The bars become one long line, divided by chance. A random number points into the part of Start, and the next one into the part of Fresh.

1. Now Ollama must pick one of these tokens, and it picks by chance.
2. Put the chances side by side in one bar: Start gets a long part, and Warm gets a short part.
3. Then Ollama takes a random number, and this number points to one place on the bar.
4. Yesterday it pointed to the part of Start, so the first word was Start.
5. Today it points to the part of Fresh, so the first word is Fresh.
6. This random pick has a name: sampling.

### 8. One word changes the rest

**Picture:** Two rows of token cards that go two ways from one question. Under the second token its real chance: your 91%, roasted less than 1%.

1. Then the model reads the text again, with the new word in it, and it gives new chances.
2. After Start, the word your gets ninety-one percent.
3. After Fresh, the word tomato gets forty-six percent, and roasted gets less than one.
4. But a small chance can win too, and today the pick is roasted.
5. So the two lines go two different ways, token after token.
6. The model writes each answer like this, one token at a time.

### 9. The number that Emma can set

**Picture:** The request in the editor with one line: temperature. Then three groups of bars for 0.2, 1 and 1.5. The counts are real: Start 96, 40 and 18 times in 100 tries.

1. The request to the model can hold one more number, and its name is temperature.
2. Emma sets it to zero point two: Start comes ninety-six times in one hundred tries.
3. Her test ran at one: the chances stay as the model gave them, and Start comes forty times.
4. At one point five, Start comes only eighteen times.
5. Then the other tokens win more often, and some of them do not fit a menu at all.

### 10. What the number does

**Picture:** A table with three rows: the scores of two tokens, the gap and the chances, first as they are, then divided by 0.2, then by 1.5.

1. How can one number do this?
2. The chances come from scores: the model gives a higher score to a token that fits better.
3. Take only two tokens: Start has the score four, and Fresh has three point four.
4. A formula turns this small gap into chances: Start gets sixty-five percent of the two.
5. The temperature divides the scores first. By zero point two, they are twenty and seventeen.
6. The gap is five times larger, and now Start gets ninety-five percent.
7. By one point five, the gap is smaller, and Start gets only sixty percent.

### 11. Zero gives the best token

**Picture:** The setting at zero. The same line, 24 marks. At the right the bars of Start and Fresh with a small band where the chance of Start moved: from 34% to 37%.

1. For her test, Emma wants the same line each time, so she sets the temperature to zero.
2. Now Ollama makes no random pick. It always takes the token with the best chance.
3. On her laptop, the same line came twenty-four times out of twenty-four.
4. But look at the chance of Start: it moved between thirty-four and thirty-seven percent.
5. The question was the same each time, and still the numbers moved a little.
6. Start is far in front of Fresh, so this small move changes nothing.

### 12. Two tokens, nearly equal

**Picture:** The start of the long text. Then the two tokens like and and, with their chances: 38% and 33% in thirteen runs, 36% and 36% in seven runs. The text divides into two ways.

1. The app also writes a longer text for the menu card, so Emma tests this at zero too.
2. In twenty tries, the first thirty-three tokens were always the same: a text about ripe tomatoes.
3. For the next place, two tokens were nearly equal: like and and. The small move was enough.
4. Thirteen times the first one won, and seven times the second one won.
5. After that the texts went different ways, and Emma had five different texts.
6. So a test for the exact words can fail at zero too.

### 13. Why do the numbers move?

**Picture:** Python: three numbers added in two orders, and two results. Then a server with a group: one question from Emma, others from other people. Then 1,000 runs, 80 answers.

1. Emma adds zero point one, zero point two and zero point three in Python, in two orders.
2. The last digit is different, because a computer cuts long numbers at each step.
3. A model needs a very large number of such sums for the score of each token.
4. On her laptop, the scores moved most often right after a different question.
5. A server of a large company works for many people at the same time.
6. It puts their questions into one group, and the size of this group changes the order of the sums.
7. One team ran one question one thousand times at zero, and got eighty different answers.

### 14. A test that checks the facts

**Picture:** The editor: the line with the exact words goes out, and three checks come in. Twenty real tries as squares: old test 0, new test 19. The one wrong line: Turkey! Then the pull request.

1. So Emma does not try to make the model repeat itself. She changes the test.
2. It does not compare the words any more, and it checks what a good line must have.
3. Is tomato soup in it? Is it one line? Does it have twenty words or fewer?
4. She tries twenty new lines: the old test passes none of them, and the new test passes nineteen.
5. One line fails, and it is only the word Turkey. This is a real mistake.
6. So the app gets the same check, and it asks the model again when a line fails.
7. Emma opens a pull request, and now the checks on GitHub are green.

### 15. Which models take the number?

**Picture:** A table that fills with the voice: a model on your own computer, the newest Claude models, the newest Gemini models, and what each one does with a temperature.

1. Later, the team moves the app to a larger model of another company.
2. Now each request fails with an error, because it still has a temperature in it.
3. A model on your own computer takes it.
4. The newest Claude models refuse it with an error, and the newest Gemini models ignore it.
5. So send this number only to a model that takes it.
6. For the others, write the tone and the length that you want into your question.

### 16. Which way for your job?

**Picture:** Three questions from top to bottom, with the choice for each at the right.

1. You meet this in a red test, in the request of your app, and in the settings of a model.
2. Then ask three questions.
3. Must the answer be the same next time? Then save it, and read the saved answer.
4. Must it be one word, such as a label for a ticket? Then use zero, or a number near it.
5. Do you want ten different lines to choose from? Then use one, and ask ten times.
6. And if your model takes no temperature, write what you want into the question.

### 17. Dos and don’ts

**Picture:** Two columns: four things to do, three things not to do, each with its reason.

1. Test what the answer must have, because the exact words can change.
2. Ask the same question many times in a test, because one good answer shows only one pick.
3. Save the line that the owner likes, because the next one can be different.
4. Keep the temperature in the settings of each model, because not each model takes it.
5. Do not trust zero to repeat an answer, because two tokens can be nearly equal.
6. Do not compare long texts word by word, because one other token changes all the rest.
7. Do not use a high value for facts, because an unlikely token can win.

### 18. The whole picture, and your turn

**Picture:** The loop one time: the text goes in, chances come out, the temperature changes them, one token is picked and added. Under it one task for the own project.

1. Look at the whole way one time.
2. The model reads the text and gives each token a chance.
3. The temperature changes these chances, and then one token wins the pick.
4. This token goes to the end of the text, and all of it starts again.
5. Now open a test of your own that calls a model, and run it ten times.
6. If it compares exact words, write down the facts that a good answer must have.

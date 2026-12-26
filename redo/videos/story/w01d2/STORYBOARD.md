# How an LLM writes text: storyboard

**Claim:** A model writes one small piece at a time, and each piece is a likely one. If a fact is not in the prompt, the model guesses, and a guess can run without an error.

**The idea:** Tom, a developer, asks Claude Code for a late fee after "a few free days". He does not say how many. The model writes 3, the tests pass, and the code goes live. The rule of the company is 7. A grandfather who tells a story from memory shows why, one time, in steps 3 and 4. After that, the story is only the work of Tom: the line GRACE_DAYS = 3 token by token, the rule in the prompt, his own test.

| Real thing | In the story |
|---|---|
| The model | The grandfather |
| The weights, set in training | His memory of the stories that he heard |
| The text so far | The words that he said already |
| The next token | The next word |
| A made-up number of free days | The name Bruno |
| The rule in the prompt | The book, open on his knees |

## Where the comparison stops

1. The grandfather knows that he made up the name. A model has no such check. Step 11 says it.
2. The chances, the token numbers, the 100 picks, the ten programs and the ten questions back are from real runs with the small model qwen3.5:4b on our computer. The screens of Claude Code are drawings: a larger model can ask back, and then no guess goes live.
3. In the picture the model is on a server, as for Claude Code. For the runs, it was on our own computer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The number that nobody gave |  | 41 s |
| 2 | Two chats, two numbers |  | 37 s |
| 3 | A story from memory |  | 32 s |
| 4 | The name of the bear |  | 30 s |
| 5 | What is behind Claude Code |  | 41 s |
| 6 | The pieces are tokens |  | 30 s |
| 7 | A chance for every token |  | 33 s |
| 8 | Pick one, add it, start again |  | 35 s |
| 9 | Some luck in each pick |  | 43 s |
| 10 | Zero is not a promise |  | 30 s |
| 11 | Why the wrong number looks right |  | 42 s |
| 12 | The full job: give it the rule |  | 44 s |
| 13 | The full job: run and check |  | 37 s |
| 14 | When memory is enough |  | 39 s |
| 15 | Dos and don’ts |  | 47 s |
| 16 | The whole picture, and your turn |  | 37 s |

Total: about 10:00.

### 1. The number that nobody gave

**Picture:** Tom at his desk, the terminal with Claude Code on his laptop, and behind the scene a line of code and a ladder of days. The model writes a 3, so the fee starts on day 4. The payment of day 5 falls into the red part. At the title the 7 of the rule stands there, and day 5 is free.

1. Your app needs a late fee, so you ask Claude Code to write it.
2. An AI model writes the code piece by piece. All tests pass, and the code goes live.
3. Then a customer pays five days late, and your app takes a fee of twenty-five dollars.
4. That is wrong: your company gives each customer seven free days.
5. You did not say this number, and the model did not ask. It wrote a likely one: three.
6. Such a model is an LLM, a large language model: it writes text one likely piece at a time.
7. In this video, you see how it picks each piece, why it makes up facts, and how to stop that.

### 2. Two chats, two numbers

**Picture:** The terminal with Claude Code at the left: the request, the code, the tests. At the right the change goes live, then the issue of the customer and the rule. Then a new chat with a new number.

1. Tom is a developer, and his team builds an app that pays bills.
2. He asks Claude Code for a late fee of twenty-five dollars, after a few free days.
3. It writes the code and the tests, all tests pass, and the change goes live.
4. One week later, his team gets an issue: a customer paid after five days, and the app took the fee.
5. The code gives three free days, but the rule of the company says seven.
6. Tom asks again in a new chat, and now the code says five.
7. So he wants to know where these numbers come from.

### 3. A story from memory

**Picture:** The only steps with the bedroom are 2 and 3. The words of the story stand as cards in one row above it.

1. Think of a child in the evening. She wants to hear a story about a bear.
2. Her grandfather has no book, so he tells the story from memory.
3. In his life he heard very many stories, so he knows how a story goes.
4. He says one word at a time, and each word must fit all the words before it.
5. After the words once upon a, one word fits best: time.
6. He says it, and then he needs the next word, and so the story grows.

### 4. The name of the bear

**Picture:** The bedroom again. The cloud of memory has no name. Then the book comes, and its page is large at the right.

1. Then the child asks: what is the name of the bear?
2. The grandfather does not know the name, but she waits for an answer.
3. So he says at once: the bear is called Bruno.
4. It sounds right, because Bruno is a good name for a bear, but he made it up.
5. Now the child gives him the book of the story, and he opens it on his knees.
6. The bear is called Otto, and this time he can read the name.

### 5. What is behind Claude Code

**Picture:** Tom’s laptop with Claude Code and the project, and a server with the model. Only the prompt goes over. The page of the wiki stays outside.

1. Claude Code has a part like this grandfather: the model.
2. Claude Code runs on Tom’s laptop, but the model runs on a server, on the internet.
3. LLM is short for large language model: a program that reads text and writes text.
4. Its memory is called the weights: billions of numbers.
5. These numbers were set in training, when the model read very many texts.
6. Claude Code sends Tom’s request and the files that it opened, and this text is called the prompt.
7. The rule with the seven days is on a page in the company wiki, so the model never sees it.
8. It has no book, so it must write from memory.

### 6. The pieces are tokens

**Picture:** The line of code with the number. It breaks into six tokens, and each token gets its code number.

1. A model does not write a whole answer at once. It writes small pieces, called tokens.
2. A token is often a short word, or a part of a long word or name.
3. This line of code has six tokens: three for the name, then the equal sign, a space, and the three.
4. Each token has its own code number, because a model is math, and math needs numbers.
5. The model sees only these code numbers, so it counts the letters in a word badly.

### 7. A chance for every token

**Picture:** The answer stops before the number. Bars show the real chances of the next token.

1. Now stop the answer in the middle, just before the number of days.
2. The model reads all the text so far: Tom’s request, and the start of the code.
3. Then it gives a chance to every token that it knows.
4. The token three gets seventy-four percent, and five gets twenty-one.
5. Seven is the right number, and it gets only three percent.
6. All of them look good in this place, because much code has small numbers like these.
7. And the model does not know the rule of this company.

### 8. Pick one, add it, start again

**Picture:** The picked token goes to the end of the line, and a round arrow closes the loop. The line grows to its end.

1. Then one token is picked, and this time it is three.
2. It goes to the end of the text, and the model reads the longer text.
3. It gives new chances, and now a new line gets ninety-nine percent.
4. The loop goes on, and for the fee it writes twenty-five. This is right, because Tom gave it.
5. It stops at a special end token, or at a length limit that the app sets.
6. So an answer appears piece by piece, and a long answer takes more time.
7. This work has a name: next-token prediction.

### 9. Some luck in each pick

**Picture:** Left: one hundred picks of the number, 71 times three and 29 times five. Right: three tries at temperature zero, three times three.

1. But why did Tom get three in one chat and five in the next?
2. The app does not always take the token with the best chance.
3. It picks by luck, and a token with a better chance wins more often.
4. We let a small model pick this number one hundred times: mostly it took three, and sometimes five.
5. Seven, the right number, never came.
6. A setting says how much luck is in the pick, and its name is temperature.
7. At temperature zero, the token with the best chance always wins.
8. We asked three times at zero, and each time the answer was three.
9. But three is wrong too, because the model still does not know the rule.

### 10. Zero is not a promise

**Picture:** A field of one thousand dots, one for each run, and eighty sheets, one for each different answer. Then the busy server.

1. On your own computer, temperature zero usually gives the same answer each time.
2. But in a test on a large model, one thousand runs gave eighty different answers.
3. A busy server works for many people together, and that shifts the chances very slightly.
4. When two tokens are almost equal, a tiny shift can change the pick.
5. Some new models do not let you change the temperature at all.
6. So never write a test that expects one exact answer from a model.

### 11. Why the wrong number looks right

**Picture:** Left: public texts go into the model in training. Right: the private page of the wiki with a cross. Under it: what warns Tom, and what the grandfather and the model know.

1. Now you can say where the wrong numbers come from.
2. In training, the model read very much public text, and code is a part of it.
3. So it learned which token usually comes next, and for free days, that is a small number.
4. But the rule of Tom’s company is private, so the model never read it.
5. The model does not look the number up, and it gives you no warning.
6. Python gives no warning either, because the code runs. And the tests have the same wrong three.
7. An answer that sounds sure and is false has a name: hallucination.
8. The grandfather knows that he made up the name, but a model has no such check.

### 12. The full job: give it the rule

**Picture:** Four questions at the left. At the right: the page with the rule, then Claude Code with the file in the request, the new line, and the new chances.

1. The full job has four questions, and the first is: what is the right number?
2. Tom finds it in the wiki of his company: seven free days, and from day eight, the fee.
3. Question two: can the model use this rule?
4. Tom saves the page as a file in the project, and he names the file in his request.
5. Claude Code opens the file, so the model reads the rule and the request together.
6. Now seven gets almost one hundred percent, because the number is in the text.
7. And he adds one more sentence: if I did not give you a number, ask me.
8. We tried this sentence ten times with the small model, and each time it asked for the number.

### 13. The full job: run and check

**Picture:** The same four questions. At the right: the test that Tom writes from the rule, red with the old code and green with the new code. Then ten real tries, then the pull request.

1. Question three: does the code do what the rule says?
2. Tom writes one test by hand, from the rule: day seven is free, and day eight costs the fee.
3. With the old code, this test fails. With the new code, it passes.
4. Question four: can Tom trust each answer now?
5. We gave the rule to the small model ten times, and it wrote seven each time.
6. But four of the ten programs stopped with an error, because their other lines are likely text too.
7. So Tom reads the code, runs his test, and only then sends the change to his team.

### 14. When memory is enough

**Picture:** Three questions from top to bottom, and what to do for each one at the right.

1. Not every question needs a file, so ask three questions first.
2. Do very many public texts have the answer, such as how to write a loop in Python?
3. Then ask directly, because the model saw this often in training.
4. Is the answer private, new or exact, such as a rule of your company or a price?
5. Then put that text into the prompt.
6. A coding assistant works inside your project, so it can open the file. Tell it which one.
7. Do you need a count or a sum? The model is weak at this.
8. Then ask for code that does the math, and run it.

### 15. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. The model writes likely text, true or not, so a few rules help you.
2. Put the file or the rule before your question, because then the model can read the fact.
3. For a library, give it the docs of your version, because names change.
4. Tell the model to ask you, because without this sentence it often guesses.
5. Write one test by hand, from the rule, because the tests of the model can have the same mistake.
6. Do not trust an answer because it sounds sure. A wrong answer sounds the same.
7. Do not only ask again, because you get one more guess.
8. Do not use temperature zero to get the truth, because it only removes the luck.
9. And do not test for one exact text. Test what the code does.

### 16. The whole picture, and your turn

**Picture:** Tom, the prompt with the file, the model, the chances and the answer in one loop. Under it: two steps for the viewer.

1. Look at the whole picture one more time.
2. The app sends the prompt, and the model reads it as tokens.
3. Each token gets a chance, one is picked and added, and the loop starts again.
4. If the fact is in the prompt, the model can use it.
5. If the fact is not in the prompt, the model writes likely text, and that can be false.
6. Now open the last code that a model wrote for you, and find one number that you did not give.
7. Look up the rule for it, put the rule into the chat, and ask again.

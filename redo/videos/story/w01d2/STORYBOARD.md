# How an LLM writes text: storyboard

**Claim:** A model writes one small piece at a time, and each piece is a likely one. If a fact is not in the prompt, the model guesses.

**The idea:** Tom, a developer, asks a chat app for one line of code, and the function in it does not exist. A grandfather who tells a story from memory shows why, one time, in steps 2 and 3. After that, the story is only the work of Tom: the line of code token by token, the file in the prompt, the run and the test.

| Real thing | In the story |
|---|---|
| The model | The grandfather |
| The weights, set in training | His memory of the stories that he heard |
| The text so far | The words that he said already |
| The next token | The next word |
| A made-up function name | The name Bruno |
| The file in the prompt | The book, open on his knees |

## Where the comparison stops

1. The grandfather knows that he made up the name. A model has no such check. Step 10 says it.
2. The file paydates.py is an example of a private file. The replies, the chances, the token numbers and the errors are from real runs with the small model qwen3.5:4b and Python on our computer.
3. In the picture the model is on a server, as in most chat apps. For the runs, it was on our own computer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The bridge that was not there |  | 42 s |
| 2 | Two names, two errors |  | 34 s |
| 3 | A story from memory |  | 32 s |
| 4 | The name of the bear |  | 30 s |
| 5 | What is behind the chat app |  | 39 s |
| 6 | The pieces are tokens |  | 28 s |
| 7 | A chance for every token |  | 33 s |
| 8 | Pick one, add it, start again |  | 35 s |
| 9 | Some luck in each pick |  | 39 s |
| 10 | Zero is not a promise |  | 30 s |
| 11 | Why the wrong name sounds right |  | 37 s |
| 12 | The full job: give it the file |  | 35 s |
| 13 | The full job: run and check |  | 30 s |
| 14 | When memory is enough |  | 38 s |
| 15 | Dos and don’ts |  | 44 s |
| 16 | The whole picture, and your turn |  | 36 s |

Total: about 9:22.

### 1. The bridge that was not there

**Picture:** Tom, and two towers with a gap between Saturday and Monday. Pieces of a code line make a bridge. The bill rolls onto it, one piece turns to clay and breaks, and the bill falls.

1. A payment falls on Saturday. Your app must move it to Monday, so you ask a chat app for code.
2. An AI model writes the code piece by piece, like a bridge to Monday, and it looks perfect.
3. You run it, and it breaks: it calls a function that does not exist.
4. The payment never arrives, and now your customer has a late fee.
5. The model did not look the function up. It made a likely guess.
6. Such a model is an LLM, a large language model: it writes text one likely piece at a time.
7. In this video, you see how it picks each piece, why it makes up names, and how to stop that.

### 2. Two names, two errors

**Picture:** Tom with the bill app and the chat app, the file of the team, and the terminal with the two errors.

1. Tom is a developer, and his team builds an app that pays bills.
2. The team has the code for dates in a file, and its name is paydates.
3. Tom does not know the function in it, so he asks a chat app for one line of code.
4. The answer is add working day, but Python stops: the file has no function with this name.
5. Tom asks again and gets another name, get next working day, but the file does not have it.
6. So he wants to know where these names come from.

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

### 5. What is behind the chat app

**Picture:** Tom’s laptop with the chat app and the file, and a server with the model. Only the prompt goes over.

1. A chat app has a part like this grandfather: the model.
2. The chat app is on Tom’s laptop, but the model runs on a server, on the internet.
3. LLM is short for large language model: a program that reads text and writes text.
4. Its memory is called the weights: billions of numbers.
5. These numbers were set in training, when the model read very many texts.
6. The app sends only the text of the chat, and this text is called the prompt.
7. The file paydates stays on the laptop, so the model never sees it.
8. It has no book, so it must write from memory.

### 6. The pieces are tokens

**Picture:** The line of code of the first answer. It breaks into eleven tokens, and each token gets its number.

1. A model does not write a whole answer at once. It writes small pieces, called tokens.
2. A token is often a short word, or a part of a long word or name.
3. This line of code has eleven tokens, and the name paydates is two of them.
4. Each token has a number, because a model is math, and math needs numbers.
5. The model sees only these numbers, so it counts the letters in a word badly.

### 7. A chance for every token

**Picture:** The answer stops before the name of the function. Four bars show the real chances of the next token.

1. Now stop the answer in the middle, just before the name of the function.
2. The model reads all the text so far: Tom’s question, and the start of the answer.
3. Then it gives a chance to every token that it knows.
4. The token next gets fifty-one percent, and move gets nineteen.
5. Work gets eight percent, and add gets six.
6. All four are a good start for a name, because much code has names like these.
7. But the model does not know which name is in the file.

### 8. Pick one, add it, start again

**Picture:** The picked token goes to the end of the line, and a round arrow closes the loop. The line grows to its end.

1. Then one token is picked. This time it is add, and the next step shows why.
2. It goes to the end of the text, and the model reads the longer text.
3. It gives new chances, and the next pick is working.
4. The loop goes on: day, and then the date in brackets, and the line is complete.
5. It stops at a special end token, or at a length limit that the app sets.
6. So an answer appears piece by piece, and a long answer takes more time.
7. This work has a name: next-token prediction.

### 9. Some luck in each pick

**Picture:** Left: eight tries at the normal setting, eight answers. Right: three tries at temperature zero, one answer, and it is wrong too.

1. But why did Tom get two different names for one question?
2. The app does not always take the token with the best chance.
3. It picks by luck, and a token with a better chance wins more often.
4. We asked a small model eight times, and we got eight different answers.
5. A setting says how much luck is in the pick, and its name is temperature.
6. At temperature zero, the token with the best chance always wins.
7. We asked three times at zero, and each time the answer was next working day.
8. But this name is wrong too, because the model still does not know the file.

### 10. Zero is not a promise

**Picture:** A field of one thousand dots, one for each run, and eighty sheets, one for each different answer. Then the busy server.

1. On your own computer, temperature zero usually gives the same answer each time.
2. But in a test on a large model, one thousand runs gave eighty different answers.
3. A busy server works for many people together, and that shifts the chances very slightly.
4. When two tokens are almost equal, a tiny shift can change the pick.
5. Some new models do not let you change the temperature at all.
6. So never write a test that expects one exact answer from a model.

### 11. Why the wrong name sounds right

**Picture:** Left: public texts go into the model in training. Right: the private file with a cross. Under it: what the grandfather and the model know.

1. Now you can say where the wrong names come from.
2. In training, the model read very much public text, and code is a part of it.
3. So it learned which token usually comes next, and it writes a name like the names in that code.
4. But the file of Tom’s team is private, so the model never read it.
5. The model does not look the name up, and it gives you no warning.
6. An answer that sounds sure and is false has a name: hallucination.
7. The grandfather knows that he made up the name, but a model has no such check.

### 12. The full job: give it the file

**Picture:** Four questions at the left. At the right: the file with the right name, the chat with the file in it, and the new chances.

1. The full job has four questions, and the first is: which function is the right one?
2. The answer is in the file, so Tom opens it, and he finds the name: roll forward.
3. Question two: can the model use this name?
4. Tom puts the text of the file into the chat, before his question.
5. The model reads the file and the question together, and the same loop starts.
6. Now roll gets almost one hundred percent, because the name is in the text.
7. And the new line of code has the right name: roll forward.

### 13. The full job: run and check

**Picture:** The same four questions. At the right: the terminal with the result, then four real tries, then the test and the pull request.

1. Question three: does the code run?
2. Tom tries it with a due date on a Saturday, and Python prints: Monday.
3. Question four: can Tom trust each answer now?
4. We gave the file to the small model four times, and it used the right name each time.
5. But two of the four answers had a mistake in the import line, and Python stopped.
6. So Tom reads the code, runs a test, and only then sends the change to his team.

### 14. When memory is enough

**Picture:** Three questions from top to bottom, and what to do for each one at the right.

1. Not every question needs a file, so ask three questions first.
2. Do very many public texts have the answer, such as how to write a loop in Python?
3. Then ask directly, because the model saw this often in training.
4. Is the answer private, new or exact, such as your own file or a price?
5. Then put that text into the prompt.
6. A coding assistant works inside your project, so it can open the file. Tell it which one.
7. Do you need a count or a sum? The model is weak at this.
8. Then ask for code that does the math, and run it.

### 15. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. The model writes likely text, true or not, so a few rules help you.
2. Put the file or the rule before your question, because then the model can read the fact.
3. For a library, give it the docs of your version, because names change.
4. Run the code, because Python finds a made-up name in a second.
5. Ask for a short answer, because each token takes time.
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
6. Now open your last chat about code, and find one name that you did not check.
7. If its file or its docs page is not in the chat, put it there and ask again.

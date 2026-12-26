# How models are trained: storyboard

**Claim:** A model first learns from old text, and then from examples and rewards. So it knows nothing after its data cutoff, and your prompt must bring the new page.

**The idea:** Victor, a developer, gets a line of code with an old function name, and the test stops. A city guide who learned from old books shows why, one time, in steps 4 and 5. After that, the story is only the work of Victor: how the model learned the old name, the docs in the prompt, the test, the rules file and the model card.

| Real thing | In the story |
|---|---|
| The model | The guide |
| The training | Her books |
| The data cutoff | The date of her newest book |
| The old function name | Mill Street |
| The docs in the prompt | The new map |

## Where the comparison stops

1. The guide keeps the new name. A model forgets it after the chat. Step 5 says it.
2. The answers, the chances and the errors are from real runs with qwen3.5:4b and qwen3.5:9b and NumPy 2.5.4 on our computers.
3. The chat models of step 9 are not true base models: we sent the question without the chat marks, and that shows the same habit.
4. The pull request and the example load are made up.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Old code that looks perfect |  | 43 s |
| 2 | One line for a report |  | 25 s |
| 3 | The function has a new name |  | 29 s |
| 4 | A guide who learned from books |  | 22 s |
| 5 | The new map |  | 22 s |
| 6 | It reads, and it guesses |  | 34 s |
| 7 | Old code wins |  | 33 s |
| 8 | The last day of its texts |  | 34 s |
| 9 | It only continues a text |  | 30 s |
| 10 | People show good answers |  | 33 s |
| 11 | Two kinds of reward |  | 29 s |
| 12 | The yes that pleases you |  | 35 s |
| 13 | Give it the new page |  | 32 s |
| 14 | Run it, then help the team |  | 33 s |
| 15 | Read the page of a model |  | 34 s |
| 16 | Prompt, examples or training? |  | 37 s |
| 17 | Dos and don’ts |  | 47 s |
| 18 | The whole picture, and your turn |  | 34 s |

Total: about 9:45.

### 1. Old code that looks perfect

**Picture:** Victor in a cafe, his editor with energy.py and the terminal below it, and behind the scene a box, the AI model. Old pages lie in it, and a lid closes it. The page with the new name comes later and stays outside, so the assistant writes the old name np.trapz again, and the test fails again. Then the name of the topic.

1. Your coding assistant writes one line for you, and the line looks perfect.
2. But your program stops: the function has a new name, and the old one was removed a year ago.
3. The assistant uses an AI model. It learned from old pages, and one day it read no more.
4. The page with the new name came out later, so it never got into the model.
5. So the assistant writes the old name again, and it sounds sure.
6. This is how a model is trained: it learns from text, long before you ask it a question.
7. In this video, you see what a model learns, why it likes old names, and how to add new pages.

### 2. One line for a report

**Picture:** Victor at the left. The editor with his question and the line np.trapz(load_kw, dx=0.5). Under it the terminal with the test and the AttributeError.

1. Victor is a developer, and his team runs the servers of an online shop.
2. For a report, he must compute the energy that one server uses.
3. So he asks for one line of Python with NumPy, a library for math.
4. The function trapz gives the area under the load curve: the energy.
5. But the test stops: NumPy has no attribute trapz.

### 3. The function has a new name

**Picture:** The lock file with numpy 2.5.4, the docs page with trapezoid, and twenty small answers: nineteen old, one new.

1. Victor opens the lock file, the list of all exact versions. It says NumPy two point five.
2. Then he opens the docs of this version.
3. The function has a new name there, trapezoid, and the old name is gone.
4. We asked two small models for this line, ten times each.
5. Nineteen of the twenty answers have the old name, so this is not bad luck.
6. To see why, look at how a model learns.

### 4. A guide who learned from books

**Picture:** The old town. The guide with her books, Victor in front of her, and the street sign with the new name.

1. On a trip, Victor met the same fault. He asks a city guide for the way to the museum.
2. She learned her work from books, and she says: go down Mill Street.
3. She sounds sure, but the sign says Bridge Street.
4. The city changed the name last year, and all her books are older.

### 5. The new map

**Picture:** The same place. Victor gives her the new map. Then the pairs: books and training, map and prompt.

1. Victor gives her the new map, and he asks again.
2. Now she reads the new name from the map, and she is right.
3. For a model, the books are its training, and the map is your prompt.
4. One thing is different: the guide keeps the new name, but a model forgets it after the chat.

### 6. It reads, and it guesses

**Picture:** One line of code in the editor with a gap. The model, its guess, the right piece from the text, and the counter.

1. A model starts with a lot of text: books, web pages and public code.
2. Take one line of this code. The model sees only the start, and it guesses the next token.
3. A token is a small piece of text. The text has the right one, so no person must help.
4. After each guess, a program moves the numbers in the model a little toward the right token.
5. These numbers are its parameters, and this step repeats for trillions of tokens.
6. This long first stage is called pre-training.

### 7. Old code wins

**Picture:** The time line of the two names, and two bars: 87% for the old name, 13% for the new one.

1. Now look at the two names in all this code.
2. The new name came in June of twenty twenty-four, and the old name is many years older.
3. So we can expect the old name in much more of the code.
4. A small model wrote the first letters of the name, and we read the chances of its next token.
5. The old name gets eighty-seven percent, and the new name gets thirteen.
6. So the new name has a chance, but the old one wins most of the time.

### 8. The last day of its texts

**Picture:** A time line that stops at the data cutoff. Two questions to the small model with its real answers.

1. For the newest things, a model has no text at all. Its texts end at one date, the data cutoff.
2. We asked the small model for the newest NumPy, and it named version two point one.
3. The real one is two point five.
4. Then we asked for its cutoff date, and it said: October of twenty twenty-six.
5. The two answers do not fit: a model with texts until then knows version two point five.
6. So do not ask the model for its cutoff. Look on its page, the model card.

### 9. It only continues a text

**Picture:** One question sent without the marks of a chat, and the real output: the answer, then the next question.

1. After pre-training, the model knows a lot, but it is not an assistant yet.
2. It is a base model, and it only continues a text.
3. We sent a small model one question, but without the marks of a chat:
4. how do I sort a list in Python?
5. It gave an answer, and then it wrote the next question by itself.
6. That is a likely text, because many web pages are lists of questions and answers.

### 10. People show good answers

**Picture:** Example pairs of question and answer go into the model. At the right the same question, one answer, and a stop.

1. So people write example questions, each with a good answer.
2. The model trains on these pairs, and it learns how a helpful answer looks.
3. It also learns to stop after the answer.
4. This stage is called supervised fine-tuning: people show the right answer.
5. The model keeps what it knows, and only its answers change.
6. In the name of a model, the word instruct tells you that this stage is done.
7. For your app, take such a model, and not a base model.

### 11. Two kinds of reward

**Picture:** Left: two answers and a person who picks one. Right: code, the tests that pass, and the reward.

1. Next, the model gets rewards for its own answers.
2. It writes two answers to one question, and people choose the better one.
3. Then the training makes such an answer more likely. This is called preference tuning.
4. A program can be the judge too: the model writes code, and the tests run.
5. If the tests pass, the model gets a reward. This is reinforcement learning.
6. All these stages after the first one are called post-training.

### 12. The yes that pleases you

**Picture:** A chat: the right line, the push of Victor, and the real yes of the model. At the right: the better question.

1. But rewards can also teach a bad habit, because people like an answer that agrees with them.
2. Victor can see it with his own line. The model starts with the right name, trapezoid.
3. Then he pushes: a colleague says that trapz is the right name.
4. The small model gave in each time, in three of three tries: yes, trapz is correct.
5. This habit is called sycophancy: the model agrees with you to please you.
6. So in a review, do not ask: is this right? Ask: what is wrong with this line?

### 13. Give it the new page

**Picture:** The prompt with the docs above the question. The table: nothing 1 of 20, version 3 of 20, docs 20 of 20.

1. Now Victor can repair his line, and he does not need a new model.
2. First, he writes only the version into the prompt: we use NumPy two point five.
3. That is not enough. Only three of twenty answers have the new name.
4. Then he puts the docs of the function into the prompt, before his question.
5. Now all twenty answers use the new name.
6. The model did not learn it. The parameters are the same, but the name is in the text now.

### 14. Run it, then help the team

**Picture:** The terminal with the passed test, the rules file with two lines, and the pull request with its checks.

1. The name is right now, but two of the twenty lines had another mistake. So Victor runs the test.
2. It passes, and the example server used three point seven five kilowatt hours.
3. Then he opens the rules file, the file that the coding assistant reads at each start.
4. He writes: for NumPy, read our page with the new names first.
5. So the whole team gets the new names in each new chat.
6. He opens a pull request, the checks pass, and a colleague merges it.

### 15. Read the page of a model

**Picture:** The model card on Hugging Face with four marked places, and two bars: total and active parameters.

1. The team also wants a model on its own server, so Victor opens a model card on Hugging Face.
2. He looks for the license, the data cutoff and the kind: base or instruct.
3. Then he reads the size. This model has one hundred seventeen billion parameters in total.
4. All of them must fit into the memory.
5. But only five billion are active for each token, so each token needs much less work.
6. A larger model is not always better, so he tests two models with his own questions.

### 16. Prompt, examples or training?

**Picture:** Three questions, one under the other, each with its answer.

1. Not each fault needs the docs. When a model fails, ask three questions, in this order.
2. Is something new or private, such as a new version or your own code?
3. Then put the text into the prompt.
4. Is the answer right, but in the wrong form?
5. Then show two or three good examples in the prompt.
6. Does it still fail with good examples, in many tests?
7. Then a small training of your own can help. This is fine-tuning.
8. But do not pre-train a model. The largest Llama three needed sixteen thousand GPUs for that.

### 17. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. A few rules save you from old answers.
2. Look into the lock file first, because the version decides which name is right.
3. Give the model the page of this version, because its own text is older.
4. Run the code, because old code looks as good as new code.
5. Read the model card before you choose a model, because it shows the limits.
6. Do not ask a model for its own cutoff. It can name a wrong date.
7. Do not push for a yes, because you often get one.
8. Do not choose a model by its size. Test it with your own questions.
9. And do not train a model to teach it one new fact. A page in the prompt works at once.

### 18. The whole picture, and your turn

**Picture:** The three stages in a row, the model, and the prompt with the docs. Under it: two steps for the viewer.

1. Look at the whole picture one more time.
2. First, a model reads old text, and it learns to continue it.
3. Then people show it good answers, and rewards make the good ones stronger.
4. All of this ends before you type your first word.
5. So for each new thing, your prompt must bring the page.
6. Now open the lock file of your project, and find one library that changed this year.
7. Ask your assistant for a line with it, and compare the answer with the docs.

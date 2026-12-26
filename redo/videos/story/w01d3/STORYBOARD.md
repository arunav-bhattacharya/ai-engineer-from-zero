# Calling a model from code: storyboard

**Claim:** The model knows only the text that it read in this one call, so compare the tokens that it read with the text that you sent.

**The idea:** The script of Jack answers right on his laptop and wrong on a small test server, with no error. The comparison comes one time: a letter to a large office, where another clerk opens each envelope and only twelve of thirty pages arrive. After that, the story is only his work: the request, the call, the two numbers, the history, the window, then the cut, the larger window and a check with a test.

| Real thing | In the story |
|---|---|
| The model | The clerk who opens the letter |
| The request | The envelope |
| The history of the chat | The copies of the old letters |
| The tokens that the model read | The pages that arrive on the desk |

## Where the comparison stops

1. The office is in steps 2 and 3, and step 4 gives each part its place. Step 11 looks back at it in one sentence. All other steps show software.
2. A scanner loses pages by accident. Ollama cuts at a fixed limit, the context window.
3. The company, the fee text and the test server are the story. The answer on the laptop, 8,782 tokens, 44 and 50 tokens and the tests come from real runs on our computer. The answer of the server is a real answer of the model to the last fifth of the text. The other values of the server are examples after the facts of the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Page one never arrives |  | 41 s |
| 2 | Right on the laptop, wrong on the server |  | 29 s |
| 3 | Twelve of thirty pages arrive |  | 32 s |
| 4 | Each letter, another clerk |  | 30 s |
| 5 | What each part means |  | 30 s |
| 6 | One call is one web request |  | 35 s |
| 7 | Check the server first |  | 30 s |
| 8 | The call in Python |  | 32 s |
| 9 | The reply brings two numbers |  | 31 s |
| 10 | The model forgets each call |  | 33 s |
| 11 | Each call has a limit |  | 37 s |
| 12 | The full job: find the cut |  | 32 s |
| 13 | The full job: a larger window |  | 31 s |
| 14 | The full job: a check in the code |  | 38 s |
| 15 | When to use a local model |  | 31 s |
| 16 | Dos and don’ts |  | 47 s |
| 17 | The whole picture, and your turn |  | 33 s |

Total: about 9:30.

### 1. Page one never arrives

**Picture:** Jack at his laptop. In his terminal, the script sends the question and thirty pages of rules. Behind the scene, the server: its space holds only the last seven pages, the first ones turn red and are cut off, and page one has the answer. The answer in the terminal is wrong, and no error comes. At the title, the space is large enough for all thirty pages.

1. Your script asks an AI model: what does a late payment cost?
2. It sends thirty pages of rules with the question, and the answer stands on page one.
3. But the server can read only a part of that text, so it cuts off the first pages.
4. Page one is gone, and nobody tells you.
5. The model says: the text does not give a price. It sounds sure, it is wrong, and no error comes.
6. That is the risk in a model call: the model knows only what arrives in the request of your code.
7. In this video, you make a call, see how much the model read, and stop a silent cut.

### 2. Right on the laptop, wrong on the server

**Picture:** Jack at his laptop. The page with the fee rule. Two terminals: the laptop says 25 dollars, the test server says that the text does not give it. No error.

1. Jack is a developer, and this happens to him at a company that helps people pay their bills.
2. The model is a program on a server: it reads text, and it writes an answer.
3. On his laptop, the script gives the right answer: twenty-five dollars.
4. Then the same script runs on a small test server, and there the answer is wrong.
5. The code and the text are the same, so only the server can make the difference.

### 3. Twelve of thirty pages arrive

**Picture:** The office. Thirty pages go into the scanner, twelve lie on the desk of the clerk. Page one is not there. Her polite answer comes back.

1. Pages can also get lost when you send a letter on paper.
2. One day, Jack sent thirty pages to a large office, with a question about page one.
3. The scanner of the office pulled some sheets through together, and nobody saw it.
4. So only twelve pages arrived at the desk of the clerk, and page one was not there.
5. She read these twelve pages, and she sent him a polite answer.
6. She did not know about the other pages, so she gave no warning.

### 4. Each letter, another clerk

**Picture:** A second clerk with one open letter: make what shorter? Then the envelope with the copies of the old letters, and the note: thirty pages.

1. Jack wrote again, and he asked only this: please make it shorter.
2. But another clerk opened this letter, and he asked: make what shorter?
3. He never saw the first letter, and he knew only the pages on his desk.
4. So Jack put copies of the old letters into the envelope, and then the answer was right.
5. He also wrote on the envelope: thirty pages.
6. So a clerk can count the pages, and see at once that some are lost.

### 5. What each part means

**Picture:** A table that fills row by row: in the office, in your code.

1. A call to a model works like this letter.
2. The clerk is the model.
3. The envelope is the request, all the text that your code sends in one call.
4. The copies of the old letters are the history, the earlier messages of a chat.
5. The number of pages is the number of tokens, the small pieces of text that a model reads.
6. And the clerk knows only the pages on the desk, so the model knows only what it read.

### 6. One call is one web request

**Picture:** The script, the request with its messages, Ollama with the model in it. The reply goes back on its own arrow. A frame shows: all on the laptop.

1. Each app with a model makes this call: a chat, a review bot, a script that reads logs.
2. First, look at it on the laptop of Jack.
3. His script sends one web request to an address on the same computer.
4. Ollama receives it, a free program that runs models on your own computer.
5. The request holds the name of the model, and a list of messages.
6. The system message holds the rules, and the user message holds the question.
7. Ollama gives this text to the model, and the reply goes back to the script.

### 7. Check the server first

**Picture:** One terminal that fills with three commands and their real output. At the right three ticks.

1. Before Jack writes code, he checks Ollama with three commands in the terminal.
2. The first one lists the models, and his code must use exactly the same name.
3. The second one asks for the same list with a web request.
4. If the connection is refused, Ollama does not run, so he starts it.
5. The third one comes after a call, and it shows the loaded model.
6. The graphics chip must run all of the model, or the replies are slow.

### 8. The call in Python

**Picture:** The dark editor with the call. Three cards: address, name, notes off.

1. This is the script, and it uses the Python package of OpenAI.
2. OpenAI is a large provider of models, and Ollama accepts requests in the same format.
3. So Jack changes two things: the address and the name of the model.
4. A key is a secret word for a paid service, but Ollama ignores it, so any word is right here.
5. This model writes notes before it answers, and one line turns these notes off.
6. The call returns the reply, and the script prints its text.

### 9. The reply brings two numbers

**Picture:** The terminal with the real run. The two counts become two bars. A paid service bills both.

1. The reply brings the text, and it also brings two numbers.
2. The first number says how many tokens the model read.
3. The second number says how many tokens it wrote.
4. In our run, the model read forty-four tokens, and it wrote fifty.
5. A paid service bills you for both of them.
6. On your own computer a call is free, but the first number can still find a fault.
7. So write both of them into the log of your app.

### 10. The model forgets each call

**Picture:** Two requests one under the other. The first has one message, and the model does not know what to shorten. The second has three messages, and it works.

1. The model keeps nothing from one call to the next one.
2. Jack asks for an explanation of automatic payments, and he gets a good answer.
3. Then he sends only a few words: make it shorter.
4. The model offers to make a text shorter, but it has no text.
5. Now the script sends three messages: the question, the answer, and the new request.
6. This time the model writes one good sentence.
7. So your code keeps the history, and it sends all of it in each call.

### 11. Each call has a limit

**Picture:** The window as a box, to scale: the fee text is longer than the small window. Then the start of the text goes away.

1. Each call also has a limit on its tokens, and the limit is called the context window.
2. Ollama sets it from the memory of the graphics chip.
3. The laptop of Jack has a window of about thirty-three thousand tokens.
4. The small test server has only about four thousand.
5. But the text with the fees needs almost nine thousand, so it does not fit there.
6. Then one part of Ollama, with the name llama CPP, cuts the text and gives no error.
7. It keeps only the end of the text, about half a window, so page one goes away.

### 12. The full job: find the cut

**Picture:** A table with three questions: who answers, what comes back. The last line: page one was never read.

1. Now Jack can find the fault on the test server, with three questions.
2. How large is the window?
3. The command ollama ps shows it: about four thousand tokens.
4. How many tokens did the model read?
5. The reply says it: only about two thousand.
6. How many tokens does the full text have?
7. On his laptop, the same text had almost nine thousand.
8. So the model on the server is like that clerk: it got only the end, and never page one.

### 13. The full job: a larger window

**Picture:** The terminal of the server: stop, start with the larger window. Then the script again: 25 dollars, 8,782 tokens.

1. The repair is one setting of Ollama, the context length, which is the size of the window.
2. Jack starts Ollama on the server again, and he gives it a window as large as on his laptop.
3. A larger window needs more memory, so he looks at the loaded model one more time.
4. The graphics chip still runs all of it.
5. Then he sends the same thirty pages again.
6. Now the model reads all of the tokens, and the answer is twenty-five dollars.

### 14. The full job: a check in the code

**Picture:** The dark editor with check_read. Two texts with their numbers, one passes and one stops. The terminal: 3 passed.

1. Jack does not want to compare these numbers by hand each time, so he adds a check.
2. English text has about four characters for each token.
3. So the check divides the characters of the text by the tokens that the model read.
4. If the result is more than eight, two times the normal value, a part was not read.
5. Then the script stops with a clear error, and no user gets a wrong answer.
6. A test sends the same text to another model, which always has a small window, and Ollama cuts it.
7. The check finds the cut, and all three tests pass.

### 15. When to use a local model

**Picture:** Three questions from top to bottom, each with its answer and the choice at the right.

1. The script works now, but is a model on your own computer the right choice? Ask three questions.
2. Do you learn, or do you test an idea?
3. Then use a local model, because each call is free.
4. Must the text stay on your computer?
5. Then use a local model too, because no other company gets the text.
6. Do real customers need the best answers?
7. Then compare it with a paid model, because a small local model makes more mistakes.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. A few rules keep your calls correct.
2. Print the number of tokens for each call, because it shows a cut and your cost.
3. Test with a fact from the first page, because the start is lost first.
4. Send the history in each call, because the model forgets all of it.
5. Copy the model name from the list, because one wrong letter stops the call.
6. Do not trust an answer because it sounds sure, because a wrong one sounds the same.
7. Do not think that a server has the window of your laptop, because its memory is different.
8. Do not send thirty pages for one small question, because each token takes time.
9. Do not write a real key into your code, because other people can read it there.

### 17. The whole picture, and your turn

**Picture:** The full trip: script, request, Ollama with the window and the model, reply with text and count, check. Under it: three things to do.

1. Look at the whole picture one more time.
2. Your script sends the rules, the history and the question in one request.
3. Ollama gives the model all of the text that fits into the window.
4. The reply brings the text and the two numbers, and your code checks the first one.
5. Now find a script of yours that sends a long text to a model.
6. Print the number of tokens that the model read.
7. Then ask for a fact from the first page, and look at the answer.

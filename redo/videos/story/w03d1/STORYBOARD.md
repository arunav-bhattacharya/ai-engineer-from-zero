# Setup and first API call: storyboard

**Claim:** Before you use a reply, read why the model stopped: an empty answer can mean that the thinking used the cap.

**The idea:** A function of Max gets an empty reply from a model, and no error. He knows this from an exam at his evening school: his notes on the rough paper used the whole hour, and the answer sheet stayed empty. The model also makes notes before it answers, and one cap covers the notes and the answer. The stop reason says it.

| Real thing | In the story |
|---|---|
| The thinking block | The rough paper with the notes |
| The text block | The answer sheet |
| max_tokens, the cap | The one hour of the exam |
| The stop reason | The words of the teacher on the sheet: time is over |

## Where the comparison stops

1. In an exam, the student sees the clock. The video does not say that the model knows its cap.
2. The helper file, the old temperature line and the key have no partner in the exam. They are shown flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The reply is empty |  | 37 s |
| 2 | An empty reply |  | 23 s |
| 3 | One hour, two kinds of paper | 3D | 22 s |
| 4 | The hour is over | 3D | 26 s |
| 5 | The model has rough paper too |  | 33 s |
| 6 | One request | Flat | 33 s |
| 7 | One reply | Flat | 34 s |
| 8 | One file knows the differences |  | 38 s |
| 9 | One call with an SDK | Flat | 32 s |
| 10 | Read each line | Flat | 35 s |
| 11 | Sixty tokens of notes |  | 33 s |
| 12 | Two ways to repair it |  | 37 s |
| 13 | Read a block by its type | Flat | 27 s |
| 14 | An old line stops the script |  | 38 s |
| 15 | A key is your choice | Flat | 34 s |
| 16 | When to use which way |  | 42 s |
| 17 | Dos and don’ts |  | 49 s |
| 18 | The whole picture, and your turn | Flat | 25 s |

Total: about 9:57.

### 1. The reply is empty

**Picture:** A customer, and a board for the text of the AI model with a post at its end, the limit. The model writes notes to itself until the board is full. The answer comes last, finds no place, turns to clay and falls down. The reminder of the customer is empty. Then the name, API call, and the promise.

1. Your app asks an AI model for one short line: a reminder to pay a bill.
2. The model works for some seconds, and it writes a lot of text.
3. But your customer opens the reminder, and it is empty. Your app shows no error.
4. The model used its space for notes to itself, and a length limit stopped it before the answer.
5. You find the cause in the API call: one request from your code, and one reply from the model.
6. In this video, you send one call, read each part of the reply, and repair an empty answer.

### 2. An empty reply

**Picture:** Max with his editor: a small function that asks a model for a reminder. The terminal shows an empty line and no error.

1. This happened to Max, a developer: his team builds an app that pays bills.
2. His function is small: it sends one bill to the model, and it gives back the text.
3. He runs it for a water bill, and the terminal shows only an empty line.
4. The program came to its normal end, so nothing tells him where to look.

### 3. One hour, two kinds of paper

**Picture:** The classroom of the evening school. Max at a desk, the teacher in front. Rough paper and answer sheet, large, at the right.

1. Max knows this problem from an exam at his evening school.
2. The exam takes one hour, and each student gets two kinds of paper.
3. The rough paper is for notes: first ideas, and small calculations.
4. The answer sheet is for the answer.
5. At the end, the teacher reads only the answer sheet.

### 4. The hour is over

**Picture:** The same room. The rough paper fills with notes, the bar of the hour fills. The answer sheet stays empty. The words of the teacher.

1. Max starts with his notes, because the first question is hard.
2. He fills the rough paper with one idea after the other.
3. His notes are good, but they use the whole hour.
4. The teacher takes the answer sheet, and it is empty.
5. She writes on it: the time is over.
6. So the sheet is empty for one reason: he had no time left.

### 5. The model has rough paper too

**Picture:** Four pairs, exam at the left and the call at the right. They come one after the other.

1. Many models also make notes before they answer, and this is called thinking.
2. The code of Max sets a cap, a limit for the length of the reply: this is the hour.
3. The notes and the answer share the cap, so the notes can use all of it.
4. Then the answer is empty, like the sheet of Max.
5. The reply also says why the model stopped, but Max did not read this part.
6. To find it, he looks at one model call from close up.

### 6. One request

**Picture:** The code of Max at the left, the local model at the right. The JSON of the request fills line by line.

1. A model call begins with one web request.
2. The code of Max sends a small text in the format JSON: names, and a value for each name.
3. The first name is model: the exact name of the model that must answer.
4. The second name is messages, a list with each message of the chat.
5. Each message has a role, which says who wrote it, and the content, its text.
6. This request goes to a local model on his own computer, so it costs nothing.

### 7. One reply

**Picture:** The real reply. Three parts light up: text, finish reason, usage.

1. The model sends a JSON text back, and Max reads three parts of it.
2. The first part is the answer: a short reminder to pay the bill.
3. The second part is the finish reason, also called the stop reason: it says why the model stopped.
4. The third part is the usage: it counts tokens, small pieces of text.
5. This call used nineteen tokens for the question and seventeen for the answer.
6. A paid service works the same way, but it needs a key, and each token has a price.

### 8. One file knows the differences

**Picture:** Three providers with their formats. Then the scripts at the left, the helper in the middle, the providers at the right.

1. A provider is a company or a program that runs models, and Max can use three.
2. Ollama runs the local model, and OpenAI and Claude are paid services.
3. OpenAI and Claude use different formats for a request, and Ollama understands both.
4. Must each script know these differences? No, because Max puts them into one helper file.
5. Each of his scripts calls one function in this file, with the name chat.
6. One setting picks the provider, and without a setting it is the local model.
7. When Max wants another provider, he changes this setting, and his scripts stay the same.

### 9. One call with an SDK

**Picture:** Real code of first_call.py, line by line. At the right what each line is for.

1. The function chat gives only the text back, so to see the whole reply, Max makes one call himself.
2. He uses the SDK of Claude: a library that puts the web request into a normal function.
3. The call still goes to the local model, because Ollama accepts the format of Claude.
4. Max gives the function the name of the model and the list of messages.
5. He also gives it a cap, with the name max tokens: the model cannot write more tokens than this.

### 10. Read each line

**Picture:** The real output of first_call.py, line by line, with a short meaning beside each line.

1. Max asks a new question, and the script prints each part of the reply.
2. The reply is a list of content blocks, and each block has a type.
3. This reply has one block, and its type is text: that is the answer.
4. The stop reason is end turn, so the model came to the end of its answer.
5. The call used twenty-five tokens for the input and thirty-seven for the output.
6. A paid service also puts an ID on each reply, and its support asks for this ID after an error.

### 11. Sixty tokens of notes

**Picture:** The reminder again, now with all parts of the reply. Sixty small squares fill with notes.

1. Now Max runs his reminder function again, and he prints the same parts of the reply.
2. This reply has one block, but its type is thinking, and not text.
3. The stop reason is max tokens, so the cap stopped the model.
4. The cap in his function is only sixty tokens, and the notes used all sixty.
5. No token stayed for the answer, so the answer has zero characters.
6. That is the empty line in the terminal, and nothing in his code looked at the stop reason.

### 12. Two ways to repair it

**Picture:** Two bars: a cap of 300 and thinking off with the cap of 60. Then the check in the editor.

1. Max can repair this in two ways: set a larger cap, or turn the thinking off.
2. First he tries a cap of three hundred tokens, but this model writes long notes and uses all of it.
3. Then he turns the thinking off, and he sets the old cap of sixty.
4. Now the reminder is there, and it needs only twenty-one tokens.
5. A short reminder needs no long notes, so Max keeps this repair.
6. He also adds a check: if the stop reason is max tokens, the function raises an error.
7. So the next empty reply cannot hide.

### 13. Read a block by its type

**Picture:** Two replies as rows of blocks. The old line takes the first block and fails. The new line takes the text blocks.

1. Old code often takes the first block of the reply and reads its text.
2. This works when the answer is the only block.
3. But when the model thinks first, the first block is the thinking, and it has no text field.
4. Then the old line fails with an error.
5. The better line looks at the type of each block, and it takes only the blocks of type text.

### 14. An old line stops the script

**Picture:** The old script from a tutorial with the line temperature=0.7, the SDK as a gate, the real error. Then the line goes out.

1. Then Max tries an old script for Claude from a tutorial, and it stops with an error.
2. One line sets the temperature, a number for how much chance the model uses for each token.
3. Each request to Claude carries a date, the API version: it says which rules the server uses.
4. The current rules have no temperature, so the SDK of Claude does not accept this line.
5. It raises a type error, and it stops the call before a request leaves the computer.
6. The repair is small: Max deletes the line, and he writes the tone that he wants into his message.

### 15. A key is your choice

**Picture:** The free local model at the left. At the right three steps for a paid service.

1. The reminder of Max needs no key, because its model is on his own computer.
2. A paid service has larger models, but it needs a key: a password that can spend your money.
3. So first, set a spend limit for each month. Then a loop that does not stop cannot cost much.
4. Then type the key as hidden input into one terminal window, and it is gone when the window closes.
5. And never write a key into a file, because a line that you delete stays in the Git history.

### 16. When to use which way

**Picture:** Three places of a model call in the work of a developer. Then three questions, and the best way at the right.

1. You meet a model call in a function of your app, or in a script that runs each night.
2. You also read a reply in a log, when a customer reports an empty text.
3. Which way fits your code? Ask three questions.
4. Can normal code do the job, such as a reminder with a fixed text?
5. If yes, you need no model.
6. Do you need only the text of the answer?
7. If yes, call the function chat in your helper file.
8. Do you need the stop reason, the blocks or the tokens?
9. If yes, make the call with the SDK, and read the whole reply.

### 17. Dos and don’ts

**Picture:** Two columns that fill row by row: four things to do, four things that you do not do.

1. Some habits save you hours with model calls.
2. Read the stop reason before you use the text, because an empty answer gives no error.
3. Write the tokens of each call to your log, because they are the cost.
4. Keep the name of the model in one place, because the names change.
5. Set a spend limit before the first paid call, because a loop can send many calls.
6. Do not set a small cap for a model that thinks first, or the notes use all of it.
7. Do not take the first block by its position, because it can be the thinking.
8. Do not copy the settings of an old tutorial, because the rules change with each version.
9. And do not write a key into a file, because Git keeps it.

### 18. The whole picture, and your turn

**Picture:** One request, one reply, and the three things to read. Then the next action.

1. One model call is one request and one reply.
2. Before you use a reply, look at three things: the block types, the stop reason, and the tokens.
3. Is the answer empty, and the stop reason is max tokens? Then the thinking used the cap.
4. Now make the helper file, and run your first call.
5. Then ask for each reply: why did the model stop?

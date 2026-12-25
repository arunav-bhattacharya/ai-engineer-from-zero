# Setup and first API call: storyboard

**Claim:** Before you use a reply, read why the model stopped: an empty answer can mean that the thinking used the cap.

**The idea:** An old script of Max fails, so he looks at one model call from close up: one request and one reply. A reply can come back with no answer in it. Max knows this from an exam at his evening school: his notes on the rough paper used the whole hour, and the answer sheet stayed empty. The model also makes notes before it answers, and one cap covers the notes and the answer.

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
| 1 | The old script fails | Flat | 23 s |
| 2 | One request | Flat | 30 s |
| 3 | One reply | Flat | 30 s |
| 4 | Three providers, two formats | Flat | 27 s |
| 5 | One file knows the differences | Flat | 25 s |
| 6 | One call with an SDK | Flat | 28 s |
| 7 | Read each line | Flat | 31 s |
| 8 | A reply with no answer | Flat | 23 s |
| 9 | One hour, two kinds of paper | 3D | 20 s |
| 10 | The hour is over | 3D | 26 s |
| 11 | The model has rough paper too | Both | 26 s |
| 12 | Sixty tokens, two times | Flat | 32 s |
| 13 | Read a block by its type | Flat | 25 s |
| 14 | The line that stops the script | Flat | 32 s |
| 15 | Say it in the prompt | Flat | 18 s |
| 16 | A key is your choice | Flat | 31 s |
| 17 | Why did it stop? | Flat | 24 s |

Total: about 7:28.

### 1. The old script fails

**Picture:** Max and his editor with the old script. An error. The model at the right gets nothing.

1. Max copies a script from an old tutorial into his editor.
2. The script must ask a model for a short text about his bill.
3. But it stops with an error, and no request leaves his computer.
4. Max can only guess, because he does not know what one model call looks like.
5. So he starts again with the smallest call that works.

### 2. One request

**Picture:** The code of Max at the left, the local model at the right. The JSON of the request fills line by line.

1. A model call begins with one web request.
2. The code of Max sends a small text in the format JSON: names, and a value for each name.
3. The first name is model: the exact name of the model that must answer.
4. The second name is messages, a list with each message of the chat.
5. Each message has a role, which says who wrote it, and the content, its text.
6. This request goes to a local model on his own computer, so it costs nothing.

### 3. One reply

**Picture:** The real reply. Three parts light up: text, finish reason, usage.

1. The model sends a JSON text back, and Max reads three parts of it.
2. The first part is the answer: a short reminder to pay the bill.
3. The second part is the finish reason, which says why the model stopped.
4. The third part is the usage: it counts tokens, small pieces of text.
5. This call used nineteen tokens for the question and seventeen for the answer.
6. A paid service works the same way, but it needs a key, and each token has a price.

### 4. Three providers, two formats

**Picture:** Three provider cards. Two formats as connectors. Three scripts with many lines to them.

1. A provider is a company or a program that runs models, and Max can use three.
2. Ollama runs the local model, with no key and no cost.
3. OpenAI and Claude are paid services.
4. OpenAI has a request format with the name Chat Completions, and Ollama accepts it too.
5. Claude has another format with the name Messages, and Ollama also accepts this one.
6. Max has many scripts. Must each script know all these differences?

### 5. One file knows the differences

**Picture:** The scripts at the left, the helper in the middle, the providers at the right.

1. No, because Max puts the differences into one helper file.
2. Each of his scripts calls one function in this file, with the name chat.
3. It takes a list of messages, and it gives the text of the answer back.
4. One setting picks the provider, and without a setting it is the local model.
5. When Max wants another provider, he changes this setting, and his scripts stay the same.

### 6. One call with an SDK

**Picture:** Real code of first_call.py, line by line. At the right what each line is for.

1. The helper gives only the text, so for the whole reply Max makes one call himself.
2. He uses the SDK of Claude: a library that puts the web request into a normal function.
3. The call still goes to the local model, because Ollama accepts the format of Claude.
4. Max gives the function the name of the model and the list of messages.
5. He also gives it a cap, with the name max tokens: the model cannot write more tokens than this.

### 7. Read each line

**Picture:** The real output of first_call.py, line by line, with a short meaning beside each line.

1. Now the script prints each part of the reply.
2. The reply is a list of content blocks, and each block has a type.
3. This reply has one block, and its type is text: that is the answer.
4. The stop reason is end turn, so the model came to the end of its answer.
5. The call used twenty-five tokens for the input and thirty-seven for the output.
6. A paid service also puts an ID on each reply, and its support asks for this ID after an error.

### 8. A reply with no answer

**Picture:** The same question with a cap of 60. The reply window: one block thinking, max_tokens, 0 characters.

1. But a reply can also come back with no answer in it.
2. Max asks the same question again, with a cap of only sixty tokens.
3. This time the reply has one block, but its type is thinking, and not text.
4. The stop reason is max tokens, and the answer has zero characters.
5. The model did not crash. So where is the answer?

### 9. One hour, two kinds of paper

**Picture:** The classroom of the evening school. Max at a desk, the teacher in front. Rough paper and answer sheet, large, at the right.

1. Max knows this problem from an exam at his evening school.
2. The exam takes one hour, and each student gets two kinds of paper.
3. The rough paper is for notes: first ideas, and small calculations.
4. The answer sheet is for the answer.
5. At the end, the teacher reads only the answer sheet.

### 10. The hour is over

**Picture:** The same room. The rough paper fills with notes, the bar of the hour fills. The answer sheet stays empty. The words of the teacher.

1. Max starts with his notes, because the first question is hard.
2. He fills the rough paper with one idea after the other.
3. His notes are good, but they use the whole hour.
4. The teacher takes the answer sheet, and it is empty.
5. She writes on it: the time is over.
6. So this empty sheet does not say that Max knows nothing. It says that he had no time left.

### 11. The model has rough paper too

**Picture:** Four pairs, exam at the left and the reply at the right. They come one after the other.

1. Many models also make notes before they answer, and this is called thinking.
2. The thinking is the rough paper: hidden text in a block of its own.
3. The text block is the answer sheet, and it comes after the thinking.
4. Max tokens is the hour: one cap for the notes and the answer together.
5. And the stop reason is the sentence of the teacher: it says that the cap stopped the model.

### 12. Sixty tokens, two times

**Picture:** Two bars of 60 tokens. With thinking: all 60 are notes. Without: 36 for the answer. Below the two repairs.

1. In the test of Max, the thinking used all sixty tokens, and no token stayed for the answer.
2. Then he turned the thinking off and asked again, with the same cap.
3. Now the full answer needed only thirty-six tokens.
4. So you can repair an empty answer in two ways: set a larger cap, or turn the thinking off.
5. A cap of three hundred was still too small for the thinking on our computer.
6. So the helper file does both: no thinking, and a cap of more than four thousand tokens.

### 13. Read a block by its type

**Picture:** Two replies as rows of blocks. The old line takes the first block and fails. The new line takes the text blocks.

1. Old code often takes the first block of the reply and reads its text.
2. This works when the answer is the only block.
3. But when the model thinks first, the first block is the thinking, and it has no text field.
4. Then the old line fails with an error.
5. The better line looks at the type of each block, and it takes only the blocks of type text.

### 14. The line that stops the script

**Picture:** The old script with the line temperature=0.7, the Claude SDK as a gate, the model behind it. The real error.

1. Now Max looks at his old script again, and he finds the line that stops it.
2. It sets the temperature, a number for how much chance the model uses for each token.
3. Many old tutorials have this line, but the rules of Claude changed.
4. Each request carries an API version, a date that says which rules the server uses.
5. The version of the new SDK has no temperature, so the SDK does not accept this line.
6. It raises a type error, and it stops the call before a request leaves the computer.

### 15. Say it in the prompt

**Picture:** The line goes out. The wish goes into the message. Below the three providers and who gets a temperature.

1. The repair is small: Max deletes the line.
2. He writes the tone and the length that he wants into his message.
3. The local model still accepts a temperature, so the helper sends it only to such a model.
4. Now the same script works with each provider.

### 16. A key is your choice

**Picture:** The free local model at the left. At the right three steps for a paid service.

1. Max did all this without a key, because his model is on his own computer.
2. A paid service has larger models, but it needs a key: a password that can spend your money.
3. So first, set a spend limit for each month. Then a loop that does not stop cannot cost much.
4. Then type the key as hidden input into one terminal window, and it is gone when the window closes.
5. And never write a key into a file, because a line that you delete stays in the Git history.

### 17. Why did it stop?

**Picture:** One request, one reply, and the three things to read. Then the next action.

1. One model call is one request and one reply.
2. Before you use a reply, look at three things: the block types, the stop reason, and the tokens.
3. Is the answer empty, and the stop reason is max tokens? Then the thinking used the cap.
4. Now make the helper file, and run your first call.
5. Then ask your first reply: why did the model stop?

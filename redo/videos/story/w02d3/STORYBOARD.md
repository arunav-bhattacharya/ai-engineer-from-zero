# Context window: storyboard

**Claim:** The context window is one space for the whole call, and the answer needs room there too. Plan what goes in, or an important fact can fall out.

**The idea:** Grace is the developer of a support app. A customer gets a wrong refund date, and the log shows no error. The comparison comes one time, near the start: a cook who reads only a full whiteboard. After it, the story is only the work of Grace: what fills the window, how a server cuts text, and the repair from the log to the pull request.

| Real thing | In the story |
|---|---|
| The text of one call | The whiteboard in the kitchen |
| The model | The cook of this week, who knows only what is on the board |
| The server that cuts the text | The helper with the cloth |
| The fact that was cut | Two guests without nuts |

## Where the comparison stops

1. A cook can ask about a gap. A model answers from what is left, and it sounds sure.
2. The two answers come from a small model on a laptop (qwen3.5:4b, temperature 0). It got the last four notes, and then the five notes that a small embedding model put first. The notes in that run are shorter than the 450 tokens of the example.
3. The cut is a measured run: a prompt of 6,032 tokens, a window of 4,096, and 2,051 tokens kept. The sizes of the call, the log lines and the picture of /context are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The date that fell out |  | 43 s |
| 2 | A wrong date, and no error |  | 32 s |
| 3 | What the app sends |  | 34 s |
| 4 | The cook reads only the board |  | 29 s |
| 5 | The helper wipes a line |  | 35 s |
| 6 | The context window |  | 37 s |
| 7 | What must fit |  | 30 s |
| 8 | A cut with no error |  | 37 s |
| 9 | A chat sends everything again |  | 34 s |
| 10 | Your coding assistant has a window too |  | 40 s |
| 11 | Is a bigger window the answer? |  | 37 s |
| 12 | The full job: find the cut |  | 33 s |
| 13 | The full job: plan the call |  | 39 s |
| 14 | The full job: test the repair |  | 36 s |
| 15 | Less text, or a bigger window? |  | 42 s |
| 16 | Dos and don’ts |  | 49 s |
| 17 | The whole picture, and your turn |  | 36 s |

Total: about 10:20.

### 1. The date that fell out

**Picture:** A customer in a cafe, the phone with the chat, and behind the scene the space that the model can read. The message with the refund date stands at the top, and a long chat fills the space below it: 1, 13, 40 messages. One more message pushes the date out, and it falls down. The customer asks, and the wrong reply comes. Then the name of the topic, and the date gets a place that stays.

1. A customer writes to your support app: an agent promised my refund by June twelfth.
2. An AI model writes the answers, and each new message takes some of the space that it can read.
3. After a long chat, the space is full, and the oldest message falls out: the one with the date.
4. Now the customer asks: when does my refund come?
5. The app says seven to ten business days. It sounds sure, it is wrong, and no error comes.
6. This space is the context window: all the text that a model can read for one answer.
7. In this video, you see what fills it, what falls out, and how to keep the important facts in.

### 2. A wrong date, and no error

**Picture:** Grace, the issue on GitHub, the notes of the case in the database, and the log of the app with no error.

1. Grace is a developer, and she builds such an app for a card company.
2. This morning, the same problem waits for her as an issue on GitHub.
3. The app gave one answer to the customer, and the agent had promised another date.
4. Grace opens the case in the database, and note three has that date.
5. Then she opens the log of the app, and it shows no error.
6. The app sent all twelve notes, so where did note three get lost?

### 3. What the app sends

**Picture:** One call from the left to the right: three parts of text in the app, the model, the answer. Under it, the next call starts empty.

1. Grace looks at one call: the text that the app sends to the model for one answer.
2. This call has three parts.
3. The instructions tell the model how to help: use the notes, and be short.
4. Then come the twelve notes of the case, and last the question of the customer.
5. The model reads this text and writes the answer.
6. It knows the case only from the text in this call.
7. After the answer it keeps nothing, so the next call must bring all the text again.

### 4. The cook reads only the board

**Picture:** The kitchen of a community center: Grace, the cook, and the whiteboard, large at the right.

1. Grace knows this problem from a kitchen.
2. On Sundays, she helps in a community center, where she plans a lunch each week.
3. A volunteer cooks this lunch, and each week it is another person.
4. The cook was not at the meetings, so he knows nothing about the guests.
5. He reads the whiteboard in the kitchen, and he cooks what it says.
6. But the board has a fixed size, and today it is full.

### 5. The helper wipes a line

**Picture:** The helper wipes the oldest line, and the cook starts to make a nut cake. Then each real part gets its place.

1. A helper wants to add a line: the delivery comes at nine.
2. She finds no space, so she wipes the oldest line.
3. That line said: forty guests, two without nuts.
4. The cook cannot see that a line is gone, because the board looks normal.
5. So he starts to make a nut cake.
6. Now the real parts: the cook is the model, and the board is the text of one call.
7. The helper is the server that runs the model, because it can cut text that does not fit.

### 6. The context window

**Picture:** One frame with a fixed size. Its name in two words, then its size in tokens, from small to very large.

1. The space for one call has a name: the context window.
2. Context is all the text that the model can use for its answer.
3. The window is the limit: the most text that fits in one call.
4. Its size is counted in tokens, the small pieces of text that a model reads.
5. In English, one token is about four characters.
6. A small window has about four thousand tokens, and a very large one has a million.
7. The model of Grace runs on a small server of her team, so its window has about four thousand.

### 7. What must fit

**Picture:** The window as a frame, and all parts of the call on one scale. The last part goes over the edge.

1. All parts of a call share this one window, so Grace counts them.
2. The instructions need six hundred tokens.
3. The question of the customer is short, so eighty is enough.
4. Each note needs about four hundred fifty tokens, so twelve notes need five thousand four hundred.
5. The answer needs room in the same window, and the app keeps five hundred for it.
6. Together that is six thousand five hundred eighty, so it does not fit.

### 8. A cut with no error

**Picture:** Two servers and what they do with a long text. Then the measured cut, and the twelve notes with only four left.

1. What happens to a text that does not fit? Each server has its own way.
2. Some services send an error, and an error is easy to find.
3. The server of Grace uses Ollama, a program that runs models on your own computer.
4. Ollama can cut the text and say nothing.
5. In our test with six thousand tokens, it kept five at the start and two thousand at the end.
6. For this case, the instructions go too, and only the last four notes stay.
7. Note three is gone, and the model answers from what is left.

### 9. A chat sends everything again

**Picture:** Bars for the questions of one chat. Each bar is longer, because the old text goes along.

1. Twelve notes can fill a window, and a long chat can fill it too.
2. You know the reason: the model keeps nothing from the last call.
3. So the app saves the chat, and it sends all of it again with each new question.
4. In our example, question one sends six hundred tokens, and question twenty over six thousand.
5. All twenty together send seventy thousand tokens, and a paid service counts each one.
6. So a chat that worked in the morning can lose its first lines in the afternoon.

### 10. Your coding assistant has a window too

**Picture:** The terminal with /context: a bar for each thing in the window. Then the two commands that make room.

1. Your coding assistant has a window too, so look at the one that Grace uses, Claude Code.
2. She types slash context, and it shows what fills the window.
3. The rules of the project are in it, the files that it read, and the chat.
4. The biggest part is a build log that Grace pasted, but only a few lines of it show the error.
5. Next time, she pastes only the lines around the error.
6. For a new task, she types slash clear, and the chat starts empty.
7. For the same long task, she types slash compact, and a short summary replaces the old chat.

### 11. Is a bigger window the answer?

**Picture:** Three window sizes as bars. Under them the study: a few right pages against a pile of pages.

1. Can Grace take a bigger window for her app? Sometimes that is the right step.
2. In Ollama, the window is a setting, and a small computer starts with four thousand tokens.
3. Her model allows over two hundred thousand, but a bigger window needs more memory.
4. And more text does not always give a better answer.
5. One study tested eighteen models with questions about old chats.
6. Three hundred tokens of the right text gave better answers than a hundred thousand of everything.
7. The name for this is context rot: the text gets longer, and the answers get worse.

### 12. The full job: find the cut

**Picture:** Five questions at the left. At the right the new line of code, and the log with two numbers.

1. Now Grace repairs her app, and the job has five questions.
2. Question one: was text cut?
3. The server sends a count with each answer: the tokens that the model read.
4. So Grace writes two numbers to the log: how much she sent, and how much the model read.
5. She asks the question of the customer again, and looks at the log.
6. The app sent about six thousand tokens, but the model read only two thousand.
7. So yes, the server cut the text.

### 13. The full job: plan the call

**Picture:** The same questions. At the right the window fills in the right order: answer, instructions, question, five notes.

1. Question two: how much fits in her window?
2. Grace starts with the answer, and keeps five hundred tokens for it.
3. Then she takes six hundred for the instructions, and eighty for the question.
4. Now about two thousand nine hundred are left, and that is enough for six notes.
5. She sends only five and keeps some room free, because her own count is not exact.
6. Question three: which five notes?
7. The app takes the notes that are closest to the question, and note three is the first of them.
8. The lesson Embeddings shows how code finds the closest text.

### 14. The full job: test the repair

**Picture:** The same questions. At the right the new answer, the two numbers, the test, and the pull request.

1. Question four: is the answer right now?
2. Grace asks again, and the app says: eighty-four dollars, by June twelfth.
3. The two numbers in the log are close, so no text was cut.
4. The model is the same as before, and only the text in the window is new.
5. Question five: can this fault come back without a sign?
6. So Grace writes a test. It compares the two numbers, and it fails when text was cut.
7. She opens a pull request, her teammate says yes, and the repair goes into the app.

### 15. Less text, or a bigger window?

**Picture:** Three questions from top to bottom, and the best choice for each one at the right.

1. So when do you send less text, and when do you take a bigger window?
2. Does the answer need only a part of the text?
3. Then send only that part: it costs less, and the answer starts earlier.
4. Does the answer need all of it, for example a summary of the full case?
5. Then take a bigger window, or summarize the text in parts.
6. Is it one fact that must always be right, for example a date that an agent confirmed?
7. Then give it a field in the database, and send this field in each call.
8. And for a short question with a short text, you need no plan.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. A few rules keep your window clean.
2. Keep room for the answer first. With no room, the answer stops in the middle.
3. Log how much you send and how much the model reads, because a cut has no error.
4. Set the size of the window yourself, because the start value can be small.
5. Start an empty chat for a new task, because old text still costs tokens.
6. Do not paste a full log or book, because text that you do not need can hurt the answer.
7. Do not trust an answer only because it sounds sure.
8. Do not send a chat without a limit: write a summary of the old part.
9. And do not keep an important fact only in the chat, because a summary can lose it.

### 17. The whole picture, and your turn

**Picture:** The app, the window with its parts, the model and the answer, and the log with two numbers. Under it: a small table for the project of the viewer.

1. Look at the whole picture one more time.
2. The app sends the instructions, the question and the best notes in one call.
3. All of it shares one window, and the answer has its own room there.
4. If the text is too long, the server can cut it with no error.
5. So the app compares two numbers: sent and read.
6. Now open a project of your own, and find one call to a model.
7. Write down the size of its window, the tokens that you send, and the tokens that the model reads.

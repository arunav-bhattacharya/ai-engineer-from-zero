# Review: storyboard

**Claim:** Each request takes one path with five stops, so when a bot acts strangely with no error, first name the stop, then measure it.

**The idea:** Helen has three tickets for her support bot, and the log shows no error. She does not read all of the code. She walks the path of one request, tokens, window, attention, scores and one pick, gives each ticket its stop, and solves each one with a small script. So the review of the section is one piece of real work.

| Real thing | In the story |
|---|---|
| Ticket one: a high cost | Stop one, the tokens |
| Ticket two: a lost rule | Stop two, the window |
| Ticket three: two answers | Stop five, the pick |

## Where the comparison stops

1. This is a review, so it has no comparison with real life. All pictures show software.
2. The company and the tickets are the story. The token counts, the chances, the tests and the three runs are real outputs of the labs.
3. The sizes of the chat (560 tokens, and 310 more for each turn) are the example values of history_growth.py.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Three complaints, no error |  | 42 s |
| 2 | Three tickets and no error |  | 29 s |
| 3 | One path with five stops |  | 26 s |
| 4 | Stop one: tokens |  | 25 s |
| 5 | Stop two: the window |  | 25 s |
| 6 | Stop three: attention |  | 24 s |
| 7 | Stops four and five: scores, one pick |  | 30 s |
| 8 | Which stop has the fault? |  | 32 s |
| 9 | Ticket one: the cost |  | 32 s |
| 10 | Ticket two: the lost rule |  | 31 s |
| 11 | Keep the rules, drop old messages |  | 28 s |
| 12 | Ticket three: two answers |  | 30 s |
| 13 | Numbers for a first estimate |  | 32 s |
| 14 | When to use the path, and when not |  | 29 s |
| 15 | Learn the path from memory |  | 36 s |
| 16 | Dos and don’ts |  | 41 s |
| 17 | The whole picture, and your turn |  | 32 s |

Total: about 8:42.

### 1. Three complaints, no error

**Picture:** Helen, a developer, and her support bot, a closed case. Three complaints stick on its door, and the log shows no error. Then the door opens and shows the five stops, one below the other, and each complaint goes to its stop.

1. Your support bot worked well for a long time, but today three complaints come in.
2. One question in Hindi costs you four times as much as the same question in English.
3. One customer gets the promise of a refund, and your rules do not permit that.
4. And one customer asks the same thing two times, and gets two different answers.
5. No error comes, so you do not know which part of the bot has the fault.
6. This review of the last lessons opens the bot: five stops from the question to the answer.
7. At the end, you can name the stop behind a strange answer, measure it, and repair it.

### 2. Three tickets and no error

**Picture:** The board of Helen in her browser: three tickets. The log of the bot at the right: each call is OK.

1. Helen is a developer, and she looks after such a support bot for a company that pays bills.
2. The three complaints are tickets on her board now.
3. Ticket one is the cost, ticket two is the lost rule, and ticket three is the two answers.
4. The log shows status two hundred for each call, and that means success.
5. An error text names the place, but this log has none, so she needs a plan.

### 3. One path with five stops

**Picture:** The path from the prompt to the reply: five stops on one line, and the way back for the next token.

1. She starts with the path that each request takes, from the prompt to the reply.
2. The path has five stops: tokens, window, attention, scores, and one pick.
3. The earlier lessons explain each of them, and now you use them together.
4. Each stop has its own kind of fault.
5. So Helen does not read all of her code: she asks which stop a ticket belongs to.

### 4. Stop one: tokens

**Picture:** The sentence of a customer, the tokenizer, and seven pieces. Under it one row of the bill.

1. Take one sentence of the bot: your bill is due on Friday.
2. The model does not read words, so a tokenizer cuts the text into small pieces.
3. These pieces are tokens, and here it makes seven.
4. A provider counts tokens for the price, and the window counts tokens too.
5. So if a tokenizer makes more pieces from a text, this text costs more.

### 5. Stop two: the window

**Picture:** The window of one call as a stack: rules, chat, new question, room for the reply.

1. The tokens go into the window, all the text that the model can see in one call.
2. The rules of the bot stand at the start.
3. Then comes the chat so far, and then the new question.
4. The reply needs room there too.
5. The bot of Helen runs on a small server, and its window has only about four thousand tokens.

### 6. Stop three: attention

**Picture:** The seven tokens in one row. The word due looks back: a thick arc to bill, thin arcs to the others.

1. Now the model reads the tokens in the window.
2. Look at the word due: what is due here?
3. Attention lets this token look back at the tokens before it.
4. It takes the most from the word bill, so the model knows what is due.
5. But attention reads only the window: a rule that is not in it has no effect.

### 7. Stops four and five: scores, one pick

**Picture:** The start of a reply and five possible next words with their chances. One is picked and goes to the end of the text.

1. Now take the start of a reply: your credit card payment is. The bot must write the next word.
2. The model gives each possible next token a score, and the scores become chances.
3. In our example, the word due gets seventy-one percent, and the word late gets sixteen.
4. Then one token is picked, and a small chance can win too.
5. The token goes to the end of the text, and the path starts again for the next one.

### 8. Which stop has the fault?

**Picture:** A table that fills row by row: the ticket, the question of Helen, the stop.

1. Now read the three tickets again.
2. Pause, and find the stop for each one.
3. The first ticket is about the cost, and the price counts tokens, so it is stop one.
4. The second one is about a rule that got lost in a long chat, so it is the window.
5. The third one has the same text and two answers, so it is the pick at the end.
6. Helen has three places to look now, and she needs one small script for each.

### 9. Ticket one: the cost

**Picture:** The terminal with the script and its real counts. Two pairs of bars: old tokenizer, new tokenizer.

1. She counts the tokens of one sentence, first in English and then in Hindi.
2. With the old tokenizer of her model, English needs seven tokens, and Hindi needs twenty-nine.
3. So the ticket is right: four times as many tokens, and four times the price for the input.
4. Then she counts again, with the tokenizer of a newer model.
5. Now Hindi needs only nine.
6. So she writes the two counts into the ticket, and she tests price and answers of the newer model.

### 10. Ticket two: the lost rule

**Picture:** A chart: one bar for each turn, and the line of the window. The bars cross the line at turn thirteen.

1. A model remembers nothing, so the bot sends the whole chat again in each turn.
2. The first turn sends five hundred sixty tokens.
3. Each turn adds about three hundred more: one question and one answer.
4. At turn thirteen, the call is larger than the small window.
5. Then the server cuts the start of the text with no error, and the rules stand at the start.
6. So the bot did not forget the rule: the model never got it.

### 11. Keep the rules, drop old messages

**Picture:** The dark editor with the function fit. At the right the chat before and after. The terminal: 2 passed.

1. The repair is a small function that runs before each call.
2. It always keeps the rules and the newest question.
3. While the chat is too long, it removes the oldest message.
4. Helen tests it with a chat of thirty turns and almost ten thousand tokens.
5. About three thousand are left after it, so the reply has room, and the rules are still there.
6. Both tests pass, so she closes the ticket.

### 12. Ticket three: two answers

**Picture:** The terminal with three runs at temperature zero and three runs at a higher one.

1. For the last ticket, she looks at the pick, because it works with chances.
2. One setting changes these chances, and its name is temperature.
3. A low temperature makes the best token win almost each time.
4. Helen runs the same request three times at temperature zero, and she gets one answer.
5. At a higher temperature, she gets three different ones.
6. So the bot gets a low value, but some hosted models do not accept this setting.

### 13. Numbers for a first estimate

**Picture:** A small table with four numbers. Then one example goes through it: characters, tokens, window, price.

1. Many tickets start with a number, so keep four of them in your head.
2. In English, one token is about four characters.
3. A small window holds about four thousand tokens, and a large hosted one about one million.
4. A small hosted model costs about ten cents for one million input tokens.
5. So a text of four thousand characters has about one thousand tokens, and it fits everywhere.
6. This is only an estimate, so count the real tokens before you promise a budget.

### 14. When to use the path, and when not

**Picture:** Three questions from top to bottom, each with the first thing to do at the right.

1. Do you always start with the path? Ask three questions first.
2. Does the log show an error?
3. Then read the error, because it often names the fault.
4. Is a fact of your company wrong or not known?
5. Then give the model the right page, because no setting can add a fact.
6. Does the call succeed, but the cost or the answer is strange?
7. Then use the path, and find the stop.

### 15. Learn the path from memory

**Picture:** The file with seven functions, one for each stop, and the check script. Two bars: mixed practice, one kind at a time.

1. The three tickets are closed, but the next one comes with no notes, so learn the path by heart.
2. The page of this lesson has a file with seven empty functions, the math of the stops.
3. Write each function from memory, and a script on the page tells you which one is wrong.
4. Then answer questions about all stops in a mixed order, because tickets come mixed too.
5. In one study, students who mixed the questions got sixty-three percent in a later test.
6. Students who practiced one kind at a time got only twenty.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do, three things not to do, each with its reason.

1. A few rules help with the next ticket.
2. Write the token counts into the log, because they show the cost and a cut.
3. Name the stop first, because then you know which script to run.
4. Test with a long chat, because a short one never fills the window.
5. Count with the tokenizer of your model, because each one cuts text in its own way.
6. Do not count words for a budget, because the price counts tokens.
7. Do not blame the model first, because it can answer only from the window.
8. Do not change two things at one time, because then you do not know what helped.

### 17. The whole picture, and your turn

**Picture:** The five stops with the three tickets at their places. Under it: three things to do.

1. Look at the whole path one more time.
2. Text becomes tokens, and the tokens fill the window.
3. Attention joins them, the model scores the next token, and one is picked.
4. The cost was stop one, the lost rule was stop two, and the two answers were stop five.
5. Now open a strange answer in your own project.
6. Name the stop, and count the tokens of that call.
7. Then write the first two functions on the page with no notes.

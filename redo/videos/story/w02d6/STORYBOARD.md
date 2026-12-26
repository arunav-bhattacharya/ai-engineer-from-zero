# Picking a model: storyboard

**Claim:** Hard limits remove the models that you cannot use, your own test shows which ones are good enough, and then the cost decides.

**The idea:** Leo is a developer, and one line in the settings file of his new bot is empty: the name of the model. The hotel where he worked before comes one time, near the start: one person fails a hard limit, three people get the same case, and the one who asks for less gets the job. After that, the story is only the work of Leo: limits, public scores, his own test with eight messages, a repair of the prompt, the name in the code, the price of a paid model, then when to use it, and the dos and don’ts.

| Real thing | In the story |
|---|---|
| The support bot | The front desk of the hotel |
| A hard limit | The person must speak English |
| A public score | The school report |
| The test of Leo | The guest at midnight, the same case for each person |
| The price | The pay |

## Where the comparison stops

1. The hotel is in steps 3 and 4, and step 5 gives each part its partner. All other steps show software.
2. A person stays for years. A model can change in one afternoon, so step 15 says when to run the test again.
3. The messages are false data of the course. The counts are real runs on our computer. The prices are the list prices of December 2026.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A name from a long list |  | 43 s |
| 2 | One empty line |  | 25 s |
| 3 | A feeling is not a test |  | 30 s |
| 4 | Four people for one job |  | 23 s |
| 5 | The same case for each person |  | 23 s |
| 6 | The same way to a model |  | 29 s |
| 7 | Pass or fail |  | 47 s |
| 8 | Why not take a public score? |  | 48 s |
| 9 | The full job: write the test |  | 39 s |
| 10 | Run it, and read the wrong answers |  | 36 s |
| 11 | The fault was in the prompt |  | 28 s |
| 12 | New messages, the same test |  | 35 s |
| 13 | Write the choice in the code |  | 37 s |
| 14 | What does a paid model cost? |  | 41 s |
| 15 | The model thinks, and you pay |  | 40 s |
| 16 | When do you test again? |  | 31 s |
| 17 | Dos and don’ts |  | 53 s |
| 18 | The whole picture, and your turn |  | 33 s |

Total: about 10:42.

### 1. A name from a long list

**Picture:** Leo at his desk, the window with the test of his bot, and beside it the list of six models with their prices. A frame jumps through the list: the small model sends a message to the wrong team, the largest one finds the right team, but it costs forty times as much. Then the name of the topic, and the frame stands at the cheapest model that is good enough.

1. Each bot needs an AI model, and for his last bot, Leo took a name from a long list.
2. First he took a small one, because it costs almost nothing.
3. Then a customer needed help with the login, and the bot sent the message to the wrong team.
4. So he took the largest one, and the bill was forty times as high.
5. Both names were a guess: one gave wrong answers, and the other one cost far too much.
6. To pick a model is to find the cheapest one that does your task well enough.
7. In this video, you see which models to remove first, how to test the others, and what they cost.

### 2. One empty line

**Picture:** Leo next to the settings file of a new bot. The line with the name of the model is empty. Two bars to scale: 3.50 and 140 dollars a month.

1. Now Leo opens the settings file of a new support bot.
2. One line is still empty: the name of the model.
3. The bot answers questions about card bills, ten thousand each month.
4. With Claude Haiku, a small paid model, these answers cost three dollars and fifty cents a month.
5. With Claude Opus, a large paid model, they cost one hundred and forty dollars.

### 3. A feeling is not a test

**Picture:** A pull request with two comments of teammates. Below: too small gives wrong answers, too large costs money for nothing.

1. Leo asks his team in a pull request on GitHub.
2. One teammate writes: take the famous model, because it is the best.
3. A second teammate writes: take the cheap one.
4. Both comments are feelings, because nobody tried a model with the messages of the customers.
5. A model that is too small gives wrong answers.
6. A model that is too large costs money for nothing.
7. So Leo wants the cheapest model that is good enough.

### 4. Four people for one job

**Picture:** The hotel lobby, the counter and four people. One man speaks no English and is out.

1. Leo knows this problem from the hotel where he worked before.
2. Four people wanted the job at the front desk at night.
3. Many guests speak only English, so this person must speak it too.
4. One man did not speak English, so he was out.
5. His school report was very good, but that did not change the result.

### 5. The same case for each person

**Picture:** Three people at the desk, one after the other, the same guest at midnight. Then the pay of the two who passed.

1. Each of the other three stood at the front desk and got the same case.
2. A guest comes at midnight, and his room is not free.
3. One person sent the guest away.
4. The other two found a free room for him, so they passed.
5. One of these two asked for less money, so Leo took this person.

### 6. The same way to a model

**Picture:** Two columns, the hotel at the left and the model at the right. Then the order: limits, test, price.

1. Leo can pick a model in the same way.
2. To speak English is a hard limit: a model passes it, or it is out.
3. The school report is a public score: it is good to read, but it does not decide.
4. The guest at midnight is a test with his own messages.
5. The pay is the price of the model.
6. So the order is: first the limits, then the test, then the price.

### 7. Pass or fail

**Picture:** A table with four models and three limits. The terminal with the command ollama show. Two models are out, two are left.

1. Leo writes down four models: Claude, and three free models that run in Ollama on his computer.
2. The first hard limit is the data, because the messages hold the names of customers.
3. The security team has not allowed any vendor yet, so Claude is out for now.
4. The second limit is the work, and the command ollama show lists what a model can do.
5. The model nomic only turns text into numbers and cannot write an answer, so it is out too.
6. The third limit is the window, the most text that a model can take at one time.
7. The longest message and its answer must fit in it.
8. Two models pass each limit: a small one and a larger one, both with the name qwen.

### 8. Why not take a public score?

**Picture:** Four checks that code can do, for two models: 4 of 4 and 4 of 4. Then the two faults of a benchmark, and the votes on Arena.

1. Many websites give each model a score, so why does Leo not take the best one?
2. He tries a small test first, with four short orders, for example: use no capital letters.
3. The small model passes four of four, and the larger model passes four of four.
4. So this test is too easy, and it cannot tell him which of the two models is better.
5. Famous public tests have the same problem, and the name of such a test is a benchmark.
6. A second problem: its questions can be in the training data, so the model knows them already.
7. On the site Arena, people see two answers and vote for the better one.
8. But people like long answers, and they do not ask the questions of Leo’s customers.

### 9. The full job: write the test

**Picture:** The file with the messages and the right labels in the editor, line by line. Below: the same prompt for both models.

1. Now the full job, and it starts with a list of messages.
2. The bot must first sort each message: is it about a bill, a login or other things?
3. Leo writes a message with false data: I was charged twice for my card bill.
4. Next to it he writes the right answer: billing.
5. He adds a message about a password, and its right answer is login.
6. He starts with eight messages, and more come later.
7. Each model gets the same messages and the same prompt.
8. Leo also sets the goal before he starts: at least seven of eight must be right.

### 10. Run it, and read the wrong answers

**Picture:** The terminal with the real output of the two models. One line is marked: the code by text message.

1. Leo runs a short script: it sends each message to each model and compares the answer with his.
2. The larger model gets seven of eight, so it passes.
3. The small model gets only six, so it seems too weak.
4. But Leo does not stop at the count, and he reads each wrong line.
5. Both models fail on the same message: the code by text message never arrives.
6. The right answer is login, but both models say other.
7. Two different models make the same mistake, so perhaps the fault is not in the models.

### 11. The fault was in the prompt

**Picture:** The prompt in the editor: the old line goes, new lines come. The terminal: 8 of 8 for both.

1. Leo opens his prompt and reads it again.
2. It names the three groups, but it does not say what they mean.
3. So he adds one line for each group.
4. Login is about sign-in, passwords and codes.
5. He runs the same eight messages again.
6. Now the small model gets eight of eight, and the larger model too.
7. So read the wrong answers before you pay for a larger model.

### 12. New messages, the same test

**Picture:** Twelve new messages as squares: 10 of 12 for the small model. The prompt gets two words. Then three runs with twenty messages: 19 and 20.

1. Eight messages are few, so Leo writes twelve new ones.
2. Now the small model gets only ten of twelve.
3. It does not know that a new phone or a fingerprint is about login.
4. Leo adds these words to the prompt, and he puts all twenty messages in the test.
5. He runs it three times, because a model can give another answer to the same question.
6. Each time, the small model gets nineteen of twenty, and the larger one gets twenty.
7. Both reach his goal, so both are good enough.

### 13. Write the choice in the code

**Picture:** A small table with the two models: right answers, memory, wait. Then the settings file with the name, and the test in the terminal. Then the pull request.

1. Both models pass, so now the cost decides.
2. On his own computer, Leo pays no price for a message, but he pays with memory and time.
3. The small model needs half the memory, and it answers in half the time.
4. So Leo writes its name in the empty line, with the date.
5. He also adds a test: the model in this file must reach the goal.
6. The test passes, and it runs again each time someone changes the model or the prompt.
7. Leo opens the pull request again, and now it shows numbers and not feelings.

### 14. What does a paid model cost?

**Picture:** The sum, line by line: tokens of one answer, times ten thousand, times the price. Two results: 3.50 and 140 dollars.

1. Later, the security team allows a vendor, so Leo looks at the price of a paid model.
2. The price is for tokens, the small pieces of text that a model reads and writes.
3. Take one question: the model reads two thousand tokens and writes three hundred.
4. For ten thousand questions, that is twenty million tokens in and three million out.
5. Claude Haiku takes ten cents for one million in, and fifty cents for one million out.
6. So Leo pays two dollars for the input and one dollar fifty for the output.
7. Claude Opus has a price forty times as high, so the same work costs one hundred and forty.

### 15. The model thinks, and you pay

**Picture:** One question, two runs of the same small model: about 50 tokens and 1 second, about 1,800 tokens and 29 seconds.

1. One more thing changes the price and the wait: many models can think before they answer.
2. Leo asks the small model on his computer about a card payment, with no thinking.
3. It writes about fifty tokens, and the answer is there after one second.
4. Then he changes only one setting, and the model thinks first.
5. Now it writes about one thousand eight hundred tokens, and he waits twenty-nine seconds.
6. The user sees only the short answer, but with a paid model, the hidden text costs money too.
7. This setting has the name effort, from none to high, so test a model together with its effort.

### 16. When do you test again?

**Picture:** Three questions from top to bottom, each with its answer at the right.

1. Three questions show when you need this work.
2. Do you only try an idea on your own laptop?
3. Then take the model that you have, and test later.
4. Do customers use the result, as with a support bot or a search?
5. Then write your own test before you choose.
6. Does a new model come, or does a price change?
7. Then run the same test again, because a change of the model takes only one afternoon.

### 17. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. Follow a few rules when you pick a model.
2. Check the hard limits first, because no score repairs a model that you cannot use.
3. Set your goal before the test, so that you do not change it for a model that you like.
4. Give each model the same messages, because only then you can compare the counts.
5. Write the name of the model and the date in the code, so your team knows what runs.
6. Do not take a model because it is famous, because its fame does not know your task.
7. Do not blame the model first, because the fault can be in your prompt.
8. Do not put real customer data in the test, because each vendor that you test gets it.
9. And do not use the largest model for each task, because easy work does not need it.

### 18. The whole picture, and your turn

**Picture:** Four models go through the limits, the test and the price. One name goes into the settings file.

1. Look at the whole way one more time.
2. Four models start, and the hard limits remove two of them.
3. Leo’s own test shows that both of the others can do the work.
4. The small model needs less memory and less time, so it wins.
5. Its name is now in the settings file, with a test that protects it.
6. Now take one task of your own, and write eight messages with the right answers.
7. Run two models on them, and read each wrong answer.

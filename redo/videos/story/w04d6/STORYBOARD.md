# Cutting hallucination: storyboard

**Claim:** Give the model sources and a way out, and let your code check each quote before anyone reads the answer.

**The idea:** Victor is the developer of a support bot. The bot names a late fee that nobody wrote. The comparison comes one time, near the start: a reporter with an empty desk, an editor with papers and two rules, and a fact checker. After it, the story is only the work of Victor: sources, a way out, quotes, the check in code, a tool for exact values, and a test with three counts.

| Real thing | In the story |
|---|---|
| The model | The reporter |
| The sources in the prompt | The papers of the bus company |
| The rules in the prompt | The words of the editor |
| The check of quotes in code | The fact checker |

## Where the comparison stops

1. A reporter knows when he invents a quote. A model often does not. Step 6 says it.
2. The late fee, the policy and the chats are examples of the page.
3. The shares of the two models in step 13 are the numbers of OpenAI.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | An answer with nothing under it |  | 38 s |
| 2 | A fee that nobody wrote |  | 31 s |
| 3 | A promise costs money |  | 29 s |
| 4 | A reporter needs papers |  | 25 s |
| 5 | The fact checker |  | 20 s |
| 6 | Each person in your app |  | 26 s |
| 7 | Why a model guesses |  | 36 s |
| 8 | Give the model the facts |  | 36 s |
| 9 | Give the model a way out |  | 31 s |
| 10 | Ask for the quote first |  | 35 s |
| 11 | The check in code |  | 36 s |
| 12 | Exact values come from a tool |  | 32 s |
| 13 | Count three results |  | 47 s |
| 14 | How much check do you need? |  | 37 s |
| 15 | Dos and don’ts |  | 44 s |
| 16 | The whole picture, and your turn |  | 36 s |

Total: about 9:01.

### 1. An answer with nothing under it

**Picture:** A customer asks the bot for the late fee. The answer 29 dollars stands on a high stand with the sign support bot. The front of the stand falls off: it is empty, no source. The answer turns to clay and drops to the ground. Then the fee rules go into the stand, and a new answer stands on them.

1. A customer asks your support bot: what is your late fee?
2. The bot says twenty-nine dollars. It sounds sure, so the customer believes it.
3. But this is not your real fee. The AI model behind the bot made the number up.
4. It had no source for this number, and no error comes.
5. This is a hallucination: an answer that sounds right, but no source supports it.
6. The cure is a source under each answer, and a check in your code.
7. In this video, you see why a model guesses, how to give it sources, and how to check its answer.

### 2. A fee that nobody wrote

**Picture:** Victor, the chat in the phone, the issue on GitHub, and the prompt of the bot in the editor: it has no fee.

1. Victor is a developer, and he builds the support bot of an app that pays bills.
2. This morning, the wrong fee waits for him as an issue on GitHub.
3. He opens the prompt, which is the text that his code sends to the model.
4. The prompt says: you are a friendly support bot, and answer in one sentence.
5. It says nothing about a fee.
6. The model does not know that a fact is missing, and it does not tell anybody.

### 3. A promise costs money

**Picture:** The chat of the airline, the real policy, and the order of the tribunal.

1. Can one wrong answer hurt a company? It happened to an airline.
2. The chatbot of Air Canada talked to a customer after a death in the family.
3. It said: book the flight first, and ask for the discount later.
4. The real policy did not allow this.
5. A tribunal, a kind of court, made the airline pay about six hundred fifty dollars, plus fees.
6. So the company pays for what its bot says.

### 4. A reporter needs papers

**Picture:** The newsroom. An empty desk, then the editor with the papers and two rules.

1. For the cure, think of a newspaper: a reporter must write about the new price of the bus.
2. With an empty desk, he can only write what sounds right.
3. So the editor gives him the papers of the bus company, and two rules.
4. Write only what is in these papers.
5. And if they do not say it, write that they do not say it.

### 5. The fact checker

**Picture:** The same newsroom with a second desk. One quote gets a tick, one stops the text.

1. One more person works at the newspaper: the fact checker.
2. The reporter gives her his text with two quotes, and she looks for each one in the papers.
3. She finds the first quote, word for word.
4. The second quote is not there, so the text does not go to print.

### 6. Each person in your app

**Picture:** Four rows: the person at the left, the part of the app at the right.

1. Now each of these people gets a place in your app.
2. The reporter is the model.
3. The papers are your sources: help pages, rules, or rows of a database.
4. The words of the editor are the rules in your prompt.
5. The fact checker is your code.
6. One thing is different: a reporter knows when he invents a quote, but a model often does not.

### 7. Why a model guesses

**Picture:** The start of a sentence as solid blocks, and three words that can come next. Then an exam with an empty answer.

1. Why does the model not say that it does not know?
2. A model writes one word after the other, and each time it takes a word that is likely.
3. After the words, the late fee is, a price is very likely.
4. So a price comes, with a source or without one.
5. And training makes this stronger, as Open AI wrote in an article.
6. Think of an exam: an empty answer gets no point, but a guess can get one.
7. So a model learns to guess, and a guess sounds the same as a fact.

### 8. Give the model the facts

**Picture:** The prompt as a box of glass. The rule and the source drop in. The answer stands on the source.

1. The first repair takes away the need to guess.
2. Victor puts the fee rules into the prompt, and each piece gets a name, an id.
3. Here the source says: a late fee of thirty dollars applies after the due date.
4. Then he adds one rule: answer only from these sources.
5. This is called grounding: the answer stands on a text that you gave.
6. Now the bot says thirty dollars, and Victor can see the source.
7. With many pages, a search must find the right ones first. The lesson Why RAG shows this.

### 9. Give the model a way out

**Picture:** The question about euros, no source for it, the exact words, the code, a person and the log.

1. A customer asks: can I pay in euros?
2. No source says anything about euros, so the model can guess again.
3. Victor gives it exact words for this case: I do not have that information.
4. Now the model has a way out that is not a guess.
5. His code looks for these words, and it sends the customer to a person.
6. It also writes the question to a log.
7. This log shows which help page is missing.

### 10. Ask for the quote first

**Picture:** The reply as JSON: first the quote, then the answer. The quote as a block next to the same words in the source.

1. How does Victor know that the model really used the source?
2. He asks for two things: first the exact sentence from the source, and then the answer.
3. The reply is JSON, a text with named fields, so his code can read it.
4. Look at one reply: the quote is the sentence about the thirty dollars.
5. The answer comes after it.
6. The model must copy the words first, so the answer builds on them.
7. But this is still only text from a model, and a quote can be invented too.

### 11. The check in code

**Picture:** The editor with the check, and the terminal with three replies.

1. So the code checks each quote.
2. It makes both texts small letters, and then it looks for the quote in the sources.
3. If each quote is there, the customer sees the answer.
4. If one quote is missing, the code blocks the answer and sends the way out.
5. Victor tests this with three replies that he wrote by hand.
6. The real quote passes, and the invented quote is blocked.
7. The third quote has other words with the same meaning, and it is blocked too.
8. So ask for short, exact quotes.

### 12. Exact values come from a tool

**Picture:** Two ways for the question about the amount: the model from memory, and the lookup in the database.

1. What if a customer asks: how much do I owe?
2. This amount is in no help page, and it is different for each customer.
3. Here a tool helps: a function in your code that the model can ask for.
4. The function reads the amount from the database, and the model only writes the sentence.
5. Some people change a setting instead, the temperature, so that the words are less random.
6. This does not help: the same wrong answer only comes back more often.

### 13. Count three results

**Picture:** Four test questions with their right answer, then three trays: correct, no answer, wrong. Then the two models of the quiz.

1. Victor has a repair, but is the bot really better now?
2. He writes a small test: some questions that the sources answer, and some that they do not.
3. Each reply goes into one of three groups.
4. Correct: the right answer, or an honest I do not know when no source has the fact.
5. No answer: the bot gave up, but a source had the fact.
6. Wrong: this is the group that costs money.
7. Why count it alone? Open AI compared two models with nearly the same share of right answers.
8. One was wrong on twenty-six percent, and the other one on seventy-five: it almost never gave up.
9. When his test shows no wrong answer, Victor merges the change, and he closes the issue.

### 14. How much check do you need?

**Picture:** Three questions, top to bottom, each with an example and a choice.

1. How much of this do you need? Ask three questions.
2. Is a wrong answer cheap, as with ideas for a title? Then read it yourself, and add nothing.
3. Does a customer act on it, as with a fee or a rule?
4. Then use sources, a way out, and the check of the quotes.
5. Is it an exact value, such as an amount, a date or an order number?
6. Then take it from your system, never from the model.
7. The same rule helps when an assistant writes code with you: open the file, and run the test.

### 15. Dos and don’ts

**Picture:** Two columns with four rows each.

1. Now some dos and don'ts.
2. Do give each source an id, so that you can find the text behind an answer.
3. Do allow the model to say that it does not know.
4. Do check each quote in code, before a person reads the answer.
5. Do run the test again after each change of the prompt or the model.
6. Do not trust an answer because it sounds sure.
7. Do not hope that one line in the prompt is enough, such as: do not invent facts.
8. Do not only ask the model if its answer is true, because it can guess again.
9. And do not count only the right answers, because the wrong ones cost money.

### 16. The whole picture, and your turn

**Picture:** The question, the box with the sources and the rules, the model, the check, and the two ends. Then three tasks.

1. Look at the whole picture one more time.
2. Your code puts the sources, the rules and the question into the prompt.
3. The model copies a quote, and then it answers.
4. Your code looks for the quote: the answer goes to the customer, or the way out does.
5. You cannot remove each wrong answer, but now you can stop many of them.
6. Now take a bot of your own, and ask it for a fact that you never gave it.
7. Then add one source and the way out, and ask the same question again.

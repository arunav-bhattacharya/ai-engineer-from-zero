# Cutting hallucination: storyboard

**Claim:** Give the model sources and a way out, and let code check each quote before anyone reads the answer.

**The idea:** The bot of a bill app names a late fee that nobody gave it. A newspaper has the same problem: a reporter with an empty desk can only write what sounds right. So the editor gives him the papers and lets him say what they do not say, and a fact checker looks for each quote. In the app, the model is the reporter and your code is the fact checker.

| Real thing | In the story |
|---|---|
| The model | The reporter |
| The sources in the prompt | The papers of the bus company |
| The rules in the prompt | The words of the editor |
| The check of quotes in code | The fact checker |

## Where the comparison stops

1. A reporter usually knows when a quote is invented. A model often does not. Step 11 says it.
2. The tool for exact values, the fixed list and the three counts have no partner at the newspaper. They are flat.
3. The late fee, the policy and the costs of step 6 are the examples of the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A sure answer, made up | Flat | 18 s |
| 2 | True or made up? | Flat | 13 s |
| 3 | Why a model guesses | Both | 30 s |
| 4 | Where to expect it | Flat | 17 s |
| 5 | A bot promised a discount | Flat | 21 s |
| 6 | A check costs less | Flat | 22 s |
| 7 | A reporter needs papers | 3D | 25 s |
| 8 | Give the model the facts | Flat | 26 s |
| 9 | Give the model a way out | Flat | 29 s |
| 10 | The fact checker | 3D | 24 s |
| 11 | Each person in your app | Both | 26 s |
| 12 | Quotes first, then the answer | Flat | 25 s |
| 13 | Ask for short quotes | Flat | 12 s |
| 14 | Temperature zero does not help | Flat | 16 s |
| 15 | Exact values come from a tool | Flat | 16 s |
| 16 | Two more checks | Flat | 18 s |
| 17 | A test with three counts | Flat | 20 s |
| 18 | Two models, one quiz | Flat | 21 s |
| 19 | Sure, and mostly wrong | Flat | 16 s |
| 20 | Four rules for your bot | Flat | 30 s |

Total: about 7:06.

### 1. A sure answer, made up

**Picture:** The bill app. The question, the answer, and an empty place where the policy must be.

1. Helen opens the bot of her bill app, and she asks: what is your late fee?
2. The bot answers at once.
3. The late fee is twenty-nine dollars.
4. The answer sounds sure.
5. But nobody gave the bot a fee policy, so the model made up the amount.

### 2. True or made up?

**Picture:** Two answers that look the same. Only one has a source.

1. Helen cannot know this, because a made-up answer sounds the same as a true one.
2. So how do you stop a bot that guesses, before Helen reads the guess?
3. Keep that question in mind.

### 3. Why a model guesses

**Picture:** Left: the next word and its chances. Right: a student in an exam.

1. A model writes the most likely next words.
2. It does this also when it does not know the facts.
3. Such an answer has a name: a hallucination.
4. It is fluent, but no source supports it.
5. Why does a model guess?
6. Think of an exam where an empty answer gets zero points.
7. A student who guesses gets a better score than a student who leaves the answer empty.
8. Open AI says that training rewards models in the same way.

### 4. Where to expect it

**Picture:** Three places, and what you can and cannot do.

1. Expect a made-up answer when your prompt has a gap, as in the case of Helen.
2. Expect it also for exact values and rare facts.
3. You can reduce this a lot, but you cannot remove it.
4. A fluent answer is not a checked answer.

### 5. A bot promised a discount

**Picture:** The chat of the airline, the real policy, the order of the tribunal.

1. A made-up answer can cost real money.
2. The chatbot of Air Canada talked to a customer after a death in the family.
3. It said: book a flight first, and ask for the discount later.
4. The real policy did not allow this.
5. A tribunal ordered the airline to pay about six hundred fifty Canadian dollars, plus fees.

### 6. A check costs less

**Picture:** The report with made-up quotes, then the promise to Helen, then two costs on one scale.

1. Deloitte in Australia gave the government a report with quotes that an AI made up.
2. It paid back almost ninety-eight thousand dollars.
3. Now think of Helen again.
4. If your bot promises her that she pays no late fee, your company may have to keep that promise.
5. A check is cheap next to a promise that you must keep.

### 7. A reporter needs papers

**Picture:** The newsroom. An empty desk, then the editor with the papers and her two rules.

1. Helen reads the newspaper of her town each morning.
2. One day, a reporter must write about the new price of the bus.
3. With an empty desk, he can only write what sounds right.
4. So the editor gives him the papers of the bus company.
5. She says: write only what is in these papers.
6. And if the papers do not say it, write that they do not say it.

### 8. Give the model the facts

**Picture:** The prompt fills: the source with its id, the rule. Then the answer with the source.

1. You can take away the reason to guess.
2. This needs two things.
3. First, give the model the facts.
4. Your code puts the fee policy into the prompt, and each piece of the policy gets an id.
5. Then you tell the model to answer only from these sources.
6. This is called grounding.
7. Now Helen gets the real fee of the example, thirty dollars, and the model names the source.

### 9. Give the model a way out

**Picture:** The exact words, the question about euros, the code, a person, the log.

1. Second, give the model a way out.
2. Tell it the exact words to use when the sources do not answer the question.
3. For example: I do not have that information.
4. Helen asks if she can pay in euros, and no source covers that.
5. The bot uses the exact words.
6. Your code finds them, and it sends Helen to a person.
7. Log each of these cases.
8. They show you which documents you must write next.

### 10. The fact checker

**Picture:** The same newsroom with a second desk. One quote gets a mark, one stops the text.

1. A newspaper has one more person: the fact checker.
2. The reporter gives her his text, with two quotes from the papers.
3. She looks for each quote in the papers, word for word.
4. She finds the first quote, so it gets a green mark.
5. The second quote is not in the papers, so the text does not go to print.
6. The readers never see it.

### 11. Each person in your app

**Picture:** Four rows: the person at the left, the part of the app at the right.

1. Now give each person a place in your app.
2. The reporter is the model.
3. The papers of the bus company are your sources.
4. The words of the editor are the rules in your prompt.
5. The fact checker is your code.
6. One thing is different: a reporter usually knows when he invents a quote.
7. A model often does not know it, so your code must check each time.

### 12. Quotes first, then the answer

**Picture:** The reply with its quotes, the search in the sources, two ways out.

1. How do you know that the model read the sources?
2. Ask it for short, exact quotes first, and for the answer after them.
3. Then your code searches for each quote in the sources.
4. If each quote is in the sources, Helen sees the answer.
5. If one quote is not there, your code blocks the answer.
6. Then Helen gets the honest reply: I do not have that information.

### 13. Ask for short quotes

**Picture:** A real quote and one with other words, and what the check says.

1. Ask for short quotes.
2. A model often changes some words in a long quote, and then the check fails.
3. Check every quote in code before anyone sees the answer.

### 14. Temperature zero does not help

**Picture:** The advice, crossed out, and the same wrong answer three times.

1. Some old advice says: set the temperature to zero, and the bot does not invent facts.
2. Temperature is the setting for how random each word is.
3. The advice does not work.
4. With zero, the bot repeats the same wrong answer more often.

### 15. Exact values come from a tool

**Picture:** Helen, the model, the tool, the system, and back.

1. For exact values, use another way.
2. When Helen asks for her amount, a tool reads it from your system.
3. A tool is a function that the model asks your code to run.
4. The model writes only the sentence around it.

### 16. Two more checks

**Picture:** Left: a fixed list. Right: the same question three times.

1. Two more checks help.
2. Let your code reject each label that is not on a fixed list.
3. And ask the same question several times.
4. If the answers disagree, the model is not sure.
5. Exact values come from your systems, never from the model.

### 17. A test with three counts

**Picture:** Four questions with the right answer, then the three counts.

1. Build a small test set where you know the right answers.
2. Add some questions that no source covers.
3. Then count three results.
4. The first is correct.
5. The second is abstained: the bot said "I do not know", but the sources had the answer.
6. The third is wrong.

### 18. Two models, one quiz

**Picture:** Two bars with the same scale. The wrong part stays open.

1. Open AI compared two models on a quiz of facts.
2. One said "I do not know" on about half of the questions.
3. The other almost never did.
4. Both had nearly the same share of right answers.
5. Pause, and make a guess.
6. How much of the quiz did the second model get wrong?

### 19. Sure, and mostly wrong

**Picture:** The wrong parts of the two bars, then the bot that refuses all.

1. It was wrong on seventy-five percent of the questions.
2. The careful model was wrong on twenty-six percent.
3. Push the wrong count down, and watch the abstained count also.
4. A bot that refuses everything is safe, but nobody can use it.

### 20. Four rules for your bot

**Picture:** The four rules, row by row, and the task.

1. To stop a guess before Helen reads it, you need sources, a way out, and a check in code.
2. Tell the model to answer only from the sources.
3. Give it exact words for "I do not know".
4. Block each answer with a quote that is not in the sources.
5. And take exact values from your systems.
6. Now go to the task on the page.
7. Remove the way out from the prompt, run the test again, and see if the bot invents an answer.

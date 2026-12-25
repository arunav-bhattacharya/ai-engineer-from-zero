# Build: first RAG bot, part 2: storyboard

**Claim:** Give the model numbered chunks and strict rules, and print the sources from your own list.

**The idea:** The help bot finds the right page piece for Nina, but it has no words. A new receptionist in a hotel does the same job with a binder: he finds the page, he answers from it, he says that he does not know when the page is not there, and he shows the page to the guest.

| Real thing | In the story |
|---|---|
| The help pages | The binder of the hotel |
| The search | He finds the right page |
| The chat model | He says the answer |
| The refusal | I do not know |
| The list of sources | He turns the binder to Nina |

## Where the comparison stops

1. A person sees that a binder is old. The bot trusts what the index holds. The video does not go into this.
2. The scores and the answers are the examples of the page. The words depend on the model.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Nina gets no answer | Flat | 30 s |
| 2 | The second half of the bot | Flat | 23 s |
| 3 | A binder at the reception | 3D | 29 s |
| 4 | The answer and its sources | Flat | 18 s |
| 5 | First, the rules | Flat | 18 s |
| 6 | Then the numbered chunks | Flat | 33 s |
| 7 | Nothing is similar enough | Flat | 30 s |
| 8 | Similar, but no answer | Flat | 25 s |
| 9 | Not in the binder | 3D | 22 s |
| 10 | A number is not proof | Flat | 19 s |
| 11 | She reads the page herself | 3D | 15 s |
| 12 | Print your own list | Flat | 27 s |
| 13 | One setting, another model | Flat | 19 s |
| 14 | The prompt has a limit | Flat | 28 s |
| 15 | Eight known questions | Flat | 24 s |
| 16 | A pass is not proof | Flat | 20 s |
| 17 | Nina can check it | Both | 32 s |

Total: about 6:51.

### 1. Nina gets no answer

**Picture:** Nina and the help bot. The search finds a page piece and stops. A model can write, but it also guesses.

1. Nina asks the help bot of her bill app: can I pay with a credit card?
2. The bot searches its help pages, and it finds the right piece of text.
3. Then it stops.
4. The bot can search, but it cannot write.
5. A language model can write the answer.
6. But a model also writes an answer when it does not know the facts.
7. So how does Nina get an answer that she can check?
8. Keep that question in mind.

### 2. The second half of the bot

**Picture:** Two halves: the index and the search exist. The chat model comes in and writes the answer.

1. In the first part of this build, you made the index and the search.
2. The search returns chunks, which are short pieces of the help pages.
3. But a chunk is not an answer.
4. Now you add the second half.
5. A chat model reads the chunks, and it writes the answer for Nina.
6. This half runs again for each question.

### 3. A binder at the reception

**Picture:** A hotel lobby. Nina, a new receptionist, a binder. He finds the page and answers in a sentence.

1. Nina knows this job from a hotel.
2. At the reception she asks: can I bring my dog?
3. The receptionist is new, and he does not know the rules of the house.
4. But a thick binder lies on the counter, with all the rules in it.
5. He finds the right page, he reads it, and he says: yes, small dogs can stay.
6. Your bot needs the same two jobs: the search finds the page, and the model writes the answer.

### 4. The answer and its sources

**Picture:** The function answer() gives two things: the text and the list of chunks.

1. Your main function returns two things together.
2. One is the text of the answer.
3. The other is the list of chunks that the search found.
4. Later lessons and tests need the two, so keep this form.
5. A good bot returns its answer together with its sources.

### 5. First, the rules

**Picture:** The prompt as a sheet. The rules come in one after the other, from the real code.

1. What does the model get?
2. First, it gets rules, and they are the same for every question.
3. Answer only from these chunks.
4. Name the number of each chunk that you use.
5. Keep the answer short, because long answers move away from the sources.

### 6. Then the numbered chunks

**Picture:** The real prompt: the number, the page, the text, and the question last. Then the exact refusal sentence.

1. Then it gets the chunks.
2. Each one has a number and the name of its page.
3. The question of Nina comes last.
4. One more rule is important.
5. If the chunks do not answer the question, the model must reply with one exact sentence.
6. It says that the bot does not know.
7. The words are always the same.
8. So your code can find a refusal, in the same way that it finds an error code.
9. Give the model numbered chunks, strict rules, and one exact way to refuse.

### 7. Nothing is similar enough

**Picture:** The question about the World Cup. All chunks stay below the minimum score. The code refuses; the model is not called.

1. Nina asks the bot who won the World Cup in nineteen ninety-eight.
2. No help page is about football, so no chunk passes the minimum score.
3. Pause, and make a guess.
4. What must your code do now?
5. It must refuse, and not call the model at all.
6. A small model can answer from its memory, or from a chunk about payments.
7. Then it looks as if your help pages said it.
8. A refusal in code is cheap and certain.

### 8. Similar, but no answer

**Picture:** The question about Bitcoin. A chunk passes, but the word is not in it. The model refuses.

1. Then Nina asks if she can pay with Bitcoin.
2. This is harder.
3. The page about payment methods is similar to the question, so its chunk passes.
4. But the chunk does not mention Bitcoin.
5. Now the model must refuse, with the same exact sentence.
6. Small models follow this rule less reliably, so test it.
7. Refuse in code when no chunk passes the minimum score.

### 9. Not in the binder

**Picture:** The reception again. The museum: no page. The cat: a page about dogs. Two times: I do not know.

1. The hotel has the same two cases.
2. Nina asks when the museum opens, and the binder has no page about it.
3. Then she asks if she can bring a cat.
4. He finds the page about dogs, but this page does not mention a cat.
5. He does not guess, and he says two times that he does not know.

### 10. A number is not proof

**Picture:** The answer with a number. Two chunks were sent, and the model names number three.

1. The answer for Nina ends with a number, and the number points to a chunk.
2. Can she trust it?
3. Not yet.
4. A model writes a number in the same way that it writes any other word.
5. So it can name chunk three when you sent only two.

### 11. She reads the page herself

**Picture:** The receptionist turns the binder to Nina. She reads the page.

1. At the reception, Nina does not have to trust a number.
2. The receptionist turns the binder to her, and she reads the page about dogs.
3. This page comes from the binder of the hotel, and not from his memory.

### 12. Print your own list

**Picture:** The list of the bot with page and score. A number that is not in the list is a warning.

1. But your bot knows exactly what it sent.
2. It has its own list of chunks.
3. So it prints the sources from that list, with the name of the page and the score.
4. Nina can then open the page, and check the answer.
5. If the model names a chunk that is not in your list, take it as a warning sign.
6. Print the sources from your own list, never from the text of the model.

### 13. One setting, another model

**Picture:** Two models get the same chunks. The sources stay the same, the words change.

1. One setting changes the chat model, for example from the local model to Claude.
2. What happens to the search?
3. Nothing.
4. The index decides which model reads the question for the search.
5. So the sources and the scores stay the same, and only the words of the answer change.

### 14. The prompt has a limit

**Picture:** Bars on one scale: the limit, four chunks, twenty chunks. The server cuts the prompt.

1. But be careful with the length of the prompt.
2. Tokens are the small pieces of text that a model reads.
3. On a computer with little graphics memory, the local server accepts only about four thousand.
4. Four chunks need about eight hundred of them, so they fit.
5. Twenty chunks need about four thousand.
6. Then the server can cut the prompt, and you get no warning.
7. Raise the limit first.
8. Then send more chunks.

### 15. Eight known questions

**Picture:** The table of the smoke test, a question and its page in each row. Then the two kinds of a miss.

1. Does the whole bot work?
2. Start with a smoke test, a quick run over a few known questions.
3. This one has eight.
4. For each question, you know which page must come back.
5. If a real question misses its page, the score of the right chunk was too low.
6. If the question about the World Cup finds a page, your minimum score is too low.

### 16. A pass is not proof

**Picture:** The search passes, but the answer can be wrong. A person reads each answer.

1. But a pass proves only that the search works.
2. The answer can still be wrong, or it can have no source.
3. So read each answer also.
4. Keep these questions.
5. They become the start of a real test set later.
6. A passed search is not yet a correct answer.

### 17. Nina can check it

**Picture:** Nina with her answer and its page. The list of what to do, and the last question.

1. Nina can check her answer, because the bot shows the pages that it used.
2. Give the model numbered chunks, and tell it to use only those.
3. Refuse in code when nothing is similar enough, and let the model refuse the difficult cases.
4. Print the sources from your own list.
5. And read the answers, not only the test result.
6. Now go to the task on the page.
7. Ask your bot if you can send a check by mail.
8. The pages never say, so the bot must refuse.

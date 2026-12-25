# Review: storyboard

**Claim:** Text becomes tokens, tokens fill a window, attention joins them, and one token is picked at a time.

**The idea:** Helen, a teammate, wants one story: what happens between a prompt and its reply? The path goes through a tokenizer, a window, attention, the scores and one pick at a time. Then the video uses the path: it rebuilds the math, mixes the questions, keeps a few numbers and finds a fault that gives no error.

## Where the comparison stops

1. This is a review, so it has no comparison with real life. The office of Helen is the only 3D place.
2. The chances of the next token are example numbers. All other numbers come from the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One question from Helen | 3D | 19 s |
| 2 | One path, then a test | Flat | 12 s |
| 3 | From words to tokens | Flat | 20 s |
| 4 | One token at a time | Flat | 31 s |
| 5 | Rebuild the math from memory | Flat | 38 s |
| 6 | The script finds the fault | Flat | 17 s |
| 7 | Mix the questions | Flat | 19 s |
| 8 | Why turn thirty costs more | Flat | 26 s |
| 9 | Which idea is it? | Flat | 19 s |
| 10 | Numbers for tokens and windows | Flat | 21 s |
| 11 | Numbers for the price | Flat | 21 s |
| 12 | Estimate first, then measure | Flat | 14 s |
| 13 | A cut with no error | Flat | 22 s |
| 14 | Four more quiet traps | Flat | 20 s |
| 15 | Count the tokens first | Flat | 15 s |
| 16 | The answer for Helen | 3D | 24 s |
| 17 | Your first two functions | Flat | 9 s |

Total: about 5:45.

### 1. One question from Helen

**Picture:** The office with Helen. Right: prompt, a gap, reply. Then six cards, each with a tick, and no line between them.

1. Helen, a teammate, stops at your desk with one question.
2. What happens between a prompt and its reply?
3. You learned about tokens, windows, attention, embeddings, prices and training.
4. You know each piece.
5. But the pieces sit in your head as separate ideas, and Helen needs one story.

### 2. One path, then a test

**Picture:** The six cards join to one line. Below it the sheet of the test.

1. This lesson joins them, and then it tests you.
2. Can you explain the whole path without your notes, and use it to find a fault?
3. Keep that question in mind.

### 3. From words to tokens

**Picture:** The question, the tokenizer, six tokens, and the window with free room for the reply.

1. Take one question from Helen: when is my bill due?
2. A tokenizer cuts it into about six tokens, the small pieces of text that a model reads.
3. The tokens go into the context window.
4. That is all the text that the model can see at one time, and the reply needs room there too.

### 4. One token at a time

**Picture:** The tokens, the arc from due to bill, the layers, the scores, the pick, the loop.

1. Then attention lets each token take meaning from the tokens before it.
2. Here it links the word "due" back to the word "bill".
3. The model repeats this in many layers.
4. At the last position, the model gives a score to every possible next token.
5. One token is picked, and it goes to the end of the text.
6. Then the model starts again for the next token, until the reply is complete.
7. Tell it as one path: tokens, window, attention, scores, and one pick at a time.

### 5. Rebuild the math from memory

**Picture:** Left: practice test against second reading. Right: the file with seven functions, row by row.

1. You heard the path.
2. That does not mean that you can use it.
3. A review of study methods put practice tests among the most useful ways to learn.
4. It put a second reading among the least useful.
5. So rebuild the math from memory.
6. The page has a file with seven small functions, and each one has only a hint.
7. You count tokens, and you compute the price of a call.
8. You turn scores into probabilities, and you keep only the best tokens.
9. You find how many notes fit in a window.
10. Then you compare two meanings, and you write attention itself.

### 6. The script finds the fault

**Picture:** The stub of one function, the output of the check, and the order of the work.

1. Each function takes two to eight lines.
2. A script checks your numbers, and it tells you which function is wrong.
3. Do not look back before you try.
4. Write down what you remember first, and then read only the one lesson that you need.

### 7. Mix the questions

**Picture:** Four question cards with no lesson name, then the two bars of the study.

1. Real questions do not say which lesson they come from.
2. So practice them mixed.
3. In one study, a group practiced mixed problems.
4. In a test a week later, these students got sixty-three percent.
5. The other group practiced one kind at a time, and got only twenty percent.

### 8. Why turn thirty costs more

**Picture:** A chat, and thirty bars that grow with each turn.

1. Try one now.
2. A chat has thirty turns, and each message is short.
3. Pause, and make a guess.
4. Why does turn thirty cost so much more than turn three?
5. The model remembers nothing, so your code sends the whole chat again with each turn.
6. In the example of the page, the first turn sends five hundred and sixty tokens.
7. Turn thirty sends about nine thousand five hundred.

### 9. Which idea is it?

**Picture:** Seven squares against twenty-nine squares, then the question goes to its stop on the path.

1. Another question: why does the same sentence cost more in Hindi?
2. That one belongs to the tokenizer.
3. In the test on the page, Hindi needed about four times as many tokens as English.
4. So first ask which idea a question belongs to.
5. Then half of the answer is there.

### 10. Numbers for tokens and windows

**Picture:** Four letters become one token. Two windows on one scale.

1. Many answers start from a number, so keep a few of them in your head.
2. In English, one token is about four characters.
3. Ollama is the app that runs models on your laptop.
4. It gives a window of about four thousand tokens on most laptops.
5. The large hosted models reach about one million tokens.

### 11. Numbers for the price

**Picture:** Two price bars, then the estimate for four thousand characters.

1. A small hosted model costs about ten cents for one million input tokens.
2. Output costs five times as much.
3. With these numbers, you can estimate most prompts before you write any code.
4. For example, take a text of four thousand characters.
5. It has about one thousand tokens, so it fits in the small window.

### 12. Estimate first, then measure

**Picture:** The rough count, two things that change it, and the order: estimate, measure, promise.

1. But they are rough rules, and prices change.
2. A different language, or a newer tokenizer, gives a different count.
3. So use them for a first estimate, and measure the real tokens before you promise a budget.

### 13. A cut with no error

**Picture:** A red error at the left. At the right a prompt that is too long: its first lines go away.

1. Some faults stop your program, and you see them at once.
2. The dangerous ones give no error.
3. Suppose that the prompt of Helen is too long for a small window.
4. Ollama can cut it and say nothing.
5. The rules at the start can disappear, and the answer still sounds sure.
6. Then people blame the model.

### 14. Four more quiet traps

**Picture:** A table of traps that fills row by row.

1. Other traps work in the same way.
2. A budget counts words, and not tokens.
3. A limit for similar meanings comes from another project, and nobody tests it.
4. A team takes a model because it is famous.
5. Or the shapes in the attention code are right, and the data is wrong.

### 15. Count the tokens first

**Picture:** The call succeeds, the answer is worse, and the token count shows the cause.

1. In each case, the call succeeds, and only the answer gets worse.
2. So you need a number that shows the fault, and the token count is the cheapest one.
3. When an answer looks wrong, measure the tokens first.

### 16. The answer for Helen

**Picture:** The office with Helen at the left, the path at the right, one row for each sentence.

1. Now you can answer Helen.
2. Text becomes tokens, and the tokens fill a window.
3. Attention joins them, the model scores each next token, and one is picked.
4. Then it starts again.
5. Practice from memory, and mix the questions.
6. Keep a few rough numbers for a first estimate.
7. And when an answer looks wrong, count the tokens before you blame the model.

### 17. Your first two functions

**Picture:** The file with two empty functions, and the output that you want.

1. Now go to the page, and open the file with the seven functions.
2. Write the first two without your notes.

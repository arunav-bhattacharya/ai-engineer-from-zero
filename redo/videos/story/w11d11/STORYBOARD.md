# Long context: what the model really reads: storyboard

**Claim:** If each token reads all earlier tokens, twice the text is almost four times the work. A window makes it cheap, but it forgets, so test a fact from page two.

**The idea:** A contract app does not find a rule on page two, although the contract fits into the model. Nina, the developer, gets the issue. The comparison comes one time: a hospital file, with nurses who read the last four pages and a ward doctor who reads all. After it, only the work of Nina: what attention costs, window layers and global layers, the config file, a test with one fact in three places, the limit of her server, and the choice between the full text and a search.

| Real thing | In the story |
|---|---|
| A token | One page of the file |
| A window layer | The nurses, who read the last pages |
| A global layer | The ward doctor, who reads all pages |
| The KV cache of a window layer | The clipboard with four pages |
| The rule that the model misses | The line about the third floor, on page two |

## Where the comparison stops

1. A layer also gives its result to the next layer, so a weak trace of page two can still arrive. Step 8 says it.
2. Attention sinks have no partner in the hospital, so step 11 shows them as blocks.
3. The answer in step 1 is an example. The counts, the memory and the tests are real runs on our computer.
4. The equal shares of step 9 and the scores of step 10 are made-up examples (labs/w11/window_memory.py). Each token also keeps its own numbers, so a real trace can be stronger or weaker.
5. In step 13, one gigabyte has 1,024 megabytes, as on the page: 2,676 MB is 2.6, and 17,408 MB is 17.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The rule that the app skips |  | 37 s |
| 2 | The number on the model card |  | 23 s |
| 3 | Each token looks back |  | 25 s |
| 4 | The clipboard at the bed |  | 27 s |
| 5 | One person reads all pages |  | 22 s |
| 6 | A window of four |  | 24 s |
| 7 | What a window saves |  | 29 s |
| 8 | How does a fact get back so far? |  | 44 s |
| 9 | How much of it arrives? |  | 47 s |
| 10 | The first token takes the rest |  | 42 s |
| 11 | The first tokens must stay |  | 15 s |
| 12 | Count the global layers |  | 26 s |
| 13 | Calculate the memory |  | 46 s |
| 14 | One fact, three places |  | 32 s |
| 15 | The limit of your own server |  | 39 s |
| 16 | The repair and the pull request |  | 24 s |
| 17 | When does a long text make sense? |  | 23 s |
| 18 | Dos and don’ts |  | 35 s |
| 19 | The whole path, and your turn |  | 31 s |

Total: about 9:52.

### 1. The rule that the app skips

**Picture:** A customer asks a contract app about a dog. Many pages stand in a row, and a glass frame covers only the last ones. Page two, with the rule, stays outside. Then a second, long glass covers all pages, and the rule is found.

1. A customer asks your contract app: can I keep a dog in this flat?
2. The app says: the contract does not mention dogs.
3. But page two has the rule: no dogs.
4. The full contract went into the AI model, and no error came.
5. But some models and some servers read mostly the last part, because this is much less work.
6. Long context means that a very long text goes in. It does not mean that the model finds each fact.
7. In this video, you see what a long text costs, what a model skips, and how to test yours.

### 2. The number on the model card

**Picture:** The issue on GitHub, the size of the contract, and the model card. The contract fits, and the rule is still lost.

1. Nina is the developer of this app, and the wrong answer is now an issue on GitHub.
2. She counts the contract: thirty thousand tokens. Tokens are small pieces of text.
3. The model card says thirty-two thousand, so the contract fits.
4. But this number only says how much text goes in.
5. So Nina looks at how a model reads a text.

### 3. Each token looks back

**Picture:** Twelve tokens as a triangle of reads, then twenty-four tokens as a much larger one.

1. A model works in layers, one after the other.
2. In a layer, each token looks back at all tokens before it. This is called attention.
3. In a text with twelve tokens, the first one reads only itself, and the last one reads all twelve.
4. Together, that is seventy-eight reads.
5. With twenty-four tokens, it is three hundred. So twice the text is almost four times the work.

### 4. The clipboard at the bed

**Picture:** A hospital room: a nurse, a bed, and a clipboard with the last four pages of the file. Page two is not on it.

1. Think of a hospital. A patient gets a file, and each shift adds one page.
2. If each nurse reads the full file, the work grows like the reads of the tokens.
3. So a clipboard hangs at the bed, and it holds only the last four pages.
4. For most questions, this is enough.
5. But can the patient go home? Page two says: third floor, and no lift. The nurse does not see it.

### 5. One person reads all pages

**Picture:** The ward doctor with the full file at the desk. Then each part gets its name in the model.

1. The ward doctor reads the full file, and finds page two.
2. A model can share its work like this. The nurses are window layers: they read the last tokens.
3. The doctor is a global layer, and it reads all tokens.
4. The pages that a layer keeps are its memory. The name of this memory is KV cache.

### 6. A window of four

**Picture:** Twelve tokens as blocks. A glass frame covers the last four. The rule in token three stands outside.

1. Look at a window layer with twelve tokens and a window of four.
2. Each token reads itself and the three tokens before it.
3. That is forty-two reads, and not seventy-eight.
4. Now the rule about dogs is in token three, and the question is in the last token.
5. The last token reads only nine to twelve, so this layer does not see the rule.

### 7. What a window saves

**Picture:** Two towers of reads for a very long text, then two towers of memory.

1. How much does this save? Take a thick book, with one hundred thirty-one thousand tokens.
2. In one layer, full attention needs eight point six billion reads.
3. A window of four thousand tokens needs sixteen times less.
4. The memory gets smaller too, because a window layer keeps only its last tokens.
5. For this text, the small Gemma model needs two point six gigabytes, and not seventeen.
6. Soon you calculate this yourself, with the settings of this model.

### 8. How does a fact get back so far?

**Picture:** Twelve tokens and three layers, one above the other. In layer one, a line from token 3 to token 6. In layer two, from 6 to 9. In layer three, from 9 to 12.

1. Can a window model find page two at all? Sometimes, a trace of it arrives.
2. Each layer gives its result to the next one, so the next layer reaches a little further back.
3. Do it with the window of four. The rule is in token three, and the question is in token twelve.
4. In layer one, token six reads three, four, five and six. So it takes a part of the rule.
5. In layer two, token nine reads token six. In layer three, token twelve reads token nine.
6. So after three layers, something of token three is in token twelve.
7. Each layer goes three tokens further back.
8. In theory, the many layers together reach the start of a long text.

### 9. How much of it arrives?

**Picture:** The same path with three shares: 25 percent, then 6 percent, then 1.6 percent. The colour of the rule gets paler at each layer. Beside it, one line of a global layer goes from token 12 to token 3.

1. But how much of the rule arrives? Take a simple example.
2. Each token takes the same share from each of the four tokens that it reads.
3. One of four is twenty-five percent. So token six has a quarter of the rule.
4. Token nine takes a quarter of token six. A quarter of a quarter is about six percent.
5. Token twelve takes a quarter again. What is left?
6. Less than two percent. All the rest comes from other words.
7. In a real model, the shares are not equal. But a small detail still gets weaker at each layer.
8. So the fact arrives as a summary of a summary, and small details get lost.
9. A global layer does not have this problem. Token twelve reads token three directly, in one step.

### 10. The first token takes the rest

**Picture:** Two rows of shares. With the first token: score 3 and four zeros, 83 percent and four times 4 percent. Without it: four zeros, four times 25 percent, with a red sign.

1. A window has one more problem. Models look very often at the first tokens of a text.
2. Why? In the lesson “Attention”, all shares of a token together are always one hundred percent.
3. But often, a token needs almost nothing from the others. Then where do the shares go?
4. To the first token. Here it has the score three, and four other tokens have the score zero.
5. With softmax, the first token takes eighty-three percent. Each of the others gets only about four.
6. Now a window drops the first token. The four others have equal scores. How much does each one get?
7. Twenty-five percent. That is six times as much of words that nobody needs.

### 11. The first tokens must stay

**Picture:** Twelve tokens with the window at the end and two more tokens at the start. The rule in token three is still outside.

1. If a window drops them, the answers get very bad.
2. Some servers always keep these first tokens. Their name is attention sinks.
3. This keeps a long chat stable, but it does not keep the rule about dogs.

### 12. Count the global layers

**Picture:** The config file of a model in the editor, and the output of a small program in the terminal.

1. How does Nina see this for a model? She opens its config file.
2. This is the config of the small Gemma model. It has thirty-four layers.
3. The window is one thousand twenty-four tokens, and only each sixth layer is global.
4. So five layers read all, and twenty-nine read only the window.
5. An old Mistral model has no global layer. Its memory stays small, but no layer keeps page two.

### 13. Calculate the memory

**Picture:** Five tall blocks of 512 megabytes and twenty-nine very flat ones of 4 megabytes. The sums: 2,560 and 116, together 2,676. Beside it, thirty-four tall blocks: 17,408.

1. Now calculate the memory for the thick book. One token needs four kilobytes in one layer.
2. A window layer keeps one thousand twenty-four tokens. That is four megabytes.
3. A global layer keeps the full book. That is one hundred twenty-eight times as many tokens.
4. So it takes five hundred twelve megabytes.
5. Five global layers take two thousand five hundred sixty megabytes.
6. And twenty-nine window layers? Together, only one hundred sixteen.
7. So that is about two point six gigabytes, and almost all of it is in the five global layers.
8. And if all thirty-four layers are global? Then it is thirty-four times five hundred twelve.
9. That is about seventeen gigabytes.
10. So each more global layer costs half a gigabyte, for each user.

### 14. One fact, three places

**Picture:** The test file in the editor. A long contract as a strip, with the rule at the start, in the middle and at the end.

1. A config shows the design, but only a test shows what the model finds.
2. So Nina writes a test with one fact in three places: the start, the middle and the end.
3. The text is as long as her real contracts, and the question is always the same.
4. For this video, we trained two very small models, and gave them this test.
5. The one with only window layers found the fact only at the end.
6. The one with a global layer found it in all three places.

### 15. The limit of your own server

**Picture:** The test in the terminal with only the last part of the contract, then the setting for the context length of Ollama, and then the test with the full text. Two rows of three places.

1. The model is only the first suspect. The second one is the limit of the server.
2. With a small graphics memory, the normal setting of Ollama is only four thousand tokens.
3. So Nina tests this case: she sends only the last part of the contract.
4. The model misses the rule at the start and in the middle. It says: not mentioned.
5. This is the wrong answer from the issue. So her server did cut the text.
6. She raises the setting with the name context length to thirty-two thousand tokens.
7. Then she sends the full text. The model reads thirty thousand tokens and finds the rule each time.

### 16. The repair and the pull request

**Picture:** The change in the code, the number that the server reports, and the pull request.

1. So Nina repairs two things.
2. The server reports how many tokens it really read. Now the app looks at this number.
3. If it is much too small for the text, the app shows an error, and no answer.
4. And the test with three places runs before each new version.
5. A teammate reads the pull request and says yes, and Nina closes the issue.

### 17. When does a long text make sense?

**Picture:** A list that fills row by row: the job at the left, the way at the right.

1. A summary of a contract needs the full text. A comparison of two versions needs it too.
2. Do you look for one fact in many pages? Then a search is cheaper, and gives only the right page.
3. The same text for many questions? Then put the text first, so the server can keep its work.
4. And one short page needs nothing special.

### 18. Dos and don’ts

**Picture:** Two columns that fill row by row, four rules in each, each with its reason.

1. Do test at the real length of your texts.
2. Do put the question after the long text, near the end.
3. Do ask for the rule in its own words, so you can check it in the text.
4. Do count the memory for all users who ask at the same time.
5. Do not trust the number on the model card.
6. Do not test only with a fact at the end.
7. Do not forget the limit of your own server.
8. And do not send the full book for one small question.

### 19. The whole path, and your turn

**Picture:** The path as blocks: the long text, window layers, a global layer, the test. Then a sheet with three tasks.

1. Look at the whole path one more time.
2. A long text goes in, and most layers read only its last part.
3. A few global layers read all of it, and they need the memory.
4. A test shows what the model really finds.
5. Now open the config of your own model, and count the global layers.
6. Take your longest text, and put one fact at the start, in the middle and at the end.
7. Ask for it each time, and compare.

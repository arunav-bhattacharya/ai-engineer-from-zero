# Inference optimization: storyboard

**Claim:** A chip waits for its memory, so many users share each trip of the weights. When all places are full, the next user waits: a load test shows this point before your users do.

**The idea:** The support chat of Max is slow at noon. He measures the first word and the later words, reads the server, finds the limit of eight users with a load test, and starts two more servers with an alert.

| Real thing | In the story |
|---|---|
| The drive to the next stop | One step: all weights come from the memory |
| A guest | The question of one user |
| A seat | A place in the batch |
| The line at the stop | The wait before the first word |

## Where the comparison stops

1. A guest never grows, but the notes of the chip (the KV cache) get longer with each token. Step 4 says it.
2. The five thousandths of a second are calculated from the data sheet of the H100. The test results of steps 9, 10 and 13 are real runs of bench_stream.py against the practice server fake_server.py, which has no model inside. The numbers of step 6 and 8 are real runs with a small model on a laptop.
3. The two metrics in step 12 have the real names of vLLM, but the values are an example.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | No free place at noon |  | 44 s |
| 2 | The same question, two times |  | 32 s |
| 3 | The bus at the airport |  | 25 s |
| 4 | Each part gets its place |  | 26 s |
| 5 | What the chip waits for |  | 35 s |
| 6 | One trip for eight users |  | 30 s |
| 7 | Do not wait for the longest answer |  | 31 s |
| 8 | Two waits before the first word |  | 32 s |
| 9 | Find the full chip |  | 31 s |
| 10 | Why not more places? |  | 33 s |
| 11 | Make each trip cheaper |  | 35 s |
| 12 | The full job: read the server |  | 25 s |
| 13 | The full job: the load test |  | 29 s |
| 14 | The full job: repair the noon |  | 36 s |
| 15 | When do you need this? |  | 29 s |
| 16 | Dos and don’ts |  | 30 s |
| 17 | The whole picture, and your turn |  | 29 s |

Total: about 8:52.

### 1. No free place at noon

**Picture:** A thick chip with eight holes. A question drops into each hole, and the chip answers. At noon, the question of the customer finds no hole. It stands in a line behind others, turns to clay, and the seconds count.

1. This chip runs the AI model of a support chat. It has a place for eight questions at one time.
2. In the morning, a customer asks a question, and the first word comes at once.
3. At noon, the same customer asks again, and all eight places are taken.
4. The question must wait outside. After three seconds of nothing, the customer closes the chat.
5. The model is not slow, and no error comes. So a faster model is not the first repair.
6. You need inference optimization. Inference is the work of a model that answers.
7. You get more answers from the same chip, and less wait for each user.
8. In this video, you see what the chip waits for, you find its limit, and you repair the noon.

### 2. The same question, two times

**Picture:** The issue on GitHub, and two bars of time: the morning and noon. Only the wait before the first word is different.

1. Max is the developer of this chat. His team runs an open model on its own server.
2. A new issue comes in: the chat is slow at noon.
3. Max measures two things. The first one is the wait before the first word.
4. The second one is the time between two words, when the answer comes.
5. In the morning, the first word needs a fifth of a second. At noon, it needs three seconds.
6. But the time between two words is good at both times. So what does the question wait for?

### 3. The bus at the airport

**Picture:** A stop at the airport and a van with eight seats. People get in, and the van drives to the next stop.

1. Think of a small bus at the airport, with eight seats.
2. The drive to the next stop takes almost the same time with one guest or with eight.
3. At each stop, some guests get off, and people from the line take their seats.
4. But at noon, the bus is full, and a new guest waits in the line.
5. A faster drive does not help much. The guest needs a seat.

### 4. Each part gets its place

**Picture:** A table: the drive is one step of the chip, a guest is a question, a seat is a place in the group, the line is the wait before the first word.

1. Now put the real parts in their places.
2. The drive is one step of the chip, and each step makes one new piece of each answer.
3. A guest is the question of one user, and a seat is a place in the group.
4. The line at the stop is the wait before the first word.
5. One thing is different: a guest never grows, but the notes of the chip about an answer get longer.

### 5. What the chip waits for

**Picture:** A glass box with the memory and the weights, and a block with the math units. For each token, the weights travel to the math units again.

1. Look inside the chip. The memory holds the model: billions of numbers, the weights.
2. The math units make the next token, a word or a part of a word.
3. They have almost no room of their own. So for each token, all weights come from the memory again.
4. On a large server chip, this trip takes about five thousandths of a second for sixteen gigabytes.
5. The math for one user is ready much faster. So most of the time, the math units wait.
6. A chip with one user is like a bus with one guest: it works, but it is almost empty.

### 6. One trip for eight users

**Picture:** One user: one token for a trip. Then eight question blocks stand in the group, and one trip of the weights makes eight tokens.

1. So let many users share one trip. This group is called a batch.
2. The weights travel one time, and the math units use them for all eight questions.
3. Eight tokens come out in almost the same time as one.
4. We tried a small model on a laptop: with eight users, it made almost three times as many tokens.
5. It is not eight times, because a laptop has fewer math units.
6. And the chip costs the same for one hour, with one user or with eight.

### 7. Do not wait for the longest answer

**Picture:** Two pictures with eight rows. On top, a fixed group: most places are empty while one long answer runs. Below, free places fill at once.

1. Some answers have ten tokens, and others have three hundred.
2. A simple server takes a fixed group, and waits until the longest answer is ready.
3. We ran forty answers in this way, with eight places. It took one thousand five hundred steps.
4. A better server gives a free place to the next question after each step.
5. The same forty answers took only four hundred ninety steps. This is called continuous batching.
6. Server programs such as vLLM do this for you. So do not write this part yourself.

### 8. Two waits before the first word

**Picture:** One question goes through two stations: the line, and the reading of the prompt. Then the words come.

1. Now you can see the wait before the first word. It has two parts.
2. First, the question waits in the line until a place is free.
3. Then the model reads the full prompt, before it writes the first token. This is called prefill.
4. On our laptop, a short question had its first token after a tenth of a second.
5. With a long text in front of it, the same question needed two and a half seconds.
6. So first find out which wait you have: the line, or the long prompt.

### 9. Find the full chip

**Picture:** A chart: the users go from one to sixteen. The tokens in a second rise until eight and then stay the same, and the wait jumps up.

1. How many users can one server take? Send more and more users, and look at two numbers.
2. We did this with a practice server that has eight places.
3. From one user to eight, the tokens in a second go up, and the first word comes fast.
4. With sixteen users, the tokens in a second stay the same.
5. But the wait for the first word goes from a quarter of a second to three seconds.
6. This point is called the knee. After it, more users only make the line longer.

### 10. Why not more places?

**Picture:** The same chip with sixteen places. No line, but each word comes slower, and the notes of sixteen answers fill the memory.

1. So why not give the server sixteen places? We tried this too.
2. Now nobody waits in the line, and the server makes more tokens in a second than with eight places.
3. But now each step has more work, so each user gets the words more slowly.
4. Our limit was fifty thousandths of a second for each token, and all answers broke it.
5. And each place needs memory for the notes of its answer, the KV cache.
6. When the memory is full, no more users fit in. So each extra place has a price.

### 11. Make each trip cheaper

**Picture:** Two ways: the weights block gets a quarter of its size, and a small model guesses four words that the large model checks in one trip.

1. You can also make the trips cheaper. Two ways help. The first way is a smaller model file.
2. Each weight gets four bits, and not sixteen. This is called quantization.
3. So each trip brings only a quarter of the bytes. But test it: the answers can get a little worse.
4. The second way is fewer trips. A small model guesses the next four words.
5. Now all four are known, so the large model checks them in one trip, and keeps the right ones.
6. This helps most when few users are on the chip. With a full chip, the extra checks cost too much.

### 12. The full job: read the server

**Picture:** The list of the job with four questions, and the terminal with two metrics: eight requests run, eight wait.

1. Back to the slow chat. Max asks four questions, and he starts with the server.
2. Question one: is it the line, or the long prompt?
3. The server program has a page with its numbers. Max reads it at noon.
4. Eight requests run, and eight more wait. In the morning, no request waits.
5. The prompts have the same length all day. So it is the line, and shorter prompts do not help.

### 13. The full job: the load test

**Picture:** The terminal with the output of the load test: users, wait for the first word, tokens per second, and answers in time.

1. Question two: how many users can this server take?
2. Max writes down his limits first. The first word comes in half a second, or it is too late.
3. Then he runs a load test with one, two, four, eight, and sixteen users.
4. With eight users, all answers are in time.
5. With sixteen, only one answer in six is in time, and the server does not make more tokens.
6. So the limit of this server is eight users. At noon, he has sixteen.

### 14. The full job: repair the noon

**Picture:** Two more servers beside the first one, a load balancer in front, and an alert in the pull request.

1. Question three: what does he change? He compares three ways.
2. More places make each word too slow. A smaller model file needs a new test of the answers.
3. So he starts two more servers for the hours at noon.
4. With three servers, each one gets five or six users, and some places stay free.
5. Question four: how does the team see this earlier the next time?
6. He adds an alert. If a request waits in the line, the team gets a message.
7. A teammate checks the test and the cost, and says yes. The next noon, the first word is fast.

### 15. When do you need this?

**Picture:** Four cases with their answers.

1. When is this your job? It depends on who runs the model.
2. You call the model of a vendor? The vendor does this work. You only keep your prompts short.
3. You run a model on your own server? Then find the knee before the first users come.
4. The first word is late, but the rest is fast? Look at the line and the prompt.
5. The first word is fast, but the rest is slow? Use a smaller model file, or fewer places.

### 16. Dos and don’ts

**Picture:** Two columns, each rule with its reason.

1. A few rules keep a server fast.
2. Measure the first word and the later words apart, because each one has another cause.
3. Test with many users, because one user never waits in a line.
4. Count only the answers in time, because a late answer helps nobody.
5. Do not trust the average, because it hides the slow ones.
6. Do not plan for the full chip, because the next user then waits.
7. Do not buy a faster chip before you know which wait you have.

### 17. The whole picture, and your turn

**Picture:** The chip with eight holes again, and a second chip beside it. The waiting questions find a place. Below: what to do now.

1. Look at the whole picture one more time.
2. The chip waits for its memory, so many users share each trip.
3. When all places are full, the next user waits in the line.
4. A load test shows this point, and then you choose: more servers, more places, or cheaper trips.
5. Now start the practice server of this lesson, and send one user, then eight, then sixteen.
6. Write down where the wait goes up. This is the knee of your server.

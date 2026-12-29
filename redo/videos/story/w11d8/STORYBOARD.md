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
2. The five thousandths of a second are calculated from the data sheet of the H100. The test results of steps 14, 15 and 20 are real runs of bench_stream.py against the practice server fake_server.py, which has no model inside. The numbers of steps 9 and 13 are real runs with a small model on a laptop.
3. The two metrics in step 19 have the real names of vLLM, but the values are an example.
4. The answers of steps 10 and 11 and the guessed words of steps 17 and 18 are made-up examples (labs/w11/trip_steps.py). In a real trip, a word can be a part of a word.
5. 3,350 gigabytes in one second is the value of the data sheet (3.35 TB/s). 210 trips and 1,700 tokens are the best case: a real chip stays below.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | No free place at noon |  | 46 s |
| 2 | The same question, two times |  | 34 s |
| 3 | The bus at the airport |  | 26 s |
| 4 | Each part gets its place |  | 28 s |
| 5 | What the chip waits for |  | 24 s |
| 6 | How long is one trip? |  | 33 s |
| 7 | Does faster math help? |  | 35 s |
| 8 | One trip for eight users |  | 39 s |
| 9 | And on a laptop? |  | 21 s |
| 10 | A fixed group waits |  | 39 s |
| 11 | Fill the free place at once |  | 39 s |
| 12 | The same with forty answers |  | 19 s |
| 13 | Two waits before the first word |  | 33 s |
| 14 | Find the full chip |  | 33 s |
| 15 | Why not more places? |  | 34 s |
| 16 | A smaller model file |  | 19 s |
| 17 | Fewer trips: guess first |  | 29 s |
| 18 | Then check the guesses |  | 51 s |
| 19 | The full job: read the server |  | 27 s |
| 20 | The full job: the load test |  | 31 s |
| 21 | The full job: repair the noon |  | 45 s |
| 22 | When do you need this? |  | 30 s |
| 23 | Dos and don’ts |  | 32 s |
| 24 | The whole picture, and your turn |  | 30 s |

Total: about 12:57.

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

**Picture:** A glass box with the memory and the weights, and a block with the math units. For each token, the weights travel to the math units again. A small note: one trip, one token.

1. Look inside the chip. The memory holds the model: billions of numbers, the weights.
2. The math units make the next token, a word or a part of a word.
3. They have almost no room of their own. So for each token, all weights come from the memory again.
4. You know this way from the lesson “Quantization”: one trip of all weights gives one token.

### 6. How long is one trip?

**Picture:** A calculation, row by row: 3,350 gigabytes in one second, divided by 16 gigabytes, is about 210 trips. Then one trip as a bar: 5 thousandths of a second. At the end: one user, at most 210 tokens in one second.

1. How long is one trip? Take a large server chip, and a model of sixteen gigabytes.
2. The memory of this chip can send three thousand three hundred fifty gigabytes in one second.
3. How many times can it send the full model in one second?
4. Divide by sixteen. That is about two hundred ten times.
5. So one trip takes about five thousandths of a second.
6. One trip gives one token to a user.
7. So one user gets at most two hundred ten tokens in one second.

### 7. Does faster math help?

**Picture:** Two bars for one token: the trip of 5 thousandths, and below it a very short bar for the math. The math bar gets half as long. The trip bar does not move, and the next token still starts after it.

1. The math for one user is ready much faster. So most of the time, the math units wait.
2. Now buy a chip with math units that are two times as fast.
3. How many tokens does this user get now?
4. The same number. The trip still takes five thousandths of a second, and each token needs its trip.
5. So with this memory, only two things help one user: fewer bytes in each trip, or fewer trips.
6. A chip with one user is like a bus with one guest: it works, but it is almost empty.

### 8. One trip for eight users

**Picture:** One user: one token for a trip. Then eight question blocks stand in the group, and one trip of the weights makes eight tokens. Two numbers: 210 tokens in one second, then almost 1,700.

1. So let many users share one trip. This group is called a batch.
2. The weights travel one time, and the math units use them for all eight questions.
3. Why does this work? The math units had almost nothing to do, so they have time for all eight.
4. Eight tokens come out in almost the same time as one.
5. Calculate it for the large chip. Two hundred ten trips, and eight tokens from each one.
6. That is almost one thousand seven hundred tokens in one second.
7. And each user still gets one token from each trip, so nobody is slower.
8. This is the best case.

### 9. And on a laptop?

**Picture:** Two bars from a real run on a laptop: one user, then eight users with almost three times as many tokens. Beside them, the same price for one hour of the chip.

1. A real machine stays below this best case.
2. We tried a small model on a laptop: with eight users, it made almost three times as many tokens.
3. It is not eight times, because a laptop has fewer math units.
4. And the chip costs the same for one hour, with one user or with eight.

### 10. A fixed group waits

**Picture:** Two rows, the two places, and a line of steps from 1 to 18. Group one: the first place works in step 1 and is empty for eight steps, the second one works for 9. Group two is the same. The empty places are grey. A sum: 9 + 9 = 18. Small note: our example.

1. Some answers have ten tokens, and others have three hundred.
2. A simple server takes a fixed group, and waits until the longest answer is ready.
3. Do this one time by hand, with two places and four answers.
4. The answers need one, nine, one and nine tokens. And one step gives one token for each place.
5. The first group is one and nine. The short answer is ready after one step.
6. But its place now stays empty for eight steps, because the group waits for the long answer.
7. The second group is the same: nine more steps.
8. So all four answers are ready after eighteen steps.

### 11. Fill the free place at once

**Picture:** The same two rows. Place one: answer 1 in step 1, answer 3 in step 2, answer 4 from step 3 to 11. Place two: answer 2 from step 1 to 9. The end is at 11, and a grey line shows the old end at 18.

1. Now change one thing.
2. A better server gives a free place to the next question after each step.
3. After step one, the first place is free. So the third answer goes in. It needs only one step.
4. After step two, this place is free again, and the last answer goes in. It needs nine steps.
5. After which step is it ready?
6. Two and nine is eleven. In the other place, the first long answer was ready after step nine.
7. So everything is ready after eleven steps, and not after eighteen.
8. The chip made the same twenty tokens. Only two places stayed empty, and not sixteen.

### 12. The same with forty answers

**Picture:** Two pictures with eight rows. On top, fixed groups: 1,500 steps with many empty places. Below, free places fill at once: 490 steps.

1. Then we ran forty answers with eight places.
2. The fixed groups took one thousand five hundred steps.
3. The same forty answers took only four hundred ninety steps. This is called continuous batching.
4. Server programs such as vLLM do this for you. So do not write this part yourself.

### 13. Two waits before the first word

**Picture:** One question goes through two stations: the line, and the reading of the prompt. Then the words come.

1. Now you can see the wait before the first word. It has two parts.
2. First, the question waits in the line until a place is free.
3. Then the model reads the full prompt, before it writes the first token. This is called prefill.
4. On our laptop, a short question had its first token after a tenth of a second.
5. With a long text in front of it, the same question needed two and a half seconds.
6. So first find out which wait you have: the line, or the long prompt.

### 14. Find the full chip

**Picture:** A chart: the users go from one to sixteen. The tokens in a second rise until eight and then stay the same, and the wait jumps up.

1. How many users can one server take? Send more and more users, and look at two numbers.
2. We did this with a practice server that has eight places.
3. From one user to eight, the tokens in a second go up, and the first word comes fast.
4. With sixteen users, the tokens in a second stay the same.
5. But the wait for the first word goes from a quarter of a second to three seconds.
6. This point is called the knee. After it, more users only make the line longer.

### 15. Why not more places?

**Picture:** The same chip with sixteen places. No line, but each word comes slower, and the notes of sixteen answers fill the memory.

1. So why not give the server sixteen places? We tried this too.
2. Now nobody waits in the line, and the server makes more tokens in a second than with eight places.
3. But now each step has more work, so each user gets the words more slowly.
4. Our limit was fifty thousandths of a second for each token, and all answers broke it.
5. And each place needs memory for the notes of its answer, the KV cache.
6. When the memory is full, no more users fit in. So each extra place has a price.

### 16. A smaller model file

**Picture:** The weights block gets a quarter of its size. One trip as a bar gets shorter too.

1. You can also make the trips cheaper. Two ways help. The first way is a smaller model file.
2. Each weight gets four bits, and not sixteen. This is called quantization.
3. So each trip brings only a quarter of the bytes. But test it: the answers can get a little worse.

### 17. Fewer trips: guess first

**Picture:** Three words as three trips, one after the other: each word waits for the one before it. Then a small model writes four words at once: your, payment, is, open. All four stand ready before one trip.

1. The second way is fewer trips. But why does each word need its own trip?
2. The model writes word three after word two. Without word two, it cannot begin.
3. So three words are three trips.
4. But if all the words are already there, the model can take them all in one trip.
5. So a small model guesses the next four words first. It is fast, because it has few weights.
6. Its guess is: your payment is open.

### 18. Then check the guesses

**Picture:** Two rows under each other. The small model: your, payment, is, open. The large model: your, payment, was. Two green ticks, then a red cross at is, and the fourth word goes grey. The result: your payment was, three words from one trip.

1. Now all four are known, so the large model checks them in one trip, and keeps the right ones.
2. In this trip, it calculates its own word for each place, and compares.
3. Place one: your. Place two: payment. Both are the same as the guess, so they stay.
4. Place three: the large model has the word was, but the guess says is. So it takes its own word.
5. The guess after a wrong word is of no use. It goes out.
6. How many words did this one trip give?
7. Three: two good guesses, and one word of its own. Without the guesses, this needs three trips.
8. And the text does not change, because each word is the word of the large model.
9. This helps most when few users are on the chip. With a full chip, the extra checks cost too much.

### 19. The full job: read the server

**Picture:** The list of the job with four questions, and the terminal with two metrics: eight requests run, eight wait.

1. Back to the slow chat. Max asks four questions, and he starts with the server.
2. Question one: is it the line, or the long prompt?
3. The server program has a page with its numbers. Max reads it at noon.
4. Eight requests run, and eight more wait. In the morning, no request waits.
5. The prompts have the same length all day. So it is the line, and shorter prompts do not help.

### 20. The full job: the load test

**Picture:** The terminal with the output of the load test: users, wait for the first word, tokens per second, and answers in time.

1. Question two: how many users can this server take?
2. Max writes down his limits first. The first word comes in half a second, or it is too late.
3. Then he runs a load test with one, two, four, eight, and sixteen users.
4. With eight users, all answers are in time.
5. With sixteen, only one answer in six is in time, and the server does not make more tokens.
6. So the limit of this server is eight users. At noon, he has sixteen.

### 21. The full job: repair the noon

**Picture:** Two more servers beside the first one, a load balancer in front, and an alert in the pull request. The questions go through the load balancer, one after the other to the next server.

1. Question three: what does he change? He compares three ways.
2. More places make each word too slow. A smaller model file needs a new test of the answers.
3. So he starts two more servers for the hours at noon.
4. In front of them stands a load balancer.
5. This program sends each question to a server with few users.
6. With three servers, each one gets five or six users, and some places stay free.
7. Question four: how does the team see this earlier the next time?
8. He adds an alert. If a request waits in the line, the team gets a message.
9. A teammate checks the test and the cost, and says yes. The next noon, the first word is fast.

### 22. When do you need this?

**Picture:** Four cases with their answers.

1. When is this your job? It depends on who runs the model.
2. You call the model of a vendor? The vendor does this work. You only keep your prompts short.
3. You run a model on your own server? Then find the knee before the first users come.
4. The first word is late, but the rest is fast? Look at the line and the prompt.
5. The first word is fast, but the rest is slow? Use a smaller model file, or fewer places.

### 23. Dos and don’ts

**Picture:** Two columns, each rule with its reason.

1. A few rules keep a server fast.
2. Measure the first word and the later words apart, because each one has another cause.
3. Test with many users, because one user never waits in a line.
4. Count only the answers in time, because a late answer helps nobody.
5. Do not trust the average, because it hides the slow ones.
6. Do not plan for the full chip, because the next user then waits.
7. Do not buy a faster chip before you know which wait you have.

### 24. The whole picture, and your turn

**Picture:** The chip with eight holes again, and a second chip beside it. The waiting questions find a place. Below: what to do now.

1. Look at the whole picture one more time.
2. The chip waits for its memory, so many users share each trip.
3. When all places are full, the next user waits in the line.
4. A load test shows this point, and then you choose: more servers, more places, or cheaper trips.
5. Now start the practice server of this lesson, and send one user, then eight, then sixteen.
6. Write down where the wait goes up. This is the knee of your server.

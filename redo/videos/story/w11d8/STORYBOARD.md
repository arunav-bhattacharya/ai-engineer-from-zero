# Inference optimization: storyboard

**Claim:** For each new token the chip must read the full model from memory. That trip takes the time, so let many users share it, but only up to the full van.

**The idea:** At noon Max waits some seconds for the first word of a chat, and in the morning he did not wait. The chip behind the chat works like a shuttle van at the airport: the drive takes almost the same time with one passenger or with eight. A full van is cheap for each passenger, but more people at the stop only make the queue longer.

| Real thing | In the story |
|---|---|
| One trip of all weights from the memory to the math units | The drive to the next stop |
| One user with a question | A passenger |
| The tokens of the reply | The stops that the passenger rides |
| A place in the batch | A seat |
| Prefill: the model reads the question | The time at the door, with the suitcases |
| The wait before the first token | The queue at the stop |
| The price of the chip for one hour | The cost of the van for one hour, full or empty |

## Where the comparison stops

1. The suitcase of a passenger stays the same, but the notes of the chip about a reply (the KV cache) grow with each token. Step 15 says it.
2. A shorter trip and the cheap guess have no partner in the van. Steps 13 and 14 show them flat, and step 13 says it.
3. The times of step 3 and the first half of step 6 are calculated from the data sheet of the chip. The prices of step 12 are examples. The other numbers are real runs on our computer; the server of step 11 has no model inside.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The same question, two waits | Software | 25 s |
| 2 | Inside the chip | Software | 31 s |
| 3 | The trip takes the time | Software | 30 s |
| 4 | A van at the airport | Airport | 28 s |
| 5 | Each part has its place | Both | 25 s |
| 6 | Eight users share one trip | Software | 33 s |
| 7 | Empty seats | Airport | 26 s |
| 8 | Forty replies, two ways | Software | 26 s |
| 9 | Four suitcases at the door | Both | 33 s |
| 10 | The queue at noon | Both | 28 s |
| 11 | Find the full van | Software | 26 s |
| 12 | The price of one hour | Both | 28 s |
| 13 | A shorter trip | Software | 33 s |
| 14 | Fewer trips | Software | 36 s |
| 15 | The limit | Both | 26 s |
| 16 | Try it | Software | 19 s |

Total: about 7:33.

### 1. The same question, two waits

**Picture:** Max with his phone. Two chat windows of the bank, one at 8 in the morning and one at noon. The same question, the same reply. Under each window a short bar for the wait before the first word.

1. Max asks the support chat of his bank: why is my payment pending?
2. In the morning, the reply starts at once.
3. At noon he asks the same question, and he waits some seconds for the first word.
4. After that, the words come as fast as in the morning.
5. The model is the same, and the question is the same.
6. So what did Max wait for?

### 2. Inside the chip

**Picture:** A large chip, flat: the memory at the left with the block of weights, the math units at the right with a very small store. The weights travel from the left to the right for each token.

1. The chat runs on a special chip, a GPU, in a data center.
2. The chip has a large memory, and this memory holds the model.
3. The model is sixteen gigabytes of numbers, and these numbers are called weights.
4. The math units use the weights to make the next token: a word or a part of a word.
5. But the math units have only a small store, far too small for all weights.
6. So for each new token, all the weights travel from the memory to the math units again.

### 3. The trip takes the time

**Picture:** Two bars on one scale: the trip of the weights is long, the math for one user is a hairline. Then the real run: a small and a larger model on our computer, with the time for one token.

1. One trip of all the weights takes about five thousandths of a second.
2. The math for one user is ready in a very small part of this time.
3. So the math units wait for the memory almost all the time.
4. This gives a limit: one user gets at most about two hundred tokens in a second.
5. We measured two models on our own computer, one user at a time.
6. The model with almost double the bytes needed much more time for each token.

### 4. A van at the airport

**Picture:** The stop in front of the airport with a shuttle van. Eight seats. At the right the route as a circle with four stops.

1. Max knows a trip like this from the airport, where he takes a shuttle van.
2. The van drives in a circle: the airport, a car park, two hotels, and back.
3. It has eight seats, and nobody can stand.
4. The drive to the next stop takes almost the same time with one passenger or with eight.
5. The company pays the driver and the fuel, also when seven seats are empty.
6. So the company wants a passenger in each seat.

### 5. Each part has its place

**Picture:** Rows: at the left the van, at the right the chip. The drive and the trip, the passenger and the user, the stops and the tokens, the seat and the place in the batch.

1. The drive to the next stop is one trip of the weights.
2. A passenger is one user with a question.
3. After each drive, the passenger is one stop further, and the user has one more token.
4. So a long reply is a passenger who rides many stops.
5. A seat is a place in the group that shares one trip.
6. This group is called a batch.

### 6. Eight users share one trip

**Picture:** The chip again with eight users at the right. The same two bars as in step 3: the trip stays, the math grows from a hairline to a small block. Then the real run with one and with eight users.

1. Now eight users ask at the same time.
2. The weights travel one time, and the math units use them for all eight users.
3. The math takes eight times as long, but it is still a very small part.
4. So eight tokens come out in almost the same time as one token.
5. We tried it with a small model on our own computer.
6. Eight users together got almost three times as many tokens in each second.
7. A small computer has fewer math units, so each user also waited longer for each token.

### 7. Empty seats

**Picture:** At the left a van with one closed group: two people, six empty seats. At the right the shuttle van at a stop: two people get off, two people from the queue get in.

1. Some vans take only one closed group, for example eight people from one company.
2. Some of them get off early, but nobody else can take their seats.
3. So the van drives to the last hotel with two people and six empty seats.
4. The shuttle van works in another way.
5. At each stop some people get off, and people from the queue take their seats.
6. So almost all seats stay full.

### 8. Forty replies, two ways

**Picture:** Two charts on one scale: eight rows are the eight places, each bar is one reply. The static batch is long and mostly empty, the continuous batch is short and full.

1. A server can work in the same two ways.
2. A static batch is the closed group: it runs until the longest reply ends.
3. In a continuous batch, the next user takes a free place after each token.
4. We ran the same forty replies both ways, with eight places.
5. The static batch needed one thousand five hundred trips, and most places were empty.
6. The continuous batch needed only four hundred ninety trips.

### 9. Four suitcases at the door

**Picture:** The van at the stop: a passenger with four suitcases at the door, the people in the van wait. At the right a short and a long question with their real times before the first token.

1. A passenger with four suitcases needs a long time at the door.
2. All the others wait, because the van cannot leave.
3. For the chip, the door is the moment when the model reads the full question.
4. This is called prefill, and in a long prefill the other users can wait too.
5. On our computer, the first token of a short question came after a tenth of a second.
6. With a long text before the same question, it came after two and a half seconds.
7. After that, both replies came at the same speed.

### 10. The queue at noon

**Picture:** The stop at noon: a full van and a queue with Max in it. One passenger gets off, Max gets in. At the right the chat of the bank with the same wait.

1. At noon all eight seats are taken, and Max stands in the queue.
2. He waits until one passenger gets off.
3. Then he takes the free seat, and now he moves as fast as all the others.
4. More people at the stop do not fill more seats, they only make the queue longer.
5. The same thing happened in the chat of his bank.
6. The model was not slow: Max waited for a free place in the batch.

### 11. Find the full van

**Picture:** Two rows of bars from one user to thirty-two users: the tokens per second, and under them the wait for the first word. The line between eight and sixteen users is the knee.

1. So how many users can one chip take?
2. We tested a practice server with eight places, a small program with no model inside.
3. From one to eight users, the tokens per second go up, and the first word comes at once.
4. With sixteen users, the tokens per second stay the same.
5. But now the first word comes after three seconds.
6. The point where the van is full is called the knee.

### 12. The price of one hour

**Picture:** At the left the van with a price for one hour. At the right three bars on one scale: the price of a million tokens with one user, with thirty-two users, and with only the replies in time.

1. The van costs the same for one hour, full or empty.
2. The chip does too: in our example, it costs three dollars for one hour.
3. With one user, a million tokens cost about six dollars and seventy cents.
4. With thirty-two users, a million tokens cost about thirty-one cents.
5. A late reply helps nobody, so count only the replies in time: this is called goodput.
6. If one reply in ten is late, the price goes up to thirty-five cents.

### 13. A shorter trip

**Picture:** The weights with sixteen bits and with four bits, as bars: 16 GB and 4 GB. Under them one weight before and after: the exact number moves to the nearest of sixteen levels.

1. Two more ways help the chip, and the van has nothing like them.
2. The first way is a shorter trip: four bits for each weight are a quarter of sixteen bits.
3. So the chip reads only a quarter of the bytes for each token.
4. The weights also need less memory: four gigabytes, and not sixteen.
5. This is called quantization.
6. The cost: four bits have only sixteen levels, so each weight moves to the nearest level.
7. The answers can get a little worse, so test the small version before your users get it.

### 14. Fewer trips

**Picture:** Five guessed words, one check, and the word Monday. Then what it saves, and what it costs: extra math, and the result of the formula for bad guesses.

1. The second way is fewer trips: a small model guesses the next words, your bill is due Friday.
2. The large model checks all five words in one trip.
3. Four words are right, and in place of Friday it writes its own word, Monday.
4. So one trip gave five tokens, and this is called speculative decoding.
5. The text stays the same as without guesses, because the large model checks each word.
6. The cost is extra math, so it helps most when the chip has few users.
7. And if the small model is slow and often wrong, the chip is faster without guesses.

### 15. The limit

**Picture:** At the left a passenger with one suitcase at three stops. At the right the memory of the chip as one bar: the weights, and the notes of the users, which grow.

1. One thing is different from the van.
2. The suitcase of a passenger has the same size at each stop.
3. But the chip keeps notes about each reply, and these notes grow with each token.
4. After four thousand tokens, the notes of one user fill half a gigabyte.
5. With thirty-two users, the notes need more memory than the weights.
6. So the memory can be full before the math units have much work.

### 16. Try it

**Picture:** Three rows with a small picture: the steps of users, the two numbers, the knee.

1. Test your server with one user, then with two, four, eight and sixteen users.
2. Write down two numbers: the wait for the first word, and the tokens per second.
3. Find the point where the wait goes up and the tokens do not.
4. Your van is full there, so plan for fewer users.

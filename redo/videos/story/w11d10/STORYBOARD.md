# KV cache blocks and FlashAttention: storyboard

**Claim:** A server that gives out the cache in blocks serves many more chats. But a limit that you take from the worst case makes people wait next to an empty memory.

**The idea:** Leo gets the answer: busy, please wait. Emma, who runs the server, sees twelve running chats, twenty-eight waiting ones and a cache with seventeen percent in use. She learns what a token costs, why old servers reserve the maximum, how blocks and tables work, and what the start log of vLLM really says. Then she changes one limit and measures it, also with too many customers. The archive with its shelves comes one time, in steps 3 and 4.

| Real thing | In the story |
|---|---|
| The client | One chat |
| The full shelf | The reserved maximum |
| The box | The block |
| The list of places | The block table |

## Where the comparison stops

1. Two clients of the archive never share a box, but two chats can share a block. Step 4 says it.
2. The server is an example: Llama 3.1 70B with 4 bits (42.5 GB), 5 GB for the software, 80 GB of memory. The words of the log are from the source code of vLLM.
3. The waiting times and the pauses are a run of our small scheduler, with no GPU: 40 and 120 customers, 4,000 steps. A real step takes longer when more chats run.
4. The text of three tokens in step 5 and the scores and values of steps 17 to 19 are made-up examples (labs/w11/cache_and_tiles.py). Results are rounded. The values of the full row are for one new token and one head.
5. The third result of FlashAttention, the largest score, is only named. The program flash_tiles.py of the page uses it.
6. The sizes of the two memories are those of the A100 on the page of the lesson: 40 to 80 GB, and 192 KB for each of 108 units.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Busy, but almost empty |  | 37 s |
| 2 | Three numbers in the log |  | 35 s |
| 3 | One full shelf for each client |  | 25 s |
| 4 | The shelf, the box and the list |  | 25 s |
| 5 | Why keep these lists? |  | 52 s |
| 6 | The price is memory |  | 28 s |
| 7 | What one token costs |  | 46 s |
| 8 | How many tokens fit? |  | 24 s |
| 9 | Reserved, and never used |  | 27 s |
| 10 | One block at a time |  | 28 s |
| 11 | Find one token again |  | 24 s |
| 12 | One block for many chats |  | 27 s |
| 13 | What the start log really says |  | 33 s |
| 14 | Change one number, and measure |  | 31 s |
| 15 | When the cache is really full |  | 34 s |
| 16 | A table that does not fit |  | 44 s |
| 17 | One row of the table by hand |  | 48 s |
| 18 | First try: each half alone |  | 45 s |
| 19 | Do not divide too early |  | 36 s |
| 20 | The name: FlashAttention |  | 32 s |
| 21 | Do you need this? |  | 29 s |
| 22 | Dos and don’ts |  | 45 s |
| 23 | The whole picture, and your turn |  | 29 s |

Total: about 13:04.

### 1. Busy, but almost empty

**Picture:** The memory of the server as a glass tray: the large block of the model, and four glass boxes, each with a tiny block. The question of the customer finds no place, turns to clay and falls. Then the boxes go, the tiny blocks move together, and the question gets a place.

1. Leo is a customer. He asks the chat of his bill app: is my water bill paid?
2. The question goes to a server with an AI model. The answer is: busy, please wait.
3. Twelve chats run on this server. The plan gives each one the place for the longest possible text.
4. But look inside. Most of this memory, the cache, is empty, and Leo still gets nothing.
5. If each chat takes only what it needs, many more chats fit into the same memory.
6. In this video, you see what fills this memory, how blocks help, and which limit makes people wait.

### 2. Three numbers in the log

**Picture:** Emma, the terminal with the start command and the line with Running, Waiting and cache usage. The words vllm serve light up, then the number twelve at the end of the command.

1. Emma is the developer who runs this server. She reads its log.
2. The first line is her command. It starts vLLM, the program that lets the model answer many people.
3. The last number in it is a limit. It comes back later in this video.
4. Twelve chats are running, and twenty-eight are waiting.
5. The line also names a cache. Only seventeen percent of it is in use.
6. So the memory has room, and still people wait. A larger chip does not help here.
7. So first, Emma wants to know what lies in this cache.

### 3. One full shelf for each client

**Picture:** The archive with its shelves: each client has a full shelf, most places are empty, and Leo stands there with his box.

1. Leo knows this from an archive that keeps old papers for many firms. He brings one box.
2. The clerk says: sorry, we are full. But most places on the shelves are empty.
3. The rule is one full shelf for each client, because nobody knows how many boxes will come.
4. Then comes a new rule. Each box goes to any free place, and a list says where it is.

### 4. The shelf, the box and the list

**Picture:** Four rows: client and chat, box and block, list and block table, full shelf and reserved maximum.

1. A client is one chat with the model. The room is the memory for all chats.
2. The full shelf is the longest text that a chat can have. Old servers reserved this for each one.
3. A box is a block, a small piece of memory. And the list is the block table.
4. One thing is different. Two clients never share a box, but two chats can share a block.

### 5. Why keep these lists?

**Picture:** A row of old tokens, each with its key and its value. A new token looks back at all of them. Then two rows: with no store, each new token takes 3, 4 and 5 tokens of work, together 12. With a store: 3, 1 and 1, together 5.

1. What lies in a block? A model reads text in small pieces, the tokens.
2. In the lesson “Attention”, each new token compares itself with the tokens before it.
3. For this, it needs two lists from each old token: the key and the value.
4. First try: keep nothing, and calculate all lists again for each new token.
5. Take a text of three tokens, and an answer of three tokens.
6. The first new token needs three tokens of work.
7. Now the text is one longer, so the second one needs four, and the third one needs five.
8. Three plus four plus five is twelve.
9. But the lists of an old token do not change. So calculate them one time, and keep them.
10. Then the first new token needs three, and each of the next two needs only one. That is five, and not twelve.

### 6. The price is memory

**Picture:** Two bars for a text of 1,000 tokens and an answer of 100: 104,950 with no store, 1,099 with a store. Then the store as a box with the name KV cache, with key and value for each token.

1. Now a normal case: a text of one thousand tokens, and an answer of one hundred.
2. With no store, the model calculates about one hundred five thousand tokens.
3. With a store, it is about one thousand one hundred. So each server keeps these lists.
4. This store is the KV cache. The name comes from key and value.
5. But the store needs room, and it grows with each token. So how large is it for one token?

### 7. What one token costs

**Picture:** The calculation, row by row, with its numbers from the config file: 8 parts with 128 numbers are 1,024; times 2 bytes is 2,048; two lists are 4,096; 80 layers are 327,680 bytes.

1. Calculate it for this large model. The numbers are in its config file.
2. In one layer, a key has eight parts. The lesson “Attention” calls such a part a head.
3. Each part has one hundred twenty-eight numbers.
4. So one key has eight times as many: one thousand twenty-four numbers.
5. Each number takes two bytes. So one key takes about two thousand bytes.
6. The value has the same size. So the two lists take about four thousand bytes.
7. But this is only one layer. The model has eighty, and each layer keeps its own two lists.
8. Eighty times this is about three hundred thirty thousand bytes. This is why you multiply.
9. For this large model, one token needs about a third of a megabyte.

### 8. How many tokens fit?

**Picture:** The bar of the memory: 80 gigabytes, with the model and the software. The rest is 32.5 gigabytes. One gigabyte holds about 3,000 tokens, so the rest holds about 99,000. A chat of 1,500 tokens is a small piece of half a gigabyte.

1. The chip has eighty gigabytes of memory. The model and the software take almost forty-eight.
2. So about thirty-two gigabytes are left for the cache.
3. Three tokens take one megabyte. So one gigabyte holds a little more than three thousand tokens.
4. The rest holds about ninety-nine thousand tokens, for all chats together.
5. A chat of fifteen hundred tokens takes about half a gigabyte.

### 9. Reserved, and never used

**Picture:** A glass tray with places for the longest text. Each has a tiny block inside. After twelve, no place is left.

1. An old server does not know how long an answer will be. So it reserves the maximum.
2. Here this is about eight thousand tokens for each chat. After twelve chats, the memory is gone.
3. But a usual chat needs only fifteen hundred tokens. The rest of its place stays empty.
4. The team behind the server vLLM measured this in older servers.
5. Only twenty to thirty-eight percent of the cache held real tokens.

### 10. One block at a time

**Picture:** A row of numbered places. Three chats in three colours take a block when they need one. Their blocks lie mixed.

1. vLLM gives out the memory in blocks. One block holds sixteen tokens.
2. A chat gets its next block only when the last one is full. It takes any free place.
3. So the blocks of three chats lie mixed. This does no harm, because each chat has its table.
4. Only the last block of a chat has some empty room.
5. A chat of fifteen hundred tokens takes ninety-four blocks. Now sixty-five chats fit, not twelve.

### 11. Find one token again

**Picture:** The block table of chat A, the sum 37 / 16, and the slot in the block.

1. How does the server find a token again? Take token thirty-seven of a chat, and count from zero.
2. Divide it by sixteen. The result is two, and five is left.
3. So it is in block two, at position five.
4. The table says where block two really is: at place six.
5. Your computer does the same for each program, with pages of memory.

### 12. One block for many chats

**Picture:** Three chats start with the same system prompt. Three copies turn into one, and a new block for each chat comes behind it.

1. Many chats start with the same text, for example the rules of your app.
2. The server keeps this text one time, and three block tables point to the same blocks.
3. A full block never changes, so it is safe to share it.
4. If a chat must write into a shared block, it first gets its own copy.
5. In our small program, three answers to one question needed five blocks, not nine.

### 13. What the start log really says

**Picture:** The terminal with the start line of the server, and the meaning of each number.

1. Back to the log. When vLLM starts, it writes one important line.
2. The first number is the size of the cache in tokens.
3. The second one is the maximum concurrency: twelve requests of eight thousand tokens each.
4. Somebody read this as: only twelve chats fit. So they set the limit, max num seqs, to twelve.
5. But the line means the worst case: twelve chats, if each one is as long as possible.
6. Usual chats are much shorter. So the limit of twelve is the reason why Leo waits.

### 14. Change one number, and measure

**Picture:** A table with three runs: reserve, limit twelve, limit forty.

1. Emma tests this in a small program, with forty customers and the same cache.
2. With twelve, a chat waits seven hundred thirty steps. In one step, each chat gets one new token.
3. This is as slow as the old server. The blocks do not help at all.
4. With a limit of forty, a chat waits one step, and fifty-seven percent of the cache is in use.
5. In as many steps, it gives three times more answers. On a real chip, measure the time too.

### 15. When the cache is really full

**Picture:** The tray is full of blocks. The newest chat must go out, and later it computes its text again.

1. Can the limit be as high as you want? No. Blocks do not make new memory.
2. With one hundred twenty customers, seventy chats run, and the cache is full.
3. All chats grow with each token. When no block is free, the server pauses the newest chat.
4. Later it must compute the text of this chat again. This costs time.
5. In our test, this happened two hundred eight times. The log shows it as preemptions.
6. So raise the limit in steps, for example from twelve to forty. Stop when such pauses come often.

### 16. A table that does not fit

**Picture:** Two sizes of memory: a large slow one, and a small fast one beside the math units. The table of scores, two gigabytes, does not go into the small one. It goes to the large one and back.

1. Now the texts fit. But for each new token, the chip must also read them.
2. To compare all tokens of a long text with each other, it makes a very large table.
3. For thirty-two thousand tokens, one such table takes two gigabytes.
4. And each head in each layer needs one.
5. The chip has two memories. The large one is slow. The other one is ten times faster.
6. But the fast one is very small: about twenty megabytes for the full chip.
7. So the table does not fit into it.
8. The old way writes this table to the slow memory, and reads it back.
9. That costs time. Can the chip work with only a small part of the table?

### 17. One row of the table by hand

**Picture:** One row with four old tokens. Scores 3, 0, 0, 0. Below: 20, 1, 1, 1, and the sum 23. Below: the values 1, 0, 1, 0, and the mix 20 + 1 = 21. At the end 21 / 23 = 0.91. Small note: our example.

1. Take one row of this table: one new token looks at four old tokens.
2. The numbers are a small example of our own.
3. The four scores are three, zero, zero and zero.
4. From the lesson “Temperature”, you know the next step: e to the power of each score.
5. Three gives about twenty, and zero gives one. The sum of the four results is twenty-three.
6. Now the values. Here, each value is only one number: one, zero, one, zero.
7. Multiply each result by its value, and add. Twenty times one is twenty.
8. The third token gives one times one.
9. The two other tokens have the value zero, so they give nothing.
10. So the mix is twenty-one. Divide it by the sum, twenty-three, and you get zero point nine one.

### 18. First try: each half alone

**Picture:** The row is cut into two tiles. Tile one: 20 / 21 = 0.95. Tile two: 1 / 2 = 0.5. The middle is 0.73, with a red sign, because the full row gave 0.91.

1. Now say that the fast memory has room for only two tokens. So cut the row into two parts.
2. Such a part is called a tile.
3. First try: calculate a result for each tile, and take the middle of the two results.
4. Tile one has the results twenty and one, so the sum is twenty-one. The mix is twenty.
5. Twenty divided by twenty-one is zero point nine five.
6. Tile two has one and one. The mix is one and the sum is two: zero point five.
7. The middle of the two is about zero point seven three.
8. But the right result was zero point nine one.
9. Why? Tile two has only low scores, but now it counts as much as tile one.

### 19. Do not divide too early

**Picture:** A small note beside the fast memory. After tile one: sum 21, mix 20. Tile one goes out, tile two comes in. The note changes: sum 23, mix 21. Only now the division: 0.91, with a green tick beside the full row.

1. So make one change: do not divide yet. Write the sum and the mix on a small note.
2. After tile one, the note says: sum twenty-one, mix twenty. Then tile one leaves the fast memory.
3. Tile two comes in. It adds two to the sum, and one to the mix.
4. Now the sum is twenty-three and the mix is twenty-one.
5. Divide one time, at the end. What do you get?
6. Zero point nine one, the same as for the full row.
7. So no tile must see all the scores. The note carries what the end needs.

### 20. The name: FlashAttention

**Picture:** The large table as many small tiles. One tile after the other goes through the fast memory. The note has three rows: sum, mix, largest score. The slow memory gets no table.

1. This way has the name FlashAttention.
2. FlashAttention computes one tile of the table at a time, in a memory that is ten times faster.
3. Between the tiles, it keeps only three small results. The end result is the same.
4. The first two are the sum and the mix. The third one is the largest score.
5. With it, the results of e to the power never become too large for the program.
6. In most servers, this is already on. You only need to know its name.

### 21. Do you need this?

**Picture:** Three questions with their answers: one user, many users, a service.

1. Do you work with these settings? It depends on who runs the model.
2. You call a service of a company: you never see these blocks. But a shared start is often cheaper.
3. You run a model on your laptop, for yourself: look only at the longest text that you allow.
4. You run a server for many people: then these three numbers are your daily work.
5. Begin with the real length of your requests. Without it, each limit is a guess.

### 22. Dos and don’ts

**Picture:** Two columns: four rules to follow, four things to leave out, each with its reason.

1. Four things to do, and four things to leave out.
2. Do calculate the cache for one token. The model alone is never the full plan.
3. Do measure how long your chats really are. The maximum says very little.
4. Do look at three numbers: running, waiting, and cache usage.
5. Do put the shared text at the start. Then many chats use the same blocks.
6. Do not buy a larger chip before you read the log.
7. Do not take the worst case as your limit. Most of the memory stays empty.
8. Do not raise the limit without a test. Paused chats must be computed again.
9. Do not allow very long texts for everybody. A chat of thirty-two thousand tokens takes a third.

### 23. The whole picture, and your turn

**Picture:** The tray with the model and many small blocks, and Leo with his answer. Two things to do.

1. Now the whole picture. The memory holds the model and one block after the other.
2. Each chat takes only what it needs, and its table finds the blocks again.
3. The limit fits the real length of the chats, and Leo gets his answer at once.
4. Now it is your turn. Open the config file of a model, and calculate the cache for one token.
5. Then multiply it by the usual length of your chats. How many fit into your memory?

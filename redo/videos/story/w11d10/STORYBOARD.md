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

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Busy, but almost empty |  | 36 s |
| 2 | Three numbers in the log |  | 24 s |
| 3 | One full shelf for each client |  | 25 s |
| 4 | The shelf, the box and the list |  | 25 s |
| 5 | What one token costs |  | 33 s |
| 6 | Reserved, and never used |  | 27 s |
| 7 | One block at a time |  | 27 s |
| 8 | Find one token again |  | 24 s |
| 9 | One block for many chats |  | 27 s |
| 10 | What the start log really says |  | 32 s |
| 11 | Change one number, and measure |  | 30 s |
| 12 | When the cache is really full |  | 34 s |
| 13 | The other half: read it fast |  | 34 s |
| 14 | Do you need this? |  | 29 s |
| 15 | Dos and don’ts |  | 44 s |
| 16 | The whole picture, and your turn |  | 29 s |

Total: about 8:00.

### 1. Busy, but almost empty

**Picture:** The memory of the server as a glass tray: the large block of the model, and four glass boxes, each with a tiny block. The question of the customer finds no place, turns to clay and falls. Then the boxes go, the tiny blocks move together, and the question gets a place.

1. Leo is a customer. He asks the chat of his bill app: is my water bill paid?
2. The question goes to a server with an AI model. The answer is: busy, please wait.
3. Twelve chats run on this server. The plan gives each one the place for the longest possible text.
4. But look inside. Most of this memory, the cache, is empty, and Leo still gets nothing.
5. If each chat takes only what it needs, many more chats fit into the same memory.
6. In this video, you see what fills this memory, how blocks help, and which limit makes people wait.

### 2. Three numbers in the log

**Picture:** Emma, the terminal with the start command and the line with Running, Waiting and cache usage.

1. Emma is the developer who runs this server. She reads its log.
2. Twelve chats are running, and twenty-eight are waiting.
3. The line also names a cache. Only seventeen percent of it is in use.
4. So the memory has room, and still people wait. A larger chip does not help here.
5. So first, Emma wants to know what lies in this cache.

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

### 5. What one token costs

**Picture:** The formula with its numbers from the config file, and the bar of the memory: model, software, cache.

1. What lies in a block? A model reads text in small pieces, the tokens.
2. For each token, it keeps two lists of numbers that it needs again. This store is the KV cache.
3. How large is it for one token? Multiply five numbers, such as the layers of the model.
4. For this large model, one token needs about a third of a megabyte.
5. The chip has eighty gigabytes of memory. The model and the software take almost forty-eight.
6. The rest holds about ninety-nine thousand tokens, for all chats together.

### 6. Reserved, and never used

**Picture:** A glass tray with places for the longest text. Each has a tiny block inside. After twelve, no place is left.

1. An old server does not know how long an answer will be. So it reserves the maximum.
2. Here this is about eight thousand tokens for each chat. After twelve chats, the memory is gone.
3. But a usual chat needs only fifteen hundred tokens. The rest of its place stays empty.
4. The team behind the server vLLM measured this in older servers.
5. Only twenty to thirty-eight percent of the cache held real tokens.

### 7. One block at a time

**Picture:** A row of numbered places. Three chats in three colours take a block when they need one. Their blocks lie mixed.

1. vLLM gives out the memory in blocks. One block holds sixteen tokens.
2. A chat gets its next block only when the last one is full. It takes any free place.
3. So the blocks of three chats lie mixed. This does no harm, because each chat has its table.
4. Only the last block of a chat has some empty room.
5. A chat of fifteen hundred tokens takes ninety-four blocks. Now sixty-five chats fit, not twelve.

### 8. Find one token again

**Picture:** The block table of chat A, the sum 37 / 16, and the slot in the block.

1. How does the server find a token again? Take token thirty-seven of a chat, and count from zero.
2. Divide it by sixteen. The result is two, and five is left.
3. So it is in block two, at position five.
4. The table says where block two really is: at place six.
5. Your computer does the same for each program, with pages of memory.

### 9. One block for many chats

**Picture:** Three chats start with the same system prompt. Three copies turn into one, and a new block for each chat comes behind it.

1. Many chats start with the same text, for example the rules of your app.
2. The server keeps this text one time, and three block tables point to the same blocks.
3. A full block never changes, so it is safe to share it.
4. If a chat must write into a shared block, it first gets its own copy.
5. In our small program, three answers to one question needed five blocks, not nine.

### 10. What the start log really says

**Picture:** The terminal with the start line of the server, and the meaning of each number.

1. Back to the log. When vLLM starts, it writes one important line.
2. The first number is the size of the cache in tokens.
3. The second one is the maximum concurrency: twelve requests of eight thousand tokens each.
4. Somebody read this as: only twelve chats fit. So they set the limit, max num seqs, to twelve.
5. But the line means the worst case: twelve chats, if each one is as long as possible.
6. Usual chats are much shorter. So the limit of twelve is the reason why Leo waits.

### 11. Change one number, and measure

**Picture:** A table with three runs: reserve, limit twelve, limit forty.

1. Emma tests this in a small program, with forty customers and the same cache.
2. With twelve, a chat waits seven hundred thirty steps. In one step, each chat gets one new token.
3. This is as slow as the old server. The blocks do not help at all.
4. With a limit of forty, a chat waits one step, and fifty-seven percent of the cache is in use.
5. In as many steps, it gives three times more answers. On a real chip, measure the time too.

### 12. When the cache is really full

**Picture:** The tray is full of blocks. The newest chat must go out, and later it computes its text again.

1. Can the limit be as high as you want? No. Blocks do not make new memory.
2. With one hundred twenty customers, seventy chats run, and the cache is full.
3. All chats grow with each token. When no block is free, the server pauses the newest chat.
4. Later it must compute the text of this chat again. This costs time.
5. In our test, this happened two hundred eight times. The log shows it as preemptions.
6. So raise the limit in steps, for example from twelve to forty. Stop when such pauses come often.

### 13. The other half: read it fast

**Picture:** Two sizes of memory: a large table that goes to the slow memory, and small tiles that stay in the fast one.

1. Now the texts fit. But for each new token, the chip must also read them.
2. To compare all tokens of a long text with each other, it makes a very large table.
3. The old way writes this table to the slow memory, and reads it back.
4. FlashAttention computes one tile of the table at a time, in a memory that is ten times faster.
5. Between the tiles, it keeps only three small results. The end result is the same.
6. In most servers, this is already on. You only need to know its name.

### 14. Do you need this?

**Picture:** Three questions with their answers: one user, many users, a service.

1. Do you work with these settings? It depends on who runs the model.
2. You call a service of a company: you never see these blocks. But a shared start is often cheaper.
3. You run a model on your laptop, for yourself: look only at the longest text that you allow.
4. You run a server for many people: then these three numbers are your daily work.
5. Begin with the real length of your requests. Without it, each limit is a guess.

### 15. Dos and don’ts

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

### 16. The whole picture, and your turn

**Picture:** The tray with the model and many small blocks, and Leo with his answer. Two things to do.

1. Now the whole picture. The memory holds the model and one block after the other.
2. Each chat takes only what it needs, and its table finds the blocks again.
3. The limit fits the real length of the chats, and Leo gets his answer at once.
4. Now it is your turn. Open the config file of a model, and calculate the cache for one token.
5. Then multiply it by the usual length of your chats. How many fit into your memory?

# KV cache blocks and FlashAttention: storyboard

**Claim:** The memory for the running requests fills the GPU, not only the model. Give it out in small blocks, and five times more requests fit.

**The idea:** A server for a model reserves the maximum memory for each request, so twelve requests fill the GPU and most of the memory stays empty. Leo knows this from an archive that gives each client a full shelf. With one box at a time and a list, many more clients fit. A server does the same with blocks and a block table.

| Real thing | In the story |
|---|---|
| The memory for the KV cache | The archive room |
| A request | A client |
| A token with its key and value | A paper |
| The reserved maximum | The full shelf for each client |
| A block (16 tokens) | A box |
| The block table | The list of the client |
| The small fast memory in the chip | The small desk of the clerk |
| The largest score so far and the sum so far | The note with the largest bill and the sum |

## Where the comparison stops

1. A box in the archive holds the papers of one client only, but requests with the same start can share a block. Step 12 says it.
2. Blocks do not make memory: when all requests grow, the free blocks can run out. Step 11 says it.
3. The server of the app is an example: Llama 3.1 70B with 4-bit weights on 80 GB, requests of 1,500 tokens. The block numbers and the FlashAttention numbers are real output of the lab programs.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Busy, please wait | Software | 25 s |
| 2 | What the server keeps | Flat | 36 s |
| 3 | Twelve requests | Flat | 28 s |
| 4 | The room is full | Archive | 24 s |
| 5 | A full shelf for each client | Archive | 24 s |
| 6 | One box at a time | Archive | 25 s |
| 7 | Each part has its place | Both | 25 s |
| 8 | One block at a time | Flat | 31 s |
| 9 | Where is token 37? | Flat | 22 s |
| 10 | Only the last block | Flat | 25 s |
| 11 | Sixty-five requests | Both | 25 s |
| 12 | One block for three | Both | 28 s |
| 13 | One box on the desk | Archive | 27 s |
| 14 | FlashAttention | Flat | 37 s |
| 15 | Try it | Flat | 25 s |

Total: about 6:45.

### 1. Busy, please wait

**Picture:** Leo with his phone and the chat of the bill app. At the right the memory of the GPU as one long bar: the model, and a part with a question mark.

1. Leo asks the helper in his bill app a short question: is my water bill paid?
2. The app says: busy, please wait.
3. The model behind this helper runs on a GPU, a chip with its own memory of eighty gigabytes.
4. The model itself takes only forty-two and a half gigabytes.
5. So almost half of the memory looks free, and still Leo must wait.
6. What fills the rest?

### 2. What the server keeps

**Picture:** The question as a row of tokens. Under each token a key and a value. Then all of them go into the KV cache.

1. A model reads and writes text in small pieces, the tokens.
2. For each token, it computes two lists of numbers: a key and a value.
3. Later tokens use the key to find this token, and the value is what they take from it.
4. The model needs both again for each new token, so the server keeps them in the memory.
5. This store is the KV cache: K is for key, and V is for value.
6. A cache keeps results that you need again.
7. One question with its answer is one request, and each request has its own part of the cache.

### 3. Twelve requests

**Picture:** The memory bar again. The free part is cut into twelve equal parts. In each part only a small piece has colour.

1. This model needs about a third of a megabyte for each token.
2. The server software takes five gigabytes, so thirty-two and a half stay for the cache.
3. But the server does not know how long an answer will be.
4. So it reserves the maximum for each request, here about eight thousand tokens.
5. Twelve requests fit, and Leo has number thirteen.
6. But a usual request uses only fifteen hundred tokens, so most of this memory stays empty.

### 4. The room is full

**Picture:** The office of the hotel with too many papers. Then the archive room with its shelves and a woman at the desk.

1. Leo knows this problem from the old papers of his hotel.
2. The hotel must keep its bills for years, and the office has no more space.
3. So he asks a company that keeps the papers of many firms in one large room.
4. The company says: sorry, the archive is full.
5. But Leo looks into the room, and most places on the shelves are empty.

### 5. A full shelf for each client

**Picture:** The six shelves from the front, with the name of a client on each. Few boxes, many empty places.

1. The woman who runs the archive explains the rule.
2. Nobody knows how many papers a client will bring, so each client gets a full shelf.
3. This client has only two boxes, and the other places wait for papers that can still come.
4. Six shelves are enough for six clients.
5. So Leo, the seventh client, gets no place, but most of the places are empty.

### 6. One box at a time

**Picture:** The same shelves without names. The boxes of Leo fly to free places on different shelves. His list grows line by line.

1. Then the archive gets a new rule.
2. A client gets one box, and it goes to any free place.
3. When this box is full, the client gets the next box.
4. So the three boxes of Leo stand on three different shelves.
5. A list for each client keeps the boxes in order, with the place of each one.
6. The room is the same, but now many more clients fit.

### 7. Each part has its place

**Picture:** Rows: at the left the archive, at the right the server.

1. A server for a model can use the same rule.
2. The archive room is the memory for the KV cache.
3. A client is a request, and a paper is a token with its key and its value.
4. The full shelf is the maximum that the server reserves.
5. A box is a block, and one block holds sixteen tokens.
6. The list of the client is the block table.

### 8. One block at a time

**Picture:** Three requests grow at the left. In the middle the memory with twelve places. At the right the block table of request A.

1. We ran this rule in a small program with three requests that grow at the same time.
2. A request gets a new block only when its last block is full.
3. So the blocks of request A are at the places zero, one and six.
4. Its block table keeps the order, and the model reads the blocks as one text.
5. This way has the name PagedAttention.
6. Attention is the step that reads the keys and the values.
7. And pages are the blocks of a normal computer memory.

### 9. Where is token 37?

**Picture:** The block table of request A. The number 37 is divided by 16. A line goes from the table to place 6 and to slot 5.

1. The server must also find each token again.
2. Say that it needs token thirty-seven of request A, and it counts from zero.
3. Thirty-seven divided by sixteen is two, and five is left.
4. So the token is in block two, at slot five.
5. The table says that block two is at place six, and there the server reads.

### 10. Only the last block

**Picture:** Two bars in scale: the reserved slots and the slots in blocks. The part with tokens has colour. Then the numbers of the study.

1. Then we compared both rules with three requests of different length.
2. With a reserved maximum, only twenty-two percent of the memory holds tokens.
3. With blocks, it is almost ninety-nine percent.
4. Only the last block of each request still has empty slots.
5. The team that made this way measured other servers with the old rule.
6. There, only twenty to thirty-eight percent of the cache held tokens.

### 11. Sixty-five requests

**Picture:** The memory bar with twelve large parts changes to sixty-five small parts. Leo is one of them.

1. Now the server of Leo's app gives out blocks too.
2. A usual request of fifteen hundred tokens needs ninety-four blocks.
3. So sixty-five requests fit, not twelve, with the same GPU and the same model.
4. Leo is one of them, and he does not wait.
5. But blocks do not make new memory.
6. When all requests grow and no block is free, the server must pause one of them.

### 12. One block for three

**Picture:** A box with one name. Then three block tables that point at the same three blocks. Two copies appear.

1. At one point, the server can do more than the archive.
2. A box in the archive holds the papers of one client only.
3. But two requests that start with the same text can use the same block.
4. In our program, one question gets three answers, and all three use the same three blocks.
5. Before an answer writes into a shared block, the server makes a copy for it.
6. At the end it holds five blocks, not nine.

### 13. One box on the desk

**Picture:** The woman at her small desk with one open box. A note with two numbers changes with each box.

1. Now the papers fit into the room, but someone must also read them.
2. Leo asks: what was our largest bill last year, and what is the total?
3. The desk is small, so the woman takes one box after the other.
4. On a note, she keeps only two numbers: the largest bill so far, and the sum so far.
5. After the last box, the note has the answer, and the desk never held more than one box.

### 14. FlashAttention

**Picture:** The two memories of a GPU as two bars. A large grid of scores. One tile after the other has colour, and three numbers stay.

1. A GPU has such a desk too: a small memory in the chip.
2. It is about ten times faster than the large memory.
3. Attention gives a score to each pair of tokens, and for a long text this table is very large.
4. The old way writes the full table to the slow memory, and reads it back.
5. FlashAttention computes one part of the table at a time, and never writes the full table.
6. It keeps the largest score so far, the sum so far, and the result so far.
7. In our test, the result was the same, and the program held sixteen times fewer scores.

### 15. Try it

**Picture:** Five numbered rows. At the right the formula for one token and the bar of the GPU.

1. Open the config file of your model, and compute the memory for one token.
2. Multiply it by the tokens of all requests that run at the same time.
3. Add the model and the server software, and compare the sum with your GPU memory.
4. Use a server that works with blocks, for example vLLM.
5. And measure how long a usual request is, because this decides how many people get an answer.

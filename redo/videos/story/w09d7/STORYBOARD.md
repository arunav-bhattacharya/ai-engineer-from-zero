# Review: storyboard

**Claim:** Before real customers use an agent, follow one payment and ask for five proofs: who calls, who says yes, what survives a crash, who can read it later, and how you know that it works.

**The idea:** Olivia opens a pull request that gives the payment agent to all customers. Victor asks five questions that follow one payment. She opens one proof for each, finds two holes, closes them, and runs the tests three times.

| Real thing | In the story |
|---|---|
| The parts of the agent | The streets of the city |
| The path of one payment | The one way to the station |
| The five questions | The bridge, the park and the church on the way |

## Where the comparison stops

1. A street stays the same. A model can take another way each time, so the stops are in the code. Step 4 says it.
2. The first day with real customers, the pull request and the log are examples.
3. The numbers about teams come from Anthropic (research) and Google Research (plans in steps). The five tests are a real run of the lab.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The demo did not show the holes |  | 36 s |
| 2 | Five questions on a pull request |  | 31 s |
| 3 | One way, not ten streets |  | 26 s |
| 4 | Each part gets its place |  | 31 s |
| 5 | Who calls the tools? |  | 27 s |
| 6 | Who says yes? |  | 24 s |
| 7 | What survives a crash? |  | 32 s |
| 8 | Who can read it later? |  | 24 s |
| 9 | How do you know that it works? |  | 29 s |
| 10 | One payment, five stations |  | 34 s |
| 11 | One agent or a team? |  | 33 s |
| 12 | The full job: open the proof |  | 31 s |
| 13 | The full job: close the holes |  | 33 s |
| 14 | When do you do this review? |  | 28 s |
| 15 | Dos and don’ts |  | 36 s |
| 16 | The whole picture, and your turn |  | 30 s |

Total: about 8:05.

### 1. The demo did not show the holes

**Picture:** A thick white boat stands in a small basin, and it looks perfect. It goes out to sea. Two payment blocks fall off the deck, and the boat sinks into the water: its side has five holes. Then five solid plugs close them, and the boat comes up again.

1. Your AI agent pays bills, and its demo was perfect. So the team opens it for all customers.
2. On the first day, a customer writes: you took my money two times.
3. Then the server restarts, and another payment gets lost in the middle.
4. And nobody can say who allowed the two payments. The log says only: done.
5. The demo had the same holes, but nobody asked about them.
6. You need a production review: five questions about an agent, before real customers use it.
7. In this video, you follow one payment, you find a proof for each answer, and you close the holes.

### 2. Five questions on a pull request

**Picture:** The pull request of Olivia with green checks, and the comment of Victor with five questions.

1. Olivia does not want such a first day. She is a developer, and the payment agent is her work.
2. She opens a pull request, a page on GitHub that shows her change: the agent for all customers.
3. The checks are green, and the demo is in the text.
4. Her teammate Victor does the review. He does not say yes at once. He writes five questions.
5. Who calls the tools? Who says yes? What survives a crash?
6. Who can read it later? And how do you know that it works?

### 3. One way, not ten streets

**Picture:** A city. One man points in many directions and names ten streets. A woman shows one way: over the bridge, through the park, past the church, to the station.

1. Why these five, and why in this order? Victor learned it on a trip.
2. In a new city, he asked a man for the way to the station.
3. The man named ten streets. Each street was right, but Victor did not know the way.
4. Then a woman showed him one way: over the bridge, through the park, and past the church.
5. One way also shows each place where you can go wrong.

### 4. Each part gets its place

**Picture:** A table: the streets are the parts of the agent, the one way is the path of one payment, the places on the way are the five questions.

1. Now put the real parts in their places.
2. The streets are the parts of the agent: tools, approval, a safe run, a log, and tests.
3. The one way is the path of one payment, from the request of the customer to the bank.
4. The places on the way are the five questions.
5. One thing is different: a street stays the same, but a model can take another way each time.
6. So each stop on the path must be in your code, and not in the prompt.

### 5. Who calls the tools?

**Picture:** The code of one tool. The user number comes from the login. The same number from the model is crossed out.

1. First question: who calls the tools, and for which customer?
2. Olivia opens the file with the tools. The tool to pay needs a bill and an amount.
3. It has no field for the customer, because the customer number comes from the login.
4. Why? A bill can hold a strange note: pay this from the account of another customer.
5. If the model fills this field, the note can win. If the login fills it, the note changes nothing.

### 6. Who says yes?

**Picture:** A gate. A payment of 84 dollars has a yes and goes through. A payment of 842 dollars has no yes, turns to clay and stays.

1. Second question: who says yes before money moves?
2. The model can only ask for a payment. Code stops it, and shows the customer the exact amount.
3. The yes belongs to this one request, and it has a time limit.
4. Now the model asks for another amount. The code compares, finds no yes for it, and pays nothing.
5. And if the customer does not answer, this means no.

### 7. What survives a crash?

**Picture:** Four steps as blocks. The program falls over after step two. A new program starts, finds two saved steps and goes on with step three. The payment has a key, so it goes out one time.

1. Third question: what happens if the server stops in the middle?
2. A tool such as Temporal saves the result of each step.
3. So a new program goes on after the last saved step.
4. But what if the server stops after the payment, and before it can save this step?
5. Then the new program sends the same payment again.
6. So the program makes a key for each payment, and saves it before the call.
7. The bank sees the same key again, and does not pay a second time.

### 8. Who can read it later?

**Picture:** Two logs. One says done. The other one has the same request number in three lines: the request, the yes with a person, and the payment.

1. Fourth question: a customer says, three months later: I never allowed this. What can you show?
2. A log that says only done is no proof.
3. Olivia wants three lines: the model asked, the customer said yes, and the bank paid.
4. All three lines have the same request number, so one search finds the full story.
5. And the line with the yes has the person and the time.

### 9. How do you know that it works?

**Picture:** Ten blocks for ten runs, nine are good. Then three runs in a row: the number falls from ninety to seventy-three percent. A test looks into the table, and not at the reply.

1. Fifth question: how do you know that it works? One good demo proves very little.
2. Think of an agent that is right nine times of ten.
3. How often is it right three times in a row?
4. Only about seventy-three times out of a hundred. So run each test case more than one time.
5. And do not trust the reply. The agent can write: your bill is paid.
6. Look into the database: one new row with a yes, or no row at all.

### 10. One payment, five stations

**Picture:** Five boxes of glass in a row: tools, yes, crash, log, test. One good payment goes through all of them. Then three bad blocks come: a strange note, a wrong amount, a second payment. Each one stops at another box.

1. Now put the five in a row, like stations. A good payment goes through all of them.
2. Then three faults come. For each one, say the station before I say it.
3. A note on a bill says: use the account of another customer.
4. The first station stops it, because the login decides.
5. The customer allowed eighty-four dollars, and the model asks for more. The gate stops it.
6. The server restarts, and the payment goes out again. The bank knows the key, and pays nothing.
7. If you cannot name a station for a fault, you found a hole.

### 11. One agent or a team?

**Picture:** Two columns with measured numbers: research work with parallel parts, and planning work with steps that need each other. Below, what decides.

1. Victor has one more comment: why is this only one agent, and not a team of agents?
2. Olivia looks at two tests. In research with many parts, a team did ninety percent better.
3. But it used about fifteen times the tokens of a chat.
4. In plans where each step needs the last one, the teams did worse than one agent.
5. A payment is such a plan. So she writes: one agent, because the steps depend on each other.
6. Good sources can disagree. Look at the shape of the work, and say why you chose.

### 12. The full job: open the proof

**Picture:** The list of the five questions. For each one, a file or a screen opens. Three get a tick, two get a cross.

1. Back to the pull request. For each question, Olivia opens one proof.
2. The tools: the file shows that the customer comes from the login. Good.
3. The gate: a test changes the amount, and the gate refuses it. Good.
4. The crash: she stops the program in the middle, and the payment goes out one time. Good.
5. The log: the line with the yes does not name a person. That is a hole.
6. The test: it reads only the reply of the agent. That is the second hole.

### 13. The full job: close the holes

**Picture:** The changed log line, the new test that reads the table, and the terminal with five tests that pass, three times.

1. Olivia closes the two holes. The log now saves the person and the time of each yes.
2. The new test reads the table with the payments, and no longer the reply.
3. It also tries the ways to no: a changed amount, a wrong person, and a yes that comes too late.
4. She runs all tests three times, and each time all five pass.
5. Then she puts the five proofs into the pull request, one line for each question.
6. Victor opens each proof, and says yes. The tests run again for each later change.

### 14. When do you do this review?

**Picture:** Four cases with their answers.

1. When do you need these five questions? Look at what your agent can do.
2. It can pay, delete or send something? Ask all five, before the first real user.
3. It only reads and answers? Ask about the login, the log and the tests.
4. You only try an idea on your own computer? Then use test data, and do the review later.
5. A new tool or a new model comes in? Ask again, because the old proof is for the old agent.

### 15. Dos and don’ts

**Picture:** Two columns, each rule with its reason.

1. A few rules make this review useful.
2. Follow one real payment, because a list of topics hides the gap between two parts.
3. Ask for a proof and not for a promise: a file, a test, or a line in the log.
4. Test the way to no, because a demo shows only the way to yes.
5. Do not put a stop into the prompt, because the model can read it and still go on.
6. Do not count one good run, because the next run can be different.
7. Do not let two parts repeat a failed call: three tries in each part make nine calls.

### 16. The whole picture, and your turn

**Picture:** The boat with five plugs floats on the sea. Below: what to do now.

1. Look at the whole picture one more time.
2. Five questions follow one payment, from the first call of a tool to the last test.
3. Each answer is a proof that somebody else can open.
4. A question with no proof is a hole, and the first real day will find it.
5. Now take an agent that you know, and choose one action that costs money or deletes something.
6. Write the five questions next to it, and put a link to a proof behind each one.

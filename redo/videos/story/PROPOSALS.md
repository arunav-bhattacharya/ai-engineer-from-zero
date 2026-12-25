# Story proposals for the lesson videos

110 lessons have no video. 24 get one, and 86 do not. Say yes or no to each number.

| Priority | Videos |
|---|---|
| A: hard idea | 7 |
| B: useful | 12 |
| C: can go | 5 |

## The people

Nine of the twelve people have four videos already. So five new people are necessary. Each person stays at four videos or fewer.

| Person | World | New videos |
|---|---|---|
| Helen | Her new flat (known) | 1 |
| Jack | His youth group (known) | 1 |
| Peter | His apple farm (known) | 2 |
| Daniel | New. A man who soon has his first child: his family, now and in the past | 4 |
| Olivia | New. She looks after the money of a choir, and she has a dog | 4 |
| Rosa | New. She knits at home and sells online | 4 |
| Victor | New. He travels for his work: phone orders, stations, dinners | 4 |
| Zoe | New. A student in a shared flat, who learns to drive | 4 |

## The whole map

**No video**

| Lesson | Why |
|---|---|
| Set up your Mac | Setup page. The reader does the steps. |
| The whole map, in one sitting | A map of ten ideas. The drawing shows it better, and most of the ideas have a video. |

## Quick tour

**No video**

| Lesson | Why |
|---|---|
| What an AI engineer does | Roles, job ads and lists of work. No mechanism to explain. |
| Calling a model from code | One call and four checks, best on the screen. The videos on the context window and on memory show the hard parts. |
| Prompts and context in one picture | The new video on "Anatomy of a good prompt" explains this idea too. |
| Open models and fine-tuning in one picture | The same idea as the video on why RAG. The memory of a model is in the video on quantization. |
| Production, plus section quiz | Short tour of five topics. Cost, tracing and prompt injection have a video, and guardrails get one. |

## How LLMs work

### 1. Picking a model

| | |
|---|---|
| Priority | C |
| Claim | Remove models that fail a hard limit, then test the rest on your own task. |
| Person | Daniel |
| Problem | Daniel wants a model that sorts his messages. The first one on a public list is wrong on his own messages. |
| Scene | Daniel buys a pram. The lift in his house is narrow, so he first removes each pram that is too wide. He reads the stars, but then he folds each pram and lifts it into his own car. He takes the cheapest one that passes. |
| Pairs | A hard limit, such as the data rules: **The width of the lift**<br>The public scores: **The stars in the online shop**<br>Your own test cases: **His own car and his own stairs**<br>The cheapest model that passes: **The cheapest pram that fits and folds** |
| Weak point | Daniel buys one pram and keeps it. A model can change each month, so you keep the test and run it again. |

**No video**

| Lesson | Why |
|---|---|
| One decoder block, with shapes | Shapes and matrices. The drawing with steps is the right form, and attention has a video. |
| Review | Review. |

## Calling models from code

### 2. Streaming

| | |
|---|---|
| Priority | B |
| Claim | A stream shows words early, but only the end mark proves a full answer. |
| Person | Daniel |
| Problem | Daniel looks at an empty screen for eight seconds. With a stream he reads at once, but one day the text stops in the middle. |
| Scene | Daniel is in the supermarket, and his wife reads the shopping list to him on the phone. He takes each thing when he hears it. Then the line drops. She did not say "that is all", so he knows that he has half a list. |
| Pairs | The model that writes: **His wife, who reads the list**<br>A token: **One thing on the list**<br>The time to the first token: **The wait for the first thing**<br>A call with no stream: **One voice message with the full list**<br>The end event: **The words "that is all"** |
| Weak point | On the phone she continues at the place where the line dropped. A new model call usually starts again from the first word. |
| Also for | Serving behind an API (FastAPI, Quarkus) |

### 3. Errors, retries, rate limits

| | |
|---|---|
| Priority | A |
| Claim | Repeat only an error that can pass, and give the same number each time. |
| Person | Victor |
| Problem | The bill app of Victor gets no reply from the payment service. If it sends the payment again, he can pay two times. |
| Scene | Victor orders a pizza by phone. A busy line means: call again later. A wrong number stays wrong. One evening the line drops after his order. He calls again and says: I ordered a minute ago, my name is Victor. The shop looks at its list and does not make a second pizza. |
| Pairs | A rate limit or a busy server: **The busy line**<br>A bad request: **The wrong number**<br>A timeout after the work started: **The line that drops after the order**<br>The idempotency key: **His name and address, the same in both calls**<br>Retries in two layers: **Victor and his friend both call again, and two pizzas come** |
| Weak point | A person in the shop can guess that two orders are one. A server does this only if the app sends the same key. |
| Also for | Add tools |

**No video**

| Lesson | Why |
|---|---|
| Setup and first API call | One web request and one helper file. Code on the screen explains it. |
| Messages, roles, system prompt | The model forgets, and the app sends all again: the video on memory shows this. |
| Build: CLI chat app | Build lesson. It joins parts that are known already. |

## Prompts and context

### 4. Anatomy of a good prompt

| | |
|---|---|
| Priority | A |
| Claim | Each gap in a prompt becomes a guess, so write task, rules and reasons. |
| Person | Helen |
| Problem | Helen asks a chat app to write to her energy company. The letter has the wrong tone and the wrong length, because she did not say what she wants. |
| Scene | Helen goes on holiday, and a neighbour has the key. Her note says: please water the plants. The neighbour waters each plant each day, and the cactus dies. The next note says which plants, how much, how often and why. |
| Pairs | The model: **The neighbour, who is able but does not know the flat**<br>The prompt: **The note on the table**<br>A gap in the prompt: **The cactus, which the note does not name**<br>A rule with its reason: **Water kills the cactus, so give it none**<br>The output format: **Put the letters into the basket** |
| Weak point | A neighbour can phone Helen and ask. A model usually guesses and goes on. |
| Also for | Prompts and context in one picture |

### 5. Few-shot examples

| | |
|---|---|
| Priority | B |
| Claim | A solved example shows the form, but the model copies its accidents too. |
| Person | Jack |
| Problem | Jack wants one short label for each message of the parents. The model writes long sentences, also after he adds more rules. |
| Scene | The youth group of Jack packs food boxes for families in need. Nobody reads the sheet with ten rules, so he puts one finished box on the table. Now all boxes look right. But his sample has a toy in it, so homes with no child get a toy too. He adds a second, different sample. |
| Pairs | The model: **A helper at the table**<br>The rules in the prompt: **The sheet with ten rules**<br>A solved example: **The finished box**<br>A set of examples with only one kind: **All samples have a toy**<br>The small test: **Jack opens ten boxes and compares them with the list** |
| Weak point | The helpers remember the box the next day. The model needs the examples in each call. |

**No video**

| Lesson | Why |
|---|---|
| Prompt templates and versions | Prompts as files with versions. A developer knows this from code. |
| Cutting hallucination | The new video on "Citations and grounding" explains this idea too. |
| Build: ticket classifier | Build lesson. It joins parts that are known already. |

## RAG basics

**No video**

| Lesson | Why |
|---|---|
| Embedding models | Names, prefixes and prices. The video on embeddings shows why two models do not mix. |
| Similarity search | A sort by angle. The drawing shows the angle better than a story. |
| Build: first RAG bot, part 1 | Build lesson. It joins parts that are known already. |
| Build: first RAG bot, part 2 | Build lesson. It joins parts that are known already. |
| Shrinking vectors | The two halves have a video: fewer bits for each number, and a second careful look. |

## Better RAG

### 6. Citations and grounding

| | |
|---|---|
| Priority | A |
| Claim | Each claim points to a source, and code checks that the source is there. |
| Person | Olivia |
| Problem | Olivia asks a help bot about a refund. The answer sounds right, but the page that it names does not exist. |
| Scene | Olivia looks after the money of a choir. After a concert trip, each singer gives her a list of costs. Each line has the number of a receipt. She looks for each number in the envelope. A line with no receipt gets no money, and "I lost the receipt" is a fair answer. |
| Pairs | The model: **The singer who writes the list**<br>One claim: **One line of the list**<br>A piece of a help page with its id: **A receipt with its number**<br>The check in code: **Olivia, who looks for the number**<br>The permitted "I do not know": **The line: I lost the receipt** |
| Weak point | Olivia also reads the amount. A check of the id proves only that the source exists. A lunch receipt does not prove a hotel bill, and the video says so. |
| Also for | Cutting hallucination<br>Add RAG<br>Research with an evidence ledger |

### 7. RAG beyond text: tables, SQL and images

| | |
|---|---|
| Priority | B |
| Claim | A total needs a query on all rows, and code limits that query. |
| Person | Daniel |
| Problem | Daniel asks a chat app how much he paid for water this year. The app found four bills, so it adds only four. |
| Scene | Daniel wants to know how many houses stood in the street of his grandfather. A few old letters do not tell him that. In the city archive he looks in the catalogue and writes a request slip. The archivist checks the slip and brings copies, and in the reading room he can only read. |
| Pairs | The model that writes a query: **Daniel, who writes the slip**<br>The schema: **The catalogue of the archive**<br>The check of the query in code: **The archivist, who reads the slip first**<br>Read-only access: **Copies on the table, never the originals**<br>An error that goes back: **The slip that comes back: no such number** |
| Weak point | A slip with a wrong but valid number brings the wrong box, and nobody warns him. The same is true for a query. The database adds the numbers, and in the archive Daniel counts. |

**No video**

| Lesson | Why |
|---|---|
| Build: improve your bot | Build lesson. It joins parts that are known already. |
| Frameworks: LangChain and LlamaIndex | A comparison of code and defaults. No single mechanism. |
| Review | Review. |

## Evals

### 8. Error analysis

| | |
|---|---|
| Priority | A |
| Claim | Read the bad answers one by one, group them, count them, then repair. |
| Person | Rosa |
| Problem | Rosa has a help bot for her shop. Some answers are wrong, and she wants to buy a larger model before she reads one of them. |
| Scene | Rosa knits hats at home and sells them online. Thirty parcels came back this month. She opens each one, writes one note and makes piles: too small, wrong colour, too late. The largest pile says "too small", so she repairs the size table and not the wool. |
| Pairs | A record of one bad answer: **A parcel that came back**<br>The first note: **The note that she writes for each parcel**<br>The failure types: **The piles on the table**<br>The count: **The number of parcels in each pile**<br>A rare but dangerous failure: **One loose button on a baby hat, which gets a check at once** |
| Weak point | A buyer often writes the reason on a slip. A bad answer has no slip, so a person must find the first fault. |
| Also for | Fix what evals found |

### 9. Building a test set

| | |
|---|---|
| Priority | A |
| Claim | The cases that you practise on cannot prove that you are ready. |
| Person | Zoe |
| Problem | Zoe changes the prompt of her study bot until twenty test questions pass. With new questions from her friends, it fails again. |
| Scene | Zoe learns for the theory test of her driving licence. At home she practises with questions and answers until she knows them by heart. Then she takes practice tests that show only a score. The real test has questions that she never saw, and that one counts. |
| Pairs | The cases for repairs: **The exercise questions with answers**<br>The cases for a choice between versions: **The practice tests with a score**<br>The holdout set: **The real test**<br>A test case that leaked into practice: **A real question that a friend told her**<br>A case from a real failure: **The question that she got wrong last time** |
| Weak point | Zoe can take the real test again with new questions. A holdout that you open many times becomes a practice set. |
| Also for | Prompt experiments with a sealed test<br>Dataset engineering for fine-tuning |

**No video**

| Lesson | Why |
|---|---|
| Why gut feel fails | The video on evals has the same claim: one good answer can be luck. |
| Code checks | Small rules in code. The table of checks explains them. |
| Build: eval suite for your bot | Build lesson. It joins parts that are known already. |

## Tools and agents

### 10. Writing good tools

| | |
|---|---|
| Priority | A |
| Claim | A good tool does one full task, and its errors say what to do next. |
| Person | Victor |
| Problem | The assistant of Victor has the right tools, but it calls the wrong one and then stops at "error 400". |
| Scene | Victor travels for his work and stands at a ticket machine in a strange city. The old machine asks for a zone and a tariff code, and then it shows "error 12". The new one has a button "To the airport". When his card fails, it says: this card does not work here, use coins. |
| Pairs | The model: **Victor, who sees this machine for the first time**<br>The tool: **The ticket machine**<br>The description of the tool: **The text on the button**<br>A tool for one task: **The button "To the airport"**<br>An error with a next step: **The line: use coins** |
| Weak point | Victor can ask the person behind him. The model has only the text of the tool, and it often guesses. |
| Also for | Tools from an OpenAPI file |

### 11. Forget for real

| | |
|---|---|
| Priority | B |
| Claim | One fact has many copies, so a real delete must find each of them. |
| Person | Zoe |
| Problem | Zoe tells her chat assistant to forget her old address. A week later it uses the address again, because a summary still has it. |
| Scene | A flatmate of Zoe moves out, but her parcels still come. Her name is on the bell, on the letter box and on the cleaning plan. They remove the name in each place and write a new cleaning plan. They also tell the landlord, because his old list can bring the name back. |
| Pairs | The fact: **The name of the flatmate**<br>The saved copies: **The bell and the letter box**<br>A summary made from the facts: **The cleaning plan, made from the list of names**<br>The new summary from clean facts: **The new plan**<br>The mark that stops a return: **The note for the landlord: she moved out** |
| Weak point | In the flat, each copy shows the same name. A model can write the fact in other words, so a search for the name can miss it. |
| Also for | Guards and audit rules |

**No video**

| Lesson | Why |
|---|---|
| Agent patterns | Five shapes next to each other. That is a drawing. Three videos show the shapes in use. |
| Build: 3-tool agent | Build lesson. Tool calls and approval have a video, and the repeat of a payment gets one. |
| Agentic RAG: your RAG bot becomes an agent | A fixed path against a loop: the video on workflow or agent shows this. |
| LangGraph hands-on: state, streaming, approvals | The new video on "Durable agents with Temporal" explains this idea too. |

## Advanced agents

### 12. Durable agents with Temporal

| | |
|---|---|
| Priority | A |
| Claim | Save the result of each step, and a crash repeats only the open step. |
| Person | Rosa |
| Problem | The assistant of Rosa stops in the middle of a payment. After a restart it does not know if the money went out. |
| Scene | Rosa knits a large blanket for a customer, and she ticks each row on the pattern. She hurts her hand, so her sister continues. The sister does not start again. She reads the ticks, opens the half row, and knits that row again. |
| Pairs | The program that runs the steps: **The person with the needles**<br>The saved history: **The ticks on the pattern**<br>A model call or a payment: **One row**<br>A call that the crash stopped: **The half row**<br>The wait for a yes: **The blanket in the bag until the customer picks the last colour** |
| Weak point | A half row leaves nothing outside the room. A payment that a crash stopped can be out already, so it needs a key against a repeat. |
| Also for | LangGraph hands-on: state, streaming, approvals |

### 13. Check a plan before it runs

| | |
|---|---|
| Priority | B |
| Claim | Check the full plan before the first step, because some steps have no way back. |
| Person | Victor |
| Problem | The assistant of Victor makes a plan with six steps. At step six a value is absent, but step two already cancelled his old payment. |
| Scene | Victor cooks for six guests. He reads the recipe to the end before he cuts the expensive fish. It says: add the sauce from page nine, and page nine is not there. It also says: leave it in the fridge for one night. So he picks another recipe while the fish is still whole. |
| Pairs | The plan of the model: **The recipe**<br>A step with an effect: **The cut in the fish**<br>An input that no step makes: **The sauce from page nine**<br>The cost limit: **The three hours until the guests come**<br>A handover with no reply: **The friend who brings the dessert and does not answer by six** |
| Weak point | A printed recipe almost never goes in a circle, and a plan from a model can. The circle stays a flat drawing. |

### 14. A2A: agents talking to agents (with Google ADK)

| | |
|---|---|
| Priority | C |
| Claim | Give another agent a job with a ticket, and follow its state until it delivers. |
| Person | Rosa |
| Problem | The shop assistant of Rosa needs an answer from the agent of a parcel company. That agent belongs to another team and needs an hour. |
| Scene | Rosa wants her logo on fifty hats, and she has no machine for it. She reads the page of a small workshop and sends an order. They accept it, ask for the colour of the thread, and send the hats a week later. She never sees their machines. |
| Pairs | The Agent Card: **The page of the workshop**<br>The task: **The order with its number**<br>The states of the task: **Accepted, one question, in work, done**<br>The artifact: **The box with the hats**<br>A tool through MCP: **Her own sewing machine, which does one thing at once** |
| Weak point | Rosa picks a workshop that a friend knows. A card from an agent proves nothing by itself, so the app must also check who answers. |

**No video**

| Lesson | Why |
|---|---|
| Build an MCP server | Build lesson for the idea of the MCP video. |
| Frameworks tour (LangGraph, LangChain4j, agent SDKs) | A comparison of code and defaults. No single mechanism. |
| Multi-agent frameworks: CrewAI and AutoGen | A comparison of code and defaults. No single mechanism. |
| Build a multi-agent system | Build lesson for the idea of the multi-agent video. |
| Evaluating and debugging multi-agent systems | Two known ideas together: the trace, and separate scores for each part. |
| Review | Review. |

## Production

### 15. Guardrails

| | |
|---|---|
| Priority | B |
| Claim | Put cheap checks first, slow checks later, and count the good requests that you stop. |
| Person | Victor |
| Problem | The support chat of a bank refuses a fair question of Victor, because it has the word "attack" in it. A real attack goes through. |
| Scene | Victor flies to a customer. A machine reads his boarding pass, and a scanner looks at his bag. Only a few bags go to a person who opens them. His bag is one of them, because of a metal pen case. At the gate a clerk looks at his pass one more time. |
| Pairs | A fast check in code: **The machine that reads the pass**<br>A small guard model: **The person who looks at the scanner picture**<br>The slow check for a few: **The person who opens the bag**<br>A false positive: **The pen case**<br>The check before a tool call: **The clerk at the gate** |
| Weak point | Airport staff knows that somebody tries to fool them. A guard model reads the same text as the attacker writes, and clever words can fool it. |
| Also for | Guardrails |

### 16. PII and privacy

| | |
|---|---|
| Priority | B |
| Claim | Hide the number before the first copy, because each later copy keeps it. |
| Person | Zoe |
| Problem | Zoe types her card number into a support chat. The team hides it on the screen, but the log and the trace have the full number. |
| Scene | Zoe looks for a flat, and each landlord wants a copy of her bank statement. She covers the account number with a black pen first, and then she makes five copies. A friend made the copies first, and now five strangers have the number. |
| Pairs | The card number: **The account number on the statement**<br>The mask at the entry of the app: **The black pen before the copy machine**<br>The prompt, the log and the trace: **The five copies**<br>The last four digits: **The end of the number that stays visible**<br>A mask that comes too late: **The friend with the black pen after the copies** |
| Weak point | Zoe sees each copy that she makes. An app makes copies that nobody sees, such as a log line. |

### 17. Cost control and model routing

| | |
|---|---|
| Priority | B |
| Claim | Send easy questions to a cheap model, hard ones up, and check both. |
| Person | Olivia |
| Problem | Each question in the app of Olivia goes to the most expensive model, also "what time do you open?". |
| Scene | Olivia calls the animal doctor for her dog. The person on the phone asks two questions and decides. The assistant cuts the claws, and the doctor looks at the bad leg. When the assistant sees a red paw, she calls the doctor. An hour of the doctor costs much more. |
| Pairs | The router: **The person on the phone**<br>The cheap model: **The assistant**<br>The strong model: **The animal doctor**<br>The way up for a hard case: **The assistant calls the doctor**<br>The check of the quality: **The doctor looks at some of the easy cases too** |
| Weak point | The assistant knows when a case is too hard. A cheap model is often wrong and sounds sure, so code and tests must decide when to go up. |

### 18. User feedback: signals, design and traps

| | |
|---|---|
| Priority | C |
| Claim | Few people give a rating, so watch what they do and read that answer. |
| Person | Rosa |
| Problem | The bot of Rosa has nine thumbs up and one thumb down. But the same people write their question again and again. |
| Scene | Two hundred people bought a hat from Rosa, and seven gave stars, very good or very bad. The others say nothing. But she sees who buys a second hat, and who sends one back. For each hat that comes back she looks up the order. |
| Pairs | A thumb up or down: **The stars**<br>A signal from behaviour: **A second order, or a parcel that comes back**<br>People who never rate: **The buyers who say nothing**<br>The trace of the answer: **The order with its number**<br>A new test case: **A new line on her list before she packs** |
| Weak point | A hat can come back because it was a second gift. One signal is not proof, in the shop and in the app. |

**No video**

| Lesson | Why |
|---|---|
| Serving behind an API (FastAPI, Quarkus) | The new video on "Streaming" explains this idea too. |
| A chat UI with sources and streaming | A page and its events. The reader must see the screen. |
| CI/CD: eval gates and deploy | The new video on "Roll back a bad release" explains this idea too. |
| Review | Review. |

## Open models and fine-tuning

### 19. Open vs closed models

| | |
|---|---|
| Priority | C |
| Claim | You pay a closed model for each use. An open model is yours to run. |
| Person | Peter |
| Problem | The app of Peter uses a closed model, and the company stops that model next month. |
| Scene | After the harvest, Peter can bring his apples to a large press house and pay for each litre. He can also use the old press of his grandfather, which now works again. It costs him time and repairs, but it runs when he wants, and nobody can close it. |
| Pairs | A closed model behind an API: **The press house**<br>The price for each token: **The price for each litre**<br>Open weights on your own computer: **His own press**<br>Your data stays with you: **The apples never leave the farm**<br>A model that the company stops: **The press house that closes** |
| Weak point | Both presses make good juice, but an open model can be weaker on your task. The rules of a licence have no partner on the farm. |

**No video**

| Lesson | Why |
|---|---|
| When fine-tuning is worth it | The video on why RAG has this claim: train for style, not for facts. |
| Dataset engineering for fine-tuning | The new video on "Building a test set" explains this idea too. |
| Build: small fine-tune | Build lesson. It joins parts that are known already. |
| Images and audio as input | Squares of an image and a transcript. The drawing shows both. |
| Review | Review. |

## Capstone, part 1

**No video**

| Lesson | Why |
|---|---|
| Pick and scope the project | Capstone: a plan for your own project. |
| Design | Capstone: a plan for your own project. |
| Build the core | Capstone: build lesson with known parts. |
| Add RAG | The new video on "Citations and grounding" explains this idea too. |
| Add tools | The new video on "Errors, retries, rate limits" explains this idea too. |
| Add evals | Capstone: many trials for each task, as in the video on evals. |
| Checkpoint | Checkpoint. |

## Capstone, part 2

### 20. Threat model

| | |
|---|---|
| Priority | B |
| Claim | List each danger with its control, then test the control with a fooled model. |
| Person | Olivia |
| Problem | The assistant can pay bills for the choir of Olivia. The team says that it is safe, but nobody tried to fool it. |
| Scene | Before a concert, Olivia walks through the hall with the caretaker and the fire plan. The plan has a line for each danger and the door or the alarm that stops it. In the drill, one fire door does not open, because chairs stand behind it. The plan was right, and the hall was not. |
| Pairs | The threat model: **The fire plan**<br>A control in code: **The fire door**<br>An attack test with a fooled model: **The drill**<br>A control that does not work: **The door with chairs behind it**<br>The check of the data after the test: **The caretaker, who looks at each door and not at the paper** |
| Weak point | A fire does not look for the weak door. An attacker does, so the tests must also try strange ways in. |
| Also for | Research when pages lie |

### 21. Roll back a bad release

| | |
|---|---|
| Priority | B |
| Claim | Stop the harm first, then go back to the last good version, then repair. |
| Person | Peter |
| Problem | A new version of a bill app answers with the wrong due date, and each limit says OK. Peter pays too late. |
| Scene | Peter puts new caps on his apple juice, and some bottles go bad. He first stops the sale, before he looks for the reason. Then he goes back to the old caps, and calls the shops with the number of the batch. He tests new bottles, and then he sells again. |
| Pairs | The new release: **The new caps**<br>The kill switch: **The stop of the sale**<br>The last good version: **The old caps**<br>The repair of the data: **The bottles that come back, by batch number**<br>A test with a few users first: **The first crate, only at the market** |
| Weak point | Peter cannot get back a bottle that somebody already drank. A payment that went out also needs its own repair. |
| Also for | CI/CD: eval gates and deploy |

**No video**

| Lesson | Why |
|---|---|
| Tracing | The same idea as the video on tracing, now in the capstone. |
| Guardrails | The new video on "Guardrails" explains this idea too. |
| Deploy | Capstone: steps to deploy. A list is enough. |
| Write the README | A text to write or a recording to make. No mechanism. |
| Demo notes | A text to write or a recording to make. No mechanism. |
| Fix what evals found | The new video on "Error analysis" explains this idea too. |
| Ship it | Checklist for the release. |

## Coding agents

### 22. Put a coding agent in a cage

| | |
|---|---|
| Priority | B |
| Claim | A separate folder is not a cage. Set limits outside, and check the files. |
| Person | Zoe |
| Problem | Zoe lets a coding agent repair her small web page in a copy of the folder. The agent also reads a file with her passwords, which is not in the copy. |
| Scene | Zoe takes her theory test in a test centre. She has her own desk, but that alone does not stop her phone. So the phone goes into a locker, her bag stays outside, and a clock ends the test. The result comes from the answers that she marked, not from what she says. |
| Pairs | The coding agent: **Zoe at the desk**<br>The separate copy of the code: **Her own desk**<br>The network limit: **The phone in the locker**<br>The file limit: **The bag outside the room**<br>The check of the files: **The result from the marked answers** |
| Weak point | The clock is the time limit. The limits for output and steps have no partner in the room, so they stay flat. The staff looks at the room, but code must check each call. |

**No video**

| Lesson | Why |
|---|---|
| Do instructions and skills help a coding agent? | An experiment with four cases. A table with two rows and two columns shows it, and luck has a video. |
| A code-review agent that starts from a webhook | The new video on "Ingest documents with a queue" explains this idea too. |

## Interview prep

**No video**

| Lesson | Why |
|---|---|
| How AI interviews run | Interview practice: questions, plans and drills. |
| System design: RAG chatbot at scale | Interview practice: questions, plans and drills. |
| System design: agent platform | Interview practice: questions, plans and drills. |
| Concept drill | Interview practice: questions, plans and drills. |
| Coding drill | Interview practice: questions, plans and drills. |
| Talking about your project | Interview practice: questions, plans and drills. |
| Final mock | Interview practice: questions, plans and drills. |

## Python for Kotlin developers

**No video**

| Lesson | Why |
|---|---|
| Reading Python as a Kotlin developer | Python syntax or tools for a developer. Code next to Kotlin explains it. |
| Data every day | Python syntax or tools for a developer. Code next to Kotlin explains it. |
| Types and validation | Python syntax or tools for a developer. Code next to Kotlin explains it. |
| Projects and tooling | Python syntax or tools for a developer. Code next to Kotlin explains it. |
| Errors, HTTP and async | Errors and async. The reader knows both from Kotlin, and a time line shows the wait. |
| Drills day | Drills. |
| Build: a bill-summary CLI | Build lesson. |

## Optional extras

### 23. Ingest documents with a queue

| | |
|---|---|
| Priority | C |
| Claim | Take the file at once, and let a worker do the slow part later. |
| Person | Olivia |
| Problem | Olivia sends the song texts of her choir to a help bot. The page waits two minutes and then stops with an error. |
| Scene | Olivia brings forty choir robes to the cleaner. The front desk gives her a ticket, and she goes home. In the back, each worker takes the next ticket. A robe with a stain that stays after three tries goes on a separate shelf with a note. |
| Pairs | The upload: **The front desk**<br>The job: **The ticket**<br>The queue and the worker: **The row of tickets, and the person who takes the next one**<br>A job that runs two times with no harm: **A robe that is washed two times**<br>The dead letter queue: **The shelf for the difficult robes** |
| Weak point | The ticket of a worker who goes home sick comes back only if a person sees it. A queue does this with a time limit. |
| Also for | A code-review agent that starts from a webhook |

### 24. Graph search and graph memory in Postgres

| | |
|---|---|
| Priority | B |
| Claim | When no single text has the answer, follow the links from fact to fact. |
| Person | Daniel |
| Problem | Daniel asks which bank gets the money for his water bill. One text names the water company, another one names its bank, and the search finds only the first. |
| Scene | Daniel makes a family tree before his first child is born. He wants to know where the mother of his grandfather lived. No card says it. The card of the grandfather names his mother, and her card names the village. |
| Pairs | An entity: **The card of one person**<br>A link: **The line from a child to the mother**<br>The vector search that finds the start: **Daniel, who finds the first card in the box**<br>One hop: **The step to the next card**<br>A hub with too many links: **A village with hundreds of names** |
| Weak point | Daniel knows which line to follow next. A query follows all lines, so it needs a limit for the hops. |

**No video**

| Lesson | Why |
|---|---|
| Protect the hosted helper | Login with tokens. A backend developer knows it, and it is not about AI. |
| Research with an evidence ledger | The new video on "Citations and grounding" explains this idea too. |
| Research when pages lie | The new video on "Threat model" explains this idea too. |
| Prompt experiments with a sealed test | The new video on "Building a test set" explains this idea too. |
| Portfolio workshop: check each project in a clean folder | Workshop with checklists for your portfolio or career. |
| Career workshop: link every résumé line to a run | Workshop with checklists for your portfolio or career. |
| Design case practice: five designs and one talk | Interview practice: questions, plans and drills. |
| The Kotlin path: the same helper on the JVM | A port to another language and a comparison. No new idea. |
| Tools from an OpenAPI file | The new video on "Writing good tools" explains this idea too. |
| Guards and audit rules | The new video on "Forget for real" explains this idea too. |
| A voice agent loop | The read-back of an amount explains itself in one sentence, and approval has a video. |

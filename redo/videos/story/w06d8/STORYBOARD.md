# Frameworks: LangChain and LlamaIndex: storyboard

**Claim:** A framework saves code, but it does not make better answers. It fills each choice that you leave open, so print its prompt and set the values yourself.

**The idea:** After a move to a framework, the answers of the help bot have no source. Grace builds the same bot in two frameworks, prints the prompt and finds a rule that she did not write. The meal kit with salt in the sauce comes one time, in steps 3 and 4: a default is a choice that somebody made for you. After that, the story is only her work: an issue, two libraries, four choices, one printed prompt, eighteen questions and a version conflict.

| Real thing | In the story |
|---|---|
| The box with the dinner | The framework |
| The cut vegetables | The ready parts |
| The salt in the sauce | A default |
| The small text on the bag | The printed prompt |

## Where the comparison stops

1. A bag tells you about its salt. A framework tells you only when you print the prompt. Step 4 says it.
2. The numbers (18 questions, lines, 9 and 34 pieces, two minutes and 1.3 seconds) are from the runs of the labs with qwen3.5:4b on the test Mac.
3. The bill app, its fee and the issue are examples. Ten lines are the bot with only defaults.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The source is gone |  | 33 s |
| 2 | A teammate wants a framework |  | 21 s |
| 3 | A box with a dinner |  | 22 s |
| 4 | The box is the framework |  | 19 s |
| 5 | The same five stages |  | 31 s |
| 6 | Four choices decide the quality |  | 24 s |
| 7 | LangChain: take only four parts |  | 31 s |
| 8 | LlamaIndex, with nothing set |  | 27 s |
| 9 | Now set your own values |  | 23 s |
| 10 | Print the prompt |  | 31 s |
| 11 | Eighteen questions for four bots |  | 33 s |
| 12 | An update breaks the install |  | 32 s |
| 13 | When is a framework worth it? |  | 27 s |
| 14 | Dos and don’ts |  | 44 s |
| 15 | The whole picture, and your turn |  | 31 s |

Total: about 7:07.

### 1. The source is gone

**Picture:** A tall machine with 129 lines of code turns into a small closed box, the framework. A customer asks, the right answer comes, but the card with the source falls on the way and turns to clay. Then the name of the topic.

1. Your help bot has one hundred and twenty-nine lines of code. Each answer names its source.
2. You move it to a framework, a set of ready parts. Now ten lines are enough.
3. A customer asks: how much is the late fee? The answer is right: thirty dollars.
4. But the source is gone. You did not remove it, and no error comes.
5. A framework gives you ready code. It also makes choices, and you do not see them.
6. In this video, you find the hidden choices, change them, and decide when a framework helps.

### 2. A teammate wants a framework

**Picture:** Grace with her bot, an issue of a teammate on GitHub with two promises, and her plan: the same bot three times.

1. Grace built the help bot of a bill app by hand.
2. A teammate opens an issue: move the bot to a framework, for less code and better answers.
3. He names two of them: LangChain and LlamaIndex. Both are free Python libraries.
4. Grace does not say yes or no. She builds the same bot in both, and then she measures.

### 3. A box with a dinner

**Picture:** The kitchen of Grace. A meal kit on the counter, dinner is ready sooner, then the sauce is too salty and the small text on the bag.

1. At home, Grace cooks a curry. She cuts each vegetable herself.
2. One evening, she buys a meal kit: a box with everything cut and measured.
3. Dinner is ready sooner, with much less work.
4. But it is too salty, and she added no salt.
5. The salt was in the bag of sauce. She reads it on the back, in small letters.

### 4. The box is the framework

**Picture:** Three rows: the box, the cut vegetables, the salt in the sauce. Under it, what is different.

1. The box is the framework, and the cut vegetables are its ready parts.
2. The salt is a default: a choice that somebody made for you.
3. One thing is different. The bag tells you about the salt.
4. A framework tells you only when you ask for it. So Grace will ask.

### 5. The same five stages

**Picture:** A table with five rows. In the middle what the bot does, at the sides the name in each framework.

1. First, look at what stays the same. The bot has five stages.
2. It loads the pages, cuts them into pieces, and turns each piece into numbers.
3. For a question, it searches the best pieces, and a model writes the answer from them.
4. Each framework has a ready part for each stage. Only the names are new.
5. What LangChain calls a text splitter is a node parser in LlamaIndex.
6. So the way to an answer is the same. The framework saves you the code between the parts.

### 6. Four choices decide the quality

**Picture:** A glass tray with four empty places: size, number, prompt, limit. Blocks in slate fall in from the framework, then Grace puts in her own.

1. So what decides if an answer is good? Four choices.
2. How large is a piece? How many pieces does the model read?
3. What does the prompt say? And when does the bot say that it does not know?
4. If you leave a place empty, the framework fills it for you.
5. This is not bad. But the values must fit your pages, and the framework never saw them.

### 7. LangChain: take only four parts

**Picture:** A terminal and an editor with four imports, and the class that adds the prefix.

1. Grace starts with LangChain. It is a family of packages, and she needs only four.
2. Many examples start with an agent: a model that chooses its next step itself.
3. Her bot always searches, and then it answers. So she needs no agent.
4. One part has a gap. Her embedding model turns text into numbers, and it wants a short prefix.
5. With the prefix, it knows if a text is a question or a page.
6. The part does not add it, and no error comes. So she adds it herself.

### 8. LlamaIndex, with nothing set

**Picture:** Nine whole files as large blocks in a glass tray. Two of them go into the prompt of the model.

1. Then she tries LlamaIndex. She sets nothing, and it works at once.
2. It cuts a page only after about a thousand tokens. A token is a piece of a word.
3. Her nine files are shorter, so each file stays in one piece.
4. For each question, the model reads two pieces. Nobody chose this number for her pages.
5. It works, because each answer stands on one page. For an answer from three pages, two are too few.

### 9. Now set your own values

**Picture:** The nine blocks fall into 34 small ones. Four of them go into the prompt, and the text is half as long.

1. Grace changes two values. The first one: cut at each heading, so a piece has one topic.
2. The same nine files now give thirty-four small pieces.
3. The second value: the model reads four pieces, and not two.
4. Four small pieces are only half as much text as two whole files.
5. So the model reads less, and it can still use four different places.

### 10. Print the prompt

**Picture:** A terminal with the real prompt of the framework. The rule is in clay, the path of the file is in the prompt too.

1. But why did the answer have no source? Grace prints the prompt that goes to the model.
2. She wrote only the question. The framework wrote the rest.
3. One rule says: never directly reference the given context in your answer.
4. The context is the text of her pages. So the model must not name them.
5. The prompt also has the full path of each file, with her user name in it.
6. She gives the framework her own prompt. In her test, each answer then has its source.

### 11. Eighteen questions for four bots

**Picture:** A table with four bots: right answers, lines of code, answers with a source.

1. Now she measures. Each bot gets eighteen questions, and she knows the right answers.
2. Her own bot has sixteen right answers. LangChain and LlamaIndex with her values have fifteen.
3. LlamaIndex with nothing set has seventeen. One or two answers more prove nothing.
4. But this bot named a source in none of its answers. For a payment app, that is a fault.
5. The code is shorter: about seventy lines with her own values, and ten with nothing set.
6. So one promise is true. Less code: yes. Better answers: her test does not show it.

### 12. An update breaks the install

**Picture:** A terminal with the conflict of uv, then two folders, each with its own versions.

1. A framework also brings its own libraries, and they can collide with yours.
2. One LangChain package needs the Claude library below version two.
3. The code of Grace needs a newer one. No version fits both, so the install stops.
4. She gives each framework a project of its own, with exact versions.
5. The model has defaults too. This one thinks before it answers.
6. For one question, it thought for two minutes, and the bot stopped.
7. She turns this step off, and the same model answers in 1.3 seconds.

### 13. When is a framework worth it?

**Picture:** Three questions, each with its answer, and what Grace decides.

1. When do you use a framework? Ask three questions.
2. Do you read many kinds of sources: PDF files, a wiki, tickets? Then use its loaders.
3. Do you need an agent that asks a person before it acts? Then take the ready one.
4. Is your flow small and fixed, first search, then answer? Then plain code is enough.
5. The bot of Grace is small and fixed. So she keeps her own code, and she can show why.

### 14. Dos and don’ts

**Picture:** Two columns: four rules to follow, four things to leave out, each with its reason.

1. Four things to do, and four things to leave out.
2. Do print one real prompt before you ship. You see each rule that you did not write.
3. Do set the size and the number of the pieces yourself. Your pages are not the example pages.
4. Do write down the exact versions. An update can change a default.
5. Do ask your test questions again after each update.
6. Do not choose by the number of lines. Short code can hide a missing source.
7. Do not start with an agent if your flow is fixed. It adds steps that can fail.
8. Do not put two frameworks into one project. Their libraries can collide.
9. Do not trust one more right answer. Eighteen questions are too few for that.

### 15. The whole picture, and your turn

**Picture:** The box of the framework with four places in glass, the prompt that comes out, and two things to do.

1. Now the whole picture. A framework connects the parts and saves code.
2. It also decides on the size, the number, the prompt and the limit, if you do not.
3. You print the prompt, and you see what it chose. Then you set your own values.
4. Your test questions tell you if the bot is better.
5. Now it is your turn. Take one framework in your code, and print a prompt that it sends.
6. Find one line that you did not write. Do you want to keep it?

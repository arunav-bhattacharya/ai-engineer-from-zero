# Frameworks: LangChain and LlamaIndex: storyboard

**Claim:** A framework saves code, but it does not give better answers: read its defaults and set them yourself.

**The idea:** Grace builds her help bot again in two frameworks and measures. The code gets shorter, and the answers stay the same. It is like a meal kit: less work in the kitchen, but the box is for two persons, and the salt is already in the sauce. A framework also makes choices that nobody asked about, so she reads the defaults and one real prompt.

| Real thing | In the story |
|---|---|
| The framework | The meal kit |
| A ready part | A bag in the box |
| The default of two pieces | The box is for two persons |
| The prompt of the framework | The bag of sauce with its salt |
| Her own bot | The curry that she cuts herself |

## Where the comparison stops

1. A meal kit shows its number and its text on the box. A framework shows its defaults only when you look for them.
2. The versions of a library have no partner in the kitchen. Steps 14 and 15 show them flat.
3. All numbers and outputs come from the runs of the lesson.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Move the bot to a framework? | Flat | 32 s |
| 2 | The bot that Grace built | Flat | 19 s |
| 3 | Ready parts and four choices | Flat | 23 s |
| 4 | Who makes the choices? | Flat | 10 s |
| 5 | A meal kit in the kitchen | 3D | 26 s |
| 6 | LangChain: four packages | Flat | 19 s |
| 7 | The part that needs help | Flat | 20 s |
| 8 | LlamaIndex with no settings | Flat | 23 s |
| 9 | A box for two persons | 3D | 22 s |
| 10 | Defaults against her settings | Flat | 27 s |
| 11 | Four bots, eighteen questions | Flat | 20 s |
| 12 | Almost the same score | Flat | 21 s |
| 13 | The answer without a source | Flat | 16 s |
| 14 | Two needs, no version | Flat | 22 s |
| 15 | A project for each framework | Flat | 27 s |
| 16 | The rule that Grace did not write | Flat | 17 s |
| 17 | Salt in the bag of sauce | 3D | 20 s |
| 18 | When is a framework worth it? | Flat | 23 s |
| 19 | Less code, not better answers | Flat | 22 s |
| 20 | The question outside the docs | Flat | 13 s |

Total: about 7:02.

### 1. Move the bot to a framework?

**Picture:** Grace beside the window of her help bot. A teammate brings a framework with ready parts and two promises. The question stays.

1. Grace built the help bot of Acme BillPay by hand.
2. A teammate wants to move it to a framework.
3. A framework is a library of ready parts that you connect.
4. The teammate promises two things: less code and better answers.
5. If the answers do not get better, Grace changes a good bot for nothing.
6. So she builds the same bot again in two frameworks, and she measures.
7. What do you gain with a framework, and what does it decide without you?
8. Keep that question in mind.

### 2. The bot that Grace built

**Picture:** The five stages from left to right, each one at its word: load, cut, numbers, search, answer.

1. Her bot searches the help docs, and then a model answers from the pieces that it finds.
2. This is RAG.
3. Grace wrote five stages for it.
4. The bot loads the docs, cuts them into chunks, and turns each chunk into numbers.
5. Then it searches, and it answers.

### 3. Ready parts and four choices

**Picture:** A table with the five stages and the part of each framework. Then the four choices as cards.

1. Two frameworks for this kind of work are LangChain and LlamaIndex.
2. Each of them has a ready part for each stage of her bot.
3. But four choices decide how good the answers are.
4. How large is a chunk?
5. How many chunks does the model read?
6. What does the prompt say?
7. And when does the bot refuse?

### 4. Who makes the choices?

**Picture:** The four choices between Grace and the framework. The ones that she does not take go to the framework.

1. If Grace does not make these choices, the framework makes them for her.
2. A framework saves code, and the quality still comes from your own choices.

### 5. A meal kit in the kitchen

**Picture:** Grace in her kitchen with vegetables. Then the box with three bags. Less work, the same taste. Box = framework, bag = ready part.

1. Grace knows such a choice from her kitchen.
2. She cooks a vegetable curry, and she cuts everything herself.
3. Then she tries a meal kit: a box with cut vegetables, rice and a bag of sauce.
4. Now she has less work, and dinner is ready sooner.
5. But the curry is not better, because the recipe decides the taste.
6. The box is the framework, and each bag is one ready part.

### 6. LangChain: four packages

**Picture:** Four packages and what the bot takes from each. The loop of an agent beside the straight way of her bot.

1. Grace starts with LangChain.
2. It is a set of packages, and her bot needs only four of them.
3. Many pages about LangChain start with an agent, a model that calls tools in a loop.
4. Her bot always searches first, and then it answers.
5. So she needs no agent.

### 7. The part that needs help

**Picture:** The text with its prefix goes into the embedding model. The real class of the lesson.

1. One part needs her help.
2. Her embedding model, which turns text into numbers, wants a short prefix before each text.
3. The LangChain part has no setting for it, so she adds the prefix in a few lines of her own.
4. Take only the parts that your bot needs, and check what each part does not do.

### 8. LlamaIndex with no settings

**Picture:** Nine files stay nine pieces. The model reads two of them.

1. Next comes LlamaIndex.
2. Grace sets nothing, and the bot works at once.
3. But a default is also a choice.
4. The framework picks it when you do not.
5. By default, LlamaIndex cuts large chunks.
6. Her nine help files are short, so each file stays in one piece.
7. Then the model reads only two of these pieces for each question.

### 9. A box for two persons

**Picture:** The table with four people and two full plates. The number on the box. Two plates = two pieces.

1. Her meal kit also has a default.
2. The box is for two persons, and nobody asked Grace.
3. Tonight four people sit at the table, and the food fills only two plates.
4. The two plates are the two pieces that the model reads by default.
5. So Grace reads the number on the box, and takes food for four.

### 10. Defaults against her settings

**Picture:** Two rows on one scale: 9 pieces and 2, 34 pieces and 4. The words in the prompt: 163 and 83.

1. Her own bot cuts at each heading.
2. The same nine files give thirty-four chunks, and the model reads four of them.
3. The text for the model is then half as long.
4. The default works for these short docs.
5. For an answer in three places, two pieces are not enough.
6. So she sets the size of the chunks and their number herself.
7. Find each default, and decide if you want it.

### 11. Four bots, eighteen questions

**Picture:** Four windows with the same questions and the same model. A pause for a guess.

1. Now Grace has four bots: her own code, LangChain, and two versions of LlamaIndex.
2. One version has her settings, and the other one has only defaults.
3. Each one gets the same eighteen questions, and all use the same model.
4. Pause, and make a guess.
5. Which bot gives the best answers?

### 12. Almost the same score

**Picture:** Four bars out of 18. Then the lines of code: 129, 70 and 72.

1. No bot is clearly better.
2. Each one has fifteen to seventeen correct answers.
3. The bot with only defaults has the highest score, but one or two answers prove nothing.
4. The code did change.
5. Her own bot has one hundred and twenty-nine lines.
6. Each framework version with her settings has about seventy.

### 13. The answer without a source

**Picture:** Two answers to the same question: one with its source, one without. 18 of 18 against 0 of 18.

1. And one difference matters for a payment app.
2. The bot with only defaults never says where its answer comes from.
3. It gave a source for none of the eighteen answers.
4. Less code is certain.
5. Better answers are not.

### 14. Two needs, no version

**Picture:** One project with two needs for the Claude library: below 2, and 2.3 or newer. The install stops.

1. The framework works today.
2. But the next update can break other code.
3. A project holds only one version of each library.
4. This is a real case.
5. One LangChain package needs the Claude library below version two.
6. The code of Grace needs a newer one.
7. No version fits both, so the install stops.

### 15. A project for each framework

**Picture:** Three projects with a lock file. Then two bars of time: 120 seconds and 1.3 seconds.

1. So she gives each framework a project of its own, with exact versions.
2. A new model can also break the bot.
3. A local model in our test thinks before it answers, if you do not turn that off.
4. For one question, it thought for two minutes, and then the bot stopped.
5. With no thinking, it answered in one point three seconds.
6. After each change of a model or a version, ask your test questions again.

### 16. The rule that Grace did not write

**Picture:** The real prompt of the framework: role, rule, file path. The parts that Grace wrote and the ones that she did not.

1. One question is still open.
2. Why does the bot with only defaults never name a source?
3. Grace prints one real prompt, and she finds text that she did not write.
4. A rule of the framework tells the model never to mention the given text.

### 17. Salt in the bag of sauce

**Picture:** The curry is too salty. Grace turns the bag around and reads the small text. Bag = prompt of the framework.

1. With the meal kit, Grace had the same surprise.
2. The curry was too salty, but she added no salt.
3. She turned the bag of sauce around, and she read the small text.
4. The salt was already in the sauce.
5. That bag is the prompt of the framework: read it before you use it.

### 18. When is a framework worth it?

**Picture:** Two columns that fill with the voice: use a framework, write plain code. Grace keeps her plain code.

1. A framework is worth it when you must read many kinds of sources.
2. It also helps when a team wants one common structure.
3. Plain code is better for a small flow, or when a person must review each prompt.
4. Her bot is small and fixed, so she keeps her plain code.
5. Before you choose a framework, print one real prompt and read it.

### 19. Less code, not better answers

**Picture:** Four rules that Grace keeps, one after the other.

1. A framework gives you less code.
2. It does not give you better answers, and it makes choices that you do not see.
3. So read its defaults, and set the important ones yourself.
4. Give each framework its own project with exact versions.
5. After each change, ask your test questions again.
6. And print one real prompt before you ship.

### 20. The question outside the docs

**Picture:** The World Cup question goes to three bots. Two refuse, one sends four useless pieces to the model.

1. Now go to the lab on the page.
2. Ask the three bots of the lab a question that the docs cannot answer.
3. One of them has no rule to refuse, and you add it.

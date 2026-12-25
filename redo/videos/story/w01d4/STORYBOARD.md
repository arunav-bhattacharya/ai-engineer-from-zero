# RAG in one picture: storyboard

**Claim:** RAG finds the few pieces of your documents that matter and puts them in the prompt, so the model answers from your documents.

**The idea:** A lawyer knows the law, but not the case of Kate. An assistant gives each page of her papers a tab, and lays the right page on his desk for each question. In RAG, code does this work: it finds the right chunk and puts it in the prompt.

| Real thing | In the story |
|---|---|
| The model | The lawyer |
| Your documents | The papers of the case |
| A chunk | One page with one topic |
| The embedding of a chunk | The tab on the page |
| The search code | The assistant |
| The prompt | The desk, with the question and the page |

## Where the comparison stops

1. A tab has words, but an embedding is a list of 768 numbers. Steps 7 and 8 show it flat.
2. The assistant understands a page. A score only says that two texts are close. Steps 13 and 15 say it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The bot invents an answer |  | 40 s |
| 2 | The bot invents an answer |  | 32 s |
| 3 | The lawyer does not know the case |  | 26 s |
| 4 | The assistant prepares the folder |  | 16 s |
| 5 | The right page on the desk |  | 28 s |
| 6 | Three words, two programs |  | 36 s |
| 7 | Cut the documents into chunks |  | 22 s |
| 8 | Same topic, other words |  | 43 s |
| 9 | Each chunk gets its numbers |  | 29 s |
| 10 | Compare the numbers |  | 28 s |
| 11 | The same steps in real code | Software | 21 s |
| 12 | The chunks go into the prompt |  | 33 s |
| 13 | The first run on the laptop |  | 38 s |
| 14 | A wrong answer, and its repair |  | 41 s |
| 15 | When to use RAG |  | 43 s |
| 16 | Dos and don’ts |  | 50 s |
| 17 | The whole picture, and your turn |  | 36 s |

Total: about 9:21.

### 1. The bot invents an answer

**Picture:** A support bot stands on a cabinet with the documents of the company. It blows up its answer like a balloon: Our team works on it. The balloon bursts, and nothing is in it. The real rule was in the drawer below the bot. Then the page goes up to the bot, with the name RAG and the promise.

1. A customer writes to your support bot: I was charged twice, when do I get my money back?
2. An AI model writes the answer at once: our team works on it, look in the support tab.
3. But no team works on it, and your app has no support tab.
4. The bot made it all up, and your customer waits for nothing.
5. The real refund rule was in your documents the whole time, but the model never read them.
6. RAG repairs this: code finds the right page in your documents, and gives it to the model first.
7. In this video, you see how code finds a page, how the model uses it, and why a search fails.

### 2. The bot invents an answer

**Picture:** Kate, the chat window of her bot with a real reply of a small model, and the file with the rules in her project.

1. This happened to Kate, a developer: her team builds PayRiver, an app that pays bills.
2. Her support bot is new: the code sends each question to the model, and it shows the reply.
3. Kate tests it with the question about the double charge.
4. The reply is long and friendly, and it sounds like a person who knows the app.
5. But the model got only the question, so it filled the rest with likely words.
6. The refund rule is in one file of the project, and no code opens that file.

### 3. The lawyer does not know the case

**Picture:** Kate and the landlord with her deposit. Then the office of the lawyer: he knows the law, but not her case.

1. Kate knows this problem from her own life.
2. She moved out of her apartment, and the landlord kept the deposit that she paid at the start.
3. So she went to a lawyer, and she asked: when do I get my money back?
4. The lawyer knows the law very well, but he knows nothing about her case.
5. The facts are in her papers: two hundred pages, too many to read for each question.

### 4. The assistant prepares the folder

**Picture:** The pile becomes single pages, each page gets a tab, and all pages go into one folder.

1. So the lawyer has an assistant, who divides the pile into single pages.
2. Each page gets a tab: a small label that says what the page is about.
3. All pages go into one folder, and the office does this work only one time.

### 5. The right page on the desk

**Picture:** The assistant takes the page with the tab Deposit and lays it on the desk. The lawyer answers. Then three rows join the office and the software.

1. The assistant does not read two hundred pages for this question, but looks only at the tabs.
2. The tab deposit fits, so the assistant lays this page on the desk of the lawyer.
3. The page says: the landlord pays the deposit back within thirty days, and the lawyer tells Kate.
4. The model is like this lawyer, and your code does the work of the assistant.
5. The desk is like the prompt: all the text that the model gets with the question.

### 6. Three words, two programs

**Picture:** The three words of RAG with their jobs. Under them two lanes: index.py runs before anyone asks, ask.py runs for each question.

1. The bot needs an assistant too: code that finds the right text before the model answers.
2. This method has a name: RAG, and it is short for retrieval-augmented generation.
3. Retrieval is the search: code finds the right pieces of the documents.
4. Augmented means that something is added: these pieces go into the prompt.
5. Generation is the last part: the model writes the answer from the prompt.
6. Kate writes two short programs in Python for this.
7. The first one prepares the documents, before anyone asks.
8. The second one runs for each question: it does the search and calls the model.

### 7. Cut the documents into chunks

**Picture:** The file payment-rules.md at the left, cut into five pieces that become five cards at the right.

1. The first program reads the file with the rules of PayRiver.
2. It cuts the text into short pieces, with about one idea in each piece.
3. Such a piece is called a chunk.
4. This chunk has the refund rule: a duplicate payment is refunded within five business days.
5. This file gives only five chunks, but a real company can have thousands.

### 8. Same topic, other words

**Picture:** A search in the terminal finds nothing. Then a small model turns two texts into numbers, and code gives them a score. One text changes, and the score falls.

1. How can code find the right chunk? Kate first searches the file for the words charged twice.
2. The terminal shows nothing, because the rule says duplicate payment.
3. Code cannot see that both texts are about one topic, but code can compare numbers.
4. So Kate gives both texts to a second, small model, and it writes a list of numbers for each one.
5. Then code compares the two lists and gives a score, and one is the highest possible score.
6. Charged twice and duplicate payment get zero point seven three.
7. Now she changes one text to: turn on autopay, and the score falls to zero point five two.
8. So texts about one topic get similar numbers, and such a list of numbers is called an embedding.

### 9. Each chunk gets its numbers

**Picture:** The refund chunk goes through the small model and becomes a list of numbers. Then the store with three rows.

1. The first program does the same with each chunk.
2. The small model reads the chunk and writes seven hundred sixty-eight numbers.
3. Like the tab on a page, these numbers say what the chunk is about.
4. The program saves each chunk together with its numbers.
5. Another word for a list of numbers is vector, so a store for them is called a vector database.
6. Kate starts with a simple file, and a large app can use a database such as Postgres.

### 10. Compare the numbers

**Picture:** The question becomes numbers. Five bars show the real scores of the five chunks, and the best two stay.

1. Now the second program starts, with the question of the customer.
2. First it turns the question into a list of numbers, with the same small model.
3. Then it compares this list with the numbers of each chunk, and each chunk gets a score.
4. The refund rule comes first, with zero point seven two.
5. Autopay is only second, with zero point six one.
6. The code keeps only the best two chunks, and it leaves the others in the store.

### 11. The same steps in real code

**Picture:** The real functions retrieve and answer from the small RAG program, line by line. A short name for each line comes in below the code.

1. In real code, the search is only a few lines.
2. This line turns the question into numbers.
3. The next line compares it with each chunk, and cosine is the name of the score.
4. Then the code sorts the scores and keeps the best ones.
5. And here the best chunks become one text, ready for the prompt.

### 12. The chunks go into the prompt

**Picture:** The prompt as a sheet with three blocks, the model, and the real reply.

1. Next, the program writes one prompt from three things, and the first one is a rule.
2. The rule says: use only this text, and if it has no answer, say that you do not know.
3. Then come the two chunks from the search.
4. And the last thing is the question of the customer.
5. The model reads all of it, and now the answer is: within five business days.
6. This number is in the first chunk, so Kate can check it.
7. The model is the same as before, and only its prompt is new.

### 13. The first run on the laptop

**Picture:** One terminal, line by line: both programs and their real output. At the right, what runs on the laptop.

1. Kate runs all of it on her laptop, and no text leaves the laptop.
2. Ollama is a program that runs both models there: the small one, and the one that answers.
3. She starts the first program, and it prints: five chunks, with their numbers.
4. Then she starts the second program with the question of the customer.
5. The terminal shows the best two chunks with their scores, and then the right answer.
6. Next, she asks if a customer can pay a bill with bitcoin.
7. No chunk says anything about it, so the bot says that it does not know.
8. That is a good answer, because it is honest.

### 14. A wrong answer, and its repair

**Picture:** A question fails. The five real scores show the right chunk in third place. One changed line in the file, and the right chunk is first.

1. Another customer asks: when can I see my bill?
2. The rules have the answer, but the bot says that it does not know.
3. Kate does not change the prompt, but first she prints the chunks that the search found.
4. The right chunk is in third place, and the program keeps only two.
5. The rule says statement, and the customer says bill, so the score is too low.
6. Kate adds the words your bill to this rule, and she runs the first program again.
7. Now the right chunk has the best score, and the bot answers: on the first day of each month.
8. Most bad answers of RAG have the same cause: the search, and not the model.

### 15. When to use RAG

**Picture:** Three questions from top to bottom. Each one has its own way out at the right.

1. You meet RAG in many tools: in a support bot, and in the search of a company wiki.
2. It also helps an assistant that answers from the documents of a project.
3. But not every bot needs it, so ask three questions.
4. Do all your documents fit in one prompt?
5. If yes, send all of them with each question, and you need no search.
6. Is the answer one value in a table, such as the balance of a customer?
7. If yes, use a normal database query, because it gives the exact value.
8. Do you have many documents, and do they change often?
9. If yes, use RAG: after a change, you run the first program again, and the model stays the same.

### 16. Dos and don’ts

**Picture:** Two columns. Four habits at the left, four mistakes at the right, each with its reason.

1. Some habits save you hours with RAG.
2. Print the chunks and their scores for each question, because you must see what the model reads.
3. Tell the model to use only the chunks, or to say that it does not know.
4. Show the chunk next to the answer, so that a person can check it.
5. Run the first program again when a document changes, or the bot gives the old rule.
6. Do not change the prompt first when an answer is wrong. Look at the search.
7. Do not use one embedding model for the chunks and another one for the questions.
8. The numbers of two models do not fit together.
9. Do not trust a score alone: two texts can be close and say the opposite.
10. And do not trust each document: a text from a stranger can hold an instruction to the model.

### 17. The whole picture, and your turn

**Picture:** The two lanes with all their parts: file, chunks, numbers, store; question, search, prompt, model, answer.

1. Look at the whole picture one more time.
2. Before anyone asks, code cuts the documents into chunks and gives each chunk its numbers.
3. Then, for each question, code finds the closest chunks and puts them in the prompt.
4. The model answers from your documents, and you can show the chunk behind the answer.
5. Now take one text file from your own project, with some rules or notes.
6. Write down one question that it answers, in words that the file does not use.
7. Then run the program from the page of this lesson with your file, and look at the best two chunks.

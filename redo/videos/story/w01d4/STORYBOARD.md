# RAG in one picture: storyboard

**Claim:** RAG finds the few passages that matter and puts them in the prompt, so the model answers from your documents.

**The idea:** A lawyer knows the law, but not the case of Kate. An assistant gives each page of her papers a tab, finds the two right pages, and lays them on the desk. The lawyer answers from those pages. In RAG, code finds the right passages and puts them in the prompt, and the model answers from them.

| Real thing | In the story |
|---|---|
| The model | The lawyer |
| The documents of the company | The papers of the case |
| A chunk | One page in the folder |
| The embedding of a chunk | The tab on the page |
| The search code in the app | The assistant |
| The prompt | The desk, with the question and two pages |

## Where the comparison stops

1. A tab has words, but an embedding is a list of 768 numbers. Step 6 shows it flat.
2. The assistant understands a page. A score only says that two texts are close, also when they say the opposite. Step 13 says it.
3. A lawyer sees that a page is absent and asks for it. A model can guess. Step 14 says it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A sure answer without facts | Software | 35 s |
| 2 | The lawyer does not know the case | Law office, then both | 32 s |
| 3 | The facts are in the papers | Law office, then software | 29 s |
| 4 | The assistant prepares the folder | Law office | 29 s |
| 5 | Cut the documents into passages | Software | 25 s |
| 6 | A tab made of numbers | Both | 36 s |
| 7 | Find the right tabs | Law office | 26 s |
| 8 | Compare the numbers | Software | 33 s |
| 9 | The answer comes from the page | Law office | 28 s |
| 10 | The pages go into the prompt | Both, then software | 28 s |
| 11 | Three words, one name | Both | 29 s |
| 12 | The same steps in real code | Software | 21 s |
| 13 | Close is not the same as right | Software | 29 s |
| 14 | When no page has the answer | Both | 32 s |
| 15 | The whole picture | Both | 31 s |

Total: about 7:22.

### 1. A sure answer without facts

**Picture:** Kate, two equal payments, then the chat window of the support bot and the model behind it. A real reply comes in. The rule of PayRiver stands at the right, and no line goes to it.

1. Kate paid a bill with the app PayRiver, and the money left her bank account two times.
2. So she asks the support bot: I was charged twice, when do I get my money back?
3. The app sends her question to a model, the part that writes the answer.
4. The answer comes at once: our team is currently investigating your duplicate charge.
5. But the model never spoke to a team, so it made that up.
6. PayRiver has a clear rule for this case, but the model never read it.
7. So how can the model answer from the rules of PayRiver?

### 2. The lawyer does not know the case

**Picture:** The law office: Kate in front of the desk, the lawyer behind it. At the right, a cloud with what he knows: the law, and an empty line for the case. In the last sentence the model moves onto his name card.

1. Kate has a second problem: she moved out of her flat, and the landlord keeps her deposit.
2. The deposit is money that she paid at the start, and the landlord must give it back.
3. So she goes to a lawyer, and she asks: when do I get my money back?
4. The lawyer knows the law very well, but he knows nothing about her case.
5. If he answers now, he can only guess.
6. The model is like this lawyer: it knows a lot, but it never read the papers of PayRiver.

### 3. The facts are in the papers

**Picture:** A high pile of papers comes onto the side table and large at the right. Then the documents of PayRiver come in flat, beside a full prompt.

1. The facts of her case are in the papers that Kate brings.
2. She has a contract, letters, photos and receipts: two hundred pages.
3. The lawyer cannot read all of them for each question, because each hour costs Kate money.
4. PayRiver has the same problem: its rules are in many long documents.
5. The app can send all of them with each question, but more text costs more.
6. And a prompt has a size limit, so many documents do not fit.

### 4. The assistant prepares the folder

**Picture:** The pile divides into single pages. A tab comes onto each page. Then the folder stands there, with five tabs in one row.

1. So the lawyer has an assistant, who prepares the papers for him.
2. The assistant divides the pile into single pages, with one topic on each page.
3. Then each page gets a tab: a small label that says what the page is about.
4. This page is about the rent, and this page is about the deposit.
5. All pages go into one folder, and now the tabs stand in a row.
6. This work takes some hours, but the office does it only one time.

### 5. Cut the documents into passages

**Picture:** A long document at the left. Its text divides into five short passages at the right. The refund rule is one of them.

1. The code of PayRiver prepares its documents in the same way.
2. It cuts each long document into short passages, with one idea in each passage.
3. Such a passage is called a chunk, and it is like one page in the folder.
4. This chunk has the refund rule: a duplicate payment is refunded within five business days.
5. This example has only five chunks, but a real company can have thousands.

### 6. A tab made of numbers

**Picture:** One page with its tab at the left. At the right the refund chunk goes into a small model, and a list of numbers comes out. Then two texts about one topic stand together with their score, and the store takes them.

1. A page has a tab with a word, and a chunk also needs a tab.
2. But code compares numbers better than words, so this tab is a list of numbers.
3. A second, small model reads the chunk and writes the list: seven hundred sixty-eight numbers.
4. This list is called an embedding, and it stands for what the text is about.
5. Two texts about one topic get similar numbers, also when their words are different.
6. Each chunk goes into a store together with its numbers, and the store is called a vector database.
7. A vector is only another word for a list of numbers.

### 7. Find the right tabs

**Picture:** Kate asks again. The folder stands large at the right. The tabs Deposit and Report light up, their pages rise, and the assistant carries them to the desk.

1. Now Kate asks her question again: when do I get my money back?
2. The assistant does not read two hundred pages, but looks only at the tabs.
3. No tab says money back, but the tab deposit means the same thing here.
4. So the assistant takes the page about the deposit, and the report of the last day in the flat.
5. Then the assistant lays both pages on the desk of the lawyer.

### 8. Compare the numbers

**Picture:** The question of Kate becomes a list of numbers. Five bars grow on one scale, with real scores. The two best stay, the other three go pale.

1. In the app, code does the work of the assistant.
2. First it turns the question into a list of numbers, with the same small model.
3. Then it compares this list with the numbers of each chunk, and each chunk gets a score.
4. The refund rule gets the best score: zero point seven two.
5. The rule never says charged twice, because it says duplicate payment.
6. But the meaning is close, so the numbers are close too.
7. The code keeps only the best two chunks, and it leaves the others in the store.

### 9. The answer comes from the page

**Picture:** The two pages lie on the desk and stand large at the right. One line on each page lights up. Then the lawyer answers, and he shows the page.

1. The lawyer reads the question and the two pages together.
2. The contract says: the landlord pays the deposit back within thirty days.
3. And the report of the last day says: no damage in the flat.
4. So the lawyer answers: you get your money back within thirty days.
5. He also shows the page, because Kate needs proof for the landlord.
6. The lawyer is the same person as before, and only the pages on his desk are new.

### 10. The pages go into the prompt

**Picture:** The desk with two pages at the left. The prompt builds up at the right in three blocks: the rule, the two chunks, the question. Then the real reply.

1. For the model, the desk is the prompt: all the text that the app sends.
2. The code writes three things into it, and the first one is a rule: use only this text.
3. Next come the two chunks from the search.
4. And the last thing is the question of Kate.
5. The model reads all of it, and now the answer is: within five business days.
6. This number is in the first chunk, so Kate can check it.

### 11. Three words, one name

**Picture:** The three words stand in one row. Each one gets its object from the law office above it and its part of the software below it.

1. This method has a name: RAG, and it is short for retrieval-augmented generation.
2. Retrieval is the search: it gets the right pages, like the assistant.
3. Augmented means that something is added: the prompt gets the chunks, like the desk gets the pages.
4. Generation is the last part: the model writes the answer, like the lawyer.
5. If PayRiver changes a rule, the code prepares that document again.
6. Then the next answer uses the new rule, and the model stays the same.

### 12. The same steps in real code

**Picture:** The real functions retrieve and answer from the small RAG program, line by line. A short name for each line comes in below the code.

1. In real code, the search is only a few lines.
2. This line turns the question into numbers.
3. The next line compares it with each chunk, and cosine is the name of the score.
4. Then the code sorts the scores and keeps the best ones.
5. And here the best chunks become one text, ready for the prompt.

### 13. Close is not the same as right

**Picture:** Two texts that say the opposite, and a high bar between them. Then the wrong chunk goes into the prompt, and the right one stays in the store.

1. A score says that two texts are close, but it does not say that they agree.
2. These two texts say the opposite: the payment was good, and the payment was bad.
3. But their score is very high: zero point eight nine.
4. So the search can bring a wrong chunk and leave the right one in the store.
5. Then the model cannot give the right answer, because it never sees the right text.
6. Most bad answers of RAG start here, in the search.

### 14. When no page has the answer

**Picture:** A dashed empty page: no page is about it. The lawyer asks Kate for that page. At the right, the bitcoin question with two real replies: one without the rule, one with the rule.

1. Sometimes no page has the answer.
2. A good lawyer sees this, and he asks Kate for the page.
3. But a model can guess, and the guess sounds sure.
4. Kate asks if she can pay her bill with bitcoin, but no chunk says anything about it.
5. Without a rule in the prompt, a small model said: no, you cannot.
6. So the rule has a second part: if the text has no answer, say that you do not know.
7. With this rule, the same model said that it does not know.

### 15. The whole picture

**Picture:** Two rows: the preparation at the top, one question below it. Each part comes in at its word. In the last sentences, the list of found chunks lights up.

1. First, code cuts the documents into chunks and gives each chunk its numbers.
2. Then, for each question, code finds the closest chunks and puts them in the prompt.
3. The model answers from your documents, and you can show the chunk behind the answer.
4. If all your documents fit in the prompt, send them all, and you need no search.
5. And if an answer is wrong, do not change the prompt first.
6. First print the chunks that the search found, and look for the answer in them.

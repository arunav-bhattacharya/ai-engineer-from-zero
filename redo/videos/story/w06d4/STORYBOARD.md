# Citations and grounding: storyboard

**Claim:** Each claim points to a source, and code checks that the source is there.

**The idea:** The help bot of a bill app gives Olivia an answer and names a page that does not exist. Olivia looks after the money of a choir, and she knows how to check a claim: each cost on the list of a singer has the number of a receipt, and she looks for this number in the envelope. A bot can do the same: the model writes the id of a chunk behind each claim, and code looks for this id.

| Real thing | In the story |
|---|---|
| The model | The singer who writes the list |
| One claim | One line of the list |
| A chunk with its id | A receipt with its number |
| The refusal | The line: I lost the receipt |
| Gate two, the check of the ids | Olivia, who looks for the number in the envelope |
| The check of the quote and the comparison | Olivia, who reads the receipt |

## Where the comparison stops

1. Olivia also reads the amount on the receipt. A check of the id proves only that the source exists. Step 13 says it.
2. Gate one, the check before the model, has no partner in the story. Steps 8 and 9 show it flat.
3. The costs and receipts of the singers are examples. The help pages are the sample pages of the course. The replies, scores and counts come from runs with a small model on our computer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A page that nobody finds | Software | 31 s |
| 2 | The list of costs | 3D | 29 s |
| 3 | The same parts in the bot | Both | 31 s |
| 4 | Each chunk gets a name | Software | 33 s |
| 5 | Show one example | Both | 29 s |
| 6 | Olivia asks again | Software | 27 s |
| 7 | I lost the receipt | 3D | 32 s |
| 8 | Stop before the model | Software | 32 s |
| 9 | No limit is perfect | Flat | 34 s |
| 10 | She looks for each number | 3D | 26 s |
| 11 | The same check in code | Software | 32 s |
| 12 | One sentence without an id | Software | 34 s |
| 13 | The lunch receipt | Both | 33 s |
| 14 | Ask for the exact words | Software | 35 s |
| 15 | Real words, wrong claim | Flat | 28 s |
| 16 | What each check proves | Both | 23 s |
| 17 | Try it | Both | 23 s |

Total: about 8:32.

### 1. A page that nobody finds

**Picture:** Olivia with her phone and the bill app. The bot says no and names a page. At the right the list of the help pages: this page is not in it.

1. Olivia looks after the money of a choir, and she pays its bills with an app.
2. One bill was late, and the app took a late fee of thirty dollars.
3. She asks the help bot of the app: can I get it back?
4. The bot says no, and it names a help page: Refunds and Credits.
5. Olivia looks for this page, but the app has no page with that name.
6. So can she believe the answer?
7. The bot sounds sure, but nobody can check it.

### 2. The list of costs

**Picture:** The rehearsal room of the choir: a singer stands in front of the table of Olivia. At the right the list grows, then the receipts with their numbers.

1. Olivia knows this problem from her choir.
2. After a concert trip, each singer gets the travel money back.
3. The singer writes a list, with one line for each cost.
4. But a line alone proves nothing: everybody can write, hotel, one hundred and forty dollars.
5. So the singer also brings the receipts, and writes a number on each one.
6. Behind each cost on the list stands the number of its receipt.
7. Now Olivia can check each line.

### 3. The same parts in the bot

**Picture:** At the left the singer, the list and the receipts. At the right the model, the answer and the pieces of the help pages. Each real part comes at its word.

1. A help bot can work in the same way.
2. The model does the job of the singer: it writes the answer.
3. Each claim in the answer is one line of the list.
4. The receipts are short pieces of the help pages, and a search finds them for each question.
5. Such a piece is called a chunk.
6. The number behind a claim is called a citation: it points to one chunk.
7. If each claim comes from the chunks, the answer is grounded: it stands on its sources.

### 4. Each chunk gets a name

**Picture:** The prompt as a sheet, from top to bottom: the rules, the chunks with their ids, the question. The first id is explained part by part.

1. Olivia pays the costs of her singers only with a receipt, and each receipt has a number.
2. Your code does the same: it puts a name in front of each chunk, a piece of a help page.
3. This name is the id: the file, and the place of the chunk in this file.
4. Tomorrow, the same id still points to the same text.
5. Above the chunks stand two rules: use only the sources, and end each sentence with an id.
6. The question of Olivia comes last.
7. All this text together is the prompt.

### 5. Show one example

**Picture:** The form of Olivia with a first line that is already filled in. At the right two bars from a real test: without and with an example in the rule.

1. Does the model follow this rule?
2. On the form of Olivia, the first line is already full, as an example for the singers.
3. A model also needs an example, and we tested this with ten questions.
4. First, our rule said only: cite your sources.
5. Then only twenty-eight of one hundred and seventeen sentences had an id.
6. Next, the rule showed one id at the end of a sentence.
7. Now ninety-six of one hundred and six sentences had one.

### 6. Olivia asks again

**Picture:** The chat with the new answer and its id. At the right the help page Late fees with its four pieces; piece 2 lights up and has the same words.

1. Now the bot has the chunks and the rules, and Olivia asks her question again.
2. It says: you can ask us to waive one late fee every twelve months.
3. To waive a fee means that the company does not take it.
4. Behind the sentence stands the id: late fees, number two.
5. Olivia opens this piece of the help page, and she reads the same words.
6. The first bot did not tell her about this way.

### 7. I lost the receipt

**Picture:** The singer at the table of Olivia again. At the right his list: a taxi, a false number, then the honest line. Below it the sentence of the bot.

1. One singer of the choir took a taxi, but the receipt is gone.
2. The singer can write a false number, or the truth.
3. The list says: taxi, I lost the receipt.
4. For this line, Olivia pays nothing, but she can believe the other lines.
5. A false number is worse, because it looks like a proof.
6. So Olivia told all singers: you can write that sentence.
7. Your bot needs one too: I do not know, based on the help pages.
8. This sentence is called a refusal.

### 8. Stop before the model

**Picture:** The question about a train. The search brings four chunks about bills, each with a score near 0.45. A line at 0.5. The way to the model is closed, the refusal goes back.

1. Sometimes your code can refuse before the model writes a word.
2. Olivia asks the bill app: which train goes to the concert hall?
3. No help page knows that, but a search always brings something.
4. It brings four chunks about bills.
5. Each chunk has a score that says how near it is to the question.
6. The best score is zero point four five, and our limit is zero point five.
7. So the code sends the refusal, and the model does not run.
8. This check is called gate one.

### 9. No limit is perfect

**Picture:** Twenty dots on one scale, in two rows: questions with an answer and questions without one. The limit at 0.5 and the zone where both rows overlap.

1. Where do you put the limit?
2. We looked at ten questions that the help pages answer, and at ten that they do not.
3. The lowest score of a good question was zero point six two.
4. But one question asked for the phone number of the support, and it got zero point seven one.
5. No help page has this number, so no limit divides the two groups.
6. Our limit is below all good questions, and it stops only two of the others.
7. For the others, the model must refuse: it did that in forty-two of fifty replies.

### 10. She looks for each number

**Picture:** The table of Olivia with the envelope and the list. She checks line after line: number 2 is there, number 7 is not, one line has no number.

1. After the concert trip, the singers give Olivia their lists of costs.
2. She reads the number behind a cost, and she looks for it in the envelope.
3. Number two is there, so the singer gets the money for the hotel.
4. Number seven is not there, so this line gets no money.
5. One line has no number, and it also gets no money.
6. For this check, Olivia looks only at the numbers.

### 11. The same check in code

**Picture:** The ids that the code sent, and the ids of a real reply. One is unknown. At the right the real code of the check.

1. After the reply, your code does this check.
2. It knows the ids that it sent, and it takes each id out of the reply.
3. This real reply has an id that the code never sent.
4. The model made it up, so Olivia gets the refusal.
5. A reply with no id gets the refusal too.
6. This check is called gate two.
7. In a test with one hundred replies, eight had an unknown id.
8. Write such a reply to your log first, so that you can find the fault.

### 12. One sentence without an id

**Picture:** A real reply with three sentences. Two have an id, the one in the middle has none, and gate two lets it pass. Then 46 squares, 12 of them marked.

1. Gate two has a hole: it looks at the ids, and not at each sentence.
2. We asked the question of Olivia forty times, and one reply had three sentences.
3. The first and the last sentence had a real id, so the reply passed.
4. But the sentence between them had no id.
5. It says that Olivia does not get the paid fee back, and no help page says that.
6. In our larger test, forty-six replies passed, and twelve of them had such a sentence.
7. So let your code look for an id in each sentence.

### 13. The lunch receipt

**Picture:** On the list: hotel, receipt 3. Receipt 3 from near is a lunch for 12 dollars. Below it the same fault in a real reply: the id is real, and the chunk says something else.

1. Olivia looks at the list of another singer: hotel, one hundred and forty dollars, receipt three.
2. Receipt three is in the envelope.
3. But Olivia also reads it: a lunch for twelve dollars.
4. The number is real, and it does not prove the hotel.
5. One reply of our bot had the same fault: we do not give late fees back.
6. The id was real: late fees, number one.
7. But this chunk says only: the late fee is thirty dollars.
8. Gate two did not stop it, because the id exists.

### 14. Ask for the exact words

**Picture:** One real line of the model in three parts: the claim, the id, the quote. Under each part its check. At the right the count: 46 of 50.

1. Olivia found the lunch because she read the receipt.
2. So ask the model for more: after each id, the exact words of the source.
3. This is a real line for her question: a claim, an id and a quote.
4. Now the code can check two things.
5. Did we send this id, and are these words in that chunk?
6. In a test with fifty replies, all lines were right in forty-six.
7. The code can drop a wrong line, or ask again.
8. The Claude API can also give you such quotes, each with the id of your chunk.

### 15. Real words, wrong claim

**Picture:** The claim and the quote side by side. Two green checks from the code. Then a question between the two cards, and a person who reads both.

1. One fault can still pass.
2. In this example, the claim says: a debit card is free.
3. The quote says: debit card payments post faster.
4. The id is real, and the words are real, so the code finds no fault.
5. But these words do not say that the card is free.
6. Now the claim and its source stand side by side.
7. So a person can compare them, or a second model can do it.

### 16. What each check proves

**Picture:** A table that fills with the voice: the check, what Olivia does, what it proves.

1. So each check proves one thing, and no more.
2. Gate one shows that a help page is near the question.
3. Gate two shows that the source exists.
4. The quote shows that the words are in the source.
5. Only a comparison shows that the source supports the claim.
6. Olivia does the same: she finds the receipt, and then she reads it.

### 17. Try it

**Picture:** A list with four things to do. At the right Olivia with her phone and the open page.

1. Take five questions that your help pages answer, and five that they do not.
2. Give each chunk an id, and show one example in the rules.
3. Let your code look for each id, and let it refuse.
4. Then open one source yourself, and compare it with the answer.
5. Olivia asks for her thirty dollars now, and she can show the page.

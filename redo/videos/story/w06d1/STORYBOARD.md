# Hybrid search: storyboard

**Claim:** Search by words and search by meaning fail at different questions, so run both and merge the two lists by place.

**The idea:** The support bot of Sam's bill app says that it has no text for the code R03, although the text exists. His kitchen tap drips. On his photo, the number of the part is only half readable. The computer of the hardware store finds parts with a number like that, the clerk names parts that stop such a drip, and Sam takes the one part that is on both lists.

| Real thing | In the story |
|---|---|
| The question | Sam's words and the half-readable number |
| A text | A part in the store |
| Word search (BM25) | The computer of the store |
| Search by meaning (vectors) | The clerk |
| The two ranked lists | The list of the computer and the list of the clerk |
| The merge (RRF) | Sam, who takes the part that is on both lists |

## Where the comparison stops

1. The formula 1 / (60 + place) has no partner in the store. It is shown flat.
2. The merge sees only the place, not the reason. Step 15 says it.
3. All numbers come from a test with 20 texts and 40 questions that we wrote (nomic-embed-text, BM25 of the course, qwen3.5:4b).

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The bot knows nothing | Software | 27 s |
| 2 | Where the text got lost | Flat | 21 s |
| 3 | Search by meaning | Flat | 25 s |
| 4 | Search by words | Flat | 28 s |
| 5 | What words cannot find | Flat | 29 s |
| 6 | The tap drips | Kitchen | 26 s |
| 7 | The computer of the store | Store | 25 s |
| 8 | The clerk | Store | 22 s |
| 9 | One part is on both lists | Store | 22 s |
| 10 | The same in search | Both | 25 s |
| 11 | Why not add the scores? | Flat | 22 s |
| 12 | One divided by the place | Flat | 30 s |
| 13 | Sam's question again | Software | 25 s |
| 14 | Forty questions | Flat | 28 s |
| 15 | Count it yourself | Both | 28 s |

Total: about 6:22.

### 1. The bot knows nothing

**Picture:** Sam with his phone. The payment list of the app with the code R03. Then the chat: his question and the real answer of the bot. At the right, the help page with the text for R03.

1. Sam pays his electricity bill with an app, and the bank sends the payment back.
2. The app shows a short code next to it: R03.
3. So he asks the support bot: what is the reason?
4. The bot says: your code is not in my list.
5. But the help pages of the app have a text for exactly this code.
6. We asked a small model five times, and each time it knew nothing about R03.

### 2. Where the text got lost

**Picture:** Twenty small text cards. A search puts them in order. A line after place four. The right card stands at place six, below the line. The model reads four cards.

1. The bot does not read all the help pages for each question.
2. First, a search picks four short texts, and the model reads only those four.
3. Our test has twenty texts, one for each code of the bank.
4. For Sam's question, the right text came at place six.
5. So the model never saw it.

### 3. Search by meaning

**Picture:** One text turns into a row of numbers. Then a field with twenty dots close together, and the question in the middle. The code is a small mark in a long text.

1. This search compares the meaning.
2. A model turns each text into a long list of numbers.
3. Texts with a similar meaning get similar numbers.
4. But all twenty texts say almost the same: a payment came back.
5. The code is only a very small part of the text, so it changes the numbers only a little.
6. That is why exact things get lost here: codes, names and order numbers.

### 4. Search by words

**Picture:** The question cut into word cards. Under each word, a bar with its weight: r03 2.64, payment 0.90, bank 0.02. Next to it, in how many of the twenty texts the word is.

1. An older kind of search compares words.
2. It cuts the question into words, and it looks for each word in each text.
3. R03 is in only one text, so this word weighs a lot: two point six.
4. Payment is in eight texts, so it weighs only zero point nine.
5. Bank is in all twenty, so it weighs almost nothing.
6. Its name is BM25: BM means best matching, and it was number twenty-five in a long series.

### 5. What words cannot find

**Picture:** Sam's question: word search has the right text at place two. Then another question without a code, and the text that answers it. No word is the same. Word search: not found. Meaning search: place four.

1. For Sam's question, word search puts the right text at place two.
2. But many people do not write a code.
3. One question in our test was: did you cancel it yourselves?
4. The right text says: we asked the bank to send the payment back.
5. The two do not share one word, so word search does not find it.
6. Search by meaning finds it, at place four.
7. So each search is blind where the other one can see.

### 6. The tap drips

**Picture:** Sam's kitchen with a tap that drips. Then the part from near: a small cylinder with a number, and lime over the last two digits. Sam takes a photo.

1. Sam has a problem like this at home.
2. The tap in his kitchen drips, because a small part inside is old.
3. The part has a number with four digits.
4. But lime covers two of them, so his photo shows only five and eight.
5. The part must stay in the tap, because it holds the water back.
6. So he goes to the hardware store with a photo and half a number.

### 7. The computer of the store

**Picture:** The hardware store with shelves, a counter and a screen for customers. Sam types 58. The list: four parts that start with 58, each with a small picture.

1. The store has a screen where customers can search.
2. Sam types five eight, and the computer compares digits.
3. It lists four parts that start with five eight.
4. The first one is for a shower, and the third one is for a garden hose.
5. The computer does not know that this is wrong.
6. It has only the digits, and it never asks what Sam wants to repair.

### 8. The clerk

**Picture:** Sam at the counter with the clerk. He describes the drip. Her list has three parts for kitchen taps.

1. So Sam also asks the clerk.
2. He has no number for her, but he describes the problem: one handle, and water drips from the end.
3. She knows a lot about taps, and she names three parts that stop such a drip.
4. But three parts are two too many.
5. She cannot see from here which one is in his tap.

### 9. One part is on both lists

**Picture:** The two lists side by side. A line joins the one part that is on both. Sam takes it from the shelf. At home, the tap does not drip.

1. Now Sam has two lists.
2. The part in first place is not the same on the two lists.
3. But one part is second on the list of the computer, and second on the list of the clerk.
4. It is the only part on both lists, so Sam takes it.
5. At home, he puts it in, and the drip stops.

### 10. The same in search

**Picture:** Three rows. At the left the computer, the clerk and Sam with the two lists. At the right word search, search by meaning and the merge.

1. A search for your bot can do the same.
2. The computer of the store is the word search.
3. The clerk is the search by meaning.
4. Each one makes its own list, with the best text at the top.
5. Then a merge makes one list out of two, as Sam did.
6. All of this together is hybrid search: hybrid means that two different kinds work as one.

### 11. Why not add the scores?

**Picture:** The right text with two scores on two different scales: 2.55 and 0.70. The added bar is almost only the word score. Then only the places stay: 2 and 6.

1. Each search also gives a score to each text.
2. The right text gets two point five from the words, and zero point seven from the meaning.
3. These are two different scales, like meters and kilograms.
4. If you add them, the larger scale decides almost alone.
5. So the merge forgets the scores, and it uses only the place in each list.

### 12. One divided by the place

**Picture:** The rule 1 / (60 + place). Two bars that join for the right text: 1/62 and 1/66. Under it one short bar for a text that is first in one list only.

1. For each list, a text gets one divided by sixty plus its place.
2. The right text is at place two and at place six.
3. Its two numbers together are zero point zero three one.
4. A text that is first, but on one list only, gets zero point zero one six.
5. So two good places beat one first place.
6. The name of this rule is RRF, reciprocal rank fusion.
7. Reciprocal means one divided by, rank means place, and fusion means merge.

### 13. Sam's question again

**Picture:** The merged list with its real numbers. The right text goes from place six to place three, above the line. The model reads four texts, and the chat shows the new answer.

1. We ran this merge on Sam's question.
2. The right text moves from place six to place three.
3. Now it is one of the four texts that the model reads.
4. The model is the same, and the question is the same.
5. But now the bot says: the bank could not find an account with that number.
6. Sam looks at his account number, and he sees one wrong digit.

### 14. Forty questions

**Picture:** A table with two rows and three columns: word search, search by meaning, both. The counts come one at a time. Then the totals 31, 26 and 33.

1. One question proves little, so we tried forty.
2. Twenty questions had a code, and twenty used everyday words.
3. We counted how often the right text was in the first four.
4. With a code, word search was right twenty times, and search by meaning only twelve times.
5. With everyday words, word search was right eleven times, and search by meaning fourteen times.
6. The merge got twenty and thirteen, and that is the best total: thirty-three of forty.

### 15. Count it yourself

**Picture:** At the left the limits: only the place counts, and the second test with 31 against 28. At the right a list with three things to do. Below the list: both searches go into the merge, and the merge goes to the model.

1. The merge is simple, and it has limits.
2. It sees only the place, so a weak text on both lists can pass a good text on one list.
3. With a shorter code question, word search alone was better: thirty-one against twenty-eight.
4. So collect real questions from your own users, and count.
5. Put some codes, names and numbers in the list.
6. Run both searches, merge them by place, and give the best four texts to the model.

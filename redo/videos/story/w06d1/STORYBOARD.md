# Hybrid search: storyboard

**Claim:** Search for words and search by meaning fail at different questions, so run both and merge the two lists by place.

**The idea:** Sam is the developer of a support bot. The bot does not know the code R03, although a help page explains it: the search by meaning puts the right text at place six, and the model reads four. The comparison comes one time: a part for a tap, with half a number for the computer of the store and a drip for the clerk. After it, only the work of Sam: the two searches, the merge, one query in Postgres, the test with forty questions and the pull request.

| Real thing | In the story |
|---|---|
| Search for words (BM25) | The computer of the store |
| Search by meaning (vectors) | The clerk |
| The merge (RRF) | The part that is on both lists |

## Where the comparison stops

1. The formula 1 / (60 + place) has no partner in the store. It is shown flat.
2. All counts come from a test with 20 texts and 40 questions that we wrote (nomic-embed-text, BM25 of the course, qwen3.5:4b).
3. The merge sees only the place. A weak text on both lists can pass a good text on one list. The page says it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The right text stays outside |  | 43 s |
| 2 | The issue about R03 |  | 28 s |
| 3 | Half a number |  | 25 s |
| 4 | One part is on both lists |  | 27 s |
| 5 | Search by meaning |  | 33 s |
| 6 | Search for words |  | 34 s |
| 7 | Where each search is blind |  | 30 s |
| 8 | Why not add the scores? |  | 27 s |
| 9 | Merge by place |  | 33 s |
| 10 | The right text gets in |  | 20 s |
| 11 | One query in Postgres |  | 32 s |
| 12 | Forty questions |  | 27 s |
| 13 | The test and the pull request |  | 27 s |
| 14 | When you need both searches |  | 26 s |
| 15 | Dos and don’ts |  | 36 s |
| 16 | The whole path, and your turn |  | 32 s |

Total: about 7:58.

### 1. The right text stays outside

**Picture:** A customer in the night asks about the code R03, and the support bot does not know it. A list of six help pages: the right page has place six. A frame falls over the first four, the model reads only these, and the right page turns to clay outside. Then the name, Hybrid search: a second list comes, by words, both lists slide into one, and the right page goes to place three, into the frame.

1. A customer asks your support bot: my payment came back with the code R03. Why?
2. The bot says: I do not know this code.
3. But one of your help pages explains it.
4. The bot does not read all pages. A search lets only four short texts through.
5. The right text was number six, so it stayed outside, and no error came.
6. The search compares the meaning of texts, and a short code gets lost in it.
7. Hybrid search repairs this: it searches for words and for meaning, and makes one list from both.
8. In this video, you see where each search is blind, and how to merge two lists in your database.

### 2. The issue about R03

**Picture:** The issue on GitHub, the terminal with the four texts that the search found, and the list with the right text at place six.

1. Sam is the developer of this bot, and an issue on GitHub shows him the bad answer.
2. He asks the same question five times, and the bot never knows the reason.
3. So he prints the four texts that the search gave to the model.
4. All four are about other codes of the bank.
5. His test has twenty texts, one for each code, and the text about R03 is at place six.

### 3. Half a number

**Picture:** The drip of a tap, the photo of a part with half a number, the screen of the store with four parts, and the clerk with three parts.

1. You know this problem from home: a tap drips, because a small part inside is old.
2. You have a photo of this part, but you can read only half of its number.
3. The computer of the hardware store finds four parts with these digits. One is for a garden hose.
4. The clerk gets no number. She hears about the drip, and she names three parts.

### 4. One part is on both lists

**Picture:** The two lists side by side. One part is second on both. Then each thing gets its name in the software.

1. Now you have two lists, and the part in first place is not the same.
2. But one part is second on both lists, so you take it, and the drip stops.
3. The computer compares characters, and this is a search for words.
4. The clerk understands the problem, and this is a search by meaning.
5. And the merge is your choice: you take what is good on both lists.

### 5. Search by meaning

**Picture:** Texts and their numbers. The dots of all return codes stand close together, and the question stands between them.

1. First look at the search by meaning. A small model turns each text into a list of numbers.
2. Two texts with a similar meaning get similar numbers, and the search takes the nearest ones.
3. This is good for a question in everyday words.
4. But all twenty texts of Sam say almost the same: a payment came back.
5. The code is a very small part of each text, so it changes the numbers only a little.
6. That is why this search loses codes, names and order numbers.

### 6. Search for words

**Picture:** Three weights: R03 is heavy, payment is light, bank weighs almost nothing. The right text goes to place two.

1. The other search is older. It takes each word of the question, and looks for it in each text.
2. A rare word weighs more. R03 is in only one text, so it gets two point six.
3. Payment is in eight texts, so it gets only zero point nine.
4. Bank is in all twenty, so it gets almost nothing.
5. The name of this formula is BM25. It only counts words, so it needs no model.
6. For the question of the customer, the right text is now at place two.

### 7. Where each search is blind

**Picture:** A question with no code and the right text, with no word in common. Then the two searches side by side, with one place found and one empty.

1. But many customers do not write a code.
2. After a payment came back, one of them asks: did you cancel it yourselves?
3. The right text says: we asked the bank to send the payment back.
4. The two have no word in common, so the search for words does not find this text.
5. The search by meaning finds it, at place four.
6. Each search is blind where the other one can see, so Sam runs both.

### 8. Why not add the scores?

**Picture:** Two scores as blocks on two different rulers. The large one decides almost alone. Then the scores go away, and the places stay.

1. Each search also gives a score to each text, and the first idea is to add them.
2. The right text gets two point five from the words, and zero point seven from the meaning.
3. But these are two different scales, like meters and kilograms.
4. If you add them, the larger scale decides almost alone.
5. So the merge forgets the scores, and uses only the place in each list.

### 9. Merge by place

**Picture:** The rule with two places, and the values as blocks. Two small blocks together are higher than the one of a first place.

1. The rule is short: for each list, a text gets one divided by sixty plus its place.
2. So place two gives one divided by sixty-two, and place six gives one divided by sixty-six.
3. Together this is zero point zero three one.
4. A text that is first, but only on one list, gets about half of this.
5. So a good place on both lists wins against a first place on one.
6. The name is RRF, reciprocal rank fusion. Rank means place, and fusion means merge.

### 10. The right text gets in

**Picture:** The two tracks of the opening. The merge makes one track, the right text is at place three, and it goes through the gate.

1. Sam runs the question again, now with both searches.
2. The right text moves from place six to place three.
3. So it is one of the four texts that the model reads.
4. The model is the same, but now it knows the reason: the bank found no account with that number.

### 11. One query in Postgres

**Picture:** The SQL file in the editor with its three parts, the table with its two columns, and the result in the terminal.

1. Sam needs no new server, because his texts are already in a Postgres database.
2. Their numbers are there too, in a column of the extension pgvector.
3. One SQL query makes two lists: one with the text search of Postgres, and one with pgvector.
4. Then it joins the lists, and adds the two place values of each text.
5. But look out: the text search of Postgres does not give a rare word more weight.
6. For the real BM25, you add one more extension.

### 12. Forty questions

**Picture:** A table that fills with the counts of the test. Three towers at the end: words, meaning, merge.

1. One question proves little, so we tried forty.
2. Twenty had a code. Here the words were right twenty times, and the meaning only twelve times.
3. Twenty had everyday words. Here the words were right eleven times, the meaning fourteen times.
4. The merge was right thirty-three times of forty, and that is the best total.
5. But it does not win each time, so you must count with your own questions.

### 13. The test and the pull request

**Picture:** The test file in the editor, the terminal, and the pull request with the count before and after.

1. So Sam puts his questions into a test, each one with the text that must come.
2. The test counts how often this text is in the first four.
3. With only the search by meaning, the count was twenty-six.
4. With the merge, it is thirty-three. If a later change makes it lower, the test fails.
5. A teammate reads the pull request and says yes, and Sam closes the issue.

### 14. When you need both searches

**Picture:** A decision list that fills row by row: what your users write at the left, the search at the right.

1. When do you need hybrid search?
2. Your users write codes or names, and also everyday words? Then run both searches.
3. They only describe a problem in everyday words? Then search by meaning can be enough.
4. You look for one exact order in a table? Then use a normal database query.
5. And if all your texts fit into one prompt, you need no search at all.

### 15. Dos and don’ts

**Picture:** Two columns that fill row by row, four rules in each, each with its reason.

1. Do cut the question and the texts into words in the same way, or the words do not match.
2. Do take more than four texts from each list before the merge, for example twenty.
3. Do merge by place.
4. Do count again after each change, with real questions of your users.
5. Do not add the two scores, because their scales are different.
6. Do not change the number sixty first. Look at the two lists.
7. Do not think that the text search of Postgres is BM25.
8. And do not trust one good question.

### 16. The whole path, and your turn

**Picture:** The two tracks, the merge and the gate from near. Then a sheet with three tasks.

1. Look at the whole path one more time.
2. The question goes to two searches: one for the words, and one for the meaning.
3. The merge looks only at the places, and makes one list.
4. The first four texts go to the model.
5. Now write ten questions of your own users, five of them with a code or a name.
6. Run both searches, and note the place of the right text in each list.
7. Then merge the lists, and count again.

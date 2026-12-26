# Forget for real: storyboard

**Claim:** One fact has many copies, so a real delete finds each of them, makes derived data again, and proves it with a search in each place.

**The idea:** A customer asks a chat assistant to forget the old address. Zoe's code deletes one note, but the chat, the summary and a saved answer still have it. At home, the name of a flatmate stays on the letter box and on the cleaning plan in the same way. Zoe searches each table, cleans the sources, makes the summary again, leaves a mark, and tests it.

| Real thing | In the story |
|---|---|
| The old chat, a source | The list of the flatmates |
| The summary, made from the chat | The cleaning plan, made from the list |
| The fact in other words | Isabel is Bella on the plan |

## Where the comparison stops

1. Zoe knows who Bella is. The mark of the app finds only the same words, and step 11 says it.
2. The messages and the address are examples that we wrote. The messages to the bike shop and the summaries are real runs of qwen3.5:4b, ten for each way. The rows and the answers of the app are real output of memory/store.py of the lesson.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The address comes back |  | 43 s |
| 2 | The note is gone |  | 33 s |
| 3 | The name on the door |  | 25 s |
| 4 | First the list, then the plan |  | 32 s |
| 5 | One sentence, four places |  | 31 s |
| 6 | Search each table |  | 27 s |
| 7 | Two kinds of copies |  | 29 s |
| 8 | Why a search is not enough |  | 25 s |
| 9 | The function forget |  | 29 s |
| 10 | Three ways, ten tries each |  | 29 s |
| 11 | A mark stops the return |  | 40 s |
| 12 | The test looks into each place |  | 31 s |
| 13 | Rules for what stays |  | 28 s |
| 14 | When you need a real delete |  | 39 s |
| 15 | Dos and don'ts |  | 35 s |
| 16 | The whole picture, and your turn |  | 36 s |

Total: about 8:32.

### 1. The address comes back

**Picture:** A customer in a post office. On her phone, the assistant deletes the old address, and one week later it sends a message to the bike shop with this address in it. Behind the scene, only the saved note is gone, and three more copies are there. At the title, the real delete finds each copy and removes all of them.

1. A customer moved, so she asks the chat assistant in your app: please forget my old address.
2. The assistant answers: done, and your code really deletes the saved note.
3. One week later, the assistant sends a message to a bike shop for her, with the old address in it.
4. Now a stranger gets her bike, and she does not trust your app any more.
5. Behind the scenes, your app had made more copies of the address, and nobody looked there.
6. You need a real delete: it finds each copy of a fact, and removes all of them.
7. In this video, you find the four places of one fact, clean them, and prove it with a test.

### 2. The note is gone

**Picture:** The support ticket at the left. At the right the terminal: a search in the table facts finds zero rows. Below: what goes into the prompt, the summary with the old address, and ten of ten messages.

1. Zoe is the developer of this assistant, and she gets the support ticket.
2. She searches the address in the table with the notes, and she finds zero rows.
3. So her code worked, but the model still got the address.
4. The app also has a summary: a short text about the older messages of the customer.
5. With each new question, the app sends this summary to the model.
6. We tried this ten times, and all ten messages to the bike shop had the old address.

### 3. The name on the door

**Picture:** The entrance of the house. Zoe takes a name off the bell. A courier comes with a parcel. At the right the bell and the letter box with their names.

1. Zoe has the same problem at home.
2. She lives with two flatmates, Carl and Isabel, and last week Isabel moved out.
3. So Zoe took the name of Isabel off the bell.
4. But a courier comes with a parcel, and the name is still on the letter box.
5. The courier thinks that Isabel lives here, and leaves the parcel at the door.

### 4. First the list, then the plan

**Picture:** The kitchen with the list of the flatmates and the cleaning plan. The plan says Bella. The list gets clean, then a new plan comes from it. Then two pairs: list and old chat, plan and summary.

1. In the kitchen, Isabel is on the list of the flatmates, and also on the cleaning plan.
2. A search for Isabel does not find her on the plan, because the plan says Bella, her short name.
3. So Zoe takes her off the list first, and then she writes a new plan from the clean list.
4. In your app, the old chat is like the list, because it has the original words.
5. And the summary is like the plan, because it was made from the chat.

### 5. One sentence, four places

**Picture:** The sentence of the customer as a blue block. Copies go into four boxes of glass: old chat, notes, summary, saved answers.

1. Back in the app, how did one address get into so many places?
2. The customer typed it one time, and the message is in the table with the old chat.
3. The app found the address in this message, and it saved a note.
4. When the chat got long, the app made the summary from the older messages.
5. Later, she asked which address the app has, and the app saved this answer to be fast.
6. So one sentence became four copies.

### 6. Search each table

**Picture:** The terminal with one search in each of the four tables, real output: 0, 1, 1, 1.

1. Zoe does not guess, so she searches for the street in each table.
2. The notes: zero rows, because the note is gone.
3. The old chat: one row.
4. The summary: one row.
5. The saved answers: one row, so the app can say the address again without the model.
6. Now she has a list of all the places, and this list is the first half of the work.

### 7. Two kinds of copies

**Picture:** The four boxes in two rows: sources above, derived data below, with arrows down.

1. The four places are of two kinds.
2. The old chat and the note are sources: they hold what the customer said.
3. The summary and the saved answer are derived data: the app made them from the sources.
4. The kind tells you what to do.
5. In a source, take the fact out, and leave the rest.
6. Derived data you do not repair: you delete it, and make it again from the clean source.

### 8. Why a search is not enough

**Picture:** The words of the customer. Ten summaries as blocks: three with the exact words, seven with other words. After a search, seven still have the address.

1. Why not search for the address in the summary, and cut it out?
2. Because a model writes a fact in its own words.
3. The customer typed: twelve Mill Lane, above the old bakery.
4. We made ten summaries of such a chat, and only three had exactly these words.
5. So a search repairs three of them, and the other seven keep the old address.

### 9. The function forget

**Picture:** The function forget in the editor, five lines light up one after the other. Below the four boxes change at the same time.

1. Zoe writes one function that does the whole work, and its name is forget.
2. First, it deletes the note.
3. In the old chat, it writes the word forgotten in place of the address.
4. Each saved answer remembers which facts it used, so it deletes the ones with the address.
5. These changes are one transaction, so a crash cannot leave half of them.
6. At the end, it makes a new summary from the clean chat.

### 10. Three ways, ten tries each

**Picture:** Three rows with ten blocks: only the note 10 of 10, search 7 of 10, new summary 0 of 10. Then the question of the assistant.

1. Is this really better, or only more code?
2. We asked for the message to the bike shop, ten times for each way.
3. When only the note was deleted, all ten messages had the old address.
4. After a search for the exact words, it was still in seven.
5. With a new summary from the clean chat, it was in none.
6. Now the assistant does the right thing: it asks the customer for the address.

### 11. A mark stops the return

**Picture:** An old support ticket with the address wants to come back as a note. A gate with the hash stops it. A shorter form passes.

1. All copies are gone, but old data can bring the address back.
2. A support worker finds an old ticket, and saves the address as a new note.
3. So forget also leaves a mark, and its technical name is tombstone.
4. The mark does not hold the address, but only a hash: a long code that is computed from it.
5. The note from the ticket gives the same code, so the app refuses it.
6. But a shorter form of the address gives another code, and in our test the app saved it.
7. So bring each address into one fixed form before you save it or compute the code.

### 12. The test looks into each place

**Picture:** One test case from the file, then the terminal: 9 of 12, then 12 of 12.

1. How does Zoe prove that a fact is gone?
2. One good answer is no proof, because a copy can still wait in another table.
3. So each test case saves a fact, forgets it, and then searches all the saved text of this user.
4. The first version, which deleted only the note, passed only nine of the twelve cases.
5. The new version passes all twelve.
6. Zoe closes the ticket, and in her answer she names each place that she cleaned.

### 13. Rules for what stays

**Picture:** The table of facts with owner, source and end date. Four real answers of the store.

1. Other facts stay in the memory, and they need rules too.
2. A new address replaces the old one, so the model never sees two.
3. Each row has the ID of its user, so nobody gets the address of another customer.
4. A document that the model reads can never set a fact, only the customer can.
5. And each fact has an end date: here, one hundred and eighty days after the last mention.

### 14. When you need a real delete

**Picture:** Three places. Then three questions from top to bottom.

1. You meet this in each app that remembers people: a chat assistant, a support tool, an online shop.
2. Three questions tell you how much work it is.
3. Is the fact in only one table?
4. Then one delete is enough, but first check that no other table has it.
5. Do you make other data from it, such as a summary, a saved answer or a search index?
6. Then clean the source, and make the other data again.
7. Must you keep the data by law, such as a payment?
8. Then keep it outside the memory of the assistant, and tell the customer.

### 15. Dos and don'ts

**Picture:** Two columns.

1. Some habits make a delete real.
2. Write the list of all places before you write the function.
3. Clean the source first, and then make the rest again.
4. Put the changes into one transaction.
5. Remember the places outside your database: logs, a search index and backups.
6. Do not trust the reply of the assistant.
7. Do not repair a summary with search and replace.
8. Do not keep the deleted value in the mark.
9. And do not promise more than you delete: say how long a backup stays.

### 16. The whole picture, and your turn

**Picture:** The machine one more time with its four copies in front. They go one after the other, the mark stays. Then three steps.

1. Look at the whole picture one more time.
2. One fact has four copies: the note, the old chat, the summary and the saved answer.
3. You clean the sources, you make the derived data again, and a mark stops the return.
4. The test looks into each place, and only then the assistant may say: done.
5. Your turn: give your own app one invented fact, and let it forget the fact.
6. Then search for it in each table, in the logs and in the next prompt.
7. Write down each place where you still find it.

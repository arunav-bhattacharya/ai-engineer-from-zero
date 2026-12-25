# Forget for real: storyboard

**Claim:** One fact has many copies, so a real delete must find each of them.

**The idea:** Zoe tells her chat assistant to forget her old address. The app deletes one note, but a summary still has the address, so the assistant uses it again. She has the same problem at home: her flatmate Isabel moved out, but the name is still on the letter box, on the list in the kitchen and on the cleaning plan. So the app cleans the sources first, makes everything new that came from them, and leaves a mark that stops a return.

| Real thing | In the story |
|---|---|
| The saved note | The name on the bell |
| The saved answer | The name on the letter box |
| The old chat, a source | The list of the flatmates in the kitchen |
| The summary, made from the chat | The cleaning plan, made from the list |
| The fact in other words | Isabel is Bella on the plan |
| The tombstone, a mark that stops a return | The note for the landlord: Isabel moved out |

## Where the comparison stops

1. The landlord knows who Bella is. The mark of the app finds only the same words: in our run, the note with the short form "12 Mill Lane" was not refused. Step 17 says it.
2. All messages and addresses are examples that we wrote. The summaries and the messages to the bike shop are real runs of qwen3.5:4b, ten for each way. The store and its answers are memory/store.py of the lesson.
3. The app reads the summary only from the messages of the user, as the store of the lesson does.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Forgotten, but not gone | Software | 26 s |
| 2 | The note is gone | Software | 33 s |
| 3 | The parcels still come | 3D | 27 s |
| 4 | Nobody cleaned the kitchen | 3D | 27 s |
| 5 | One sentence, four places | Software | 31 s |
| 6 | The flat and the app | Both | 26 s |
| 7 | Two kinds of copies | Both | 30 s |
| 8 | Why a search is not enough | Both | 30 s |
| 9 | First the list, then the plan | 3D | 26 s |
| 10 | The same work in code | Software | 25 s |
| 11 | Now it must ask | Software | 25 s |
| 12 | The old list of the landlord | 3D | 27 s |
| 13 | A mark for a deleted fact | Software | 33 s |
| 14 | One fact, one value | Software | 30 s |
| 15 | Each user has own rows | Software | 31 s |
| 16 | Look into each place | Both | 29 s |
| 17 | Try it | Both | 32 s |

Total: about 8:07.

### 1. Forgotten, but not gone

**Picture:** Zoe beside the chat of her assistant. First her request and the answer. Then the message to the bike shop with the old address. At the right the bike shop message close up, and the question.

1. Zoe moved, so she writes to her chat assistant: please forget my old address.
2. The assistant answers that it forgot the address.
3. One week later, her bike is in a repair shop.
4. She asks for a short message: please bring my bike to my home on Friday.
5. The assistant writes the message, and it puts in the old address: twelve Mill Lane.
6. Why does it still know this address?

### 2. The note is gone

**Picture:** At the left the notes of the app: the address goes away. In the middle the summary with the address. At the right the model, and the count of ten messages.

1. The app of the assistant saves notes about Zoe, and one note was her address.
2. The code of the app deleted this note, so the first answer was correct.
3. But the app also has a summary: a short text about the older messages.
4. A model wrote it before Zoe moved, and the old address is in it.
5. With each new question, the app sends the notes and the summary to the model.
6. So the model read the old address again.
7. We tried this ten times, and all ten messages had the old address.

### 3. The parcels still come

**Picture:** The entrance of the house: the front door, the bells, the letter boxes. Zoe takes a name off the bell. A courier comes with a parcel. At the right the bell and the letter box close up.

1. Zoe has the same problem at home.
2. She lives with two flatmates, Carl and Isabel, and last week Isabel moved out.
3. So Zoe took the name of Isabel off the bell.
4. But a courier comes with a parcel, and the name is still on the letter box.
5. The courier thinks that Isabel lives here, and leaves the parcel at the door.
6. After three days, three parcels for Isabel are in the entrance.

### 4. Nobody cleaned the kitchen

**Picture:** The kitchen of the flat with a board. At the right the list of the flatmates and the cleaning plan close up. Then the claim.

1. In the kitchen, a list shows the names and phone numbers of the flatmates.
2. Beside it is the cleaning plan, with one name for each week.
3. This week it is Bella, because the friends of Isabel call her Bella.
4. But she moved out, so nobody cleaned the kitchen.
5. The name was in four places, and Zoe removed only one.
6. One fact has many copies, so a real delete must find each of them.

### 5. One sentence, four places

**Picture:** The sentence of Zoe at the left. It goes into the old chat, then into the notes, the summary and the saved answers. The four cards keep their places in the later steps.

1. Before an app can delete a fact, you must know all the places that it reaches.
2. Zoe typed her address one time, and this message is in the old chat.
3. The app found the address in the chat, and it saved a note.
4. Then it made the summary from the older messages.
5. Later, Zoe asked which address the app has.
6. The app saved this answer too, because a saved answer comes back at once.
7. We ran this on our computer, and one sentence became four copies.

### 6. The flat and the app

**Picture:** Four pairs in the same places. Each card of the app gets its object of the flat: the bell, the letter box, the list, the plan.

1. Now compare the four places of the app with the flat.
2. The note is like the bell, because it is the first place that you check.
3. The saved answer is like the letter box: it gives a name, and nobody opens the door.
4. The old chat is like the list of the flatmates, because it has the original words.
5. And the summary is like the cleaning plan, because somebody made it from the list.

### 7. Two kinds of copies

**Picture:** The four places in two rows. Above the sources, below what the app made from them, with arrows down. At the right what to do with each kind.

1. The four places are of two kinds.
2. The note and the old chat are sources: they have the words of Zoe.
3. The app made the summary from the old chat, and the saved answer from the note.
4. The name for this second kind is derived data.
5. The kind decides how you delete.
6. Take the fact out of each source, and then make the derived data again.
7. In the flat, Zoe corrects the list first, and then she writes a new plan.

### 8. Why a search is not enough

**Picture:** At the left Carl and the old plan: a search for Isabel finds nothing. At the right the exact words of Zoe and ten summaries: three with these words, seven with other words.

1. Carl wants to save time, and he only looks for Isabel in the old plan.
2. He does not find her, because the plan says Bella.
3. A model can do the same: it writes a fact in other words.
4. Zoe typed: twelve Mill Lane, above the old bakery.
5. We made ten summaries of her chat, and only three had exactly these words.
6. So we searched for these words, and we removed them.
7. The other seven summaries still had twelve Mill Lane.

### 9. First the list, then the plan

**Picture:** The kitchen with Zoe at the board. At the right the list with one name less. The old plan goes away, and the new plan comes from the list. Below the letter box with two names.

1. Zoe starts with the source, and she takes Isabel off the list.
2. Now the list has two names.
3. She throws the old plan away, and she does not correct it.
4. Then she writes a new plan from the clean list.
5. Bella cannot be in it, because the list does not have her.
6. Zoe also takes the name off the letter box, and the courier takes the next parcel back.

### 10. The same work in code

**Picture:** The function forget as short real code. At the right the four cards change at the same time: the note goes, the chat gets a marker, the answer goes, the summary is new.

1. In our app, one function does this work, and its name is forget.
2. First, it deletes the note.
3. In the old chat, it writes the word forgotten in place of the address.
4. It also deletes each saved answer that used the address.
5. These changes are one unit, so a crash cannot leave half of them.
6. At the end, the app makes the summary again, from the clean chat.

### 11. Now it must ask

**Picture:** The chat of the assistant with the same request. The assistant asks for the address. At the right three rows of ten squares: the old summary, the search, the new summary.

1. Zoe asks one more time for the message to the bike shop.
2. The assistant does not have the address, so it asks her for it.
3. We tried three ways, ten times each.
4. With the old summary, the old address was in all ten messages.
5. After a search for the exact words, it was in seven.
6. With a new summary from the clean chat, it was in none.

### 12. The old list of the landlord

**Picture:** The entrance of the house again, with the landlord. At the right his old list and a new name plate with Isabel. Then the note of Zoe on his list, and the plate with two names.

1. The flat is clean now, but the landlord has a list too.
2. In spring, he makes new name plates for all the bells.
3. His list is old, so the name of Isabel comes back to the door.
4. To prevent this, Zoe sends him a note: Isabel moved out.
5. He keeps the note with his list, and he checks it before he makes a plate.
6. Now the new plate has only two names.

### 13. A mark for a deleted fact

**Picture:** An old support ticket with the address. The mark of the app with a hash. The real answer of the app: refused.

1. An app has the same problem with old data.
2. A support worker finds an old ticket with the address, and saves it as a note.
3. So the forget function also leaves a mark, and its technical name is tombstone.
4. The mark does not show the address.
5. It has only a hash: a long code that the app computes from the address.
6. The note from the ticket gives the same code, so the app refuses it.
7. But when Zoe types the address again, the app removes the mark and saves the note.

### 14. One fact, one value

**Picture:** The row address in the notes. Three writers one after the other: Zoe, a support worker, a document. Each one with the real answer of the app. Below a line of 180 days.

1. Other facts stay in the memory, and they need rules.
2. Zoe gives a new address, and it replaces the one before, so the app never has two.
3. A support worker can add a missing fact, but cannot change the words of Zoe.
4. A document can change nothing, because its text is only data.
5. An old note can be wrong, so each note has an end date.
6. In our app, a note goes away after one hundred and eighty days, if Zoe does not repeat it.

### 15. Each user has own rows

**Picture:** A table of saved answers with a column for the user. Carl asks the same question and gets his own answer. Then the rows of Zoe go away. Below a prompt with a limit.

1. Carl uses the same app, and he asks the same question about his address.
2. If the app looks only at the question, he gets the saved answer of Zoe.
3. So each row has the ID of its user, and Carl gets: I have no note about that.
4. When Zoe closes her account, the app deletes each row with her ID.
5. The space for the memory in a prompt is limited too.
6. A message that does not fit stays out, and the app never cuts it in half.

### 16. Look into each place

**Picture:** Above Zoe and the four places of the flat with a tick on each one. Below the real output of the test: nine of twelve, then twelve of twelve.

1. How do you prove that a fact is gone?
2. One good answer is no proof, because a copy can still be there.
3. Zoe goes to the bell, the letter box, the list and the plan, and she reads each one.
4. A test does the same: it saves a fact, deletes it, and searches all the saved text.
5. We tested the first version, which deletes only the note, and three of twelve cases failed.
6. The complete version passed all twelve.

### 17. Try it

**Picture:** A list with things to do. At the right more places: logs, search index, backups. Then the short form of the address, which the app saved.

1. Give your own app one invented fact, and then delete it.
2. Search for it in the notes, the chat, the summaries and the saved answers.
3. A real app has more places: logs, a search index and backups.
4. Write down how long each place keeps its data.
5. Be careful with the mark: in our test, a shorter form of the address was not refused.
6. So save each fact in one fixed form, for example street and number.
7. One fact has many copies, so a real delete must find each of them.

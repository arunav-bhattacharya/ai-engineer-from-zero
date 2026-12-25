# A voice agent loop: storyboard

**Claim:** Let code read the numbers, read them back to the caller, and pay only after a clear yes.

**The idea:** Nora says eighty thirty-three, and the agent hears a perfect sentence with 8,033 dollars. In a loud kitchen, Rosa takes an order by phone, writes it down, reads it back, and waits for a yes. The agent does the same: code checks the records, reads the values back, and pays only after a clear yes.

| Real thing | In the story |
|---|---|
| The text of the call | The note of Rosa |
| The read-back of the agent | Rosa reads the note to the waiter |
| The code that pays | The cook, who starts only after the yes |
| A wrong amount that looks good | Table five, which is a real table |

## Where the comparison stops

1. Rosa hears doubt in a voice and asks again without a rule. The agent has only text, so the code needs a rule. Step 13 says it.
2. The waits, the cough and the history have no partner in the kitchen. Their steps are flat.
3. The voices of the tests are synthetic. Real callers can give other numbers.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One hundred times too much | Both | 22 s |
| 2 | One quick yes | Both | 11 s |
| 3 | An order by phone | 3D | 18 s |
| 4 | Speech at the two ends | Flat | 26 s |
| 5 | Code reads the numbers | Flat | 26 s |
| 6 | Four waits | Flat | 23 s |
| 7 | The first sentence at once | Flat | 23 s |
| 8 | A pause that is too short | Flat | 18 s |
| 9 | Three lines | Flat | 18 s |
| 10 | The short form | Flat | 17 s |
| 11 | Noise breaks the bill number | Flat | 27 s |
| 12 | The records find some errors | Both | 28 s |
| 13 | Table five or table nine | 3D | 30 s |
| 14 | Read it back | Flat | 18 s |
| 15 | The rules, measured | Flat | 16 s |
| 16 | A yes that comes too early | Both | 19 s |
| 17 | A cough or a word | Flat | 18 s |
| 18 | Only what she heard | Flat | 17 s |
| 19 | What to keep | Both | 24 s |
| 20 | Try it now | Flat | 9 s |

Total: about 6:46.

### 1. One hundred times too much

**Picture:** Nora with a phone in a street. Her bill of $80.33. The agent writes $8033.

1. Nora calls the voice agent of her bill app, and she wants to pay.
2. She owes eighty dollars and thirty-three cents.
3. She says it in the short way: eighty thirty-three.
4. The agent writes down a perfect sentence.
5. But the amount in it is eight thousand and thirty-three dollars.
6. That is one hundred times too much.

### 2. One quick yes

**Picture:** The wrong text, a yes, and the money that goes out. The question of the video.

1. One quick yes from Nora can pay it.
2. So how do you stop a wrong amount that looks right?
3. Keep that question in mind.

### 3. An order by phone

**Picture:** A kitchen with Rosa at the phone. The waiter calls. The note, the reading back, the yes, the two soups.

1. The kitchen of a restaurant has the same problem.
2. A waiter calls from the garden, and Rosa takes his order by phone.
3. She writes it down: two soups, table nine.
4. Then she reads the note back to him.
5. The cook starts only after his yes.

### 4. Speech at the two ends

**Picture:** Four stages from left to right, each with the real words of one turn.

1. How does a phone call reach the code that pays?
2. It arrives as text.
3. One turn has four stages.
4. Speech to text writes down what Nora says.
5. The model reads the text, and it picks a tool.
6. Your code checks the values, and it runs the tool.
7. Then text to speech reads the reply aloud.
8. So sound is only at the two ends.

### 5. Code reads the numbers

**Picture:** The model picks the job. The code reads the values. 911 becomes 9111. The table of 96 texts.

1. One rule matters most.
2. The model decides what Nora wants, but it does not decide the numbers.
3. Your code reads the amount and the bill from the text.
4. In one test, the model changed a bill number from three digits to four.
5. We sent ninety-six recorded texts through this loop, and no payment had a wrong value.
6. The tools and the checks see only text, so test them as text.

### 6. Four waits

**Picture:** A time line with the real seconds of one turn: pause, hear, model, speak.

1. Nora stops speaking.
2. Then she hears nothing for a moment.
3. Why?
4. Four waits come one after another.
5. The agent waits for silence, to know that she is done.
6. In the lab, that is zero point eight seconds.
7. Then it writes her words down.
8. Then the model answers.
9. Then the voice is made.

### 7. The first sentence at once

**Picture:** Two time lines for one long answer: 3.95 and 2.62 seconds. The gap between two persons.

1. For a long answer, all of this took almost four seconds on our test Mac.
2. Between two persons, the gap is about a fifth of a second.
3. One change helps a lot.
4. Do not wait for the full answer.
5. Speak the first sentence, while the model writes the next one.
6. The wait went down to two point six seconds.

### 8. A pause that is too short

**Picture:** The sound of a caller who stops to think. After 500 ms the agent cuts the caller off.

1. You can also make the first pause shorter, but this has a price.
2. A caller who stops to think is cut off.
3. In our test, the agent heard only: I want to pay.
4. The caller waits for the first sentence, and not for the last one.

### 9. Three lines

**Picture:** A quiet room, a phone line and a loud street, each with its sound. A pause for a guess.

1. Now the wrong amount.
2. We tested payment requests with synthetic voices.
3. The calls came from a quiet room, a phone line and a loud street.
4. Pause, and make a guess.
5. What breaks the amount: the noise, or the way that the caller says it?

### 10. The short form

**Picture:** 96 right squares for the long form. 29 wrong squares of 48 for the short form.

1. It is the way that the caller says it.
2. The long form, with the words dollars and cents, was right each time, also on the loud street.
3. The short form failed in twenty-nine of forty-eight tests.
4. Nothing in the sound says where the cents begin.

### 11. Noise breaks the bill number

**Picture:** The digits 1861 become 1A61: the code sees it. $8033 looks good: this one is dangerous.

1. The bill number is different.
2. Noise breaks it, because each digit is a short word, and no other word helps.
3. Some errors are safe.
4. If a bill number has a letter in it, your code sees that and asks again.
5. The dangerous error is a value that looks good, such as eight thousand dollars.
6. So make the rules strict.
7. A strict form turns many wrong values into a question.

### 12. The records find some errors

**Picture:** The bill of Nora stops $8033. Sam says $40.97, the text says $14.97, and it passes.

1. Who finds a wrong amount that looks good?
2. First, the records.
3. Nora's bill is only eighty dollars, so eight thousand cannot be right.
4. The code asks her again, and she loses no money.
5. But the records do not find everything.
6. Sam wants to pay forty dollars and ninety-seven cents.
7. The text says fourteen ninety-seven.
8. That is less than the bill, so it looks possible.
9. Only Sam can hear this error.

### 13. Table five or table nine

**Picture:** The kitchen again. The note says table 5. The waiter hears it and says no.

1. Rosa has the same problem in her kitchen.
2. The waiter says table nine, but she writes down table five.
3. Table five is a real table, so the note looks right.
4. Only the waiter can find this error, so she reads the note back to him.
5. The note is like the text, and the cook is like the code that pays.
6. Rosa can also hear doubt in a voice.
7. Your agent has only the text, so your code needs a clear rule.

### 14. Read it back

**Picture:** The code writes the read-back from the values that it pays. A new value needs a new yes.

1. So the agent reads the values back, and it waits for a yes.
2. Your code writes this sentence, from the same values that it will pay.
3. If the model writes it, it can say one amount and send another.
4. A corrected amount needs a new yes.

### 15. The rules, measured

**Picture:** Bars for 144 requests: 91, 6 and 47, then 126, 0 and 18.

1. We compared the rules on one hundred and forty-four recorded requests.
2. With no check, six payments were wrong.
3. With both checks, none were wrong, and more payments were complete.
4. A reply that is not a clear yes is a no.

### 16. A yes that comes too early

**Picture:** Nora and a read-back in three phrases. Her yes comes before the bill number.

1. The agent reads Nora's payment back.
2. She says yes in the middle, before she hears the bill number.
3. Does that yes count?
4. It does not.
5. She said yes to something that she did not hear.
6. So the agent reads the values again, and it waits.

### 17. A cough or a word

**Picture:** Two sounds and a line at 200 ms: a cough of 160 ms, and the words: no, wait.

1. The agent must also stop when a person speaks.
2. But a cough is also a sound.
3. In the lab, the agent stops after two hundred milliseconds of sound.
4. The cough is shorter, so the agent goes on.
5. The words "no, wait" are longer, so it stops.

### 18. Only what she heard

**Picture:** The history of the model: one phrase stays, two phrases go out.

1. The model also keeps a history of the call.
2. If Nora heard only one of three phrases, keep only that one in it.
3. If not, the model thinks that she knows the rest.
4. A yes belongs to the values that the caller heard.

### 19. What to keep

**Picture:** The kitchen, and five results, one line each.

1. How do you stop a wrong amount that looks right?
2. Your code checks the records, reads the values back, and waits for a clear yes.
3. Let code read the numbers, and never the model.
4. Speak the first sentence early.
5. Ask again when a value does not fit the strict form.
6. And count a yes only for the words that the caller heard.

### 20. Try it now

**Picture:** The lab: the typed caller, and the last line with the paid bill.

1. Now go to the lab on the page.
2. Be the caller with a keyboard, and try to pay without a clear yes.

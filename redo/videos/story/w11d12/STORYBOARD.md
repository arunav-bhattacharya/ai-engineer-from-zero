# A voice agent loop: storyboard

**Claim:** Let code read the numbers from the text, check them with your records, read them back, and pay only after a clear yes.

**The idea:** Nora says eighty thirty-three to a voice agent, and the text says 8,033 dollars. Kate, the developer of the agent, tests it with 144 recorded requests, finds out why numbers go wrong, and adds two checks: the records and the read-back. The comparison comes one time, near the start: Rosa takes an order by phone in a loud kitchen, and she reads the note back.

| Real thing | In the story |
|---|---|
| The text of the call | The note of Rosa |
| The read-back of the agent | Rosa reads the note back |
| The code that pays | The cook, who waits for the yes |
| A wrong amount that looks good | Table five, which is a real table |

## Where the comparison stops

1. Rosa hears doubt in a voice and asks again without a rule. The agent has only text. Step 4 says it.
2. The voices of the tests are computer voices. Real callers can give other numbers.
3. The times are from one Mac, with a small speech model and qwen3.5:4b.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One hundred times too much |  | 39 s |
| 2 | Forty-eight test calls |  | 27 s |
| 3 | An order in a loud kitchen |  | 24 s |
| 4 | The same order for a payment |  | 24 s |
| 5 | Speech at the two ends |  | 31 s |
| 6 | Code reads the numbers |  | 33 s |
| 7 | Why the amount goes wrong |  | 24 s |
| 8 | Why the bill number goes wrong |  | 28 s |
| 9 | First check: the records |  | 26 s |
| 10 | Second check: the caller |  | 29 s |
| 11 | The full job: measure the rules |  | 29 s |
| 12 | The wait after her last word |  | 28 s |
| 13 | A yes that comes too early |  | 27 s |
| 14 | When do you build one? |  | 28 s |
| 15 | Dos and don’ts |  | 36 s |
| 16 | The whole picture, and your turn |  | 24 s |

Total: about 7:38.

### 1. One hundred times too much

**Picture:** Nora with her phone. Her words go as sound into a large block, the voice agent, and a clean text comes out. Next to it, a small tower for 80 dollars grows to a tower for 8,033 dollars. Then the name of the topic.

1. Nora calls the voice agent of your bill app, because she wants to pay a bill.
2. She says: eighty thirty-three. She means eighty dollars and thirty-three cents.
3. The agent writes down a clean sentence, and it looks perfect.
4. But the amount in it is eight thousand and thirty-three dollars.
5. That is one hundred times too much, and one quick yes from Nora can pay it.
6. This is the risk of a voice agent, an agent that hears a person and speaks the answer.
7. In this video, you see how it works, why numbers go wrong, and how to stop a wrong payment.

### 2. Forty-eight test calls

**Picture:** Kate, the terminal with the test of 48 requests on three lines, and the number of wrong payments.

1. Kate is the developer of this agent, and she must know how often this happens.
2. So she tests it with forty-eight payment requests, spoken by computer voices.
3. Each request goes over three lines: a quiet room, a phone line, and a loud street.
4. These are one hundred forty-four calls. If the code pays at once, six payments are wrong.
5. And no error message tells her, because each text looks fine.

### 3. An order in a loud kitchen

**Picture:** The kitchen of a restaurant. Rosa takes an order by phone, writes a note, and reads it back. The cook waits for the yes.

1. A restaurant has the same problem. A waiter calls from the garden, and the kitchen is loud.
2. Rosa writes the order down: two soups, table five.
3. Table five is a real table, so the note looks right. But the waiter said table nine.
4. So she reads the note back to him. He says: no, table nine. The cook starts only after his yes.

### 4. The same order for a payment

**Picture:** Four pairs: the note, the text; the list of tables, the records; the read-back; the cook, the code that pays. One line for the difference.

1. The note is the text that the agent writes, and the cook is the code that pays.
2. Rosa reads the note back, and your agent reads the amount and the bill back.
3. One thing is different: Rosa hears doubt in a voice, and she asks again without a rule.
4. Your agent has only the text, so your code needs a clear rule.

### 5. Speech at the two ends

**Picture:** Four solid blocks in a row: speech to text, the model, your code, text to speech. Sound at the two ends, text in the middle.

1. How does the call of Nora reach the code that pays?
2. First, a speech model changes the sound into text. This stage is speech to text.
3. Then the model reads the text, and it picks a tool.
4. Your code checks the values, and it runs the tool.
5. At the end, another model reads the answer aloud. This is text to speech.
6. So sound is only at the two ends, and Kate can test the middle with a keyboard.

### 6. Code reads the numbers

**Picture:** Two ways for a number: through the model, where it can change, and from the text into the code.

1. Who takes the amount out of the text, the model or your code?
2. A model can change a number. In one test, it read bill nine one one and added a fourth digit.
3. So the model only says what Nora wants: she wants to pay.
4. The code reads the amount and the bill from the text itself.
5. It also needs a strict form: a bill has four digits, and nothing else is a bill.
6. So a number with three digits becomes a question, and not a payment.

### 7. Why the amount goes wrong

**Picture:** Two forms of the same amount as bars: the long form and the short form.

1. Why did the agent write eight thousand? For the amount, noise is not the reason.
2. The long form, with the words dollars and cents, was right in each of ninety-six tests.
3. The short form failed in twenty-nine of forty-eight, and seven times it gave a wrong amount.
4. Nothing in the sound says where the cents begin, so the speech model must guess.

### 8. Why the bill number goes wrong

**Picture:** Three lines as bars: quiet room, phone line, loud street. One safe error and one dangerous error.

1. The bill number has another problem: noise.
2. In a quiet room, forty-six of forty-eight bill numbers were right. On a loud street, only thirty.
3. Each digit is a short word, and no other word helps the speech model.
4. Some errors are safe: a bill number with a letter in it is easy to see.
5. The dangerous error is always a number that looks good, and a strict form does not see it.

### 9. First check: the records

**Picture:** A gate with the records. The amount of Nora stops, and the amount of Sam goes through.

1. What can stop a wrong amount that looks good? First, your own records.
2. The open bill of Nora is eighty thirty-three, so eight thousand cannot be right.
3. The code does not pay. It asks: how much do you want to pay?
4. Another customer, Sam, says: forty ninety-seven. But the text says fourteen ninety-seven.
5. This is less than his bill, so the records find no fault.

### 10. Second check: the caller

**Picture:** The second gate, the read-back. Sam hears the wrong amount and says no. Then the right one, and a clear yes.

1. Only Sam knows the right amount, so the agent reads the values back to him.
2. You want to pay fourteen dollars and ninety-seven cents. Sam says: no.
3. He says the amount again, in the long form, and the agent reads the new value back.
4. Now he says: yes, that is right. Only this clear yes starts the payment.
5. The code writes this sentence from the values that it will pay, and not the model.

### 11. The full job: measure the rules

**Picture:** The terminal with three rules and their results, and the three results as bars.

1. Do the two checks really help? Kate runs the same calls with three rules.
2. Pay at once: ninety-one are right, six are wrong, and the others have no clear number.
3. Check the records: in these calls none is wrong, but fifty-three go to a person.
4. Check the records and read back: none is wrong, and one hundred twenty-six are right.
5. The price is time, because a call now has two or three turns, and not one.

### 12. The wait after her last word

**Picture:** Four waits as blocks in a row, then the same answer sentence by sentence.

1. Now Nora asks for a longer answer, and she hears nothing for almost four seconds. Why?
2. The agent waits for silence, to know that she is done.
3. Then it writes her words down, the model answers, and the voice is made.
4. One change helps: speak the first sentence while the model writes the next one.
5. In the test of Kate, the wait goes down from about four seconds to two point six.

### 13. A yes that comes too early

**Picture:** The read-back in three phrases. Nora says yes after the first one, before the bill number.

1. Next time, Nora does not wait: she says yes in the middle of the sentence, before the bill.
2. Does this yes count? No, because she did not hear the bill.
3. So the code remembers which parts of the sentence she really heard.
4. The agent reads the values again, and then her yes counts.
5. It also stops its own voice when she speaks. But a short cough does not stop it.

### 14. When do you build one?

**Picture:** Three questions with their answers.

1. When is a voice agent a good idea? Kate asks three questions.
2. Can the caller look at a screen? Then a normal page is safer and faster.
3. Must the caller give a long number, such as a card number? Then let them press the keys.
4. Are the hands or the eyes busy, or has the caller no screen? Then a voice agent helps.
5. Start with questions that change nothing, and add payments later.

### 15. Dos and don’ts

**Picture:** Two columns, each line with its reason.

1. Follow a few rules when your agent hears numbers.
2. Ask for the long form, because the short form hides the cents.
3. Give the caller the words for the yes, because a short yes gets lost in noise.
4. Give the call to a person after a few tries, because more tries only cost patience.
5. Do not let the model write the read-back, because it can say one amount and send another one.
6. Do not take silence or a strange word as a yes.
7. And do not keep an old yes when a value changes.

### 16. The whole picture, and your turn

**Picture:** Sound, text, records, the read-back and the payment as a chain. Then one thing to do.

1. Look at the whole picture one more time.
2. Sound becomes text, and the code reads the numbers from it.
3. The records stop what cannot be right, and the caller stops the rest.
4. Only a clear yes, for values that the caller heard, starts the payment.
5. Now be the caller with a keyboard, and try to pay without a clear yes.

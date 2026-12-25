# Prompts and context in one picture: storyboard

**Claim:** Brief the model like a new colleague, send only what helps, and check the values of each reply.

**The idea:** The support bot of Pay River promises Kate a refund that does not exist, because its prompt has only one line. A new colleague at a service desk makes the same mistake when nobody tells her the rules. The briefing, the papers on her desk and the form that she fills in are the prompt, the context window and the schema.

| Real thing | In the story |
|---|---|
| The model | The new colleague |
| The prompt | The briefing of her boss |
| The context window | The papers on her desk |
| An old copy of the policy | The old price list in the pile |
| The JSON schema | The paper form |
| The check in code | The bill number is looked up |

## Where the comparison stops

1. A person remembers yesterday. The model does not, and step 7 says it.
2. The fees and the token counts are the examples of the page.
3. A provider that allows only fitting tokens has no partner at the desk; step 15 shows it flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A refund that does not exist | Flat | 30 s |
| 2 | A prompt of one line | Flat | 14 s |
| 3 | A new colleague, no rules | 3D | 24 s |
| 4 | Give a briefing | Both | 18 s |
| 5 | Each rule has a reason | Flat | 22 s |
| 6 | One window for all the text | Flat | 18 s |
| 7 | The papers on her desk | 3D | 23 s |
| 8 | How large is the question? | Flat | 18 s |
| 9 | The question goes last | Flat | 30 s |
| 10 | Forty sections to be safe | Flat | 14 s |
| 11 | Longer input, more mistakes | Flat | 21 s |
| 12 | A pile of old papers | 3D | 25 s |
| 13 | Send only what helps | Flat | 17 s |
| 14 | Now code reads the reply | Flat | 27 s |
| 15 | A schema for the reply | Flat | 28 s |
| 16 | A form with boxes | 3D | 19 s |
| 17 | Perfect shape, wrong value | Flat | 22 s |
| 18 | Your code checks the values | Flat | 18 s |
| 19 | Four things to remember | Both | 31 s |

Total: about 7:00.

### 1. A refund that does not exist

**Picture:** Kate with a phone, the chat of the support bot, the late fee, the false promise. At the right: no rule for a refund.

1. Kate pays her bills with a company named Pay River, and she asks its support bot about a late fee.
2. The bot says sorry, and it promises her a refund.
3. But the company has no such refund.
4. The bot worked well in every demo, and it got the question of Kate correctly.
5. The app showed no error.
6. So why did it promise something that does not exist, and what must your code send to prevent that?
7. Keep that question in mind.

### 2. A prompt of one line

**Picture:** The one-line prompt goes to the model. The empty places of the rules, filled with guesses.

1. A teammate wrote the prompt of this bot in one line: answer customer questions.
2. A prompt is the text that you send to the model.
3. This one did not give the rules, so the model guessed them.

### 3. A new colleague, no rules

**Picture:** A service desk. The new colleague, her boss with one sentence, a customer, the promise.

1. A person can make the same mistake.
2. A new colleague starts today at the service desk of a company.
3. Her boss says only: answer the customers.
4. A man comes in, and he asks why he must pay a late fee.
5. She wants to help him, but nobody told her the rules.
6. So she is friendly, and she promises him the money back.

### 4. Give a briefing

**Picture:** The colleague at her desk. At the right the briefing grows, one row for each part.

1. Treat the model like a new colleague who is smart, and who knows nothing about your company.
2. Give a briefing.
3. Say who the model acts as, what the task is, which rules apply, and what form the answer has.
4. Then add an example, and the data for this call.

### 5. Each rule has a reason

**Picture:** Two rules side by side: a bare one covers one case, one with a reason covers more. A colleague reads the prompt.

1. Give each rule its reason.
2. "Do not promise refunds" covers refunds and nothing else.
3. "Answer only from the policy, because fees change" also helps in cases that you did not list.
4. Then show the prompt to a colleague who does not know the task.
5. Each question of that person is a place where the model must guess.

### 6. One window for all the text

**Picture:** At the left what the model does not see. At the right the context window with its text, and the tokens.

1. The model sees only what your code sends in one call.
2. It does not see your app, your database or an earlier chat.
3. All the text of the call stands in one place, the context window.
4. Its size is counted in tokens, which are small pieces of text.

### 7. The papers on her desk

**Picture:** The service desk. Each paper on the desk is a part of the window. The cupboard. Then the difference: memory.

1. Compare it with the service desk.
2. The colleague answers from her papers: the briefing, the policy and the letter of the customer.
3. A paper in the cupboard does not help her.
4. But one thing is different.
5. She remembers her talks from yesterday, and the model does not.
6. So your code puts all the papers on the desk again, for every call.

### 8. How large is the question?

**Picture:** The parts of the call stand one below the other, with bars on one scale. The place of the question stays open.

1. Take the call for Kate, with example sizes.
2. It holds the briefing, three sections of the policy, the chat so far and her question.
3. Together, that is about two thousand seven hundred tokens.
4. Pause, and make a guess.
5. How many of them are the question?

### 9. The question goes last

**Picture:** The same parts in one long bar: the question is a thin line at the end. The order, and its two reasons.

1. About ten.
2. That is under one percent.
3. Your code chose all the rest, so your code decides most of the answer.
4. The order matters too.
5. Put the parts that never change first, and the question last.
6. Anthropic reports better answers when the question stands after long documents.
7. The fixed start is also cheaper, because a provider can use its work on that start again.
8. If a fact is not in the window, it does not exist for the model.

### 10. Forty sections to be safe

**Picture:** Forty small pages fill the window. The answer gets worse.

1. After the false refund, your team wants to be safe.
2. So the code now sends all forty sections of the fee policy.
3. The right rule is surely in the text, and still the answer can get worse.

### 11. Longer input, more mistakes

**Picture:** Two reasons: the length, and two fees that do not agree. Kate gets two answers.

1. One reason is the length.
2. A test of eighteen models found more mistakes as the input grew, even on simple tasks.
3. Another reason is a conflict.
4. An old copy of the policy says thirty-five dollars, and the new rule says twenty-five.
5. The model cannot tell which one is current, so Kate can get two different fees.

### 12. A pile of old papers

**Picture:** The service desk with a high pile. The old price list. The boss takes the pile away and leaves one page.

1. At the service desk, this is a pile of forty papers.
2. The colleague reads and reads, and the customer waits.
3. Between the new papers, she finds an old price list.
4. Now she has two fees, and she cannot see which one is right.
5. Then her boss takes the pile away, and he leaves only one page.
6. With this page, she gives the right fee in one minute.

### 13. Send only what helps

**Picture:** Forty sections become one. The answer is right. The size of the call before and after.

1. Each token also costs money and time, on every call.
2. The question of Kate needs only section forty.
3. So the code sends that one section, and the answer is right again.
4. Send the text that helps with this question, and leave the rest out.

### 14. Now code reads the reply

**Picture:** The message of Kate becomes three fields for the billing team. Then replies with a missing or a renamed field.

1. Next, the bot sorts the message of Kate for the billing team.
2. Now your code reads the reply, and not a person.
3. It needs a label, a bill number and an amount.
4. You can ask for JSON in the prompt, and that works most of the time.
5. But sometimes the reply leaves out a field, or gives it a different name.
6. If this happens one time in fifty, it happens many times a day.

### 15. A schema for the reply

**Picture:** The schema beside the reply, line by line. The check, three tries, a person.

1. So send a schema with the request.
2. A schema describes the exact shape of the reply: the name of each field, and its type.
3. The model can then write only text that fits this shape.
4. Your code still checks each reply against the same schema.
5. If a reply is wrong, the code asks again, three times at most.
6. Then a person takes the case.
7. The schema is a contract between the model and your code.

### 16. A form with boxes

**Picture:** The service desk and the form. Each box is a field. One box has a wrong number.

1. At the service desk, a schema is a paper form.
2. It has one box for the reason, one for the bill number, and one for the amount.
3. The colleague fills in each box, and the billing team finds everything in its place.
4. But a full box can still hold a wrong number.

### 17. Perfect shape, wrong value

**Picture:** The reply with green ticks for the shape. The list of bills does not have this number.

1. Now a reply comes back, and each field has the right name and the right type.
2. Can your code trust it?
3. Not yet.
4. The reply gives a bill number, but no bill with that number exists.
5. The shape is perfect, and the value is wrong.
6. A schema cannot see this, because it knows only the shape.

### 18. Your code checks the values

**Picture:** Two checks in code before the action. Then the two jobs side by side.

1. So your code does one more check before it acts.
2. Does this bill exist?
3. Is the amount above zero?
4. These are normal checks, and you know them from other code.
5. A schema checks the shape.
6. Your code checks the values.

### 19. Four things to remember

**Picture:** Kate, and the list of four things. Then the two runs to compare.

1. The bot promised a refund because its prompt had one line, and no rules.
2. The model filled the gaps with guesses.
3. So write the prompt like a briefing, with a reason for each rule.
4. Send only the text that helps with this question.
5. Ask for a reply in a fixed shape, and then check the values in your own code.
6. Now go to the page, and run the bot with the one-line prompt.
7. Then give it the full briefing, and compare the two answers.

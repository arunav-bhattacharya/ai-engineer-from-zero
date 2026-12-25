# Prompts and context in one picture: storyboard

**Claim:** Brief the model like a new colleague, send only the text that helps, and check the values of each reply in your code.

**The idea:** The support bot of Pay River asks a customer which company he means, because its prompt has only one line. The service desk comes one time: a new colleague without rules is no help either, and a briefing, one page and a form repair it. After that, the story is only the work of Kate, a developer: she writes the prompt, chooses the text of the call, sends a schema and checks the values.

| Real thing | In the story |
|---|---|
| The model | The new colleague |
| The system prompt | The briefing of her boss |
| The context window | The papers on her desk |
| The JSON schema | The paper form |
| The check in the code | The boss looks up the bill number |

## Where the comparison stops

1. The service desk is in steps 3 to 5. All other steps show software.
2. A person remembers yesterday, and the model does not: step 8.
3. Pay River, its policy and its bills are invented for the course. The counts and answers are real runs of qwen3.5:4b on our computer. The issue and the token sizes of step 10 are examples.
4. How a provider allows only fitting tokens is on the page, in Go deeper.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The bot that knows nothing |  | 40 s |
| 2 | The bot does not know us |  | 20 s |
| 3 | One line in the repository |  | 27 s |
| 4 | A new colleague, no rules |  | 24 s |
| 5 | A briefing, one page, a form |  | 30 s |
| 6 | The same in the app |  | 32 s |
| 7 | Write the briefing |  | 35 s |
| 8 | Give each rule its reason |  | 32 s |
| 9 | Everything that the model sees |  | 31 s |
| 10 | One fact is missing |  | 31 s |
| 11 | How large is the question? |  | 29 s |
| 12 | More text can be worse |  | 29 s |
| 13 | Send only what helps |  | 26 s |
| 14 | Now your code reads the reply |  | 32 s |
| 15 | Send a schema with the request |  | 34 s |
| 16 | A right form, a wrong bill |  | 29 s |
| 17 | Which part do you need? |  | 33 s |
| 18 | Dos and don’ts |  | 42 s |
| 19 | The whole picture, and your turn |  | 30 s |

Total: about 9:46.

### 1. The bot that knows nothing

**Picture:** A customer with a phone, and a solid letter box with a small window. Only one short note is in the window. The name, the rules and the fees of the company fly to the slot, hit the closed flap and fall to the floor. Then the flap opens, and they go in.

1. A customer asks the support bot of your company: why must I pay a late fee?
2. An AI model writes the answers, and it asks back: which company do you mean?
3. It is the bot of your company, but nobody told it the name, the rules or the fees.
4. All of this is in your files, but none of it got to the model, and no error came.
5. So the customer gets no help, and your team gets one more angry call.
6. A model knows only what you send: the context. The instructions in it are the prompt.
7. In this video, you learn what to write, which facts to send, and how to check each reply.

### 2. The bot does not know us

**Picture:** An issue on GitHub: the support bot is no help. Beside it the chat, in which the bot asks for the name of the company, and the log with no error.

1. Kate is a developer at Pay River, a company where people pay their bills in an app.
2. This morning, this problem waits for her as an issue on GitHub.
3. Kate looks into the log of the app, and she finds no error.
4. So she must see which words the app sends to the model.

### 3. One line in the repository

**Picture:** The editor with the prompt file: one line. Then a terminal with twenty answers to the same question.

1. Kate opens the code and searches for the prompt, the text that the app sends to the model.
2. A teammate wrote it in one line: answer customer questions.
3. It says nothing about the rules of the company.
4. Kate asks a small model the same question twenty times, with only this line.
5. Not one answer names the late fee, and six answers ask which company it is.
6. The model cannot know it, because nobody told it.

### 4. A new colleague, no rules

**Picture:** 3D: a service desk. The new colleague, her boss with one sentence, a customer, and an answer that helps nobody.

1. A person can make the same mistake.
2. A new colleague starts today at the service desk of a company.
3. Her boss says only: answer the customers.
4. A man comes in, and he asks why he must pay a late fee.
5. She wants to help him, but nobody told her the rules.
6. So she says: please ask the company that sent you the bill.

### 5. A briefing, one page, a form

**Picture:** 3D: the same desk, the next morning. The boss brings a briefing, one page with the fees and a form.

1. The next morning, her boss does it better, and he gives her three things.
2. The first is a briefing: what her job is, and which rules she must follow.
3. The second is one page with the current fees.
4. The third is a form, with boxes for the reason, the bill number and the amount.
5. Now she gives the right fee, and the billing team can read her form.
6. Her boss still looks up each bill number, because a full box can hold a wrong number.

### 6. The same in the app

**Picture:** A table that fills row by row: colleague and model, briefing and system prompt, papers and context window, form and schema, look-up and check.

1. The support bot needs the same things, so give each part its place.
2. The colleague is the model.
3. The briefing is the system prompt: the fixed instructions at the top of each call.
4. The papers on her desk are the context window: all the text that the model sees in one call.
5. The form is a schema: it says which fields the reply must have.
6. And the boss who looks up the number is a check in your code.
7. From here on, look only at the app.

### 7. Write the briefing

**Picture:** The editor: the old line goes out in red, and the new system prompt comes in, part by part.

1. Kate takes out the one line and writes a system prompt with four parts.
2. The first part is the role: you answer customers of Pay River.
3. The second part is the task: two sentences, so that the customer knows what to do next.
4. The third part is the rules: answer only from the policy, because fees change.
5. The policy is a long text with all rules and fees of the company, in forty sections.
6. And if the policy has no answer, say so, and offer a person.
7. The fourth part is the format: plain text, and no lists.

### 8. Give each rule its reason

**Picture:** Two columns: a rule without a reason covers one case, a rule with its reason covers three. Then the twenty runs with the new prompt.

1. Look at the rule about the policy again, because it has a reason in it.
2. A short rule, do not promise refunds, covers refunds and nothing else.
3. The rule of Kate has a reason, so it also helps with payment dates, which she did not list.
4. She sends this prompt with the section about the late fee, and asks the same question again.
5. Now all twenty answers name the right fee, twenty-five dollars.
6. The change is only text, but it changes what the bot does, so Kate opens a pull request.

### 9. Everything that the model sees

**Picture:** At the left your code with the pieces. At the right the context window, which fills from top to bottom. The database and the old chat stay outside.

1. The model sees only the text that your code sends in this call.
2. It does not see the database, and it does not remember an earlier chat.
3. So your code puts all of it into the context window, each time again.
4. First the system prompt, and then the parts of the policy that this question needs.
5. Then the chat so far, and the new question of the customer at the end.
6. If a fact is not in this text, it does not exist for the model.

### 10. One fact is missing

**Picture:** The section of the policy at the left, one sentence. At the right twenty answers: more than half say no refund. Then one more sentence on the page, and twenty answers with the rule.

1. The fee is right in all twenty answers, but Kate finds a new problem in them.
2. More than half of them say that the policy allows no refund.
3. But this section says nothing about refunds, so the model filled the gap with its own words.
4. Kate asks the support team, and adds their rule to the section: one refund each year.
5. She asks twenty times again, and now all twenty answers give this rule.
6. So look for a missing fact first, before you write a longer prompt.

### 11. How large is the question?

**Picture:** The parts of one call with bars on one scale. The place of the question stays open until the answer.

1. Take one call with example sizes, in tokens, which are small pieces of text.
2. The system prompt has six hundred, the policy fifteen hundred, and the chat six hundred.
3. Pause, and make a guess: how many tokens is the question?
4. About ten, and that is less than one percent.
5. All the rest comes from your code, so the answer depends most on what your code sends.
6. To choose this text well is a skill, and its name is context engineering.

### 12. More text can be worse

**Picture:** Forty sections go into the window. An old line with a second fee stands between them. The twenty answers with two fees.

1. To be safe, a teammate wants to send all forty sections of the policy in each call.
2. Each token costs money and time, but that is not the only problem.
3. One old section says that the late fee is thirty-five dollars, and the new one says twenty-five.
4. Kate tests this too: twenty times the same question, with both fees in the text.
5. Nineteen answers say twenty-five, and one answer says thirty-five.
6. And no answer says that the policy has two different fees.

### 13. Send only what helps

**Picture:** Forty sections become one. The size before and after, and the right answer.

1. The question about the late fee needs only section forty.
2. So the code sends this one section, and leaves out the other thirty-nine.
3. Now the policy in the call is forty times smaller.
4. Kate asks ten times with only this section, and all ten answers are right.
5. Kate picked this section by hand.
6. With thousands of pages, a search must find it, and the lesson RAG in one picture shows that.

### 14. Now your code reads the reply

**Picture:** A ticket goes in. Three replies with different field names come out, and the code of the billing team stops.

1. The bot gets a second job: it sorts tickets, the written messages of customers.
2. The program of the billing team reads these replies, and not a person.
3. It needs a label, the bill number and the amount, each time under the same name.
4. Kate asks for JSON in the prompt, a text form with names and values that code can read.
5. In twenty replies, the label has five forms, such as billing dispute and dispute.
6. And each reply has extra marks around the JSON, so the code of the billing team stops.

### 15. Send a schema with the request

**Picture:** The editor with the class Triage, field by field. The reply that fits. Three tries, then a person.

1. So Kate writes the form as a small Python class, with one line for each field.
2. The label must be one of four words, and the amount must be a number.
3. Her code makes a JSON schema from this class: a description of the fields and their types.
4. The schema goes with the request, and the model can write only text that fits it.
5. Kate sends the ticket ten times, and all ten replies have the same fields and the same label.
6. The code still checks each reply, asks again three times at most, and then calls a person.

### 16. A right form, a wrong bill

**Picture:** The ticket with a wrong number, the reply with three ticks, and the table of bills with no such number.

1. One customer types a wrong bill number in the message, with two digits in the wrong place.
2. The model copies this number into the reply.
3. Each field has the right name and the right type, so the schema says yes.
4. But the database has no bill with this number.
5. So the code of Kate looks up the bill, and it checks that the amount is above zero.
6. Remember it like this: a schema checks the shape, and your code checks the values.

### 17. Which part do you need?

**Picture:** Three questions from top to bottom, with the choice for each at the right.

1. A support bot, a script that sorts tickets and a coding assistant all send such calls.
2. For each call, start with three questions.
3. Is the same rule true for each call? Then it belongs in the system prompt.
4. Does the answer need a fact of your company? Then your code puts this fact into the call.
5. Does a program read the reply? Then send a schema, and check the values.
6. If a person reads the reply, plain text is enough.
7. And for one quick question about public things, one clear sentence is enough.

### 18. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. Keep the prompt in the repository, because then your team can see each change.
2. Test each change with the same questions, many times, because one good answer is no proof.
3. Give each rule its reason, because it then helps in more cases.
4. Put the question after long documents, because Anthropic reports better answers this way.
5. Do not send all the text that you have, because old text can disagree with new text.
6. Do not mix the words of a customer with your rules. Put a tag before and after them.
7. Do not act on a value with no check, because a right form can hold a wrong value.
8. And do not ask again without a limit, because each try costs money.

### 19. The whole picture, and your turn

**Picture:** The full call one time: system prompt, policy, chat and question go to the model. The reply goes through the schema and the check of the values.

1. Look at one full call.
2. Your code puts the briefing, the right facts, the chat and the question into the context window.
3. The model reads only this text and writes a reply.
4. The schema checks the shape, your code checks the values, and then the app acts.
5. Now open a project of your own with a prompt in it, and print the full text of one call.
6. Mark each rule without a reason, and each piece of text that this question does not need.

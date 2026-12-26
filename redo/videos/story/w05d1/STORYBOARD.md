# Why RAG: storyboard

**Claim:** Put small documents in the prompt, search in large ones, and train a model for its style, not for facts that change.

**The idea:** Leo, the developer of the support chat of a bill app, gets an issue: the chat gives the wrong holiday rule. The model never read the help page. A small guest house has one page of rules, a large hotel has a binder with tabs, and a service course teaches style. Leo writes a script that fills a Postgres store, the app searches it for each question, and the chat gives the right rule with its page.

| Real thing | In the story |
|---|---|
| The model | The receptionist |
| Long context: all documents in the prompt | The one page of the guest house |
| The store with all the pieces | The thick binder |
| The search | The tabs of the binder |
| The pieces in the prompt | The open page |
| Fine-tuning | The service course |

## Where the comparison stops

1. The receptionist turns the pages, but in RAG your code finds them before the model reads. Step five says it.
2. The answers and the scores come from small models on a laptop (qwen3.5:4b and nomic-embed-text), with help pages that we wrote for the test. The size of the dispute rules is an example.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The rule that nobody looked up |  | 46 s |
| 2 | The wrong holiday rule |  | 28 s |
| 3 | The model never read this page |  | 32 s |
| 4 | One page, or a thick binder |  | 35 s |
| 5 | A course for good service |  | 25 s |
| 6 | Three ways to give facts |  | 35 s |
| 7 | Is the text small enough? |  | 30 s |
| 8 | When it does not fit |  | 32 s |
| 9 | The three words of RAG |  | 23 s |
| 10 | What runs where |  | 36 s |
| 11 | A script fills the store |  | 32 s |
| 12 | A question finds its pieces |  | 31 s |
| 13 | The same question again |  | 31 s |
| 14 | A page changes |  | 25 s |
| 15 | What training is good for |  | 31 s |
| 16 | Which way for you? |  | 25 s |
| 17 | Dos and don’ts |  | 49 s |
| 18 | The whole picture, and your turn |  | 34 s |

Total: about 9:41.

### 1. The rule that nobody looked up

**Picture:** A customer at a bus stop, and three days of a calendar. The customer plans the money for Friday, but the payment goes to Wednesday. There the account is empty, and the payment fails. Then the help page and the question come together, the money goes to Wednesday too, and the payment works.

1. A customer asks your support app: what if my payment day is a holiday?
2. An AI model writes the answer: then we pay on the next business day.
3. So the customer plans to put the money into the account on Friday.
4. But your company has another rule: on a holiday, it pays the business day before.
5. On Wednesday, the app takes the payment, but the account is empty, and the payment fails.
6. The right rule stands on your help page, but the model never read that page.
7. The cure is called RAG: your code finds the right page, and sends it with the question.
8. In this video, you see when you need RAG, how it finds a page, and when to skip it.

### 2. The wrong holiday rule

**Picture:** Leo, his GitHub issue, the chat of the bill app, the help page

1. Leo is a developer, and he takes care of the support chat in a bill app.
2. Today the same problem waits for him as an issue on GitHub.
3. The customer uses AutoPay, so the app pays the bill without a click.
4. Leo opens the help page: AutoPay runs two days before the due date.
5. The rule for a holiday is there too, so the page is right, and the chat is wrong.

### 3. The model never read this page

**Picture:** The pile of training text stops at a date, the help page is outside; ten answers

1. A language model writes the answers in this chat.
2. It learned from a very large amount of text, and this text ends at one date.
3. The help pages of this small app were not in it.
4. So the model gives the usual rule of other companies, and it sounds sure.
5. We asked a small model ten times, and all ten answers gave the wrong day.
6. An instruction such as "be correct" does not help, because the model has no page to look at.

### 4. One page, or a thick binder

**Picture:** Guest house with one page, large hotel with a binder with tabs

1. Now think of a hotel, because it has the same problem with each new receptionist.
2. In a small guest house, all the rules are on one page.
3. A guest asks a question, and the receptionist reads the full page.
4. In a large hotel, the rules fill a thick binder, and nobody can read all of it for one question.
5. So the binder has a tab for each topic, and the receptionist opens it at the right page.
6. The answer is on this page, and the guest can see the page too.

### 5. A course for good service

**Picture:** A trainer and the staff, a greeting; the price page changes

1. The hotel also pays for a service course.
2. There, the staff learns how to greet a guest, and how to stay calm when a guest is angry.
3. After the course, each guest gets the same friendly service.
4. But nobody learns the prices there, because prices change.
5. For one new price, nobody goes to a new course: a new page in the binder is enough.

### 6. Three ways to give facts

**Picture:** Table: in the hotel, for the model, name

1. For a model, you have the same three ways, and each one has a name.
2. One page of rules: you put all your documents in the prompt, the text that the model gets.
3. This is long context.
4. The binder with tabs: for each question, your code puts only the right pages in the prompt.
5. This is RAG.
6. The course: you train the model again, with your own examples.
7. This is fine-tuning.
8. One thing is different: the receptionist turns the pages, but in RAG, your code does it.

### 7. Is the text small enough?

**Picture:** Terminal: size of the help folder; bar against the line

1. Leo starts with the easy way: can all the pages go into the prompt?
2. The size decides, and models count text in tokens, small pieces of words.
3. The help center is small: sixty pages, and one page has about eight hundred tokens.
4. Together, that is about forty-eight thousand tokens.
5. Anthropic, the company behind Claude, gives a line: two hundred thousand tokens.
6. Under this line, you can put everything in the prompt, and you build no search.

### 8. When it does not fit

**Picture:** The dispute rules, forty times over the line, change each week

1. But the chat must also know the rules for disputes, when a customer says that a charge is wrong.
2. These rules have ten thousand pages, and that gives about eight million tokens.
3. This is forty times over the line, and most models cannot read so much in one call.
4. You also pay for each token, with each question.
5. And some of these rules change each week.
6. So Leo needs the second way, RAG, and he builds it with the help pages first.

### 9. The three words of RAG

**Picture:** Three rows: retrieval, augmented, generation; the prompt fills

1. RAG is short for retrieval augmented generation.
2. Retrieval: your code finds the pieces of text that fit the question.
3. Augmented: your code adds these pieces to the prompt, together with the question.
4. Generation: the model reads the prompt, and it writes the answer.
5. The model itself does not change, only the text that it reads.

### 10. What runs where

**Picture:** Map: docs in Git, script, Postgres, app, model

1. Leo draws the parts on one map.
2. The help pages are text files, in the Git project of his team.
3. A script reads these files, and it writes them to a store.
4. The store is a Postgres database, with an addition for search by meaning: its name is pgvector.
5. The app gets the question from the customer, and it asks the store for the best pieces.
6. Then the app sends the pieces and the question to the model.
7. Leo writes the script and the search, and the rest is ready to use.

### 11. A script fills the store

**Picture:** Editor with ingest.py; one piece becomes numbers and goes into the table

1. First, the script, and it runs one time for each change of the pages.
2. It cuts each page into short pieces, one for each title in the text.
3. Then an embedding model turns each piece into a list of numbers.
4. This is a second, small model, and texts with a similar meaning get similar numbers.
5. The script writes the piece, its page and its numbers into one row of the table.
6. A first try with three help pages gives seven rows.

### 12. A question finds its pieces

**Picture:** The question gets numbers too; the table is sorted; top three go to the prompt

1. Now the search, and it runs for each question.
2. The question goes through the same embedding model, so it gets numbers too.
3. The database compares the numbers of the question with the numbers of each piece.
4. The closest piece comes first: it is about the day when AutoPay runs.
5. The app takes only the best pieces, usually three to five.
6. It puts them in the prompt, with one rule: answer from these pages, or say that you do not know.

### 13. The same question again

**Picture:** Terminal: ask.py with real output; ten of ten; pull request

1. Leo asks the question of the customer again, in his terminal.
2. The search shows three pieces, and the right one is at the top.
3. The model says: two days before the due date, and on a holiday, the business day before.
4. It also names its page, so everybody can check the answer.
5. We asked the same small model ten times, and all ten answers were right.
6. Leo opens a pull request, a teammate says yes, and the issue is closed.

### 14. A page changes

**Picture:** Diff of autopay.md 2 -> 3; script; answer 3 days

1. Next month, the company changes the rule from two days to three days.
2. A teammate edits one line in the help page, and Leo runs the script again.
3. The script makes new numbers, and the new text is in the store.
4. Then we asked again, and ten of ten answers said: three days.
5. Nobody trained a model, and nobody changed the code.

### 15. What training is good for

**Picture:** Two columns: style, facts

1. So when do you train a model again?
2. Fine-tuning changes the numbers inside the model, a little with each example.
3. So it is good for a habit: a friendly tone, or always the same three lines.
4. For facts it is weak, because one example about a fact changes almost nothing.
5. A study compared both ways, and RAG gave more right answers than training on the same text.
6. And a trained model cannot show you the page of its answer.

### 16. Which way for you?

**Picture:** Four questions with answers

1. Four questions help you to choose.
2. Is all your text under the line? Put it in the prompt, and stop there.
3. Is your text over the line, or does it change each week? Then use RAG.
4. Must each answer show its page? RAG is good for that too.
5. Do you only want another style? Try a better prompt first, and training only after that.

### 17. Dos and don’ts

**Picture:** Two columns, four rows

1. These rules help you when you build it.
2. When an answer is wrong, look first at the pieces that the search found.
3. We gave our model a wrong page, about late fees, and ten times it said: I do not know.
4. So let the model say that, because a sure and wrong answer is worse.
5. Show the page with each answer, so people can check it.
6. Run the script again when a page changes.
7. Do not build a search for a few pages.
8. Do not train a model to learn facts that change.
9. Do not use two different embedding models, because their numbers do not fit together.
10. And do not put a secret page in the store, because the chat can show it to a customer.

### 18. The whole picture, and your turn

**Picture:** The full map, then three actions

1. Look at the whole picture one more time.
2. The script cuts the pages into pieces, and it writes them to the store.
3. For each question, the app finds the best pieces and puts them in the prompt.
4. The model reads only that, and it answers with the name of the page.
5. Now take the documents of your own project, and count the pages.
6. Multiply by eight hundred: is the result under two hundred thousand?
7. Then put them all in one prompt, and ask your first question today.

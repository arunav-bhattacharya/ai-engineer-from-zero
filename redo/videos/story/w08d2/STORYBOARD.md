# Writing good tools: storyboard

**Claim:** A model sees only the name, the text and the fields of a tool, so give it one full task, a clear text, few fields, short results and errors with a next step.

**The idea:** Victor gets a tool that no model can use. He writes it again, runs the same twenty questions, and learns the rules for fields, errors, results and money.

| Real thing | In the story |
|---|---|
| Victor at the machine | The model that sees the tool for the first time |
| The button with its text | The name and the description |
| Zone, tariff, station number | The fields |
| The work inside the machine | Your code |

## Where the comparison stops

1. Victor can ask a person at the station. A model guesses and goes on.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The tool that nobody understands |  | 38 s |
| 2 | Twenty questions, no answer |  | 33 s |
| 3 | What the model sees |  | 27 s |
| 4 | Two ticket machines |  | 35 s |
| 5 | The machine is the tool |  | 29 s |
| 6 | The new tool |  | 31 s |
| 7 | The same questions again |  | 27 s |
| 8 | One tool for one full task |  | 33 s |
| 9 | The text is stronger than the name |  | 33 s |
| 10 | Do not ask for what the model cannot know |  | 31 s |
| 11 | Check each value again |  | 30 s |
| 12 | An error with a next step |  | 30 s |
| 13 | Send back only what is needed |  | 35 s |
| 14 | Each tool costs something |  | 25 s |
| 15 | A tool that moves money |  | 26 s |
| 16 | Do you need a new tool? |  | 32 s |
| 17 | Dos and don'ts |  | 34 s |
| 18 | The whole picture, and your turn |  | 32 s |

Total: about 9:24.

### 1. The tool that nobody understands

**Picture:** A customer with a phone, and a thick block that is the tool. Its front has a name and two empty fields. A clay card with error 400 comes out. Then the block turns around: its back has one clear text, and the bill comes out.

1. A customer asks the assistant of your bill app: how much do I owe City Power?
2. The assistant calls a tool, a function in your code. It sends back only: error four hundred.
3. So the assistant says: sorry, I cannot find that. But the bill is in the database.
4. The model is fine. The problem is the tool: its name and its text say nothing.
5. This is a video about writing good tools. A model understands a good tool at first sight.
6. In this video, you repair a bad tool, you test it, and you learn what a tool must send back.

### 2. Twenty questions, no answer

**Picture:** The issue, Victor, and the log with the calls: each time the model guesses other values.

1. The customer tells the support team, and Victor, the developer, gets an issue on GitHub.
2. A teammate wrote the tool. Its name is get data, and it wants two values: an ID and a type.
3. Victor sends twenty questions of customers to the assistant, and he reads the log.
4. The model guesses the values: City Power and payments, or North Gas and amount.
5. Each call gets an error. The tool wants the number of a bill, but nobody wrote that down.
6. No answer has the right amount.

### 3. What the model sees

**Picture:** Two halves: the code that Victor sees, and the three things that the model sees.

1. You see the code of a tool. The model does not see it.
2. The model gets only three things: the name, a text, and the list of fields.
3. This text is the description. It says what the tool does and when to use it.
4. Here, it says only: gets data.
5. A person can come to your desk and ask. A model does not ask. It guesses and goes on.

### 4. Two ticket machines

**Picture:** 3D: a station hall with an old and a new ticket machine. Victor stands at the old one, and then at the new one.

1. Victor knows this problem from a train station in a strange city. He wants to go to the airport.
2. The old machine asks for a zone, a tariff code and the number of the station.
3. He does not know them, so he guesses. The machine shows: error twelve.
4. Next to it is a new machine. One button says: to the airport.
5. He presses it one time, and the machine finds the zone and the tariff itself.
6. Both machines sell the same ticket. But only one of them speaks the language of the traveler.

### 5. The machine is the tool

**Picture:** A table that fills row by row: at the station, in the app, what to write.

1. Now give each part its real name.
2. Victor at the machine is the model, because he sees the tool for the first time.
3. The button with its text is the name and the description of the tool.
4. The values that the machine wants are the fields.
5. And the work inside the machine is your code.
6. So a good tool has a clear text and few fields, and it does the hard work inside.

### 6. The new tool

**Picture:** A pull request with the old tool in red and the new tool in green, line by line.

1. Victor writes the tool again, and he opens a pull request.
2. The new name says the task: find unpaid bills.
3. The text says what it finds, and when to use it: when the user names a company.
4. It also says what comes back: the company and the amount in dollars.
5. Two fields become one: the company. Its text has an example, the word power.
6. And an error now says what to do: try one word of the name.

### 7. The same questions again

**Picture:** 3D: two trays of glass with twenty blocks each: the old tool has none, the new tool has all.

1. Now he asks the same twenty questions again, with the same model.
2. With the old tool, no answer was right.
3. With the new tool, all twenty are right, and the model calls it only one time for each.
4. He did not change the model or the prompt. Only the tool is new.
5. Twenty questions take a few minutes, so he keeps them as a test for the next change.

### 8. One tool for one full task

**Picture:** Left: list, open, compare with many calls. Right: one call. Two bars with the right answers.

1. What must one tool do? An API often has small parts: one lists all bills, and one opens a bill.
2. You can give both parts to the model. Then the model must list, open and compare.
3. In a test with thirty questions, it often stopped too early. Sixteen answers were right.
4. Then we gave it one tool that does the full task, and twenty-nine were right.
5. So do not copy your API. Write down the question of the customer.
6. Then build the tool that answers it.

### 9. The text is stronger than the name

**Picture:** 3D: two tools as blocks with a name and a text. The two texts change places, and the picks go wrong.

1. Which one is more important, the name or the text?
2. We gave a model two tools with clear names: one finds bills, and one checks a payment.
3. With good texts, it took the right tool in all twenty runs.
4. Then we changed the places of the two texts, and we kept the names.
5. Now it took the right tool only three times. It believed the text, and not the name.
6. This happens fast in real code, when you copy a tool and forget to change its text.

### 10. Do not ask for what the model cannot know

**Picture:** 3D: a form with three fields. The model writes a false user ID. Then this field leaves the form, and the code fills it from the login.

1. Look at the fields next. Some tools want the ID of the user.
2. The chat does not have this ID. But the model does not leave a field empty.
3. In nineteen of twenty runs, it made one up. Most often it wrote: current user.
4. But the user is signed in, so your code knows the real ID. Take this field out of the tool.
5. This also keeps the data safe. No text in the chat can open the bills of another person.

### 11. Check each value again

**Picture:** The schema with its rules, the call with fifty, and the check in the code that sends back an error.

1. Later, the tool of Victor gets two more fields: the status of a bill, and a limit.
2. The status can only be unpaid, paid or any. Give the model this fixed list.
3. But for many models, the rules of a tool are only a request.
4. The limit is ten bills at most, and we asked for fifty.
5. In eleven of twenty runs, the model still sent fifty.
6. So your code checks each value before it does anything.

### 12. An error with a next step

**Picture:** Two columns with the same search for a gas bill: error 400 and no new try, a clear error and thirteen new tries.

1. A check gives an error, and the model reads this error too.
2. We let the model search for an unpaid gas bill that does not exist.
3. When the tool said only error four hundred, the model never tried again, in twenty runs.
4. Then the error said: no unpaid bill for gas, try the status any.
5. Now the model tried again in thirteen of twenty runs.
6. So write two things: what went wrong, and what to do next.

### 13. Send back only what is needed

**Picture:** 3D: a tall stack of sixty rows beside one thin card. The tokens count up on both sides.

1. A good result is short, because the model reads all of it, and you pay for it.
2. First, a tool sent back sixty bills with all their fields. It was more than ten thousand tokens.
3. A token is a small piece of text.
4. Then the code looked for the company first, and sent one bill: fewer than four hundred tokens.
5. The long result was also a risk: in some runs, a small model read a wrong amount from it.
6. So filter in your code, and say how many more results exist.

### 14. Each tool costs something

**Picture:** A bar for each number of tools: 1, 10, 30. Then the same tools in eight calls.

1. The model also reads the text of each tool in each call, used or not.
2. One tool with a short question is fewer than five hundred tokens.
3. With thirty tools, it is more than seven thousand.
4. And if the assistant needs eight calls, it reads all of them eight times.
5. So give an assistant only the tools that its own users need.

### 15. A tool that moves money

**Picture:** A track: the model asks, the person says yes, the payment has a key. The same call comes a second time, and nothing moves.

1. One kind of tool needs more care: a tool that pays, sends or deletes.
2. Before it runs, the app shows the company and the amount, and the customer says yes or no.
3. And a model can send the same call two times.
4. So your code makes a key for each payment, before it asks the customer.
5. When the same key comes again, no more money moves.

### 16. Do you need a new tool?

**Picture:** Three questions, each with yes and what to do.

1. You write tools for a help bot, for an agent, and for a coding assistant in your own team.
2. Does the model need data or an action that it does not have? Then write a tool.
3. Do two tools almost always run one after the other? Then make one tool of them.
4. Does the model take the wrong tool? Then first repair the text, and only then the code.
5. Does your code always need the same data? Then add it to the prompt, with no tool.

### 17. Dos and don'ts

**Picture:** Two columns: do and do not, each line with its reason.

1. Write the text for a new teammate, because the model also sees the tool for the first time.
2. Give an example for each field, because a model copies its form.
3. Say when to take another tool, because two similar tools are easy to mix up.
4. Do not send back the error of your database, because it can show private data.
5. Do not ask for the user, because your code knows who is signed in.
6. Do not stop after one good answer, because only many runs show how often it works.

### 18. The whole picture, and your turn

**Picture:** The full way: question, tool with text, check, short result, answer. Then one thing to do.

1. Look at the full way one more time.
2. The customer asks. The model reads the texts of the tools and takes the right one.
3. Your code checks the values, does the work, and sends back a short result.
4. Now open one tool of your own, and hide its code.
5. Read only the name, the text and the fields. Do you know when to use it, and what to enter?
6. If not, write the text again, and run ten real questions before and after.

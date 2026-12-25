# Writing good tools: storyboard

**Claim:** A good tool does one full task, and its errors say what to do next.

**The idea:** The bill app of Victor calls a tool, gets only error 400, and has no answer for him. In a strange station, the old ticket machine treats him in the same way: it asks for numbers that he cannot know, and it shows error 12. The new machine has one button for his task and says what to do when his card fails. A tool for a model needs the same: one full task, a clear text, only fields that the reader can fill in, and errors with a next step.

| Real thing | In the story |
|---|---|
| The model | Victor, who sees this machine for the first time |
| The tool | The ticket machine |
| The description of the tool | The text on the button |
| The code behind the tool | The work inside the machine |
| The ID of the user | The number of the station, which the machine already has |
| An error with a next step | The line: please use coins |
| A small result | One ticket, and not the full price list |

## Where the comparison stops

1. Victor can ask the person behind him. The model has only the text of the tool, and it often guesses. Step 13 says it.
2. The number of tools and a tool that pays have no partner in the station. Steps 15 and 16 show them flat.
3. The bill, the machines and the price are examples. The counts, tokens, errors and answers come from runs of a small model on our computer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | No amount, only an error | Software | 31 s |
| 2 | The old machine | 3D | 29 s |
| 3 | One button for his task | 3D | 25 s |
| 4 | The machine is the tool | Both | 25 s |
| 5 | Two raw tools or one tool | Flat | 32 s |
| 6 | Two texts in the wrong place | Both | 27 s |
| 7 | The description wins | Flat | 32 s |
| 8 | Write it for a new colleague | Flat | 26 s |
| 9 | A number that he cannot know | 3D | 25 s |
| 10 | Your code knows the user | Flat | 32 s |
| 11 | Check each value again | Flat | 30 s |
| 12 | Use coins | 3D | 27 s |
| 13 | The model tries again | Flat | 29 s |
| 14 | One ticket, not the price list | Both | 34 s |
| 15 | Each tool costs text | Flat | 29 s |
| 16 | A tool that pays | Software | 25 s |
| 17 | Try it | Both | 32 s |

Total: about 8:10.

### 1. No amount, only an error

**Picture:** Victor with his phone and the bill app at the left, the model and its tool at the right. The question goes to the tool, error 400 comes back, and the answer has no amount.

1. Victor is on a business trip, and he asks his bill app a short question.
2. How much do I owe City Power?
3. The language model in the app calls a tool: code that it can ask for help.
4. The tool sends back only an error: error 400.
5. So the model answers: sorry, but I was unable to retrieve that information for you.
6. We ran this twenty times, and no answer had the amount.
7. The bill is in the database, so what is wrong with this tool?

### 2. The old machine

**Picture:** The hall of a station with two ticket machines. A man uses the new one, so Victor goes to the old one. At the right the front of the old machine, large: three fields, then error 12.

1. Victor is in a strange city, and he needs a train ticket to the airport.
2. The station has two ticket machines, and a man uses the new one.
3. So Victor goes to the old one.
4. It asks for a zone, a tariff code and the number of this station.
5. Victor does not know these numbers, so he guesses all three.
6. The machine shows: error 12.
7. He knows that something is wrong, but not what to do next.

### 3. One button for his task

**Picture:** The same hall. The man is gone, and Victor stands at the new machine. At the right its front, large: two buttons, then the price.

1. The man leaves, so Victor tries the new machine.
2. One button has the words that he has in his head: to the airport.
3. He presses this button one time.
4. The machine finds the zone and the tariff itself, because this work is inside it.
5. Victor sees only the price: four dollars.
6. Both machines sell the same ticket, but the new one does his full task.

### 4. The machine is the tool

**Picture:** The hall at the left, the parts of the app at the right. Each real part comes in beside its object, joined by a line.

1. An app works in the same way.
2. Victor is the model, because he sees this machine for the first time.
3. The machine is the tool.
4. The text on its button is the description: it tells the model what the tool does.
5. The work inside the machine is your code, and the model never sees it.
6. So write the text for a reader who cannot look inside.

### 5. Two raw tools or one tool

**Picture:** Two columns. Left: the two raw tools and the long way. Right: one tool and one call. Below each one 30 squares from a real run.

1. We built both kinds of machine as tools, for an app with twenty-four bills.
2. The first app has two raw tools: one lists the numbers of all bills, and one opens a single bill.
3. The model must list, open and compare, and often it stops too early.
4. It gave the right amount in sixteen of thirty runs.
5. The second app has one tool: it finds the unpaid bills of a company.
6. One call is enough, and all thirty answers were right.
7. So build one tool for one full task.

### 6. Two texts in the wrong place

**Picture:** Victor at the new machine. At the right its front with two buttons, each with a number and a text. The two texts change places, and the wrong ticket comes out.

1. How does Victor know which button of the ticket machine is right?
2. Each button has a number and a text.
3. Victor reads the text, and he does not look at the number.
4. What happens if a technician puts the two texts in the wrong places?
5. Victor presses the button that says to the airport.
6. He gets a ticket to the city center.
7. Victor made no mistake, because the text was wrong.

### 7. The description wins

**Picture:** Two tools with name and description, and a table with three rows of a real run. The two descriptions change places in the last row.

1. A tool also has two signs: its name and its description.
2. We gave a model two tools: one finds bills, and one checks a payment.
3. With clear names and good descriptions, it picked the right tool in all twenty runs.
4. Then the names said nothing, and the good descriptions were still enough: again twenty of twenty.
5. Then we kept the clear names, and we swapped the two descriptions.
6. Now only three of twenty picks were right.
7. So check the description first, because the model trusts it more than the name.

### 8. Write it for a new colleague

**Picture:** The real description of the tool, line by line. Beside each line the question that it answers.

1. What does a good description say?
2. This one starts with the job of the tool: it searches bills by company and status.
3. Then it says when to use the tool: the user names a company.
4. It says what comes back, and it gives a limit.
5. It also says when to take another tool: to pay a bill.
6. Write it as a note for a new colleague who never saw your system.

### 9. A number that he cannot know

**Picture:** Victor at the old machine. At the right its front: the field for the number of the station. Then the new machine, which has the number inside.

1. The old ticket machine also asked Victor for the number of this station.
2. Victor cannot know this number.
3. The field must not stay empty, so he types a one.
4. The machine cannot see that this is a guess.
5. The new machine never asks, because it already has the number of its station inside.
6. So a tool asks only for a value that its reader can know.

### 10. Your code knows the user

**Picture:** Left: a tool with the field user_id and the invented values of a real run. Right: the field is gone, and the code fills in the ID from the login.

1. Tools make the same mistake when they ask the model for the ID of the user.
2. The chat of Victor never says this ID.
3. In nineteen of twenty runs, the model invented one, and only one time it asked him.
4. Most often it sent the words: current user.
5. But Victor is signed in, so your code already has his real ID.
6. Take this field out of the tool, and let your code fill in the ID.
7. Then no text in a chat can open the bills of another person.

### 11. Check each value again

**Picture:** The fields of the tool with their rules. A call with 50 goes to the check in the code, and the check stops it.

1. Other values must come from the model, so make a wrong value difficult.
2. The status of a bill has a fixed list: unpaid, paid or any.
3. Such a list is called an enum.
4. But the rules in a tool are only a request to the model.
5. Our tool said at most ten bills, and we asked the model for fifty.
6. In eleven of twenty runs, it still sent fifty.
7. So your code checks each value again before it opens the database.

### 12. Use coins

**Picture:** Victor at the new machine. His card fails, and the large front shows two sentences: what went wrong and what to do next. He pays with coins, and the ticket comes out.

1. Victor wants to pay at the new machine, and he holds his card to the reader.
2. The machine does not take the card.
3. But it does not show a number, as the old machine did.
4. It says: this card does not work here, please use coins.
5. The first part says what went wrong, and the second part says what to do next.
6. Victor has coins, so he pays, and his ticket comes out.

### 13. The model tries again

**Picture:** Two errors for the same failed search, one above the other. Beside each one 20 squares from a real run. Below: the person behind Victor.

1. Does a clear error also help a model?
2. It searched for an unpaid gas bill, and the search found nothing.
3. When the tool sent only error 400, no run of twenty tried a new search.
4. Then the error said what to do next: try status any.
5. Now thirteen of twenty runs tried a new search.
6. Victor can also ask the person behind him.
7. The model has only the text of the tool, so write the next step into it.

### 14. One ticket, not the price list

**Picture:** The ticket beside the long price list. Then two results: 60 bills with all fields and one bill with five fields, with their tokens on one scale.

1. The new machine prints one ticket, and not the full price list.
2. The result of a tool must also be small, because the model reads all of it.
3. First, our tool sent back sixty bills with all their fields.
4. That was more than ten thousand tokens, and a token is a small piece of text.
5. Then our code picked the one right bill and sent only five fields.
6. That was fewer than six hundred tokens, and the answer had the same amount.
7. So let your code search, and send back only what the question needs.

### 15. Each tool costs text

**Picture:** Three bars on one scale: the tokens of one call with 1, 10 and 30 tools. Then eight calls.

1. How many tools does one app need?
2. The model reads the text of each tool in each call, also when it does not use the tool.
3. With one tool, a short question is four hundred fifty-seven tokens.
4. With ten tools, it is two thousand five hundred ninety.
5. With thirty tools, it is more than seven thousand.
6. A run with eight calls reads this text eight times.
7. So give the model only the tools that its questions can need.

### 16. A tool that pays

**Picture:** The model asks for a payment two times with one key. Before the money moves, the app asks Victor: yes or no.

1. One kind of tool needs more care: a tool that moves money.
2. Before the money moves, the app shows Victor the company and the amount.
3. The model asks for the payment, but Victor says yes or no.
4. The model can also send the same call a second time.
5. So your code gives each payment one key.
6. When the same key comes again, no more money moves.

### 17. Try it

**Picture:** The app gives Victor the amount. At the right the list of the rules, and one thing to do.

1. With a good tool, the app tells Victor the amount: sixty-two dollars and forty cents.
2. The tool does one full task, and its text says when to use it.
3. It asks only for values that the model can know.
4. It sends back a small result, and each error says what to do next.
5. Now open one tool of your own, and hide the code.
6. Read only the name, the description and the fields.
7. If you cannot use the tool from this text, a model cannot use it.

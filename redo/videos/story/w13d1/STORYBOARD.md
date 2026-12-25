# Tracing: storyboard

**Claim:** Record each turn as a tree of timed steps, keep the private words out, and read it from the top to the first step that looks wrong.

**The idea:** One log line for a whole turn says that it failed, but not where. It is like a parcel that is only 'not delivered'. When each station scans the label and writes a line, the trip shows the station with the mistake. A trace does this for a turn: one span for each step, with its time, its numbers and its parent.

| Real thing | In the story |
|---|---|
| One log line for the turn | The website says: not delivered |
| The trace | The tracking page of the parcel |
| A span | One station with its scan |
| Numbers, and no private text | The scanner reads the label, and the box stays closed |
| The answer step refused, with the rule in its text | The driver had the right address, and brought the parcel back |

## Where the comparison stops

1. A parcel has a row of stations. A trace is a tree, because a step can have steps inside it.
2. Nobody samples a parcel, but a large system can keep only some traces. The lesson does not need this.
3. All times, ids and names of the spans come from the page. The two log times of the parcel are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Zoe has only one line | Flat | 20 s |
| 2 | Three steps ran | Flat | 22 s |
| 3 | A parcel does not arrive | 3D | 24 s |
| 4 | The trace is the full record | Flat | 23 s |
| 5 | Where does the time go? | Flat | 19 s |
| 6 | A span opens, works and closes | Flat | 19 s |
| 7 | Each span finds its parent | Flat | 22 s |
| 8 | An error stays in the tree | Flat | 21 s |
| 9 | Numbers in, words out | Flat | 21 s |
| 10 | The label, not the box | 3D | 17 s |
| 11 | Turn the text on with care | Flat | 21 s |
| 12 | Find the turns with a problem | Flat | 21 s |
| 13 | A web viewer counts each span | Flat | 19 s |
| 14 | Read from the top | Flat | 23 s |
| 15 | The answer step had the rule | Flat | 21 s |
| 16 | The driver had the address | 3D | 20 s |
| 17 | Stop at the first wrong step | Flat | 25 s |

Total: about 5:58.

### 1. Zoe has only one line

**Picture:** Ana asks the helper. The refusal comes. At the right, the log of Zoe with its one line.

1. Ana asks the bill-pay helper a question: can she schedule a payment for next year?
2. The helper answers that it does not know.
3. Zoe built this helper, and she wants to repair it.
4. But her log has only one line for the whole turn.
5. It says: policy question, one second, no answer.

### 2. Three steps ran

**Picture:** The turn opens: router, search, answer step, in a row. Each one gets a question mark.

1. Three steps ran in that turn.
2. The router, a small model call, picked the path.
3. The search looked in the documents of the company.
4. The answer step, the last model call, wrote the reply.
5. Each of these steps can be the one that failed.
6. The one line does not tell Zoe which step to repair.

### 3. A parcel does not arrive

**Picture:** The shop, the parcel hall and the van. Zoe waits for a lamp. The tracking page first has one line, then one line for each station.

1. Zoe knows this problem from a parcel.
2. She orders a lamp, and it does not arrive.
3. If the website says only: not delivered, she learns nothing.
4. But each station scans the parcel, and it writes a line with the time.
5. The shop sent it, the parcel hall passed it on, and the van had it.
6. Now she can see where the trip went wrong.

### 4. The trace is the full record

**Picture:** The names: the trace is the tracking page, a span is one station. Then the real tree with invoke_agent, chat and retrieval.

1. The same record of one turn has the name trace.
2. Each step in it is a span: a small record with a start and an end.
3. The whole turn is a span too, and it stands at the top.
4. Under it come the router, the search and the answer step.
5. So a trace is a tree, and one look shows all steps.

### 5. Where does the time go?

**Picture:** The seven spans of one pay request as bars on one time scale, with the real times.

1. The tree also shows the time.
2. On our test Mac, one pay request took about nine seconds.
3. Its three calls of the agent model took almost all of that.
4. The two tools together needed less than four thousandths of a second.
5. So a faster tool saves nothing here.

### 6. A span opens, works and closes

**Picture:** Real Python code at the left, and at the right the record that fills in three moments.

1. In the code, a span is a small block around one step.
2. The block opens: the span gets an id, and the clock starts.
3. Your code runs inside, and it adds facts, such as the route.
4. The block closes: the span notes its time, and writes one line into a file.

### 7. Each span finds its parent

**Picture:** The holder with the current span. The root goes in, the child reads it as its parent and takes its place, then the old one comes back.

1. But how does a span know which turn it belongs to?
2. One variable holds the span that you are in now.
3. The router span opens, reads this variable, and finds its parent there.
4. Then it puts itself into the variable.
5. When it closes, the parent comes back.
6. So you pass no ids through your functions by hand.

### 8. An error stays in the tree

**Picture:** The demo tree with real times. The answer child fails with a TimeoutError, and still has its line. The root line comes last.

1. What if a step fails?
2. Our small demo has three steps, and the last one stops with a timeout.
3. Its span still closes, and it keeps the kind of the error.
4. The error goes on to your code as before.
5. The top span closes last, so its line is the last one in the file.

### 9. Numbers in, words out

**Picture:** Two columns: what a span keeps by default, and what stays out.

1. What does a span keep?
2. It keeps the model, the count of tokens, the time, and the reason for the stop.
3. Tokens are the pieces of text that a model reads and writes.
4. It leaves out the question of Ana and the reply.
5. These words can hold private data, and many people can read a log.

### 10. The label, not the box

**Picture:** The parcel hall. The gate reads the label of the closed parcel. The box stays closed.

1. The parcel hall does the same with the parcel.
2. The scanner reads the label: the number, the place and the time.
3. Nobody opens the box and writes down what is inside.
4. The label is enough to find the station that made the mistake.

### 11. Turn the text on with care

**Picture:** The switch for the text, then the mask that hides a card number. The id is not masked.

1. Sometimes Zoe needs the words, for a test with fake data.
2. Then she turns the text on for this one run.
3. Even then, a mask hides card numbers, email addresses and phone numbers.
4. But the mask never touches the ids.
5. A masked id breaks the link, and the span falls out of its tree.

### 12. Find the turns with a problem

**Picture:** The file with many trees. The viewer with the option problems keeps only the turn of Ana.

1. After a day, the file holds many trees.
2. A small viewer reads the file, and prints each turn as a tree.
3. With one option, it shows only the turns where a step refused or failed.
4. The helper also returns the trace id with each reply.
5. So a complaint with this id leads to the right tree.

### 13. A web viewer counts each span

**Picture:** The units of one turn on a hosted plan: one for the trace and one for each span. Five, six and eight units.

1. You can also use a viewer on the web.
2. One hosted plan is free up to fifty thousand units in a month.
3. The trace is one unit, and each span is one more.
4. So one pay request with seven spans uses eight units.
5. Count first, and then choose.

### 14. Read from the top

**Picture:** The real tree of Ana. The router and the search get their tick. The answer step waits with a question mark.

1. Now Zoe opens the tree of Ana, and she reads it from the top.
2. The router said policy, and that is right.
3. The search kept four pieces of text, and the first one holds the rule.
4. It says that you can schedule a payment up to sixty days ahead.
5. Which step do you repair now?
6. Pause, and make a guess.

### 15. The answer step had the rule

**Picture:** The answer span with model refused. Below it, the second question with ninety days, which gets the right no.

1. The answer step is the one.
2. The rule was in its text, and it still refused.
3. In our test, it did this in every run.
4. Then Zoe asks about a payment ninety days ahead, and the helper correctly says no.
5. So the model can use the rule, but it does not turn next year into days.

### 16. The driver had the address

**Picture:** The van in the street with the parcel, the front door. The parcel hall stays as it is.

1. It is the same with the lamp.
2. The hall read the right address, and the driver had the parcel with that address.
3. Still he brought it back.
4. A new scanner in the parcel hall does not help here.
5. Zoe talks to the driver, and in the helper she repairs the answer step.

### 17. Stop at the first wrong step

**Picture:** The four rules with small pictures, then the first command of the lab.

1. Record each turn as a tree, with one span for each step.
2. Keep the numbers, and leave the private words out.
3. Read from the top, and stop at the first step that looks wrong.
4. A later step often fails only because of an earlier one.
5. In the lab, you add these spans to your own helper.
6. Then you find the slowest step of one pay request.

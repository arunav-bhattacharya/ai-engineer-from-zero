# Structured output: storyboard

**Claim:** A schema guarantees the shape of a reply, not that it is true, so your code must still check the values.

**The idea:** Helen writes the service that reads the bill emails of customers. It stops, because the model put three marks before the right data. The comparison comes one time: free notes of neighbors, and a card with boxes. After that, the story is only her work: the class, the call, the rules, the test, and the two tables.

| Real thing | In the story |
|---|---|
| "Reply in JSON" in the prompt | "Please write me a short note" |
| The schema | The card with boxes |
| A field with a type | A box for one digit |
| An invented value in the right shape | Four digits by guess |

## Where the comparison stops

1. The house is in steps 3 and 4. Step 10 looks back at it in one sentence. All other steps show software.
2. A person can write across the boxes of a card. The server blocks each piece of text that breaks the schema.
3. The company and the house are the story. All counts come from the runs of the lesson on a small local model (qwen3.5:4b).

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The payment that got stuck |  | 43 s |
| 2 | The service stops |  | 29 s |
| 3 | Three marks before the data |  | 32 s |
| 4 | Eight notes from the neighbors |  | 29 s |
| 5 | A card with boxes |  | 33 s |
| 6 | A schema is the card for a model |  | 38 s |
| 7 | How the server holds the shape |  | 31 s |
| 8 | JSON mode is weaker |  | 28 s |
| 9 | The class in Python |  | 33 s |
| 10 | The full job: one email, one row |  | 25 s |
| 11 | The full job: a message with no bill |  | 38 s |
| 12 | The full job: rules in the code |  | 35 s |
| 13 | The full job: test and review |  | 35 s |
| 14 | When a server ignores the schema |  | 36 s |
| 15 | When to use a schema, and when not |  | 33 s |
| 16 | Dos and don’ts |  | 47 s |
| 17 | The whole picture, and your turn |  | 34 s |

Total: about 9:36.

### 1. The payment that got stuck

**Picture:** A customer in a train, and the mail app on the phone: To Bill app, Subject My bill, please pay $120 by Friday, Send, Sent. Behind the scene, the AI model gives a card with the amount and the date, and it falls through the opening of Your code into the payment system. The next card has the friendly sentence on top, Sure! Here is your data: it is too wide and stays stuck in the opening. The payment is not sent, and a new mail comes: late fee, $25. Then the name, Structured output: the sentence goes away, and the card falls through.

1. A customer emails your app: please pay one hundred twenty dollars by Friday.
2. An AI model reads the email, and it gives your code the amount and the date.
3. The first time, your code can read the data, so it drops into the payment system.
4. The next time, the model puts a friendly sentence in front, and your code cannot read the data.
5. The amount is right, but the payment stops, and your customer gets a late fee.
6. Structured output is the cure: the model must reply in one fixed form that your code can read.
7. In this video, you learn to ask for that form, see how a server forces it, and check the values.

### 2. The service stops

**Picture:** Helen at her laptop. The email, the service with the model in it, and the empty table payments. Under them the terminal with the real error.

1. Helen is a developer, and she builds such a service for a company that pays bills.
2. Another email says: please pay one hundred twenty point five on the twentieth of November.
3. The service sends the text to a model, a program that reads text and writes answers.
4. The model finds the amount and the date, and both are right.
5. But the service stops with an error, and the table payments in the database stays empty.

### 3. Three marks before the data

**Picture:** The prompt, the reply with its three marks in the dark editor, and the code that stops. Under them twenty squares: 16 green, 4 red.

1. Helen opens the log of the service, and she looks at the prompt and the reply.
2. The prompt is her text for the model, and it says: reply in JSON.
3. JSON is a simple way to write data: a name, and then its value.
4. The code reads JSON and nothing else.
5. But the model put a line with three small marks before the data, so the code stops there.
6. We sent this request twenty times: sixteen replies worked, and four did not.

### 4. Eight notes from the neighbors

**Picture:** The staircase of the house with eight doors and the water meters. Two notes that nobody can calculate with.

1. Text in a free form is hard to use, and Helen knows this from the house where she lives.
2. The house has eight flats, and to divide the water bill, she needs the number on each meter.
3. First, she asked each neighbor for a short note.
4. One note said: about two hundred.
5. Another one said: my wife wrote it down somewhere.
6. People can read such notes, but Helen cannot calculate with them.

### 5. A card with boxes

**Picture:** One large card with boxes for the digits. Eight cards of the same shape. One of them is a guess.

1. So Helen makes a card, and each flat gets the same one.
2. It has a box for the flat, four boxes for the number, and boxes for the date.
3. Each box has room for one digit, so nobody can write: about two hundred.
4. Eight cards come back, and all eight have the same shape.
5. But one neighbor did not look at his meter, and he wrote four digits by guess.
6. So a card controls the shape, but it does not know if the number is true.

### 6. A schema is the card for a model

**Picture:** At the left the card, at the right the schema. Then the trip: email and schema go to the server, the reply comes back in the fixed form.

1. You can give a card like this to a model, and it is called a schema.
2. A schema is a short text that lists each field, with its name and its type.
3. This one has two fields: the amount is a number, and the pay date is a text.
4. Helen sends the schema and the email together to the server.
5. The server is the program that runs the model, and hers runs on her own laptop.
6. It lets the model write only what fits into the fields.
7. This is called structured output: the reply has a fixed form.

### 7. How the server holds the shape

**Picture:** The start of a reply and four possible pieces with their points. Two of them are blocked, and 42 goes into the place.

1. A model writes its reply in small pieces, one after the other.
2. For each place, it gives points to every possible piece.
3. Now the reply holds the word amount and a colon.
4. The schema says that a number comes next.
5. So the server blocks every word, and it lets only digits pass.
6. The model picks only from the pieces that are left.
7. So the word about can never come here, even with the most points.

### 8. JSON mode is weaker

**Picture:** Two rows of twenty squares. JSON mode: 16 with pay_date, 4 with payDate. Schema: 20 with pay_date.

1. Many servers also have a weaker switch, with the name JSON mode.
2. It promises only that the reply is correct JSON.
3. We compared the two, with twenty replies for each one.
4. With JSON mode, the code read all twenty replies.
5. But in four of them, the date had a different field name, so the code did not find it.
6. With the schema, all twenty had the right name.

### 9. The class in Python

**Picture:** The dark editor with the class PaymentRequest. Under it one card for each kind of field, and what Pydantic does.

1. Helen writes the schema one time, as a class in Python.
2. The real one needs two more fields, so it has four, and the first says what the customer wants.
3. This field permits only four values, for example: pay bill.
4. The amount and the date can also be None, the word of Python for no value.
5. So the model has a way to say: the email does not give this.
6. The class uses Pydantic, a ready tool that makes the schema and checks each reply.

### 10. The full job: one email, one row

**Picture:** The call in the dark editor, the terminal with the real object, and the first row in the table payments.

1. Now Helen runs the service again with the same email.
2. One call sends the email and the class to the server.
3. The reply comes back as an object, so the code can read each field by its name.
4. The amount is one hundred twenty point five, and the date is right.
5. The code adds one row to the table payments, and no error comes.

### 11. The full job: a message with no bill

**Picture:** The question about Australia, ten replies with the right shape, two with the right content, and one reply with two invented values.

1. Customers also send other questions, so Helen tries a message with no bill in it.
2. It asks: what is the capital of Australia?
3. We ran this ten times, and in ten of ten replies, the shape was right.
4. The amount and the date must be empty here, but only two of ten replies had this.
5. In another run, one reply had an amount of four hundred, and a date in the past.
6. The model invented both values, and no error came.
7. Think of the card of the neighbor: each box is full, but the number is a guess.

### 12. The full job: rules in the code

**Picture:** A table: three rules, and two replies that they check. Each reply stops at one rule.

1. So the code must check the values before it pays a bill.
2. Helen writes three rules for each reply.
3. Is the amount above zero? Is the date a real date?
4. And are the amount and the date in the message?
5. The amount of four hundred is not in the message, so the third rule stops this reply.
6. Now the rules check a second reply, because another customer writes: pay next Friday.
7. The model puts the words next Friday into the date, and the second rule stops this reply.

### 13. The full job: test and review

**Picture:** The code of the test, the terminal with the real result of pytest, and the two tables: payments and review.

1. What happens with a reply that has a problem? It must not get lost.
2. The code saves it in a second table with the name review, and a person reads it there.
3. Helen also writes a test, so this stays true when somebody changes the code.
4. The test gives the invented four hundred to the code, and the answer must be: review.
5. She runs the tests with pytest, the test tool for Python, and both tests pass.
6. Now each bill goes into payments, and each doubtful reply goes to a person.

### 14. When a server ignores the schema

**Picture:** Three addresses of one server, one with 0 of 10. Then the loop: three errors, one error, right.

1. Not every server obeys a schema.
2. Our server takes requests at three web addresses, and one of them ignored the schema each time.
3. It sent normal text, and it gave no error.
4. Pydantic finds such a reply, because it checks the shape one more time.
5. Then the code sends the error text to the model, and the model tries again.
6. In our run, three fields were wrong in reply one, one in reply two, and reply three was right.
7. Stop after three tries, because each try is one more full call.

### 15. When to use a schema, and when not

**Picture:** Three questions from top to bottom, and the best choice for each one at the right.

1. Not every call to a model needs a schema, so ask three questions first.
2. Does code read the reply?
3. If not, a person reads it, so let the model write normal text.
4. Is the data already in a fixed form, such as a file from a bank?
5. If yes, read it with normal code, and use no model at all.
6. Must your code act on free text, such as an email?
7. If yes, send a schema, and check the values with your own rules.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. A few rules keep wrong data out of your database.
2. Write the class one time, and use it for the call and for the check.
3. Permit null, the word for no value, and tell the model when to use it.
4. Save the raw reply in the log, because you need it to find a mistake.
5. Test with a message that does not fit, because there the model invents values.
6. Do not trust a value only because the shape is right.
7. Do not let a reply move money with no rule and no person.
8. Do not try again without a limit, because each try costs time.
9. Do not write names or card numbers into the schema, because a server can store it.

### 17. The whole picture, and your turn

**Picture:** The full trip: email and schema, server, Pydantic, rules, and the two tables. Under it: three things to do in the own project.

1. Look at the whole picture one more time.
2. The email and the schema go to the server, and the server holds the shape.
3. Pydantic checks the shape again, and your rules check the values.
4. A good reply goes into payments, and a doubtful one goes to a person.
5. Now find a prompt in your own project that says: reply in JSON.
6. Run it twenty times, and count the replies that your code can read.
7. Then send a schema, count again, and look at each value.

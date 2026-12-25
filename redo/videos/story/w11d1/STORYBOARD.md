# Open vs closed models: storyboard

**Claim:** If you hold the weights, you can run the model, but the license, the data rules and a test of your own decide which model you use.

**The idea:** Kate builds a tool that sums up card disputes. She can call a vendor, or run a free model on a computer of her company. She asks about the data and the license first, tests both models with thirty old cases, and puts the choice behind one setting.

| Real thing | In the story |
|---|---|
| A closed model | The taxi |
| A model with open weights | Her own car |
| The file with the weights | The key |
| The license | The papers of the car |

## Where the comparison stops

1. Two cars bring her to work equally well, but one model can be much weaker than the other one. Step 4 says it.
2. The product in the opening is a story. Models with a license for research only are real.
3. The thirty cases, their results and the prices are examples. The license text comes from a real run of ollama show with qwen3.5:4b.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The free model that nobody may sell |  | 39 s |
| 2 | A tool for card disputes |  | 29 s |
| 3 | A taxi or a car of her own |  | 26 s |
| 4 | Each part gets its place |  | 27 s |
| 5 | What you download |  | 33 s |
| 6 | Free is not open source |  | 30 s |
| 7 | Read the license |  | 30 s |
| 8 | How good is an open model? |  | 31 s |
| 9 | Where do the texts go? |  | 27 s |
| 10 | Where the costs meet |  | 31 s |
| 11 | Who can take it away? |  | 27 s |
| 12 | The full job: rules first |  | 28 s |
| 13 | The full job: thirty old cases |  | 32 s |
| 14 | The full job: one setting |  | 29 s |
| 15 | Which kind, and when? |  | 27 s |
| 16 | Dos and don’ts |  | 32 s |
| 17 | The whole picture, and your turn |  | 30 s |

Total: about 8:27.

### 1. The free model that nobody may sell

**Picture:** A thick gift box with a ribbon and the word Free. The lid flies off, and a model comes out, with a product on top. A customer wants to buy it. A small paper comes out of the box and grows: not for paid products. The product turns to clay, sinks back, and the lid closes.

1. Your team finds an AI model on the internet. It is free, and everybody can download it.
2. You build a product on it for three months, and the first customer wants to buy it.
3. Then somebody reads the license of the model, the text with its rules.
4. One line says: not for paid products. So you cannot sell it.
5. You can download it for free, but you may not use it in any way you like.
6. You need to know open and closed models: who holds the model, and what you may do with it.
7. In this video, you compare the two kinds, you read a license, and you choose with your own test.

### 2. A tool for card disputes

**Picture:** Kate, the issue on GitHub with the task, and two ways to get a model: call a vendor, or download a file.

1. Kate is a developer, and she does not want such a surprise.
2. Her support team needs a tool. It reads the notes of a card dispute and writes a short summary.
3. The notes have the names of customers.
4. For this, she needs a language model, and she has two ways.
5. She can send each text to a company, a vendor, and pay for each call.
6. Or she can download a model for free, and run it on a computer of her own.

### 3. A taxi or a car of her own

**Picture:** A street with a taxi and a blue car. Kate can pay for each ride, or she holds the key and pays for the garage.

1. Kate has the same choice on her way to work.
2. She can call a taxi. She pays for each ride, and the driver knows where she goes.
3. Or she takes a car of her own. She holds the key, and nobody else knows the way.
4. But then she pays for the garage and the repairs.
5. And the papers of the car say what is allowed. With some cars, she may not take paid passengers.

### 4. Each part gets its place

**Picture:** A table: the taxi is a closed model, her own car is a model with open weights, the key is the file with the weights, the papers are the license.

1. Now put the real parts in their places.
2. The taxi is a closed model: it stays with the vendor, and Kate pays for each call.
3. Her own car is a model with open weights: she downloads it and runs it herself.
4. The key is the file with the weights, and the papers of the car are the license.
5. One thing is different: both cars bring her to work, but one model can be much weaker.

### 5. What you download

**Picture:** Left, the server of the vendor in a glass box: a text goes in, a summary comes out. Right, the laptop: a thick block with 4.5 billion numbers lands in it, the network cable falls away, and the answer still comes.

1. What is in this file? The weights: the numbers that the model learned in its training.
2. A small open model has about four billion of them, and it fits on a laptop.
3. To answer, a program such as Ollama turns your text into numbers, and uses the weights on them.
4. So if you have the weights, you can run the model.
5. Try it with a local model: turn off the network, and ask a question. The answer still comes.
6. With a closed model, only your text and the answer travel. The weights stay with the vendor.

### 6. Free is not open source

**Picture:** Three thick blocks that open source asks for: weights, code, information about the training data. For most downloads, only the first one is there.

1. Many people say open source for each model that they can download.
2. But the open source rule for AI asks for three things.
3. You get the weights, the code, and enough information about the training data to build it again.
4. Most free models give you only the weights.
5. This is like a program with no source code: you can run it, but you cannot build it.
6. So the right name is open weights. And what you may do with them is in the license.

### 7. Read the license

**Picture:** A table with three licenses and what each one asks for. Then the command that shows the license of a local model.

1. The licenses are very different. Kate compares three of them.
2. Apache two point zero lets her change the model and sell a product. She must keep the notices.
3. The license of Llama four has more rules: the product must show the words, built with Llama.
4. And a very big company needs one more license from the maker.
5. Other models say: only for research, or not for paid products.
6. So read the license before the first line of code, and not before the first sale.

### 8. How good is an open model?

**Picture:** Two solid bars on a time line: the best closed model and the best open model, four months behind. Then the average splits into tasks: short summaries equal, long texts and agents weaker.

1. How much quality does Kate lose with an open model?
2. A research group with the name Epoch AI measured this in May of twenty twenty-six.
3. On average, the best open models were about four months behind the best closed ones.
4. But an average hides weak points, such as very long texts, and agents with many steps.
5. For a small and clear task, such as a short summary, the difference is often small.
6. Nobody can tell Kate the answer for her own task. Only a test can.

### 9. Where do the texts go?

**Picture:** Two paths of one note with a name. One path leaves the company and goes to the server of the vendor. The other one ends at a computer inside.

1. The next question is about the data. Follow one note with the name of a customer.
2. With a closed model, the note usually leaves the company. Then the rules of the vendor count.
3. Many vendors do not train on it, but they can keep it for some weeks.
4. With a local model, the note stays on a computer of the company.
5. So ask the person who is responsible for data, before you send the first real text.

### 10. Where the costs meet

**Picture:** A chart. The line of the vendor goes up with each message, the line of the rented computer is flat. They meet at about three million messages a month.

1. The third question is money. With a closed model, the bill grows with each message.
2. A rented computer for a model costs the same each month, for one message or for a million.
3. Our example: one dollar for a million tokens, or two dollars an hour for the computer.
4. Then the two lines meet at about three million messages a month.
5. Below this point, the vendor is cheaper.
6. Above it, your own server can be cheaper. But somebody must take care of it, also at night.

### 11. Who can take it away?

**Picture:** A calendar with the end of a service. The glass box of the vendor closes and goes away. The block with the weights stays.

1. The last question is about the future. Can somebody take the model away from you?
2. A vendor can stop a model or a service, and then you must move.
3. OpenAI stopped its service to train your own version of a model in December of twenty twenty-six.
4. Weights that you have on your disk stay there, and they do not change.
5. But nobody repairs them for you. A better model is a new download and a new test.

### 12. The full job: rules first

**Picture:** The list of the job with four questions, the terminal with the license of the local model, and the rule for the data.

1. Back to the tool for disputes. Kate asks the hard questions first: they can stop everything.
2. Question one: may the notes leave the company? The rule of this company is: only with a contract.
3. Question two: may she use the open model in this tool? She asks the terminal for its license.
4. It is Apache two point zero, so the answer is yes.
5. Now she knows: a closed model needs a contract first, and the open one can start today.

### 13. The full job: thirty old cases

**Picture:** The terminal with the result of thirty cases for two models, and one case with its checklist.

1. Question three: is the open model good enough for these summaries?
2. Kate takes thirty old cases, with invented names.
3. For each one, she writes down what a good summary must have.
4. It must have the amount, the date, and the wish of the customer.
5. Then she sends the same thirty cases to both models.
6. The closed model is right in twenty-eight cases, and the open one in twenty-six.
7. The two are close, and with the open one, the data stays inside. Her team says yes to it.

### 14. The full job: one setting

**Picture:** The code with one setting for the provider, the pull request with four lines, and the approval.

1. Question four: what if she wants to change the model later?
2. Kate does not write the name of a vendor into each file. All calls go through one function.
3. One setting says which model answers. A change is one line, and then the thirty cases run again.
4. In the pull request, she writes the data rule, the license, the two results, and the cost.
5. A teammate says yes. The tool goes live, with the open model on a server of the company.

### 15. Which kind, and when?

**Picture:** Four cases with their answers.

1. Which kind of model do you take? Look at your task.
2. You need the best quality, for example for an agent with many steps? Start with a closed model.
3. Your texts must stay inside? Take an open model on your own computer.
4. You have a small and clear task with millions of messages? Test an open model.
5. You do not know yet? Start with the one that you can use today, and keep the change easy.

### 16. Dos and don’ts

**Picture:** Two columns, each rule with its reason.

1. A few rules keep the choice safe.
2. Read the license first, because one line can stop your product.
3. Test with your own cases, because an average does not know your task.
4. Keep the model behind one setting, because better models come often.
5. Do not choose only from a public list, because the first place can still fail on your texts.
6. Do not say that an open model costs nothing, because the computer and the work cost money.
7. Do not send real names to a vendor before somebody says yes.

### 17. The whole picture, and your turn

**Picture:** The gift box again, with the license on top. The model and the product stand, and the paper has a tick. Below: what to do now.

1. Look at the whole picture one more time.
2. A closed model stays with the vendor: you pay for each call, and the text leaves your company.
3. Open weights are a file that you hold: the text stays, and you do the work.
4. The license, the data, the cost and the future decide first. Then your own test decides.
5. Now take a model on your computer, and read its license in the terminal.
6. Then write one line: may you sell a product with it?

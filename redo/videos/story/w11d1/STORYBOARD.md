# Open vs closed models: storyboard

**Claim:** Whoever holds the weights can run the model, but the license, the data and your own test cases decide which model you use.

**The idea:** Kate builds a tool that sums up card disputes. She can pay a vendor for each call, or run a free model on her laptop. She has the same choice on her way to work: a taxi that she pays for each ride, or a car of her own with a garage and repairs. Who holds the key can drive, and the papers of the car say what is allowed.

| Real thing | In the story |
|---|---|
| The taxi | A closed model behind an API |
| Her own car | A model with open weights |
| The key | The file with the weights |
| The papers of the car | The license |
| The trips that nobody sees | The data that stays on her laptop |

## Where the comparison stops

1. Two cars can be equally good, but an open model can be weaker than a closed one on a task. Step 8 and 9 say it.
2. The thirty cases, their results and the prices are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Pay, or download | 3D | 32 s |
| 2 | Two kinds of models | Flat | 29 s |
| 3 | The weights are enough | Flat | 24 s |
| 4 | A taxi or her own car | 3D | 23 s |
| 5 | Each part has its twin | Both | 24 s |
| 6 | Free is not open source | Flat | 29 s |
| 7 | Read the license | Flat | 31 s |
| 8 | Four months behind | Flat | 20 s |
| 9 | An average hides things | Flat | 28 s |
| 10 | Where does the data go? | 3D | 17 s |
| 11 | The two costs meet | Flat | 25 s |
| 12 | Who can take it away? | Flat | 16 s |
| 13 | Thirty cases for two models | Flat | 18 s |
| 14 | The data has the last word | Flat | 27 s |
| 15 | A switch is one setting | Flat | 9 s |
| 16 | Four things to remember | Flat | 32 s |

Total: about 6:22.

### 1. Pay, or download

**Picture:** Kate at her desk. At the right the tool with a dispute, then the two ways, then the three rules that can break.

1. Kate builds a tool that sums up card disputes for the support agents of her company.
2. The tool needs a language model, and she can get one in two ways.
3. She can pay a vendor for each call.
4. Or she can download a model for free, and run it on her own laptop.
5. The free model sounds like the easy choice.
6. But a wrong choice can break a rule on customer data, a license, or her budget.
7. So how does Kate decide?
8. Keep that question in mind.

### 2. Two kinds of models

**Picture:** Above: her text goes to the servers of the vendor and a summary comes back. Below: a file of numbers comes onto her laptop.

1. The first kind is a closed model.
2. It stays on the servers of the vendor.
3. Kate sends her text to the vendor's API, and a summary comes back.
4. Claude is a model of this kind.
5. The second kind has open weights.
6. The weights are the numbers that a model learned in training.
7. Kate downloads them as one file.
8. A small open model holds about four billion of these numbers, and it fits on a laptop.

### 3. The weights are enough

**Picture:** Text becomes numbers, and the weights multiply them. Then a window with the network off and a reply.

1. To answer a question, a program turns the text into numbers and multiplies them by the weights.
2. That program is free for everybody.
3. So only the weights matter.
4. You can test this on your own Mac.
5. Turn off the network, and ask your local model a question.
6. The reply still arrives.
7. Whoever holds the weights can run the model.

### 4. A taxi or her own car

**Picture:** A street. A taxi, Kate, and her own car. At the right the costs of each.

1. Kate has the same choice each morning on her way to work.
2. She can call a taxi, and she pays for each ride.
3. The car belongs to the taxi company, and the company knows where she goes.
4. Or she can use a car of her own.
5. Then she holds the key, but she also pays for the garage and the repairs.

### 5. Each part has its twin

**Picture:** Five pairs: the car at the left, the model at the right.

1. The taxi is the closed model: Kate pays for each call.
2. Her own car is the model with open weights.
3. The key is the file with the weights: the person who holds it can drive.
4. The papers of the car are the license, and they say what is allowed.
5. And nobody else sees her trips, as nobody else sees the data on her laptop.

### 6. Free is not open source

**Picture:** A free file with a question mark. Then the list of the official definition: only the weights are there.

1. Kate finds a model that she can download for free.
2. Pause, and make a guess.
3. May she now put it in a product that she sells?
4. She does not know yet, because only the license decides that.
5. Many people call each free download open source.
6. But the official definition asks for more than weights.
7. It also asks for the code, and for enough detail about the training data.
8. That is why this course says open weights.

### 7. Read the license

**Picture:** Three sheets: Apache, Llama, and the ones with no paid product.

1. The licenses differ a lot.
2. Apache two point zero is a permissive license.
3. Kate may change the model and sell a product with it, if she keeps the notices.
4. The Llama four license adds rules.
5. Her product must show the words "Built with Llama".
6. A very large company also needs a separate license from Meta.
7. And some other models do not allow a paid product at all.
8. Read the license of each model before you write the first line of code.

### 8. Four months behind

**Picture:** Two lines over the time. The open line reaches the same height four months later.

1. Now Kate asks how much quality she gives up with an open model.
2. A research group, Epoch AI, measured the gap in May twenty twenty-six.
3. On average, the best open models were about four months behind the best closed ones.
4. So the best open model scores about where the best closed model scored four months earlier.

### 9. An average hides things

**Picture:** Two weak spots and one narrow job. The hint of the leaderboard beside her own test cases.

1. But an average hides weak spots.
2. Open models are weaker on very long texts.
3. They are also weaker in agents, where the model must remember what matters over many steps.
4. For a narrow job with a clear scope, the gap often does not matter.
5. Kate's summaries of disputes can be such a job.
6. No leaderboard can tell her that.
7. An average is only a hint.
8. Your own test cases decide.

### 10. Where does the data go?

**Picture:** Kate's room with a line around it. The notes stay inside, or they go to the vendor.

1. Quality is one part of the choice.
2. Three more questions decide most real cases.
3. First, where does the data go?
4. With a local model, nothing leaves the machine.
5. With a closed model, the vendor processes each prompt under its own terms.

### 11. The two costs meet

**Picture:** A chart: the bill of the vendor grows, the rented GPU stays flat. They meet at three million messages.

1. Second, how does the cost grow?
2. The bill of a vendor grows with each message.
3. A rented GPU costs the same for one message or for millions.
4. With the example prices of the page, the two costs meet at about three million messages a month.
5. With fewer messages, the vendor is cheaper.
6. With more, your own server can win, but somebody must keep that server healthy.

### 12. Who can take it away?

**Picture:** A time line with the end of a service. The file on her laptop goes on.

1. Third, who can take the model away?
2. Open AI had a service that trained its models on your examples.
3. It closed in December twenty twenty-six.
4. Teams that built on it must move.
5. Nobody can withdraw weights that you hold.

### 13. Thirty cases for two models

**Picture:** Two fields with thirty squares: twenty-eight and twenty-six pass.

1. Now Kate can choose.
2. She takes thirty past cases, and she sends the same cases through both models.
3. The numbers of this example are made up.
4. The closed model passes twenty-eight cases, and the open model passes twenty-six.
5. So the closed model wins by two.

### 14. The data has the last word

**Picture:** The verdict turns to the open model. Then the list for your own task.

1. But Kate starts with the open model.
2. The dispute notes hold customer names, and no other company may see them without a contract.
3. The rule on data has the last word.
4. Do the same with your own task.
5. Take twenty to fifty real cases.
6. Compare the right answers, the seconds and the cost.
7. Then add the work that no test shows: the hosting, the night calls and the license review.

### 15. A switch is one setting

**Picture:** The code with one setting. The arrow moves from one model to the other.

1. Also keep your code free of any one vendor.
2. Then a later switch is only a change of a setting.

### 16. Four things to remember

**Picture:** The answer, the four rules, and the next action beside Kate.

1. How does Kate decide?
2. She starts with the rules on her data, and she tests both models on her own cases.
3. Remember four things.
4. Whoever holds the weights can run the model.
5. The license says what is allowed.
6. An average gap does not tell you about your task.
7. And nobody can withdraw weights that you hold.
8. Now go to the task on the page.
9. Add seven tickets to the test, with two that are hard to label, and compare two models.

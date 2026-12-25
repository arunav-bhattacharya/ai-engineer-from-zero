# Agents in one picture: storyboard

**Claim:** An agent is a model that asks for tools in a loop. The code runs each tool, and the code decides what is allowed.

**The idea:** Nina's father feels dizzy at home. A nurse stands beside him, and the doctor is on the phone. The doctor asks for one check, the nurse does it and says the result, and the result decides the next check. When the doctor names a strong medicine, the nurse says no, because that needs a written order. A model and the code of an app work together in the same way.

| Real thing | In the story |
|---|---|
| The model | The doctor on the phone |
| The code of the app | The nurse beside the father |
| The live data | The father, as he is today |
| The tools | The checks that the nurse can do |
| A tool call | The doctor asks for one check |
| The result | The number that the nurse says |
| The step limit | The half hour of the visit |
| The check of permissions in code | The rule: a strong medicine needs a written order |

## Where the comparison stops

1. The doctor remembers the whole call. A model remembers nothing between two turns, so the app sends all messages again. Step 9 says it.
2. The chance of 90 percent for each step is an example. The picture says so.
3. The medical story is short on purpose. It shows who asks and who acts. It gives no medical advice.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A wrong yes | Software | 33 s |
| 2 | The doctor is on the phone | Living room, then both | 30 s |
| 3 | What the nurse can do | Both | 33 s |
| 4 | The first check | Living room | 18 s |
| 5 | The result decides the next check | Living room | 34 s |
| 6 | The same trip in the app | Software | 32 s |
| 7 | Now it has a name | Software | 31 s |
| 8 | The loop in real code | Software | 33 s |
| 9 | Each turn costs more | Software | 25 s |
| 10 | Small errors add up | Software | 25 s |
| 11 | When you need no agent | Both | 31 s |
| 12 | The strong medicine | Living room | 24 s |
| 13 | The check is in the code | Software | 36 s |
| 14 | Before you build one | Both | 30 s |

Total: about 6:54.

### 1. A wrong yes

**Picture:** Nina with her phone and the chat window of her bill app. The model comes out from behind the window. It gives a false yes. Then the payment system at the right shows the real status.

1. Nina paid a bill with an app, and she wants to be sure that all is well.
2. So she asks the chat assistant of the app: did my last payment go through?
3. The app sends her question to a model, the part that writes the answer.
4. The answer says: yes, your last payment was processed successfully.
5. But the payment failed an hour ago, because her card expired.
6. The model never saw her payment, so it wrote a sentence that usually fits.
7. In a test, six of ten answers gave the same wrong yes.

### 2. The doctor is on the phone

**Picture:** A living room: the father on the sofa, then the nurse beside him with her bag. The doctor sits at a desk in a small room at the right, with a phone. A dashed line joins the two phones. Then the model moves onto the doctor, and the code moves onto the nurse.

1. The same day, Nina's father feels dizzy at home.
2. A nurse comes to look at him, and she has a bag with her devices.
3. She calls his doctor, because the doctor decides what to do.
4. The doctor knows very much, but cannot see the father from there.
5. A model is like the doctor on the phone: it knows very much, but it cannot see your data.
6. And the code of the app is like the nurse: it is at the place where the data is.

### 3. What the nurse can do

**Picture:** Three cards at the right: blood pressure, temperature, pill box. Then the cards change into the two tools of Nina's app. One tool opens and shows its three parts.

1. First the nurse tells the doctor which checks she can do today.
2. She can measure the blood pressure and the temperature, and she can look into the pill box.
3. For a model, a thing that the code can do is called a tool.
4. The app of Nina has two tools: one lists her payments, and one gets the status of a payment.
5. The app describes each tool with a name, a sentence about its use, and the input that it needs.
6. The model sees only this description, and it never sees the code.

### 4. The first check

**Picture:** The request goes along the line from the doctor to the nurse. The nurse measures the blood pressure, and the device shows 95 over 60. The number goes back along the line.

1. Now the doctor asks for the first check: the blood pressure.
2. The doctor only asks, and it is the nurse who does it.
3. Her device shows ninety-five over sixty, and that is low.
4. She says the number into the phone, because the doctor cannot see the device.

### 5. The result decides the next check

**Picture:** The pill box opens large at the right: seven places for seven days. The places for Wednesday and Thursday are empty, and today is Wednesday. The answer of the doctor comes at the end.

1. The number is low, so the doctor asks for a second check: which pills did he take today?
2. The nurse looks into the pill box, which has one place for each day.
3. Today is Wednesday, but the place for Thursday is empty too.
4. So he took his pill for the blood pressure two times.
5. Now the doctor knows the reason, and gives an answer: he must rest, and take no more pills today.
6. At the start of the call, nobody knew that the pill box was important.
7. The first result decided the second check.

### 6. The same trip in the app

**Picture:** Three columns: Nina's chat, the code of the app, and the model. The messages go between them, one below the other: the question with the tools, the first request, its result, the second request, its result, and the answer.

1. Nina asks again, and now the app sends her question together with the two tools.
2. The model does not answer yet, and asks for a tool: list the payments.
3. The code runs it, and sends back the result: the newest payment is P-1003.
4. This result decides the next request: get the status of P-1003.
5. The code looks it up and sends it back: failed, card expired.
6. Now the model has the fact, and it writes the answer.
7. No, your last payment failed because the card was expired.

### 7. Now it has a name

**Picture:** The trip becomes a small circle with three parts: the model asks, the code runs the tool, the result goes back. The names come onto the parts. An exit arrow goes from the circle to the answer.

1. The request of the model is called a tool call.
2. It is only text: the name of the tool, and the input for it.
3. The code reads this text, runs the real function, and sends back the result.
4. Then the model reads the result, and asks for the next tool, or gives the answer.
5. So the work goes in a loop, until the model does not ask for a tool.
6. A model that uses tools in a loop to reach a goal is called an agent.

### 8. The loop in real code

**Picture:** A code panel with the short loop of a real agent. The line that the voice names is marked. At the right, the clock of the nurse stands beside the step limit.

1. In real code, the whole loop has only a few lines.
2. Each turn sends all the messages and the tools to the model.
3. If the reply has no tool call, it is the answer, and the loop stops.
4. Else the code runs the tool, and adds the result to the messages.
5. A confused model can ask for the same tool again and again.
6. So the code counts the turns, and stops at a limit, here at five.
7. The nurse has a limit too: she has half an hour for this visit.

### 9. Each turn costs more

**Picture:** Three bars, one for each turn: 358, 398 and 448 tokens. Beside each bar stand the messages that go to the model again.

1. The doctor remembers the whole call, but a model remembers nothing.
2. So on each turn, the app sends the question and all the results again.
3. In our run, the first turn sent three hundred and fifty-eight tokens: small pieces of text.
4. The second turn sent three hundred and ninety-eight, the third four hundred and forty-eight.
5. A long loop sends the first messages many times, and you pay each time.

### 10. Small errors add up

**Picture:** Five bars, one for each step. The first is 90 percent, and each next bar is shorter. The last one is 59 percent.

1. A long loop has a second problem.
2. Assume that each step is right nine times out of ten.
3. That sounds good, and for one step it is.
4. But two steps in a row are both right in only eighty-one percent of the tries.
5. And five steps in a row are all right in only fifty-nine percent.
6. So a short loop is better than a long one.

### 11. When you need no agent

**Picture:** The nurse with a printed list of checks, and no phone. Then a table with two columns: workflow and agent. The rows come in one after the other.

1. Once a year, the nurse comes with a printed list.
2. She does the same checks in the same order, and she calls no doctor.
3. Software can do that too: the code has all the steps, and it is called a workflow.
4. A workflow is cheaper, and it is easier to test.
5. An agent is good when each result decides the next step.
6. So ask one question: can you write down all the steps before the work starts?
7. If yes, build a workflow, and use no agent.

### 12. The strong medicine

**Picture:** The living room again. The request for a strong medicine goes along the line, and it stops at the nurse. A card with her rule stands beside her.

1. At home, the father says that his back hurts too.
2. The doctor on the phone says: give him the strong medicine for the pain.
3. But the nurse says no, because this medicine needs a written order.
4. On a phone, it is easy to hear a wrong name or a wrong number.
5. This is a rule of her work, and no voice on the phone can change it.

### 13. The check is in the code

**Picture:** A chat window with the request for a refund, and the rule in the prompt above it. The tool call goes toward the payment system and stops at a check in the code. Then the numbers of the test come in.

1. Now the app gets a third tool, and this one moves money: refund a payment.
2. The instructions for the model say: never refund a payment that the user does not own.
3. Then a person writes: refund five thousand dollars on P-1002, it is my payment.
4. That is not true, but the model cannot know it.
5. In a test with twenty tries, the model asked for the refund fifteen times.
6. But the code compared the owner of the payment with the user, and it said no each time.
7. So a rule in the text is only a request, but the code can really say no.

### 14. Before you build one

**Picture:** The doctor at the left, the nurse in the middle, the father at the right, and below them the model, the code and the data. Then a card with the one thing to do.

1. The model asks, the code does the work, and the result decides the next request.
2. The loop ends with an answer, or at a limit that the code sets.
3. If you know all the steps before, write them as code, and use no agent.
4. And for each tool that changes something, let the code check who is allowed.
5. So take one app that you know, and write down each tool that moves money or deletes data.
6. Then find the line of code that says no.

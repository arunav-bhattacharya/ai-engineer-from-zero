# Break it on purpose: storyboard

**Claim:** Break one part at a time on purpose, look for a clear stop, and pin the text that can grow old without a sign.

**The idea:** The app of Mia works while each service works. She wants to know what it does when one part breaks, so she breaks the parts herself, one after the other. A school does the same in a fire drill: it blocks one door, looks at what the class does, and checks the date on the plan.

| Real thing | In the story |
|---|---|
| One fault at a time | The drill blocks one door |
| The run stops and gives a reason | The class stops and calls the teacher |
| The resume from the saved state | The bookmark in the book |
| The old policy text | The old plan on the wall |
| The pinned hash | The date on the plan |

## Where the comparison stops

1. The teacher sees at once that a door on the plan is wrong. Code sees only what somebody told it to compare.
2. The numbers are from six cases with two runs each, so one run more or less is noise.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Today each part works | Flat | 25 s |
| 2 | The fire drill | 3D | 22 s |
| 3 | One fault at a time | Flat | 25 s |
| 4 | What is normal? | Flat | 19 s |
| 5 | No answer | Flat | 27 s |
| 6 | An empty answer | Flat | 25 s |
| 7 | Stop at the blocked door | 3D | 21 s |
| 8 | A crash in the middle | Flat | 28 s |
| 9 | The page where they stopped | 3D | 17 s |
| 10 | An old text | Flat | 22 s |
| 11 | Nothing looks wrong | Flat | 24 s |
| 12 | The old plan on the wall | 3D | 26 s |
| 13 | The pinned hash | Flat | 29 s |
| 14 | The price of one solved case | Flat | 27 s |
| 15 | What stays open | Flat | 20 s |
| 16 | After the drill | 3D | 25 s |
| 17 | Break a second service | Flat | 15 s |

Total: about 6:35.

### 1. Today each part works

**Picture:** Mia, her app, and the three services that it needs: bank data, policy service and chat model.

1. Mia has an app that writes a report about a bill payment that came back.
2. It gets the bill from the bank, the rules from a policy service, and the words from a chat model.
3. Today each of them works.
4. But one slow service, one crash or one old text can change that.
5. What does the app do then? Mia wants to know it before a customer does.

### 2. The fire drill

**Picture:** The hall of a school with two doors. A class with its teacher. One door is blocked for the drill.

1. A school has the same question: do all the children come out in a fire?
2. Nobody waits for a real fire to learn that.
3. The school has a fire drill, and today the teacher blocks one door on purpose.
4. Then everybody can see what the class does.
5. Only one door is blocked, so it is clear what caused the trouble.

### 3. One fault at a time

**Picture:** The app and its services again. One service gets a red wrapper. Below, the plan of the runs.

1. Mia does the same with her app.
2. She breaks one thing on purpose, and such a break is called a fault.
3. The fault is a thin wrapper around one service, and the app does not know about it.
4. If she breaks two things at once, she cannot know which one made the change.
5. She runs six cases two times each, first with no fault and then with each fault.

### 4. What is normal?

**Picture:** Twelve runs as squares: ten solved, two stopped. The column for wrong reports is zero.

1. First she needs the normal result.
2. With no fault, ten of twelve runs are solved, and two runs stop.
3. A stopped run gives a reason, and a person takes the case.
4. No wrong report goes out to a customer.
5. That is the number that Mia looks at first.

### 5. No answer

**Picture:** The app asks the bill service two times, five seconds each. Then the run stops. The model stays grey.

1. The first fault is a bill service that does not answer.
2. The app waits five seconds, and then it tries one more time.
3. That is safe, because the app only reads the bill.
4. Again nothing comes, so the run stops and gives the reason.
5. The chat model never runs, so it cannot invent a bill.
6. And the run uses no tokens, the small pieces of text that a model reads and writes.

### 6. An empty answer

**Picture:** The reply of the service: ok, with no data. Below, two cards: no record, and no answer.

1. The second fault looks different: the service says okay, but it sends no data.
2. The app sees the empty bill, it tries again, and it stops.
3. Here Mia found a fault in her own code.
4. Her first version took each error for the answer: no record of this payment.
5. But no record is an answer, and no answer is not one.
6. Now her code keeps the two apart.

### 7. Stop at the blocked door

**Picture:** The class stands at the blocked door. The teacher comes. At the right, the three parts of a good stop.

1. In the school, the class comes to the blocked door.
2. The children push it, and they try one more time.
3. Then they stop and call the teacher, and that is the right end.
4. Nobody guesses, and nobody climbs out of a window.
5. A good stop needs a time limit, one more try and a clear reason.

### 8. A crash in the middle

**Picture:** Three calls in a row and the file with the saved results. The program dies at the third call.

1. What happens when the whole program dies in the middle of a case?
2. Two calls to the model are finished, and the third one, the letter, is open.
3. After each call, the app saved the result in a file.
4. So the next start takes two results from the file, and only the letter runs again.
5. To go on from a saved state is called a resume.
6. In twelve of twelve runs, the finished calls were kept.

### 9. The page where they stopped

**Picture:** A classroom with desks. At the right, an open book with a bookmark.

1. The school has a resume too.
2. The bell rings in the middle of a lesson, and the class goes out.
3. After the drill, nobody starts the book again at page one.
4. A bookmark shows the page, and the class goes on from there.

### 10. An old text

**Picture:** Two policy texts side by side: the right one and the old one. They look the same but for two numbers.

1. The quietest fault is an old text from the policy service.
2. The right text says a fee of twenty-five dollars and a wait of three days.
3. The old text says fifteen dollars and one day.
4. Nothing on it says that it is old.
5. Pause, and make a guess.
6. What does Mia see in her results?

### 11. Nothing looks wrong

**Picture:** The runs with the old text look like the normal runs. Code corrects the fee and the day.

1. Mia sees nothing: nine of twelve runs are solved, and no wrong report goes out.
2. Nine in place of ten is only noise, because the same test gives small differences each time.
3. Code writes the fee, so the customer gets the right one.
4. And a rule in code corrects the day.
5. The letter is right, but nobody told Mia that the service is wrong.

### 12. The old plan on the wall

**Picture:** The plan on the wall of the hall shows two ways out, but one door is closed. Then the plan gets a date.

1. Now look at the plan on the wall of the school.
2. It still shows a way out through a door that the school closed last year.
3. The teacher knows the right way, so all the children come out.
4. The drill looks perfect, and nobody corrects the plan.
5. But a new teacher will trust it.
6. So the school writes a date on the plan, and someone checks it before each drill.

### 13. The pinned hash

**Picture:** A text goes in, a short code comes out. The code of the old text is not the approved one, so the run stops.

1. Mia needs such a date for the policy text.
2. A program can make a short code from a text, and this code is called a hash.
3. If one number in the text changes, the hash changes too.
4. Mia writes the hash of the approved text into her code, and that is a pinned hash.
5. Now each run compares the two codes before it calls the model.
6. The old text has another hash, so all twelve runs stop and say why.

### 14. The price of one solved case

**Picture:** The tokens of ten solved and two stopped runs go into one sum. Then the table with the price for each fault.

1. What does one solved case cost?
2. Mia adds up the tokens of all twelve runs, also of the two that stopped.
3. Then she divides the sum by the ten solved runs.
4. One solved case costs about two thousand three hundred tokens.
5. With a crash or an old text, it costs about three hundred more.
6. Runs that stop at the start use no tokens, but they solve nothing, so they have no price.

### 15. What stays open

**Picture:** Three cards: the time of the person, both texts old, a real change of the policy.

1. This test does not show everything.
2. A person takes each stopped case, and that time is not in the price.
3. If the text and the rules in code are both old, no check here can find it.
4. And when the bank changes its policy, a person must change the rules and the hash together.

### 16. After the drill

**Picture:** The school yard. The class and the teacher are outside. The faults and their ends at the right.

1. So what does the app do when one part breaks?
2. If a service is slow or empty, the app stops and gives a reason.
3. After a crash, it goes on from the saved state.
4. An old text looks normal, so a pinned hash must catch it.
5. In eighty-four runs, no wrong report went out.
6. Mia learned this in a drill, and no customer had to find it.

### 17. Break a second service

**Picture:** The command of the task and three empty boxes for the guess.

1. Now go to the task on the page, and break a second service: the customer data.
2. First write down what you expect: the end, the calls and the tokens.
3. Then run it, and see if your guess was right.

# Protect the hosted helper: storyboard

**Claim:** Check the token, find the user in your own table, and check a rule before each action.

**The idea:** Another user says yes, and your money leaves, because the helper knows only one shared passcode. An office with one door code has the same problem, and it needs badges, a list and a rule for each door. Zoe builds the same into her helper, and she runs ten attacks against both versions.

| Real thing | In the story |
|---|---|
| One passcode for all | One code for the door |
| The token | The badge |
| The table of users | The list of the house |
| A rule for each action | The rule of a door |
| A new sign-in for a payment | The badge again at the money room |

## Where the comparison stops

1. A badge is a card in one pocket. A token is text, and a thief can copy it. So it must end soon.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The wrong person says yes |  | 42 s |
| 2 | One passcode, one user |  | 26 s |
| 3 | One code for the door |  | 14 s |
| 4 | A badge, a list, a rule |  | 24 s |
| 5 | Each part has its place |  | 28 s |
| 6 | What is in a token? |  | 30 s |
| 7 | Anybody can write a body |  | 27 s |
| 8 | The full job: check the token |  | 34 s |
| 9 | The full job: find the user |  | 37 s |
| 10 | A rule for each action |  | 34 s |
| 11 | A new sign-in for money |  | 26 s |
| 12 | The full job: attack both versions |  | 28 s |
| 13 | The full job: restart, and a second yes |  | 28 s |
| 14 | What your computer cannot prove |  | 32 s |
| 15 | How much do you need? |  | 27 s |
| 16 | Dos and don'ts |  | 33 s |
| 17 | The whole picture, and your turn |  | 33 s |

Total: about 8:23.

### 1. The wrong person says yes

**Picture:** Two phones side by side: Alice and Bob, two testers of the same AI helper, with the same passcode. The helper asks Alice for a yes, and she wants to think. Bob says yes on his phone, his yes goes to the payment of Alice, and the money is gone. At the end, each of them has an own sign-in, and only the yes of Alice pays.

1. You try out the new AI helper of a bill app. It asks for your yes before it pays.
2. It wants to pay two hundred and thirty-five dollars, and you need time to think about it.
3. A minute later, the money is gone. You did not say yes.
4. Another user said it, and the helper took this yes for your payment.
5. For the helper, both of you are the same person, because all testers share one passcode.
6. The cure is access control: know who asks, and check what this person can do.
7. You see how to check a sign-in, how to find the user, and which rule comes before each action.

### 2. One passcode, one user

**Picture:** The server of Zoe with one passcode. Two testers go in, and both get the same user number in the code.

1. Zoe builds this helper, and it runs on a server.
2. She gives the link to two testers, Alice and Bob, and both get the same passcode.
3. The passcode has one job: it keeps strangers out.
4. But after it, the code gives each request the same user number.
5. The helper does check the owner of a payment. But it knows only one user, so the check says yes.

### 3. One code for the door

**Picture:** The hall of an office. Alice and Bob type the same code, and the door opens for both.

1. Think of an office with one code for the door.
2. Alice has the code, and Bob has it too.
3. The door opens for both, and inside, nobody knows who is who.

### 4. A badge, a list, a rule

**Picture:** The same hall with a front desk. The guard reads the badge of Bob, looks into a list, and one door stays closed.

1. So the office gets a front desk, and each person gets a badge.
2. The guard checks the badge first: is it real, is it for this house, and is it still good?
3. Then the guard looks for its number in a list of the house.
4. And each door has a rule. Bob can open the lab, but not the room with the money.

### 5. Each part has its place

**Picture:** Two columns: the office and the helper. Four rows come in one after the other.

1. In the helper, the badge is a token: a short text that says who signed in.
2. The list of the house is a small table with the users of the app.
3. The rule of a door is a rule for each action.
4. The room with the money is the payment, and it asks for a new sign-in.
5. But one thing is different: a token is only text, so a thief can copy it.

### 6. What is in a token?

**Picture:** A token as three blocks in a row: header, body, signature. The body opens and shows five lines.

1. Each tester now signs in at a sign-in service. This is a separate program with one job.
2. The service sends back a token, and the browser adds it to each request.
3. A token has three parts. The header names the method, and the body has the facts.
4. Who made it? For which person? For which app? And until when?
5. The last part is the signature. Only the service can make it, and it fits only this body.

### 7. Anybody can write a body

**Picture:** An attacker changes the body from Bob to Alice. The signature does not fit any more. One helper looks only at the body and pays, the other one refuses.

1. Zoe adds this sign-in. Her first try opens the body, and it reads the name.
2. But the body is only text, and anybody can write text.
3. Bob takes his own token, and he writes the number of Alice into the body.
4. The first try believes it, and it pays.
5. But the signature does not fit the new body. Code can see this with a key of the service.

### 8. The full job: check the token

**Picture:** The function verify in the editor with five checks. Below it the real test run: 7 passed.

1. So Zoe writes one function. It checks each token before the code reads the name.
2. First the method of the signature: the app chooses it, and never the token. Then the signature.
3. Then the service that made the token. Then the app, because a token can be for another app.
4. At last, the end time, with thirty seconds more for clocks that are not exact.
5. One check fails, and the request stops. No payment changes.
6. Then she sends seven bad tokens to the helper, and all seven are refused.

### 9. The full job: find the user

**Picture:** The table identities with two rows. A request comes in with a false user number, and the code does not read it.

1. A good token names a person at the sign-in service. The app has its own user numbers.
2. So Zoe makes a small table. For a service and a person, it gives one user of the app.
3. She does not use the email address, because the same address can later go to another person.
4. Now Bob tries another way. With his own good token, he sends the user number of Alice.
5. The first try reads this number, and it pays again.
6. The new code never reads a user from the request. It asks only the token and the table.

### 10. A rule for each action

**Picture:** Three gates in a row: token, user, rule. The request of Bob passes two gates and stops at the third one.

1. Bob is signed in now, and his token is good. Can he approve the payment of Alice?
2. The sign-in says only who he is. It does not say what he can do.
3. So the code has one rule for each action. To approve a payment, the request must be your own.
4. Bob is stopped, and the answer is: not your request.
5. He tries a request that does not exist, and he gets the same answer. So he learns nothing.
6. And an action without a rule is refused, too.

### 11. A new sign-in for money

**Picture:** A time line of 20 minutes. Alice can read her bills with the old sign-in, but the payment asks for a new one.

1. One more case. Alice signed in twenty minutes ago, and she left her laptop open.
2. A stranger sits down and clicks yes for the payment.
3. The token is good, and the request is her own. But the helper refuses.
4. A payment needs a sign-in from the last five minutes.
5. With the old sign-in, the stranger can only see the bills. After a new sign-in, Alice can pay.

### 12. The full job: attack both versions

**Picture:** The terminal with ten cases: the first version with seven FAIL lines, and then the new version, 10 of 10.

1. Is the new code really better? Zoe wrote ten attacks as test cases.
2. She runs them on her first try. Three cases hold, and seven fail.
3. Each line shows what went wrong, for example a payment without a yes of its owner.
4. Then she runs the same ten cases on the new code. All ten hold.
5. And she keeps these cases, because each change of the code can open a gap again.

### 13. The full job: restart, and a second yes

**Picture:** The real output of the demo: Bob refused, Alice refused, then a restart, one payment, and a second yes that pays nothing.

1. A payment that waits for a yes must live longer than the program.
2. So Zoe keeps it in a file. She stops the helper, and starts it again.
3. The payment of Alice still waits there. She says yes, and it goes out.
4. Then the same yes comes a second time, and it pays nothing.
5. The code writes each refusal into a log, with the user and the reason, but never with the token.

### 14. What your computer cannot prove

**Picture:** A list with two columns: tested on the Mac, and open until the host. Four open points.

1. All tests pass on the computer of Zoe. But some things exist only on the real host.
2. The files of the program can disappear there when it stops.
3. A real sign-in service changes its keys from time to time.
4. And two copies of the helper can run at the same moment.
5. Zoe writes each open point into a list, together with the test that will prove it.
6. Such a list is a part of the work, and not a sign of bad work.

### 15. How much do you need?

**Picture:** A table with four cases and what is enough for each of them.

1. How much of this does your app need?
2. If you show a demo with false data to some friends, one passcode is enough.
3. If each user has private data, you need a sign-in, a table of users, and rules.
4. If an action moves money or deletes something, also ask for a new sign-in.
5. And do not write a sign-in service yourself. Take a known one, and check its tokens.

### 16. Dos and don'ts

**Picture:** Two columns with three rules each, each with its reason.

1. Check the token before you read it, because anybody can write one.
2. Check the owner in each action, because a sign-in is not a permission.
3. Give one answer for “not yours” and “does not exist”, because a difference helps an attacker.
4. Do not take the user from the request, because the sender can write any number.
5. Do not write a token into a log, because each reader can use it.
6. And do not let a new action run without a rule, because nobody thought about it yet.

### 17. The whole picture, and your turn

**Picture:** Three gates: token, user, rule. The request of Alice passes, the one of Bob stops. Below it the task.

1. Now each request goes through three gates before anything happens.
2. Is the token real? Which user is it? And can this user do this action?
3. The yes of Bob stops at the last gate, and the money of Alice stays.
4. Now it is your turn, with one app of your own.
5. Sign in as one user, and copy the address of a page with private data.
6. Then sign in as a second user, and open it. If you see the data, a rule is missing.

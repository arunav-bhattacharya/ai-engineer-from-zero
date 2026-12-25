# Protect the hosted helper: storyboard

**Claim:** A login says who a person is: check the token, find the user in your own table, and check a rule before each action.

**The idea:** Two testers share one passcode, so the helper sees one user, and Bob can pay with the money of Alice. An office building with one door code has the same problem. A front desk, a badge for each person, a list and a rule for each door repair it. The helper gets the same four parts.

| Real thing | In the story |
|---|---|
| The shared passcode | The door code |
| The ID token | The badge |
| The sign-in service | The badge office |
| The table of people | The list at the front desk |
| A user number in the request | A name on a slip of paper |
| A rule for an action | The rule of a door |
| A fresh sign-in for a payment | The badge again at the vault |

## Where the comparison stops

1. A badge is a card in a pocket. A token is text, and a thief can copy it, so it must end soon.
2. A guard can know a face. The helper sees only the token, so the checks must be complete.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One link, two testers | Flat | 24 s |
| 2 | The helper sees one user | Flat | 27 s |
| 3 | The office with one door code | 3D | 27 s |
| 4 | A signed note for each person | Flat | 29 s |
| 5 | Anybody can write a token | Flat | 27 s |
| 6 | The desk checks the badge | 3D | 27 s |
| 7 | Five checks in a fixed order | Flat | 29 s |
| 8 | From the token to a user | Flat | 30 s |
| 9 | The list at the front desk | 3D | 32 s |
| 10 | A false number in the request | Flat | 26 s |
| 11 | A rule for each action | Flat | 33 s |
| 12 | The lab and the vault | 3D | 29 s |
| 13 | A fresh sign-in for money | Flat | 27 s |
| 14 | After a restart | Flat | 26 s |
| 15 | What only the host can prove | Flat | 32 s |
| 16 | Who asks, and who can pay | Flat | 32 s |

Total: about 7:35.

### 1. One link, two testers

**Picture:** Two chat windows, Alice and Bob, with the same passcode. Alice asks for a payment, Bob sends the yes, and the money leaves.

1. Zoe gives the link of her helper to two testers, Alice and Bob.
2. Both of them type the same passcode to get in.
3. Alice asks the helper to pay a bill.
4. The helper makes a request, and the request waits for a yes.
5. Now Bob sends the yes, and the money of Alice leaves.
6. Why does the helper let him do this?

### 2. The helper sees one user

**Picture:** Two people go through one passcode, and one user number comes out. The check of the owner always says yes.

1. The helper runs on a server, and one shared passcode protects it.
2. The passcode has one job: it keeps strangers out.
3. But after the passcode, each request gets the same user number.
4. So Alice and Bob look like one person to the helper.
5. The helper does check the owner of each request.
6. The check always says yes, because only one owner exists.
7. A passcode that people share is not a login.

### 3. The office with one door code

**Picture:** The hall of an office building with a keypad at the door. Then a front desk and a badge for each person.

1. Think of an office building with one door code.
2. Alice knows the code, and Bob knows it too.
3. The door opens for each person who types it.
4. Inside, nobody asks who they are.
5. So the building gets a front desk, and a badge for each person.
6. Bob shows his badge, and now the desk knows that he is Bob.
7. The helper needs the same: one badge for each person.

### 4. A signed note for each person

**Picture:** The sign-in service writes a token. The token opens into header, body and signature, and the body shows four claims.

1. Each tester now signs in at a separate sign-in service.
2. The service writes a short text that says who signed in.
3. This text is an ID token, and the browser sends it with each request.
4. The token has three parts: a header, a body and a signature.
5. The body says who made the token, for which person, for which app, and until when.
6. Each of these facts is a claim.
7. The signature proves that nobody changed the claims.

### 5. Anybody can write a token

**Picture:** A false token written by hand goes to the first version of the helper. It pays.

1. The first version of the helper opens the body and reads the person in it.
2. An attacker writes a token by hand, with the number of Alice in it.
3. What does the helper do?
4. Pause, and make a guess.
5. It pays, because it never looks at the signature.
6. The body is only text, and anybody can write text.
7. So the helper must check a token before it believes a claim.

### 6. The desk checks the badge

**Picture:** The front desk with a large badge at the side: seal, badge office, building, date. A false badge stays outside.

1. The front desk has the same problem with a false badge.
2. First, the desk looks at the seal on the badge.
3. Then it looks for the badge office, because it trusts only one.
4. Then it looks for the name of this building.
5. Last, it reads the end date.
6. If one check fails, the visitor stays outside.
7. The badge is the token, and the badge office is the sign-in service.

### 7. Five checks in a fixed order

**Picture:** A table of five checks fills row by row. Seven bad tokens stop at the checks.

1. The helper makes five checks, always in the same order.
2. First, the method of the signature: the app chooses it, never the token.
3. Second, the signature, and third, the service that made the token.
4. Fourth, the audience: a token for another app fails.
5. Fifth, the end time, with thirty seconds of grace for clocks that differ.
6. If one check fails, the helper stops, and nothing changes.
7. Zoe sends seven bad tokens, and the helper refuses all seven.

### 8. From the token to a user

**Picture:** Two claims go into the table of the helper, and one user number comes out. An unknown person finds no row.

1. A good token names a person, but the helper has its own user numbers.
2. So the helper keeps a small table of the people that it knows.
3. The table takes two claims: the sign-in service, and the number of the person there.
4. For these two, it gives one user of the helper.
5. An email address is a bad key, because a new person can get an old address.
6. A person who is not in the table gets no user, and the helper refuses.

### 9. The list at the front desk

**Picture:** The desk reads the badge number and looks in its own list. The slip of paper with the name of Alice stays unread.

1. The front desk uses a list in the same way.
2. Bob has a good badge, and the desk reads the number on it.
3. It finds this number in its own list, next to the name of Bob.
4. Now Bob says that he is Alice, and he writes her name on a slip of paper.
5. The desk does not read the slip.
6. It believes only the badge and its own list.
7. The list is the table of the helper, and the slip is the text of a request.

### 10. A false number in the request

**Picture:** Bob adds the user number of Alice to his request. The first version pays, the repaired version sees Bob.

1. Bob tries the same trick with the helper.
2. He sends his own good token, but he adds the user number of Alice to the request.
3. The first version reads this number, and the payment goes out.
4. The repaired version never reads a user number from the request.
5. The token and the table say that he is Bob.
6. So the user comes from the token and the table, never from the request.

### 11. A rule for each action

**Picture:** The table of rules, one line for each action. Bob gets the same answer for a request of Alice and for one that does not exist.

1. Bob has a good token, and he approves the payment of Alice.
2. A login says who he is, but it does not say what he can do.
3. So the helper has a table with one rule for each action.
4. To approve a payment, you must own the request.
5. Bob does not own it, and the answer is: not your request.
6. He also tries a request that does not exist, and he gets the same answer.
7. So Bob cannot learn which requests exist.
8. An action without a rule is refused too.

### 12. The lab and the vault

**Picture:** The hall with two doors: a lab and a vault. Bob gets into the lab only. Alice shows her badge again at the vault.

1. In the building, each door has its own rule.
2. The badge of Bob opens the lab, but it does not open the vault.
3. Alice has the right to open the vault, but the vault asks for one more thing.
4. The desk saw her badge in the morning, and that is too long ago.
5. So she must show it again at the door of the vault.
6. Each door is a rule of the helper, and the vault is a payment.

### 13. A fresh sign-in for money

**Picture:** A time line of the sign-in of Alice with a window of five minutes. The path of each request in four steps.

1. Alice signed in twenty minutes ago, and she approves her own payment.
2. The helper refuses, because money needs a sign-in from the last five minutes.
3. She can still read her bills with the old sign-in.
4. She signs in again, sends the yes, and the payment goes out.
5. A thief who finds her open laptop cannot pay.
6. Each request now takes the same path: check the token, find the user, check the rule, then act.

### 14. After a restart

**Picture:** A request waits in a file while the program stops and starts again. One yes pays, the second yes pays nothing.

1. A request must live longer than the program that made it.
2. On her own computer, Zoe keeps the requests in one file.
3. She stops the helper and starts it again, and the request is still there.
4. Alice sends her yes, and the payment goes out.
5. A second yes for the same request pays nothing.
6. Each refusal goes into a log with the user and the reason, but never with the token.

### 15. What only the host can prove

**Picture:** Ten test cases for two versions. Then the list of open points, each with a test.

1. Zoe runs ten test cases against both versions of the helper.
2. The first version holds three of them, and the repaired version holds all ten.
3. She also repeats the old attack tests, because each request takes a new path.
4. But a test on her computer cannot prove everything.
5. On the host, the files of the helper go away when it stops.
6. A real sign-in service also changes its keys from time to time.
7. Zoe writes each open point into a list, with the test that proves it.

### 16. Who asks, and who can pay

**Picture:** Bob is refused. Four rules, one limit of the comparison, and the task.

1. Now Bob sends his yes again, and the money of Alice stays.
2. A token says who signed in, but only after five checks.
3. The table of the helper gives the user, and a rule gives the permission.
4. Money asks for a fresh sign-in.
5. The comparison has one limit: a badge is a card, but a token is text that a thief can copy.
6. So a token must end soon.
7. Now take the first version and close its seven gaps.
8. Run the check until all ten cases hold.

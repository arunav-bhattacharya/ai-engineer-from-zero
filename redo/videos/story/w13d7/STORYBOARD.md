# Ship it: storyboard

**Claim:** A visitor trusts only what they can see: check one commit, tag it, and put its test results next to it.

**The idea:** A visitor finds an old number and a secret key in a project, and closes the page. Jam with no label stays on the market table, too. So Zoe checks one commit, gives it a tag that stays, and releases it with the results of its tests. Then another person runs it from a clean copy.

| Real thing | In the story |
|---|---|
| The ship check | Taste the batch first |
| The git tag | The closed jar |
| The scorecard | The label |
| The branch | The new pot |

## Where the comparison stops

1. A label on a jar can be wrong, and nobody sees it. A scorecard can be checked: each visitor can run the same tests.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One link, and two bad surprises |  | 36 s |
| 2 | What a visitor sees |  | 28 s |
| 3 | A jar with no label |  | 17 s |
| 4 | Taste, close, label |  | 21 s |
| 5 | Each part has its place |  | 24 s |
| 6 | The full job: the ship check |  | 31 s |
| 7 | A deleted key is still there |  | 30 s |
| 8 | Which test run counts? |  | 33 s |
| 9 | A tag stays, a branch moves |  | 23 s |
| 10 | The full job: tag and release |  | 33 s |
| 11 | Show the misses too |  | 30 s |
| 12 | The full job: a clean copy |  | 32 s |
| 13 | A test that you did not plan |  | 35 s |
| 14 | The full job: one honest line |  | 33 s |
| 15 | Which size of release? |  | 26 s |
| 16 | Dos and don'ts |  | 32 s |
| 17 | The whole picture, and your turn |  | 29 s |

Total: about 8:13.

### 1. One link, and two bad surprises

**Picture:** A visitor at her desk. A mail brings the link, and she opens the page on GitHub: the files, the README with 95% of the tests pass, and the list of versions. A dark terminal runs the tests: 80% pass. In the first version she finds a file with the secret key. She closes the page and does not answer. At the title the list has Version 1.0: checked, 80% pass, and the key is cancelled.

1. You finish your AI helper, and you send the link to a company.
2. A person opens it and reads: ninety-five percent of the tests pass.
3. They run the tests, and only eighty percent pass.
4. Then they look into an old version of your code, and they find your secret key.
5. They close the page, and you never learn why.
6. The better way is a release: one fixed version, checked, with its test results.
7. In this video, you see what to check, how to fix the version, and how to show your results.

### 2. What a visitor sees

**Picture:** The GitHub page of the project: a list of commits and the README. A visitor has some minutes and asks three questions.

1. Zoe has such a project on GitHub: a helper that answers questions about bills, and also pays them.
2. Each change that she saves in git is a commit. People see the newest one.
3. A visitor does not know Zoe, and has only a few minutes.
4. So the visitor asks: does it work? Which version was tested? And can I run it?
5. The page must answer these questions, because Zoe is not there.

### 3. A jar with no label

**Picture:** Zoe at a market table with ten jars of jam. A buyer takes one, looks for a label, and puts it back.

1. Think of homemade jam at a market.
2. At home, your friends eat it, because they know you.
3. But a buyer at the market takes a jar and looks for the label.
4. The jar has none, so the buyer puts it back.

### 4. Taste, close, label

**Picture:** A kitchen. The batch is tasted, the jar is closed, the label comes on it. A new pot cooks, and the closed jar stays the same.

1. So next time, you work in a fixed order.
2. You taste the batch first. Then you fill the jar, and you close it.
3. The label says what is in it, and the number of the batch.
4. Then you cook a new pot with less sugar, but the closed jar stays the same.

### 5. Each part has its place

**Picture:** Two columns: the jam and the release. Four rows come in one after the other.

1. In a software release, the first taste is the ship check: a script that tests the project.
2. The closed jar is a git tag: a name for one commit that stays at its place.
3. The label is the scorecard: the file with the results of the tests.
4. And the new pot is the branch, the line of your work that goes on.

### 6. The full job: the ship check

**Picture:** The terminal with the real output of the ship check: some lines PASS, two lines FAIL.

1. Before the release, Zoe runs one script.
2. It looks for files that must stay private, and for text that looks like a key.
3. It runs the tests of the payment code, and all twenty-two pass.
4. It gives the helper twenty-three test tasks, and it compares the README with the newest result.
5. But two lines say fail, for the same reason: a file with a secret key is in the project.
6. One line with fail is enough, and the release stops.

### 7. A deleted key is still there

**Picture:** Four blocks in a row, each one a commit. The key sits in the second one. The newest block is clean, but the old block still holds the key. Then the key gets a new lock.

1. Zoe can delete the file now, and then the newest commit is clean.
2. But git keeps each old commit, so the key stays in the history.
3. Everybody who copies the project can go back and read it.
4. So the order is important. First she goes to the provider, cancels this key, and makes a new one.
5. The old key now opens nothing.
6. Only then she removes the file, and the new key stays out of git.

### 8. Which test run counts?

**Picture:** Two runs side by side. One uses recorded answers, the other one asks the real model. Only the second one opens the gate.

1. Zoe repairs this, but the check still stops the release. Now the reason is the test run.
2. For quick tests, she uses recorded answers in place of the model. That run is free and fast.
3. Is it good enough for a release? No, because no model took part in it.
4. It shows only that the test code works.
5. For the release, the real model does each task three times.
6. And all changes are in a commit, so the result belongs to exactly this code.

### 9. A tag stays, a branch moves

**Picture:** A row of blocks, one for each commit. A flag with the name v1.0.0 stands on the third one. New blocks come, the label main moves on, and the flag stays.

1. Now all checks pass. Zoe must keep the exact version that she tested.
2. The branch cannot do this, because it moves on with each new commit.
3. A tag can. It names one commit, for example version one, and it stays there.
4. Next week, the branch is two commits ahead.
5. But the tag still shows the tested code.

### 10. The full job: tag and release

**Picture:** The terminal with four commands, and the release page on GitHub with the scorecard as a file.

1. The script prints the four commands, and Zoe runs them in this order.
2. First a commit with the README and the scorecard. The code in it is the same code that she tested.
3. Then the tag, on this commit. Then she pushes both to GitHub.
4. The last command makes the release, and it adds the scorecard as a file.
5. Now GitHub has a page for this version, with the code and the results together.
6. A visitor can compare each number in the README with this file.

### 11. Show the misses too

**Picture:** A table with two models, 23 of 23 and 20 of 23. Below it the three misses with their reasons.

1. What if not all tests pass? Look at the real result of this helper.
2. With the larger model, all twenty-three tasks pass in all three runs.
3. With the small model, twenty tasks pass.
4. The three misses are not dangerous, because none of them pays a bill.
5. So Zoe can release it, and she writes the three misses into the README.
6. A visitor trusts a number with its misses more than a perfect number with no proof.

### 12. The full job: a clean copy

**Picture:** Kate at her own computer. A clean copy, one script, a report with PASS lines and one test that must fail.

1. It works on the computer of Zoe, but that is only one computer.
2. So Kate, a colleague, copies the project into an empty folder on her own computer.
3. For this script she needs no key and no model, and she asks Zoe nothing.
4. It builds the test data, runs the tests of the payment code, and writes a report.
5. It also tries things that must fail, for example a wrong payment.
6. If Kate must ask a question, the README is not complete.

### 13. A test that you did not plan

**Picture:** A bill of $84.20 waits for a yes. A dispute opens, the bill falls to $60.00, and the old request is stopped.

1. Kate also has a case that Zoe did not see before.
2. A customer wants to pay eighty-four dollars, and the payment waits for the yes of this customer.
3. But the customer says that the bill is wrong, and the company corrects it to sixty dollars.
4. The old request still has the old amount. In our test, the first code paid it: too much.
5. So Zoe adds one function. It sees that the bill changed, and it stops the old request.
6. The known tests did not show this fault. A new case did.

### 14. The full job: one honest line

**Picture:** Two lines for a resume. The first one has no result. The second one has a result, a measure and an action.

1. The release is out, and now Zoe writes about it in her resume.
2. Her first line is: built a chatbot with many tools. But nobody can check this.
3. A better line has three parts: what it can do, how you measured it, and what you did.
4. Her helper passes all twenty-three test tasks, three times each.
5. And she says how: code checks each payment before it runs.
6. The number of tasks must be there, because one hundred percent of two tasks says very little.

### 15. Which size of release?

**Picture:** A table with four cases and what is enough for each of them.

1. Do you always need all of this?
2. For a small script that only you use, a commit is enough.
3. If other people run your code, add a tag and a README that they can follow.
4. If it uses a model, add the scorecard, because the same code can give other results.
5. And if it can move money or read private data, let another person run it first.

### 16. Dos and don'ts

**Picture:** Two columns with three rules each, each with its reason.

1. Run the check on the exact commit that you release, because the result belongs to that code.
2. Attach the scorecard to the release, because a number needs its proof.
3. Name the known misses, because the visitor finds them in any case.
4. Do not only delete a leaked key, because git keeps it in the history.
5. Do not move a tag to new code, because then its results are wrong.
6. And do not wait for one hundred percent, because then you never release.

### 17. The whole picture, and your turn

**Picture:** The row of commits, a glass box around the tagged one, the scorecard on it, and a second person who opens it. Below it the task.

1. This is a release: one checked commit, a tag that stays, and the results next to the code.
2. A visitor sees what works, which version was tested, and how to run it.
3. Now it is your turn, with one of your own projects.
4. Look for keys in the files, and with git log also in the history. Then run your tests.
5. Write one honest number into the README, commit it, and tag this commit.

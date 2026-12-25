# Ship it: storyboard

**Claim:** A stranger trusts only what they can see: check the version, tag it, and ship its scorecard with it.

**The idea:** Zoe wants to show her helper to people who do not know her. She remembers her jam at a market: a buyer walked past the jar with no label. So she tastes the batch, closes the jar, and puts a label on it. Her release has the same parts: a check, a tag that does not move, and a scorecard with the numbers.

| Real thing | In the story |
|---|---|
| Taste the batch first | The ship check |
| The closed jar | The tag on one commit |
| The label | The scorecard in the release |
| The next pot | The branch that moves on |

## Where the comparison stops

1. A label can say anything, but the scorecard comes from a run that others can do again.
2. The jam, the buyer and the points of the review are examples. The results are from the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Zoe wants to show her work | Flat | 26 s |
| 2 | A jar with no label | 3D | 25 s |
| 3 | Taste, close, label | 3D | 25 s |
| 4 | The same parts in a release | Both | 24 s |
| 5 | One script runs the checks | Flat | 23 s |
| 6 | The script finds a key | Flat | 25 s |
| 7 | Recorded replies do not count | Flat | 25 s |
| 8 | A tag stays, a branch moves | Flat | 23 s |
| 9 | First the commit, then the tag | Flat | 25 s |
| 10 | Show the misses too | Flat | 25 s |
| 11 | Another person runs it | 3D | 27 s |
| 12 | A change without a warning | Flat | 26 s |
| 13 | Points and blockers | Flat | 23 s |
| 14 | One line for a resume | Flat | 27 s |
| 15 | A post with one failure | Flat | 25 s |
| 16 | What a stranger can trust | Flat | 40 s |

Total: about 6:55.

### 1. Zoe wants to show her work

**Picture:** Zoe and the page of her project. A key in an old file and an old number get red marks.

1. The bill helper of Zoe works, and she wants to show it to people who hire.
2. These people do not know her, and they have only a few minutes.
3. One secret key in an old file can cost her their trust.
4. One number in the README that is no longer true can do the same.
5. So how does a stranger learn that the work is good?
6. Keep that question in mind.

### 2. A jar with no label

**Picture:** The market table. A buyer looks at the jar, and walks on.

1. Zoe had the same problem with her jam.
2. At home, her friends eat it, because they know her and her kitchen.
3. Then she takes ten jars to a market.
4. A buyer takes one jar and looks for a label, but it has none.
5. The buyer cannot know what is in the jar, or how old it is.
6. So the jar goes back on the table.

### 3. Taste, close, label

**Picture:** The kitchen of Zoe. She tastes, closes the jar and puts a label on it. The next pot is different.

1. At home, Zoe works in a fixed order.
2. She tastes the batch first, and only then she fills the jar and closes it.
3. The label gives the number of the batch, the date and what is in it.
4. Then she cooks the next pot with less sugar, but the closed jar stays the same.
5. At the next market, the buyer reads the label, and takes the jar home.

### 4. The same parts in a release

**Picture:** Four pairs: the jam at the left, the release at the right.

1. A release of software has the same parts.
2. The first taste is the ship check, a script that tests the project before anybody sees it.
3. The closed jar is a git tag, a fixed name for one commit.
4. The label is the scorecard, a file with the results of the tests.
5. And the next pot is the branch, which moves on with each new commit.

### 5. One script runs the checks

**Picture:** The output of the ship check, line after line.

1. Look at the ship check of Zoe.
2. It searches for data files and for text that looks like a key.
3. It runs the tests for the money rules.
4. Then it runs the full set of test tasks, three times each.
5. Last, it compares the numbers in the README with the newest results.
6. One line with the word fail stops the release.

### 6. The script finds a key

**Picture:** The history of the repo: the file goes away, but the old commits still have the key.

1. Imagine that the script finds a key.
2. Zoe can delete the file, and the newest version is clean.
3. But git keeps each old version, so the key is still in the history.
4. Everybody who copies the repo can read it there.
5. So she first makes a new key and cancels the old one.
6. Now the old key opens nothing, and then she removes the file.

### 7. Recorded replies do not count

**Picture:** The score of 91 percent beside its source. After the pause, the release check fails.

1. Zoe also has a quick test run, with recorded replies in place of the models.
2. In this run, ninety-one percent of the tasks pass, and no important task fails.
3. Pause, and make a guess.
4. Can she release with this run?
5. No, because old replies test only the checks, and not the model.
6. The release needs a full run with real models, on code that is in a commit.

### 8. A tag stays, a branch moves

**Picture:** The line of commits. The tag stays on one commit, and the branch label moves on.

1. Now all checks pass, and Zoe must keep the exact version that she tested.
2. A branch cannot do that, because it moves with each new commit.
3. A tag can, because it names one commit and stays there.
4. She gives it the name version one.
5. A week later the branch is two commits further, but the tag still shows the tested code.

### 9. First the commit, then the tag

**Picture:** Three files go into the commit, then the tag, then the release with the scorecard.

1. The order is important here too.
2. The first commit after the test adds only three files, and no new code.
3. They are the README, the scorecard, and a small file that describes the run.
4. Then Zoe puts the tag on this commit and makes a release from it.
5. She attaches the scorecard to the release.
6. So each number in the README has its evidence in the same version.

### 10. Show the misses too

**Picture:** Two bars: 23 of 23 and 20 of 23. The three names of the missed tasks.

1. Two models ran the same twenty-three tasks, three times each.
2. With the larger model, all of the tasks passed in all three runs.
3. With the small one, twenty passed.
4. Zoe writes the three misses in the README, with their names.
5. None of them moves money, so the release can go out.
6. Known misses with a reason are better than a perfect number that nobody believes.

### 11. Another person runs it

**Picture:** Kate at her desk with a clean copy. The steps of the review script get their marks.

1. Everything works on the Mac of Zoe, but that is only one computer.
2. So Kate makes a clean copy of the project on her own computer.
3. She has no key, and she asks Zoe nothing.
4. One script builds the fake data, runs the money tests and writes a report.
5. It also tries things that must fail, for example a payment without a yes.
6. If a step needs help from Zoe, the instructions are not complete.

### 12. A change without a warning

**Picture:** The bill of 62 dollars waits for its payment. A dispute makes it lower. The old payment stops.

1. The review also has a case that Zoe did not see before.
2. A payment waits for a yes, and then the customer disputes the bill.
3. The dispute ends, and the bill is now lower.
4. The payment still has the old amount.
5. So the code must see that the bill changed, and stop the old payment.
6. This shows if the design is good, or if it only fits the known tests.

### 13. Points and blockers

**Picture:** The six parts of the score as bars, the line at 80 points, and the four blockers.

1. At the end, Kate gives points for six parts, one hundred in total.
2. Safe actions have the most points, together with the tests.
3. A pass needs eighty points.
4. But four faults stop the project at any score.
5. One is a payment that happens two times, and one is private data that gets out.
6. A high score cannot hide such a fault.

### 14. One line for a resume

**Picture:** The weak line and the strong line. Three parts of the strong line get their names.

1. The release is out, and now people must find it.
2. In a resume, Zoe can write: built a chat bot with many tools.
3. But this line gives no result, so nobody can check it.
4. A better line has three parts: what changed, how she measured it, and what she did.
5. She raised the pass rate from eighty-seven to ninety-one percent on twenty-three tasks.
6. And she did it with one missing rule and one repair step.

### 15. A post with one failure

**Picture:** The post with its five parts, and beside it the profile with the pinned project.

1. Zoe also pins the project, so it is the first thing on her profile.
2. Then she writes a short post with five parts.
3. It has the problem, a short film, and one number with its size.
4. It also has one failure and its repair, and a link to the project.
5. The failure is the part that people read.
6. It shows how she works when something breaks.

### 16. What a stranger can trust

**Picture:** The six rules beside Zoe, then the next action.

1. How does a stranger learn that the work is good?
2. Zoe runs all the checks before she shows the project.
3. If a key was ever in the repo, she makes a new one first.
4. A tag names the exact commit that she tested.
5. The scorecard goes out with it, and it also shows the misses.
6. Another person runs the project from a clean copy.
7. And one honest number, with its size, goes in the resume and in the post.
8. Now go to the task on the page.
9. Run the ship check, and repair each line that says fail.
10. Then make the tag, and attach the scorecard to the release.

# The Kotlin path: the same helper on the JVM: storyboard

**Claim:** Give both versions the same recorded inputs, and compare what they did, not what they said.

**The idea:** The team of an interviewer works on the JVM, so Zoe writes her helper again in Kotlin. Two programs side by side prove nothing. One shared set of tasks and recorded replies runs through both versions, and a script compares the sources, the decision, the rows and the checks.

| Real thing | In the story |
|---|---|
| The first kitchen and the new kitchen | The Python version and the Kotlin version |
| The recipe book and the order | The shared tasks and the recorded replies |
| The plate | What the helper did: sources, decision, rows, checks |
| What the cook says | The wording of the reply |

## Where the comparison stops

1. An owner judges by taste, which is an opinion. The script compares exact names and rows.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Can it run in Kotlin? | Flat | 18 s |
| 2 | Exactly like the old one | Flat | 15 s |
| 3 | What moves, and what stays | Flat | 19 s |
| 4 | Side by side is no proof | Flat | 26 s |
| 5 | A second kitchen | Two small kitchens side by side, each with a cook | 11 s |
| 6 | Compare the plates | Two small kitchens side by side, each with a cook | 23 s |
| 7 | Two kitchens, two versions | Two small kitchens side by side, each with a cook | 22 s |
| 8 | The same words from the model | Flat | 26 s |
| 9 | One set of test files | Flat | 21 s |
| 10 | First job: the search | Flat | 25 s |
| 11 | Second job: the money | Flat | 26 s |
| 12 | A workflow waits for a person | Flat | 24 s |
| 13 | Silence never approves | Flat | 29 s |
| 14 | One script compares both | Flat | 21 s |
| 15 | The planted bug | Flat | 28 s |
| 16 | Four rules | Flat | 23 s |
| 17 | Your turn | Flat | 11 s |

Total: about 6:08.

### 1. Can it run in Kotlin?

**Picture:** Zoe and the interviewer; the helper in Python; the platform of the team

1. Zoe shows her helper in an interview.
2. It answers questions about bills, and it prepares payments.
3. It is written in Python.
4. The interviewer likes it, but the team works on the JVM, the platform of Java and Kotlin.
5. Can the helper run there?

### 2. Exactly like the old one

**Picture:** The old and the new version; the same payment; the open question

1. Zoe can write it again in Kotlin.
2. But the helper handles money.
3. The new version must pay and refuse exactly like the old one.
4. How does she prove that?
5. Keep that question in mind.

### 3. What moves, and what stays

**Picture:** The path of a message through the service; the training of models stays in Python

1. Zoe writes the helper again.
2. The rules are short.
3. A guard checks each message, and a router chooses where it goes.
4. A person approves each payment.
5. Only the service moves to Kotlin.
6. The training of models stays in Python, because the service only calls a model.

### 4. Side by side is no proof

**Picture:** The same rule in two languages; then one test that feeds both versions

1. Now Zoe has two versions.
2. She can put both programs side by side and compare them line by line.
3. But that proves nothing, because two languages do the same work in different ways.
4. So she needs a test.
5. It gives both versions the same inputs, and it compares what each one did.
6. Two programs side by side are no proof.
7. A shared test is a proof.

### 5. A second kitchen

**Picture:** The kitchen that exists; then the new kitchen; the owner between them

1. A restaurant opens a second kitchen in another street.
2. The guests want the same meals from both kitchens.
3. So how can the owner check the new one?

### 6. Compare the plates

**Picture:** One recipe book and one order go to both cooks; two plates; what each cook says

1. The owner gives both cooks the same recipe book and the same order.
2. Each cook works in a different way, and that is fine.
3. Then the owner puts the two plates side by side.
4. One cook talks a lot about the soup, and the other one says one word.
5. The owner does not compare the words.
6. Only the plates count.

### 7. Two kitchens, two versions

**Picture:** Kitchens to versions; book and order to test files; plate to the result; the limit

1. The two kitchens are the Python version and the Kotlin version.
2. The recipe book and the order are the test files.
3. The plate is what the helper did, for example one payment.
4. But the owner judges by taste, and taste is an opinion.
5. Zoe compares exact names and exact rows, so one wrong cent is a failure.

### 8. The same words from the model

**Picture:** Twenty-three tasks and the recorded replies go to both versions; no model, no key, no network

1. Both versions need the same test.
2. Zoe has twenty-three tasks from the Python version, and each task says what it checks.
3. She also has a file with recorded replies.
4. These are answers that a model gave earlier.
5. The Kotlin version plays these recorded replies back.
6. So the test needs no model, no key and no network.
7. And both versions get exactly the same words from the model.

### 9. One set of test files

**Picture:** A copy that drifts; then one folder that both versions read

1. Zoe can copy the files into the Kotlin project.
2. But a copy changes over time.
3. Somebody corrects a task in one place and forgets the other.
4. Then the two versions run different tests, and nobody sees it.
5. So the Kotlin version reads the original files.
6. Keep one set of test files, and copy none.

### 10. First job: the search

**Picture:** The policy texts by closeness; four are found; two gates refuse

1. The Kotlin helper needs a place for its data.
2. One Postgres database does two jobs.
3. The first job is search.
4. The database holds the policy texts, and it finds the four that are closest to the question.
5. If even the best text is not close enough, the helper refuses to answer.
6. It also refuses an answer that names a source which the search did not find.

### 11. Second job: the money

**Picture:** Two requests for one bill; the lock; the second one waits

1. The second job is money.
2. The payments are in the same database.
3. Sometimes two requests want to pay the same bill at the same moment.
4. Then the database locks that one bill, and the second request must wait.
5. The Python version uses a simpler database, and that one locks all writes at the same time.
6. One database can do the search and hold the payments, if a lock protects each bill.

### 12. A workflow waits for a person

**Picture:** A payment request starts a workflow; it waits; yes pays, no pays nothing

1. A person must approve each payment, and that person can be away.
2. So something must wait for them.
3. In Kotlin, each payment request starts a workflow in Temporal.
4. Temporal is a tool that runs a function to its end, also through a crash and a long wait.
5. If the person approves, the workflow pays one time.
6. If the person says no, it pays nothing.

### 13. Silence never approves

**Picture:** The clock runs to fifteen minutes; the request expires; a second tap; the record

1. Pause, and make a guess.
2. What happens when nobody answers for fifteen minutes?
3. The request expires, and no money moves.
4. The person must say yes.
5. No answer is never a yes.
6. Each step can also run again safely.
7. A second tap on the button does not pay a second time.
8. And each step leaves a record with ids and counts, but never with the text of the message.
9. Silence never approves.

### 14. One script compares both

**Picture:** Clean folders; twenty-three tasks on both; four things compared

1. Now the interviewer asks for the proof.
2. Zoe starts one script.
3. The script copies each version into its own clean folder, so a missing file shows up at once.
4. Then it runs all twenty-three tasks on both versions.
5. It compares four things: the sources, the decision, the rows in the database, and the checks.

### 15. The planted bug

**Picture:** Two different sentences are fine; twenty-three the same; then five are different

1. It does not compare the words.
2. Both versions can block the same bad message, with a different sentence.
3. That is correct.
4. All twenty-three tasks give the same result.
5. To test the script itself, we planted a bug in the Kotlin version.
6. We changed the limit for a close text.
7. Then five tasks were different, and the script named each difference.
8. Compare what the helper did, and let the words differ.

### 16. Four rules

**Picture:** The answer of Zoe and the four rules

1. How does Zoe prove that both versions are the same?
2. She gives them the same inputs, and she compares what each one did.
3. Remember four rules.
4. Move the service, and keep the training in Python.
5. Read one set of test files, and copy none.
6. Never take silence as an approval.
7. And compare decisions and rows, but not words.

### 17. Your turn

**Picture:** The task: plant the bug, compare, read, remove

1. Now go to the task on the page.
2. Plant the bug in the Kotlin version, run the comparison, and read which tasks differ.
3. Then remove the bug.

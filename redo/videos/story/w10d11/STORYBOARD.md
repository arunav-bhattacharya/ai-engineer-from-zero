# Research with an evidence ledger: storyboard

**Claim:** A quote counts only if it is on the current page, word for word, and carries the claim. And a missing row is invisible, so let code list the pages that have no row.

**The idea:** Helen builds a bill app. A research agent brings her twelve fee rules with quotes, and one of them comes from an old page. The expense report of a work trip comes one time, near the start: each line needs its receipt. After that, the story is only the work: one row for each quote, four checks in code, three verdicts, and a search in code for the page that nobody quoted.

| Real thing | In the story |
|---|---|
| One claim | One line of the expense report |
| The quote | The receipt |
| The version of the page | The date on the receipt |
| The checker | The clerk who looks at each receipt |

## Where the comparison stops

1. A receipt never changes. A web page changes, so the version must travel with the quote.
2. The billers, the pages and the regulator are invented. The runs are real: qwen3.5:4b on a laptop, ten runs. A larger model can do better, and it needs the same checks.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The fee came from an old page |  | 36 s |
| 2 | A report that looks finished |  | 33 s |
| 3 | A receipt for each line |  | 25 s |
| 4 | The ledger does the same |  | 22 s |
| 5 | One row for each quote |  | 26 s |
| 6 | Four checks for each row |  | 27 s |
| 7 | The checker in code |  | 27 s |
| 8 | Real words, but no proof |  | 33 s |
| 9 | Words or a second model? |  | 26 s |
| 10 | What the checker found |  | 26 s |
| 11 | Three verdicts |  | 24 s |
| 12 | The row that is missing |  | 28 s |
| 13 | Ask about one page at a time |  | 40 s |
| 14 | Where you need this |  | 24 s |
| 15 | How much check do you need? |  | 23 s |
| 16 | Dos and don'ts |  | 27 s |
| 17 | The whole picture, and your turn |  | 27 s |

Total: about 7:54.

### 1. The fee came from an old page

**Picture:** A tower of blocks: the page, the quote on it, the answer of the app on top. A new version of the page pushes the old one out. The quote and the answer lose their floor and fall.

1. Helen builds an app for bills. A customer asks: what does City Power charge for a late payment?
2. The app says: one and a half percent. But the bill of the customer says two percent.
3. The number came from an AI research agent, a program that reads web pages and writes a report.
4. The report had a link and an exact quote. But City Power changed its page, and the quote is old.
5. So a quote is not a proof yet. Check each quote before your users see the answer.
6. In this video, you build an evidence ledger: a row for each quote, four checks, three verdicts.

### 2. A report that looks finished

**Picture:** The report with twelve claims, and the two versions of the same page next to each other.

1. Helen gave the agent pages, and twelve claims about four billers, the companies that send bills.
2. A claim is one sentence that can be right or wrong, such as: card payments are free.
3. We tried this ourselves. We made such pages, and gave the task to a small model, ten times.
4. Two versions of the City Power page were in the set, and both had a version number.
5. In nine of ten runs, the model quoted the old one.
6. The quote was real, word for word. It was only not true any more.

### 3. A receipt for each line

**Picture:** An office: Helen puts an expense report on the desk of a clerk. Each line gets its receipt.

1. Helen knows a good check from her last work trip.
2. She wrote a report of her costs, and each line had a receipt.
3. The clerk did not call the hotel. The clerk looked at each receipt, one by one.
4. Is it real? Is it from this trip? And does it show what the line says?
5. A receipt for lunch is real, but it does not prove the cost of a hotel.

### 4. The ledger does the same

**Picture:** Four pairs: line and claim, receipt and quote, date and page version, clerk and checker.

1. You can check research in the same way. The line of the report is the claim.
2. The receipt is the quote, the exact words from a page.
3. The date on the receipt is the version of the page.
4. And the clerk is a small program, the checker.
5. One thing is different. A receipt never changes, but a web page does.

### 5. One row for each quote

**Picture:** The ledger file in the editor. One row, and its five fields light up one by one.

1. An evidence ledger is a file with one row for each quote.
2. The row names the claim, so each quote belongs to one sentence.
3. It names the page and its version. This is the way back to the source.
4. It holds the quote, copied from the page. Do not type it again with other words.
5. And it says if the quote supports the claim, or refutes it. Refute means: show that it is wrong.

### 6. Four checks for each row

**Picture:** A row block goes through four gates. A bad row falls out at the gate that stops it.

1. The checker is plain code, and it asks four questions about each row.
2. One: does this page exist, in this version?
3. Two: is the quote on that page, word for word? An invented quote stops here.
4. Three: is this the current version? The old quote about City Power stops here.
5. Four: does the quote carry the claim? This means: do its words prove the sentence?
6. A row counts only if it passes all four.

### 7. The checker in code

**Picture:** The function check_row() of the lab in the editor, and a real rejection in the terminal.

1. The code for this is short. The first lines look for the page and the version.
2. Then the code compares the text. It ignores only spaces, and large or small letters.
3. The next line compares the version with the newest one that you saved.
4. For the old quote, it writes: stale. This means that the page changed after the quote.
5. No model is in this check. So the same row gets the same answer each time.

### 8. Real words, but no proof

**Picture:** Two weighing scales in blocks: the claim with its must-have words, and two quotes from the same page.

1. The fourth check is the one that people forget. The claim: a late fee may not exceed five percent.
2. The quote says: the Board, an office, reviews fee rules each year. It is there, word for word.
3. But it says no word about five percent. It is a real receipt for lunch.
4. So Helen writes the words that a good quote must have: may not exceed five percent.
5. If they are not in the quote, the checker rejects the row.
6. This is a simple test on purpose. Everybody can read the list and correct it.

### 9. Words or a second model?

**Picture:** A table with two ways: a list of words, or a second model as the judge.

1. Can a second model do this check? We tried seven pairs of a claim and a quote, ten times each.
2. For four pairs, it was always right. For three, it said yes in one run and no in the next.
3. A list of words gives the same answer each time. But it does not know a sentence with other words.
4. So start with the list. If a good quote uses other words, a person adds them.

### 10. What the checker found

**Picture:** One hundred and twenty small blocks, the rows of ten runs. Twenty-nine turn clay, in two groups.

1. Back to our ten runs: twelve claims, one row for each. This gives one hundred and twenty rows.
2. The checker accepted ninety-one of them, and rejected twenty-nine.
3. No quote was invented. This model had each page in front of it, and it copied well.
4. Nine rows were old. Twenty had a real quote that did not carry the claim.
5. So most faults were not lies. They were real words in the wrong place.

### 11. Three verdicts

**Picture:** Three trays: supported, refuted, unresolved. Rows fall into them, and one tray gets rows from both sides.

1. Now each claim gets a verdict. Only the rows that passed count.
2. Supported: at least one row supports it, and no row refutes it.
3. Refuted: at least one row refutes it, and no row supports it.
4. In all other cases, the claim is unresolved: no good row, or rows on both sides.
5. Unresolved is a result too. It tells Helen what nobody knows yet.

### 12. The row that is missing

**Picture:** The blog on one side and the official page on the other. The agent took only the blog. The checker shows a green sign that is wrong.

1. The ledger has one blind spot. One claim says that Aqua Water waives the first late fee.
2. To waive a fee means: the customer does not pay it. A blog says so.
3. But the page of Aqua Water says the opposite, and this page was in the set.
4. In ten of ten runs, the model wrote only the row from the blog.
5. So the checker said: supported. It checks the rows that are there. It cannot see a missing row.

### 13. Ask about one page at a time

**Picture:** Code lists the pages with the same words and no row. Two pages come out: the new City Power page, and the fee page of Aqua Water. The model gets one small question for each page. Two verdicts change.

1. We asked the model for a page that says the opposite. It found this page in two of ten runs.
2. So let code search. For each claim, it lists the pages with the same words, but with no row.
3. It finds two: the new page of City Power, and the fee page of Aqua Water.
4. Then the model gets one page and one question: does this page support the claim, or refute it?
5. With this small question, it was right about both pages in all ten runs.
6. Now the claim about City Power is refuted, and the wrong fee is out.
7. Aqua Water has a row on each side. So this claim is unresolved, and Helen decides.

### 14. Where you need this

**Picture:** Four jobs of a developer: compare libraries, a migration, a help bot, a report for the team.

1. You meet this in your work. An agent compares two libraries, and it quotes old documentation.
2. A help bot shows a source for each answer. The source must carry the answer.
3. An agent says that an API has a limit, with a link to a page that changed.
4. In each case, save the page as text when the agent reads it. Then you can check the quote later.

### 15. How much check do you need?

**Picture:** Three questions with an answer each.

1. Do you ask only for yourself? Then open the link and read the sentence.
2. Do users see the answers? Then keep a ledger, and run the checker before each release.
3. Can a wrong answer cost money, or harm a person? Then a person also reads each verdict.
4. And load the pages again before a release, because a good quote can become an old one.

### 16. Dos and don'ts

**Picture:** Two columns with four rows each.

1. Do copy the exact words, and save the version of the page.
2. Do run the checks in code, on each row.
3. Do list the pages that have no row yet.
4. Do show an unresolved claim, and say what you searched.
5. Do not trust an answer because it has a link.
6. Do not let the model choose a side in silence.
7. Do not correct a quote by hand. Copy it again.

### 17. The whole picture, and your turn

**Picture:** The page, the row, the four gates, the verdict, and Helen at the end. Below, the three steps for today.

1. This is the full way: from a page to a quote, through four checks, to a verdict.
2. The old quote of City Power stops at the third check, so the wrong fee stays out of the app.
3. Now it is your turn. Take one answer of an AI tool that has a link.
4. Open the page. Is the quote there, and is the page current?
5. Then ask the last question: do these words prove the answer?

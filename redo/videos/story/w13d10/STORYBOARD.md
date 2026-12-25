# Roll back a bad release: storyboard

**Claim:** Stop the harm first, then go back to the last good version, then repair.

**The idea:** A new version of a bill app reads the due day in the wrong way. Each rule says yes, and Peter pays thirty days late. He knows this from his apple juice: new caps came, and some juice went sour. He first stops the sale, before he looks for the reason. Then he goes back to the old caps, takes back one batch by its number, tests, and only then sells again.

| Real thing | In the story |
|---|---|
| The new release | The new caps |
| The rules that say yes | The bottle is full, and its cap is on |
| The kill switch | The three calls: do not sell my juice today |
| The last good revision | The old caps |
| The revision on each payment request | The batch number on the label |
| The job of the release | The monthly order of new caps |
| The repeat test | Some new bottles, and a week of time |
| A canary release | One crate, only at the market |

## Where the comparison stops

1. Nobody can take back a bottle that somebody drank, or a payment that already went out. Step 11 says it.
2. The 30 seconds of the traffic change are a fixed value of the simulation, not a measurement of Cloud Run. The screen says simulation.
3. The drill of the lab and the video use the same fault, a wrong due day. The payment rules of the lab accept the wrong day, so only the result check finds it.
4. The letter and the late fee are an example. The voice names no amount of the fee.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A bill paid too late | Software | 26 s |
| 2 | Each rule said yes | Flat | 31 s |
| 3 | New caps for the juice | Farm | 30 s |
| 4 | First, stop the sale | Farm | 28 s |
| 5 | A switch for payments | Flat | 34 s |
| 6 | One second or thirty | Flat | 34 s |
| 7 | Back to the old caps | Farm | 32 s |
| 8 | Back to the last good version | Flat | 32 s |
| 9 | The number on the label | Farm | 29 s |
| 10 | Cancel the wrong request | Both | 28 s |
| 11 | What nobody can take back | Both | 29 s |
| 12 | Compare two lists | Both | 36 s |
| 13 | Taste before you sell | Farm | 27 s |
| 14 | Test, then open | Flat | 30 s |
| 15 | One crate first | Both | 37 s |
| 16 | The same order for both | Both | 28 s |
| 17 | Try it | Both | 30 s |

Total: about 8:39.

### 1. A bill paid too late

**Picture:** Peter with his phone and the bill app. His question, and the answer: August 7. At the right the letter of the power company: due July 8, paid August 7, late fee. Then the mark on the app: new version.

1. Peter asks his bill app: when is my power bill due?
2. The app answers: on August seventh.
3. So he lets the app pay the bill on that day.
4. Then a letter comes from the power company: his payment was thirty days late.
5. The right day was July eighth, and now he pays a late fee.
6. What went wrong? On the day of his question, the app got a new version.

### 2. Each rule said yes

**Picture:** The data 07/08. Two versions read it: July 8 and August 7. Then the payment goes through the rules, and each one gets a tick. At the end the one check that compares with the bill gets a cross.

1. The power company sends the due day as two numbers: seven and eight.
2. The old version read the month first, so it got July eighth.
3. The new version has one bad line: it reads the day first, so it gets August seventh.
4. The app has rules for each payment, so we sent the wrong payment through them.
5. The amount is right, and the day is less than sixty days away. So each rule said yes.
6. Only one check finds this error: it compares the answer with the bill itself.

### 3. New caps for the juice

**Picture:** The barn with the press and a table with bottles. At the right three village shops. The bottle from near with its new cap. Then a sour bottle with bubbles.

1. What comes first when a new thing goes wrong? Peter learned it on his farm.
2. In his barn he fills apple juice into bottles, and three village shops sell it.
3. This autumn he buys new caps for the bottles, because they cost less.
4. The bottles look good: they are full, and each cap is on.
5. Then a shop calls. A customer brought back a bottle, and the juice is sour.
6. Peter does not know why. He knows only that the caps are new.

### 4. First, stop the sale

**Picture:** Peter in the barn, the three shops at the right. First bottles leave each shop. Then Peter phones, a line goes to each shop, and each shop gets a card: no juice today. The apples stay.

1. He wants to know the reason, so he can open bottle after bottle in his barn.
2. But that takes all day, and in that time the shops sell more bad bottles.
3. So he calls the three shops first: please do not sell my juice today.
4. The three calls take some minutes.
5. The shops still sell his apples, because the apples are good.
6. Now no new customer gets a bad bottle, and Peter has time to think.

### 5. A switch for payments

**Picture:** The two versions of the app, and between them and the payments one switch. The switch goes on, and the arrow to the payments stops. The real text of the app. The settings stand beside the code.

1. The team of the bill app needs the same call to the shops.
2. It is called a kill switch. On a machine, that is one button that stops the motor at once.
3. In an app, it is one setting, and each version reads it before it asks for a payment.
4. If the switch is on, the app says: payments are paused, and nothing was paid.
5. The app still answers questions. An answer can still be wrong, but no wrong payment starts.
6. Keep this setting outside the code. Then nobody must start a new version to change it.

### 6. One second or thirty

**Picture:** Two lines of time from the alarm to 40 seconds. In the first run the change takes 30 seconds, and three red requests come in. In the second run the switch is on after 1 second, and no red request comes.

1. We practised this on our computer, with a small copy of such a service.
2. The new version gets one request in four, and after ten seconds a check finds a wrong day.
3. One wrong payment request is already on the list.
4. In the first run, we only send the users back to the old version.
5. This change takes thirty seconds, and three more wrong payment requests come in.
6. In the second run, the switch comes first. It works after one second, and no more come in.
7. So first stop the harm, and then repair.

### 7. Back to the old caps

**Picture:** The barn with Peter at the table. At the right two boxes of caps from near: the old green ones and the new purple ones. A bottle gets the old cap. The box of the new caps is closed.

1. The sale is stopped. Now Peter goes back to the last thing that worked.
2. That is the old cap. He used it for years, and no juice went bad.
3. He does not buy a third kind of cap now, because he does not know it either.
4. He still has a box of the old caps, so he can start today.
5. He puts the new caps away in a closed box, and no bottle gets one.
6. But he does not throw them out, because he wants to find the reason later.

### 8. Back to the last good version

**Picture:** Users, a router, two revisions. The split is 75 and 25 percent. The real command comes in, and the split changes to 100 and 0.

1. An app can go back too, if each version stays saved.
2. Cloud Run, a service of Google that runs apps, saves each version. It is called a revision.
3. A revision never changes, so the old one is exactly as it was before.
4. A router sends each request to one revision: now one in four goes to the new one.
5. One command sends all requests to the old revision. This is called a rollback.
6. The new revision stays with zero percent, so it does no harm, and the team can study it.

### 9. The number on the label

**Picture:** The three shops with crates of juice. A bottle from near: the label with its batch number. The crates with number 12 go back to the barn, the crates with number 11 stay.

1. The old caps are back, but bad bottles are still in the shops.
2. Which ones? On each label, Peter writes a number for the day when he filled the bottle.
3. All bottles from one day have the same number, and they are called a batch.
4. The new caps are only on batch twelve.
5. So he calls the shops again, and they send batch twelve back to him.
6. Batch eleven stays in the shops, because it has the old caps.

### 10. Cancel the wrong request

**Picture:** The list of payment requests from the run, with the revision and the day of each one. REQ-9 has the wrong day. It gets the state cancelled. Beside it the crate of batch 12.

1. The bill app also has something outside: the payment requests on its list.
2. Each request has a kind of batch number: the revision that made it.
3. In our run, request nine came from the new revision, and it has the wrong day.
4. It still waits for the yes of the user, so no money moved.
5. The team cancels it, as Peter takes back batch twelve.
6. The requests of the old revision are right, so nobody touches them.

### 11. What nobody can take back

**Picture:** At the left Peter and a customer at the stall with an empty bottle. At the right the payment of step 1, already out, and the three things that the team must do.

1. Peter cannot take back a bottle that somebody already drank.
2. He can only say sorry and give the money back.
3. The same is true for a payment that already went out, like the one for his power bill.
4. The rollback repairs the app, but it does not repair this payment.
5. The team must find each late payment, tell the user, and pay the late fee.
6. So let a payment wait for the yes of the user: that leaves time to cancel.

### 12. Compare two lists

**Picture:** At the left the monthly order of caps. At the right the two lists of the service from the run: before and after. The tag and the job get a line through them, the new revision at 0 percent stays with a reason.

1. One more thing stays behind. Peter ordered a box of the new caps for each month.
2. If he does not cancel this order, the bad caps come back.
3. In our run, the release also added two things: a test address and a job that runs on a plan.
4. Both still point to the new revision, so the team removes them.
5. How do you find all of them? Save a list of the service before each release.
6. After the rollback, make the list again, and compare the two.
7. Each difference needs a reason. One stays here: the new revision, with zero percent.

### 13. Taste before you sell

**Picture:** Peter in the barn with some new bottles and the old caps. A week goes by. He tastes, and the juice is good. Then the lines to the three shops open again.

1. The old caps are back, and batch twelve is gone. Can the shops sell the juice again?
2. Not yet. Peter fills some bottles, closes them with the old caps, and waits for a week.
3. Then he opens them and tastes the juice. It is sweet.
4. Only now he calls the shops: you can sell my juice again.
5. And if the juice is sour again? Then the caps are not the reason, and the sale stays closed.

### 14. Test, then open

**Picture:** The two test answers of the run, each with a tick. The switch goes off. Then one bar of 41 seconds with its six pieces to scale.

1. The app needs the same test, while the switch is still on.
2. The team asks for two things with a known answer: the due day, and a payment for this bill.
3. This test only shows the payment. It writes nothing on the list.
4. Both answers are right, so the switch goes off, and payments start again.
5. From the alarm to this moment, our run took forty-one seconds.
6. This is the recovery time. Write it down each time, and you see which step is slow.

### 15. One crate first

**Picture:** The market stall with Peter and one crate of juice. At the right 20 users, and only a few of them get the new version. The check looks at each answer.

1. Some weeks later, Peter finds the reason: the new caps are a little too wide.
2. The maker sends him better ones, but this time he starts small.
3. He fills one crate, and he sells it only at the market.
4. If this juice goes bad, it is one crate, and not the bottles of three shops.
5. A new version of an app also starts with a few users. This is called a canary release.
6. A canary is a small bird. Miners took one with them, because it felt bad air first.
7. And a check compares each answer with the bill, so the team sees an error in seconds.

### 16. The same order for both

**Picture:** A table that fills row by row: stop, go back, take back, test, open, find the reason. One column for the juice, one for the app.

1. This is the full order, for the juice and for the app.
2. First stop the harm: call the shops, or turn on the switch.
3. Then go back to what worked: the old caps, or the old revision.
4. Take back what is wrong: batch twelve, or the wrong requests and the job.
5. Then test, and only after that open the sale or the payments.
6. The search for the reason comes last, when nobody gets harm any more.

### 17. Try it

**Picture:** One page with the steps, the runbook. At the right a clock and Peter with a crate of good juice.

1. Do not wait for the first bad release. Practise now, when nothing is wrong.
2. Write the steps on one page, in this order. Such a page is called a runbook.
3. Add the name of the version that works now, because that is your way back.
4. Then break a copy of your app on purpose, and follow the page.
5. Measure the time from the alarm to the moment when payments start again.
6. If a step is slow or not clear, correct the page, and practise again.

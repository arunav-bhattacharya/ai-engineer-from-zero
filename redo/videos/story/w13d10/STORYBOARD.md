# Roll back a bad release: storyboard

**Claim:** Stop the harm first, then go back to the last good version, then clean up, test and open.

**The idea:** A new version reads the day of a bill in the wrong way, each rule says yes, and Zoe gets an alert. A farmer with sour juice stops the sale before he looks for the reason. Zoe does the same: kill switch, old revision, cancel, compare two lists, test, open.

| Real thing | In the story |
|---|---|
| The new release | The new caps |
| The kill switch | The three calls to the shops |
| The last good revision | The old caps |
| The test before you open | The taste of a new bottle |

## Where the comparison stops

1. The times come from the drill of this lesson, a simulation with fixed times: they do not measure Cloud Run.
2. The drill has no payment that already went out. Step 10 is a rule for the team, not a result of the drill.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The payments do not stop |  | 36 s |
| 2 | The alert |  | 27 s |
| 3 | Why no rule stopped it |  | 29 s |
| 4 | New caps for the juice |  | 23 s |
| 5 | He stops the sale first |  | 25 s |
| 6 | The switch in the app |  | 33 s |
| 7 | One second or thirty |  | 32 s |
| 8 | Back to the last good version |  | 27 s |
| 9 | Cancel the wrong payment |  | 25 s |
| 10 | What you cannot take back |  | 25 s |
| 11 | Two lists |  | 31 s |
| 12 | Test, then open |  | 30 s |
| 13 | Which step do you need? |  | 32 s |
| 14 | Dos and don'ts |  | 33 s |
| 15 | The whole picture, and your turn |  | 29 s |

Total: about 7:17.

### 1. The payments do not stop

**Picture:** Zoe with a phone in a white studio. A big machine, the new version, drops payment blocks onto a belt. Zoe looks for the bad line, and more blocks fall, now in clay with the wrong day. Then the name, Rollback: a large switch falls, the machine stops, and the old version slides in. The promise.

1. It is late in the evening, and your phone rings with an alert.
2. Your bill app, an AI helper with a new version since today, tells customers the wrong day to pay.
3. So you open the code, and you look for the bad line.
4. But while you read, the app does not stop, and the next wrong payment is ready.
5. Then one more, and one more.
6. You need a rollback: the way back to the last version that worked, with its steps in order.
7. In this video, you stop the harm in one second, go back, and clean up what stays behind.

### 2. The alert

**Picture:** A phone with the real alert text. Then the data 07/08 and the one changed line: month first, day first.

1. Zoe is the developer who gets the alert, and her team keeps this app alive.
2. The alert shows one real answer: pay the power bill on August seventh.
3. But on the bill, the last day is July eighth.
4. The power company sends this day as two numbers: seven, and then eight.
5. The old version read the month first, and the new version reads the day first.
6. One changed line makes each payment thirty days late.

### 3. Why no rule stopped it

**Picture:** The wrong payment goes along the money rules, and each one says yes. At the end the one check that compares with the bill says no.

1. The app has rules in its code, and each payment goes through them, also the wrong one.
2. The amount is right, so the first rule says yes.
3. The day is less than sixty days away, so the second rule says yes too.
4. Only one check finds the error: it compares each answer with the bill itself.
5. Zoe has this check, and it looks at the new version every ten seconds.
6. So the alert came fast, but what comes first now?

### 4. New caps for the juice

**Picture:** The barn with the press and a table with bottles. A bottle from near with its new cap. Then a sour bottle.

1. Peter, a farmer, knows this moment from his apple juice.
2. He fills bottles in his barn, and three village shops sell them.
3. This autumn, he buys new caps for the bottles, because they cost less.
4. The bottles look good, but then a shop calls: one bottle is sour.
5. Peter does not know why, and he knows only that the caps are new.

### 5. He stops the sale first

**Picture:** Peter phones the three shops, and the juice goes off the shelves. Then the old caps, the batch that comes back, the taste.

1. He can open bottle after bottle now, and look for the reason.
2. But that takes all day, and in that time the shops sell more bad juice.
3. So he calls the three shops first: please do not sell my juice today.
4. Then he takes the old caps again, and he gets the bad bottles back.
5. And only when he likes the taste of a new bottle, the shops can sell again.

### 6. The switch in the app

**Picture:** Two versions, one switch, and Pay. The switch goes on, and the payment blocks stop. The real setting and the real text of the app.

1. The team of Zoe has the same call to the shops, and it is called a kill switch.
2. It is one setting, and each version reads it before it asks for a payment.
3. Zoe turns it on, and from now on no new payment starts, in no version.
4. The app still answers questions, and it tells the customer that nothing was paid.
5. Keep this setting outside the code, in a store that all versions read.
6. If it is part of the code, you must release a new version to change it, and that is slow.

### 7. One second or thirty

**Picture:** Two lanes with the real drill. In the first, three clay requests come in during thirty seconds. In the second, the switch works after one second, and no clay request comes.

1. Is this one step so important? We tried it with a small copy of the service.
2. The new version gets one request in four, and one wrong payment waits before the alert.
3. In the first try, we only sent the customers back to the old version.
4. This change takes thirty seconds, and three more wrong payments came in.
5. In the second try, the switch came first.
6. It works after one second, and no other wrong payment came in.
7. So stop the harm first, and look for the reason last.

### 8. Back to the last good version

**Picture:** Cloud Run with two revisions. Twenty blocks, the customers, stand on 75 and 25 percent, then all go to the old one. The real command.

1. Now Zoe has time to go back.
2. Cloud Run, a service of Google that runs apps, saves each version that you release.
3. Such a saved version is a revision, and it never changes.
4. So the old one is still there, and it is the same as before.
5. One command sends all customers to it, and this is the rollback.
6. The new revision stays, with zero percent, so the team can study it tomorrow.

### 9. Cancel the wrong payment

**Picture:** The list of the payment requests from the drill, with the revision and the day. REQ-9 has the wrong day and gets cancelled.

1. The old version is back, but the new one left something behind: one wrong payment.
2. On the list of payments, each request has the name of the revision that made it.
3. Request nine came from the new revision, and it has the wrong day.
4. It still waits for the yes of the customer, so no money moved.
5. Zoe cancels it, and she does not touch the requests of the old revision.

### 10. What you cannot take back

**Picture:** A payment that is already out. Three tasks: find, tell, pay the fee.

1. But some customers already said yes, and their money is on its way.
2. No rollback takes this back, because it changes the app, and not the past.
3. So the team makes a list of these payments, tells each customer, and pays the late fees.
4. So it is good that each payment waits for a yes first.
5. The time before the yes is the time in which you can still cancel.

### 11. Two lists

**Picture:** The list of the service before the release and after the rollback. Two things are too many: a test address and a job. One difference has a reason.

1. Two more things can stay behind, and nobody sees them in the app.
2. The release also added a test address, and a job that starts by the clock.
3. Both still call the new revision, so the wrong day can come back.
4. How does Zoe find them? She saved a list of the service before the release.
5. She makes the list again, compares the two, and removes the address and the job.
6. Each difference needs a reason, and one can stay: the new revision with zero percent.

### 12. Test, then open

**Picture:** The two real test answers, each with a tick. The switch goes off. Then one bar of 41 seconds with its pieces to scale.

1. Everything is clean, but the switch is still on.
2. Zoe asks the app two questions with a known answer: the last day of the bill, and a payment.
3. This test only shows the payment, and it writes nothing on the list.
4. Both answers are right, so the switch goes off, and payments start again.
5. From the alert to this moment, our second try took forty-one seconds.
6. This is the recovery time: write it down each time, and you see which step is slow.

### 13. Which step do you need?

**Picture:** Three questions from top to bottom.

1. You need this plan for each app that can change something: money, data, or messages to people.
2. In a real case, three questions give you the order.
3. Does wrong work go on at this moment?
4. Then turn on the switch, before you read any code.
5. Did it start with a new version, a new prompt or a new model?
6. Then go back to the last one that worked.
7. Did the bad version write something?
8. Then find it by its revision, and cancel it or repair it.

### 14. Dos and don'ts

**Picture:** Two columns.

1. Some habits make the bad evening short.
2. Save the list of the service before each release.
3. Write the version on each payment and each message that the app makes.
4. Give a new version a small part of the customers first.
5. Practice the way back when nothing is wrong.
6. Do not look for the reason first.
7. Do not delete the bad version, because you need it to find the fault.
8. Do not open again without a test.
9. And do not forget the jobs and the test addresses.

### 15. The whole picture, and your turn

**Picture:** The machine of the opening one more time: switch, old version, clean list, test, open. Then three steps.

1. Look at the evening one more time.
2. The switch stops the payments, and the old version comes back.
3. The team cleans the lists, tests two answers, and opens the payments again.
4. And only then, somebody looks for the bad line.
5. Your turn: write these steps on one page, with the name of the version that works now.
6. Then start the drill of this lesson, and follow your page.
7. Measure the time, and repair the step that was slow.

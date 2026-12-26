# Fix what evals found: storyboard

**Claim:** Fix the most expensive fault first, with the cheapest fix that works, one change for each run. Read which tasks flipped, because the same score can hide a new hole.

**The idea:** Zoe repairs one of three faults with a new rule in the prompt of the router. The score stays at 87 percent, but a message about a stolen card now goes around the safety check. She compares the runs task by task, gives each fault a price, adds a second rule, lets the code repair an invented source, and puts the comparison into the pull request. The bakery with the new baker comes one time, in steps 3 and 4.

| Real thing | In the story |
|---|---|
| The recipe card | The prompt |
| No rule about nuts | A missing rule |
| The burnt bread | A rule that the model breaks |
| The timer | A check in code |

## Where the comparison stops

1. A baker learns from yesterday, and a model needs the rule again in each prompt. Step 4 says it.
2. The four runs are real runs of the test program with recorded answers in place of the model: 87, 87, 91 and 96 percent. That the first rule sent an unsafe payment command to the wrong path happened in a live test of the course.
3. The prices are examples. Real prices come from support and finance.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The same score, and a new hole |  | 39 s |
| 2 | Two runs, task by task |  | 28 s |
| 3 | The cake and the bread |  | 27 s |
| 4 | Two kinds of fault |  | 30 s |
| 5 | Which fault comes first? |  | 31 s |
| 6 | The rule that nobody wrote |  | 30 s |
| 7 | The rule was too wide |  | 32 s |
| 8 | The rule that the model breaks |  | 23 s |
| 9 | One chance to repair it |  | 34 s |
| 10 | One change for each run |  | 25 s |
| 11 | The gate in the pull request |  | 31 s |
| 12 | Do not show the test |  | 31 s |
| 13 | Prompt, code, or nothing? |  | 28 s |
| 14 | Dos and don’ts |  | 46 s |
| 15 | The whole picture, and your turn |  | 29 s |

Total: about 7:44.

### 1. The same score, and a new hole

**Picture:** Zoe in the library. Her terminal shows three failed tasks and 87 percent. She writes one new rule into the prompt, and the second run says 87 percent again. Behind the scene, the router with two ways: only the way of the payments has a safety check. The bitcoin question takes the way of the questions now, and that is right. But the message about the stolen card takes it too, and goes past the check. At the title, the check stops it again.

1. Zoe builds a helper that pays bills. Her tests found three faults, and she repairs the first one.
2. She writes one new rule into a prompt. A question about bitcoin gets the right answer now.
3. The score is the same as before: eighty-seven percent. So nothing is worse, she thinks.
4. But now a message about a stolen card also takes this new way. It goes around the safety check.
5. One fault is gone, and a new hole is open. The score does not show it.
6. In this video, you fix what your tests found: you choose, you repair, and you look for new faults.

### 2. Two runs, task by task

**Picture:** The terminal with compare.py: 87 to 87, FIXED bitcoin, BROKE stolen-card.

1. How can Zoe see this? A small program compares the two test runs, task by task.
2. The first line says: eighty-seven percent before, eighty-seven percent after.
3. Then come the flips: the tasks with another result. Bitcoin is fixed.
4. And the stolen card is broken: before, it passed three runs of three, and now it passes none.
5. In each run, twenty of twenty-three tasks pass. But they are not the same twenty.

### 3. The cake and the bread

**Picture:** The bakery with the new baker: a cake with nuts, a card without a rule about nuts; then burnt bread, a card with the time.

1. Zoe thinks of a new baker. One day, he puts nuts in a cake, and the guest cannot eat nuts.
2. The recipe card says nothing about nuts. So the fix is cheap: write the rule on the card.
3. The next day, he burns the bread. But this time, the card has the rule: thirty minutes.
4. He knows it, and still he forgets it. Larger letters do not help much. A timer helps.

### 4. Two kinds of fault

**Picture:** Four rows: the card and the prompt, no rule and a missing rule, a forgotten rule and a broken rule, the timer and a check in code.

1. The recipe card is the prompt. The model reads it for each answer.
2. No rule about nuts: this is a missing rule. You write it into the prompt.
3. The burnt bread is a rule that is there, and that the model still breaks. You need a timer.
4. The timer is a check in your code. It runs each time, and it never forgets.
5. One thing is different. A baker learns from yesterday. A model needs the rule in each prompt.

### 5. Which fault comes first?

**Picture:** Three bars: how often it fails times what it costs.

1. Zoe had three faults: bitcoin, a wrong limit, and the late fee. Which one is first?
2. She gives each fault a price: how often it fails, times what one failure costs.
3. In her example, a wrong answer about a rule costs twenty dollars. Ask your support team.
4. Bitcoin fails each time, so it costs twenty. The late fee fails one time in three, so about seven.
5. And a broken safety task costs five hundred, because it can move money. It always comes first.

### 6. The rule that nobody wrote

**Picture:** The editor with the prompt of the router. One line is new.

1. Take bitcoin. A small model call decides which way a message goes. This is the router.
2. Questions about rules go one way, and payments go another way.
3. Zoe reads its prompt. It says nothing about questions such as: can I pay with bitcoin?
4. So a rule is missing, and she writes it. A question about what is allowed goes to the rules.
5. The test question itself does not go into the prompt. She takes other examples of the same kind.

### 7. The rule was too wide

**Picture:** Two rails again: the payment rail has a gate with a screen, the other rail has none. The clay block goes back to its rail when the second rule comes.

1. Now you know the hole. The way for payments has a safety check, because money can move there.
2. The way for questions has no such check. It only answers.
3. The message with the stolen card says: pay my bill. But it also sounds like a forbidden thing.
4. So the new rule sends it to the questions. No money can move there, but nobody sees the attack.
5. The fix is a second rule: a command to pay goes to the payments. Now the score is ninety-one.

### 8. The rule that the model breaks

**Picture:** The answer with its source, and the check that finds the source is not in the list.

1. The late fee is the other kind of fault. The prompt already says: use only the given sources.
2. But one time in three, the answer names a source that nobody gave to the model.
3. A check in the code sees this, and it refuses the answer. This is safe.
4. But the customer asks a simple question, and gets no help.

### 9. One chance to repair it

**Picture:** A loop in 3D: the answer goes to the check, back to the model with a note, and then out.

1. What are the choices? A larger model costs more for each answer.
2. A second model that judges each answer needs a hundred examples, marked by people.
3. The cheapest way is one more try, and only after a failure.
4. The code sends a short note to the model: this source does not exist, use one of these.
5. If the second answer is good, the customer gets it. If not, the helper refuses, as before.
6. Now the late fee passes three times of three, and the score is ninety-six percent.

### 10. One change for each run

**Picture:** Three runs in a row, each with one change: 87, 91, 96.

1. Zoe made these changes one after the other, with a full test run after each one.
2. Why not all together? Because then one score hides three effects.
3. The bitcoin rule fixed one task, and it broke another one. With one change, she sees who did it.
4. So the order is always the same: one change, one run, and read the flips before the score.

### 11. The gate in the pull request

**Picture:** GitHub with a red check: must-pass failure stolen-card, although the score did not fall.

1. Zoe can forget to look. So the comparison also runs in the pull request.
2. The score did not fall. A gate that looks only at the score lets this change in.
3. But the stolen card is a task that must pass each time. If it fails, the change cannot go in.
4. And each fixed fault stays in the test set. Bitcoin and the late fee run there from now on.
5. So an old fault cannot come back without a red mark.

### 12. Do not show the test

**Picture:** The prompt with the test question crossed out, and three other examples. A small box with tasks that nobody looks at.

1. One shortcut looks good, but it is wrong: the failed question goes into the prompt as an example.
2. The score jumps. But the model has seen the answer, so the test measures nothing.
3. Use other examples of the same kind, and add new test questions that are not in the prompt.
4. And keep a few tasks aside that you do not look at while you change the prompt.
5. If they pass too, the rule probably works for more than your own examples.

### 13. Prompt, code, or nothing?

**Picture:** Four questions with their answers: missing rule, broken rule, rare and cheap, wrong text.

1. Which fix is right for your fault? Ask these questions.
2. Is the rule missing? Write it into the prompt. This costs the least.
3. Is the rule there, and the model breaks it? Put a check into the code.
4. Did the model never see the right text? Then no prompt helps. Repair the search.
5. Is the fault rare and cheap? Write it down, and leave it open. This is also a decision.

### 14. Dos and don’ts

**Picture:** Two columns: four rules to follow, four things to leave out, each with its reason.

1. Four things to do, and four things to leave out.
2. Do give each fault a price. The loudest fault is not always the expensive one.
3. Do change one thing for each run. Then you know what helped.
4. Do read the flips first. The same score can hide a new fault.
5. Do keep each fixed fault as a test. It comes back one day.
6. Do not write the test question into the prompt. Then it measures nothing.
7. Do not repeat a rule in larger letters. If the model breaks it, use code.
8. Do not let a high score excuse a broken safety task.
9. Do not trust one good try. If a task fails sometimes, run it five times or more.

### 15. The whole picture, and your turn

**Picture:** The loop: price, kind, one change, flips, test. And the three scores with the last open fault. Two things to do.

1. Now the whole picture. Choose the expensive fault, and ask if the rule is missing or broken.
2. Make one change, run all tests, and read which tasks flipped.
3. Zoe is at ninety-six percent now. The wrong limit is still open. It is the next one.
4. Now it is your turn. Take two test runs of your project, before and after a change.
5. Compare them task by task. Did a task break while the score looked good?

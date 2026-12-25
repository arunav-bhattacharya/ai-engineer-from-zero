# User feedback: signals, design and traps: storyboard

**Claim:** Use feedback to choose which answers to read, and let your tests decide if the bot is good.

**The idea:** Mia gets a wrong date from the help chat of a bill app, and she leaves without a vote. A restaurant has the same problem: almost nobody fills in the comment card, but the cook sees each plate that comes back. In the app, the plates are what users do: they copy, they stop, they ask again. Each sign leads to one answer, and the worst answers become tests.

| Real thing | In the story |
|---|---|
| The vote with the thumbs | The comment card |
| What users do after an answer | The plates that come back |
| One answer of the bot | One dish |

## Where the comparison stops

1. A plate does not show how the meal was made. Each answer has a full record of its steps. Step 4 says it.
2. The logs of the week are practice logs. All the numbers come from them.
3. The signs are only hints. Step 8 shows two of them with another meaning.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A wrong answer, no vote | Flat | 30 s |
| 2 | The comment card | 3D | 16 s |
| 3 | The plates come back | 3D | 22 s |
| 4 | Each part in your app | Both | 24 s |
| 5 | How rare is a vote? | Flat | 18 s |
| 6 | Ask late, ask for one tap | Flat | 35 s |
| 7 | What users do | Flat | 20 s |
| 8 | One sign can mean two things | Flat | 27 s |
| 9 | Each sign knows its answer | Flat | 13 s |
| 10 | Which answer gets the bad mark? | Flat | 15 s |
| 11 | The answer before it | Flat | 23 s |
| 12 | What the script misses | Flat | 25 s |
| 13 | One hundred percent on day six | Flat | 22 s |
| 14 | Upset users click more | Flat | 28 s |
| 15 | Do not chase the thumbs | Flat | 15 s |
| 16 | Feedback tells you where to read | Flat | 25 s |
| 17 | From a trace to a test | Flat | 23 s |
| 18 | Find the answers that nobody marked | Flat | 30 s |

Total: about 6:51.

### 1. A wrong answer, no vote

**Picture:** The chat with the two thumbs, the dashboard that shows only votes, and the question of the video.

1. Mia asks the help chat when AutoPay takes the money, and the bot gives a wrong date.
2. Two thumbs appear under the answer.
3. Mia does not touch them, and she leaves.
4. The dashboard of your team shows only the thumbs.
5. So nobody sees this fault.
6. Most users are like Mia.
7. They do not vote, but they still tell you something.
8. So how do you find the bad answers, when almost nobody votes?
9. Keep that question in mind.

### 2. The comment card

**Picture:** The restaurant with a card on each table. Ten cards, one with words on it.

1. Mia knows this from a restaurant.
2. On each table lies a comment card, and almost nobody writes on it.
3. The guests who write are mostly very happy or very angry.
4. So the owner cannot learn much from the cards alone.

### 3. The plates come back

**Picture:** The kitchen with the cook. Three plates, three signs.

1. But the cook sees each plate that comes back.
2. An empty plate is a good sign.
3. A half full plate is a warning.
4. And a plate that a guest sends back is a clear failure.
5. One plate can mislead: perhaps the guest was not hungry.
6. So the cook looks for the same dish on many plates.

### 4. Each part in your app

**Picture:** Three rows: the thing of the restaurant at the left, the part of the app at the right.

1. Now give each part a place in your app.
2. The comment card is the vote with the thumbs.
3. The plates are what users do: they copy, they stop, they ask again.
4. The dish is one answer of your bot.
5. One thing is better in your app.
6. A plate does not show how the meal was made, but each answer has a full record.

### 5. How rare is a vote?

**Picture:** One long bar for all answers. The part with a vote is small.

1. First, how rare is a vote?
2. The lab has practice logs of one week.
3. They are made up.
4. Of one thousand seven hundred and eighty-three answers, one hundred and thirty-eight got a thumb.
5. That is about eight percent, and this share is called the coverage.

### 6. Ask late, ask for one tap

**Picture:** Three moments and what the page shows, then three rules.

1. A vote is still the clearest signal, because a person tells you on purpose.
2. But each tap is work, so ask with care.
3. Ask nothing while the answer streams, because nobody knows yet if it is good.
4. After the answer, show two thumbs, and one tap is enough.
5. After a full task, such as a scheduled payment, you can ask one question.
6. Did this get it done?
7. A comment stays optional.
8. And tell people what their feedback changes.
9. Ask late, ask for one tap, and always show the coverage next to the rate.

### 7. What users do

**Picture:** Four actions row by row, each with what it often means.

1. Mia did not vote, but every user leaves signs.
2. You do not have to ask for them.
3. A copy often means that the answer was good.
4. A stop, or a click for a new answer, often means that it missed.
5. If a person edits a draft, the edit shows exactly what was wrong.

### 8. One sign can mean two things

**Picture:** The other meaning of a copy and of a stop. Then three signs on day four, next to a normal day.

1. But each sign can mean two things.
2. Perhaps a user copies a wrong answer into a complaint.
3. Perhaps a user stops because the answer was only too long.
4. So wait for several signs that move together.
5. In the practice week, day four shows this.
6. More people ask for a new answer, more people ask again in other words, and fewer people copy.
7. That is much stronger than one sign alone.

### 9. Each sign knows its answer

**Picture:** The log with the trace id, and the trace that it leads to.

1. Each sign goes to the logs with the trace id of its answer.
2. The trace is the full record of that request, and you need it soon.
3. Never trust one signal alone.

### 10. Which answer gets the bad mark?

**Picture:** Two questions and two answers. A question mark at each answer.

1. Now think of a user who stays in the chat, and asks the same thing again in new words.
2. Pause, and make a guess.
3. Which answer gets the bad mark: the one before this message, or the one after it?

### 11. The answer before it

**Picture:** The mark goes to the first answer. The two questions, word by word, and the score.

1. The one before.
2. The second question tells you that the first answer failed.
3. The new answer has no judgment yet.
4. A small script can find such a repeat.
5. It counts the words that both questions share, and divides them by all the different words.
6. If the result is over a line, here zero point four, it counts as a repeat.

### 12. What the script misses

**Picture:** A repeat with other words. Then a complaint, and the wish for a person.

1. This method is crude.
2. In the lab, it misses a repeat about the late fee, because the user chose other words.
3. So bigger teams ask a small model to label the messages.
4. Other messages also judge the answer before them.
5. A complaint is the clearest one.
6. If the user asks for a person, the bot failed.
7. Charge the next message to the answer before it.

### 13. One hundred percent on day six

**Picture:** The rate for each day, then the new page that hides the thumbs.

1. On day six of the practice week, the thumbs up rate jumps to one hundred percent.
2. Is the bot better now?
3. No.
4. On that day, a new page went out.
5. It shows the thumbs only after a user copies the answer.
6. So only pleased users can vote.
7. The bot is the same.

### 14. Upset users click more

**Picture:** Two bars with one scale. Then two replies, and which one gets the thumb.

1. The opposite also happens.
2. In the full week, twenty percent of all answers were bad.
3. But among the answers with a vote, it was forty-five percent.
4. Upset users click more.
5. People also vote for style.
6. A long, sure and friendly answer can beat a correct one.
7. For a bill-pay bot, this is the worst trap.
8. A user likes to hear that no late fee exists, also when that is false.

### 15. Do not chase the thumbs

**Picture:** Two goals for the bot, the few voters in a crowd, and two versions of the page.

1. So do not tune the bot to get more thumbs.
2. You get answers that please people, and not answers that are right.
3. The votes describe the voters.
4. Compare rates only within one version of the page.

### 16. Feedback tells you where to read

**Picture:** Four signals lead to one trace. The answer and the help text side by side.

1. So what is feedback good for?
2. It tells you where to read.
3. Each signal has a trace id, so it leads to one answer.
4. In the lab, the worst answer got a thumbs down, a stop, a new try and a repeat.
5. You open its trace.
6. The bot said that AutoPay runs on the due date.
7. The help text says two days before.

### 17. From a trace to a test

**Picture:** The test case with its fact. Then the list of traces to read.

1. Now this question becomes a test case, with the right fact in it.
2. When somebody changes the bot, the test tells you if the fault is gone.
3. Read the worst traces first.
4. Then read a few random ones with no vote, because voters are not typical.
5. Feedback picks the traces that you read.
6. The tests judge the bot.

### 18. Find the answers that nobody marked

**Picture:** The rules row by row, then the lab.

1. How do you find the bad answers, when almost nobody votes?
2. You read what people do, and you follow each signal to its trace.
3. Ask for one tap, after the answer.
4. Wait for several signs that move together.
5. Charge a repeat to the answer before it.
6. And do not use the thumbs as your score, because they describe the voters.
7. Now go to the lab on the page.
8. Find what broke on day three, and write two tests for it.

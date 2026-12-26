# User feedback: signals, design and traps: storyboard

**Claim:** Few people vote, and the ones who do are not typical; so read what people do after an answer, use it to choose the traces that you read, and let tests decide what is right.

**The idea:** A bot gives a wrong date, nobody votes, and the dashboard shows no problem. Emma reads the signals in the logs: copies, stops, repeats. She sees why the votes mislead, opens the trace of the worst answer, and turns it into a test. The comparison comes one time: a cook who looks at the plates that come back.

| Real thing | In the story |
|---|---|
| The vote with the thumbs | The comment card |
| The signals | The plates that come back |
| One answer | One dish |
| You | The cook |

## Where the comparison stops

1. The restaurant is in step 3, and step 4 gives each part its place. All other steps show software.
2. A plate does not show how the dish was made. Each answer of a bot has a trace.
3. The logs are made up for practice (feedback/make_fake_logs.py). All numbers come from real runs of feedback/signals.py and feedback/bias_check.py on these logs.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The fault that nobody reported |  | 40 s |
| 2 | What the dashboard shows |  | 37 s |
| 3 | The plates come back |  | 30 s |
| 4 | What each part means |  | 20 s |
| 5 | How to ask for a vote |  | 32 s |
| 6 | What people do |  | 33 s |
| 7 | Wait for several signals |  | 32 s |
| 8 | The next message is a judge |  | 29 s |
| 9 | A small script finds the repeat |  | 35 s |
| 10 | Who gives a vote? |  | 32 s |
| 11 | One hundred percent in one night |  | 36 s |
| 12 | From a signal to a test |  | 34 s |
| 13 | Which feedback do you need? |  | 31 s |
| 14 | Dos and don’ts |  | 45 s |
| 15 | The whole picture, and your turn |  | 34 s |

Total: about 8:20.

### 1. The fault that nobody reported

**Picture:** A customer with a phone. At the right, a floor with sixty solid tiles, each one is an answer. Only five tiles stand up, the ones with a vote, and the dashboard counts only them. At the name of the topic, a wave of light goes over the floor, and the wrong answers rise and turn to clay.

1. A customer asks your bot when the automatic payment takes the money.
2. The bot gives a wrong date, so the account is empty on that day, and the payment fails.
3. Two thumbs stand under the answer, but the customer does not touch them.
4. So your dashboard shows no problem, and the next customers get the same wrong date.
5. In our practice logs, only eight of a hundred answers got a vote.
6. The cure is a second kind of user feedback: the things that people do after an answer.
7. In this video, you read these signals, learn why votes mislead, and turn one signal into a test.

### 2. What the dashboard shows

**Picture:** Emma at the left. The dashboard with one number. Next to it, the practice logs: answers, votes and the share of votes.

1. Emma is a developer, and her team looks at one number: the share of thumbs up.
2. To see how good this number is, she takes the practice logs of one week.
3. They are made up, but they have the same form as the logs of a real chat app.
4. The week has about eighteen hundred answers, and fewer than a hundred and forty have a vote.
5. The share of answers with a vote is the coverage, and here it is eight percent.
6. So for each answer with a vote, about twelve others say nothing on the dashboard.

### 3. The plates come back

**Picture:** A restaurant: a guest, a comment card on the table, and the cook who sees the plates that come back.

1. A cook knows this problem from the restaurant.
2. On each table lies a comment card, but almost nobody writes on it.
3. The guests who write are mostly very happy or very angry.
4. But the cook sees each plate that comes back to the kitchen.
5. An empty plate is a good sign, and a full one is a bad sign.
6. One plate can mislead, because perhaps the guest was not hungry, so the cook looks at many plates.

### 4. What each part means

**Picture:** A table with four rows: in the restaurant, in your app.

1. The comment card is the vote with the thumbs.
2. The plates are the signals: things that people do after an answer.
3. The dish is one answer of your bot.
4. And the cook is you, but you have more: each answer has a record of how it was made.

### 5. How to ask for a vote

**Picture:** A phone with a chat: the answer comes, then two thumbs, then one question after a payment.

1. A vote is still the clearest sign, because a person gives it on purpose.
2. But each tap is work, so ask at the right moment.
3. Do not ask while the answer still comes in, because nobody has read it yet.
4. After the answer, show two thumbs, so that one tap is enough.
5. After a full job, such as a payment, you can ask one question: did this work for you?
6. And say what happens with a vote, because then more people give one.

### 6. What people do

**Picture:** Four cards: copy, a new answer, stop, a changed text. Each one with a meaning.

1. Now to the signals, because each user gives them, and you do not have to ask.
2. If a person copies the answer, it was probably good.
3. If a person clicks for a new answer, the first one probably missed the point.
4. If a person stops the answer, it probably went the wrong way.
5. And if a person changes a text that the bot wrote, the change shows exactly what was wrong.
6. Your app writes each signal into the log, with the number of the answer.

### 7. Wait for several signals

**Picture:** Seven days as columns of solid blocks. On days three and four, three signals grow together, and the copies fall.

1. But one signal can mean two things.
2. Perhaps a person copies a wrong answer, only to send it with a complaint.
3. Perhaps a person stops an answer, only because it was too long.
4. So look for several signals that move together, as on day three and day four of the practice week.
5. More people want a new answer, more people ask again, and more people complain.
6. At the same time, fewer people copy, and this is much stronger than one signal alone.

### 8. The next message is a judge

**Picture:** Four solid blocks: question, answer, the same question again, a new answer. The mark goes back to the first answer.

1. The strongest signal is often the next message.
2. A customer asks: how much is the late fee, and the bot answers.
3. Then the customer asks the same thing again, in other words.
4. Which answer does this second question judge, the one before it or the one after it?
5. The one before it, because it did not help.
6. So write the bad mark to the first answer, and the new answer has no mark yet.

### 9. A small script finds the repeat

**Picture:** Two questions as rows of word blocks. Three words are in both. Three of seven is zero point four three. Then a repeat that the script misses.

1. A small script can find such a repeat, with no model.
2. It leaves out very short words, and then it counts the words that are in both questions.
3. Here, the words the, late and fee are in both, and together there are seven different words.
4. Three of seven is zero point four three, over the limit of zero point four, so this is a repeat.
5. But another customer uses completely different words, and the script misses it.
6. Larger teams use a small model for this job, but the script is a good start.

### 10. Who gives a vote?

**Picture:** Two glass trays: all answers with twenty percent clay, the answers with a vote with forty-five percent clay.

1. Now back to the votes, because the ones that you get can mislead.
2. In the practice week, twenty percent of all answers were bad.
3. But among the answers with a vote, it was forty-five percent.
4. Angry people click more often, so the votes do not show the normal user.
5. This is called selection bias: the people who answer are different from the people who do not.
6. And a long and friendly answer gets a thumbs up, also when it is false.

### 11. One hundred percent in one night

**Picture:** The rate of thumbs up for seven days as solid columns. On day six it jumps to 100. Then the new page: the thumbs come only after a copy.

1. On day six, the share of thumbs up jumps to one hundred percent.
2. Is the bot better now? Emma looks at the signals, and they are the same as before.
3. Then she finds the cause: on that day, a new version of the page went live.
4. It shows the thumbs only after a person copies the answer, so almost only happy people can vote.
5. So compare a rate only with the same version of the page.
6. And do not tune the bot for more thumbs, or it learns to please people, and not to be right.

### 12. From a signal to a test

**Picture:** A path of solid blocks: signal, trace, cause, test. The wrong date in the trace and the right one in the help text.

1. So what is all this feedback good for? It tells you where to read.
2. A script gives each answer points for its bad signals, and one answer is at the top.
3. This customer stopped it and asked again, so Emma opens its trace, the record of each step.
4. The bot said: on the due date, but the help page says: two days before it.
5. She writes a test with this question and the right date.
6. If somebody changes the bot, this test shows at once if the fault comes back.

### 13. Which feedback do you need?

**Picture:** Three questions with an answer.

1. Which feedback do you need? Ask three questions.
2. Do you want to know where the bot fails?
3. Then sort the answers by their signals, and read the worst ones.
4. Do you want to know if a change made the bot better?
5. Then run your tests, because a vote does not say what is right.
6. Do you want to know if people like the page?
7. Then ask them, with one tap, after the job is done.

### 14. Dos and don’ts

**Picture:** Two columns, each line with its reason.

1. Four things help.
2. Show the coverage next to each rate, because a rate of a few votes says little.
3. Write each signal with the number of its answer, because you want to open the trace later.
4. Read some answers with no signal too, because voters are not the normal users.
5. Make a test from each real fault, because then it cannot come back in silence.
6. And do not do these three things.
7. Do not trust one signal alone, because it can mean two things.
8. Do not use the thumbs as your score, because people vote for friendly answers too.
9. Do not send the full chat to another company with a vote, because it can hold private data.

### 15. The whole picture, and your turn

**Picture:** The full path as solid blocks: answer, signals, the worst answers, trace, test. Under it, one task for the project of the viewer.

1. So the wrong date from the start does not stay hidden.
2. Most customers give no vote, but some of them ask again, and some stop the answer.
3. These signals bring the answer to the top of the list, and its trace shows the fault.
4. The test then keeps the right date in the bot.
5. Now open the logs of your own app, or of a search box.
6. Find people who ask the same thing two times in a row.
7. Read the answer between the two questions.

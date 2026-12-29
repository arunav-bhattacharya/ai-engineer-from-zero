# Review: your own model: storyboard

**Claim:** Do not answer the question about your own model with an opinion. Open three screens, the test run, the wait times and the shutdown list, and write down three numbers.

**The idea:** A vendor switches a model off, and the manager wants an answer in one hour. Olivia opens three screens, uses the rules of the section, and writes half a page.

| Real thing | In the story |
|---|---|
| The headache | The wait of a customer |
| The checks of the doctor | The time of each stage |
| The glass of water | The repair that fits the cause |
| The strong pill | A larger computer |

## Where the comparison stops

1. A doctor can ask you how you feel. A server only answers with numbers that you record.
2. In steps 10 to 12, the units are those of the page: one kilobyte is 1,024 bytes. The free 15.4 GB of the card are 14,687 of these megabytes (labs/w11/fit_steps.py).

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The model that is gone |  | 35 s |
| 2 | Three questions, three screens |  | 36 s |
| 3 | Screen one: the test run |  | 30 s |
| 4 | Facts, or a habit? |  | 28 s |
| 5 | A headache at the doctor |  | 31 s |
| 6 | Measure before the pill |  | 24 s |
| 7 | Screen two: the wait times |  | 29 s |
| 8 | Each stage has its own repair |  | 28 s |
| 9 | How many customers fit? |  | 29 s |
| 10 | The notes on one token |  | 33 s |
| 11 | The notes on a long text |  | 49 s |
| 12 | Divide the free memory |  | 42 s |
| 13 | Screen three: the shutdown list |  | 30 s |
| 14 | The training that must not start again |  | 31 s |
| 15 | Do you need a model of your own? |  | 29 s |
| 16 | Dos and don'ts |  | 35 s |
| 17 | Half a page for the manager |  | 30 s |

Total: about 9:10.

### 1. The model that is gone

**Picture:** A customer with a phone. A voice message flies along a cable to a large block, the model of the vendor. The light of the block goes out, the plug falls, and the message turns to clay. Then three screens rise in front, and each one shows a number.

1. A customer sends a voice message to your app. Yesterday, the app turned it into text.
2. Today, only an error comes back. The vendor switched this model off, on a date that nobody read.
3. Your manager asks: do we need our own model? And must we train it?
4. You have one hour for the answer, and an opinion is not enough.
5. This is the review of the section about your own models, from the choice to the crash.
6. In this video, you learn to answer with three numbers: how good, how fast, and how long it stays.

### 2. Three questions, three screens

**Picture:** The message of the manager, Olivia, and three windows: the test run, the wait times, the shutdown list.

1. Olivia, the developer, writes a new model name into the code. The voice messages work again.
2. But her label job uses the same vendor. It puts a label on thousands of messages each day.
3. Must this job run on a model of our own? She cuts the question into three small ones.
4. Is our own model good enough? The first screen, a test run, shows that.
5. Is it fast enough for all customers? The second screen, the times of the server, shows that.
6. How long does the model of the vendor stay? The third screen, its shutdown list, shows that.

### 3. Screen one: the test run

**Picture:** The terminal with three results for the same forty-eight messages: 0, 37, 40.

1. The first screen is a test with forty-eight messages that need a label.
2. A small open model gets one line of instruction. It writes long texts, so zero labels are right.
3. With a long prompt, one rule for each label, the same model gets thirty-seven right.
4. Then Olivia trains a small add-on, an adapter, and keeps the short prompt. Now forty are right.
5. So the model can do this job. And the long prompt gets most of the way, with no training.

### 4. Facts, or a habit?

**Picture:** 3D: two trays of glass. Cards with facts go to the left one, search. Cards with habits go to the right one, training.

1. When does training help? Ask what is missing: a fact, or a habit?
2. A fee, a price or a new rule is a fact. It can change tomorrow.
3. So give the model the right text with the question. This is retrieval, or RAG.
4. A fixed label, a fixed form or a tone is a habit. It stays the same for months.
5. A habit is a good job for training, when a long prompt is not enough.

### 5. A headache at the doctor

**Picture:** 3D: the room of a doctor. Olivia sits there, and the doctor measures three things before she gives anything.

1. The second screen is about speed. When a model is slow, many people buy a larger computer at once.
2. Olivia knows this from her doctor. She came with a headache, and she wanted a strong pill.
3. The doctor gave her nothing. First came the blood pressure, and then a look at her neck.
4. Then came a question: how much water did you drink today? It was one small coffee.
5. So she got a large glass of water, and the pill stayed in the box.

### 6. Measure before the pill

**Picture:** A table that fills row by row: at the doctor, at the server, what to do.

1. A slow model is like this headache.
2. The headache is the wait of a customer. It does not say where the cause is.
3. The checks of the doctor are the times of each stage.
4. The water is the repair that fits the cause.
5. And the strong pill is a larger computer. It costs money each month, and the cause can stay.

### 7. Screen two: the wait times

**Picture:** 3D: a request goes through three stations: wait, read, write. Under them two bars: 0.09 seconds and 2.5 seconds.

1. A request waits for a place, then the model reads the prompt, and then it writes.
2. Olivia sends one short question. The first word comes after nine hundredths of a second.
3. Then she puts a long text before the same question. Now it takes two and a half seconds.
4. After the first word, both answers come at the same speed.
5. So here, the long text makes the difference. The model must read it before the first word.

### 8. Each stage has its own repair

**Picture:** A table with three rows: what you see, the stage, the repair.

1. Do the requests wait in a line? Then you need more places, and a shorter prompt does not help.
2. Is the first word late after a long prompt? Then cut the text, or save what stays the same.
3. Is each later word slow? Then the numbers of the model often travel too slowly. Make them smaller.
4. Change one thing, and measure again.
5. If you change three things, you do not know which one helped.

### 9. How many customers fit?

**Picture:** 3D: a tray of glass, the card. A large block for the weights, and one smaller block for each customer until the tray is full.

1. The computer card has a fixed memory. First, the numbers of the model must fit.
2. Then each customer needs a place too. The model keeps notes on each token, a small piece of text.
3. These notes are called the KV cache. They grow with the length of the text.
4. So one customer with a very long text can take the place of ten others.
5. Add both: the model one time, and the notes for each customer at the same time.

### 10. The notes on one token

**Picture:** The formula as blocks, for one layer: 4 parts with 256 numbers are 1,024; times 2 bytes is 2,048; two lists, key and value, are 4,096 bytes.

1. You can calculate the notes by hand. The numbers are in the settings file of the model.
2. We take one small model. For each token, a layer keeps two lists: the key and the value.
3. One list has four parts, with two hundred fifty-six numbers in each part.
4. Four times this is one thousand twenty-four numbers.
5. Each number takes two bytes. So one list takes about two thousand bytes.
6. The two lists together take about four thousand.
7. This is four kilobytes, for one token in one layer.

### 11. The notes on a long text

**Picture:** Thirty-four equal blocks of 128 megabytes, together 4,352. Then twenty-nine of them shrink to 4 megabytes each: 640 plus 116 is 756.

1. Now one customer sends a very long text: about thirty-two thousand tokens.
2. Four kilobytes for each token are one hundred twenty-eight megabytes, for one layer.
3. The model has thirty-four layers, and each one needs the same. So multiply.
4. That is about four thousand three hundred fifty megabytes.
5. If each layer keeps notes on the full text, one customer needs more than four gigabytes.
6. But most layers of this model keep only the last part of the text, a window.
7. Here, five layers keep the full text. Five times one hundred twenty-eight is six hundred forty.
8. The other twenty-nine keep only the last thousand tokens. That is four megabytes for each layer.
9. Twenty-nine times four is one hundred sixteen. The sum is seven hundred fifty-six megabytes.
10. Then one customer needs less than one gigabyte.

### 12. Divide the free memory

**Picture:** A tray of glass, the card. The model takes 8.6 of 24 gigabytes. In the rest, 14,700 megabytes, three large blocks fit, and then nineteen small ones.

1. Now the card. It has twenty-four gigabytes, and the numbers of the model take eight point six.
2. The rest is for the notes: fifteen point four gigabytes. In the megabytes of our calculation, that is about fourteen thousand seven hundred.
3. First, each layer keeps the full text. One customer needs four thousand three hundred fifty.
4. How many times does this fit into the rest?
5. Three times. For a fourth customer, the room is too small.
6. With the windows, one customer needs seven hundred fifty-six. This fits nineteen times.
7. On a card with twenty-four gigabytes, nineteen customers fit, and not three.
8. A real server also needs some memory for itself. So plan with a little less.

### 13. Screen three: the shutdown list

**Picture:** The page of the vendor with dates, and the search in the code that finds the old name.

1. The third screen is the page of the vendor with the planned shutdowns.
2. Each line has the name of a model, a date, and the new name.
3. Olivia looks for the names in her code. The model of her label job stops too, in January.
4. She writes the date down. And from now on, a small test looks at the list each week.
5. A model on your own computer does not stop on such a date. But then the updates are your work.

### 14. The training that must not start again

**Picture:** 3D: a track with forty-five blocks. Files are saved at step twenty and forty. At forty-five the track breaks, and the run goes on from forty.

1. If we train our own model, one more thing can go wrong. The computer can stop in the night.
2. The run saves a file at every twenty steps. This is a checkpoint.
3. It also sends a sign of life with the name of the last file. This is a heartbeat.
4. At step forty-five, the computer stops.
5. The next try reads the last sign, loads the file of step forty, and goes on.
6. So only five steps run again, and not all of them.

### 15. Do you need a model of your own?

**Picture:** Three questions, each with yes and what to do.

1. You get this question in each team that pays for a model.
2. Must the data stay in your house? Then test an open model first.
3. Do you send millions of small, equal jobs? Then a small model of your own can be cheaper.
4. Do you need the best answers for hard questions? Then stay with the vendor, and watch the dates.
5. Many teams do both: the small job on their own model, and the hard one at the vendor.

### 16. Dos and don'ts

**Picture:** Two columns: do and do not, each line with its reason.

1. Keep the same test for all models, because only then can you compare them.
2. Read the license of an open model, because some of them have limits for large companies.
3. Keep the old version of your own model, because you want to go back in one minute.
4. Do not train to teach facts, because the facts change, and the model does not.
5. Do not buy a larger computer before you measure, because the cause can be a long prompt.
6. Do not use a model name in ten places, because one day you must change it.

### 17. Half a page for the manager

**Picture:** The page that Olivia writes: three lines with a number each, one decision, one date.

1. Now Olivia writes half a page.
2. One: our own model gets forty of forty-eight labels right.
3. Two: with a short prompt, the first word comes after nine hundredths of a second.
4. Three: the model of the vendor stops in January. So the label job moves to our own model before.
5. Now it is your turn. Close the lesson, and write these three lines for your own app.
6. If one number is missing, you know which screen to open.

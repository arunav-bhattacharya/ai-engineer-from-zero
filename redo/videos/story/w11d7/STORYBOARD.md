# Review: storyboard

**Claim:** Do not guess what is wrong with your own model: measure, find the stage that causes it, and change only that.

**The idea:** A manager asks Olivia if the company should run and fine-tune its own model. She must give the whole answer in three minutes. One day the model is slow, and she must not change things at random. Her doctor shows the order: she measures first, then she finds the cause, and a glass of water helps where a strong pill does nothing. The same order gives the memory plan, the dates and the training run that survives a crash.

| Real thing | In the story |
|---|---|
| The slow first word | The headache |
| The three stages of a request | The three checks of the doctor |
| The repair for the stage that causes it | The glass of water |
| A bigger computer | The strong pill |

## Where the comparison stops

1. A doctor knows many causes. A request has only three stages, so you can measure all of them.
2. The training, the cache and the dates have no partner at the doctor. They are flat.
3. The counts and dates come from the page: the settings of Gemma 3 4B and Llama 3.1 8B, and the deprecations page of OpenAI.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Three minutes for an answer | Flat | 33 s |
| 2 | Choose, then train for habits | Flat | 24 s |
| 3 | A small adapter | Flat | 26 s |
| 4 | A slow first word | Flat | 23 s |
| 5 | The headache | 3D | 27 s |
| 6 | Who is who | 3D and flat | 17 s |
| 7 | Three stages, three repairs | Flat | 21 s |
| 8 | Symptoms come in pairs | Flat | 15 s |
| 9 | How many users fit | Flat | 21 s |
| 10 | A window saves memory | Flat | 20 s |
| 11 | Calculate it by hand | Flat | 11 s |
| 12 | Numbers to remember | Flat | 21 s |
| 13 | Dates that stop your code | Flat | 25 s |
| 14 | Save the work on the way | Flat | 30 s |
| 15 | Go on from step forty | Flat | 24 s |
| 16 | The answer in three minutes | Flat | 33 s |

Total: about 6:12.

### 1. Three minutes for an answer

**Picture:** Olivia, the manager and the question. Ten lesson cards must fit into three minutes.

1. A manager comes to Olivia with one question.
2. Do we run our own model, and do we fine-tune it?
3. Ten lessons hold the answer.
4. But the manager has three minutes, and an interviewer gives you no more than that.
5. Olivia can read all her notes again.
6. That feels like work, but it tests nothing.
7. It is better to close the notes and answer from memory.
8. So can you give the full answer in three minutes?
9. Keep that question in mind, and answer along with Olivia.

### 2. Choose, then train for habits

**Picture:** A path: license, own cases, a good prompt. Then the branch: facts go to documents, habits go to fine-tuning.

1. Olivia starts with the choice of a model.
2. She reads the license, and she tests open and closed models on her own cases.
3. Then comes the training.
4. First, she measures a good prompt.
5. If the model needs facts, she gives it documents to read.
6. That is RAG.
7. If the model needs a habit, such as fixed labels, she chooses fine-tuning.

### 3. A small adapter

**Picture:** The large model, the small adapter on top, clean rows, the server with people.

1. She does not train the full model.
2. She trains a small adapter on top of it.
3. Her rows are clean, with no copies and no test messages in them.
4. Then she serves the model.
5. Now memory and speed decide how many people can use it.
6. Say this path aloud, with one reason for each step.
7. The core is short: RAG for facts, and training only for habits.

### 4. A slow first word

**Picture:** A phone waits. The guess. Then the three stages on one line: queue, read, write.

1. The model runs, but one day a customer waits a long time for the first word.
2. Pause, and make a guess.
3. What does Olivia change first?
4. She changes nothing yet.
5. She measures.
6. A request has three stages.
7. It waits in a queue, then the model reads the prompt, and then it writes the answer word by word.

### 5. The headache

**Picture:** The doctor's room: Olivia with a headache, the box of pills stays closed, two checks and one question, then the glass of water.

1. Olivia knows this order from her doctor.
2. She comes in with a headache, and she asks for a strong pill.
3. The doctor gives her nothing yet.
4. First she measures the blood pressure, then she checks the neck.
5. Then she asks one question: how much water did you drink today?
6. Olivia drank only one small coffee.
7. So the repair is a large glass of water, and the pill stays in the box.

### 6. Who is who

**Picture:** Four pairs: headache and slow word, checks and stages, water and the repair that fits, pill and a bigger computer.

1. The headache is the slow first word.
2. The three checks are the three stages of the request.
3. The glass of water is the repair that fits the cause.
4. And the strong pill is a bigger computer: it costs money, and the cause is still there.

### 7. Three stages, three repairs

**Picture:** A table: what you measure, where the time goes, what you change.

1. If the queue is long, she needs more capacity.
2. If the queue is empty and the prompt is long, the reading takes the time.
3. Then she makes the prompt shorter, or she reuses the part that stays the same.
4. If each later word is slow, the model waits for its memory.
5. Then smaller weights can help.

### 8. Symptoms come in pairs

**Picture:** The page's pairs of symptom, cause and fix. The rambling model is lit.

1. Training has symptoms too, and you can learn them as pairs.
2. For example, a trained model rambles.
3. Then its prompt format probably differs from the training.
4. Find the symptom, and then change only the stage that causes it.

### 9. How many users fit

**Picture:** The memory of one card fills: weights first, then a cache for each user.

1. Now the model is fast, and the manager wants more users on one GPU card.
2. The card must hold the weights of the model.
3. But each user also needs memory.
4. The model keeps notes on each token that it has read, and these notes have the name KV cache.
5. A long text needs a large cache.

### 10. A window saves memory

**Picture:** 34 layers: all full, then 5 full and 29 with a window. 4,352 MiB falls to 756 MiB.

1. Some models save memory here.
2. Only a few of their layers keep notes on the full text.
3. The other layers keep only the last part, a window.
4. For one model with a long text, the cache falls from more than four gigabytes to less than one.
5. That is almost six times smaller.

### 11. Calculate it by hand

**Picture:** The formula with the settings of Llama 3.1 8B: 128 KiB for each token. Then weights plus cache.

1. You can calculate this by hand from the settings of the model, and the lab lets you practice.
2. Plan the memory as the weights plus the cache of all users.

### 12. Numbers to remember

**Picture:** Four number cards, one for each sentence.

1. Some numbers are worth a place in your memory.
2. Open models are about four months behind closed ones, on average.
3. With sixteen bits, each number of a model takes two bytes.
4. With four bits, it takes about half a byte.
5. And an adapter for a small model trains less than one percent of the numbers.

### 13. Dates that stop your code

**Picture:** A time line with the two stops; under it her own model goes on. Then the page of the vendor.

1. Dates matter too, because a vendor can stop a service.
2. Open AI ended its self-serve fine-tuning in December twenty twenty-six.
3. Two of its older speech models stop in February twenty twenty-seven.
4. Code that still uses those names then fails.
5. Olivia's own model and her adapter do not stop on a vendor's date.
6. Before you use a model name or a price, check the vendor's page of planned shutdowns.

### 14. Save the work on the way

**Picture:** The line of training steps with a file at 20 and 40, and the heartbeat to Temporal.

1. The last question is about a crash.
2. A training run can take hours, and a machine can stop at any time.
3. So the run saves a file every twenty steps.
4. Such a file is a checkpoint, and it holds the adapter as it is at that step.
5. The run also sends a small signal to Temporal, the tool that watches the job.
6. This signal is a heartbeat.
7. It says that the run is alive, and where the last file is.

### 15. Go on from step forty

**Picture:** The stop at 45, the next try from 40, five steps again. Then the two scores.

1. The machine stops at step forty-five.
2. The next try reads the last heartbeat, loads the file of step forty, and goes on.
3. Only five steps run again.
4. Both parts are necessary.
5. A step number without a saved file gives the next try nothing to load.
6. And at the end, Olivia uses the new adapter only if its score beats the old one.

### 16. The answer in three minutes

**Picture:** Olivia answers the manager: four rules, then the ten steps aloud.

1. Do we run our own model, and do we fine-tune it?
2. Olivia's answer starts with a test on her own cases, and with the rules on her data.
3. Then four rules follow.
4. Use RAG for facts, and training for habits.
5. Measure before you change something.
6. Plan the memory for all users.
7. And save the work, so that a crash costs only a few steps.
8. Now close the page, and say the ten steps aloud in three minutes.
9. Then read again only the lessons that you missed.

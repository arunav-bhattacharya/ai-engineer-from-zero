# Quantization: storyboard

**Claim:** Fewer bits for each weight make a model small enough for a laptop. Add the open chat to the file, test the answers, and keep the server closed.

**The idea:** A doctor needs an assistant for private notes, so the model must run on the laptop, and it does not fit. Jack, the developer, takes the same model with four bits for each weight. He learns what is lost, reads the label, adds the memory of the open chat, starts it with three commands, calls it from his code and checks that the server is closed. The T-shirt sizes come one time, in steps 3 and 4.

| Real thing | In the story |
|---|---|
| The exact measure | The weight |
| The size | The small whole number |
| The size chart | The scale |
| The loose shirt | The rounding error |

## Where the comparison stops

1. A loose shirt is one small error, and a model has billions of them. Step 4 says it.
2. The doctor and the T-shirts are examples. The model with eight billion weights is an example shape: 32 layers, 8 key-value heads, a head size of 128.
3. The rounding in step 6 is our own run on 1.54 billion real weights of a 1.7B model. The speech test in step 7 is our own run. The speed is from the table of llama.cpp, the quality from a study of Llama 3.1 models, and the open servers from Cisco.
4. The label in step 9 is a smaller model, qwen3.5:4b, on our Mac.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The model that does not fit |  | 36 s |
| 2 | What one weight costs |  | 32 s |
| 3 | Sizes for the T-shirts |  | 24 s |
| 4 | The size and the chart |  | 24 s |
| 5 | Four weights by hand |  | 30 s |
| 6 | One large weight spoils it |  | 32 s |
| 7 | What do you lose? |  | 30 s |
| 8 | A smaller file is faster too |  | 21 s |
| 9 | Read the label of a model |  | 37 s |
| 10 | The chat needs memory too |  | 30 s |
| 11 | Three commands |  | 32 s |
| 12 | It does not fit: what now? |  | 29 s |
| 13 | From your own code |  | 24 s |
| 14 | Is it really private? |  | 32 s |
| 15 | Local or cloud? |  | 29 s |
| 16 | Dos and don’ts |  | 48 s |
| 17 | The whole picture, and your turn |  | 27 s |

Total: about 8:36.

### 1. The model that does not fit

**Picture:** A doctor with private notes. The memory of the laptop is a glass tray with the system already in it. The block of the model falls, does not fit, turns to clay and tips off. Then a small block of the same model drops in.

1. A doctor asks for an assistant that reads the notes about the patients.
2. These notes are private. They must not leave the laptop, so the AI model must run on it.
3. But the model needs sixteen gigabytes of memory. The laptop has sixteen for everything.
4. It does not fit. Must the notes go to a cloud service now?
5. No. The same model also comes in a file of about five gigabytes. How is that possible?
6. In this video, you calculate the size of a model, load it on your laptop, and keep it private.

### 2. What one weight costs

**Picture:** Jack, a card with one weight, the sum of bytes, two bars: 16 GB and 5 GB.

1. Jack is a developer, and he builds this assistant. First he looks at the size.
2. A model is a long list of numbers, the weights. This one has eight billion of them.
3. In the normal form, each weight has sixteen bits. These are two bytes.
4. Two bytes for eight billion weights make sixteen gigabytes.
5. With about four bits for each weight, it is about five gigabytes.
6. But four bits give only sixteen different values. How can so few values hold a model?

### 3. Sizes for the T-shirts

**Picture:** A list with an exact measure and a size for each player, and the size chart of the shop.

1. Jack knows an answer from the T-shirts of his team. One player measures 101.4 centimeters.
2. Nobody sends this number to the shop. Jack writes only a size for each player: a small number.
3. The shop has a size chart. It says how many centimeters each size has.
4. The shirt is a little loose, and nobody cares. But the exact measure is lost.

### 4. The size and the chart

**Picture:** Three rows: measure and weight, size and small number, chart and scale. One line on where the comparison ends.

1. The small file does the same. The measure is the weight, and the size is a small whole number.
2. The size chart is the scale. It says how large one step is.
3. This is called quantization: exact numbers become a few fixed steps.
4. A loose shirt is one small error. A model has billions of them, so you must test the result.

### 5. Four weights by hand

**Picture:** A table with four weights: the exact number, the small number, the number that comes back.

1. Do it one time by hand, with four weights. The largest one is 0.31, without the minus sign.
2. The small numbers go from minus seven to seven. So divide by seven: one step is 0.044.
3. Now divide each weight by the step, and round it: three, minus seven, one and six.
4. The file stores these four small numbers and one scale.
5. To use a weight, the computer multiplies back. Three steps make 0.13, and the weight was 0.12.

### 6. One large weight spoils it

**Picture:** Many low blocks and one very tall block. With one scale, the low ones sink to zero. With a scale for each group, they stand again.

1. One very large weight makes each step large. Then the small weights round to zero.
2. We tried it with the real weights of a model, more than one billion of them.
3. With one scale for a full table of weights, eighty percent became zero. Such a model is broken.
4. With one scale for each sixty-four weights, it was sixteen percent, and the error was small.
5. So a real file has millions of scales. They need room too, and four bits become a little more.

### 7. What do you lose?

**Picture:** Two results of our speech test side by side, then the study with its three bars.

1. What do you lose? We gave twenty recordings to one speech model, in two forms.
2. With thirty-two bits and with eight bits, it wrote the same text, word for word.
3. A large study tested language models. Eight bits lost almost nothing, or a few percent.
4. Four bits came close to eight. So four bits are a good start on a laptop.
5. But a study is not your job. Test with twenty of your own questions before you use it.

### 8. A smaller file is faster too

**Picture:** Three bars with the tokens per second, and the way from memory to chip.

1. A small file has a second advantage. It is faster.
2. For each new token, a piece of a word, the chip reads all the weights from the memory.
3. If the weights have fewer bytes, this takes less time.
4. In one test, sixteen bits gave twenty-nine tokens per second. About four bits gave seventy-two.

### 9. Read the label of a model

**Picture:** The terminal with ollama show, and the sum next to it: 2.3 GB and 4.0 GB.

1. Now the work, with a smaller model. Ollama is a program that runs models on your computer.
2. The command ollama show gives you the label of a model: the number of weights, and the form.
3. Here it has 4.5 billion weights, and the four in the form says four bits.
4. Multiply the billions by the bits, and divide by eight: about 2.3 gigabytes.
5. But the real file has four gigabytes. Some parts, such as the list of words, stay in sixteen bits.
6. So calculate for a first idea, and then look at the size of the file.

### 10. The chat needs memory too

**Picture:** A glass tray with the memory of the laptop: the system, the weights, and the open chat that grows with the text.

1. The weights are only the first part. An open chat needs memory too.
2. For each token of the text, the model keeps numbers that it needs again. This is the KV cache.
3. Take the model with eight billion weights. A chat of four thousand tokens needs half a gigabyte.
4. Thirty-two thousand tokens take about four. With the weights, this is nine, plus the system.
5. One hundred thirty thousand tokens take seventeen. This is far more than the model itself.

### 11. Three commands

**Picture:** The terminal: pull, run, ps, each with its result.

1. Jack needs three commands. The first one is pull. It loads the file one time.
2. The second one is run. It starts the model, and Jack asks his first question.
3. The third one is ps. It shows the size in the memory: more than the file, because of the chat.
4. It also says where the model works. One hundred percent GPU, the fast chip, is what you want.
5. If you see a part on the CPU, the model did not fit, and it becomes slow.

### 12. It does not fit: what now?

**Picture:** A ladder with three steps: a shorter context, a smaller model, fewer bits.

1. What do you do if it does not fit? Begin with the cheapest change.
2. First, make the context shorter: the longest text that one chat can hold. Do you need all of it?
3. Then answer only one request at a time. Each open request has its own cache.
4. Then take a smaller model with four bits.
5. Go under four bits only as the last step. In our weights, two bits rounded eight of ten to zero.

### 13. From your own code

**Picture:** The editor with the client: only the address changes. Then the answer in the app.

1. The doctor does not use a terminal. The assistant is a program, and it calls the model.
2. Ollama speaks the same language as many cloud services. So Jack changes only the address.
3. The address is localhost, his own computer. No key is necessary.
4. The rest of his code stays the same. For public data, he can take a large cloud model later.

### 14. Is it really private?

**Picture:** The terminal with lsof: 127.0.0.1. Next to it, the open door: all addresses.

1. Local does not mean private in each case. A model with cloud in its name runs on a server.
2. Look at the address where your model listens. This number means: only programs on this computer.
3. If you change the setting Ollama host, the network can reach it. It asks for no password.
4. In one search, a security team found more than one thousand open Ollama servers on the internet.
5. And look at your own log files. A note in a log is not private.

### 15. Local or cloud?

**Picture:** Three questions, each with the answer local or cloud.

1. When do you run a model yourself, and when do you call a cloud service?
2. The data must not leave, or you have no internet: run it locally.
3. You need the best answers, or a very long text: use a large model in the cloud.
4. Many people ask at the same time: one laptop is not enough. Use a server for this.
5. You are not sure? Ask both the same twenty questions, and count.

### 16. Dos and don’ts

**Picture:** Two columns: four rules to follow, four things to leave out, each with its reason.

1. Four things to do, and four things to leave out.
2. Do add the open chat to the size of the file. It grows with each token.
3. Do begin with four bits. It is small, fast, and close to the large form.
4. Do look at ollama ps after the start. It shows if the model fits.
5. Do test with your own questions. The average of a study can hide your case.
6. Do not fill the memory to the last gigabyte. Your other programs need room.
7. Do not raise the context without a reason. You pay for it in memory.
8. Do not open the server to the network without a login.
9. Do not take the largest model that fits. A smaller one can be enough, and it is faster.

### 17. The whole picture, and your turn

**Picture:** The tray with the system, the weights and the chat, and free room. The note stays on the laptop. Two things to do.

1. Now the whole picture. Fewer bits make the file small, and the model fits into the laptop.
2. The open chat gets its own room, and some memory stays free.
3. The notes of the doctor stay on this computer, and the assistant answers.
4. Now it is your turn. Look at one model with ollama show, and calculate its size.
5. Then start it, look at ollama ps, and explain the difference.

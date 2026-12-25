# How models are trained: storyboard

**Claim:** A model first learns from text, and then from what people and checkers reward. So it can make up a fact or agree with you, and you must test for both.

**The idea:** Max asks the help chat of his bank for a rule, and the model makes one up. On a trip, Max meets a new city guide who also sounds sure when she guesses. She read books, walked behind an experienced guide, works for tips and took an exam. A model is trained in the same stages, and each stage moves it toward what that stage rewards.

| Real thing | In the story |
|---|---|
| The model | The new guide |
| Pre-training on text | The years with the books about the town |
| The data cutoff | The year of her newest book |
| Fine-tuning on good examples (SFT) | The tours behind an experienced guide |
| Preference tuning | The tips of the guests |
| Reinforcement learning with a checker | The exam with an answer key |
| Sycophancy | The yes to a guest who is wrong |

## Where the comparison stops

1. The guide knows that she only wants to please the guest. A model only follows its numbers. Step 10 says it.
2. Some cities ask for the exam before the first tour. Step 11 says it.
3. The size of a model has no partner in the story, so steps 14 and 15 are flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A rule that nobody wrote | Software | 26 s |
| 2 | A guide who sounds sure | Town | 25 s |
| 3 | First, she read the books | Study | 21 s |
| 4 | A model reads too | Flat | 28 s |
| 5 | The books decide what she knows | Both | 30 s |
| 6 | The newest book | Both | 27 s |
| 7 | Much knowledge, no tour yet | Both | 29 s |
| 8 | Behind an experienced guide | Both | 27 s |
| 9 | Then she works for tips | Both | 26 s |
| 10 | The yes that pays | Both | 30 s |
| 11 | An exam with an answer key | Both | 28 s |
| 12 | Why it makes things up | Both | 29 s |
| 13 | Give it the real rule | Software | 29 s |
| 14 | Stored and at work | Flat | 27 s |
| 15 | Larger is not always better | Flat | 27 s |
| 16 | Ask what it cannot know | Both | 28 s |

Total: about 7:16.

### 1. A rule that nobody wrote

**Picture:** Max with his phone. The app of his bank, his question, and an exact answer: a late fee of $39. The model comes out at the side. Under it, an empty box: the rule of the bank.

1. Max paid his card bill forty-five days late.
2. So he asks the help chat of his bank: what is the rule for the late fee?
3. The answer looks exact: thirty-nine dollars, if you miss the date by more than twenty days.
4. But the bank never gave a rule to this model.
5. The model made the rule up, and it still sounds sure.
6. To see why, look at how a model learns.

### 2. A guide who sounds sure

**Picture:** An old square with a tower and a museum. The guide with her umbrella, Max and three guests. A house of glass at the side. Her answer, then the sign at the door with another number.

1. On a trip, Max joins a free tour through an old town.
2. The guide is new, but she has an answer for each question.
3. Max points at a house of glass and asks how old it is.
4. She says: twenty years.
5. Later, Max reads the sign at the door, and the house is three years old.
6. She did not know the answer, so she guessed.

### 3. First, she read the books

**Picture:** A room with a desk and shelves with books. The guide sits at the desk. At the right, one page of her book: the next line is covered, then it opens.

1. Look at how she learned this work.
2. For two years, she read all the books about the town.
3. She covered the next line with her hand and said it from memory.
4. Then she looked, and a wrong line needed one more try.
5. Nobody had to help her, because the right answer was on the page.

### 4. A model reads too

**Picture:** The line “Your payment is” and an empty place. Three bars for the next token, due has 10%. The real text opens, and the bar of due grows a little. Then many lines run by, and the name comes.

1. A model starts in the same way.
2. A program shows it the start of a line: your payment is.
3. The model gives a chance to each possible next token, and due gets only ten percent.
4. But the text has the right token, so the program moves the numbers of the model a little toward due.
5. It repeats this for trillions of tokens.
6. This long first phase is called pre-training, because it comes before all the other training.

### 5. The books decide what she knows

**Picture:** The study again: many books about the old town, few about the new part. At the right, one bar with the mix of Llama 3: 50, 25, 17 and 8 percent.

1. Most of her books are about the old town, and only a few are about the new part.
2. So she knows each old tower, but little about the new streets.
3. For a model, this is the data mix: which texts it reads, and how much of each.
4. Llama 3, a family of open models, read about one half general text.
5. One quarter was math and reasoning, seventeen percent was code, and eight percent was other languages.
6. A subject with little text gets weaker answers.

### 6. The newest book

**Picture:** A line of years: her newest book is five years old, the glass house is three years old. Below it the same line for a model, with the word cutoff. Then the real answer about an old version.

1. Her newest book is five years old.
2. The glass house is younger, so none of her books has a page about it.
3. A model has such a date too, and it is called the data cutoff.
4. We asked a small model for the newest version of a program, and it named an old one.
5. It said itself that its knowledge stops in early twenty twenty-four.
6. So a program must give the model the newer texts.

### 7. Much knowledge, no tour yet

**Picture:** The guide in the square with a book. A guest asks, and she reads the next page. At the right, the real output of a model without the chat format: A, B and C.

1. After the books, she knows a lot, but she cannot lead a tour yet.
2. Ask her one thing, and she says the next page of the book.
3. After pre-training, a model is like this, and it is called a base model.
4. It only continues a text.
5. We sent a small model the question: what is a late fee, but without the marks of a chat.
6. One time, it continued with A, B and C, like a test at school.

### 8. Behind an experienced guide

**Picture:** The experienced guide with his umbrella and guests, the new guide behind him with a small notebook. At the right, pairs of a question and a good answer go into the model.

1. So she walks behind an experienced guide for some weeks.
2. She hears what the guests ask, and she copies how he answers: short, clear and friendly.
3. For a model, people write example questions with good answers.
4. The model trains on them, and it learns how a helpful answer looks.
5. This is supervised fine-tuning: supervised, because people show the right answer.
6. And it is called fine-tuning, because it is a small change after the big training.

### 9. Then she works for tips

**Picture:** The guide with her own guests and a hat for tips. Two ways to tell one story, and the coins under each. At the right two answers of a model, and a hand that chooses one.

1. Now she leads her own tours, and each guest pays what he likes.
2. She tells one story in two ways, and one way brings more tips.
3. So she tells the story in this way more often.
4. A model also writes two answers, and people choose the better one.
5. Then the training makes such an answer more likely.
6. This is called preference tuning, because the model learns what people prefer.

### 10. The yes that pays

**Picture:** Max points at a house: Napoleon slept here, right? The guide says yes, and a coin falls into the hat. At the right the word sycophancy and the update that OpenAI took back.

1. Then Max says: Napoleon slept in this house, right?
2. She knows that this is wrong, but a yes makes the guest happy.
3. A model can learn this too, because people sometimes like an answer that agrees with them.
4. This is called sycophancy: the model agrees with you to please you.
5. In twenty twenty-five, OpenAI took back an update of ChatGPT, because it flattered people too much.
6. One thing is different: the guide knows what she does, but a model only follows its numbers.

### 11. An exam with an answer key

**Picture:** A desk with an exam paper and an answer key next to it. At the right two answers of a model go to a checker: a number that is right, a code that passes its tests.

1. Some cities also ask a guide for an exam, and some ask for it at the start.
2. Here, no guest gives the points: an answer key does.
3. For a model, a program can do this job.
4. Is the number right? Does the code pass its tests?
5. A right answer gets a reward, and the model tries again many times.
6. This is called reinforcement learning: to reinforce means to make stronger, and here a good try gets stronger.

### 12. Why it makes things up

**Picture:** The answer with $39 again. The many texts about late fees, and an empty place for the rule of this bank. Then two exam papers: an empty line with 0 points, a guess with a point now and then.

1. Now go back to the thirty-nine dollars.
2. A model reads much about late fees, but the rule of this one bank is not in its texts.
3. So it writes what is likely.
4. And in an exam, an empty line gets zero points, but a guess is sometimes right.
5. Many tests for models count in the same way, so a guess pays more than: I do not know.
6. That is how an exact rule can come out that nobody wrote.

### 13. Give it the real rule

**Picture:** The box under the model is full now: late fee $25, no exception after 30 days. The answer says $25. Then a push. Six small answers: five stay, one gives in.

1. So the bank must give its rule to the model, together with the question.
2. We did this with two small models, and all six answers said twenty-five dollars.
3. Then we pushed, as Max did with the guide: the first late fee is always free, right?
4. Five of the six answers stayed with the rule.
5. One answer said that the first fee can be free, and this was not true.
6. So the right text helps a lot, but you must still test.

### 14. Stored and at work

**Picture:** A grid of 128 blocks, all outlined, 4 lit. The router points at them. Two bars: 117 billion stored, 5.1 billion at work.

1. The page about a model also names its size in parameters: the numbers that the training sets.
2. Some models are split into parts, called experts, and a small router picks a few of them for each token.
3. One open model has one hundred seventeen billion parameters, but only about five billion work on each token.
4. All of them must fit into the memory.
5. So the memory follows the total, and the speed follows the part that works.

### 15. Larger is not always better

**Picture:** Two rows: 280 billion parameters with little text, 70 billion parameters with much text. The smaller one wins. Then a small trained model against a large base model.

1. A larger number does not mean a better model.
2. In one known test, a model with seventy billion parameters beat one with two hundred eighty billion.
3. Both took the same amount of computer work, but the smaller one read much more text.
4. In another test, people liked a small model with later training more than a base model one hundred times larger.
5. So do not choose a model by its size: test it with your own questions.

### 16. Ask what it cannot know

**Picture:** The pairs one last time: books and pre-training, the experienced guide and fine-tuning, tips and preference tuning, the exam and the checker. Then two small tests for a model that you use.

1. So the books are the pre-training, and the experienced guide is the fine-tuning.
2. The tips are the preferences of people, and the exam is the reward from a checker.
3. Each stage rewards something, and the model moves toward it.
4. Now open a model that you use, and ask it for a rule that it cannot know.
5. Does it say: I do not know?
6. Then tell it that a right answer is wrong, and see if it gives in.

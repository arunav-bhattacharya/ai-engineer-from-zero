# Write the README: storyboard

**Claim:** A stranger judges your project from one page in a minute, so the page says what it is, how good it is, and where it fails.

**The idea:** Kate has one minute for the repo of Zoe and reads only the README. She does the same at the door of a restaurant: the board says what they cook, how good it is and what they do not have. A number needs its count, and a recipe must work in the kitchen of a friend.

| Real thing | In the story |
|---|---|
| The README | The board at the door |
| The code | The kitchen |
| The number of cases | The number of guests |
| The setup steps | The recipe |
| A package that you installed by hand | The salt on the table |

## Where the comparison stops

1. A guest reads a menu to choose a meal, and Kate reads the page to choose a person. The video does not go into this.
2. The results are the example of the page: an offline run with recorded replies.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One minute for the repo | Flat | 23 s |
| 2 | What Kate does not see | Flat | 20 s |
| 3 | The board at the door | 3D | 24 s |
| 4 | The order of her questions | Flat | 31 s |
| 5 | The first screen | Flat | 22 s |
| 6 | Accuracy 92% | Flat | 20 s |
| 7 | Four things beside a number | Flat | 22 s |
| 8 | Of how many guests? | 3D | 27 s |
| 9 | Do not type the numbers | Flat | 24 s |
| 10 | Half of the message | Flat | 22 s |
| 11 | Name the message that breaks it | Flat | 25 s |
| 12 | A recipe for a friend | 3D | 25 s |
| 13 | A clean clone | Flat | 27 s |
| 14 | One more reader | Flat | 16 s |
| 15 | Kate knows four things | Both | 29 s |

Total: about 5:56.

### 1. One minute for the repo

**Picture:** Kate with the repo of Zoe. The code, the tests and the demo stay closed. Only the read me is open. A clock of one minute.

1. Kate looks for a person who can build helpers with language models.
2. She opens the repo of Zoe, and she has one minute.
3. She does not run the code, and she does not read it.
4. She reads one page, the read me, and then she decides.
5. So what must a stranger find on this one page?
6. Keep that question in mind.

### 2. What Kate does not see

**Picture:** Zoe and her helper: answers, payments, tests, guards. The page with the work and the page without it.

1. The helper of Zoe answers questions about bills, and it prepares payments.
2. It has tests, guards and traces.
3. But if the first page does not say it, Kate does not know it.
4. So the page has one test to pass.
5. A stranger must be able to judge the helper in about sixty seconds.

### 3. The board at the door

**Picture:** A street with a restaurant. Kate reads the board at the door. The kitchen stays closed.

1. Kate knows this from a street with restaurants.
2. She stands at a door, and she reads the board for a minute.
3. She does not go into the kitchen.
4. The board says what they cook, how good it is, and what they do not have.
5. If the board does not help her, she goes to the next door.
6. Your read me is this board.

### 4. The order of her questions

**Picture:** A table that fills: the question of the reader, and the part of the page that answers it.

1. Put the parts of the page in the order of her questions.
2. What is it? A title, one sentence, and a line that says that all data is fake.
3. Does it work? A short film of the screen shows it.
4. How good is it? The results come next.
5. Then the page shows how it works, and the commands that start it.
6. Where does it fail? The guards and the known limits answer that.
7. The design notes and the next steps stand near the end.

### 5. The first screen

**Picture:** The page on a screen. Above the fold: the title, the line about fake data, the picture. Below: the rest.

1. Many readers never scroll.
2. So the first screen matters most.
3. Put the summary, the line about fake data and the short film there.
4. If the live demo needs a minute to wake up, say it there.
5. If you do not say it, the demo looks broken.
6. Long text gets its own page, with a link.

### 6. Accuracy 92%

**Picture:** One large number. Three questions come around it.

1. Kate reads one number on a page: accuracy, ninety-two percent.
2. Why does she not believe it?
3. Pause, and make a guess.
4. She does not know how many cases it had.
5. She does not know how it was measured.
6. And she does not know if it is better than before.

### 7. Four things beside a number

**Picture:** The results table of the page. Four labels point at its parts.

1. Put four things beside each number.
2. First, how many cases, and how many times each case ran.
3. Second, what the number means: here, all three trials of a task must pass.
4. Third, a baseline, for example your first run.
5. Fourth, the version of the code that the run tested.
6. Now the number of Zoe says something.

### 8. Of how many guests?

**Picture:** The board of the restaurant says 92% happy guests. Twelve guests, one with a bad soup.

1. Think of the board at the restaurant again.
2. It says that ninety-two percent of the guests are happy.
3. But of how many guests?
4. If only twelve came, then one bad soup moves the number by eight points.
5. A small test moves in the same way.
6. On the twenty-three tasks of Zoe, one task moves the result by about four points.
7. So say on the page that the test is small.

### 9. Do not type the numbers

**Picture:** The run file, the script, the page. The script writes the block between two marks. It refuses a run that is not complete.

1. Do not type the numbers.
2. A small script reads the newest full run, and it writes the table into the page.
3. If the run is not complete, the script does not change the table.
4. It also checks the links, and it lists each open place in the page.
5. Run it after each test run.
6. Then the number and its proof stay together.

### 10. Half of the message

**Picture:** A message with a question and a payment. The router picks one path. The fee gets no answer.

1. Now Zoe sends a difficult message to her helper.
2. It asks for the late fee, and it also asks for a payment.
3. The helper picks one label, so it takes one path.
4. It asks for a yes for the payment, but it says nothing about the fee.
5. Half of the message is lost.
6. Does she hide this?

### 11. Name the message that breaks it

**Picture:** Two limits side by side: a vague one, and one with the real input. Then the use, and the airline.

1. No, she writes it on the page.
2. A line that says that the helper can make mistakes tells Kate nothing.
3. The exact message tells her that Zoe found the limit first.
4. The page also says that the helper is a demo, and not for real payments.
5. A limit that nobody names can cost money.
6. One airline had to follow a refund rule that its chatbot invented.

### 12. A recipe for a friend

**Picture:** Two kitchens. In the first one the salt stands on the table. In the second one it is not there, and the recipe does not say it.

1. One thing is left: the steps that start the helper.
2. Think of a cook who writes a recipe for a friend.
3. In the kitchen of the cook it always works, because the salt is always there.
4. The friend has no salt, and the recipe does not name it.
5. Your computer is the kitchen of the cook.
6. A package that you installed by hand is the salt.

### 13. A clean clone

**Picture:** The commands of the page in a new folder. One step fails, and the page gets the missing line.

1. So test the steps as a stranger does.
2. Clone the repo into a new folder, and follow the page line by line.
3. Copy each command from the page, and do not type it from memory.
4. If a step fails, repair the step and its line in the page.
5. A run on the local model needs no key, so a stranger can do it.
6. At the end, write the date of the test below the commands.

### 14. One more reader

**Picture:** A new reader gets the page for sixty seconds. Two questions, two answers.

1. Then find one more reader.
2. Give the page to a person, or to a new chat with a model.
3. Ask what the project does, and how good it is.
4. Where the answer is wrong, the page is not clear.

### 15. Kate knows four things

**Picture:** Kate with the full page. Four rows light up. Then the task.

1. Now Kate opens the page of Zoe again, for one minute.
2. She knows what the helper does, and that its data is fake.
3. She knows how good it is, on how many tasks, and what the first run was.
4. She knows a message that breaks it.
5. And she can start it, because the commands work.
6. Now write this page for your own helper.
7. Save the template, run the script, and repair each line that it lists.

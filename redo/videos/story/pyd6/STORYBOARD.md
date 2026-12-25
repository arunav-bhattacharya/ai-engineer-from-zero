# Drills day: storyboard

**Claim:** You learn to write Python when you type small functions from memory, with a clock and a test, and repeat the slow ones after longer gaps.

**The idea:** Victor can read Python, but a blank file stops him. A pianist has the same problem before a concert, so she plays scales until the fingers find the notes. The thirty drills are the scales: each one is a tiny function from memory with a clock and a test. A pass that was too slow goes on a list, and he repeats it after one day, three days and a week.

| Real thing | In the story |
|---|---|
| A drill | A scale |
| The AI code in the later labs | The music in the concert |
| The answer comes fast | The fingers find the notes |
| Old code deleted before a repeat | The scale again from its first note |

## Where the comparison stops

1. A musician repeats the same scale for years. Victor can drop a drill after three easy runs in a row.
2. A scale has no test that says pass or fail. The test and the clock stay flat.
3. The calls and the results come from the page. The times of Victor and the curve of the memory are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A blank file stops Victor | 3D | 17 s |
| 2 | He can read, not write | Flat | 15 s |
| 3 | Thirty drills, one test for each | Flat | 21 s |
| 4 | Memory, or a second read? | Flat | 19 s |
| 5 | The scales of a pianist | 3D | 22 s |
| 6 | One drill with a clock | Flat | 16 s |
| 7 | Ten warm-up drills | Flat | 18 s |
| 8 | One line in place of a loop | Flat | 19 s |
| 9 | Three blank values are false | Flat | 15 s |
| 10 | Twelve drills with data | Flat | 18 s |
| 11 | Mark a bill as paid | Flat | 18 s |
| 12 | Run the two slowest again | Flat | 15 s |
| 13 | Eight drills that join ideas | Flat | 25 s |
| 14 | Read the test first | Flat | 20 s |
| 15 | A pass that was too slow | Flat | 23 s |
| 16 | A test without the clock | Flat | 21 s |
| 17 | Wait, then try again | Flat | 18 s |
| 18 | Start each repeat from zero | 3D | 25 s |
| 19 | Four rules for each drill | Flat | 29 s |

Total: about 6:16.

### 1. A blank file stops Victor

**Picture:** Victor at his desk. Five finished lessons on the left, then a blank file on the screen in which he cannot write the first line.

1. Victor knows Kotlin, and he learns Python.
2. He has read the first five Python lessons, and each example looked clear.
3. Then he opens a blank file.
4. He wants to write one small function, and he cannot type the first line without a search.

### 2. He can read, not write

**Picture:** Two columns: read has five lessons with a tick, write is a blank file. The question of the lesson stands below.

1. He can read Python, but he cannot write it yet.
2. In the later labs, he must write the code himself.
3. So how does Python get from the page into his fingers?
4. Keep that question in mind.

### 3. Thirty drills, one test for each

**Picture:** The real stub of the first drill: a name, a docstring, an error in the body. Victor replaces the last line, and the test checks it.

1. This lesson has no new ideas.
2. It has thirty drills.
3. A drill is a tiny function that you write from memory, and a test checks it.
4. Each drill starts as a name with a short text that describes the task.
5. The body only raises an error, like a to-do in Kotlin, and he replaces it.

### 4. Memory, or a second read?

**Picture:** Two cards. The answer from memory wins, because of the effort. A paste goes around the effort.

1. Pause, and make a guess.
2. Which one helps Victor more?
3. A second read of the lessons, or an answer from memory that is sometimes wrong?
4. The answer from memory helps more.
5. The effort to remember is the part that trains him.
6. A paste skips that effort.

### 5. The scales of a pianist

**Picture:** A practice room with a piano. The pianist plays scales. Next to it the concert hall. The two parts get their names in Python.

1. A pianist has the same problem before a concert.
2. So she plays scales, each day, one after the other.
3. Nobody plays scales in a concert.
4. But the fingers find the notes, and the mind is free for the music.
5. The drills are the scales of Victor.
6. The music is the AI code in the later labs.

### 6. One drill with a clock

**Picture:** The runner in the terminal: the task, the time limit, then pass and the time.

1. So a small program shows Victor one drill, and it starts a clock.
2. He types, saves, and gets a pass or a fail.
3. Type each drill yourself.
4. Open the solution only after a pass, or after the time is over.

### 7. Ten warm-up drills

**Picture:** Four real warm-up drills with the call and its result: money, blank text, card number, word count.

1. The first ten drills are the basics, with one minute for each.
2. Victor formats an amount of money.
3. He checks if a text is blank.
4. He hides a card number, and he keeps only the last four digits.
5. He counts the words in a sentence.

### 8. One line in place of a loop

**Picture:** The Kotlin line with filter and map on top, the Python line with loop and condition below, with matching colours.

1. Some of these feel different from Kotlin.
2. In Kotlin, he calls filter and map on a list.
3. In Python, he writes the loop and the condition in one short line.
4. That line stands inside the brackets of the new list.
5. This form has the name list comprehension.

### 9. Three blank values are false

**Picture:** Three values go through a condition, and each one ends at false. Kotlin asks for a Boolean.

1. Blank values also need care.
2. In a Python condition, an empty text, a zero and a missing value all count as false.
3. Kotlin does not allow that.
4. If a drill takes longer than one minute, repeat it tomorrow.

### 10. Twelve drills with data

**Picture:** The list of bills goes into totals and into a sorted list. Then two dicts merge, and a broken text gives an empty dict.

1. The next twelve drills work with data, and each one has two minutes.
2. Victor adds up the bills for each company, and he sorts them by amount.
3. He merges two sets of settings.
4. He reads a broken text as JSON, and he returns an empty result with no crash.

### 11. Mark a bill as paid

**Picture:** A frozen bill. A change of the field fails. A copy with one new value works.

1. One drill uses a data class, as in Kotlin.
2. In Python, he must say that it is frozen, so that nobody can change its fields.
3. To mark a bill as paid, he makes a copy with one new value.
4. That is the copy function of Kotlin.

### 12. Run the two slowest again

**Picture:** Bars of the drill times. The two longest get a second, shorter bar.

1. Then Victor takes his two slowest drills, and he runs each one again.
2. The second run is usually faster.
3. That gain is the aim of the practice.
4. Repeat the slowest drills one more time on the same day.

### 13. Eight drills that join ideas

**Picture:** Three cases: a negative amount is an error, a second try after a connection error, three calls at the same time.

1. The last eight drills join several ideas, with three minutes for each.
2. Victor writes a model that checks its own data, so a negative amount is an error.
3. He tries a network call again, but only for an error that can go away.
4. He also starts several calls at the same time and collects the results.
5. Kotlin has coroutines for that, and Python has a similar tool with async functions.

### 14. Read the test first

**Picture:** A drill fails. The test with the exact call and the expected result opens before the solution. Then the count of passed tests goes to thirty.

1. One drill fails.
2. Victor wants to open the solution, but he reads the test first.
3. The test shows the exact call and the result that it expects.
4. At the end, all thirty tests pass.
5. Four more drills are optional.
6. When a drill fails, read the test before the solution.

### 15. A pass that was too slow

**Picture:** The log with the best times against the targets. One drill is above its target and goes on the list for tomorrow.

1. All tests are green, so is Victor ready?
2. Not yet.
3. One drill passed, but he needed four minutes, and the target was two.
4. The code is right, but the answer did not come fast.
5. So he opens the log.
6. It shows his best time for each drill.
7. Each drill above its target goes on a list for tomorrow.

### 16. A test without the clock

**Picture:** Three questions from memory. A weak answer leads back to the drill that trains it.

1. Then he tests himself without the clock.
2. Can he write a function with a default value from memory?
3. Can he explain why money needs exact decimal numbers?
4. Can he sort a list by one field?
5. For each weak answer, he finds the drill that trains it.
6. A slow pass is not a finished drill.

### 17. Wait, then try again

**Picture:** A curve that falls a little in each gap and goes up at each repeat. The gaps grow: one day, three days, a week.

1. Victor has his list, and now he waits.
2. He repeats each slow drill after one day, then after three days, and then after a week.
3. Each gap lets him forget a little.
4. So the next try takes effort, and an answer with effort stays longer in the memory.

### 18. Start each repeat from zero

**Picture:** The practice room again: the pianist starts the scale from its first note. Next to it the code of Victor is deleted and typed again.

1. Before each repeat, he deletes his old code.
2. Then he types the answer again from the start.
3. The pianist also starts each scale from the first note.
4. When she only listens to another pianist, her fingers learn nothing.
5. For her, the concert is the goal.
6. For Victor, the goal is the AI code in the later labs.
7. Repeat with longer gaps, and always from memory.

### 19. Four rules for each drill

**Picture:** The question from the start, then the four rules as cards, then the first drill with its minute.

1. How does Python get into Victor's fingers?
2. He writes small functions from memory, with a clock and a test.
3. Remember four rules.
4. Type each drill, and never paste.
5. Read the test before the solution.
6. Put each slow pass on the list.
7. And repeat after one day, three days and a week.
8. Now go to the page and start the first drill.
9. It formats an amount of money, and you have one minute.

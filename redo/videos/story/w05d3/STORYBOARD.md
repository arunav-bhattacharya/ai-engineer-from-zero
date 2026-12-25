# Embedding models: storyboard

**Claim:** Use one embedding model with its labels for pages and questions, and normalize each vector.

**The idea:** The help bot of Sam finds the wrong pages, because a teammate changed the embedding model only for the questions. Sam knows this error from two libraries. He takes a shelf number from the catalogue of the city library and goes to the library of his town, where the same shelf holds cook books. A vector is such a place, and it works only in the system that gave it.

| Real thing | In the story |
|---|---|
| An embedding model | The shelf system of one library |
| A vector | The shelf number of a book |
| Two models | Two libraries with two systems |
| The arrow of a question from another model | The number from the city, used in the town |
| Texts with a similar meaning | Books about one topic on one shelf |

## Where the comparison stops

1. A shelf number has a list that explains it. Nobody can say what each number of a vector means. Step 4 says it.
2. The labels, the length of a vector and the price have no partner in the library. Their steps are flat.
3. The shelf numbers are examples. The prices are list prices from October 2026.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Only one side changed | Flat | 20 s |
| 2 | Wrong pages, no error | Flat | 14 s |
| 3 | A text becomes an arrow | Flat | 22 s |
| 4 | A shelf for each topic | 3D | 27 s |
| 5 | Another model, another place | Flat | 22 s |
| 6 | Shelf 40 in two libraries | 3D | 31 s |
| 7 | A label in front | Flat | 20 s |
| 8 | Why the labels help | Flat | 20 s |
| 9 | No label, no warning | Flat | 12 s |
| 10 | Run it, or rent it | Both | 28 s |
| 11 | A change costs time | Flat | 16 s |
| 12 | How long is a vector? | Flat | 25 s |
| 13 | The index has a limit | Flat | 22 s |
| 14 | Cut off the rest | Flat | 17 s |
| 15 | Too short after the cut | Flat | 25 s |
| 16 | Normalize every vector | Flat | 10 s |
| 17 | How Sam chooses | Flat | 28 s |
| 18 | One place for the choice | Flat | 16 s |
| 19 | What Sam knows now | Both | 20 s |
| 20 | Try it now | Flat | 9 s |

Total: about 6:44.

### 1. Only one side changed

**Picture:** The help bot with a question and its page. Two rows: the questions and the pages, each with its model. The model of the questions changes.

1. Sam runs the help bot of a bill app.
2. The bot finds the right help page for each question.
3. Then a teammate changes the embedding model.
4. This is the small model that turns text into numbers for the search.
5. But the teammate changes it only for the questions, and not for the pages.

### 2. Wrong pages, no error

**Picture:** The same question, now with the wrong page. The tests stay green, the error list stays empty. One open question.

1. Now the bot finds the wrong pages more often.
2. No test fails, and no error appears.
3. So what must stay the same, when you choose an embedding model?
4. Keep that question in mind.

### 3. A text becomes an arrow

**Picture:** A text goes into the model and a list of numbers comes out. Three arrows: two texts about the late fee are near, AutoPay is far.

1. An embedding model reads a text and returns a vector, which is a list of numbers.
2. Think of each vector as an arrow.
3. Texts with a similar meaning point in similar directions.
4. So a question about a late fee points almost the same way as the page about that fee.
5. A question about automatic payment points somewhere else.

### 4. A shelf for each topic

**Picture:** The library of the town: three shelves with numbers. Sam at the shelf with books about taps. Then the shelf number and the vector side by side.

1. Sam knows such an order from the library of his town.
2. Each book has a number on its back, and this number says on which shelf it stands.
3. Books about pipes and taps stand together, and cook books stand on another shelf.
4. An embedding model does the same job for texts: it gives each text a place by its topic.
5. But a vector has hundreds of numbers, and nobody can say what each of them means.

### 5. Another model, another place

**Picture:** Help pages become chunks with arrows. The arrow of the question comes from another model and points to the wrong side.

1. The help pages are cut into short pieces, called chunks, and each chunk has its vector.
2. But each model has its own directions.
3. The arrow of a question from another model points to a place that means nothing for the chunks.
4. The scores become noise, and nothing tells you.
5. Two vectors are comparable only if the same model made them.

### 6. Shelf 40 in two libraries

**Picture:** Two libraries. In the city, shelf 40 has the book about taps. In the town, shelf 40 has cook books. The two models come as names.

1. One time, Sam wants to repair a tap at home.
2. In the catalogue of the big city library, he finds a good book with the number forty.
3. Then he goes to the library of his own town with this number.
4. Shelf forty exists there too, but it is full of cook books.
5. Each library has its own system, so a number works only in the library that gave it.
6. The two libraries are the two models: the pages use one, and the question uses the other.

### 7. A label in front

**Picture:** A chunk and a question. Each one gets its real label: search_document and search_query.

1. The model is now the same on both sides.
2. But the default model of this course needs one more thing.
3. Each text gets a short label in front.
4. The label for a chunk says that it is a document.
5. The label for a question says that it is a query.

### 8. Why the labels help

**Picture:** The short question and the long chunk side by side. With the labels, their arrows come together. Then a pause for a guess.

1. Why?
2. A question is short, and it asks.
3. The text that answers it is longer, and it tells.
4. The model learned with these labels, so it can place a question near its answer.
5. Pause, and make a guess.
6. What happens if you forget the label on the questions?

### 9. No label, no warning

**Picture:** The question without its label. The search runs, the match gets worse, no error. The rule: same model, correct labels.

1. The search still runs.
2. The results can get worse, and no error warns you.
3. Use the same model for chunks and questions, and give each its correct label.

### 10. Run it, or rent it

**Picture:** Sam at his desk with the model on his Mac. At the right a hosted model with its price: 10,000 pages, about 16 cents.

1. Sam can run the model on his own Mac.
2. Then a call costs nothing, and the text of his customers stays on that Mac.
3. Start with this choice.
4. Or he can rent a model, and pay for each token, a small piece of text.
5. That is also cheap.
6. A small Open AI model reads a help center of ten thousand pages for about sixteen cents.
7. That was the list price in October twenty twenty-six.

### 11. A change costs time

**Picture:** A small price at the left. At the right the work after a change: each chunk again, then the index again.

1. So the price rarely decides.
2. The time does.
3. With a new model, Sam must embed every chunk again, and then build the search index again.
4. Do not ask only what the first run costs.
5. Ask what a change costs.

### 12. How long is a vector?

**Picture:** Three words and three paragraphs give 768 numbers. The bar of 3,072 in scale. Then the space of one million vectors.

1. Each model gives vectors of a fixed length.
2. The default model gives seven hundred sixty-eight numbers, for three words or three paragraphs.
3. A large model from Open AI gives three thousand and seventy-two.
4. More numbers can hold finer meaning, but they are not always better for your data.
5. And they take space.
6. A million short vectors need about three gigabytes in Postgres, the database of this course.

### 13. The index has a limit

**Picture:** One scale with a line at 2,000. 768 fits, 3,072 does not. The two ways out.

1. An index makes the search fast, and it has a limit.
2. In Postgres, a plain vector index stops at two thousand numbers.
3. So the vector of the large model does not fit.
4. Sam can ask the model for fewer numbers, or store each number in half the space.
5. Check the limit of the index before you choose a large model.

### 14. Cut off the rest

**Picture:** One long bar of 768 numbers. The first ones have the most meaning. The cut at 256.

1. You can also make a vector shorter yourself, but only if the model was trained for this.
2. Such a model puts the most useful meaning into the first numbers.
3. Then you can cut off the rest.
4. You save space, and you lose a little precision.

### 15. Too short after the cut

**Picture:** A circle with the radius 1. The arrow reaches the circle, the cut makes it shorter, the division brings it back.

1. But the cut has a catch.
2. The fast score of the search works only if each arrow has the length one.
3. After the cut, the arrow is shorter than one, and the scores are not comparable.
4. The repair is simple.
5. Divide the vector by its own length.
6. This is called normalizing.
7. The arrow keeps its direction, and its length is one again.

### 16. Normalize every vector

**Picture:** The two lines of code for the chunks and the question, and after a cut.

1. It costs almost nothing, so do it for every vector, for the chunks and for each question.
2. After you cut a vector, normalize it again.

### 17. How Sam chooses

**Picture:** A check list that fills: private data, chunk size, languages, ranking, own questions. The test with the right chunk in the top 5.

1. Which model does Sam take?
2. First, he checks where his private data can go.
3. Then he checks that his chunks fit into the model, and that it knows the languages of his users.
4. A public ranking gives him two or three candidates.
5. But a ranking is only a hint.
6. So he tests them on twenty to fifty questions of his own.
7. For each question, he checks if the right chunk is in the top five.

### 18. One place for the choice

**Picture:** The settings beside the vectors: model name and labels. The questions and the pages read the same card.

1. Then he stores the name of the model and its labels next to the vectors.
2. Both sides read them from this one place.
3. Now nobody can change only the questions.
4. Choose with your own questions, and write the choice in one place.

### 19. What Sam knows now

**Picture:** The two libraries become one. Then the five results, one line each.

1. The bot of Sam failed because the questions and the pages used two different models.
2. The model and its labels must match on both sides.
3. The price is small, but a new model means that you embed everything again.
4. Check the index limit before you take long vectors.
5. And after each cut, normalize.

### 20. Try it now

**Picture:** The task: the script without the labels, and the scores.

1. Now go to the task on the page.
2. Remove the labels, run the comparison again, and see how the scores move.

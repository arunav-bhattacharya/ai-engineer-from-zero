# Add RAG: storyboard

**Claim:** Let the answer name its chunk, let your code check the name, and refuse when no chunk fits.

**The idea:** A helper says that the late fee is thirty dollars, and Zoe must know if that is true. The model has to name the chunk that it used, and her code checks that the search really found this chunk. The cloakroom of a theatre works in the same way: a coat only for a ticket number in the list of the evening. Before she repairs anything, she measures the search alone.

| Real thing | In the story |
|---|---|
| The chunk id in the answer | The number on the ticket |
| The chunks that the search found | The list of the evening |
| The second gate | The clerk who looks into the list |
| An invented id | A number on a piece of paper |
| A real chunk that this search did not find | A real ticket from last week |

## Where the comparison stops

1. A ticket does not say what is in the pockets: an id does not prove that the chunk supports the answer. Step 10 says it.
2. The first gate, recall and the route table have no partner in the theatre. Steps 4 and 12 to 15 show them flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A fee that sounds sure | Flat | 23 s |
| 2 | Two questions for Zoe | Flat | 12 s |
| 3 | The search that she has | Flat | 27 s |
| 4 | Two gates in code | Flat | 24 s |
| 5 | Quotes or a fixed shape | Flat | 20 s |
| 6 | One feature for each request | Flat | 26 s |
| 7 | Two questions of the second gate | Flat | 22 s |
| 8 | A ticket for a coat | 3D and flat | 20 s |
| 9 | Three bad tickets | 3D and flat | 23 s |
| 10 | The ticket is the chunk id | 3D and flat | 26 s |
| 11 | Four answers at the gate | Flat | 27 s |
| 12 | Measure the search alone | Flat | 27 s |
| 13 | The cheapest repair first | Flat | 25 s |
| 14 | One line replaces the stub | Flat | 20 s |
| 15 | The note shows the fault | Flat | 23 s |
| 16 | Why Zoe can trust it | Flat | 27 s |
| 17 | Ask your own helper | Flat | 13 s |

Total: about 6:23.

### 1. A fee that sounds sure

**Picture:** Zoe and the helper with its answer; the two ways how the answer can be made; the airline

1. Zoe builds a helper for a company that pays bills.
2. A customer asks for the late fee, and the helper says thirty dollars.
3. The answer sounds sure, but a model can also invent a fee.
4. And the words of the helper count as the words of the company.
5. An airline had to honor a refund rule that its chatbot described wrongly.

### 2. Two questions for Zoe

**Picture:** Two large cards: an answer with a page, and an answer with no page

1. How can Zoe know that an answer comes from a real page?
2. And what must the helper do when no page has the answer?
3. Keep both questions in mind.

### 3. The search that she has

**Picture:** Pages become chunks with a name; the staff page stays out; the model reads four chunks and names one

1. Zoe already has a bot that searches the help pages, so she writes no new search.
2. The pages are cut into short pieces, and each piece is a chunk.
3. Each chunk has a name, its id.
4. The search keeps only the pages that this customer can read.
5. Then it finds the chunks that fit the question, and the model reads them.
6. The model must end each sentence with the id of its chunk.

### 4. Two gates in code

**Picture:** A path: question, search, gate one, model, gate two, answer; two exits to a refusal

1. Two checks in code stand on this path.
2. The first gate comes before the model.
3. If no chunk is close enough to the question, the helper refuses, and no model call runs.
4. The second gate comes after the model.
5. If the answer names no chunk, or a wrong one, the helper refuses too.
6. The rule is short: name the chunk, or refuse.

### 5. Quotes or a fixed shape

**Picture:** Two features of Claude side by side, then one request with both

1. Zoe also wants each answer in a fixed shape, because her code reads it.
2. Claude has a feature that ties each claim to a quote from a page.
3. It also has a feature that forces a fixed JSON shape.
4. Pause, and make a guess.
5. What happens when one request turns on both?

### 6. One feature for each request

**Picture:** The error; a table with two designs; the second one gets the mark

1. The request fails with an error.
2. So Zoe must choose between two designs.
3. In the first design, Claude makes the citations, and it runs only on Claude.
4. In the second design, the model writes the ids, and her own code checks them.
5. The second design also runs with a local model on her Mac, so a test is free.
6. Zoe takes the second design, and she writes down her reason.

### 7. Two questions of the second gate

**Picture:** Left the answer with an id, right the two checks: shape and search

1. The answer names a chunk, but a model can also invent a name.
2. So the second gate asks two questions.
3. First, does the answer name a chunk at all?
4. A simple pattern can check this.
5. Second, did the search find this chunk for this question?
6. Only her own code knows that, because her code did the search.

### 8. A ticket for a coat

**Picture:** The cloakroom of a theatre: coats on a rail, a clerk, Zoe; the ticket and the list of the evening

1. The cloakroom of a theatre checks its tickets in the same way.
2. Zoe gives her coat to the clerk, and she gets a ticket with a number.
3. After the play, the clerk looks for this number in the list of the evening.
4. The number is in the list, so Zoe gets her coat.

### 9. Three bad tickets

**Picture:** The same cloakroom with another guest; three tickets fail one after the other

1. The next guest has no ticket, so he gets no coat.
2. Another guest writes a number on a piece of paper.
3. The clerk does not find it in the list, and says no.
4. A third guest shows a real ticket, but it comes from last week.
5. It is not in the list of this evening, so the answer is also no.

### 10. The ticket is the chunk id

**Picture:** Ticket, list and clerk over id, search result and gate; the limit below

1. The ticket number is the chunk id in the answer.
2. The list of the evening is the result of the search for this question.
3. The clerk is the second gate, a few lines of code.
4. But a ticket does not say what is in the pockets of the coat.
5. An id also proves only that the search found the chunk.
6. It does not prove that the chunk supports the answer.

### 11. Four answers at the gate

**Picture:** A table with four made-up answers and the note of the gate for each

1. Zoe tests the gate with four made-up answers, and no model runs.
2. The first answer names a chunk that the search found, and it passes.
3. The second one names an invented chunk, and the gate stops it.
4. The third one names no chunk at all.
5. In the last one, the model itself says that it does not know.
6. The gate writes a note for each answer, so Zoe can see the reason later.

### 12. Measure the search alone

**Picture:** One question, two needed chunks, the first four results; recall as a share

1. Now the helper refuses an easy question.
2. Is the search at fault, or the model?
3. If the search misses the right chunk, no prompt can save the answer.
4. So Zoe measures the search alone, with test questions and without a chat call.
5. For example, a question needs two chunks, and only one is in the first four results.
6. Then the search found half of them.
7. This share has the name recall.

### 13. The cheapest repair first

**Picture:** Four repairs as a stair with their price; a new measurement after each

1. Zoe writes down her number, and then she repairs the search.
2. She starts with better text in each chunk, with the title of the page in front.
3. Then she tries other limits for the first gate.
4. A higher limit stops more strange questions, but it also loses right chunks.
5. After that, a reranker can sort the results a second time.
6. She measures again after each repair.

### 14. One line replaces the stub

**Picture:** The route table of the helper; one line changes; the other routes stay

1. Until now, the policy path gave a fixed answer, a stub.
2. The new path has the same shape as the stub.
3. A message goes in, and a text with a note comes out.
4. So Zoe changes only one line in the table of her routes.
5. The other paths stay as they are.

### 15. The note shows the fault

**Picture:** The trace line with three fields; two notes point at two places

1. Each answer leaves one line in the trace, with three things.
2. It holds the chunks that the model saw, and the chunks that the answer names.
3. And it holds the reason for a refusal.
4. A refusal at the first gate points at the search.
5. A refusal after the search points at the model.
6. So Zoe knows where to repair.

### 16. Why Zoe can trust it

**Picture:** The path with its two gates returns; the four rules come in

1. Why can Zoe trust an answer of her helper?
2. It names a chunk, and her code checked that the search found it.
3. When no chunk fits, the helper says that it does not know.
4. The check does not prove that the chunk supports the answer.
5. For that, she needs a test with a judge, a second model that grades.
6. And she measures the search first, because no prompt can repair a missing chunk.

### 17. Ask your own helper

**Picture:** Zoe at her desk; two questions and what to look at

1. Now go to the lab on the page.
2. Ask for the late fee, and then ask about Bitcoin.
3. Look at the source of the first answer, and at the reason for the refusal.

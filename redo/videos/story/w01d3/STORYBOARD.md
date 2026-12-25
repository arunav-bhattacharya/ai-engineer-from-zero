# Calling a model from code: storyboard

**Claim:** The model remembers nothing, and a long text can lose a part without an error: compare the tokens that it read with the window.

**The idea:** You ask a model about page one of a long text, and the sure answer is wrong. A call is one web request that carries all that the model knows. It is like a helpline where another person answers each day: you tell the whole story again. And it is like a scan of thirty pages of which twelve arrive: the clerk answers politely, and only the number of pages shows the gap.

| Real thing | In the story |
|---|---|
| The model | The person on the phone |
| The list of messages | The story that you tell again |
| The long prompt | The thirty pages in the scanner |
| What the model read | The twelve pages that arrive |
| The count of input tokens | The number of pages on the letter |

## Where the comparison stops

1. A scanner loses pages by accident. A runner cuts at a fixed limit, the context window.
2. The clerk can count the pages and call. The model does not tell you, so your code must compare the two numbers.
3. The count of thirty and twelve pages is an example. 7,531 tokens and the windows are real values of the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Where did page one go? | Flat | 24 s |
| 2 | One web request with a text | Flat | 30 s |
| 3 | Change the address and the name | Flat | 19 s |
| 4 | Three checks before you write code | Flat | 24 s |
| 5 | Is the model on the graphics processor? | Flat | 27 s |
| 6 | One call, and two things come back | Flat | 28 s |
| 7 | The model thinks before it answers | Flat | 25 s |
| 8 | Make it shorter: shorter than what? | Flat | 30 s |
| 9 | Each call, another person | 3D | 31 s |
| 10 | The memory is a list in your code | Flat | 22 s |
| 11 | Each call has a limit | Flat | 18 s |
| 12 | Pages get lost, and nobody sees it | 3D | 27 s |
| 13 | One runner cuts, with no error | Flat | 19 s |
| 14 | The other runner did not cut | Flat | 24 s |
| 15 | Move the limit, then test | Flat | 30 s |
| 16 | One number finds the gap | 3D and flat | 17 s |
| 17 | Print the count in your scripts | Flat | 15 s |
| 18 | What to remember | Flat | 32 s |

Total: about 7:22.

### 1. Where did page one go?

**Picture:** You with a phone at the left, the test server: thirty pages go into the prompt. The answer looks sure, status 200, no error. Then the cross on the answer and the question.

1. You run a small model on a test server.
2. You paste a fee schedule of thirty pages into the prompt, and you ask about a rule on page one.
3. The answer comes back, and it sounds sure.
4. The call reports success, and no error shows.
5. But the answer is wrong.
6. So where did page one go?
7. Keep that question in mind.

### 2. One web request with a text

**Picture:** Your script, the request with its JSON text, and Ollama with the open model on your Mac. The graphics processor. A line round the Mac: the text stays inside.

1. To find page one, start with the call itself.
2. A call to a model is one normal web request, with a JSON text inside.
3. The text names the model, and it holds your question.
4. On your Mac, an app with the name Ollama receives the request.
5. Ollama is free, and it runs open models.
6. Anyone can download the numbers that such a model learned.
7. They run on the graphics processor of your Mac, so your text does not leave the computer.

### 3. Change the address and the name

**Picture:** The code of the client: base_url and model come in navy. The same package points at Open AI or at your Mac.

1. Ollama takes requests in the format of Open AI, a large provider.
2. So you can use the official Python package of this provider.
3. You change only two things: the address and the model name.
4. A local call costs nothing.
5. So make your mistakes here, where they are free.

### 4. Three checks before you write code

**Picture:** A terminal that fills command by command, and a list with three checks. The name in the code and the name in the list are joined.

1. Before you write code, do four checks.
2. First, ask Ollama for its version.
3. Second, list the models on your Mac.
4. The name in your code must match the name in that list exactly.
5. Third, ask the server for the same list over the network.
6. If the connection is refused, the app does not run.
7. Open it, and try again.

### 5. Is the model on the graphics processor?

**Picture:** The columns of ollama ps with 100% GPU. Two bars: the whole model on the graphics processor, or a part on the normal one. Then the first call that loads the model.

1. The fourth check comes after a call.
2. Ollama can show you the loaded model.
3. The graphics processor must run one hundred percent of it.
4. If the normal processor does a part of the work, the model did not fit, and the replies are slow.
5. The first call after a pause is also slow, because the model loads into memory first.
6. So check the server before you search for a fault in your code.

### 6. One call, and two things come back

**Picture:** The two messages go to the model. The reply text and the two token counts come back.

1. Now send one call.
2. Your script sends a list of messages.
3. The system message holds the rules that always apply, and the user message holds your question.
4. Two useful things come back.
5. One is the text of the reply.
6. The other is a pair of numbers: how many tokens the model read, and how many it wrote.
7. A token is a small piece of text, and a paid service bills you for each one.

### 7. The model thinks before it answers

**Picture:** Two time lines: notes and answer, or only the answer. The line of code that turns the notes off. Then the two counts.

1. One setting surprises people.
2. The course model thinks before it answers.
3. It writes working notes first, and those notes count as output tokens.
4. So an answer of two sentences can take many seconds.
5. One line in your script turns the notes off, and then the model answers directly.
6. Read the two token counts on every call.
7. They explain your wait, and later your bill.

### 8. Make it shorter: shorter than what?

**Picture:** A chat with the first answer. The second request has only three words. The model asks back. Then the full list of four messages goes to the model.

1. You ask the model what a late fee is, and you get a good answer.
2. Then you send three words: make it shorter.
3. Pause, and make a guess.
4. What does the model answer?
5. It asks what it must shorten.
6. The model keeps nothing from the first call, because each call starts fresh.
7. To ask a follow-up question, your script sends the whole chat again.
8. It sends the rules, the first question, the first answer, and the new request.

### 9. Each call, another person

**Picture:** The helpline: you with a phone at the left, the help desk at the right. A man answers, then a woman. Your story goes again to her. Below: the model, the messages.

1. You know this from the helpline of a large company.
2. You call, and you ask about the late fee on your bill.
3. A man answers the phone, and he explains the fee.
4. The next day you call again, and you ask: can I still avoid it?
5. But now another person answers, and she asks: avoid what?
6. She does not know you, so you must tell the whole story again.
7. The person on the phone is the model, and your story is the list of messages.

### 10. The memory is a list in your code

**Picture:** A list that grows in the code. For each turn, a longer bar of tokens goes to the model.

1. So the memory of a chat app is only a list in your code.
2. That list has a cost.
3. Each turn sends all the old turns again.
4. So a long chat gets slower, and on a paid service it costs more.
5. The model remembers nothing.
6. Your code keeps the history, and sends it every time.

### 11. Each call has a limit

**Picture:** The context window as a box, to scale: thirty pages are longer than the window of 4,096 tokens.

1. Now back to page one.
2. Each call has a limit on the number of tokens that it can hold.
3. This limit is the context window.
4. On a computer with little graphics memory, Ollama sets it to about four thousand tokens.
5. Thirty pages do not fit.

### 12. Pages get lost, and nobody sees it

**Picture:** You at a scanner with thirty pages. The office with a clerk gets twelve. Page one is not there. Her polite answer comes back.

1. Paper can get lost in the same silent way.
2. You put thirty pages into a scanner, and you send them to an office.
3. The scanner pulls some sheets through together, and nobody sees it.
4. So the office gets only twelve pages, and page one is not there.
5. A clerk reads these twelve pages, and she sends you a polite answer.
6. She does not know that pages are missing, so she gives no warning.

### 13. One runner cuts, with no error

**Picture:** The long prompt on one line. The runner llama.cpp keeps the start and the end. The middle goes away. The model answers from the rest.

1. What happens then depends on the runner, the program inside Ollama that runs the model.
2. One runner, llama CPP, cuts the text and gives no error.
3. It keeps a few tokens from the start, and the end of the text.
4. The model answered from that remainder, and it sounded just as sure.

### 14. The other runner did not cut

**Picture:** Table of the two runners with their window and the tokens that they read. Then page one outside of the model and a sure answer.

1. The other runner is for Macs with an Apple chip.
2. On the test Mac, it did not cut.
3. It read a prompt of about seven thousand five hundred tokens.
4. But the window was only about four thousand.
5. But your test server has the first runner, so page one never reached the model.
6. A cut text gives a confident answer, and no warning.

### 15. Move the limit, then test

**Picture:** The settings of the app with a slider from 4k to 32k. Then two numbers side by side: 7,531 read, 32,768 window. The question about the fact BLUE-7.

1. The repair is simple.
2. Open the settings of the Ollama app, and move the context length to thirty-two thousand tokens.
3. That is enough for this course.
4. A larger window also needs more memory.
5. Then check that it worked.
6. Send the same text again, and compare two numbers.
7. One is the count of tokens that the model read, and the other is the size of the window.
8. Also ask for a fact that you know is in the text.

### 16. One number finds the gap

**Picture:** The letter says thirty pages, the clerk counts twelve and calls. Below: the usage of a reply.

1. In the office, one number finds the gap.
2. You write on the letter that it has thirty pages.
3. The clerk counts only twelve, so she calls you before she answers.
4. Your code can count too, because each reply says how many tokens the model read.

### 17. Print the count in your scripts

**Picture:** A script with one new line that prints the input tokens next to the window.

1. Then go through your own scripts.
2. Find each place that sends a long text to a model, and print the number of input tokens there.
3. Check the tokens that the model read before you trust an answer about a long text.

### 18. What to remember

**Picture:** Four cards: the cut, the request, the history, the count. Then the page with the context check.

1. Page one did not fit in the context window, and Ollama removed it without an error.
2. The model answered from the rest.
3. A call is one web request, and the reply brings the text and two token counts.
4. The model remembers nothing, so your code sends the history each time.
5. And a long text can lose a part on the way, so compare the tokens with the window.
6. Now go to the page, and run the context check.
7. It shows you a real cut on your own Mac.

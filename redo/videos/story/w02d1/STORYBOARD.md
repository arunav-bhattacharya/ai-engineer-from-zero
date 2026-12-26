# Tokens: storyboard

**Claim:** A model reads and bills pieces of text, not words. Count them with the model that you use, in each language that your users write.

**The idea:** Alice must say what a new button costs. The price is for tokens, and she has only words. A party shop shows one time how a text is cut into pieces with numbers. Then she counts three tickets, reads the usage in the reply of her model, calculates the cost, and writes the answer into the issue.

| Real thing | In the story |
|---|---|
| The tokenizer | The order page, which cuts the text into pieces from the stock |
| A token | One piece of the banner |
| The token ID | The item number of the piece |
| The model | The packer, who gets only a list of item numbers |

## Where the comparison stops

1. The shop is in steps 2 to 4, and step 5 gives each real part its place. All other steps show software.
2. The app, the issue, the tickets, the prices and the number of clicks are examples. The counts are real: the tokenizers o200k_base and cl100k_base of OpenAI, and the model qwen3.5:4b on a laptop.
3. The joins of step 7 are a real run of byte pair encoding on a very small text. A real tokenizer learns from a very large amount of text.
4. The wrong answer in step 6 comes from qwen3.5:4b, and the three pieces from o200k_base. The small model cuts the word in its own way, also with no single letter for each letter.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The bill that grew past the plan |  | 47 s |
| 2 | What does the button cost? |  | 33 s |
| 3 | A banner for a birthday | Party shop | 22 s |
| 4 | Eleven pieces | Party shop | 24 s |
| 5 | The packer sees only numbers | Warehouse | 29 s |
| 6 | A ticket goes the same way |  | 39 s |
| 7 | Why the model cannot count letters |  | 32 s |
| 8 | How a tokenizer learns its pieces |  | 41 s |
| 9 | Each model has its own list |  | 26 s |
| 10 | One sentence, three languages | Flat | 29 s |
| 11 | Count three tickets |  | 31 s |
| 12 | Ask the model that you use |  | 34 s |
| 13 | From tokens to dollars |  | 36 s |
| 14 | The answer in the issue |  | 28 s |
| 15 | Which count is good enough? |  | 35 s |
| 16 | Dos and don’ts |  | 42 s |
| 17 | The whole picture, and your turn |  | 30 s |

Total: about 9:18.

### 1. The bill that grew past the plan

**Picture:** Alice in her office, and a pay machine with the sign AI model. The words of a ticket go in, and the plan is 100 dollars. The flaps of the display go up to 479 and turn to clay. Then the two words break into five pieces, and three pieces come out. At the end the plan has the same number as the bill.

1. Your app gets a new button, and each click sends a support ticket to an AI model.
2. The model costs money, so you count words: for one million clicks, you plan one hundred dollars.
3. The clicks come, and the cost grows: two hundred dollars, three hundred, four hundred.
4. After one million clicks, the bill is four hundred and seventy-nine dollars, not one hundred.
5. The model does not count words. It cuts your text into small pieces.
6. You pay for each piece that goes in, and for each piece that comes out.
7. These pieces are tokens: the units in which a model reads, writes and bills your text.
8. In this video, you see how text becomes tokens, how to count them, and the cost before the bill.

### 2. What does the button cost?

**Picture:** Alice, the ticket app with the new button, the issue on GitHub with the question, and the price page. The price counts tokens, and she has words.

1. Alice is a developer, and her team builds an app for support tickets.
2. The next release has a new button, and it sends each ticket to a language model.
3. On GitHub, her team lead asks: what do one million clicks cost?
4. Alice opens the price page of the model: one dollar for one million tokens.
5. One ticket has about one hundred words, so her first guess is one hundred dollars.
6. But the price is for tokens, not for words. So how many tokens does a ticket have?

### 3. A banner for a birthday

**Picture:** Alice at home at her table with a laptop. The order page of the shop at the right: she types the text. Three words, three pieces? Then a pair of scissors over the text.

1. An online party shop can show it: Alice orders a birthday banner for a friend.
2. She types the text: happy birthday, Aparajita.
3. She sees three words, so she expects three pieces.
4. But the shop does not count words.
5. Its order page cuts the text into pieces that the shop has in stock.

### 4. Eleven pieces

**Picture:** The pieces of the banner come out of the order page: one long piece HAPPY, one long piece BIRTHDAY, then nine single letters. The receipt counts 1, 1, 9 and 11.

1. The shop sells happy as one ready piece, because people buy this word each day.
2. Birthday is one ready piece too.
3. But nobody makes a ready piece for the name Aparajita, so it needs nine single letters.
4. Together that is eleven pieces, and Alice pays for eleven.
5. A common word is one piece, and a rare word needs many.

### 5. The packer sees only numbers

**Picture:** The warehouse of the shop: shelves with boxes, a packing table, the packer with a list. The list shows only item numbers. The closed bags go from the shelves into the parcel, one after the other.

1. In the warehouse, a packer gets the order, but not as words.
2. Each piece has an item number, and the packer gets only the list of these numbers.
3. The pieces lie in closed bags, and each bag shows only its number too.
4. So the packer takes bag after bag from the shelves, and puts them into the parcel.
5. How many letters A are on this banner? The packer sees only numbers, and cannot say.

### 6. A ticket goes the same way

**Picture:** Flat: one sentence of a ticket goes into the tokenizer. Seven cards come out, and under each card its real number. The numbers go to the model.

1. A ticket goes the same way before a model can read it.
2. First, the tokenizer cuts the text into pieces. It is a program, and it is like the order page.
3. One piece is called a token.
4. This sentence has five words, and it makes seven tokens.
5. Refund is a common word, so it is one token.
6. Chargeback is a rare word, so it is two, and the period at the end is one more.
7. Each token has a number, the token ID, like the item number of the shop.
8. The model gets only these numbers, like the packer.

### 7. Why the model cannot count letters

**Picture:** At the left the question and the wrong answer. In the middle the word in three pieces with their numbers. At the bottom one line of Python with the right answer.

1. This also explains a strange mistake.
2. Alice asks the model: how many letters e are in the word idempotency?
3. The model says three. She asks ten times, and it says three each time.
4. But the word has only two.
5. A tokenizer cuts the word into three pieces, so the model gets three numbers and no letters.
6. Code sees each letter, and one line of Python gives the right answer.
7. So let code do exact work with letters and digits.

### 8. How a tokenizer learns its pieces

**Picture:** A small text with four words and how often each one comes. The letters of late join, one pair at a time. At the right the list of the joins.

1. Who decides that a common word is one token, and chargeback is two?
2. Nobody writes this list by hand. The tokenizer learns it from a very large amount of text.
3. Start with single letters, and look for the two neighbors that come together most often.
4. In this small text, L and A come together six times, so they become one piece.
5. Then look again, and join the next pair.
6. After three joins, late is one piece.
7. Chargeback comes only one time, so it stays in small pieces.
8. This is byte pair encoding. A byte is one small unit of text, and a pair is two neighbors.

### 9. Each model has its own list

**Picture:** One ticket goes into two tokenizers, and two counts come out. Under them the facts about the list.

1. The full list of pieces is called the vocabulary.
2. One real list has about two hundred thousand pieces.
3. It also has a piece for each single letter, so no word is unknown. A rare word needs more pieces.
4. Each model family has a list of its own.
5. So the same ticket gets one count in an older model, and a different count in a newer one.

### 10. One sentence, three languages

**Picture:** One sentence in English, Hindi and Bengali. Three bars on one scale for the older tokenizer: 7, 29 and 35. Then three bars for the newer one: 7, 9 and 7.

1. Take one sentence: your bill is due on Friday.
2. In English, an older tokenizer needs seven tokens for it.
3. In Hindi, the same sentence needs twenty-nine, and in Bengali thirty-five.
4. The reason is the old text: most of it was English, so other languages got only very small pieces.
5. A newer tokenizer has twice as many pieces, and it needs seven, nine and seven.
6. So measure each language that your users write.

### 11. Count three tickets

**Picture:** The editor with the short program, and the terminal with its output: words and tokens of three tickets.

1. Now Alice can work on the question in the issue.
2. Her customers write in three languages, so she takes one ticket in each language.
3. A short program in Python counts the words, and a free tokenizer counts the tokens.
4. The English ticket has one hundred and six words, and one hundred and twenty-four tokens.
5. The Bengali ticket has only ninety-one words, but one hundred and eighty-two tokens.
6. So the ticket with the fewest words has the most tokens.

### 12. Ask the model that you use

**Picture:** The request at the left, the model in the middle, the reply with the usage numbers at the right. Then the numbers of the three tickets.

1. But this tokenizer belongs to another model, and each model has its own list.
2. So Alice sends the English ticket to her own model, with the instruction to summarize it.
3. The reply has the summary, and it also has a part with the name usage.
4. One hundred and fifty-two tokens went in, and forty-two came out.
5. Why more than in the first count? The instruction is text too, and the chat format adds marks.
6. The tickets in Hindi and Bengali need even more: about two hundred and fifty tokens each.

### 13. From tokens to dollars

**Picture:** A table: input and output, tokens for one ticket, price for one million tokens, cost for one million clicks. Under it the first guess.

1. Now Alice can calculate the cost of the button.
2. The average of the three tickets is two hundred and nineteen tokens in, and fifty-two out.
3. One million tokens in cost one dollar, and one million tokens out cost five.
4. So one million clicks cost two hundred and nineteen dollars in, and two hundred and sixty out.
5. The tokens out are only one fifth, but they are more than half of the cost.
6. Together that is four hundred and seventy-nine dollars.
7. Her first guess was one hundred dollars, so it was much too low.

### 14. The answer in the issue

**Picture:** The issue on GitHub with the comment of Alice. At the right the code that writes the usage of each reply into the log.

1. Alice writes the answer into the issue: about four hundred and eighty dollars.
2. She adds how she got it: three tickets, three languages, and the name of the model.
3. The team lead can check each number, and says yes to the button.
4. Alice adds one more line of code: the app writes the usage of each reply into its log.
5. So after the release, she can compare her estimate with the real count.

### 15. Which count is good enough?

**Picture:** Three questions from top to bottom, and the best way to count for each one at the right.

1. You do not need a real call each time, so ask three questions.
2. Do you need only a rough idea, and is the text English?
3. Then divide the number of characters by four.
4. Does a model take only a certain length, and must your text fit?
5. Then count in your code with a tokenizer library, because this is fast and costs nothing.
6. Do you plan a budget, or do your users write in other languages?
7. Then send real texts to the model, and read the usage in the reply.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. A few rules keep your numbers right.
2. Count with the model that your users get, because each model has its own list.
3. Test each language that your users write.
4. Write the usage of each reply into a log.
5. And count again when you change the model, because the same price can give a higher bill.
6. Do not count words, because the price is for tokens.
7. Do not forget the tokens that come out, because each one costs more.
8. Do not let a model count letters or check digits, because it does not see them.
9. And do not send a card number. It becomes tokens, but this hides nothing.

### 17. The whole picture, and your turn

**Picture:** The full way in one row: text, tokenizer, tokens, model, reply, usage, cost. Under it the table that the viewer fills for the own app.

1. Look at the whole way one more time.
2. The tokenizer cuts your text into tokens, and each token has a number.
3. The model reads these numbers, and it writes new ones for the reply.
4. You pay for both, and the usage in the reply gives you the two counts.
5. Now take one real text of your own users.
6. Send it to your model, read the usage, and write the cost of one million calls next to it.

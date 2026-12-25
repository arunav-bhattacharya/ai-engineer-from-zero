# Images and audio as input: storyboard

**Claim:** A model can read a photo and write down a call, but a wrong value can look correct. So the app compares each amount with a record and hides each card number.

**The idea:** Olivia builds a bill app. A photo that was made too small gave a wrong amount in the right form, and the app paid it. An image for a model is like a poster on many small sheets: you pay for each sheet, and nobody can read a poster like a stamp. But the model does not say so. So she finds the limit of the size, she compares the amount with the record of the biller, and she hides card numbers in calls.

| Real thing | In the story |
|---|---|
| The photo | The poster |
| A square of the photo, one token | One sheet of paper |
| The price in tokens | The price of all sheets |
| A photo that is too small | A poster like a stamp |

## Where the comparison stops

1. The person at the counter says that the print is too small. The model writes a number, and nothing warns you. Step 5 says it.
2. The counts come from the drawn bill of the lab and one local model. The limit of the size is different for other photos and models.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Nine cents too much |  | 38 s |
| 2 | The report from support |  | 28 s |
| 3 | A photo becomes tokens |  | 26 s |
| 4 | A poster on many sheets |  | 24 s |
| 5 | The same in the app |  | 21 s |
| 6 | What one phone photo costs |  | 27 s |
| 7 | From the phone to the model |  | 31 s |
| 8 | How small can it be? |  | 33 s |
| 9 | A wrong amount looks right |  | 23 s |
| 10 | Compare before the money moves |  | 27 s |
| 11 | A call becomes text |  | 26 s |
| 12 | A four becomes a word |  | 24 s |
| 13 | Count the digits |  | 24 s |
| 14 | When the app speaks too |  | 27 s |
| 15 | When to use what |  | 27 s |
| 16 | Dos and don’ts |  | 33 s |
| 17 | The whole picture, and your turn |  | 28 s |

Total: about 7:46.

### 1. Nine cents too much

**Picture:** A customer with the phone, and a paper bill as a solid sheet. The sheet gets smaller and smaller until nobody can read it. It goes into a glass box, the model. A large, sure amount comes out, and it turns to clay. The name of the topic.

1. A customer takes a photo of a paper bill, and a bill app pays it.
2. The bill says eighty-four dollars and twenty cents.
3. To save time and money, the app makes the photo very small before a model reads it.
4. Now nobody can read the last digit. But the model does not say so. It writes twenty-nine cents.
5. The answer looks normal, no error comes, and the app pays the wrong amount.
6. A model that takes images or audio as input, and not only text, is a multimodal model.
7. You learn how it sees a photo, how it hears a call, and how to check what it says.

### 2. The report from support

**Picture:** Olivia with the issue from support, the saved photo and the answer of the model.

1. Olivia is the developer of this app, and support sends her a report: wrong amount from a photo.
2. She opens the saved photo. It is only one hundred pixels wide.
3. Then she opens the answer of the model. It is JSON, and the amount is a number.
4. So her code saw no problem, because it checked only the form.
5. She needs to know three things: what the model sees, how small a photo can be, and what to check.

### 3. A photo becomes tokens

**Picture:** A photo as a solid block. It opens into small solid squares, and each square is one token.

1. A language model reads tokens, small units of input, and you pay for each one.
2. A photo has no words. So a part of the model cuts it into small squares.
3. It turns each square into a list of numbers, and that is one token.
4. For Claude, a square is twenty-eight pixels wide and twenty-eight pixels high.
5. So a photo of one thousand by one thousand pixels costs about one thousand three hundred tokens.

### 4. A poster on many sheets

**Picture:** The copy shop with the person at the counter, a large poster on many sheets, a small poster on few sheets, and one like a stamp.

1. Olivia knows this from a copy shop that prints a large poster.
2. The poster goes on many small sheets, side by side, and she pays for each sheet.
3. A smaller poster needs fewer sheets, so it costs less.
4. But if the poster is as small as a stamp, nobody can read the small print.
5. Then the person at the counter tells her: I cannot read this.

### 5. The same in the app

**Picture:** A table with two columns: at the copy shop, in the app.

1. Now the same in the app. The poster is the photo, and each sheet is one square, so one token.
2. The price of all sheets is the price in tokens.
3. The stamp is a photo that is too small.
4. One thing is different: the model does not tell you that it cannot read. It writes a number.

### 6. What one phone photo costs

**Picture:** Three long solid bars for the same photo: an older Claude model, a newer one, and the small local model.

1. A phone photo is about four thousand pixels wide, much larger than a model needs.
2. So Claude makes it smaller first. On older models, it costs about one thousand six hundred tokens.
3. The newer models see more detail, and the same photo costs about four thousand seven hundred.
4. Our small local model does not make it smaller. There, it costs almost twelve thousand tokens.
5. So count the tokens of your own model before you send many photos.

### 7. From the phone to the model

**Picture:** The way of the photo as blocks: phone, server, model, and the code of the request.

1. The photo goes from the phone to your server, and the server makes it smaller.
2. Then the code builds one message with two parts.
3. The image comes first, and the question comes second. The Claude docs say that this works best.
4. The request is JSON, and JSON is text. So the image travels as text, in base sixty-four.
5. The question names the values that you need: the company, the date, and the amount.
6. And it asks for JSON, with null for each value that the model cannot read.

### 8. How small can it be?

**Picture:** A table with five sizes of the bill photo and what came back.

1. Olivia writes a small script. It sends the bill in different sizes to our small local model.
2. The full phone photo is too large for our computer. Four of five tries stop with an error.
3. At one thousand pixels, the answer comes after two or three seconds, and it is right.
4. At one hundred and fifty pixels, ten of ten answers are still right.
5. At one hundred pixels, only one of ten is right.
6. So smaller is faster, but only down to a limit. Stay far above the limit of your own photos.

### 9. A wrong amount looks right

**Picture:** The terminal with the real answers at one hundred pixels, and the check of the form that finds nothing.

1. Look at the nine wrong answers. One of them says eighty-four dollars and twenty-nine cents.
2. Each one is good JSON with a number. No answer is null, although the question asks for it.
3. So a check of the form finds nothing.
4. Olivia asks a second, larger model. It writes twenty-nine cents too, ten times of ten.
5. So two equal answers prove nothing.

### 10. Compare before the money moves

**Picture:** Two glass gates: the form and the record. The wrong amount falls at the second one. The right one goes on to the payment.

1. The photo shows which bill the customer means. But the power company already sent a record of it.
2. So the new code compares two numbers: the amount from the photo, and the amount in the record.
3. If they are the same, the app goes on.
4. If they are different, or no record exists, the app asks the customer, and no money moves.
5. In our test with the small photo, this check stopped each wrong amount.

### 11. A call becomes text

**Picture:** The sound of a call as a wave, the speech model, and the text that comes out.

1. Customers also call. For this, you need another kind of model: speech to text.
2. It writes down the words, and after that, your app works with normal text.
3. Whisper is such a model, and it can run on your own computer.
4. It turns the sound into a picture of the tones. Then it writes the text, token by token.
5. A call of ten seconds needs about one second, when the model is already loaded.

### 12. A four becomes a word

**Picture:** The digits of a card as solid blocks on a glass tray. The first one, the four, changes into the word for. The old check counts, finds fifteen, and lets all of them go to the log.

1. One customer reads a card number aloud, digit by digit.
2. Your app must hide this number before a model or a log gets the text.
3. But Whisper hears the first four as a word, and it writes: for.
4. Now the text has only fifteen digits, and the old code looks for sixteen.
5. So it finds no card number, and the digits go into the log.

### 13. Count the digits

**Picture:** The line of code that hides a long run of digits, and the results of thirty-two test calls.

1. We tested thirty-two transcripts, the texts of calls that we made with computer voices.
2. The old code left card digits in twenty-three of them.
3. The new code looks for each run of twelve digits or more. So it also finds a run of fifteen.
4. It hides the full run, and keeps only the last four digits.
5. It left no card number in any of the thirty-two.

### 14. When the app speaks too

**Picture:** Three solid blocks in a row: hear, think, speak, with their times. Then the reply that is not true.

1. If your app must also speak, three stages run, one after the other.
2. Speech to text writes the words. The language model finds a reply. Text to speech reads it aloud.
3. In our test, a customer waits about three seconds for all three.
4. And the reply can be wrong too. In one test, the bot said that a bill was paid.
5. But this bot had no tool that pays. So check a spoken reply like a written one.

### 15. When to use what

**Picture:** Three questions from top to bottom, each with its choice at the right.

1. When do you send an image to a model?
2. Can your code read the text directly, for example from a web page? Then send the text.
3. Is it a photo, a scan or a drawing? Then send the image, and check each value that matters.
4. Is it speech? Then turn it into text first, and hide the private numbers.
5. And if photos or calls must stay in your company, take a model that runs on your own computers.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do and three things not to do, each with its reason.

1. Do cut the photo to the part that you need, and make it smaller.
2. Do put the image first, and name the values in the question.
3. Do compare each amount with a trusted record.
4. Do hide each long run of digits before a model or a log gets the text.
5. Do not send the full photo from the phone. It is slow, and it can show a card number.
6. Do not trust an answer because it has the right form.
7. And do not ask two times and call it a proof.

### 17. The whole picture, and your turn

**Picture:** The photo and the call on the left, tokens and text, the model, the check, and the app. Then three things to do.

1. Look at the whole picture one more time.
2. A photo becomes squares, and a call becomes text. The model reads both as tokens.
3. The result can be wrong, and still look right. So your code checks it before something happens.
4. Now read the bill of this lesson with the script.
5. Then make it smaller, step by step, until the amount is wrong.
6. And look at the check of the form: it still says that all is fine.

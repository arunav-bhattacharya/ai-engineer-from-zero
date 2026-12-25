# Images and audio as input: storyboard

**Claim:** A model can read a photo and write down a call, but a wrong value can look correct, so the app checks each amount and hides each card number.

**The idea:** An image for a model is a poster that a copy shop prints on many small sheets: you pay for each sheet, and nobody can read the print of a tiny poster.

| Real thing | In the story |
|---|---|
| Photo | The poster |
| Square of the photo | One sheet of paper |
| Price in tokens | The price of all the sheets |
| Photo that is too small | A poster as small as a stamp |

## Where the comparison stops

1. A clerk who cannot read a digit tells you so. The model writes a guess, and nothing warns you.
2. A copy shop prints each sheet for you to see. The squares of the model become lists of numbers that no person reads.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Emma sends a photo | 3D | 16 s |
| 2 | Two things go wrong | Flat | 20 s |
| 3 | A photo becomes tokens | Flat | 23 s |
| 4 | Claude shrinks it first | Flat | 24 s |
| 5 | A poster on many sheets | 3D | 18 s |
| 6 | First the image, then ask | Flat | 20 s |
| 7 | The image travels as text | Flat | 24 s |
| 8 | A large photo is slow | Flat | 17 s |
| 9 | How small can it be | Flat | 18 s |
| 10 | A wrong amount looks right | Flat | 25 s |
| 11 | A poster like a stamp | 3D | 18 s |
| 12 | A call becomes text | Flat | 18 s |
| 13 | A four becomes a word | Flat | 16 s |
| 14 | Count the digits | Flat | 23 s |
| 15 | Three stages in a row | Flat | 17 s |
| 16 | Emma waits for all three | Flat | 14 s |
| 17 | The bot says it is paid | Flat | 19 s |
| 18 | Trust, but check | Flat | 32 s |

Total: about 6:02.

### 1. Emma sends a photo

**Picture:** The kitchen of Emma. A paper bill lies on the counter. At the right, the app gets her photo with the amount, and later her call.

1. Emma pays her bills in an app.
2. One day, she takes a photo of her paper power bill and sends it to the app.
3. The bill says eighty-four dollars and twenty cents.
4. Later, she also calls, because she wants to stop autopay.

### 2. Two things go wrong

**Picture:** Two rows: photo and call. Each one goes to a model, and each one gives a fault: a wrong amount, a card number in a log.

1. A model can read the photo, and another model can hear the call.
2. But the first one can write a wrong amount.
3. The second one can put her card number into a log.
4. So how do you use images and calls, and still trust the result?
5. Keep that question in mind.

### 3. A photo becomes tokens

**Picture:** The photo of the bill under a grid of squares. One square becomes a list of numbers, and that is one token.

1. A language model does not see a photo as you do.
2. It reads tokens, small units of input, and you pay for each one.
3. So a part of the model cuts the photo into small squares.
4. It turns each square into a list of numbers, and that list is one token.
5. For Claude, a square is twenty-eight pixels wide and twenty-eight pixels high.

### 4. Claude shrinks it first

**Picture:** The large photo shrinks. Two bars compare the tokens of the newer and the older models. Then a small table for other models.

1. A phone photo is much larger than the model needs.
2. So Claude shrinks it first.
3. On the newer Claude models, Emma's photo then costs about four thousand seven hundred tokens.
4. On older models with a lower limit, it costs about sixteen hundred.
5. Other models cut the photo in other sizes.
6. Count the tokens of your own model before you send many photos.

### 5. A poster on many sheets

**Picture:** A copy shop with a large copier. At the right, a poster that is made of many sheets, and a smaller one with few sheets.

1. Think of a copy shop that prints a large poster.
2. The poster goes on many small sheets, side by side.
3. You pay for each sheet, so a smaller poster costs less.
4. The sheets are the squares of the photo.
5. So a smaller photo costs less too.

### 6. First the image, then ask

**Picture:** One message with two blocks: first the image, second the question. It goes to the model. The three values come back.

1. Now the app sends the photo to the model, together with a question.
2. Both go into one message.
3. The image comes first, and the question comes second.
4. The documentation of Claude says that this order works best.
5. The question names the values that the app needs: the company, the date and the amount.

### 7. The image travels as text

**Picture:** The file becomes a longer text. Then the request goes to the model on the Mac, or to Claude with a key.

1. The request is JSON, so the image travels as text characters.
2. That makes it larger.
3. On our test Mac, a file of thirty-five kilobytes became forty-seven.
4. In the lab, the request goes to a model on your own Mac, and the photo stays there.
5. With your own key, the same request goes to Claude.
6. Put the image first, and ask for exact values.

### 8. A large photo is slow

**Picture:** Two rows: the full photo with five tries, four of them failed, and the small photo with a fast right answer.

1. A large photo is slow.
2. On our test Mac, the full phone photo failed in four of five tries.
3. The good try took more than a minute.
4. At one thousand pixels, the answer came after two or three seconds, and the amount was right.

### 9. How small can it be

**Picture:** The bill gets smaller and smaller, to one hundred pixels. The model gets the question.

1. So a smaller photo is better.
2. But how small can it be?
3. We made the bill only one hundred pixels wide, and we asked for the amount again.
4. Pause, and make a guess.
5. Does the model say that it cannot read the bill?

### 10. A wrong amount looks right

**Picture:** Ten squares, nine red. The wrong answer passes the check of the form. The record shows the right amount.

1. It does not say that.
2. It gave a wrong amount in nine of ten runs, for example eighty-four dollars and twenty-nine cents.
3. The answer had the right form, so a check of the form found nothing.
4. A second model gave the same wrong amount ten times.
5. So two equal answers prove nothing.
6. Compare each value from an image with a trusted record before any money moves.

### 11. A poster like a stamp

**Picture:** The copy shop again. The clerk holds a tiny poster and says that the print is too small. The model writes a number.

1. Go back to the copy shop.
2. Now the poster is as small as a stamp.
3. The clerk cannot read the small print, and the clerk tells you so.
4. The model does not tell you.
5. It writes a number that looks right, with no warning.

### 12. A call becomes text

**Picture:** Emma at the left. Her sound wave goes to Whisper, and the words come out on a sheet.

1. Then Emma calls.
2. A speech model on the Mac writes down her words, and after that, the app works with normal text.
3. The model of the lab has the name Whisper.
4. It needs about one second for a call of ten seconds, when it is already loaded.

### 13. A four becomes a word

**Picture:** Sixteen digits in a row. The first one turns into the word for. Fifteen digits stay.

1. Emma reads her card number aloud, one digit after the other.
2. Now the app must hide this number.
3. But Whisper hears the first digit, a four, and writes the word "for", as in "for you".
4. So one digit is lost.

### 14. Count the digits

**Picture:** Two masks, and thirty-two squares for each. The old one leaves digits in twenty-three. The new one leaves none.

1. The old mask looked for sixteen digits, and it found only fifteen.
2. We tested thirty-two transcripts of fake calls.
3. The old mask left card digits in twenty-three of them.
4. The new mask hides each long run of digits, from twelve digits up.
5. It left none.
6. Do not expect a perfect card number in a transcript.
7. Count the digits.

### 15. Three stages in a row

**Picture:** Emma speaks. Three stages from left to right: speech to text, language model, text to speech.

1. Emma wants a spoken answer.
2. So three stages run, one after the other.
3. The first one turns her speech into text.
4. The second one is the language model, and it decides on a reply.
5. The third one turns the reply into sound.

### 16. Emma waits for all three

**Picture:** A time line of one turn: three bars, about three seconds. Below, the short time of a stream.

1. Emma waits for all three.
2. On our test Mac, that took about three seconds, with the models already loaded.
3. A vendor of voice software says that a stream through all three can take less than one second.

### 17. The bot says it is paid

**Picture:** The chat of the bot with a wrong claim. At the right, the list of tools has no payment tool.

1. In one test, the bot told the caller that her bill was paid.
2. But the bot had no tool for payments, so nothing was paid.
3. A spoken reply needs the same checks as a written one.
4. And hide the card numbers before a model or a log gets the text.

### 18. Trust, but check

**Picture:** Four rules on cards, each with a small picture. Then the task for the lab.

1. How do you trust the result?
2. You check each value, because a wrong value can look correct.
3. Remember four rules.
4. Shrink a photo, but keep it large enough to read.
5. Compare each amount with a trusted record.
6. Hide each long run of digits in a transcript.
7. And check a spoken reply like a written one.
8. Now go to the task on the page.
9. Shrink the fake bill step by step, and find the smallest size that still gives the right amount.

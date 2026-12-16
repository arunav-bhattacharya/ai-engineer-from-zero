/* w11d6 · Images and audio as input: the flat figures of the lesson page. The kind of each figure comes from the text (figs/kinds.js).
   The runs come from our test Mac (Apple M2 Max, 32 GB) with Ollama 0.40.22 (qwen3.5:4b and qwen3.5:9b), mlx-whisper 0.4.3 with
   mlx-community/whisper-large-v3-turbo, and the say command of macOS. The token numbers of Claude come from the formula and the
   limits of its vision docs, through w11/image_tokens.py. See redo/RETROFIT.md, section 12, item 22. */
(function () {
  var K = window.OriginKinds;

  /* patch · flow. Claim: a phone photo shrinks to fit the tier, and its 79 × 60 patches cost 4,740 tokens. Reason: question 5, one
     image that goes through stages. The accent is the token count, the number that the claim is about. */
  function patch(phone) {
    return K.flow(phone, [
      { t: 'phone photo', s: '4032 × 3024', m: 'stone' },
      { t: 'shrink to fit', s: '2212 × 1659', m: 'sky' },
      { t: 'cut 28 × 28', s: '79 × 60 patches', m: 'lilac' },
      { t: 'visual tokens', s: '4,740', m: 'accent' }
    ], ['2,576 px edge', 'same shape', '1 patch, 1 token'], 'One phone photo of 4032 by 3024 pixels on a Claude 5.5 model. The photo shrinks to fit the high-resolution tier, a long edge of 2,576 pixels and 4,784 tokens, and keeps its shape: 2212 by 1659. Claude cuts it into patches of 28 by 28 pixels: 79 across and 60 down. Each patch is one token, so the photo costs 4,740 tokens.');
  }

  /* request · anatomy. Claim: one user message holds the image block first and the question after it. Reason: question 2, one piece of
     data and its parts. The accent is the image block, because its place before the text is the rule. */
  function request(phone) {
    return K.anatomy(phone, [
      { g: 'ONE USER MESSAGE', t: 'role: user', s: 'one turn with two blocks', m: 'stone' },
      { t: 'image block', s: 'first: before the question', m: 'accent' },
      { t: 'base64, image/png', s: '35 KB of PNG, 47 KB of text', m: 'lilac', 'in': true },
      { t: 'text block', s: 'the question: JSON, 3 fields', m: 'sky' },
      { g: 'THE REPLY OF QWEN3.5:4B', t: 'JSON in a code fence', s: 'parse() takes the object out', m: 'mint' }
    ], 'The request of read_bill.py, block by block. The message has the role user and two blocks. The image block comes first. Its source is base64 with the media type image/png: the 35 KB PNG becomes 47 KB of text. The text block comes second, with the question that asks for JSON with three fields. The local model answered with the JSON inside a code fence, so parse takes the object out of the text.');
  }

  /* shrink · chart. Claim: at 100 pixels the model still answers, and the amount is right in 1 run of 10. Reason: question 1, five counts
     on one scale. The accent is the 100 px bar. */
  function shrink(phone) {
    var R = [['900 px · 506 tokens', 10], ['300 px · 79 tokens', 10], ['150 px · 79 tokens', 10], ['120 px · 79 tokens', 10], ['100 px · 79 tokens', 1]];
    return K.rows(phone, phone ? 'AMOUNT RIGHT, OF 10 RUNS' : 'QWEN3.5:4B READS $84.20: RIGHT IN 10 RUNS', R.map(function (r, i) {
      return [r[0], r[1] + ' of 10', r[1] / 10, i === 4];
    }), 'How often qwen3.5:4b read the amount due of $84.20 on the fake bill, in 10 runs at each size on our test Mac. At 900, 300, 150 and 120 pixels on the long edge, the amount was right in 10 of 10 runs. At 100 pixels it was right in 1 of 10. The image cost 506 tokens at 900 pixels and 79 tokens at 300 pixels and below. No run gave a null.');
  }

  /* mask · chart. Claim: two masks left digits in most card transcripts, and a count of digits left none. Reason: question 1, three
     counts to compare. The accent is the new mask. */
  function mask(phone) {
    var R = [['old pattern: 16 digits', 23], ['Luhn check', 26], ['12 or more digits', 0]];
    return K.rows(phone, phone ? 'DIGITS LEFT, OF 32' : 'CARD TRANSCRIPTS WITH DIGITS LEFT, OF 32', R.map(function (r, i) {
      return [r[0], r[1] + ' of 32', r[1] / 32, i === 2, 'peach'];
    }), 'Thirty-two Whisper transcripts of synthetic calls that read the test card number. The old pattern of transcribe.py, which needs 16 to 19 digits, left more than the last four digits in 23. The Luhn check of the lesson on PII and privacy left them in 26, because Whisper dropped or added a digit. The new mask, which masks each run of 12 or more digits, left them in none.');
  }

  /* turn · chart. Claim: one turn waits for three stages in a row, and a fresh process adds the load of Whisper. Reason: question 1, two
     sums of three parts each. The accent is speech to text in the fresh process, the part that the load makes longer. */
  function turn(phone) {
    return K.split(phone, phone ? 'ONE VOICE TURN, SECONDS' : 'ONE VOICE TURN: HEAR, THINK, SPEAK (SECONDS)', [
      { t: 'models loaded', v: '2.7 s', len: 2.7 / 5.3, parts: [[1.1, 'sky', 'hear 1.1 · think 0.6 · speak 1.1'], [0.6, 'lilac'], [1.1, 'mint']] },
      { t: 'fresh process', v: '5.3 s', parts: [[3.6, 'accent', 'hear 3.6'], [0.5, 'lilac'], [1.2, 'mint', 'think 0.5 · speak 1.2']] }
    ], 'Two voice turns on our test Mac, stage by stage. With the models loaded, speech to text took 1.1 seconds, the model 0.6 seconds and the sound 1.1 seconds: 2.7 seconds in all. In a fresh process, speech to text took 3.6 seconds, because it loads Whisper first. The model took 0.5 seconds and the sound 1.2 seconds: 5.3 seconds in all.');
  }

  window.LESSON_FIGS = { patch: patch, request: request, shrink: shrink, mask: mask, turn: turn };
})();

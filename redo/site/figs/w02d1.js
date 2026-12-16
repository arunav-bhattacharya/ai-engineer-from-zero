/* w02d1 · Tokens: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* pieces · anatomy. Claim: a common word is one token, and a rare word is three. Reason: question 2, four texts and their tokens. Four texts, cut into their tokens. The accent is the rare word in three pieces. */
  function pieces(phone) {
    var s = K.size(phone), kids = [], y = 12;
    [[['" bill"'], 'one token · ID 6713'], [['" Payment"'], 'one token · ID 26873'], [['" payment"'], 'one token · ID 9277'], [['" id"', '"empot"', '"ency"'], 'one rare word, three tokens']].forEach(function (r, i) {
      var st = K.strip(s.C, y, r[0].map(function (t) { return { t: t, m: i === 3 ? 'accent' : 'lilac' }; }), { h: 30, min: 70 });
      kids = kids.concat(st.kids); kids.push(K.mid(s.C, y + 47, r[1], { strong: i === 3 })); y += 64;
    });
    return { svg: O.svg(s.W, y - 2, 'Four texts cut into tokens. The texts bill, Payment and payment are one token each, with the IDs 6713, 26873 and 9277. The rare word idempotency is three tokens: id, empot and ency.', kids), legend: null };
  }

  /* merges · flow. Claim: three merges make 11 tokens into 5. Reason: question 5, one string changes with each merge. One string after each merge. The accent is the token of the last merge. */
  function merges(phone) {
    var s = K.size(phone), kids = [], y = 12;
    [['Start · 11 tokens', 'a a a b d a a a b a c', ''], ['Merge 1 joins a and a · 9 tokens', 'aa a b d aa a b a c', 'aa'], ['Merge 2 joins aa and a · 7 tokens', 'aaa b d aaa b a c', 'aaa'], ['Merge 3 joins aaa and b · 5 tokens', 'aaab d aaab a c', 'aaab']].forEach(function (r, i) {
      kids.push(K.mid(s.C, y + 12, r[0], { strong: i === 3 }));
      var st = K.strip(s.C, y + 20, r[1].split(' ').map(function (t) { return { t: t, m: t === r[2] ? (i === 3 ? 'accent' : 'mint') : 'lilac' }; }), { h: 28, min: 24 });
      kids = kids.concat(st.kids); y += 74;
      if (i < 3) kids.push(O.link([[s.C, y - 21], [s.C, y - 6]], 'call', true));
    });
    return { svg: O.svg(s.W, y - 12, 'The string aaabdaaabac starts as 11 tokens. Merge 1 joins a and a, and 9 tokens stay. Merge 2 joins aa and a, and 7 stay. Merge 3 joins aaa and b, and 5 stay: aaab, d, aaab, a, c.', kids), legend: null };
  }

  /* langs · chart. Claim: the same sentence takes 5 times the tokens in Bengali. Reason: question 1, the reader compares the token counts of three languages. One sentence in three languages on the older tokenizer. The accent is Bengali. */
  function langs(phone) {
    return K.rows(phone, 'TOKENS OF ONE SENTENCE', [
      ['English', '7 tokens', 7 / 35], ['Hindi', '29 tokens', 29 / 35], ['Bengali', '35 tokens', 1, true]
    ], 'On the older tokenizer, the same sentence is 7 tokens in English, 29 tokens in Hindi and 35 tokens in Bengali.');
  }

  /* wrapper · anatomy. Claim: a prompt of one word is 13 tokens, because the chat format adds markers. Reason: question 2, one prompt and the 13 tokens that the model gets for it. The 13 tokens that the local model gets for the prompt "Hi". The accent is the one token of the text. */
  function wrapper(phone) {
    var s = K.size(phone), kids = [K.caps(s.C, 18, '13 TOKENS FOR THE PROMPT "HI"')], y = 34;
    [[['<|im_start|>', 'user', '\\n'], 'a message of the user starts'], [['Hi'], 'your text'], [['<|im_end|>', '\\n'], 'the message ends'], [['<|im_start|>', 'assistant', '\\n'], 'the reply starts'], [['<think>', '\\n\\n', '</think>', '\\n\\n'], 'the thinking step is empty']].forEach(function (r) {
      var on = r[0][0] === 'Hi', st = K.strip(s.C, y, r[0].map(function (t) { return { t: t, m: on ? 'accent' : 'stone' }; }), { h: 28, min: 34 });
      kids = kids.concat(st.kids); kids.push(K.mid(s.C, y + 44, r[1], { strong: on })); y += 60;
    });
    return { svg: O.svg(s.W, y - 4, 'The prompt Hi is 13 tokens on the local model. One token is the text. The 12 others are markers: 3 open the user message, 2 close it, 3 open the reply, and 4 are an empty thinking step.', kids), legend: null };
  }

  /* meter · chart. Claim: the output is 13% of the tokens and 43% of the cost. Reason: question 1, two shares of one request to compare. The tokens and the cost of one request. The accent is the output. */
  function meter(phone) {
    return K.split(phone, 'ONE REQUEST', [
      { t: 'Tokens', v: '2,300', parts: [[2000, 'peach', 'input · 2,000'], [300, 'accent', 'output · 300']] },
      { t: 'Cost', v: '$0.0035', parts: [[20, 'peach', 'input · $0.0020'], [15, 'accent', 'output · $0.0015']] }
    ], 'One request has 2,000 input tokens and 300 output tokens. The output is 13 percent of the tokens. The input costs 0.0020 dollars and the output costs 0.0015 dollars, so the output is 43 percent of the cost.');
  }

  /* letters · anatomy. Claim: you see 11 letters, and the model sees 3 tokens. Reason: question 2, one word and its parts, as letters and as tokens. The 11 letters of one word over its 3 tokens. The accent is the row of tokens. */
  function letters(phone) {
    var s = K.size(phone), C = s.C, cw = phone ? 27 : 40, n = 11, x0 = C - n * cw / 2, word = 'idempotency', h = 30, y1 = 50, y2 = y1 + h + 52, kids = [K.caps(C, 18, 'YOU SEE 11 LETTERS')], at = 0;
    for (var i = 0; i < n; i++) kids.push(K.cell(x0 + i * cw + cw / 2, y1 + h / 2, cw - 4, h, 'stone', word[i], { code: true }));
    kids.push(K.caps(C, y2 - 14, 'THE MODEL SEES 3 TOKENS'));
    [['id', 2], ['empot', 5], ['ency', 4]].forEach(function (p) {
      kids.push(K.cell(x0 + (at + p[1] / 2) * cw, y2 + h / 2, p[1] * cw - 4, h, 'accent', p[0], { strong: true })); at += p[1];
    });
    return { svg: O.svg(s.W, y2 + h + 12, 'The word idempotency has 11 letters. The model gets 3 tokens: id, empot and ency. One letter e is in the second token, and one is in the third.', kids), legend: null };
  }

  window.LESSON_FIGS = { pieces: pieces, merges: merges, langs: langs, wrapper: wrapper, meter: meter, letters: letters };
})();

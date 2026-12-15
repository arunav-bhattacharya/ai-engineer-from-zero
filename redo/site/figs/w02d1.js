/* w02d1 · Tokens: the flat figures of the lesson page (Origin diagram kit).
   One figure for each of the six parts. Each function gets `phone` and returns { svg, legend }; figs/mount.js puts each one
   in its sheet (.o-sheet[data-fig]). A wide drawing is 700 units, a phone drawing 340. Each drawing has equal left and
   right margins and one accent. The counts of `wrapper` come from the test Mac of the course; the counts of `pieces`,
   `langs` and `letters` come from the OpenAI tokenizers o200k_base and cl100k_base (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin;
  function bar(x, y, w, h, m) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: O.mat(m, 1), stroke: O.INK, 'stroke-width': O.SW }); }
  function accentBar(x, y, w, h) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: 'var(--accent)', stroke: O.INK, 'stroke-width': O.SW }); }

  /* Rows of bars on one scale. rws: [label, value text, part of the full width (0 to 1), accent, material]. */
  function rows(phone, capText, rws, aria) {
    var W = phone ? 340 : 700, C = W / 2, BW = phone ? 300 : 440, x0 = Math.round(C - BW / 2), x1 = x0 + BW, kids = [];
    var dy = 58, y0 = capText ? 50 : 24;
    if (capText) kids.push(O.note(C, 18, capText, { anchor: 'middle', caps: true }));
    rws.forEach(function (r, i) {
      var y = y0 + i * dy, w = Math.max(4, Math.round(r[2] * BW));
      kids.push(O.note(x0, y, r[0], { strong: !!r[3] }));
      kids.push(O.note(x1, y, r[1], { anchor: 'end', strong: !!r[3] }));
      kids.push(bar(x0, y + 8, BW, 16, 'stone'));
      kids.push(r[3] ? accentBar(x0, y + 8, w, 16) : bar(x0, y + 8, w, 16, r[4] || 'mint'));
    });
    return { svg: O.svg(W, y0 + (rws.length - 1) * dy + 38, aria, kids), legend: null };
  }

  /* pieces: three common words are one token each; the rare word is three. The accent is the rare word. */
  function pieces(phone) {
    return rows(phone, 'TOKENS OF FOUR TEXTS', [
      ['" bill"', phone ? '1 token' : '1 token · ID 6713', 1 / 3], ['" Payment"', phone ? '1 token' : '1 token · ID 26873', 1 / 3],
      ['" payment"', phone ? '1 token' : '1 token · ID 9277', 1 / 3], ['" idempotency"', '3 tokens', 1, true]
    ], 'The texts bill, Payment and payment are one token each, with three different IDs. The rare word idempotency is three tokens.');
  }

  /* merges: the token count of one string after each merge. The accent is the count after merge 3. */
  function merges(phone) {
    return rows(phone, 'TOKENS OF THE STRING', [
      ['Start · one token for each byte', '11 tokens', 1], ['After merge 1 · aa', '9 tokens', 9 / 11], ['After merge 2 · aaa', '7 tokens', 7 / 11], ['After merge 3 · aaab', '5 tokens', 5 / 11, true]
    ], 'The string of 11 bytes starts as 11 tokens. After merge 1 it has 9 tokens, after merge 2 it has 7, and after merge 3 it has 5.');
  }

  /* langs: one sentence in three languages on the older tokenizer. The accent is Bengali. */
  function langs(phone) {
    return rows(phone, 'TOKENS OF ONE SENTENCE', [
      ['English', '7 tokens', 7 / 35], ['Hindi', '29 tokens', 29 / 35], ['Bengali', '35 tokens', 1, true]
    ], 'On the older tokenizer, the same sentence is 7 tokens in English, 29 tokens in Hindi and 35 tokens in Bengali.');
  }

  /* wrapper: the input tokens of a one-word prompt and of a nine-word prompt. The accent is the one-word prompt. */
  function wrapper(phone) {
    return rows(phone, 'INPUT TOKENS OF A PROMPT', [
      ['One word: "Hi"', '13 tokens', 13 / 23, true], ['Nine words', '23 tokens', 1]
    ], 'On the local model, a prompt of one word is 13 input tokens, and a prompt of nine words is 23 input tokens. The chat format adds markers to each prompt.');
  }

  /* meter: the cost of the input and of the output of one request. The accent is the output. */
  function meter(phone) {
    return rows(phone, 'COST OF ONE REQUEST', [
      ['Input · 2,000 tokens', '$0.0020', 1], ['Output · 300 tokens', '$0.0015', 0.75, true]
    ], 'At the example prices, the 2,000 input tokens of one request cost 0.0020 dollars, and the 300 output tokens cost 0.0015 dollars.');
  }

  /* letters: the 11 letters of one word over its 3 tokens. The accent is the row of tokens. */
  function letters(phone) {
    var W = phone ? 340 : 700, C = W / 2, cw = phone ? 27 : 40, n = 11, x0 = C - n * cw / 2, kids = [], word = 'idempotency', h = 30;
    var y1 = 50, y2 = y1 + h + 52;
    kids.push(O.note(C, 18, 'YOU SEE 11 LETTERS', { anchor: 'middle', caps: true }));
    for (var i = 0; i < n; i++) {
      kids.push(bar(x0 + i * cw + 2, y1, cw - 4, h, 'stone'));
      var t = O.note(x0 + i * cw + cw / 2, y1 + h / 2 + 4.5, word[i], { anchor: 'middle', code: true });
      t.setAttribute('style', 'fill:#17233F');   // the cell stays pale in the dark theme, so its letter stays dark
      kids.push(t);
    }
    kids.push(O.note(C, y2 - 14, 'THE MODEL SEES 3 TOKENS', { anchor: 'middle', caps: true }));
    var at = 0;
    [['id', 2], ['empot', 5], ['ency', 4]].forEach(function (p) {
      kids.push(accentBar(x0 + at * cw + 2, y2, p[1] * cw - 4, h));
      var t = O.note(x0 + (at + p[1] / 2) * cw, y2 + h / 2 + 4.5, p[0], { anchor: 'middle', strong: true });
      t.setAttribute('style', 'fill:var(--on-accent)');
      kids.push(t);
      at += p[1];
    });
    return { svg: O.svg(W, y2 + h + 12, 'The word idempotency has 11 letters. The model gets 3 tokens: id, empot and ency. One letter e is in the second token, and one is in the third.', kids), legend: null };
  }

  window.LESSON_FIGS = { pieces: pieces, merges: merges, langs: langs, wrapper: wrapper, meter: meter, letters: letters };
})();

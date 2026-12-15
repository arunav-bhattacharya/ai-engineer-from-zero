/* w03d6 · Cost, latency, caching: the flat figures of the lesson page (Origin diagram kit).
   One figure for each of the six parts. Each function gets `phone` and returns { svg, legend }; figs/mount.js puts each one
   in its sheet (.o-sheet[data-fig]). A wide drawing is 700 units, a phone drawing 340. Each drawing has equal left and
   right margins and one accent. The numbers come from the test Mac of the course and from the pricing page of Claude
   (see redo/RETROFIT.md, section 12, item 22). */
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

  /* think: the output tokens of one short answer, with the thinking step off and on. The accent is thinking on. */
  function think(phone) {
    return rows(phone, phone ? 'OUTPUT TOKENS FOR THE ANSWER 40' : 'OUTPUT TOKENS FOR THE ANSWER "40"', [
      ['Thinking off', '2', 2 / 234], ['Thinking on', '234', 1, true]
    ], 'On the test Mac, the local model gave the answer 40 with 2 output tokens when the thinking step was off. With the thinking step on, the same answer used 234 output tokens.');
  }

  /* models: the price of one answer of 2,000 input tokens and 500 output tokens on three models. The accent is the small model. */
  function models(phone) {
    return rows(phone, phone ? 'DOLLARS FOR ONE ANSWER' : 'DOLLARS FOR ONE ANSWER · 2,000 TOKENS IN, 500 OUT', [
      ['Haiku 5.5', '$0.00045', 0.00045 / 0.018, true], ['Sonnet 5.5', '$0.009', 0.5], ['Opus 5.5', '$0.018', 1]
    ], 'With the example prices, one answer of 2,000 input tokens and 500 output tokens costs 0.00045 dollars on Haiku 5.5, 0.009 dollars on Sonnet 5.5 and 0.018 dollars on Opus 5.5.');
  }

  /* tokentime: the time that the local model took for one input token and for one output token. The accent is the output token. */
  function tokentime(phone) {
    return rows(phone, 'MILLISECONDS FOR ONE TOKEN', [
      ['Input token', '1.2', 1.2 / 14], ['Output token', '14', 1, true]
    ], 'On the test Mac, the local model took about 1.2 milliseconds for one input token and about 14 milliseconds for one output token.');
  }

  /* calls: the input tokens that the local server computed in five calls with the same start. The accent is the first call that read the cache. */
  function calls(phone) {
    return rows(phone, phone ? 'INPUT TOKENS COMPUTED' : 'INPUT TOKENS THAT THE SERVER COMPUTED', [
      ['Call 1 · 4.5 s', '3,931', 1], ['Call 2 · 4.9 s', '3,932', 1], ['Call 3 · 0.9 s', '21', 21 / 3932, true],
      ['Call 4 · 0.4 s', '17', 17 / 3932], ['Call 5 · 0.8 s', '20', 20 / 3932]
    ], 'Five calls with the same long start of the prompt, on the test Mac. Calls 1 and 2 computed about 3,930 input tokens and took 4.5 and 4.9 seconds. Calls 3, 4 and 5 computed 21, 17 and 20 input tokens and took less than 1 second.');
  }

  /* first: the time of one call with the same first line and with a time in the first line. The accent is the time in the first line. */
  function first(phone) {
    return rows(phone, phone ? 'SECONDS FOR ONE CALL' : 'SECONDS FOR ONE CALL · 3,930 INPUT TOKENS', [
      ['Same first line', '0.5', 0.5 / 5.1], ['A time in the first line', '5.1', 1, true]
    ], 'On the test Mac, a call with the same first line took about 0.5 seconds, because the server read the prompt from its cache. With a time in the first line, each call took about 5.1 seconds.');
  }

  /* order: six requests in the order of the send and in the order of the return. The accent is request 1, to follow it. */
  function order(phone) {
    var W = phone ? 340 : 700, C = W / 2, step = phone ? 50 : 84, span = 5 * step, kids = [];
    var rws = [['Sent', ['1', '2', '3', '4', '5', '6']], ['Returned', ['5', '2', '6', '1', '4', '3']]];
    var y0 = 20, dy = 78;
    rws.forEach(function (r, i) {
      var y = y0 + i * dy, x0 = C - span / 2;
      kids.push(O.note(C, y, r[0], { anchor: 'middle', strong: true }));
      r[1].forEach(function (v, j) { kids.push(O.tag(x0 + j * step, y + 24, v, { tone: v === '1' ? 'accent' : 'plain' })); });
    });
    kids.push(O.el('rect', { x: C - span / 2 - 30, y: y0, width: span + 60, height: 2, fill: 'none' }));
    return { svg: O.svg(W, y0 + dy + 52, 'Six requests, each with a number. Sent in the order 1, 2, 3, 4, 5, 6. Returned in the order 5, 2, 6, 1, 4, 3.', kids), legend: null };
  }

  window.LESSON_FIGS = { think: think, models: models, tokentime: tokentime, calls: calls, first: first, order: order };
})();

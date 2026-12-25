/* w03d6 · Cost, latency, caching: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* think · chart. Claim: with thinking on, 232 of 234 output tokens were hidden. Reason: question 1, the reader compares the parts of the output in two runs. The output tokens of the same answer. The accent is the hidden part. */
  function think(phone) {
    return K.split(phone, 'OUTPUT TOKENS FOR THE ANSWER "40"', [
      { t: 'Thinking off', v: '2 tokens', len: 0.0086, parts: [[1, 'mint', 'the answer']] },
      { t: 'Thinking on', v: '234 tokens', parts: [[232, 'accent', 'hidden thinking'], [2, 'mint', 'the answer']] }
    ], 'The answer is 40 in the two runs. With thinking off, the output is 2 tokens, all of them the answer. With thinking on, the output is 234 tokens. Almost all of them are hidden thinking.');
  }

  /* models · chart. Claim: one answer costs 20 times less on Haiku 5.5 than on Sonnet 5.5. Reason: question 1, the reader compares the price of one answer on three models. The price of one answer of 2,000 input tokens and 500 output tokens on three models. The accent is the small model. */
  function models(phone) {
    return K.rows(phone, phone ? 'DOLLARS FOR ONE ANSWER' : 'DOLLARS FOR ONE ANSWER · 2,000 TOKENS IN, 500 OUT', [
      ['Haiku 5.5', '$0.00045', 0.00045 / 0.018, true], ['Sonnet 5.5', '$0.009', 0.5], ['Opus 5.5', '$0.018', 1]
    ], 'With the example prices, one answer of 2,000 input tokens and 500 output tokens costs 0.00045 dollars on Haiku 5.5, 0.009 dollars on Sonnet 5.5 and 0.018 dollars on Opus 5.5.');
  }

  /* tokentime · chart. Claim: the output was 6% of the tokens and 43% of the time. Reason: question 1, two shares of two calls to compare. The tokens and the seconds of two measured calls. The accent is the output. */
  function tokentime(phone) {
    return K.split(phone, 'TWO CALLS TO THE LOCAL MODEL', [
      { t: 'Tokens', parts: [[3996, 'peach', 'input · 3,996'], [249, 'accent', 'output · 249']] },
      { t: 'Seconds', parts: [[4.6, 'peach', 'input · 4.6 s'], [3.5, 'accent', 'output · 3.5 s']] }
    ], 'Two measured calls. 3,996 input tokens took 4.6 seconds, and 249 output tokens took 3.5 seconds. The output is 6 percent of the tokens and 43 percent of the time.');
  }

  /* calls · chart. Claim: from call 3, the server computed about 20 of 3,930 input tokens. Reason: question 1, the reader compares the computed tokens of five calls. The input tokens that the local server computed in five calls with the same start. The accent is the first call that read the cache. */
  function calls(phone) {
    return K.rows(phone, phone ? 'INPUT TOKENS COMPUTED' : 'INPUT TOKENS THAT THE SERVER COMPUTED', [
      ['Call 1 · 4.5 s', '3,931', 1], ['Call 2 · 4.9 s', '3,932', 1], ['Call 3 · 0.9 s', '21', 21 / 3932, true],
      ['Call 4 · 0.4 s', '17', 17 / 3932], ['Call 5 · 0.8 s', '20', 20 / 3932]
    ], 'Five calls with the same long start of the prompt, on the test Mac. Calls 1 and 2 computed about 3,930 input tokens and took 4.5 and 4.9 seconds. Calls 3, 4 and 5 computed 21, 17 and 20 input tokens and took less than 1 second.');
  }

  /* first · compare. Claim: a time in the first line makes the server read the full prompt again. Reason: question 3, one prompt in two versions, with a stable first line and with a time in it. The same prompt with a stable first line and with a time in it. Butter is the part from the cache. The accent is the first line. */
  function first(phone) {
    function one(cap, ls, res, ok) { return { cap: cap, h: 184, draw: function (cx, top, w, kids) { var y = K.stack(cx, top, w, ls, kids); kids.push(O.tag(cx, y + 20, res, { tone: ok ? 'good' : 'bad' })); } }; }
    return K.panels(phone, [one('SAME FIRST LINE', [['the same first line', 30, 'accent'], ['policy · from the cache', 70, 'butter'], ['the new question', 30, 'peach']], '0.5 seconds', true), one('A TIME IN THE FIRST LINE', [['the time of this call', 30, 'accent'], ['policy · read again', 70, 'stone'], ['the new question', 30, 'peach']], '5.1 seconds', false)],
      'One prompt in two versions. With the same first line in each call, the policy comes from the cache, and the call takes 0.5 seconds. With a time in the first line, the model reads the policy again, and the call takes 5.1 seconds.');
  }

  /* order · compare. Claim: the results came back in a different order. Reason: question 3, the same six requests in two orders. Six requests in the order of the send and in the order of the return. The accent is request 1, to follow it. */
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

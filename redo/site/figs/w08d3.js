/* w08d3 · The agent loop: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* turns · sequence. Claim: the second request depends on the first result. Reason: two parties in turns, and the order matters. The accent is the result that decides the next step. */
  function turns(phone) {
    return K.seq(phone, ['your code', 'the model'], [
      { from: 0, t: 'the question' },
      { from: 1, t: 'check both payments', kind: 'reply' },
      { from: 0, t: 'one failed: BILL-1002', on: true },
      { from: 1, t: 'read BILL-1002', kind: 'reply' },
      { from: 0, t: '$41.75 is due' }
    ], 'Your code and the model in turns. Your code sends the question. The model asks to check both payments. Your code returns that one failed, for BILL-1002. Only now can the model ask to read BILL-1002. Your code returns that $41.75 is due.');
  }

  /* grows · chart. Claim: each call sends the full list again. Reason: three numbers on one scale. The accent is the last call. */
  function grows(phone) {
    return K.rows(phone, 'TOKENS FOR EACH CALL OF ONE RUN', [['call 1: 1 message', '507', 507 / 816], ['call 2: 3 messages', '680', 680 / 816], ['call 3: 5 messages', '816', 1, true]],
      'Three bars with the tokens of each call in one run. Call 1 has 1 message and 507 tokens. Call 2 has 3 messages and 680 tokens. Call 3 has 5 messages and 816 tokens.');
  }

  /* early · chart. Claim: a normal end can have a wrong answer, and a check in code stops it. Reason: the share of invented amounts in three setups. The accent is the invented amounts. */
  function early(phone) {
    return K.split(phone, 'HOW 30 RUNS ENDED', [
      { t: 'no help', v: '30 runs', parts: [[11, 'mint', '11 right'], [7, 'stone', ''], [12, 'accent', '12 invented an amount']] },
      { t: 'a hint in the tool result', v: '30 runs', parts: [[17, 'mint', '17 right'], [6, 'stone', ''], [7, 'accent', '7 invented an amount']] },
      { t: 'a check in your code', v: '30 runs', parts: [[23, 'mint', '23 right'], [7, 'stone', '7 gave no amount']] }
    ], 'Three bars with 30 runs each. With no help, 11 runs are right, 7 give no amount, and 12 invent an amount. With a hint in the tool result, 17 are right, 6 give no amount, and 7 invent one. With a check in your code, 23 are right, 7 give no amount, and none invents one.');
  }

  /* limits · anatomy. Claim: max_tokens caps one reply, and the budget caps the run. Reason: one run and its parts. The accent is the limit for the run. */
  function limits(phone) {
    var s = K.size(phone), C = s.C, n = 5, gap = phone ? 6 : 14, w = phone ? 54 : 96, W = n * w + (n - 1) * gap, x0 = C - W / 2, kids = [K.caps(C, 18, 'ONE RUN')];
    for (var i = 0; i < n; i++) kids.push(K.cell(x0 + i * (w + gap) + w / 2, 84, w, 36, 'mint', phone ? String(i + 1) : 'reply ' + (i + 1), { r: 7 }));
    function brace(a, b, y, up) { var k = up ? 8 : -8; return O.el('path', { d: 'M' + a + ' ' + (y + k) + 'V' + y + 'H' + b + 'V' + (y + k), stroke: 'var(--d-ink)', 'stroke-width': O.SW, fill: 'none' }); }
    var m = x0 + 2 * (w + gap);
    kids.push(brace(m, m + w, 54, true), K.mid(C, 44, 'max_tokens: one reply'));
    kids.push(brace(x0, x0 + W, 120, false), K.cell(C, 150, phone ? 290 : 380, 34, 'accent', 'steps, tokens and time: the run', { strong: true, r: 7 }));
    return { svg: O.svg(s.W, 180, 'One run with five replies. The limit max_tokens covers only one reply. The limits for steps, tokens and time cover all five replies, the full run.', kids), legend: null };
  }

  /* chain · chart. Claim: more steps, fewer right answers. Reason: five counts on one scale. The accent is the longest run. */
  function chain(phone) {
    return K.rows(phone, 'RIGHT ANSWERS IN 20 RUNS', [['2 lookups', '18', 18 / 20], ['3 lookups', '16', 16 / 20], ['5 lookups', '15', 15 / 20], ['9 lookups', '15', 15 / 20], ['13 lookups', '14', 14 / 20, true]],
      'Five bars with the right answers in 20 runs. With 2 lookups in a row: 18. With 3: 16. With 5: 15. With 9: 15. With 13: 14.');
  }

  window.LESSON_FIGS = { turns: turns, grows: grows, early: early, limits: limits, chain: chain };
})();

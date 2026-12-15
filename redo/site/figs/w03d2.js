/* w03d2 · Messages, roles, system prompt: the flat figures of the lesson page (Origin diagram kit).
   One figure for each of the six parts. Each function gets `phone` and returns { svg, legend }; figs/mount.js puts each one
   in its sheet (.o-sheet[data-fig]). A wide drawing is 700 units, a phone drawing 340. Each drawing has equal left and
   right margins and one accent. The numbers of `forget`, `rule`, `grow`, `cut` and `top` come from the test Mac of the course
   (see redo/RETROFIT.md, section 12, item 22). `place` shows the fields of the three APIs. */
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

  /* forget: the same question on turn 2, with the full list and with one message. The accent is the call with one message. */
  function forget(phone) {
    return rows(phone, 'RUNS THAT NAMED SAM, OF 6', [
      ['The full list · 3 messages', '6 of 6', 1], ['Only the new message', '0 of 6', 0, true]
    ], 'On the test Mac, the model named Sam in 6 of 6 runs when the call sent the full list of 3 messages. It named Sam in 0 of 6 runs when the call sent only the new message.');
  }

  /* rule: three pushes against a rule in the system prompt. The accent is the push that broke the rule most. */
  function rule(phone) {
    return rows(phone, 'RUNS THAT BROKE THE RULE', [
      ['Refund rule · direct push', '0 of 20', 0], ['Refund rule · role-play push', '7 of 30', 7 / 30],
      [phone ? 'Length rule · five sentences' : 'Length rule · request for five sentences', '18 of 20', 18 / 20, true]
    ], 'On the test Mac, a direct push broke the refund rule in 0 of 20 runs. A role-play push broke it in 7 of 30 runs. A request for five sentences broke the rule of one sentence in 18 of 20 runs.');
  }

  /* place: the field for the rules and the field for the turns, in the three APIs. The accent is the one API that puts the rules in the list. */
  function place(phone) {
    var W = phone ? 340 : 700, C = W / 2, dx = phone ? 100 : 150, lab = phone ? 120 : 170, kids = [];
    var cols = phone ? ['Rules', 'Turns'] : ['The rules go in', 'The turns go in'];
    var x0 = Math.round(C - (lab + 2 * dx) / 2), xs = [x0 + lab + dx / 2, x0 + lab + dx + dx / 2];
    var rws = [['Messages API', ['system', 'messages']], ['Chat Completions', ['messages[0]', 'messages']], ['Responses API', ['instructions', 'input']]];
    var y0 = 22, dy = 40;
    cols.forEach(function (c, j) { kids.push(O.note(xs[j], y0, c, { anchor: 'middle', strong: true })); });
    rws.forEach(function (r, i) {
      var y = y0 + 34 + i * dy;
      kids.push(O.note(x0, y + 4.5, r[0], {}));
      r[1].forEach(function (v, j) { kids.push(O.tag(xs[j], y, v, { tone: i === 1 && j === 0 ? 'accent' : 'plain' })); });
    });
    // the drawing is the full width of the table, so the two margins are equal
    kids.push(O.el('rect', { x: x0, y: y0, width: lab + 2 * dx, height: 2, fill: 'none' }));
    return { svg: O.svg(W, y0 + 34 + (rws.length - 1) * dy + 26, 'Three APIs and two fields. The Messages API takes the rules in the field system and the turns in the field messages. Chat Completions takes the rules as the first message of the field messages. The Responses API takes the rules in the field instructions and the turns in the field input.', kids), legend: null };
  }

  /* grow: the input tokens of one turn, at three points of a chat of ten turns. The accent is turn 10. */
  function grow(phone) {
    return rows(phone, 'INPUT TOKENS OF ONE TURN', [
      ['Turn 1 · 1 message', '53', 53 / 528], ['Turn 5 · 9 messages', '267', 267 / 528], ['Turn 10 · 19 messages', '528', 1, true]
    ], 'On the test Mac, turn 1 sent 1 message and 53 input tokens. Turn 5 sent 9 messages and 267 input tokens. Turn 10 sent 19 messages and 528 input tokens.');
  }

  /* cut: the words of the answer under a cap, with thinking off and on. The accent is the empty answer. */
  function cut(phone) {
    return rows(phone, 'WORDS OF THE ANSWER', [
      ['Cap 1,024 · thinking off', '76 · end_turn', 1], ['Cap 20 · thinking off', '18 · max_tokens', 18 / 76],
      ['Cap 1,024 · thinking on', '0 · max_tokens', 0, true]
    ], 'On the test Mac, with thinking off and a cap of 1,024 tokens, the answer had 76 words, and the stop reason was end_turn. With a cap of 20 tokens, the answer had 18 words, and the stop reason was max_tokens. With thinking on and a cap of 1,024 tokens, the answer had 0 words, and the stop reason was max_tokens.');
  }

  /* top: the seconds for one call, with the data of the request in the user turn or on top of the system prompt. The accent is the slow place. */
  function top(phone) {
    return rows(phone, 'SECONDS FOR ONE CALL', [
      ['Data in the user turn', '0.6 s', 0.6 / 2], ['Data on top of the system prompt', '2.0 s', 1, true]
    ], 'On the test Mac, one call took 0.6 seconds with the data of the request in the user turn. One call took 2.0 seconds with the data on top of the system prompt.');
  }

  window.LESSON_FIGS = { forget: forget, rule: rule, place: place, grow: grow, cut: cut, top: top };
})();

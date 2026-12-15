/* w02d6 · Picking a model: the flat figures of the lesson page (Origin diagram kit).
   One figure for each of the six parts. Each function gets `phone` and returns { svg, legend }; figs/mount.js puts each one
   in its sheet (.o-sheet[data-fig]). A wide drawing is 700 units, a phone drawing 340. Each drawing has equal left and
   right margins and one accent. The numbers of `wait`, `limits`, `same` and `runs` come from the test Mac of the course
   (see redo/RETROFIT.md, section 12, item 22). `gap` is the rating formula. `price` is list prices read in December 2026. */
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

  /* wait: the wait for one answer, by model size and thinking. The accent is the longest wait: the small model with thinking on. */
  function wait(phone) {
    return rows(phone, 'SECONDS FOR ONE ANSWER', [
      ['Small model · thinking off', '0.9 s', 0.9 / 29], ['Larger model · thinking off', '1.7 s', 1.7 / 29],
      ['Larger model · thinking on', '14 s', 14 / 29], ['Small model · thinking on', '29 s', 1, true]
    ], 'On the test Mac, the small model answered in 0.9 seconds with thinking off and in 29 seconds with thinking on. The larger model answered in 1.7 seconds with thinking off and in 14 seconds with thinking on.');
  }

  /* limits: two hard limits on four candidates. The accent is the no that removes the hosted model. */
  function limits(phone) {
    var W = phone ? 340 : 700, C = W / 2, dx = phone ? 92 : 150, lab = phone ? 116 : 150, kids = [];
    var cols = phone ? ['On the Mac', 'Tools'] : ['Data stays on the Mac', 'Tool calling'];
    var x0 = Math.round(C - (lab + 2 * dx) / 2), xs = [x0 + lab + dx / 2, x0 + lab + dx + dx / 2];
    var rws = [['qwen3.5:4b', ['yes', 'yes']], ['qwen3.5:9b', ['yes', 'yes']], ['nomic-embed-text', ['yes', 'no']], [phone ? 'Hosted model' : 'A hosted model', ['no', 'yes']]];
    var y0 = 22, dy = 40;
    cols.forEach(function (c, j) { kids.push(O.note(xs[j], y0, c, { anchor: 'middle', strong: true })); });
    rws.forEach(function (r, i) {
      var y = y0 + 34 + i * dy;
      kids.push(O.note(x0, y + 4.5, r[0], {}));
      r[1].forEach(function (v, j) { kids.push(O.tag(xs[j], y, v, { tone: i === 3 && j === 0 ? 'accent' : (v === 'no' ? 'quiet' : 'plain') })); });
    });
    // the drawing is the full width of the table, so the two margins are equal
    kids.push(O.el('rect', { x: x0, y: y0, width: lab + 2 * dx, height: 2, fill: 'none' }));
    return { svg: O.svg(W, y0 + 34 + (rws.length - 1) * dy + 26, 'Four candidates and two hard limits. The two qwen models keep the data on the Mac and can call tools. The model nomic-embed-text keeps the data on the Mac, and it cannot call tools. A hosted model can call tools, and it does not keep the data on the Mac. Two models are left.', kids), legend: null };
  }

  /* same: the two local models on the small instruction test. The accent is the larger model: no lead. */
  function same(phone) {
    return rows(phone, 'CHECKS PASSED OF 4', [
      ['Small model · qwen3.5:4b', '4 of 4', 1], ['Larger model · qwen3.5:9b', '4 of 4', 1, true]
    ], 'On the small instruction test, the small model passed 4 of 4 checks, and the larger model passed 4 of 4 checks.');
  }

  /* gap: the votes that a lead in points wins. The accent is the lead of 7 points, the gap at the top of the board. */
  function gap(phone) {
    return rows(phone, 'VOTES WON OF 100', [
      ['Lead of 7 points', '51', 0.51, true], ['Lead of 100 points', '64', 0.64], ['Lead of 400 points', '91', 0.91]
    ], 'A lead of 7 points wins 51 votes of 100. A lead of 100 points wins 64 votes of 100. A lead of 400 points wins 91 votes of 100.');
  }

  /* price: one job on three models. The accent is the largest model. */
  function price(phone) {
    return rows(phone, 'COST OF 10,000 REPLIES', [
      ['Claude Haiku 5.5', '$3.50', 3.5 / 140], ['Claude Sonnet 5.5', '$70', 0.5], ['Claude Opus 5.5', '$140', 1, true]
    ], 'A job of 10,000 replies costs 3 dollars 50 on Claude Haiku 5.5, 70 dollars on Claude Sonnet 5.5 and 140 dollars on Claude Opus 5.5.');
  }

  /* runs: right labels of 8 tickets, with two prompts. The accent is the small model with the clear prompt: the pick. */
  function runs(phone) {
    return rows(phone, 'RIGHT LABELS OF 8', [
      ['First prompt · larger model', '7 of 8', 7 / 8], ['First prompt · small model', '6 of 8', 6 / 8],
      ['Clear labels · larger model', '8 of 8', 1], ['Clear labels · small model', '8 of 8', 1, true]
    ], 'With the first prompt, the larger model got 7 of 8 labels right, and the small model got 6 of 8. With clear labels in the prompt, each model got 8 of 8.');
  }

  window.LESSON_FIGS = { wait: wait, limits: limits, same: same, gap: gap, price: price, runs: runs };
})();

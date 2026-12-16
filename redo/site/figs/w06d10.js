/* w06d10 · Fresh answers: edits, access and caches: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The checks come from AnswerCache in rag/cache_probe.py (part 4). The counts come from the probe at 0.9 and 0.75 (part 5).
   The gates helper is the one of w06d6. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* gates: one thing that moves through stages, and the stages that can send it out. boxes: [title, small text, material, exit words or null].
     Wide: left to right, the exit bar under the gates. Phone: top to bottom, the exit bar at the right. */
  function gates(phone, boxes, bar, aria) {
    var s = K.size(phone), n = boxes.length, kids = [], bh = 54, ex = [];
    boxes.forEach(function (b, i) { if (b[3]) ex.push(i); });
    var bw = phone ? 120 : n > 4 ? 100 : 130, g = phone ? 34 : n > 4 ? 28 : 40, x0 = s.C - (n * bw + (n - 1) * g) / 2 + bw / 2, y = 42;
    function px(i) { return phone ? 72 : x0 + i * (bw + g); } function py(i) { return phone ? 38 + i * (bh + g) : y; }
    boxes.forEach(function (b, i) {
      kids.push(K.cell(px(i), py(i), bw, bh, b[2], b[0], { s: b[1], r: 7 }));
      if (i) kids.push(phone ? O.link([[px(i), py(i - 1) + bh / 2 + 5], [px(i), py(i) - bh / 2 - 8]], 'call', false) : O.link([[px(i - 1) + bw / 2 + 4, y], [px(i) - bw / 2 - 7, y]], 'call', false));
      if (b[3]) kids.push(phone ? O.link([[px(i) + bw / 2 + 5, py(i)], [252, py(i)]], 'reply', true) : O.link([[px(i), y + bh / 2 + 5], [px(i), y + 92]], 'reply', true),
        phone ? K.mid(194, py(i) - 9, b[3]) : O.note(px(i) + 10, y + 60, b[3]));
    });
    var a = ex[0], z = ex[ex.length - 1];
    if (phone) kids.push(K.cell(297, (py(a) + py(z)) / 2, 74, py(z) - py(a) + bh, bar[1], bar[0], { strong: true, r: 7 }));
    else kids.push(K.cell((px(a) + px(z)) / 2, y + 118, px(z) - px(a) + bw, 36, bar[1], bar[0], { strong: true, r: 7 }));
    return { svg: O.svg(s.W, phone ? py(n - 1) + bh / 2 + 12 : y + 148, aria, kids), legend: null };
  }

  /* checks · flow. Claim: a cached answer is served only when three checks pass. Reason: one question moves through stages, and each
     check can send it to search (question 5). The accent is check 3, the cited chunks, where the versions pay off. */
  function checks(phone) {
    return gates(phone, [
      ['question', 'embed it', 'peach', null], ['check 1', 'close?', 'stone', 'no'], ['check 2', 'same user?', 'stone', 'no'],
      ['check 3', 'still live?', 'accent', 'no'], ['cached', 'answer', 'mint', null]
    ], ['search', 'sky'], 'A question at the semantic cache. Check 1: is a stored question close enough? Check 2: does the entry belong to the same user and roles? Check 3: is every cited chunk still live, at the same version, and readable by this user? If all three pass, the cached answer is served. If any check fails, the question goes to search.');
  }

  /* cuts · chart. Claim: a right hit and a wrong hit have the same score, so no cut separates them. Reason: scores on one line against two
     cuts (question 1). The accent is the wrong pair at 0.77. */
  function cuts(phone) {
    var s = K.size(phone), BW = phone ? 300 : 500, x0 = s.C - BW / 2 - (phone ? 0 : 34), kids = [], y = 92;
    function X(v) { return x0 + (v - 0.5) / 0.5 * BW; }
    kids.push(O.el('path', { d: 'M' + x0 + ' ' + y + 'H' + (x0 + BW), stroke: 'var(--d-quiet)', 'stroke-width': O.SW }));
    [0.5, 1].forEach(function (v) { kids.push(K.mid(X(v), y + 20, String(v))); });
    [[0.75, '0.75: 4 hits, 1 wrong'], [0.9, '0.9: 1 hit, 3 needless misses']].forEach(function (c, i) {
      kids.push(O.el('path', { d: 'M' + X(c[0]) + ' ' + (y - 58) + 'V' + (y + 8), stroke: 'var(--d-ink)', 'stroke-width': O.SW, 'stroke-dasharray': '4 3' }));
      kids.push(O.note(X(c[0]) + (i ? 6 : -6), y - 64, phone ? String(c[0]) : c[1], { anchor: i ? 'start' : 'end' }));
    });
    kids.push(O.el('circle', { cx: X(0.77), cy: y - 14, r: 7, fill: O.mat('mint', 1), stroke: O.INK, 'stroke-width': O.SW }), O.el('circle', { cx: X(0.77), cy: y - 34, r: 7, fill: 'var(--accent)', stroke: O.INK, 'stroke-width': O.SW }));
    kids.push(K.mid(X(0.77), y + 20, '0.77', { strong: true }));
    var ly = y + 50;
    kids.push(O.el('circle', { cx: x0 + 6, cy: ly - 4, r: 6, fill: O.mat('mint', 1), stroke: O.INK, 'stroke-width': O.SW }), O.note(x0 + 18, ly, 'late fee amount / late fee: same answer'));
    kids.push(O.el('circle', { cx: x0 + 6, cy: ly + 20, r: 6, fill: 'var(--accent)', stroke: O.INK, 'stroke-width': O.SW }), O.note(x0 + 18, ly + 24, 'AutoPay on / AutoPay off: opposite', { strong: true }));
    return { svg: O.svg(s.W, ly + 38, 'Similarity on a line from 0.5 to 1, with two cuts. At 0.75 the probe gets 4 hits and 1 wrong hit. At 0.9 it gets 1 hit and 3 needless misses. Two pairs of questions both score 0.77: what is the late fee amount and what is the late fee have the same answer, and turn AutoPay on and turn AutoPay off have opposite answers. A cut serves both or neither.', kids), legend: null };
  }

  window.LESSON_FIGS = { checks: checks, cuts: cuts };
})();

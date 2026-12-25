/* w10d10 · User feedback: signals, design and traps: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The two questions are the rephrase pair of part 3. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* judge · sequence. Claim: a rephrase in turn 3 judges the answer in turn 2. Reason: two parties talk in turns, and the order matters
     (question 4). The accent is the answer of turn 2, which the rephrase judges. */
  function judge(phone) {
    var s = K.size(phone), C = s.C + (phone ? 15 : 22), d = phone ? 72 : 130, xu = C - d, xb = C + d, kids = [], y0 = 22, yb = y0 + 222;
    [['User', xu], ['Bot', xb]].forEach(function (p) { kids.push(O.el('path', { d: 'M' + p[1] + ' ' + (y0 + 12) + 'V' + yb, stroke: 'var(--d-quiet)', 'stroke-width': O.SW, 'stroke-dasharray': '2 4', fill: 'none' }), O.tag(p[1], y0, p[0])); });
    var m = [[1, phone ? 'late fee?' : 'how much is the late fee', 0], [-1, 'answer', 1], [1, phone ? 'rephrase' : 'what is the late fee amount', 0], [-1, 'answer', 2]];
    var ys = [y0 + 44, y0 + 84, y0 + 140, y0 + 180];
    m.forEach(function (r, i) {
      var a = r[0] > 0 ? xu : xb, b = r[0] > 0 ? xb : xu, y = ys[i];
      kids.push(O.link([[a + r[0] * 5, y + 4], [b - r[0] * 8, y + 4]], r[0] > 0 ? 'call' : 'reply', r[2] !== 1), K.mid(C, y - 5, r[1], { strong: r[2] === 1 }));
    });
    kids.push(O.note(xb + 14, ys[1] - 16, 'turn 2'), O.note(xb + 14, ys[3] - 16, 'turn 3'));
    var lx = xu - (phone ? 30 : 44);
    kids.push(O.link([[xu - 6, ys[2] + 4], [lx, ys[2] + 4], [lx, ys[1] + 4], [xu - 8, ys[1] + 4]], 'ref', false));
    kids.push(O.note(lx - 6, (ys[1] + ys[2]) / 2 + 8, 'judges', { anchor: 'end', strong: true }), K.mid(C, ys[3] + 24, 'no verdict yet'));
    return { svg: O.svg(s.W, yb + 10, 'Two turns between a user and the bot. In turn 2, the user asks how much is the late fee, and the bot answers. In turn 3, the user asks what is the late fee amount: a rephrase. The rephrase judges the answer of turn 2, so charge it to the trace of turn 2. The answer of turn 3 has no verdict yet.', kids), legend: null };
  }

  window.LESSON_FIGS = { judge: judge };
})();

/* w02d4 · Embeddings: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The vectors and the numbers are the worked case of part 4: [1, 2] and [3, 4], lengths 2.24 and 5, cosine 11 / (2.24 x 5) = 0.98. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* angle · chart. Claim: [1, 2] and [3, 4] differ in length and point almost the same way. Reason: two vectors to compare on two axes
     (question 1). The accent is the small angle between them, which is all that cosine keeps. */
  function angle(phone) {
    var s = K.size(phone), u = phone ? 44 : 50, ox = s.C - 2.2 * u, oy = 24 + 4.6 * u, kids = [];
    function P(x, y) { return [ox + x * u, oy - y * u]; }
    kids.push(O.el('path', { d: 'M' + P(0, 0).join(' ') + 'H' + P(4.4, 0)[0] + 'M' + P(0, 0).join(' ') + 'V' + P(0, 4.4)[1], stroke: 'var(--d-quiet)', 'stroke-width': O.SW, fill: 'none' }));
    [1, 2, 3, 4].forEach(function (n) { kids.push(K.mid(P(n, 0)[0], oy + 18, String(n)), O.note(ox - 10, P(0, n)[1] + 4.5, String(n), { anchor: 'end' })); });
    var a1 = Math.atan2(2, 1), a2 = Math.atan2(4, 3), r = 1.3 * u, w = function (a) { return [ox + r * Math.cos(a), oy - r * Math.sin(a)]; };
    kids.push(O.el('path', { d: 'M' + ox + ' ' + oy + 'L' + w(a2).join(' ') + 'A' + r + ' ' + r + ' 0 0 0 ' + w(a1).join(' ') + 'Z', fill: 'var(--accent)', stroke: O.INK, 'stroke-width': 1 }));
    kids.push(O.link([P(0, 0), P(1, 2)], 'call', false), O.link([P(0, 0), P(3, 4)], 'call', false));
    kids.push(K.mid(P(1, 2)[0], P(1, 2)[1] - 12, '[1, 2]', { strong: true }), O.note(P(3, 4)[0] + 10, P(3, 4)[1] + 4, '[3, 4]', { strong: true }));
    kids.push(O.note(w(a2)[0] + 12, w(a2)[1] + 14, 'cosine 0.98'), K.mid(s.C, oy + 46, 'lengths 2.24 and 5: cosine ignores them', { strong: true }));
    return { svg: O.svg(s.W, oy + 58, 'Two arrows from the origin on two axes. The arrow [1, 2] has the length 2.24. The arrow [3, 4] has the length 5. The angle between them is small, so their cosine is 0.98. Cosine keeps the angle and ignores the length.', kids), legend: null };
  }

  window.LESSON_FIGS = { angle: angle };
})();

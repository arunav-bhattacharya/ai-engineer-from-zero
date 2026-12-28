/* w02d4 · Embeddings: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers of part 4 come from labs/w02/embedding_steps.py: 1, 0 and 2, 0 have the score 1; 3, 3 has the length 4.24 and the score 0.71. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* arrows · chart. Claim: a longer arrow in the same direction keeps the score, and another direction loses it. Reason: three lists to compare
     on two axes (question 1). The accent is the angle between the question and the long page, which is all that the cosine keeps. */
  function arrows(phone) {
    var s = K.size(phone), u = phone ? 62 : 72, ox = phone ? s.C - 1.6 * u : 62, oy = 28 + 3.2 * u, kids = [], r = 0.8 * u, d = r * Math.SQRT1_2;
    function P(x, y) { return [ox + x * u, oy - y * u]; }
    kids.push(O.el('path', { d: 'M' + P(0, 0).join(' ') + 'H' + P(3.4, 0)[0] + 'M' + P(0, 0).join(' ') + 'V' + P(0, 3.2)[1], stroke: 'var(--d-quiet)', 'stroke-width': O.SW, fill: 'none' }));
    kids.push(O.el('path', { d: 'M' + ox + ' ' + oy + 'H' + (ox + r) + 'A' + r + ' ' + r + ' 0 0 0 ' + (ox + d) + ' ' + (oy - d) + 'Z', fill: 'var(--accent)', stroke: O.INK, 'stroke-width': 1 }));
    kids.push(O.link([P(0, 0), P(3, 3)], 'call', false), O.link([P(0, 0), P(1, 0)], 'call', false), O.link([P(1, 0), P(2, 0)], 'call', false));
    kids.push(K.mid(P(1, 0)[0], oy + 20, '1, 0', { strong: true }), K.mid(P(2, 0)[0], oy + 20, '2, 0', { strong: true }), K.mid(P(3, 3)[0], P(3, 3)[1] - 10, '3, 3', { strong: true }));
    kids.push(O.note(ox + r + 10, oy - 24, '45°'), O.note(P(3.4, 0)[0], oy + 20, 'payment', { anchor: 'end' }), O.note(ox + 10, P(0, 3.2)[1] + 10, 'login'));
    var x = phone ? 58 : 372, y = phone ? oy + 60 : 78, dy = phone ? 58 : 72;
    [['1, 0', 'question and short page', 'score 1'], ['2, 0', 'the same text, two times', 'score 1'], ['3, 3', 'long page, half about login', 'score 0.71']].forEach(function (t, i) {
      kids.push(O.note(x, y + i * dy, t[0] + ': ' + t[2], { strong: true }), O.note(x, y + i * dy + 23, t[1]));
    });
    if (!phone) kids.push(O.el('rect', { x: s.W - 64, y: 60, width: 2, height: 2, fill: 'none' }));
    return { svg: O.svg(s.W, phone ? y + 2 * dy + 38 : oy + 36, 'Three arrows from zero on two axes, payment to the right and login up. The question and the short page are the arrow 1, 0. The same text two times is the arrow 2, 0: it is longer, but it has the same direction, so its score is 1 too. The long page is the arrow 3, 3. It is the longest one, but it points 45 degrees away, so its score is 0.71.', kids), legend: null };
  }

  window.LESSON_FIGS = { arrows: arrows };
})();

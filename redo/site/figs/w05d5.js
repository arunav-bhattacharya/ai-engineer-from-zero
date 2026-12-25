/* w05d5 · Similarity search: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers are the example of part 5: 0.31 to 0.48, 0.62 to 0.81, and a cut near 0.55. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* cut · chart. Claim: the cut goes in the gap between the two groups. Reason: five numbers on one score line. The accent is the cut. */
  function cut(phone) {
    var s = K.size(phone), BW = phone ? 300 : 440, x0 = s.C - BW / 2, xc = x0 + 0.55 * BW, kids = [K.caps(s.C, 18, 'THE BEST SCORE OF EACH QUESTION')];
    [['not in the docs', '0.31 to 0.48', 0.31, 0.48, 'peach', 52], ['in the docs', '0.62 to 0.81', 0.62, 0.81, 'mint', 112]].forEach(function (r) {
      kids.push(O.note(x0, r[5], r[0], { strong: true }), O.note(x0 + BW, r[5], r[1], { anchor: 'end' }));
      kids.push(O.el('path', { d: 'M' + x0 + ' ' + (r[5] + 20) + 'H' + (x0 + BW), stroke: 'var(--d-quiet)', 'stroke-width': O.SW }));
      kids.push(K.rect(x0 + r[2] * BW, r[5] + 9, (r[3] - r[2]) * BW, 22, r[4]));
    });
    kids.push(O.el('path', { d: 'M' + xc + ' 60V158', stroke: 'var(--d-ink)', 'stroke-width': O.SW }));
    kids.push(O.tag(xc, 170, 'cut near 0.55', { tone: 'accent' }), O.note(x0, 174, '0'), O.note(x0 + BW, 174, '1', { anchor: 'end' }));
    return { svg: O.svg(s.W, 190, 'Two groups of questions on one line of scores from 0 to 1. The questions that are not in the docs score 0.31 to 0.48 at best. The questions that are in the docs score 0.62 to 0.81 at best. A cut near 0.55 goes in the gap between them.', kids), legend: null };
  }

  /* length · chart. Claim: on raw vectors, B wins only because it is long. Reason: three vectors to compare on two axes (question 1).
     The numbers are the example of part 2: q = [1, 0], A = [0.9, 0.1], B = [3, 3]. The cosines come from the formula of the part,
     dot / (length x length): 0.9 / 0.906 = 0.99 and 3 / 4.24 = 0.71. The accent is the dot score of B. */
  function length(phone) {
    var s = K.size(phone), u = phone ? 62 : 70, ox = s.C - 1.6 * u - (phone ? 6 : 0), oy = 30 + 3.3 * u, kids = [];
    function P(x, y) { return [ox + x * u, oy - y * u]; }
    kids.push(O.el('path', { d: 'M' + P(0, 0).join(' ') + 'H' + P(3.4, 0)[0] + 'M' + P(0, 0).join(' ') + 'V' + P(0, 3.4)[1], stroke: 'var(--d-quiet)', 'stroke-width': O.SW, fill: 'none' }));
    [1, 2, 3].forEach(function (n) { kids.push(K.mid(P(n, 0)[0], oy + 18, String(n)), O.note(ox - 10, P(0, n)[1] + 4.5, String(n), { anchor: 'end' })); });
    kids.push(O.link([P(0, 0), P(1, 0)], 'call', false), O.link([P(0, 0), P(0.9, 0.1)], 'call', false), O.link([P(0, 0), P(3, 3)], 'call', false));
    kids.push(O.note(P(1, 0)[0] + 8, oy - 6, 'q'), O.note(P(1.15, 0.5)[0], P(1.15, 0.5)[1], 'A: dot 0.9, cosine 0.99', { strong: true }));
    kids.push(O.tag(P(3, 3)[0] + 10, P(3, 3)[1] - 16, 'B: dot 3, cosine 0.71', { tone: 'accent', anchor: 'end' }));
    return { svg: O.svg(s.W, oy + 32, 'Three vectors on two axes. The question q is [1, 0]. A is [0.9, 0.1], almost the same direction: dot product 0.9, cosine 0.99. B is [3, 3], 45 degrees away and long: dot product 3, cosine 0.71. The raw dot product puts B first only because it is long. Cosine puts A first.', kids), legend: null };
  }

  window.LESSON_FIGS = { cut: cut, length: length };
})();

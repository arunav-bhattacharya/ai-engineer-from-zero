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

  window.LESSON_FIGS = { cut: cut };
})();

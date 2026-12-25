/* w05d3 · Embedding models: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers come from part 4: vectors of 768, 1,536 and 3,072 numbers, and the pgvector index limits of 2,000 (vector) and
   4,000 (halfvec). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* limits · chart. Claim: 3,072 numbers are over the 2,000 limit of a plain vector index. Reason: three lengths against two limits
     on one scale (question 1). The accent is the 3,072 bar of text-embedding-3-large. */
  function limits(phone) {
    var s = K.size(phone), BW = phone ? 300 : 440, x0 = Math.round(s.C - BW / 2), M = 4000, dy = 50, y0 = 62, kids = [];
    function X(v) { return x0 + v / M * BW; }
    var rws = [['768 numbers', 768], ['1,536 numbers', 1536], ['3,072 numbers', 3072]], yb = y0 + (rws.length - 1) * dy + 34;
    [[2000, 'vector: 2,000', phone ? 'end' : 'middle'], [4000, 'halfvec: 4,000', 'end']].forEach(function (l) {
      kids.push(O.el('path', { d: 'M' + X(l[0]) + ' ' + (y0 - 8) + 'V' + yb, stroke: 'var(--d-ink)', 'stroke-width': O.SW, 'stroke-dasharray': '5 4.5', fill: 'none' }));
      kids.push(O.note(X(l[0]), 22, l[1], { anchor: l[2], strong: l[0] === 2000 }));
    });
    rws.forEach(function (r, i) {
      var y = y0 + i * dy, on = r[1] > 2000;
      kids.push(K.rect(x0, y + 8, X(r[1]) - x0, 16, on ? 'accent' : 'lilac'));
      kids.push(O.note(x0 + 4, y, r[0], { strong: on }));
    });
    kids.push(O.note(x0, yb + 18, '0'));
    return { svg: O.svg(s.W, yb + 30, 'Three bars on one scale up to 4,000 numbers, with two dashed limit lines of pgvector. Vectors of 768 and 1,536 numbers are under the limit of 2,000 for a plain vector index. A vector of 3,072 numbers, from text-embedding-3-large, is over it, and under the limit of 4,000 for a halfvec index.', kids), legend: null };
  }

  window.LESSON_FIGS = { limits: limits };
})();

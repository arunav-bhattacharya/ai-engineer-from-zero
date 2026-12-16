/* w11d4 · LoRA: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers are the 4 by 4 example of part 2: B = 1, 2, 0, -1 and A = 0.1, 0, -0.1, 0.2. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* patch · anatomy. Claim: one column times one row fills the whole grid. Reason: one matrix and its parts. The accent is one cell, 2 x 0.2. */
  function patch(phone) {
    var s = K.size(phone), C = s.C, p = phone ? 46 : 60, w = p - 6, h = 30, q = 36, kids = [], A = [0.1, 0, -0.1, 0.2], B = [1, 2, 0, -1], gx = C - 1.5 * p, y0 = 106, d = 2 * p + (phone ? 22 : 46);
    function f(v) { return String(Math.round(v * 10) / 10 || 0).replace('-', '−'); }
    kids.push(K.caps(C, 18, 'ROW A'), K.caps(C - d, 78, 'COLUMN B'));
    A.forEach(function (a, j) { kids.push(K.cell(gx + j * p, 46, w, h, 'lilac', f(a), { r: 5 })); });
    B.forEach(function (b, i) {
      var y = y0 + i * q; kids.push(K.cell(C - d, y, w, h, 'lilac', f(b), { r: 5 }), K.mid(C + d + (phone ? 4 : 6), y + 4.5, 'A × ' + f(b)));
      A.forEach(function (a, j) { var on = i === 1 && j === 3; kids.push(K.cell(gx + j * p, y, w, h, on ? 'accent' : 'mint', f(a * b), { r: 5, strong: on })); });
    });
    kids.push(K.mid(C, y0 + 3 * q + 38, 'B × A: 16 cells from 8 numbers', { strong: true }));
    return { svg: O.svg(s.W, y0 + 3 * q + 52, 'A column B with the numbers 1, 2, 0 and minus 1, and a row A with the numbers 0.1, 0, minus 0.1 and 0.2. Their product fills a grid of 4 by 4. Row 1 is A. Row 2 is A times 2. Row 3 is all zeros. Row 4 is A times minus 1. The marked cell is 2 times 0.2, which is 0.4.', kids), legend: null };
  }

  window.LESSON_FIGS = { patch: patch };
})();

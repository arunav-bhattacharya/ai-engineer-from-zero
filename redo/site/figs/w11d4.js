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

  /* bytes · chart. Claim: training keeps about 16 bytes for each weight, and serving keeps 2 or less. Reason: amounts on one scale, split
     by part (question 1). Lilac is the weight, which serving keeps too. The accent is the optimizer state, the largest part, with a dashed
     end for its range of 4 to 8 bytes. The numbers come from part 1. */
  function bytes(phone) {
    var s = K.size(phone), BW = phone ? 180 : 400, x0 = s.C - BW / 2 + (phone ? 21 : 8), sc = BW / 16, bh = 30, kids = [];
    var bars = [['training', [[4, 'lilac', 'weight 4'], [4, 'peach', 'gradient 4'], [4, 'accent', 'Adam 4 to 8'], [4, 'gone', '']], '16'], ['serve bf16', [[2, 'lilac', '']], '2'], ['serve 4-bit', [[0.5, 'lilac', '']], '0.5']];
    bars.forEach(function (b, i) {
      var y = 40 + i * (phone ? 76 : 64), x = x0;
      kids.push(O.note(x0 - 10, y + 4.5, b[0], { anchor: 'end' }));
      b[1].forEach(function (p) { kids.push(K.rect(x, y - bh / 2, p[0] * sc, bh, p[1], 3)); if (p[2] && !phone) kids.push(K.mid(x + p[0] * sc / 2, y - bh / 2 - 8, p[2])); x += p[0] * sc; });
      kids.push(O.note(x + 8, y + 4.5, b[2] + (phone ? ' B' : ' bytes'), { strong: i === 0 }));
      if (i === 0 && phone) kids.push(K.mid(x0 + 6 * sc, y + bh / 2 + 16, 'weight, gradient, Adam'));
    });
    return { svg: O.svg(s.W, 40 + 2 * (phone ? 76 : 64) + 30, 'Bytes for each weight. Full fine-tuning with Adam keeps the weight, 4 bytes, one gradient, about 4 bytes, and the optimizer state, about 4 to 8 bytes: about 16 bytes. Serving keeps only the weight: about 2 bytes in bf16, and about half a byte at 4-bit.', kids), legend: null };
  }

  window.LESSON_FIGS = { bytes: bytes, patch: patch };
})();

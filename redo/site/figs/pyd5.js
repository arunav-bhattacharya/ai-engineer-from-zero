/* pyd5 · Errors, HTTP and async: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The times come from part 6 and pya/async_demo.py: three status calls of about 1 second each. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* waits · chart. Claim: three waits one by one take 3 s, and together they take 1 s. Reason: amounts on one time line (question 1).
     The accent is the three calls of gather, which wait at the same time. */
  function waits(phone) {
    var s = K.size(phone), BW = phone ? 210 : 390, x0 = s.C - BW / 2 + (phone ? 25 : 25), sc = BW / 3, bh = 18, kids = [], y = 40;
    function X(t) { return x0 + t * sc; }
    var rows = [['one by one', [[0, 1], [1, 2], [2, 3]], 'stone', '3 s'], ['gather', [[0, 1], [0, 1], [0, 1]], 'accent', '1 s']];
    rows.forEach(function (r, j) {
      var top = y + j * 104;
      kids.push(O.note(x0 - 10, top + 30, r[0], { anchor: 'end', strong: j === 1 }));
      r[1].forEach(function (b, i) { kids.push(K.rect(X(b[0]), top + i * 24, (b[1] - b[0]) * sc - 2, bh, r[2], 3)); });
      kids.push(O.note(X(r[1][r[1].length - 1][1]) + 8, top + 2 * 24 + 13, r[3], { strong: true }));
    });
    var ya = y + 104 + 3 * 24 + 6;
    kids.push(O.el('path', { d: 'M' + x0 + ' ' + ya + 'H' + X(3), stroke: 'var(--d-quiet)', 'stroke-width': O.SW }));
    [0, 1, 2, 3].forEach(function (t) { kids.push(K.mid(X(t), ya + 18, t + ' s')); });
    return { svg: O.svg(s.W, ya + 30, 'Three status calls of about 1 second each. One by one, each call waits for the last, and the three take about 3 seconds. With asyncio.gather, the three waits run at the same time, and they take about 1 second.', kids), legend: null };
  }

  window.LESSON_FIGS = { waits: waits };
})();

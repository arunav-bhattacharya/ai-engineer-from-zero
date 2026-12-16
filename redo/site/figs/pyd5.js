/* pyd5 · Errors, HTTP and async: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The times come from part 6 and pya/async_demo.py: three status calls of about 1 second each. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* waits · chart. Claim: three waits one by one take 3 s, and together they take 1 s. Reason: amounts on one time line (question 1).
     The accent is the three calls of gather, which wait at the same time. */
  function waits(phone) {
    var s = K.size(phone), BW = phone ? 196 : 390, x0 = s.C - BW / 2 + (phone ? 32 : 25), sc = BW / 3, bh = 18, kids = [], y = 40;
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

  /* branches · flow. Claim: else runs only when try raised nothing, and finally runs on both paths. Reason: one run of the code goes
     through stages on one of two paths (question 5). The four branches and their rules come from part 1. The accent is else, the
     branch that Kotlin does not have. */
  function branches(phone) {
    var s = K.size(phone), C = s.C, kids = [], bh = 50;
    var B = { t: ['try:', 'the risky line', 'stone'], e: ['except:', 'ValueError only', 'peach'], l: ['else:', 'the follow-up', 'accent'], f: ['finally:', 'runs every time', 'mint'] };
    var P = phone ? { t: [C, 37], e: [C - 80, 137], l: [C + 80, 137], f: [C, 237] } : { t: [C - 240, 92], e: [C, 37], l: [C, 147], f: [C + 240, 92] };
    var bw = phone ? 148 : 160;
    Object.keys(B).forEach(function (k) { kids.push(K.cell(P[k][0], P[k][1], bw, bh, B[k][2], B[k][0], { s: B[k][1], r: 7, code: false })); });
    function edge(a, b, word, under) {
      var A = P[a], Z = P[b], pts;
      if (phone) pts = [[A[0] + (Z[0] - A[0]) * 0.2, A[1] + bh / 2 + 5], [Z[0] - (Z[0] - A[0]) * 0.2, Z[1] - bh / 2 - 8]];
      else pts = [[A[0] + bw / 2 + 5, A[1] + (Z[1] - A[1]) * 0.25], [Z[0] - bw / 2 - 8, Z[1] - (Z[1] - A[1]) * 0.25]];
      kids.push(O.link(pts, 'call', false));
      if (word) { var m = O.mid(pts, 0.5); kids.push(phone ? O.note(m[0] + (Z[0] > A[0] ? 10 : -10), m[1] - 4, word, { anchor: Z[0] > A[0] ? 'start' : 'end', strong: b === 'l' }) : O.note(m[0] - 10, m[1] + (under ? 18 : -10), word, { anchor: 'end', strong: b === 'l' })); }
    }
    edge('t', 'e', 'an error', false); edge('t', 'l', 'no error', true); edge('e', 'f'); edge('l', 'f');
    return { svg: O.svg(s.W, phone ? 274 : 184, 'The two paths through try, except, else and finally. The try block holds the risky line. If it raises a ValueError, except handles it. If it raises nothing, else runs the follow-up work. On both paths, finally runs at the end.', kids), legend: null };
  }

  window.LESSON_FIGS = { waits: waits, branches: branches };
})();

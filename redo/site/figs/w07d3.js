/* w07d3 · Building a test set: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The margins are the formula of labs/w07/margin.py, 1.96 x sqrt(rate x (1 - rate) / cases), for the measured rates of the two versions. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* margin · chart. Claim: with 80 cases, the ranges of the two versions do not touch. Reason: ranges to compare on one scale (question 1).
     The accent is the clear rule. The counts are the runs of the lesson film (qwen3.5:4b): 15 and 19 of 20, then 57 and 75 of 80. */
  function margin(phone) {
    var s = K.size(phone), BW = phone ? 300 : 440, x0 = s.C - BW / 2, kids = [];
    function X(p) { return x0 + (p - 0.5) / 0.5 * BW; }
    [[20, 15, 19], [80, 57, 75]].forEach(function (g, i) {
      var T = i * 140; kids.push(K.caps(s.C, T + 18, g[0] + ' CASES'));
      [[g[1], 'Special lines', 'mint'], [g[2], 'Clear rule', 'accent']].forEach(function (r, k) {
        var p = r[0] / g[0], m = 1.96 * Math.sqrt(p * (1 - p) / g[0]), hiP = Math.min(1, p + m), y = T + 46 + k * 46, a = k === 1;
        kids.push(O.note(x0, y, r[1], { strong: a }), O.note(x0 + BW, y, r[0] + ' right, \u00b1 ' + Math.round(m * 100) + ' points', { anchor: 'end', strong: a }));
        kids.push(O.el('path', { d: 'M' + x0 + ' ' + (y + 18) + 'H' + (x0 + BW), stroke: 'var(--d-quiet)', 'stroke-width': O.SW }), K.rect(X(p - m), y + 9, X(hiP) - X(p - m), 18, r[2]));
        kids.push(O.el('path', { d: 'M' + X(p) + ' ' + (y + 9) + 'v18', stroke: a ? 'var(--on-accent)' : DARK, 'stroke-width': O.SW }));
      });
    });
    var ye = 284;
    kids.push(O.note(x0, ye, '50%'), K.mid(X(0.75), ye, '75%'), O.note(x0 + BW, ye, '100%', { anchor: 'end' }));
    return { svg: O.svg(s.W, ye + 14, 'Ranges of two versions on a scale from 50% to 100%. With 20 cases, the special lines have 15 right, plus or minus 19 points, and the clear rule has 19 right, plus or minus 10 points. The two ranges overlap. With 80 cases, the special lines have 57 right, plus or minus 10 points, and the clear rule has 75 right, plus or minus 5 points. The two ranges do not touch.', kids), legend: null };
  }
  var DARK = '#17233F';

  window.LESSON_FIGS = { margin: margin };
})();

/* w06d4 · Citations and grounding: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* scores · chart. Claim: no threshold divides these two groups. Reason: 20 numbers to compare, and their place on one scale is the idea. The accent is the overlap. */
  function scores(phone) {
    var s = K.size(phone), kids = [], x0 = phone ? 24 : 60, x1 = s.W - x0, X = function (v) { return x0 + (v - 0.4) / 0.55 * (x1 - x0); };
    var G = [['questions with an answer in the docs', [0.62, 0.75, 0.76, 0.79, 0.79, 0.80, 0.81, 0.81, 0.82, 0.90], 'var(--m-mint-3)'], ['questions with no answer in the docs', [0.43, 0.46, 0.51, 0.52, 0.55, 0.61, 0.64, 0.64, 0.67, 0.71], 'var(--m-peach-3)']], top = 8, H = 226;
    G.forEach(function (g, i) {
      var y = top + 64 + i * 88, seen = {};
      kids.push(K.mid(s.C, y - 48, g[0]));
      kids.push(O.el('rect', { x: X(0.612), y: y - 34, width: X(0.718) - X(0.612), height: 43, fill: 'var(--accent)', opacity: 0.5 }));
      kids.push(O.el('path', { d: 'M' + x0 + ' ' + (y + 9) + 'H' + x1, stroke: 'var(--d-quiet)', 'stroke-width': 1, fill: 'none' }));
      kids.push(O.el('path', { d: 'M' + X(0.5) + ' ' + (y - 34) + 'V' + (y + 9), stroke: 'var(--ink)', 'stroke-width': O.SW, 'stroke-dasharray': '5 4', fill: 'none' }));
      g[1].forEach(function (v) {
        var b = Math.round(X(v) / 9), n = seen[b] = (seen[b] || 0) + 1;
        kids.push(O.el('circle', { cx: X(v), cy: y + 2 - (n - 1) * 11, r: 5.5, fill: g[2], stroke: 'var(--d-ink)', 'stroke-width': O.SW }));
      });
    });
    [0.4, 0.5, 0.6, 0.7, 0.8, 0.9].forEach(function (v) { kids.push(K.mid(X(v), top + 180, v.toFixed(1))); });
    kids.push(K.mid(X(0.5), top + 202, 'MIN_SCORE'), K.mid(X(0.665), top + 202, 'overlap', { strong: true }));
    return { svg: O.svg(s.W, H, 'The best cosine of 20 questions on a scale from 0.4 to 0.95. Ten questions with an answer in the docs go from 0.62 to 0.90. Ten questions with no answer go from 0.43 to 0.71. The two groups overlap from 0.62 to 0.71. The threshold of 0.5 stops two questions with no answer, and no question with an answer.', kids), legend: null };
  }

  window.LESSON_FIGS = { scores: scores };
})();

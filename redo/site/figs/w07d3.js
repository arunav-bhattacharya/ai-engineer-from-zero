/* w07d3 · Building a test set: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The margins are the formula of labs/w07/margin.py, 1.96 x sqrt(rate x (1 - rate) / cases), for a rate of 80%: it prints 18, 8 and 4 points. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* margin · chart. Claim: four times the cases halve the margin (100 cases against 400). Reason: three ranges to compare on one scale (question 1).
     The accent is the range of 400 cases, half as wide as the range of 100. */
  function margin(phone) {
    var s = K.size(phone), BW = phone ? 300 : 440, x0 = s.C - BW / 2, kids = [K.caps(s.C, 18, 'A SCORE OF 80%, WITH ITS RANGE')];
    function X(p) { return x0 + (p - 0.5) / 0.5 * BW; }
    [[20, '18 points each way', 'mint'], [100, '8 points each way', 'mint'], [400, '4 points each way', 'accent']].forEach(function (r, i) {
      var y = 50 + i * 60, m = 1.96 * Math.sqrt(0.16 / r[0]), a = i === 2;
      kids.push(O.note(x0, y, r[0] + ' cases', { strong: a }), O.note(x0 + BW, y, r[1], { anchor: 'end', strong: a }));
      kids.push(O.el('path', { d: 'M' + x0 + ' ' + (y + 20) + 'H' + (x0 + BW), stroke: 'var(--d-quiet)', 'stroke-width': O.SW }), K.rect(X(0.8 - m), y + 10, (2 * m) / 0.5 * BW, 20, r[2]));
      kids.push(O.el('path', { d: 'M' + X(0.8) + ' ' + (y + 10) + 'v20', stroke: a ? 'var(--on-accent)' : DARK, 'stroke-width': O.SW }));
      kids.push(O.el('path', { d: 'M' + X(0.9) + ' ' + (y + 10) + 'v26', stroke: i ? 'var(--d-ink)' : DARK, 'stroke-width': O.SW, 'stroke-dasharray': '3 3' }));
    });
    var ye = phone ? 248 : 224;
    kids.push(O.note(x0, ye, '50%'), K.mid(X(0.8), 224, '80%'), K.mid(X(0.9), 224, '90%'), O.note(x0 + BW, ye, '100%', { anchor: 'end' }));
    return { svg: O.svg(s.W, ye + 14, 'Three ranges around a score of 80%, on a scale from 50% to 100%. With 20 cases, the range is 18 points each way, so it also holds 90%. With 100 cases, it is 8 points each way. With 400 cases, it is 4 points each way: four times the cases halve the margin.', kids), legend: null };
  }
  var DARK = '#17233F';

  window.LESSON_FIGS = { margin: margin };
})();

/* w07d3 · Building a test set: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The margins are the formula of part 5, 2 x sqrt(rate x (1 - rate) / cases), for a rate of 80%: 17.9, 8.9 and 4.5 points. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* margin · chart. Claim: with 20 cases, the range around 80% also holds 90%. Reason: three ranges on one scale. The accent is the range of 20 cases. */
  function margin(phone) {
    var s = K.size(phone), BW = phone ? 300 : 440, x0 = s.C - BW / 2, kids = [K.caps(s.C, 18, 'A SCORE OF 80%, WITH ITS RANGE')];
    function X(p) { return x0 + (p - 0.5) / 0.5 * BW; }
    [[20, '18 points each way', 'accent'], [80, '9 points each way', 'mint'], [320, '4.5 points each way', 'mint']].forEach(function (r, i) {
      var y = 50 + i * 60, m = 2 * Math.sqrt(0.16 / r[0]);
      kids.push(O.note(x0, y, r[0] + ' cases', { strong: !i }), O.note(x0 + BW, y, r[1], { anchor: 'end', strong: !i }));
      kids.push(O.el('path', { d: 'M' + x0 + ' ' + (y + 20) + 'H' + (x0 + BW), stroke: 'var(--d-quiet)', 'stroke-width': O.SW }), K.rect(X(0.8 - m), y + 10, (2 * m) / 0.5 * BW, 20, r[2]));
      kids.push(O.el('path', { d: 'M' + X(0.8) + ' ' + (y + 10) + 'v20', stroke: i ? DARK : 'var(--on-accent)', 'stroke-width': O.SW }));
      kids.push(O.el('path', { d: 'M' + X(0.9) + ' ' + (y + 10) + 'v26', stroke: i ? 'var(--d-ink)' : 'var(--on-accent)', 'stroke-width': O.SW, 'stroke-dasharray': '3 3' }));
    });
    kids.push(O.note(x0, 224, '50%'), K.mid(X(0.8), 224, '80%'), K.mid(X(0.9), 224, '90%', { strong: true }), O.note(x0 + BW, 224, '100%', { anchor: 'end' }));
    return { svg: O.svg(s.W, 238, 'Three ranges around a score of 80%, on a scale from 50% to 100%. With 20 cases, the range is 18 points each way, so it also holds 90%. With 80 cases, it is 9 points each way, and 90% is outside. With 320 cases, it is 4.5 points each way. Four times the cases halve the margin.', kids), legend: null };
  }
  var DARK = '#17233F';

  window.LESSON_FIGS = { margin: margin };
})();

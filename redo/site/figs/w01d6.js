/* w01d6 · Evals in one picture: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The points are the formulas of part 3, for a success rate of 75%: 1 - 0.25^k and 0.75^k (labs/w01/pass_math.py).
   The drawing is the one of w07d1, so the two lessons show the same chart. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* trials · chart. Claim: with more trials, pass@k goes up and pass^k goes down. Reason: a trend of two numbers over k (question 1). The accent is pass^k. */
  function trials(phone) {
    var s = K.size(phone), BW = phone ? 244 : 440, x0 = s.C - BW / 2 + (phone ? 8 : 0), T = 64, H = 170, kids = [K.caps(s.C, 18, phone ? 'RIGHT 75% OF THE TIME' : 'AN ANSWER THAT IS RIGHT 75% OF THE TIME')];
    function X(k) { return x0 + (k - 1) / 9 * BW; } function Y(p) { return T + (1 - p) * H; }
    var any = [], all = [], k;
    for (k = 1; k <= 10; k++) { any.push([X(k), Y(1 - Math.pow(0.25, k))]); all.push([X(k), Y(Math.pow(0.75, k))]); }
    kids.push(O.el('path', { d: 'M' + (x0 - 14) + ' ' + Y(0) + 'H' + (x0 + BW + 14), stroke: 'var(--d-quiet)', 'stroke-width': O.SW }));
    [[any, 'mint'], [all, 'accent']].forEach(function (l) {
      kids.push(O.el('path', { d: 'M' + l[0].map(function (p) { return p.join(' '); }).join('L'), fill: 'none', stroke: 'var(--d-ink)', 'stroke-width': O.SW }));
      l[0].forEach(function (p, i) { if (i || l[1] === 'mint') kids.push(O.el('circle', { cx: p[0], cy: p[1], r: 5, fill: l[1] === 'accent' ? 'var(--accent)' : O.mat('mint', 1), stroke: O.INK, 'stroke-width': O.SW })); });
    });
    kids.push(K.mid(X(3), Y(0.984) - 12, '98%'), O.note(X(10) + 5, Y(1) - 12, phone ? 'pass@k' : 'one or more right: pass@k', { anchor: 'end' }));
    kids.push(O.note(X(3) + 11, Y(0.422) - 3, '42%', { strong: true }), O.note(X(10) + 5, Y(0.35), phone ? 'pass^k' : 'all right: pass^k', { anchor: 'end', strong: true }), O.note(X(10) + 5, Y(0.056) - 12, '6%', { anchor: 'end', strong: true }));
    [1, 3, 10].forEach(function (n) { kids.push(K.mid(X(n), Y(0) + 20, String(n))); });
    kids.push(K.mid(X(6), Y(0) + 20, 'trials (k)'), O.note(x0 - 11, Y(0.75) + 4.5, '75%', { anchor: 'end' }), O.el('rect', { x: x0 + BW + 36, y: Y(0), width: 2, height: 2, fill: 'none' }));
    return { svg: O.svg(s.W, Y(0) + 34, 'Two lines for 1 to 10 trials of an answer that is right 75% of the time. The chance that one or more trials are right goes from 75% to 98% at 3 trials, and then near 100%. The chance that all trials are right falls from 75% to 42% at 3 trials, and to 6% at 10 trials.', kids), legend: null };
  }

  window.LESSON_FIGS = { trials: trials };
})();

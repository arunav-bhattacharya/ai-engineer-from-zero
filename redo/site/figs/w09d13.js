/* w09d13 · Do instructions and skills help a coding agent?: the flat figures of the lesson page. The kind comes from the text
   (figs/kinds.js). The counts come from part 4: 16, 12, 18 and 18 of 18. The intervals are Wilson intervals from wilson() in
   labs/coder/experiment.py: 67 to 97%, 44 to 84%, and 82 to 100% for 18 of 18 (the last one is computed). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* ranges · chart. Claim: the ranges of none and instructions overlap, so the gap is no clear difference. Reason: four rates on one
     scale, each with its interval (question 1). The accent is instructions, the lowest rate, whose range overlaps that of none. */
  function ranges(phone) {
    var s = K.size(phone), BW = phone ? 190 : 380, x0 = s.C - BW / 2 + (phone ? 40 : 33), kids = [];
    function X(p) { return x0 + (p - 40) / 60 * BW; }
    var rows = [['none', 16, 67, 97], ['instructions', 12, 44, 84], ['skill', 18, 82, 100], ['both', 18, 82, 100]];
    rows.forEach(function (r, i) {
      var y = 36 + i * 46, on = i === 1, c = r[1] / 18 * 100;
      kids.push(O.note(x0 - 12, y + 4.5, r[0], { anchor: 'end', strong: on }));
      kids.push(O.el('path', { d: 'M' + X(r[2]) + ' ' + y + 'H' + X(r[3]), stroke: 'var(--d-ink)', 'stroke-width': 2 }), O.el('path', { d: 'M' + X(r[2]) + ' ' + (y - 6) + 'V' + (y + 6) + 'M' + X(r[3]) + ' ' + (y - 6) + 'V' + (y + 6), stroke: 'var(--d-ink)', 'stroke-width': O.SW }));
      kids.push(O.el('circle', { cx: X(c), cy: y, r: 6, fill: on ? 'var(--accent)' : O.mat('stone', 1), stroke: O.INK, 'stroke-width': O.SW }));
      kids.push(K.mid(X(c), y - 12, r[1] + ' of 18', { strong: on }));
    });
    var ya = 36 + 3 * 46 + 26;
    kids.push(O.el('path', { d: 'M' + x0 + ' ' + ya + 'H' + (x0 + BW), stroke: 'var(--d-quiet)', 'stroke-width': O.SW }));
    [40, 70, 100].forEach(function (p) { kids.push(K.mid(X(p), ya + 18, p + '%')); });
    return { svg: O.svg(s.W, ya + 30, 'Four pass rates out of 18 trials, each with its Wilson interval. none: 16 of 18, from 67% to 97%. instructions: 12 of 18, from 44% to 84%. skill and both: 18 of 18, from 82% to 100%. The ranges of none and instructions overlap a lot, so there is no clear difference.', kids), legend: null };
  }

  window.LESSON_FIGS = { ranges: ranges };
})();

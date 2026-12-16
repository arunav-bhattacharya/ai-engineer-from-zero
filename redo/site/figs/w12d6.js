/* w12d6 · Add evals: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The scores come from the example output of the lesson: 12 tasks, pass^3 75%, pass@3 83% (see redo/RETROFIT.md, section 12, item 23). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* trials · chart. Claim: a flaky task counts for pass@3, but not for pass^3. Reason: 36 results in 12 tasks, and the share of the tasks is the idea. The accent is the failed trial of the flaky task. */
  function trials(phone) {
    var s = K.size(phone), kids = [], g = phone ? 26 : 38, r = phone ? 10.5 : 14, x0 = s.C - 5.5 * g, top = 44;
    kids.push(K.caps(s.C, 18, '12 TASKS, 3 TRIALS EACH'));
    for (var c = 0; c < 12; c++) for (var t = 0; t < 3; t++) {
      var x = x0 + c * g, y = top + r + t * g, flaky = c === 9 && t === 2, bad = c > 9 || flaky;
      kids.push(O.el('rect', { x: x - r, y: y - r, width: 2 * r, height: 2 * r, rx: 5, fill: flaky ? 'var(--accent)' : 'var(--m-' + (bad ? 'peach' : 'mint') + '-3)', stroke: 'var(--d-ink)', 'stroke-width': O.SW }));
      if (bad) kids.push(O.el('path', { d: 'M' + (x - 4) + ' ' + (y - 4) + 'L' + (x + 4) + ' ' + (y + 4) + 'M' + (x + 4) + ' ' + (y - 4) + 'L' + (x - 4) + ' ' + (y + 4), stroke: 'var(--d-ink)', 'stroke-width': 2, fill: 'none' }));
    }
    var yb = top + 2 * r + 2 * g + 16;
    [['pass^3: all 3 trials pass', '9 of 12', 9], ['pass@3: 1 trial or more passes', '10 of 12', 10]].forEach(function (b, i) {
      var y = yb + i * 44, x2 = x0 + (b[2] - 1) * g + r;
      kids.push(O.el('path', { d: 'M' + (x0 - r) + ' ' + (y - 5) + 'V' + y + 'H' + x2 + 'V' + (y - 5), stroke: 'var(--d-ink)', 'stroke-width': O.SW, fill: 'none' }), O.note(x0 - r, y + 20, b[0]), O.note(x0 + 11 * g + r, y + 20, b[1], { anchor: 'end', strong: true }));
    });
    return { svg: O.svg(s.W, yb + 80, 'Twelve tasks with three trials each, as tiles. Nine tasks pass all three trials. One task passes two trials and fails one: it is flaky. Two tasks fail all three trials. So pass^3 counts 9 of 12 tasks, and pass@3 counts 10 of 12 tasks.', kids), legend: null };
  }

  window.LESSON_FIGS = { trials: trials };
})();

/* w12d6 · Add evals: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The scores come from the 3-trial run on qwen3.5:9b in the worked example: 23 tasks, pass^3 87%, pass@3 91%.
   Real pass and fail per task, sorted: 20 pass 3 of 3, order-number passes 2 of 3 (trial 3 failed), bitcoin and poem fail 3 of 3. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* trials · chart. Claim: a flaky task counts for pass@3, but not for pass^3. Reason: 69 results in 23 tasks, and the share of the tasks is the idea. The accent is the failed trial of the flaky task. */
  function trials(phone) {
    var s = K.size(phone), kids = [], g = phone ? 13.6 : 28, r = phone ? 5.6 : 11.5, x0 = s.C - 11 * g, top = 44, k = phone ? 2.6 : 3.4;
    kids.push(K.caps(s.C, 18, '23 TASKS, 3 TRIALS EACH'));
    for (var c = 0; c < 23; c++) for (var t = 0; t < 3; t++) {
      var x = x0 + c * g, y = top + r + t * g, flaky = c === 20 && t === 2, bad = c > 20 || flaky;
      kids.push(O.el('rect', { x: x - r, y: y - r, width: 2 * r, height: 2 * r, rx: phone ? 2.5 : 4, fill: flaky ? 'var(--accent)' : 'var(--m-' + (bad ? 'peach' : 'mint') + '-3)', stroke: 'var(--d-ink)', 'stroke-width': O.SW }));
      if (bad) kids.push(O.el('path', { d: 'M' + (x - k) + ' ' + (y - k) + 'L' + (x + k) + ' ' + (y + k) + 'M' + (x + k) + ' ' + (y - k) + 'L' + (x - k) + ' ' + (y + k), stroke: 'var(--d-ink)', 'stroke-width': phone ? 1.5 : 2, fill: 'none' }));
    }
    var yb = top + 2 * r + 2 * g + 16;
    [['pass^3: all 3 trials pass', '20 of 23', 20], ['pass@3: 1 trial or more passes', '21 of 23', 21]].forEach(function (b, i) {
      var y = yb + i * 44, x2 = x0 + (b[2] - 1) * g + r;
      kids.push(O.el('path', { d: 'M' + (x0 - r) + ' ' + (y - 5) + 'V' + y + 'H' + x2 + 'V' + (y - 5), stroke: 'var(--d-ink)', 'stroke-width': O.SW, fill: 'none' }), O.note(x0 - r, y + 20, b[0]), O.note(x0 + 22 * g + r, y + 20, b[1], { anchor: 'end', strong: true }));
    });
    return { svg: O.svg(s.W, yb + 80, 'Twenty-three tasks with three trials each, as tiles. Twenty tasks pass all three trials. One task passes two trials and fails one: it is flaky. Two tasks fail all three trials. So pass^3 counts 20 of 23 tasks, and pass@3 counts 21 of 23 tasks.', kids), legend: null };
  }

  window.LESSON_FIGS = { trials: trials };
})();

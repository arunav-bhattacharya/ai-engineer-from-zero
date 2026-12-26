/* w15d6 · Ship it with its limits: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js) with
   choose-a-figure.md. The numbers come from the runs of labs/w15/d6_ship.py: 20 cases, 2 runs each. */
(function () {
  var K = window.OriginKinds;

  /* halves · chart. Claim: the graph is ahead only on the kept-back cases. Reason: four parts of a whole on one scale. */
  function halves(phone) {
    return K.rows(phone, 'SHARE OF RUNS SOLVED', [
      ['work cases, loop', '20 of 24', 20 / 24],
      ['work cases, graph', '20 of 24', 20 / 24],
      ['kept-back cases, loop', '12 of 16', 12 / 16],
      ['kept-back cases, graph', '16 of 16', 1, true]
    ], 'Solved runs. On the work cases, the loop and the graph both solve 20 of 24. On the kept-back cases, the loop solves 12 of 16 and the graph 16 of 16.');
  }

  window.LESSON_FIGS = { halves: halves };
})();

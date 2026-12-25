/* w08d12 · Harness engineering: the flat figures of the lesson page. One figure for each part; the kind comes from the text
   (figs/kinds.js). The numbers come from the labs of the lesson: w08/harness.py and w08/fault_grid.py on qwen3.5:4b. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* silent · chart. Claim: a loud FAILED marks each empty result, and the run ends sooner. Reason: the reader compares two
     numbers (question 1). From w08/fault_grid.py, 5 runs for each setup. The accent is the loud setup. */
  function silent(phone) {
    return K.rows(phone, 'SECONDS PER RUN, SAME EMPTY BILL', [
      ['silent ok: 0 of 5 marked failed', '7.3 s', 1],
      ['loud FAILED: 5 of 5 marked', '1.3 s', 1.3 / 7.3, true]
    ], 'Two bars for the same empty bill, 5 runs each. With a silent ok, the trace marked no failure in 0 of 5 runs, and a run took 7.3 seconds. With a loud FAILED, the trace marked 5 of 5 runs, and a run took 1.3 seconds. No answer had an invented amount.');
  }

  window.LESSON_FIGS = { silent: silent };
})();

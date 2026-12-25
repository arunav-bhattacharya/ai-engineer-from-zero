/* w08d12 · Harness engineering: the flat figures of the lesson page. One figure for each part; the kind comes from the text
   (figs/kinds.js). The numbers come from the labs of the lesson: w08/harness.py and w08/fault_grid.py on qwen3.5:4b. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* parts · anatomy. Claim: the loop picks the steps, and the harness around it decides how a run ends. Reason: one piece of
     code and its parts (question 2). The parts come from w08/harness.py. The accent is the tool time limit: the measured hang
     ran for more than 120 s without it. */
  function parts(phone) {
    return K.anatomy(phone, [
      { g: 'the harness: your code around the loop', t: 'time limit for each tool', s: 'a hung tool becomes FAILED', m: 'accent' },
      { t: 'steps and tokens', s: 'the run ends before the bill grows', m: 'stone' },
      { t: 'the agent loop', s: 'the model picks the next step', m: 'mint', 'in': true },
      { t: 'stop reason', s: 'answer, steps, budget or time', m: 'stone' },
      { t: 'saved state', s: 'a stopped run goes on', m: 'butter' },
      { t: 'trace', s: 'one line for each call and tool', m: 'lilac' }
    ], 'The parts of the harness in w08/harness.py. A time limit for each tool call turns a hung tool into a FAILED result. Limits for steps and tokens end the run before the bill grows. Inside is the agent loop, where the model picks the next step. A stop reason says why the run ended. A saved state lets a stopped run go on. A trace has one line for each model call and each tool call.');
  }

  /* silent · chart. Claim: a loud FAILED marks each empty result, and the run ends sooner. Reason: the reader compares two
     numbers (question 1). From w08/fault_grid.py, 5 runs for each setup. The accent is the loud setup. */
  function silent(phone) {
    return K.rows(phone, 'SECONDS PER RUN, SAME EMPTY BILL', [
      ['silent ok: 0 of 5 marked failed', '7.3 s', 1],
      ['loud FAILED: 5 of 5 marked', '1.3 s', 1.3 / 7.3, true]
    ], 'Two bars for the same empty bill, 5 runs each. With a silent ok, the trace marked no failure in 0 of 5 runs, and a run took 7.3 seconds. With a loud FAILED, the trace marked 5 of 5 runs, and a run took 1.3 seconds. No answer had an invented amount.');
  }

  /* grid · chart. Claim: each guard fired when its fault came up, and the silent ok left no mark. Reason: counts to compare
     (question 1). From w08/fault_grid.py, 5 runs for each fault. pending is not in it: its guard, the step limit, was not
     needed. The accent is the silent ok, the row with no guard. */
  function grid(phone) {
    return K.rows(phone, 'RUNS WHERE THE GUARD FIRED, OF 5', [
      ['hang: tool limit', '4', 4 / 5],
      ['raises: FAILED', '5', 1],
      ['empty ok, loud: FAILED', '5', 1],
      ['empty ok, silent: no guard', '0', 0, true],
      ['crash: resume at call 2', '5', 1]
    ], 'Five faults, 5 runs each. The tool limit fired in 4 runs of the hang fault; in the fifth run the model did not call the tool. FAILED fired in 5 of 5 runs for the exception and for the loud empty ok. The silent empty ok has no guard, so 0 of 5. The resume started at call 2 in 5 of 5 crashes.');
  }

  window.LESSON_FIGS = { parts: parts, silent: silent, grid: grid };
})();

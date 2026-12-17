/* w10d15 · Cost per successful task: the flat figures of the lesson page. One figure for each part; the kind comes from the text
   (figs/kinds.js). The numbers come from three runs of w10/cost_per_success.py and one run of --one, on the test Mac. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* formula · anatomy. Claim: one success cost 3,403 tokens, because the failed runs count too. Reason: one number and its
     parts (question 2): what goes above the line and what goes below it. The accent is the result. */
  function formula(phone) {
    return K.anatomy(phone, [
      { g: 'above the line: every run', t: '74,868 tokens', s: 'all 30 runs, also the 8 that failed', m: 'lilac' },
      { t: 'retries and tool results', s: 'already in the 74,868', m: 'lilac', 'in': true },
      { g: 'below the line: only passes', t: '22 passes', s: 'the runs whose answer met the check', m: 'mint' },
      { g: 'the result', t: '3,403 tokens per pass', s: '74,868 / 22', m: 'accent' }
    ], 'The cost per successful task as a fraction. Above the line: 74,868 tokens of all 30 runs, also the 8 that failed, with the retries and the tool results in them. Below the line: the 22 runs that passed their check. The result is 3,403 tokens per pass.');
  }

  /* calls · chart. Claim: each call reads the docs again, and the input grows. Reason: the input of each call on one scale
     (question 1). The values come from one run of --one (CALLS below). The accent is the largest call. */
  var CALLS = [[1208, 64], [1375, 32], [1451, 97]];   // input and output of each call, from --one
  function calls(phone) {
    var top = Math.max.apply(null, CALLS.map(function (c) { return c[0]; }));
    return K.rows(phone, 'INPUT TOKENS OF EACH CALL', CALLS.map(function (c, i) {
      return ['call ' + (i + 1) + ': ' + c[1] + ' out', c[0].toLocaleString('en-US'), c[0] / top, c[0] === top];
    }), 'One run of the messy task with all help docs, call by call. ' + CALLS.map(function (c, i) { return 'Call ' + (i + 1) + ' read ' + c[0] + ' input tokens and wrote ' + c[1] + '.'; }).join(' '));
  }

  /* messy · chart. Claim: on the messy task, the small model pays about 4 times the tokens for a success. Reason: three
     numbers on one scale (question 1). Medians of three runs. The accent is the small model with rules only. */
  function messy(phone) {
    return K.rows(phone, 'MESSY TASK: TOKENS PER PASS', [
      ['small model, all docs', '9,665', 9665 / 13320],
      ['small model, rules only', '13,320', 1, true],
      ['large model, rules only', '3,462', 3462 / 13320]
    ], 'Three bars, the median of three runs: the tokens for each pass of the messy task. The small model with all docs: 9,665. The small model with rules only: 13,320. The large model with rules only: 3,462.');
  }

  /* input · chart. Claim: the input is almost all of the tokens, and the docs are most of the input. Reason: two totals, each
     split in parts (question 1, split bars). Run 3: all docs 72,698 in and 2,170 out; rules only 27,746 in and 2,152 out.
     The accent is the part of the input that the docs add. */
  function input(phone) {
    var full = 72698 + 2170;
    return K.split(phone, 'TOKENS OF 30 TASKS', [
      { t: 'all docs', v: '74,868', parts: [[27746, 'lilac', 'input without docs'], [72698 - 27746, 'accent', ''], [2170, 'mint', 'output']] },
      { t: 'rules only', v: '29,898', len: (27746 + 2152) / full, parts: [[27746, 'lilac', 'input'], [2152, 'mint', 'output']] }
    ], 'Two bars on one scale. All docs: 74,868 tokens, of them 72,698 input and 2,170 output. About 45,000 of the input is the docs. Rules only: 29,898 tokens, of them 27,746 input and 2,152 output.');
  }

  /* report · chart. Claim: two easy reports make the same runs look a third cheaper. Reason: three numbers from the same runs on
     one scale (question 1). The accent is the honest number. */
  function report(phone) {
    return K.rows(phone, 'THE SAME 30 RUNS, IN TOKENS', [
      ['per run: 74,868 / 30', '2,496', 2496 / 3403],
      ['per pass, failed runs dropped', '2,330', 2330 / 3403],
      ['per pass, every run counted', '3,403', 1, true]
    ], 'Three bars from the same 30 runs. Tokens per run: 2,496. Tokens per pass with the failed runs dropped: 2,330. Tokens per pass with every run counted: 3,403, the honest number.');
  }

  window.LESSON_FIGS = { formula: formula, calls: calls, messy: messy, input: input, report: report };
})();

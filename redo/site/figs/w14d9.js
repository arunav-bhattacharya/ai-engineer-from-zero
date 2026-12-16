/* w14d9 · Design case practice: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   Part 1 has no figure: it is a scene and one sum (five cases of 20 minutes and a talk of 10), and a sentence says that.
   The sizes are calculated from the bytes in the pgvector README; labs/tests/test_cases.py checks them. */
(function () {
  var K = window.OriginKinds;

  /* parts · anatomy, flat. Claim: one empty part fails a design, even at 8 of 10. Reason: one design and its five parts (question 2). The accent is the empty part. */
  function parts(phone) {
    return K.anatomy(phone, [
      { g: 'One design: 8 of 10', t: 'Assumptions', s: '2 of 2' }, { t: 'Flow', s: '2 of 2' }, { t: 'Tests', s: '2 of 2' }, { t: 'Failures', s: '2 of 2' },
      { t: 'Cost', s: '0 of 2: the design fails', m: 'accent' }
    ], 'One design and its five parts. Assumptions, flow, tests and failures have 2 of 2 points each. Cost has 0 of 2. The total is 8 of 10, and the design fails because one part is at 0.');
  }

  /* credit · flow, flat. Claim: a credit needs a design that passes, not only a finished lesson. Reason: one design moves forward through checks, and nobody answers it (question 5). The credit itself is two numbers, 110 and 70, so a chart has no use. The accent is the score. */
  function credit(phone) {
    return K.flow(phone, [
      { t: 'The lesson', s: 'finished', m: 'peach' },
      { t: 'Your design', s: 'in the folder', m: 'lilac', under: 'no file: no credit' },
      { t: 'The score', s: '7 of 10, no 0', m: 'accent', under: 'a fail: no credit' },
      { t: 'One credit', s: '20 minutes less', m: 'mint' }
    ], [], 'The path to a credit in four stages. The lesson is finished. Your design is in the folder; with no file there is no credit. The checker scores it, and it needs 7 of 10 with no part at 0; a fail gives no credit. Then the case is credited once, and the practice is 20 minutes shorter.');
  }

  /* halves · compare, flat. Claim: the model does the language, and code does the exact part. Reason: the same three cases in two halves, and the difference is who does the work (question 3). The accent is the half of the code. */
  function halves(phone) {
    function half(head, m, list, tile) {
      return function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 20, w - 28, 36, m, head, { r: 7, strong: true }));
        list.forEach(function (t, i) { kids.push(K.cell(cx, top + 74 + i * 56, w - 28, 46, tile, t[0], { s: t[1], r: 7 })); });
      };
    }
    return K.panels(phone, [
      { cap: 'THE MODEL', h: 222, draw: half('the language', 'mint', [['Fact check', 'finds each fee claim'], ['Code review', 'drafts the comments'], ['Workflow', 'writes the summary']], 'lilac') },
      { cap: 'CODE', h: 222, draw: half('the exact part', 'accent', [['Fact check', 'looks up the fee table'], ['Code review', 'runs linters and tests'], ['Workflow', 'checks the totals']], 'sky') }
    ], 'The same three cases in two halves. The model does the language: it finds each fee claim, drafts the review comments, and writes the summary. Code does the exact part: it looks up the fee table, runs the linters and the tests, and checks the totals.');
  }

  /* talk · chart, flat. Claim: half of the talk goes to the flow and one failure. Reason: three times on one scale of ten minutes (question 1). The accent is the 5 minutes. */
  function talk(phone) {
    return K.rows(phone, 'MINUTES OF A TEN-MINUTE TALK', [['1. the problem and its numbers', '2 min', 0.2], ['2. the flow and one failure', '5 min', 0.5, true], ['3. tests, cost, the next step', '3 min', 0.3]],
      'Three bars on a scale of ten minutes. The problem and its numbers: 2 minutes. The flow and the failure that matters most: 5 minutes. Tests, cost and the next step: 3 minutes.');
  }

  /* sizes · chart, flat. Claim: one bit for each number makes the vectors about 30 times smaller. Reason: the reader compares three sizes on one scale (question 1). The accent is the 1-bit size. */
  function sizes(phone) {
    return K.rows(phone, 'GIGABYTES FOR 30 MILLION VECTORS', [['4 bytes a number', '92.4 GB', 1], ['2 bytes a number', '46.3 GB', 46.3 / 92.4], ['1 bit a number', '3.1 GB', 3.1 / 92.4, true]],
      'Three bars with the size of 30 million vectors of 768 numbers. With 4 bytes for each number: 92.4 gigabytes. With 2 bytes: 46.3 gigabytes. With 1 bit: 3.1 gigabytes.');
  }

  /* rubric · flow, flat. Claim: the checks come first, and the agent cannot change them. Reason: one paper moves forward through five stages (question 5). The accent is the checks. */
  function rubric(phone) {
    return K.flow(phone, [
      { t: 'The paper', s: 'one result', m: 'peach' },
      { t: 'The checks', s: 'locked first', m: 'accent' },
      { t: 'A small run', s: 'in a sandbox', m: 'sky' },
      { t: 'The full run', s: 'with a budget', m: 'sky' },
      { t: 'The report', s: 'also a failure', m: 'lilac' }
    ], [], 'A flow with five stages. The paper, with one result to reproduce. The checks, which a person approves before any code, and which the agent cannot change. A small run in a sandbox. The full run, with a budget. The report, which can also say that the result was not reproduced.');
  }

  window.LESSON_FIGS = { parts: parts, credit: credit, halves: halves, talk: talk, sizes: sizes, rubric: rubric };
})();

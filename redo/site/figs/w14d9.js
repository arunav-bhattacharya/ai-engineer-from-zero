/* w14d9 · Design case practice: the flat figures of the two extra cases. The kind comes from the text (figs/kinds.js).
   The sizes are calculated from the bytes in the pgvector README; labs/tests/test_cases.py checks them. */
(function () {
  var K = window.OriginKinds;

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

  window.LESSON_FIGS = { sizes: sizes, rubric: rubric };
})();

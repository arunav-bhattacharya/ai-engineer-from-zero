/* w01d8 · Prompts and context in one picture: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The sizes are the example call of part 2: 600 + 1,500 + 200 + 400 + 10 = 2,710 tokens. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* parts · chart. Claim: the question is under 1% of the call. Reason: five sizes to compare (question 1). The accent is the question. */
  function parts(phone) {
    var all = 2710, max = 1500, p = function (n) { return (100 * n / all).toFixed(n < 100 ? 1 : 0) + '%'; };
    return K.rows(phone, 'ONE CALL: 2,710 TOKENS', [
      ['policy sections', '1,500 · ' + p(1500), 1500 / max, false, 'lilac'], ['system rules', '600 · ' + p(600), 600 / max, false, 'sky'],
      ['last four turns', '400 · ' + p(400), 400 / max, false, 'peach'], ['summary of older chat', '200 · ' + p(200), 200 / max, false, 'peach'],
      ['the question', '10 · ' + p(10), 10 / max, true]
    ], 'Five parts of one support call of 2,710 tokens. Policy sections: 1,500 tokens, 55%. System rules: 600, 22%. The last four turns: 400, 15%. A summary of the older chat: 200, 7%. The question: 10 tokens, 0.4%.');
  }

  window.LESSON_FIGS = { parts: parts };
})();

/* w04d6 · Cutting hallucination: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The shares are OpenAI's fact quiz in part 6: 22 right, 52 abstained, 26 wrong; and 24 right, 75 wrong, the rest (1) abstained. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* outcomes · chart. Claim: almost the same accuracy, and three times the wrong answers. Reason: shares of a whole for two models
     (question 1). The accent is the wrong answers of the second model. */
  function outcomes(phone) {
    return K.split(phone, 'ANSWERS ON ONE FACT QUIZ, IN %', [
      { t: 'model 1', v: '22 right, 52 abstain, 26 wrong', parts: [[22, 'mint', 'right'], [52, 'stone'], [26, 'peach', 'wrong']] },
      { t: 'model 2', v: '24 right, 75 wrong', parts: [[24, 'mint', 'right'], [1, 'stone'], [75, 'accent', 'wrong']] }
    ], 'Two models on one fact quiz. Model 1 is right 22% of the time, says I do not know 52% of the time, and is wrong 26% of the time. Model 2 is right 24% of the time, almost never abstains, and is wrong 75% of the time. Accuracy alone ranks model 2 higher.');
  }

  window.LESSON_FIGS = { outcomes: outcomes };
})();

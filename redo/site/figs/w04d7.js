/* w04d7 · Build: ticket classifier: the flat figure of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers are the output of w04/classifier/noise.py. */
(function () {
  var K = window.OriginKinds;

  /* luck · chart. Claim: a small test set has a wide range of luck. Reason: three sizes to compare (question 1). The bar is the width of
     the range, in points. The accent is the test set of this lesson. */
  function luck(phone) {
    return K.rows(phone, 'HOW FAR 80% CAN MOVE', [
      ['20 tickets', '62% to 98%', 36 / 40, true], ['100 tickets', '72% to 88%', 16 / 40], ['400 tickets', '76% to 84%', 8 / 40]
    ], 'The rough 95 percent range of a score of 80%. With 20 tickets, 62% to 98%. With 100 tickets, 72% to 88%. With 400 tickets, 76% to 84%.');
  }

  window.LESSON_FIGS = { luck: luck };
})();

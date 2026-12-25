/* w01d2 · How an LLM writes text: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The chances are the four measured ones of part 3 (50.8, 18.7, 7.8 and 6.1 percent), as shares of 100, each to the power 1/T.
   The rest of each bar is the chance of the two other names. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* temp · chart. Claim: a low temperature moves the chance to the top token. Reason: the same two shares at three settings
     (question 1). The accent is the top token. */
  function temp(phone) {
    var rws = [['temperature 0.5', 85, 12], ['temperature 1', 61, 22], ['temperature 2', 43, 26]];
    return K.split(phone, 'CHANCE OF THE NEXT TOKEN', rws.map(function (r) {
      return { t: r[0], v: r[1] + '% and ' + r[2] + '%', parts: [[r[1], 'accent'], [r[2], 'mint'], [100 - r[1] - r[2], 'stone']].filter(function (p) { return p[0] > 0; }) };
    }), 'Three bars for the next token, with four measured chances as shares of 100%. At temperature 1, .next has 61% and .move 22%. At temperature 0.5, they have 85% and 12%. At temperature 2, they have 43% and 26%, and the two other names get the rest.');
  }

  window.LESSON_FIGS = { temp: temp };
})();

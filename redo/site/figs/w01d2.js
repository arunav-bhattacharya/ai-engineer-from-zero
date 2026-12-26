/* w01d2 · How an LLM writes text: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The chances are the measured ones of part 3 (74, 21, 3 and 2 percent, all other tokens as one), each to the power 1/T.
   The rest of each bar is the chance of 7 and of all other tokens. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* temp · chart. Claim: a low temperature moves the chance to the top token. Reason: the same two shares at three settings
     (question 1). The accent is the top token. */
  function temp(phone) {
    var rws = [['temperature 0.5', 92, 7], ['temperature 1', 74, 21], ['temperature 2', 53, 28]];
    return K.split(phone, 'CHANCE OF THE NEXT TOKEN', rws.map(function (r) {
      return { t: r[0], v: r[1] + '% and ' + r[2] + '%', parts: [[r[1], 'accent'], [r[2], 'mint'], [100 - r[1] - r[2], 'stone']].filter(function (p) { return p[0] > 0; }) };
    }), 'Three bars for the next token. All other tokens count as one. At temperature 1, 3 has 74% and 5 has 21%. At temperature 0.5, they have 92% and 7%. At temperature 2, they have 53% and 28%, and 7 and all others get the rest.');
  }

  window.LESSON_FIGS = { temp: temp };
})();

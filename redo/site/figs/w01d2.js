/* w01d2 · How an LLM writes text: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The chances are the made-up numbers of part 3: " on" 60% and " tomorrow" 30%, then 95% and 5% at a low temperature, and
   45% and 35% at a high temperature. The rest of each bar is the chance of all other tokens. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* temp · chart. Claim: a low temperature moves the chance to the top token. Reason: the same two shares at three settings
     (question 1). The accent is the top token, " on". */
  function temp(phone) {
    var rws = [['low temperature', 95, 5], ['as the model scores it', 60, 30], ['high temperature', 45, 35]];
    return K.split(phone, 'CHANCE OF THE NEXT TOKEN', rws.map(function (r) {
      return { t: r[0], v: r[1] + '% and ' + r[2] + '%', parts: [[r[1], 'accent'], [r[2], 'mint'], [100 - r[1] - r[2], 'stone']].filter(function (p) { return p[0] > 0; }) };
    }), 'Three bars for the next token after the same words, with made-up numbers. As the model scores it, " on" has 60% and " tomorrow" 30%. At a low temperature, " on" gets 95% and " tomorrow" 5%. At a high temperature, " on" gets 45% and " tomorrow" 35%, and other tokens get the rest.');
  }

  window.LESSON_FIGS = { temp: temp };
})();

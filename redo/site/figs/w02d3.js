/* w02d3 · Context window: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The sizes come from history_growth.py of the lesson: 500 tokens of instructions, 60 per question, 250 per reply, 20 calls. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* growth · chart. Claim: each call sends all earlier questions and answers again, so most of a late call is old text. Reason: five sizes
     to compare (question 1). The accent is the earlier chat in call 20. */
  function growth(phone) {
    var rws = [1, 5, 10, 15, 20].map(function (t, i) {
      var own = 500 + 60, hist = (t - 1) * 310, last = i === 4;
      return { t: 'call ' + t, v: (own + hist).toLocaleString('en-US') + ' tokens', len: (own + hist) / 6450, parts: hist ? [[own, 'lilac', last ? 'instructions, question' : null], [hist, last ? 'accent' : 'butter', last ? 'earlier chat' : null]] : [[own, 'lilac']] };
    });
    return K.split(phone, 'TOKENS IN ONE CALL', rws, 'The tokens that one call sends. Each call sends the instructions and a question, 560 tokens, plus all earlier questions and answers again. Call 1 sends 560 tokens, call 5 sends 1,800, call 10 sends 3,350, call 15 sends 4,900 and call 20 sends 6,450. In call 20, 5,890 tokens are the earlier chat.');
  }

  window.LESSON_FIGS = { growth: growth };
})();

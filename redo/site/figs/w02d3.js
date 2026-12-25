/* w02d3 · Context window: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The sizes come from history_growth.py of the lesson: 500 system tokens, 60 per question, 250 per reply, 20 turns. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* growth · chart. Claim: each turn sends all earlier turns again, so the input of the chat grows with the square. Reason: five sizes
     to compare (question 1). The accent is the resent history of turn 20. */
  function growth(phone) {
    var rws = [1, 5, 10, 15, 20].map(function (t, i) {
      var own = 500 + 60, hist = (t - 1) * 310, last = i === 4;
      return { t: 'turn ' + t, v: (own + hist).toLocaleString('en-US') + ' tokens', len: (own + hist) / 6450, parts: hist ? [[own, 'lilac', last ? 'own message' : null], [hist, last ? 'accent' : 'butter', last ? 'resent history' : null]] : [[own, 'lilac']] };
    });
    return K.split(phone, 'INPUT OF ONE TURN: 70,100 IN 20 TURNS', rws, 'The input tokens that one turn sends. Each turn sends its own message of 560 tokens, the system prompt and the question, plus all earlier turns again. Turn 1 sends 560 tokens, turn 5 sends 1,800, turn 10 sends 3,350, turn 15 sends 4,900 and turn 20 sends 6,450. Over 20 turns, the chat sends 70,100 input tokens, against 11,200 if each turn sent only its own message.');
  }

  window.LESSON_FIGS = { growth: growth };
})();

/* w14d1 · How AI interviews run: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The rounds, the minutes and the rules come from w14/loop.json in the lesson (see redo/RETROFIT.md, section 12, item 23). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* rounds · flow. Claim: the rule of one round does not go to the next round. Reason: one candidate moves through the rounds in order. The accent is the one round that gives a rule. */
  function rounds(phone) {
    return K.flow(phone, [
      { t: 'screen', s: '30 min', m: 'stone', under: 'a talk' },
      { t: 'take-home', s: '240 min', m: 'accent', under: 'AI is allowed' },
      { t: 'live coding', s: '60 min', m: 'stone', under: 'ask' },
      { t: 'design', s: '60 min', m: 'stone', under: 'ask' },
      { t: 'deep dive', s: '45 min', m: 'stone', under: 'a talk' }
    ], [], 'Five rounds of one interview loop, in order. The screen, 30 minutes, is a talk. The take-home, 240 minutes, allows AI. For live coding, 60 minutes, and for design, 60 minutes, the email gives no AI rule, so you ask. The deep dive, 45 minutes, is a talk.');
  }

  window.LESSON_FIGS = { rounds: rounds };
})();

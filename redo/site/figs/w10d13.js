/* w10d13 · Prompt experiments with a sealed test: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The three sets of twenty and their jobs come from part 2. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* splits · flow. Claim: what you read in a split decides what it can still prove. Reason: one prompt moves through three sets in order
     (question 5). The accent is selection, which shows numbers and never messages. */
  function splits(phone) {
    return K.flow(phone, [
      { t: 'tuning', s: '20 cases', m: 'lilac', under: 'read every failure' },
      { t: 'selection', s: '20 cases', m: 'accent', under: 'scores only' },
      { t: 'final', s: '20 cases, sealed', m: 'stone', under: 'opened once' }
    ], ['finalists', 'winner'], 'Sixty cases in three sets of twenty. Tuning: read every failure, change the prompt, and run again. Selection: compare the finalists, and see scores only, never messages. Final: sealed, and opened once for the winner, per release decision.');
  }

  window.LESSON_FIGS = { splits: splits };
})();

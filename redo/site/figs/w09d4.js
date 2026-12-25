/* w09d4 · Human approval steps: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The three parts and the SQLite table come from part 3 (approvals.py). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* pause · flow. Claim: the loop stops, the saved row waits, and the loop starts again from the row. Reason: one proposal moves through
     stages over time (question 5). The accent is the saved row, the only part that survives a restart. */
  function pause(phone) {
    return K.flow(phone, [
      { t: 'pause', s: 'save, then stop', m: 'lilac', under: 'loop ends' },
      { t: 'saved row', s: 'SQLite table', m: 'accent', under: 'survives a restart' },
      { t: 'decide', s: 'yes or no', m: 'peach', under: 'seconds or a day' },
      { t: 'resume', s: 'reads the row', m: 'mint', under: 'tool result' }
    ], [], 'An approval in three parts. Pause: the agent saves the proposal and stops the loop. The proposal waits as a row in a SQLite table, which survives a restart. Decide: a person answers, ten seconds or a day later, and the app records the answer. Resume: the loop starts again from the saved row, with a tool result such as scheduled or declined.');
  }

  window.LESSON_FIGS = { pause: pause };
})();

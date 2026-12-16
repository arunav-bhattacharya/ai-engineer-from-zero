/* w12d1 · Pick and scope the project: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers come from the try box of the lesson: 0.95 to the power of the steps (see redo/RETROFIT.md, section 12, item 23). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* steps · chart. Claim: each step that you add makes a good turn less likely. Reason: five numbers to compare. The accent is 12 steps, the plan that is too big. */
  function steps(phone) {
    return K.rows(phone, 'TURNS THAT WORK', [['1 step', '95%', 0.95], ['3 steps', '86%', 0.86], ['5 steps', '77%', 0.77], ['8 steps', '66%', 0.66], ['12 steps', '54%', 0.54, true]],
      'Five bars with the share of turns that work, when each step works 95 percent of the time. One step: 95 percent. Three steps: 86 percent. Five steps: 77 percent. Eight steps: 66 percent. Twelve steps: 54 percent.');
  }

  window.LESSON_FIGS = { steps: steps };
})();

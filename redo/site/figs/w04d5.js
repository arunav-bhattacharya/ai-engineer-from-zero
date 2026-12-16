/* w04d5 · Prompt templates and versions: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The four steps are the list of part 4. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* release · flow. Claim: the old version stays until the new one passes, so a rollback is one config change. Reason: one prompt moves
     through four steps in order (question 5). The accent is the old version that you keep. */
  function release(phone) {
    return K.flow(phone, [
      { t: 'copy', s: 'change the copy', m: 'lilac' }, { t: 'golden set', s: 'test the copy', m: 'stone' },
      { t: 'switch config', s: 'copy goes live', m: 'sky' }, { t: 'keep the old', s: 'never delete it', m: 'accent', under: 'rollback: one change' }
    ], [], 'Four steps to change a live prompt. Copy it to a new version and change the copy. Run the golden set on the copy. Switch the active version in config. Keep the old version, so a rollback is one config change.');
  }

  window.LESSON_FIGS = { release: release };
})();

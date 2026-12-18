/* The concept video of w01d6 (Evals in one picture): its flat figures (conceptvideo.py, panel kind figure).
   Each function gets phone (false in a video) and the state of the beat (st.beat), so the accent moves to the part
   that the voice names. Built with window.OriginKinds (redo/site/figs/kinds.js). */
(function () {
  var K = window.OriginKinds;

  /* loop · flow. Claim: an eval runs every case, grades every output, and runs again after each change. Reason: question 5,
     one thing (a test case) moves through stages. The boxes are the lesson diagram. The accent follows the voice. */
  function loop(phone, st) {
    var hot = [[3], [1, 2], [4], [2]][Math.min(st.beat || 0, 3)];
    var names = [['Test set', 'many cases'], ['Your app', 'the FAQ bot'], ['Outputs', 'every reply'], ['Checks', 'the grader'], ['Score', '18 of 20']];
    return K.flow(phone, names.map(function (b, i) { return { t: b[0], s: b[1], m: hot.indexOf(i) >= 0 ? 'accent' : 'stone' }; }), [],
      'An eval: the test set runs through your app, every output goes to the checks, and the checks give a score. Then you change one thing and run again.',
      'change one thing, run again');
  }

  window.CONCEPT_FIGS = { loop: loop };
})();

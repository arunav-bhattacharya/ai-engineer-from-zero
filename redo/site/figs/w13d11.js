/* w13d11 · Portfolio workshop: check each project in a clean folder: the flat figures of the lesson page. The kind comes from the text
   (figs/kinds.js). The file and the test count come from part 3 and its try box: 1 failed, 13 passed. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* clean · compare. Claim: the laptop finds the forgotten file, and the clean folder does not. Reason: one project in two places
     (question 3). The accent is the file that the manifest forgets, missing in the clean folder. */
  function clean(phone) {
    var w = phone ? 236 : 260;
    function side(isClean) {
      return function (cx, top, w0, kids) {
        kids.push(K.cell(cx, top + 20, w, 32, 'lilac', 'files in the manifest', { r: 5 }));
        kids.push(K.cell(cx, top + 64, w, 32, isClean ? 'accent' : 'stone', 'protected_starter.py', { r: 5, code: true, strong: isClean }));
        kids.push(K.mid(cx, top + 100, isClean ? 'not copied: missing' : 'found through the repo'));
        kids.push(O.tag(cx, top + 132, isClean ? '1 failed, 13 passed' : 'tests pass', { tone: isClean ? 'bad' : 'good' }));
      };
    }
    return K.panels(phone, [{ cap: 'YOUR LAPTOP', h: 146, draw: side(false) }, { cap: 'CLEAN FOLDER, PYTHON -S', h: 146, draw: side(true) }],
      'One project in two places. On your laptop, the editable install of the course folder finds protected_starter.py, so the tests pass. In the clean folder, only the files in the manifest are copied, and Python runs with -S. The forgotten file is missing, and the run gives 1 failed, 13 passed.');
  }

  window.LESSON_FIGS = { clean: clean };
})();

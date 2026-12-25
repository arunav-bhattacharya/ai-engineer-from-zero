/* w14d10 · The Kotlin path: the same helper on the JVM: the flat figures of the lesson page. The kind comes from the text
   (figs/kinds.js). The 23 tasks and the four compared results come from part 5 (kotlin/parity.py). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* lanes · flow. Claim: the same recorded inputs go through both paths, and four results are compared. Reason: one input moves through
     two lanes that meet again (question 5). The accent is the compare step. */
  function lanes(phone) {
    var s = K.size(phone), C = s.C, kids = [], d = phone ? 80 : 130, bw = phone ? 140 : 180, y1 = 30, y2 = 116, y3 = 246;
    kids.push(K.cell(C, y1, phone ? 220 : 240, 34, 'peach', '23 recorded tasks', { r: 6 }));
    [['Python path', -1], ['Kotlin path', 1]].forEach(function (p) {
      var x = C + p[1] * d;
      kids.push(O.link([[C + p[1] * 30, y1 + 22], [C + p[1] * 30, y1 + 44], [x, y1 + 44], [x, y2 - 28 - 7]], 'call', false));
      kids.push(K.cell(x, y2, phone ? 150 : bw, 50, 'sky', p[0], { s: 'clean folder', r: 7 }));
      kids.push(O.link([[x, y2 + 30], [x, y3 - 76], [C + p[1] * 30, y3 - 76], [C + p[1] * 30, y3 - 52 - 7]], 'call', false));
    });
    var bh = 40;
    kids.push(K.cell(C, y3 - 32, phone ? 160 : 180, bh, 'accent', 'compare 4 results', { r: 6, strong: true }));
    ['cited source ids', 'the decision', 'database rows', 'graded checks'].forEach(function (t, i) { kids.push(K.mid(C, y3 + 8 + i * 22, t)); });
    kids.push(O.tag(C, y3 + 8 + 3 * 22 + 30, '23/23 tasks the same', { tone: 'good' }));
    return { svg: O.svg(s.W, y3 + 8 + 3 * 22 + 50, 'The parity check. All 23 recorded tasks run on the Python path and on the Kotlin path, each in its own clean folder, on fresh data. Then four results are compared: the cited source ids, the decision, the database rows, and every graded check. The run reports 23 of 23 tasks the same.', kids), legend: null };
  }

  window.LESSON_FIGS = { lanes: lanes };
})();

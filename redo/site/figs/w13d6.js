/* w13d6 · Fix what evals found: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The counts come from part 3: 12 to 13 of 15 tasks, from two fixes and one new break. Which squares flip is only for show. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* flips · compare. Claim: one more pass can be two fixes and one new break. Reason: the same 15 tasks in two runs (question 3).
     The accent is the new break, which the score hides. */
  function flips(phone) {
    var s = K.size(phone), C = s.C, p = phone ? 19 : 34, w = p - 4, kids = [], x0 = C - (14 * p) / 2;
    var before = [1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1], after = before.slice(); after[3] = 1; after[8] = 1; after[5] = 0;
    [['before: 12 of 15', before], ['after: 13 of 15', after]].forEach(function (r, j) {
      var y = 34 + j * (phone ? 78 : 84);
      kids.push(O.note(x0 - w / 2, y - 18, r[0], { strong: j === 1 }));
      r[1].forEach(function (v, i) {
        var m = j && v !== before[i] ? (v ? 'mint' : 'accent') : v ? 'stone' : 'gone';
        kids.push(K.cell(x0 + i * p, y + 6, w, w, m, !phone && j && v !== before[i] ? (v ? 'F' : 'B') : '', { r: 3, strong: m === 'accent' }));
        if (phone && j && v !== before[i]) kids.push(K.mid(x0 + i * p, y + 34, v ? 'F' : 'B', { strong: !v }));
      });
    });
    var yl = 34 + (phone ? 78 : 84) + w + (phone ? 44 : 30);
    kids.push(K.mid(C, yl, phone ? 'F: fixed (2)   B: broke (1)' : 'F: fixed (2)   B: broke (1)   dashed: fails'));
    return { svg: O.svg(s.W, yl + 14, 'The same 15 tasks in two runs. Before, 12 pass. After, 13 pass: two tasks went from fail to pass, and one task went from pass to fail. The score rises by one, and it hides the new break.', kids), legend: null };
  }

  window.LESSON_FIGS = { flips: flips };
})();

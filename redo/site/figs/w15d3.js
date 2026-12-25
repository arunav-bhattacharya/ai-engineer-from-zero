/* w15d3 · Test the checker, then repair: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* grid · bars. Claim: one question more, and the checker rejects 16 of 20 bad reports. Three versions of the checker, 40 reports. */
  function grid(phone) {
    return K.rows(phone, 'BAD REPORTS REJECTED, OF 20', [['Rules, first letter rule', '8', 8 / 20, false, 'butter'], ['Rules, stricter letter rule', '12', 12 / 20, false, 'butter'], ['Rules, plus one question', '16', 16 / 20, true]],
      'Three bars on a scale of 20 bad reports. With the first letter rule, the checker rejects 8. With the stricter letter rule, 12. With one question to the model about the customer, 16. Each version accepts 16 of 20 good reports.');
  }

  /* three · three bars. Claim: with a checker, the wrong answers become solved or stopped. 36 runs each. Each number stands in its part. */
  function three(phone) {
    var s = K.size(phone), kids = [K.caps(s.C, 20, '36 RUNS EACH')], W = phone ? 304 : 520, x0 = s.C - W / 2, y = 54;
    [['Helper of today', [[7, 'mint', 'solved'], [15, 'accent', 'wrong out'], [14, 'butter', 'stopped']]], ['In the harness', [[9, 'mint', 'solved'], [27, 'accent', 'wrong out']]],
      ['With checker and repair', [[29, 'mint', 'solved'], [7, 'butter', 'stopped']]]].forEach(function (r) {
      var x = x0; kids.push(K.mid(s.C, y, r[0], { strong: true }));
      r[1].forEach(function (p) {
        var w = W * p[0] / 36; kids.push(K.cell(x + w / 2, y + 26, w, 28, p[1], '' + p[0], { strong: p[1] === 'accent' }), K.mid(x + w / 2, y + 58, p[2], { strong: p[1] === 'accent' })); x += w;
      });
      y += 94;
    });
    return { svg: O.svg(s.W, y - 18, 'Three bars of 36 runs. The helper of today: 7 solved, 15 wrong out, 14 stopped. In the harness: 9 solved, 27 wrong out. With checker and repair: 29 solved, 7 stopped, 0 wrong out by these rules.', kids), legend: null };
  }

  window.LESSON_FIGS = { grid: grid, three: three };
})();

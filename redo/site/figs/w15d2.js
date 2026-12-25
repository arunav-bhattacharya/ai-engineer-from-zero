/* w15d2 · Put the helper in a harness: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* resume · two processes, one run. Claim: after the crash, calls 1 and 2 come from the file. The tokens are the measured run of C-02. */
  function resume(phone) {
    var s = K.size(phone), kids = [], w = phone ? 72 : 130, h = 30, gap = phone ? 6 : 14, x0 = s.C - (4 * w + 3 * gap) / 2, y = 22;
    function line(t, cells) {
      kids.push(K.caps(s.C, y, t)); y += 14;
      cells.forEach(function (c, i) {
        if (!c) return;
        var cx = x0 + i * (w + gap) + w / 2;
        kids.push(K.cell(cx, y + h / 2, w, h, c[1], c[0], { r: 5, strong: c[1] === 'accent' }));
        if (c[2]) kids.push(K.mid(cx, y + h + 18, c[2]));
      });
      y += h + 48;
    }
    line('PROCESS 1', [['call 1', 'sky', '1,119'], ['call 2', 'sky', '1,618'], ['call 3', 'gone', 'crash']]);
    line('PROCESS 2, WITH --resume', [['call 1', 'mint', 'from the file'].slice(0, phone ? 2 : 3), ['call 2', 'mint', 'from the file'].slice(0, phone ? 2 : 3), ['call 3', 'accent', '1,734'], ['call 4', 'sky', '1,394']]);
    if (phone) kids.push(K.mid(x0 + w + gap / 2, y - 30, 'from the file'));
    return { svg: O.svg(s.W, y - 14, 'One run in two processes. Process 1 makes call 1 with 1,119 tokens and call 2 with 1,618 tokens, and it ends before the answer of call 3. Process 2 takes calls 1 and 2 from the file. It makes call 3 with 1,734 tokens and call 4 with 1,394 tokens.', kids), legend: null };
  }

  /* shift · two bars. Claim: the stopped runs became wrong answers. Two setups, 36 runs each. Each number stands under its part. */
  function shift(phone) {
    var s = K.size(phone), kids = [K.caps(s.C, 20, '36 RUNS EACH')], W = phone ? 304 : 520, x0 = s.C - W / 2, y = 54;
    [['Helper of today', [[7, 'mint', 'solved'], [15, 'accent', 'wrong out'], [14, 'butter', 'stopped']]], ['In the harness', [[9, 'mint', 'solved'], [27, 'accent', 'wrong out']]]].forEach(function (r) {
      var x = x0; kids.push(K.mid(s.C, y, r[0], { strong: true }));
      r[1].forEach(function (p) {
        var w = W * p[0] / 36; kids.push(K.cell(x + w / 2, y + 26, w, 28, p[1], '' + p[0], { strong: p[1] === 'accent' }), K.mid(x + w / 2, y + 58, p[2], { strong: p[1] === 'accent' })); x += w;
      });
      y += 94;
    });
    return { svg: O.svg(s.W, y - 18, 'Two bars of 36 runs. The helper of today: 7 solved, 15 wrong out, 14 stopped. In the harness: 9 solved, 27 wrong out, 0 stopped.', kids), legend: null };
  }

  window.LESSON_FIGS = { resume: resume, shift: shift };
})();

/* w15d6 · Ship it with its limits: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js) with
   choose-a-figure.md. The numbers come from the runs of labs/w15/d6_ship.py: 20 cases, 2 runs each. */
(function () {
  var K = window.OriginKinds;

  /* ends · split. Claim: from 8 solved runs to 36, and no wrong report out by the rules. Reason: a whole of 40 and its parts, two
     times. The accent is the wrong answer that leaves. */
  function ends(phone) {
    var s = K.size(phone), O = window.Origin, kids = [], BW = phone ? 312 : 560, x0 = s.C - BW / 2, y = 26;
    [['before', [[8, 'mint', '8 solved'], [20, 'accent', '20 wrong out'], [12, 'stone', '12 stopped']]], ['after', [[36, 'mint', '36 solved'], [4, 'stone', '4']]]].forEach(function (r) {
      var x = x0; kids.push(O.note(x0, y, r[0], { strong: true }));
      r[1].forEach(function (p) { var w = BW * p[0] / 40; kids.push(K.cell(x + w / 2, y + 28, w, 34, p[1], phone && p[0] === 8 ? '8' : p[2], { r: 4, strong: p[1] === 'accent' })); x += w; });
      y += 78;
    });
    kids.push(K.mid(s.C, y - 6, phone ? 'green: solved. grey: stopped' : 'green: solved. grey: stopped, a person takes the case'));
    return { svg: O.svg(s.W, y + 10, 'The ends of 40 runs. Before: 8 solved, 20 wrong answers out, 12 stopped. After: 36 solved, 0 wrong answers out by the rules, 4 stopped.', kids), legend: null };
  }

  /* honest · split. Claim: three of the 36 solved runs have a wrong letter. Reason: one whole of 40 and its parts, as 40 cells. */
  function honest(phone) {
    var s = K.size(phone), O = window.Origin, kids = [], n = phone ? 10 : 20, c = phone ? 26 : 26, g = 5, x0 = s.C - (n * c + (n - 1) * g) / 2, rows = 40 / n, y0 = 14;
    for (var i = 0; i < 40; i++) kids.push(K.rect(x0 + (i % n) * (c + g), y0 + Math.floor(i / n) * (c + g), c, c, i < 33 ? 'mint' : i < 36 ? 'accent' : 'stone', 4));
    var y = y0 + rows * (c + g) + 20, t = ['33 good', '3 with a wrong letter', '4 stopped'];
    if (phone) t.forEach(function (x, k) { kids.push(K.mid(s.C, y + k * 22, x, { strong: k === 1 })); });
    else t.forEach(function (x, k) { kids.push(K.mid(s.C + (k - 1) * 190, y, x, { strong: k === 1 })); });
    return { svg: O.svg(s.W, y + (phone ? 56 : 12), 'The 40 runs of the new helper as 40 cells. 33 are good, 3 pass the rules and have a wrong letter, and 4 stopped.', kids), legend: null };
  }

  /* pass · anatomy. Claim: a pass names what it checked. Reason: one record and its parts. The accent is the input that changed. */
  function pass(phone) {
    return K.anatomy(phone, [
      { g: 'the pass', t: 'ok: true', s: 'no open defect', m: 'mint' },
      { t: 'report: 347766e273d1', s: 'the hash of this exact report', m: 'lilac' },
      { t: 'input: payment', s: 'the hash of the row', m: 'stone' },
      { t: 'input: bill', s: 'the due date moved: stale', m: 'accent' },
      { t: 'input: accounts', s: 'the hash of the rows', m: 'stone' },
      { t: 'rules: longcase-rules-v1', s: 'a new rule makes it stale too', m: 'butter' }
    ], 'The pass that seal() makes for case C-02. It says that no defect is open. It holds the hash of the report, the hashes of the payment, the bill and the accounts, and the version of the rules. The due date of the bill moved after the check, so the pass is stale.');
  }

  /* halves · chart. Claim: the graph is ahead only on the kept-back cases. Reason: four parts of a whole on one scale. */
  function halves(phone) {
    return K.rows(phone, 'SHARE OF RUNS SOLVED', [
      ['work cases, loop', '20 of 24', 20 / 24],
      ['work cases, graph', '20 of 24', 20 / 24],
      ['kept-back cases, loop', '12 of 16', 12 / 16],
      ['kept-back cases, graph', '16 of 16', 1, true]
    ], 'Solved runs. On the work cases, the loop and the graph both solve 20 of 24. On the kept-back cases, the loop solves 12 of 16 and the graph 16 of 16.');
  }

  window.LESSON_FIGS = { ends: ends, honest: honest, pass: pass, halves: halves };
})();

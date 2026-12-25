/* w15d1 · Measure the helper on long cases: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* report · anatomy. Claim: one report has four parts, and each part needs the part before it. The values are the right answer of C-02. */
  function report(phone) {
    return K.anatomy(phone, [
      { g: 'Facts, copied from the data', t: 'PAY-302 · BILL-702 · R01 · 107.10', s: 'from the payment and the bill', m: 'sky' },
      { g: 'Plan, from the policy and the message', t: 'new payment · ACC-20 · 2027-01-12', s: 'the salary day of the customer', m: 'mint' },
      { g: 'Money, from the plan', t: 'fee 25 · late fee 30', s: 'the pay date is after the due date', m: 'butter' },
      { t: 'total 162.10', s: '107.10 + 25 + 30', m: 'accent' },
      { g: 'Letter, from the three parts above', t: 'payment, total, date, "approve"', s: '100 words or fewer', m: 'lilac' }
    ], 'The right report for case C-02. Facts: PAY-302, BILL-702, R01, 107.10. Plan: a new payment from ACC-20 on 2027-01-12. Money: fee 25, late fee 30, total 162.10. Letter: it names the payment, the total and the date, and asks for approval.');
  }

  /* ends · rows. Claim: in 15 of 36 runs a wrong answer goes out. Three numbers on one scale of 36 runs. */
  function ends(phone) {
    return K.rows(phone, 'RUNS OF 36', [['Solved', '7', 7 / 36, false, 'mint'], ['Wrong out', '15', 15 / 36, true], ['Stopped', '14', 14 / 36, false, 'butter']],
      'Three bars on a scale of 36 runs. Solved: 7. Wrong out: 15. Stopped: 14.');
  }

  /* circle · six rows of boxes. Claim: after call 2 the helper reads nothing new. The calls are the measured run of C-02. */
  function circle(phone) {
    var s = K.size(phone), kids = [], w = phone ? 84 : 104, h = 26, gap = 6, lab = phone ? 46 : 60, step = 3;
    var calls = [[['customer'], ['payment'], ['BILL-100', 1], ['code'], ['policy 1'], ['policy 2']], [['BILL-702', 2]]].concat([3, 4, 5, 6].map(function () { return [['policy 1', 3], ['policy 2', 3]]; }));
    var full = lab + step * w + (step - 1) * gap, x0 = s.C - full / 2, y = 14;
    calls.forEach(function (c, i) {
      kids.push(O.note(x0, y + h / 2 + 4.5, 'call ' + (i + 1), { strong: i === 1 }));
      c.forEach(function (b, k) {
        var cx = x0 + lab + (k % step) * (w + gap) + w / 2, cy = y + Math.floor(k / step) * (h + gap) + h / 2;
        kids.push(K.cell(cx, cy, w, h, b[1] === 1 ? 'peach' : b[1] === 2 ? 'accent' : b[1] === 3 ? 'gone' : 'sky', b[0], { r: 4, strong: b[1] === 2 }));
        if (i > 1 && k === 1) kids.push(O.note(cx + w / 2 + gap + 4, cy + 4.5, phone ? 'again' : 'read before'));
      });
      if (i === 1) kids.push(O.note(x0 + lab + w + gap + 4, y + h / 2 + 4.5, 'the right bill'));
      y += Math.ceil(c.length / step) * (h + gap) + 8;
    });
    kids.push(K.mid(s.C, y + 10, 'BILL-100 is only the example in the tool text'));
    return { svg: O.svg(s.W, y + 24, 'Six calls of one run. Call 1 reads the customer, the payment, BILL-100, the return code and two policy texts. BILL-100 does not exist. Call 2 reads the right bill, BILL-702. Calls 3 to 6 read the same two policy texts again.', kids), legend: null };
  }

  window.LESSON_FIGS = { report: report, ends: ends, circle: circle };
})();

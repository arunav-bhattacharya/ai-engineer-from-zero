/* The flat forms of a developer video: a card with two lines, a number, the list of questions of the full job, the three questions of "when", the two columns of dos and don'ts, a table that fills row by row. */
(function () {
  var k = KIT, t = k.work, KP = t.KP, B = t.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, u = k.dv = {};
  var LINE = '#E3E7EF';
  function fit(s, w, b) { if ((b ? k.tw2(s, 24, 650) : k.tw(s)) > w) throw new Error('too narrow: ' + s); }
  u.rule = function (x, y, w, o) { return part('<path d="M' + x + ',' + y + ' H' + (x + w) + '" stroke="' + LINE + '" stroke-width="1.6"/>', KP(o)); };
  // a card with a name and its meaning. o: the card, o2: the second line
  u.duo = function (x, y, w, a, b, o, c, f, o2) {
    fit(a, w - 42, 1); fit(b, w - 40);
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  u.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // the full job: QS = [[question, answer, sign]], rows = [{ num, q, ans: [beat, word], now }]. X 96, 452 wide
  u.LX = 96; u.LW = 452; u.LY = 112; u.RH = 92;
  u.list = function (QS, rows) {
    var LX = u.LX, LW = u.LW, LY = u.LY, RH = u.RH, s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (rows.length * RH + 16) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) {
      var y = LY + 8 + i * RH; if (i) s += u.rule(LX + 22, y, LW - 44, { on: 0 });
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 34) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 42.4, i + 1, { a: 'middle', s: t.bold }), KP({ on: r.num ? r.num[0] : 0, wait: r.num ? r.num[1] : 0, now: r.now || [] }));
      if (!r.q) return;
      fit(QS[i][0], LW - 62 - 46, 1); fit(QS[i][1], LW - 62 - 46);
      s += t.txt(LX + 62, y + 42, QS[i][0], { on: r.q[0], wait: r.q[1] }, B) + part(k.icon(QS[i][2], LX + LW - 28, y + 33), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.ans) s += t.txt(LX + 62, y + 74, QS[i][1], { on: r.ans[0], wait: r.ans[1] }, { c: 'k' }) + t.ok(LX + LW - 29, y + 66, { on: r.ans[0], wait: r.ans[1] });
    });
    return s;
  };
  // when to use it: P = [[question, detail, yes or no, choice, reason, beat of the question, word of the detail, beat of the choice, its word, word of the reason, colour, the other word]], last = [title, line, beat, word, word of the line]
  u.when = function (P, last) {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [108, 238, 368, 498];
    P.forEach(function (r, i) {
      var y = Y[i], at = 300 + i * 450, f = { on: 1, now: [r[5]], wait: at },      // all questions stand there from the first sentence on
         g = { on: r[7], now: [r[7]], wait: r[8] };
      s += u.num(112, y + 47, i + 1, { on: i ? 1 : 0, now: [r[5]], wait: 300 + i * 250 });
      s += u.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, { on: 1, wait: at + 150 });
      s += t.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10] || GREEN) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: t.bold }), KP(Object.assign({}, g, { now: [] })));
      s += u.duo(RX, y, RW, r[3], r[4], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[7], wait: r[9] });
      var b = i < P.length - 1 ? P[i + 1][5] : last && last[2]; if (!b) return; var z = { on: b, now: [], wait: 0 };
      s += t.ar('M' + (X + 60) + ',' + (y + 100) + ' V' + (Y[i + 1] - 18), [X + 60, Y[i + 1] - 6], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + 122, r[2] === 'Yes' ? 'No' : 'Yes', { c: 'k' }), KP(z));
    });
    if (last) s += u.duo(X, Y[P.length], W, last[0], last[1], { on: last[2], now: [last[2] + last[3]], wait: last[3] }, '#7FA487', 0, { on: last[2], wait: last[4] });
    return s;
  };
  // dos and don'ts: two lists of [rule, reason, beat, word of the rule, word of the reason]
  u.dos = function (D, N, o) {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = D.length > 3 ? 112 : 140; o = o || {};
    [['Do', '#E3EFE3', D], ['Do not', '#F6E9E3', N]].forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + c[2].length * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? (o.second || Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); }))) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H, m = (H - 112) / 2; fit(r[0], W - 76, 1); fit(r[1], W - 76);
        if (i) s += u.rule(x + 24, y, W - 48, { on: j ? (o.second || Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); }))) : 1, wait: 300 });
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40 + m) : k.tick(x + 35, y + 40 + m)) + text(x + 62, y + 48 + m, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(x + 62, y + 82 + m, r[1], { on: r[5] || r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return s;
  };
  // a table: xs = x of the columns, R = [{ on, cells: [[text, word]], h }], widths of the highlights: ws
  u.table = function (X, Y, W, xs, ws, heads, R, o) {
    o = o || {}; var HD = 60, H = o.h || 90, s = part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + R.length * H + 4) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>', KP({ on: 0 }));
    heads.forEach(function (h, i) { if (h) s += t.txt(xs[i], Y + 39, h, { on: i ? 1 : 0, wait: i * 200 }, B); });
    R.forEach(function (r, i) {
      var y = Y + HD + 2 + i * H + H / 2; if (i) s += u.rule(X + 24, y - H / 2, W - 48, { on: 0 });
      r.cells.forEach(function (c, q) { if (!c) return; fit(c[0], ws[q] - 16, !q); var b = c[2] || r.on; s += part((q ? '<rect class="hl" x="' + (xs[q] - 12) + '" y="' + (y - 25) + '" width="' + ws[q] + '" height="50" rx="8"/>' : '') + text(xs[q], y + 8, c[0], q ? c[3] || {} : B), KP({ on: b, now: q ? [b + (typeof c[1] === 'string' ? c[1].replace(/[+-]\d+$/, '') : '')] : [], wait: c[1] })); });
    });
    return s;
  };
})();
/* KIT.low: the studio, but a block falls from a lower place, so that it never covers the title of the step */
(function () { var st = KIT.studio, o = KIT.low = Object.create(st); o.drop = function (P, at, ms, up) { return st.drop(P, at, ms, Math.max(26, Math.min(up || 150, (P.y || 300) - 165))); }; })();

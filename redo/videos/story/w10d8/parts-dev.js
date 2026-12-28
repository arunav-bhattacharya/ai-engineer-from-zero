/* The flat layouts of the developer steps: a card with two lines, a table, a list of questions with answers, three questions with a choice, dos and don'ts. */
(function () {
  var k = KIT, w = k.work, part = k.part, text = k.text, arrow = k.arrow, KP = w.KP, B = w.B, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD;
  var fit = function (s, wd) { if (wd) throw new Error('too wide: ' + s); };
  var d = {
    LOC: ['#E3EFE3', '#7FA487'], GIT: ['#E9E2F1', '#A08FB5'], CLI: ['#DCE5F4', '#8DA3C4'], GREY: ['#F1F3F7', '#AEB8CB'], WARM: ['#F6E9E3', '#C79C8C'],
    num: function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); },
    // a sheet with a name and what it means. c: its edge; f: the look of line 2; o2: the time of line 2
    duo: function (x, y, W, a, b, o, c, f, o2) {
      [a, b].forEach(function (q, i) { fit(q, k.tw2(q, 24, i ? 500 : 650) + 44 > W); });
      return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
    },
    // a table. C: x of the columns; heads; rows: [[cell, on, '@word'], ...]; every cell comes at its word. o: { w0: weight of column 1, H, HD }
    table: function (x, y, W, C, heads, rows, o) {
      o = o || {}; var H = o.H || 82, HD = o.HD || 60, s = part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="' + (HD + rows.length * H + 4) + '" rx="12"/><path d="M' + x + ',' + (y + HD) + ' H' + (x + W) + '" stroke="#C9D3E6" stroke-width="2"/>', KP({ on: 0 }));
      heads.forEach(function (h, i) { if (h) s += part(text(C[i], y + HD / 2 + 9, h, B), KP({ on: 0 })); });
      rows.forEach(function (r, i) { var cy = y + HD + 2 + i * H + H / 2; if (i) s += part('<path d="M' + (x + 24) + ',' + (cy - H / 2) + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
        r.forEach(function (c, j) { if (!c) return; var right = j < C.length - 1 ? C[j + 1] : x + W - 6; fit(c[0], C[j] + k.tw2(c[0], 24, j ? 500 : 650) > right - 8); s += part((j || o.hl0 ? '<rect class="hl" x="' + (C[j] - 14) + '" y="' + (cy - 25) + '" width="' + (right - C[j] - 6) + '" height="50" rx="8"/>' : '') + text(C[j], cy + 8, c[0], j ? c[3] || {} : B), KP({ on: c[1], now: j || o.hl0 ? [c[1] + (typeof c[2] === 'string' ? c[2].replace(/[+-]\d+$/, '') : '')].map(function (q) { return /@/.test(q) ? q : c[1]; }) : [], wait: c[2] })); }); });
      return s;
    },
    // the list of questions at the left. Q: [question, sign, answer]; T: { num, q, ans } = [beat, word]; now: beats
    list: function (Q, T, o) {
      o = o || {}; var X = o.x || 96, W = o.w || 452, Y = o.y || 112, H = o.H || 92, s = part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (Q.length * H + 16) + '" rx="12"/>', KP({ on: 0 }));
      Q.forEach(function (q, i) { var t = T[i] || {}, y = Y + 8 + i * H, z = [0, 0], on = t.num || z; fit(q[0], k.tw2(q[0], 24, 650) + 100 > W); fit(q[2], k.tw(q[2]) + 100 > W);
        s += (i ? part('<path d="M' + (X + 22) + ',' + y + ' H' + (X + W - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '') + part('<rect class="hl" x="' + (X + 9) + '" y="' + (y + 7) + '" width="' + (W - 18) + '" height="' + (H - 14) + '" rx="9"/><circle cx="' + (X + 34) + '" cy="' + (y + 34) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(X + 34, y + 42.4, i + 1, { a: 'middle', s: w.bold }), KP({ on: on[0], wait: on[1], now: t.now || [] }));
        if (t.q) s += w.txt(X + 62, y + 42, q[0], { on: t.q[0], wait: t.q[1] }, B) + part(k.icon(q[1], X + W - 28, y + 33), KP({ on: t.q[0], wait: t.q[1] }));
        if (t.ans) s += w.txt(X + 62, y + 74, q[2], { on: t.ans[0], wait: t.ans[1] }, { c: 'k' }) + w.ok(X + W - 29, y + 66, { on: t.ans[0], wait: t.ans[1] }); });
      return s;
    },
    // questions from top to bottom, and the best choice at the right. P: [question, line 2, word on the arrow, choice, line 2, beat q, beat a, word of line 2 left, word of the choice, word of line 2 right, word on the arrow down]
    when: function (P, o) {
      o = o || {}; var X = 146, W = o.w || 474, RX = o.rx || 752, RW = 1184 - RX, G = o.g || 130, Y0 = o.y || 108, s = '';
      P.forEach(function (r, i) { var y = Y0 + i * G, g = { on: r[6], now: [r[6]], wait: r[8] };
        s += d.num(112, y + 47, i + 1, { on: o.n || 0, now: [r[5]], wait: o.n ? (o.nw || 0) : 0 }) + d.duo(X, y, W, r[0], r[1], { on: r[5], now: [r[5]], wait: 0 }, '#8DA3C4', 0, { on: r[5], wait: r[7] });
        s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, GREEN) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + d.duo(RX, y, RW, r[3], r[4], g, '#7FA487', {}, { on: r[6], wait: r[9] });
        if (r[10]) { var z = { on: P[i + 1] ? P[i + 1][5] : r[11], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 100) + ' V' + (y + G - 18), [X + 60, y + G - 6], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + G - 8, r[10], { c: 'k' }), KP(z)); } });
      return s;
    },
    // two columns of rules. L, R: [rule, reason, beat, word of the rule, word of the reason]
    dos: function (L, R, o) {
      o = o || {}; var W = 532, X = [96, 652], Y = o.y || 110, HD = 56, n = Math.max(L.length, R.length), H = o.H || (n > 3 ? 112 : 140), s = '';
      [['Do', GREEN, '#E3EFE3', L], ['Do not', BAD, '#F6E9E3', R]].forEach(function (c, j) { var x = X[j];
        s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[2] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[3].map(function (r) { return parseInt(r[2], 10); })) : 0 }));
        c[3].forEach(function (r, i) { var y = Y + HD + 4 + i * H, m = y + H / 2 - 56; fit(r[0], k.tw2(r[0], 24, 650) + 76 > W); fit(r[1], k.tw(r[1]) + 76 > W);
          if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[3].map(function (r) { return parseInt(r[2], 10); })) : 0 }));
          s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, m + 40) : k.tick(x + 35, m + 40)) + text(x + 62, m + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, m + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
      return s;
    },
    // words of a message with a highlight behind it
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f || {}); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(o)); },
    ring: function (x, y, W, h, o, bad) { return part('<rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + h + '" rx="7" fill="none" stroke="' + (bad ? BAD : GREEN) + '" stroke-width="2.8"/>', KP(o)); }
  };
  // the server: a block with its tile. The sign 'node' of w.block is an older one of the engine
  d.server = function (x, y, W, h, o) { var tx = x + W / 2 - (k.tw2('Server', 24, 650) + 38) / 2; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="' + (h + 12) + '" rx="14"/><rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + h + '" rx="10" fill="' + d.LOC[0] + '" stroke="' + d.LOC[1] + '" stroke-width="1.6"/>' + k.known('node', tx + 15, y + h / 2, 30) + text(tx + 38, y + h / 2 + 8.2, 'Server', B), KP(o)); };
  k.d3 = d;
})();

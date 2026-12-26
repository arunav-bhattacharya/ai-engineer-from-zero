/* The helpers of the developer scenes that the lessons share: two-line cards, numbers, the three questions, dos and don'ts, a table that fills row by row. */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, line = '#E3E7EF';
  var fit = function (s, w, x, b) { s = String(s).replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, 'x'); if ((b ? k.tw2(s, 24, 650) : k.tw(s)) + x > w) throw new Error('card too narrow: ' + s); };
  var h = {
    // a sheet with two lines: a name and what it means. c: the colour of its edge, f: the look of the second line, o2: when the second line comes
    duo: function (x, y, w, a, b, o, c, f, o2) { fit(a, w, 42, 1); fit(b, w, 42); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] }))); },
    num: function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); },
    // three questions, top to bottom: [question, example, 'Yes', choice, why, beat of the question, beat of the choice, word of the example, word of the choice, word of the why]
    ask3: function (P, first, o) { o = o || {}; var s = '', X = 146, W = o.w || 494, RX = X + W + 112, RW = 1184 - RX, Y = o.y || [128, 298, 468];
      P.forEach(function (r, i) { var y = Y[i], f = { on: r[5], now: [r[5]], wait: 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
        s += h.num(112, y + 47, i + 1, { on: 1, wait: first ? k.when(1, first, 0) + i * 250 : i * 200 }) + h.duo(X, y, W, r[0], r[1], { on: 1, now: [r[5]], wait: first ? k.when(1, first, 0) + i * 250 : i * 200 }, '#8DA3C4', 0, { on: r[5], wait: r[7] });
        s += t.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, GREEN) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: t.bold }), KP(Object.assign({}, g, { now: [] }))) + h.duo(RX, y, RW, r[3], r[4], g, '#7FA487', {}, { on: r[6], wait: r[9] });
        if (i < P.length - 1) { var z = { on: P[i + 1][5], wait: 0 }; s += t.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 22), [X + 60, Y[i + 1] - 10], z, '#8793AC', { a: 90 }) + part(text(X + 80, (y + 94 + Y[i + 1]) / 2 + 8, r[10] || 'No', { c: 'k' }), KP(z)); } });
      return s; },
    // two columns: L, R = [[rule, reason, beat, word, word of the reason], ...]
    dos: function (L, R) { var s = '', W = 532, Y = 110, HD = 56, H = Math.min(112, 460 / Math.max(L.length, R.length));
      [['Do', '#E3EFE3', L], ['Do not', '#F6E9E3', R]].forEach(function (c, j) { var x = [96, 652][j];
        s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + c[2].length * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; fit(r[0], W, 76, 1); fit(r[1], W, 76);
          if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="' + line + '" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 1 }));
          s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
      return s; },
    // a table: heads, x of the columns, rows = [{ on, c: [[text, word], ...] }]
    grid: function (X, Y, W, C, heads, rows, H, o) { o = o || {}; var HD = 60; H = H || 82;
      var s = part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + rows.length * H + 4) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>', KP({ on: 0 }));
      heads.forEach(function (q, i) { if (q) s += t.txt(C[i], Y + 39, q, { on: 1, wait: i * 200 }, B); });
      rows.forEach(function (r, i) { var y = Y + HD + 2 + i * H + H / 2; if (i) s += part('<path d="M' + (X + 24) + ',' + (y - H / 2) + ' H' + (X + W - 24) + '" stroke="' + line + '" stroke-width="1.6"/>', KP({ on: 0 }));
        r.c.forEach(function (q, j) { var on = q[2] || r.on, w = (C[j + 1] || X + W - 6) - C[j]; fit(q[0], w, 14); s += part((j ? '<rect class="hl" x="' + (C[j] - 14) + '" y="' + (y - 25) + '" width="' + (w - 2) + '" height="50" rx="8"/>' : '') + text(C[j], y + 8, q[0], q[3] || (j ? {} : B)), KP({ on: on, now: j && q[1] ? [on + (typeof q[1] === 'string' ? q[1] : '')] : [], wait: q[1] })); }); });
      return s; }
  };
  k.hw = h;
})();

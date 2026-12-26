/* Parts of the developer steps: a card with two lines, a numbered question with its answer, the two columns of dos and don'ts, a table that fills cell by cell. */
(function () {
  var k = KIT, t = k.work, KP = t.KP, B = t.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN;
  var d = k.dn = {
    num: function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); },
    // a name and one line under it. o2: the options of the second line
    duo: function (x, y, w, a, b, o, c, o2, f) {
      [a, b].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 44 > w) throw new Error('card too narrow: ' + q); });
      return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || {}), KP(Object.assign({}, o, { now: [] }, o2)));
    },
    // questions from top to bottom, the answer at the right: [question, small line, 'Yes', answer, small line, beat of the question, beat of the answer, word of the small line, word of the answer, word of its small line, colour]
    ask: function (P, o) {
      o = o || {}; var s = '', X = 146, W = o.w || 500, RX = X + W + 118, RW = 1184 - RX, Y0 = o.y || 130, H = o.h || 160;
      P.forEach(function (r, i) {
        var y = Y0 + i * H;
        s += d.num(112, y + 47, i + 1, { on: 0, now: [r[5]] }) + d.duo(X, y, W, r[0], r[1], { on: r[5], now: [r[5]], wait: 0 }, '#8DA3C4', { on: r[5], wait: r[7] }, { c: 'k' });
        s += t.ar('M' + (X + W + 12) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[6], now: [r[6]], wait: r[8] }, r[10] || GREEN) + part(text((X + W + RX) / 2, y + 33, r[2], { a: 'middle', s: t.bold }), KP({ on: r[6], wait: r[8] }));
        s += d.duo(RX, y, RW, r[3], r[4], { on: r[6], now: [r[6]], wait: r[8] }, r[10] || '#7FA487', { on: r[6], wait: r[9] });
      });
      return s;
    },
    // two columns. A rule: [name, reason, beat, word of the name, word of the reason, or [beat, word]]
    dos: function (L, R, o) {
      o = o || {}; var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, n = Math.max(L.length, R.length), H = o.h || (n > 3 ? 112 : 138);
      [['Do', '#E3EFE3', L], ['Do not', '#F6E9E3', R]].forEach(function (c, j) {
        var x = X[j]; s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0 }));
        c[2].forEach(function (r, i) {
          var y = Y + HD + 4 + i * H, m = y + (H - 112) / 2; if (k.tw2(r[0], 24, 650) + 78 > W || k.tw(r[1]) + 78 > W) throw new Error('rule too long: ' + r[0] + ' / ' + r[1]);
          if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0 }));
          s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, m + 40) : k.tick(x + 35, m + 40)) + text(x + 62, m + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] }));
          s += t.txt(x + 62, m + 82, r[1], Array.isArray(r[4]) ? { on: r[4][0], wait: r[4][1] } : { on: r[2], wait: r[4] }, { c: 'k' });
        });
      });
      return s;
    },
    // a table. C: x of each column. R: rows of cells [text, beat, word, look]; an empty cell is ''
    table: function (X, Y, W, C, heads, R, o) {
      o = o || {}; var H = o.h || 70, HH = Math.min(48, H - 6), HD = 56, s = part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + R.length * H + 4) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + heads.map(function (h, i) { return h ? text(C[i], Y + 37, h, B) : ''; }).join(''), KP({ on: o.on || 0, wait: o.wait }));
      R.forEach(function (r, i) {
        var y = Y + HD + 2 + i * H + H / 2; if (i) s += part('<path d="M' + (X + 24) + ',' + (y - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: o.on || 0, wait: o.wait }));
        r.forEach(function (c, q) { if (!c) return; var end = (C[q + 1] || X + W) - 16, w = end - C[q] + 12; if (k.tw(c[0]) > w - 14) throw new Error('cell too narrow: ' + c[0]); s += part('<rect class="hl" x="' + (C[q] - 12) + '" y="' + (y - HH / 2) + '" width="' + w + '" height="' + HH + '" rx="8"/>' + text(C[q], y + 8, c[0], c[3] || {}), KP({ on: c[1], now: q || o.first ? [c[1] + (typeof c[2] === 'string' ? c[2].replace(/[+-]\d+$/, '') : '')] : [], wait: c[2] })); });
      });
      return s;
    }
  };
})();

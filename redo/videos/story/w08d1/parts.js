/* The parts that several steps of this video share: a card with two lines, numbers, a table, the three questions, two columns, squares for runs, and the shoe shop of step 3. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, w = k.work, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = { s: w.bold }, GREY = { c: 'k' };
  var need = function (t, W, b) { if ((b ? k.tw2(t, 24, 650) : k.tw(t)) > W) throw new Error('too narrow: ' + t); };
  var g = Object.assign({}, w, {
    B: B, GREY: GREY, LOC: ['#E3EFE3', '#7FA487'], SKY: ['#DCE5F4', '#8DA3C4'], PLUM: ['#E9E2F1', '#A08FB5'], SAND: ['#F1F3F7', '#AEB8CB'], ROSE: ['#F6E9E3', '#C79C8C'],
    num: function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); },
    mid: function (x, y, t, o, f) { return part(text(x, y, t, Object.assign({ a: 'middle' }, f)), KP(o)); },
    // two lines: a name and what it means. o2: the time of the second line
    duo: function (x, y, W, a, b, o, c, f, o2) { need(a, W - 42, 1); need(b, W - 42); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || GREY), KP(o2 || Object.assign({}, o, { now: [] }))); },
    // a table. C: x of the columns, heads: [text, options], rows: [[text, options, look, width of the highlight], ...]
    grid: function (X, Y, W, HD, H, C, heads, rows, o0) {
      var s = part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + rows.length * H + 4) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>', KP(o0 || { on: 0 }));
      heads.forEach(function (h, i) { if (h) s += w.txt(C[i], Y + HD / 2 + 9, h[0], h[1], B); });
      rows.forEach(function (r, j) { var y = Y + HD + 2 + j * H + H / 2; if (j) s += part('<path d="M' + (X + 24) + ',' + (y - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP(o0 || { on: 0 }));
        r.forEach(function (c, i) { if (!c) return; if (typeof c === 'function') { s += c(y); return; } var cw = c[3] || (C[i + 1] || X + W) - C[i] - 8; need(c[0], cw - 14, c[2] === B); s += part('<rect class="hl" x="' + (C[i] - 12) + '" y="' + (y - 25) + '" width="' + cw + '" height="50" rx="8"/>' + text(C[i], y + 8, c[0], c[2] || {}), KP(c[1])); }); });
      return s;
    },
    // three questions from top to bottom, the choice for each at the right, and a last box. P: [question, small line, answer, choice, why, beat of the question, beat of the answer, word of the small line, word of the answer, word of the why, main]
    ask3: function (P, last, first) {
      var s = '', X = 146, W = 500, RX = 772, RW = 412, Y = [108, 238, 368, 498];
      P.forEach(function (r, i) {
        var y = Y[i], f = { on: i ? r[5] : 0, now: [r[5]], wait: 0 }, q = { on: r[6], now: [r[6]], wait: r[8] }, c = r[10] ? NAVY : GREEN;
        s += g.num(112, y + 47, i + 1, { on: 0, now: [r[5]] }) + g.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, i ? { on: r[5], wait: r[7] } : { on: 1, wait: 300 });
        s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], q, c) + g.mid((X + W + RX) / 2, y + 34, r[2], Object.assign({}, q, { now: [] }), B) + g.duo(RX, y, RW, r[3], r[4], q, r[10] ? NAVY : '#7FA487', {}, { on: r[6], wait: r[9] });
        if (r[11]) { var z = { on: r[11], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 100) + ' V' + (Y[i + 1] - 18), [X + 60, Y[i + 1] - 6], z, '#8793AC', { a: 90 }) + w.txt(X + 80, y + 122, r[2] === 'Yes' ? 'No' : 'Yes', z, GREY); }
      });
      if (last) s += g.duo(last[5] || X, Y[3], last[6] || W, last[0], last[1], { on: last[2], now: [last[2]], wait: last[3] }, '#C07F6E', 0, { on: last[2], wait: last[4] });
      return s;
    },
    // two columns: do and do not. A rule: [text, reason, beat, word, word of the reason]
    dos: function (A, Z) {
      var s = '', W = 532, Y = 110, HD = 56, H = 112;
      [['Do', '#E3EFE3', A, 96], ['Do not', '#F6E9E3', Z, 652]].forEach(function (c, j) {
        var x = c[3]; s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + c[2].length * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; need(r[0], W - 76, 1); need(r[1], W - 76);
          if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
          s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, GREY); }); });
      return s;
    },
    // one run as a square: x (invented or wrong), v (right), - (no answer), ? (asks), o (no amount invented)
    sq: function (x, y, c) { var m = x + 21, R = '#C07F6E'; return '<rect x="' + x + '" y="' + (y - 21) + '" width="42" height="42" rx="7" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8' }[c] || '#F6F8FC') + '" stroke="' + ({ x: R, v: GREEN }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + (c === 'x' ? '<path d="M' + (m - 8) + ',' + (y - 8) + ' l16,16 m0,-16 l-16,16" stroke="' + R + '" stroke-width="3" stroke-linecap="round"/>' : c === 'v' ? k.tick(m, y) : c === '-' ? '<path d="M' + (m - 8) + ',' + y + ' h16" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' : c === '?' ? text(m, y + 8.4, '?', { a: 'middle', s: w.bold }) : '<circle cx="' + m + '" cy="' + y + '" r="4" fill="#8793AC"/>'); },
    // a row of runs: 'xxxvvv'; at: { x: [beat, word], ... } the time of each kind
    runs: function (x, y, L, per, at) { var n = {}; return L.split('').map(function (c, i) { n[c] = (n[c] || 0) + 1; var a = at[c]; return part(g.sq(x + (i % per) * 49, y + Math.floor(i / per) * 49, c), KP({ on: a[0], wait: k.when(a[0], a[1], 0) + n[c] * 70 })); }).join(''); },
    // ---- the shoe shop (step 3)
    A: { x: 316, y: 340, f: 1.28 }, Z: { x: 944, y: 340, f: 1.28 },
    MATE: { who: 'Nina', top: '#5A6884', topD: '#46536E', hair: '#4A3428', long: 1, skin: '#A97C5F', skinD: '#946A50' }, SELLER: { who: 'Daniel', top: '#5E9698', topD: '#47787B', hair: '#2F2A2A', beard: 1 },
    man: function (G, u, v, c, o, f) { var p = w.at(G, u, v); return k.solid(draw('Figure', p[0], p[1], G.f, Object.assign({}, c, f)), o, k.halo(p[0], p[1], 30 * G.f, 14 * G.f)); },
    slip: function (nr) { return '<rect x="-25" y="-28" width="50" height="56" rx="6" fill="#fff" stroke="' + NAVY + '" stroke-width="1.8"/><path d="M-15,-16 H15 M-15,-7 H6" fill="none" stroke="' + NAVY + '" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>' + (nr || text(0, 19, '14', { a: 'middle', s: w.bold })); }
  });
  k.g = g;
})();

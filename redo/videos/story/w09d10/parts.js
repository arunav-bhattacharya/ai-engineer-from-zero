/* The helpers of this video: flat windows, sheets, blocks. The same set as in w07d1. Objects: objects-print.js (the copy shop). No new objects. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, n = P.n, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  // ---- a person who sits behind a desk. o.who: the look; o.kind: 'laptop' (a desk with a laptop) or 'exam' (two sheets of paper; o.full: the left one has notes)
  K.WorkDesk = function (x, y, o) {
    o = o || {}; var p = Q(x, y, -4, 15), s = o.who ? '<g transform="translate(' + n(p[0]) + ' ' + n(p[1] + 11) + ')">' + K.Figure(0, 0, Object.assign({ sit: 1, pose: 'type' }, o.who, { flip: 1 })) + '</g>' : '';
    if (o.kind !== 'exam') return s + K.Desk(x, y, {});
    s += K.TeacherDesk(x, y, {});
    return s + [[-17, 0], [10, 1]].map(function (c, i) {
      var f = function (u, v) { var q = Q(x, y, c[0] + u, c[1] + v, 28.4); return n(q[0]) + ',' + n(q[1]); }, l = '', j;
      if (i || o.full) for (j = 0; j < (i ? 1 : 5); j++) l += P.stroke('M' + f(-7, 6 - j * 3) + ' L' + f(i ? 1 : [7, 5, 8, 4, 6][j], 6 - j * 3), i ? '#2C4273' : '#9AA8C0', 1);
      return '<path d="M' + f(-10, -9) + ' L' + f(10, -9) + ' L' + f(10, 9) + ' L' + f(-10, 9) + ' Z" fill="' + (i ? '#fff' : '#F6EFD9') + '" stroke="#8793AC" stroke-width=".8" stroke-linejoin="round"/>' + l;
    }).join('');
  };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    pic: function (name, x, y, z, o, f, r) { r = r || [24, 11]; return part(halo(x, y, r[0] * z, r[1] * z) + draw(name, x, y, z, f || {}), KP(o)); },
    who: function (name, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, k.CAST[name] || name, f)) + (tag === 0 ? '' : label(x, y + 40, tag || name)), o); },
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    // a line of code or output with its own highlight. w: the width of the bar; bad: a red bar
    line: function (x, y, w, s, o, bad) { return part(k.hi(x, y, w, bad) + k.mono(x + 12, y + 8, s), Object.assign({ cls: 'code' }, o)); },
    // a sheet with lines of code: lines = [[html, options of the line]]; o: options of the sheet; c: its colour; H: the height of a line
    code: function (x, y, w, title, lines, o, c, H) { H = H || 42; return t.paper(x, y, w, 80 + lines.length * H, title, c || '#8793AC', o) + lines.map(function (l, i) { return t.line(x + 12, y + 90 + i * H, w - 24, l[0], l[1] || { on: o.on, wait: o.wait, off: o.off }, l[2]); }).join(''); },
    card: function (x, y, w, rows, o, c) { rows.forEach(function (q, i) { if (k.tw(q) + (i ? 34 : 38) > w) throw new Error('card too narrow: ' + q); }); var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // a coloured block with a name in it: one block of a reply
    block: function (x, y, w, h, s, fill, stroke, o) { if (k.tw(s) > w) throw new Error('block too narrow: ' + s); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>' + text(x + w / 2, y + h / 2 + 8.2, s, { a: 'middle', s: bold }), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    // n squares in one row, z wide; they come fast, one after the other
    cells: function (x, y, m, kind, o, z, g, cols) { z = z || 16; g = g || 18; cols = cols || m; o = Object.assign({ step: 16 }, o); var s = '', i, w = typeof o.wait === 'string' ? k.when(o.on, o.wait) : o.wait || 0, c = { ok: ['#CFE0CF', GREEN], think: ['#D3C8E0', '#84749B'], bad: ['#F4E2DD', RED], off: ['#F1F3F7', '#C3CAD8'], blue: ['#C9D6EC', '#8DA3C4'] }[kind]; for (i = 0; i < m; i++) s += part('<rect x="' + (x + (i % cols) * g - z / 2) + '" y="' + (y + Math.floor(i / cols) * g - z / 2) + '" width="' + z + '" height="' + z + '" rx="' + z * .2 + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.5"/>', KP(Object.assign({}, o, { now: [], wait: w + i * o.step }))); return s; }
  };
  k.h7 = t;
})();
/* The helpers of this video: parts of a place, flat cards, a terminal, message chips. No new object. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E', FILL = { q: ['#DCE5F4', '#8DA3C4'], a: ['#E1ECE2', '#8FB296'], bad: ['#F4E2DD', RED], off: ['#F3F2EE', '#C3CAD8'], sum: ['#E2DAEA', '#84749B'], w: ['#fff', '#C3CAD8'] };
  var glow = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 14) + '"/>'; };
  var at = function (R, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [R.x + R.f * q[0], R.y + R.f * q[1]]; };
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, NAVY: NAVY, GREEN: GREEN, at: at, FILL: FILL,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // options in a short form: sentence, word, the sentences of the highlight, the end
    o: function (on, wait, now, off) { return { on: on, wait: wait || 0, now: now || [], off: off }; },
    // ---- places. R: { x, y, f, U, V }
    room: function (name, R, o, f) { return part(k.under(R.x, R.y, R.U, R.V, R.f) + draw(name, R.x, R.y, R.f, f), KP(o)); },
    thing: function (name, R, u, v, o, f, z, hw) { var p = at(R, u, v, z); return k.solid(draw(name, p[0], p[1], R.f, f || {}), o, halo(p[0], p[1], (hw || 40) * R.f, (hw || 40) * .46 * R.f)); },
    who: function (R, u, v, who, o, f) { var p = at(R, u, v); return k.solid(draw('Figure', p[0], p[1], R.f, Object.assign({}, who, f)), o, halo(p[0], p[1], 28 * R.f, 13 * R.f)); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 38, tag) : ''), o); },
    pic: function (name, x, y, z, o, f, hw) { return part(halo(x, y, (hw || 30) * z, (hw || 30) * .46 * z) + draw(name, x, y, z, f || {}), o); },
    // ---- flat
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(glow(m.x, y, m.w, m.h, 16) + m.s, KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(glow(x, y, w, h) + k.paper(x, y, w, h, title, c || NAVY), KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part(glow(x, y, w, h, 18) + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(glow(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    sheet: function (x, y, w, h, o) { return part(glow(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    // a message chip: kind q, a, bad, off, sum, w; dash: it is gone
    chip: function (x, y, w, s, kind, o, f) { f = f || {}; var c = FILL[kind], h = f.h || 42; return part(glow(x, y, w, h, 13) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (f.dash ? 'none' : c[0]) + '" stroke="' + c[1] + '" stroke-width="1.5"' + (f.dash ? ' stroke-dasharray="6 6"' : '') + '/>' + text(f.mid ? x + w / 2 : x + 16, y + h / 2 + 8.2, s, f.mid ? { a: 'middle', s: f.s } : { s: f.s }), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); }, cut: function (x, y, o) { return part(k.cross(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); }
  };
  // a number in a circle, a sheet with two lines, the dos and don'ts, a row of small squares: one square is one request
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', k.work.KP(o)); };
  // a sheet with a name and one line under it
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 42 > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), k.work.KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), k.work.KP(o2 || Object.assign({}, o, { now: [] })));
  };
  // two columns of rules: [head line, reason, beat, word of the head, word of the reason]
  k.dos = function (yes, no) {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', yes], ['Do not', '#F6E9E3', no]].forEach(function (c, j) { var x = X[j], n = c[2].length;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), k.work.KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', k.work.KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), k.work.KP({ on: r[2], now: [r[2]], wait: r[3] })) + k.work.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
    return s;
  };
  k.squares = function (x, y, n, col, z, c, o, dt, w0) { var s = '', i; for (i = 0; i < n; i++) s += part('<rect x="' + (x + i % col * (z + 6)) + '" y="' + (y + Math.floor(i / col) * (z + 6)) + '" width="' + z + '" height="' + z + '" rx="' + z / 4 + '" fill="' + c + '"/>', k.work.KP(Object.assign({}, o, { wait: (w0 || 0) + i * (dt || 40) }))); return s; };
  k.w = t;
})();

/* The copy shop of steps 3 and 4 */
(function () {
  var k = KIT, t = k.h7, part = k.part, draw = k.draw, text = k.text, KP = t.KP, OL = k.CAST.Daniel, CLERK = { top: '#93AB90', topD: '#748D72', hair: '#4A3A33', cut: 'bob', wears: 'apron' }, WORKER = { top: '#C9D3E6', topD: '#A9BAD4', hair: '#2B2E3B', cut: 'crop', skin: '#8A5F47', skinD: '#744D38' };
  var R = t.SHOP = { x: 392, y: 424, f: 1.72 };
  t.shop = function (m, f) {
    var a = function (u, v) { return t.at(R, u, v); }, z = 1.72, w = a(-72, -14), p = a(-66, 28), c = a(22, 32), d = a(24, 8), o = a(26, -32); m = m || {}; f = f || {};
    return part(draw('CopyShop', R.x, R.y, R.f, {}), KP({ on: 0 })) + part(draw('ShopCopier', p[0], p[1], 1.5, {}), KP({ on: 0 }))
      + part(k.halo(w[0], w[1], 36, 17) + draw('Figure', w[0], w[1], z * .82, WORKER), KP({ on: 0, now: m.w })) + part(t.wall(), KP({ on: 0 })) + part(k.halo(c[0], c[1], 36, 17) + draw('Figure', c[0], c[1], z * .82, CLERK), KP({ on: 0, now: m.c }))
      + part(draw('ShopCounter', d[0], d[1], 1.6, {}), KP({ on: 0 })) + part(k.halo(o[0], o[1], 36, 17) + draw('Figure', o[0], o[1], z * .82, Object.assign({ back: 0, flip: 1 }, OL)), KP({ on: 0, now: m.o }));
  };
  // the wall between the counter and the worker: a low solid part and glass above it, so the viewer sees him
  t.wall = function () {
    var P = PRO, V0 = -42, V1 = 61, H = 74, q = function (v, z) { var p = P.Q(0, 0, -25, v, z); return P.n(p[0]) + ',' + P.n(p[1]); }, s, C = { t: '#F4F6FA', l: '#C9D3E6', r: '#A9BAD4' };
    s = P.box(0, 0, -28, -25, V0, V1, 0, 30, C) + '<path d="M' + q(V0, 30) + ' L' + q(V1, 30) + ' L' + q(V1, H) + ' L' + q(V0, H) + ' Z" fill="#DCEAF6" fill-opacity=".38"/>';
    s += P.box(0, 0, -28, -25, V1 - 3, V1, 30, H, C) + P.box(0, 0, -28, -25, 8, 11, 30, H, C) + P.box(0, 0, -28, -25, V0, V0 + 3, 30, H, C) + P.box(0, 0, -28, -25, V0, V1, H, H + 3, C);
    return '<g transform="translate(' + R.x + ' ' + R.y + ') scale(' + R.f + ')">' + s + '</g>';
  };
  // a poster from the front. bad: the old date
  t.poster = function (x, y, w, h, date, bad, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="12"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/><rect x="' + (x + 12) + '" y="' + (y + 12) + '" width="' + (w - 24) + '" height="' + h * .46 + '" rx="4" fill="#C9D3E6"/>' + [0, 1, 2].map(function (i) { var q = x + w / 2 - 40 + i * 40, r = y + h * .46 - 10 - (i === 1 ? 10 : 0); return '<ellipse cx="' + q + '" cy="' + r + '" rx="10" ry="7.5" fill="#2C4273" transform="rotate(-18 ' + q + ' ' + r + ')"/><path d="M' + (q + 9) + ',' + (r - 2) + ' v-42' + (i === 1 ? ' q12,6 14,20' : '') + '" stroke="#2C4273" stroke-width="3.6" fill="none" stroke-linecap="round"/>'; }).join('') + text(x + w / 2, y + h * .46 + 50, 'Choir concert', { a: 'middle', s: 'font-weight:650' }) + text(x + w / 2, y + h * .46 + 88, date, { a: 'middle', s: 'font-weight:650;fill:' + (bad ? '#8E4636' : '#4C7A57') }), KP(o)); };

})();

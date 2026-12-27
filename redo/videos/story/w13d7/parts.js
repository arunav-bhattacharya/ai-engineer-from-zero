/* The helpers of this video: flat windows, sheets, blocks, a person at a desk. The same set as in w12d3. Objects: objects-kitchen.js (the kitchen, the table).
   New object: Jar (a jam jar; label: 1 = with a label, fill: the colour of the jam) */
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
  K.Jar = function (x, y, o) {
    o = o || {}; var J = o.fill || '#A65A5E', n = P.n || function (v) { return v; };
    return '<g transform="translate(' + x + ' ' + y + ')"><ellipse cx="2" cy="1" rx="13" ry="5.4" fill="#17233F" fill-opacity=".18" filter="url(#soft2)"/><path d="M-11,-22 q0,-4 4,-5 h14 q4,1 4,5 V-3 q0,2 -2,2.8 q-9,3.4 -18,0 q-2,-.8 -2,-2.8 Z" fill="#E8EEF2" stroke="#53617F" stroke-opacity=".6" stroke-width=".9"/><path d="M-9.4,-20 q9.4,3 18.8,0 V-3.4 q0,1.2 -1.4,1.8 q-8,2.6 -16,0 q-1.4,-.6 -1.4,-1.8 Z" fill="' + J + '"/><path d="M-7.4,-18 V-5" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/>' + (o.label ? '<path d="M-6,-15.4 q6,1.8 14,.4 V-6 q-8,1.6 -14,-.2 Z" fill="#fff" stroke="#8793AC" stroke-width=".6"/><path d="M-3.4,-11.8 q4,.9 8.6,.2 M-3.4,-9 q3,.6 6,.2" stroke="#6E7A93" stroke-width="1" fill="none"/>' : '') + (o.open ? '' : '<path d="M-9,-31 V-26.6 q9,3 18,0 V-31 Z" fill="#6E86AB" stroke="#41506B" stroke-width=".8"/><ellipse cy="-31" rx="9" ry="3" fill="#8DA3C4" stroke="#41506B" stroke-width=".8"/>') + '</g>';
  };
  // a cooking pot with jam. fill: the colour of the jam; steam: it is hot. And the spoon with a little jam, for the taste
  K.JamPot = function (x, y, o) {
    o = o || {};
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><ellipse cx="2" cy="1" rx="16" ry="6.400" fill="#17233F" fill-opacity=".18" filter="url(#soft2)"/><path d="M-13,-15 V-2.600 Q-13,3 0,3 Q13,3 13,-2.600 V-15 Z" fill="#8DA3C4" stroke="#3E4F70" stroke-width=".9"/><path d="M-13,-10 h-4 M13,-10 h4" stroke="#3E4F70" stroke-width="2.400" stroke-linecap="round"/><ellipse cx="0" cy="-15" rx="13" ry="5.600" fill="#C3D0E4" stroke="#3E4F70" stroke-width=".9"/><ellipse cx="0" cy="-14.500" rx="10.800" ry="4.200" fill="' + (o.fill || '#A65A5E') + '"/>' + (o.steam ? '<path d="M-4,-23 q-2,-3 0,-5.600 q2,-2.600 0,-5.400 M4,-23 q-2,-3 0,-5.600 q2,-2.600 0,-5.400" fill="none" stroke="#8792A8" stroke-width="1.300" stroke-linecap="round"/>' : '') + '</g>';
  };
  K.TasteSpoon = function (x, y) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><path d="M0,0 L10,-9" stroke="#8792A8" stroke-width="1.800" stroke-linecap="round"/><ellipse cx="11.800" cy="-10.400" rx="3.800" ry="2.700" transform="rotate(-40 11.800 -10.400)" fill="#A65A5E" stroke="#5A6884" stroke-width=".8"/></g>'; };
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
  var R = { x: 336, y: 392, f: 1.62 };
  // a person at the desk at home
  t.home = function (name, now) { var d = [R.x - 6, R.y + 6]; return t.pic('Study', R.x, R.y, R.f, { on: 0 }) + part(halo(d[0], d[1], 100, 48) + draw('WorkDesk', d[0], d[1], 1.7, { kind: 'laptop', who: k.CAST[name] }), KP({ on: 0, now: now })) + t.tag(name, R.x, 612, { on: 0, now: now }); };
  t.G = { s: 'font-weight:650;fill:#4C7A57' }; t.BAD = { s: 'font-weight:650;fill:#8E4636' };
  // a server of a vendor: a flat rack
  t.rack = function (x, y, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="112" height="142" rx="13"/><rect x="' + x + '" y="' + y + '" width="100" height="130" rx="9" fill="#46536E"/>' + [0, 1, 2].map(function (i) { return '<rect x="' + (x + 12) + '" y="' + (y + 14 + i * 36) + '" width="76" height="28" rx="5" fill="#66738F"/><circle cx="' + (x + 26) + '" cy="' + (y + 28 + i * 36) + '" r="4.5" fill="#B4C7B0"/><path d="M' + (x + 42) + ',' + (y + 28 + i * 36) + ' h34" stroke="#A9B2C4" stroke-width="4" stroke-linecap="round"/>'; }).join(''), KP(o)); };
  // a laptop from the front, w wide
  t.laptop = function (x, y, w, o, inner) { var h = w * .6; return part('<rect class="hl" x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 36) + '" rx="18"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11" fill="#fff" stroke="#46536E" stroke-width="7"/><path d="M' + (x - 22) + ',' + (y + h + 6) + ' h' + (w + 44) + ' l-9,14 h-' + (w + 26) + ' Z" fill="#A9B2C4" stroke="#8792A8" stroke-width="1.4" stroke-linejoin="round"/>' + (inner || ''), KP(o)); };
  k.h7 = t;
})();

(function () {
  var k = KIT, t = {}, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = k.work.RED, KP = k.work.KP, bold = k.work.bold, B = k.work.B;
  // two columns: a part of the comparison, and the real part. R: [left, right, a small line, sentence, word left, word right, colour]
  t.pairs = function (R, h1, h2) {
    var w = k.work, s = '', X = 96, X2 = 560, H = Math.min(100, 500 / R.length), y = function (i) { return 200 + i * H; };
    s += w.txt(X + 20, 140, h1, { on: 0 }, w.B) + w.txt(X2 + 24, 140, h2, { on: 0 }, w.B);
    R.forEach(function (q, i) { var Y = y(i);
      s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (Y - 40) + '" width="332" height="80" rx="16"/><rect class="sheet" x="' + X + '" y="' + (Y - 34) + '" width="320" height="68" rx="12"/>' + text(X + 24, Y + 8, q[0]), w.KP({ on: i ? q[3] : 0, now: [q[3] + q[4]], wait: i ? q[4] : 0 }));
      s += w.ar('M430,' + Y + ' H532', [544, Y], { on: q[3], wait: q[5] }) + part('<rect class="hl" x="' + (X2 - 6) + '" y="' + (Y - 40) + '" width="636" height="80" rx="16"/><rect x="' + X2 + '" y="' + (Y - 34) + '" width="624" height="68" rx="12" fill="' + q[6] + '"/>' + text(X2 + 24, Y + 8, q[1], w.B) + text(X2 + 240, Y + 8, q[2]), w.KP({ on: q[3], now: [q[3] + q[5]], wait: q[5] })); });
    return s;
  };
  k.c3 = t;
  // two columns of rules: [head line, reason, beat, word of the head, word of the reason]
  k.dos = function (yes, no) {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', yes], ['Do not', '#F6E9E3', no]].forEach(function (c, j) { var x = X[j], n = c[2].length;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + k.work.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
    return s;
  };
})();

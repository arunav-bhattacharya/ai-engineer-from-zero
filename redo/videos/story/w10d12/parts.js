/* The helpers of this video: the same set as in pyd5. Objects: objects-shop.js (Study), objects-kitchen.js (KitchenTable).
   New objects: Envelope (lies flat; c: its colour), Sheet (a paper that lies flat), DrawerCabinet (lock: 1 = with a lock) */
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
  var R = { x: 336, y: 392, f: 1.62 };
  // a person at the desk at home
  t.home = function (name, now) { var d = [R.x - 6, R.y + 6]; return t.pic('Study', R.x, R.y, R.f, { on: 0 }) + part(halo(d[0], d[1], 100, 48) + draw('WorkDesk', d[0], d[1], 1.7, { kind: 'laptop', who: k.CAST[name] }), KP({ on: 0, now: now })) + t.tag(name, R.x, 612, { on: 0, now: now }); };
  t.G = { s: 'font-weight:650;fill:#4C7A57' }; t.BAD = { s: 'font-weight:650;fill:#8E4636' };
  // a server of a vendor: a flat rack
  t.rack = function (x, y, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="112" height="142" rx="13"/><rect x="' + x + '" y="' + y + '" width="100" height="130" rx="9" fill="#46536E"/>' + [0, 1, 2].map(function (i) { return '<rect x="' + (x + 12) + '" y="' + (y + 14 + i * 36) + '" width="76" height="28" rx="5" fill="#66738F"/><circle cx="' + (x + 26) + '" cy="' + (y + 28 + i * 36) + '" r="4.5" fill="#B4C7B0"/><path d="M' + (x + 42) + ',' + (y + 28 + i * 36) + ' h34" stroke="#A9B2C4" stroke-width="4" stroke-linecap="round"/>'; }).join(''), KP(o)); };
  // a laptop from the front, w wide
  t.laptop = function (x, y, w, o, inner) { var h = w * .6; return part('<rect class="hl" x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 36) + '" rx="18"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11" fill="#fff" stroke="#46536E" stroke-width="7"/><path d="M' + (x - 22) + ',' + (y + h + 6) + ' h' + (w + 44) + ' l-9,14 h-' + (w + 26) + ' Z" fill="#A9B2C4" stroke="#8792A8" stroke-width="1.4" stroke-linejoin="round"/>' + (inner || ''), KP(o)); };
  t.MIA = { top: '#6F87B0', topD: '#57709A', hair: '#5A3A28', cut: 'bob', wears: 'jumper', pants: '#46506A', pantsD: '#384158' };
  var flat = function (x, y, a, b, f, st) { var q = [[-a, -b], [a, -b], [a, b], [-a, b]].map(function (c) { var r = Q(x, y, c[0], c[1], .8); return n(r[0]) + ',' + n(r[1]); }); return '<path d="M' + q.join(' L') + ' Z" fill="' + f + '" stroke="' + st + '" stroke-width=".9" stroke-linejoin="round"/>'; };
  var ln = function (x, y, u, v, u2, v2, c, w) { var a = Q(x, y, u, v, .9), b = Q(x, y, u2, v2, .9); return P.stroke('M' + n(a[0]) + ',' + n(a[1]) + ' L' + n(b[0]) + ',' + n(b[1]), c, w || 1); };
  K.Envelope = function (x, y, o) { o = o || {}; var st = o.bad ? '#A9604E' : '#7F8CA6'; return flat(x, y, 10, 7, o.bad ? '#F0CFC6' : '#fff', st) + ln(x, y, -10, 7, 0, -1, st) + ln(x, y, 10, 7, 0, -1, st); };
  K.Sheet = function (x, y, o) { o = o || {}; var c = o.c || '#fff', s = flat(x, y, 9, 11, c, '#7F8CA6'), i; for (i = 0; i < 4; i++) s += ln(x, y, -6, 7 - i * 4.4, [6, 4, 6, 2][i], 7 - i * 4.4, o.ink || '#8DA3C4', 1.1); return s; };
  K.DrawerCabinet = function (x, y, o) {
    o = o || {}; var s = P.shadow(x, y, -17, 17, -10, 10) + P.box(x, y, -17, 17, -10, 10, 0, 44, { t: '#E3E8F0', l: '#B9C3D4', r: '#97A4BB' }, { R: 3 }), i, q = function (u, z) { var r = Q(x, y, u, -10, z); return n(r[0]) + ',' + n(r[1]); };
    for (i = 0; i < 3; i++) { var z = 3 + i * 13; s += '<path d="M' + q(-14, z) + ' L' + q(14, z) + ' L' + q(14, z + 11) + ' L' + q(-14, z + 11) + ' Z" fill="#CDD5E2" stroke="#7F8CA6" stroke-width=".8" stroke-linejoin="round"/>' + P.stroke('M' + q(-4, z + 6.5) + ' L' + q(4, z + 6.5), '#46536E', 1.8); }
    if (o.lock) { var c = Q(x, y, 0, -11, 24); s += '<path d="M' + n(c[0] - 4.6) + ',' + n(c[1] - 2) + ' v-5 a4.6,4.6 0 0 1 9.2,0 v5" fill="none" stroke="#2C4273" stroke-width="2.4"/><rect x="' + n(c[0] - 8) + '" y="' + n(c[1] - 3) + '" width="16" height="13" rx="2.6" fill="#2C4273" stroke="#1F3059" stroke-width=".8"/><circle cx="' + n(c[0]) + '" cy="' + n(c[1] + 3) + '" r="2" fill="#fff"/>'; }
    return s;
  };
  k.h7 = t;
})();

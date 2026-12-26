/* The helpers of this video: flat sheets, cards, code, notes, the library (ReadingRoom with LoanDesk). */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: '#C07F6E', TEAL: '#5E9698', PLUM: '#84749B', OLIVE: '#8E9F66', GREY: '#8793AC',
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); },
    ltag: function (s, x, y, o, f) { return part(label(0, y, s, null, Object.assign({ left: x }, f)), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    sheet: function (x, y, w, h, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="15"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    // a row with a highlight: a at the left, b at the right (or at column f.m)
    row: function (x, y, w, a, b, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a, f.a) + (b ? f.m ? text(x + f.m, y, b, f.b) : text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f.b)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // a sheet with code lines: [html, on, now, wait]
    code: function (x, y, w, title, lines, o, f) { f = f || {}; var H = f.rows || 38, a = t.paper(x, y, w, 80 + lines.length * H, title, f.c || '#8793AC', o); return a + lines.map(function (l, i) { var ly = y + 88 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code keep', on: l[1] === undefined ? o.on : l[1], now: l[2] || [], wait: l[3] || (l[1] === undefined || l[1] === o.on ? o.wait : 0) }); }).join(''); },
    win: function (x, y, w, h, title, icon, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon), KP(o)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    down: function (x, y0, y1, o, c) { return t.ar('M' + x + ',' + y0 + ' V' + (y1 - 12), [x, y1], o, c, { a: 90 }); },
    right: function (x0, x1, y, o, c) { return t.ar('M' + x0 + ',' + y + ' H' + (x1 - 12), [x1, y], o, c); },
    left: function (x0, x1, y, o, c) { return t.ar('M' + x0 + ',' + y + ' H' + (x1 + 12), [x1, y], o, c || GREEN, { a: 180 }); },
    rect: function (x, y, w, h, fill, o, st) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(8, w / 3, h / 3) + '" fill="' + fill + '"' + (st ? ' stroke="' + st + '" stroke-width="1.6"' : '') + '/>', KP(o)); },
    // n small squares: tokens
    dots: function (x, y, n, cols, z, fill, o, step) { var s = '', i, w = typeof o.wait === 'string' ? k.when(o.on, o.wait) : o.wait || 0; for (i = 0; i < n; i++) s += t.rect(x + (i % cols) * (z + 6), y + Math.floor(i / cols) * (z + 6), z, z, fill, Object.assign({}, o, { wait: w + i * (step || 50) })); return s; },
    // the office: a room with a desk; the person stands at the right of the desk
    office: function (g, o) { var d = at(g, 14, 22); return part(k.under(g.x, g.y, 92, 60, g.f) + draw('Study', g.x, g.y, g.f, { tone: 'navy' }) + draw('Desk', d[0], d[1], g.f), KP(o)); },
    man: function (g, u, v, name, o, f) { var p = at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, k.CAST[name], f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); }
  };
  k.w3 = t;
})();
// ---- more flat helpers, and the library: a reading room with a desk
(function () {
  var k = KIT, t = k.w3, part = k.part, text = k.text, KP = t.KP;
  t.pers = function (name, x, y, z, o, f) { return part(k.halo(x, y, 31 * z, 15 * z) + k.draw('Figure', x, y, z, Object.assign({}, k.CAST[name] || name, f)), KP(o)); };
  t.dash = function (x, y, w, h, s, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="' + t.RED + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + (s ? text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', s: 'font-weight:650;fill:#8E4636' }) : ''), KP(o)); };
  // a box with an icon and one line; y is its middle
  t.box = function (x, y, w, ic, a, o, f) { f = f || {}; var h = f.h || 64; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - h / 2 - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="12"/>' + (ic ? k.icon(ic, x + 32, y, 1.1) + text(x + 60, y + 8, a, t.B) : text(x + w / 2, y + 8, a, { a: 'middle', s: t.bold })), KP(o)); };
  t.LIB = { top: '#84749B', topD: '#6B5C81', hair: '#8C9099', cut: 'bun', wears: 'blazer', skin: '#E2BFA4', skinD: '#C79E82', pants: '#465069', pantsD: '#394259' };
  t.CLK = { top: '#8E9F66', topD: '#72824E', hair: '#241D1B', cut: 'short', wears: 'shirt', skin: '#8A5F47', skinD: '#744D38' };
  // the library with its two desks: the clerk at desk 1, the librarian at desk 2. now1, now2: when each desk is lit. t.desk: a point on or near desk i, in its own size
  var N = { x: 362, y: 400, f: 1.7 }, F = 1.36, DU = [-44, 44];
  t.desk = function (i, u, v, z) { var d = t.at(N, DU[i], 14); return t.at({ x: d[0], y: d[1], f: F }, u, v, z); };
  t.hall = function (now1, now2, tag1, tag2) {
    var s = part(k.under(N.x, N.y, 92, 60, N.f) + k.draw('ReadingRoom', N.x, N.y, N.f), KP({ on: 0 }));
    [[t.CLK, now1], [t.LIB, now2]].forEach(function (q, i) { var d = t.desk(i, 0, 0, 0); s += k.solid(k.draw('LoanDesk', d[0], d[1], F, { who: q[0], books: 0 }), { on: 0, now: q[1] }, k.halo(d[0], d[1], 58 * F, 30 * F)); });
    [['Desk 1: clerk', 176, 520, tag1], ['Desk 2: librarian', 290, 584, tag2]].forEach(function (q, i) { s += part(k.label(q[1], q[2], q[0], t.desk(i, -22, -11, 14)), { on: 0, now: q[3] }); });
    return s;
  };
  // Olivia in front of desk i
  t.visitor = function (i, o) { var p = t.desk(i, 52, -54, 0); return k.solid(k.draw('Figure', p[0], p[1], F, Object.assign({ flip: 1 }, k.CAST.Olivia)), o, k.halo(p[0], p[1] + 2, 26 * F, 13 * F)); };
  // n books that lie on each other
  PRO.K.BookPile = function (x, y, o) { var P = PRO, C = ['#A06353', '#5E9698', '#84749B', '#2C4273'], s = P.shadow(x, y, -11, 11, -8, 8), i; for (i = 0; i < o.n; i++) { var d = [0, 1.4, -.8, .6][i], e = [0, -.8, 1, -.4][i], a = PRO.Q(x, y, d, e, i * 5.2); s += P.box(a[0], a[1], -11, 11, -8, 8, 0, 5, { t: C[(i + (o.c || 0)) % 4], l: '#F1EEE8', r: '#CDD5E2' }, { R: 1.4, f: .8 }) + '<g transform="' + P.onU(a[0], a[1], -8, 5) + '"><path d="M-10,.5 H10 M-10,4.4 H10" stroke="' + C[(i + (o.c || 0)) % 4] + '" stroke-width="1.2" stroke-linecap="round" fill="none"/></g>'; } return s; };
  t.onDesk = function (name, i, u, v, o, f, h) { var p = t.desk(i, u, v, 37.3); return k.solid(k.draw(name, p[0], p[1], F, f), o, k.halo(p[0], p[1], h * F, h * .55 * F)); };
})();
// ---- t.track: the empty track of a bar chart that has its label; t.mid moves the drawing of a step down (or up)
(function () {
  var k = KIT, t = k.w3;
  t.track = function (x, y, w, h) { return k.part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#F1F3F8" stroke="#DDE2EC" stroke-width="1.3"/>', t.KP({ on: 0 })); };
  t.mid = function (m) { Object.keys(m).forEach(function (n) { var f = k.S[n]; if (f) k.S[n] = function () { var r = f.apply(this, arguments); r.s = '<g transform="translate(0 ' + m[n] + ')">' + r.s + '</g>'; return r; }; }); };
})();

/* The helpers of this video: flat sheets, cards, code, notes. New object: NewsRoom (the office of a newspaper: front pages on the wall, a window). Also used: StudyDesk, BookTable, Figure */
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
// ---- the office of a newspaper: three front pages on the back wall, a clock, a window
(function () {
  var P = PRO, K = P.K, r = P.r, t = KIT.w3, at = t.at, k = KIT;
  K.NewsRoom = function (x, y) {
    var U = 118, V = 70, H = 92, front = function (a, c) { return P.hang(a, 14, 38, 50, 2) + r(a, 14, 38, 50, '#fff', { s: 1, rx: 1 }) + r(a + 4, 18, 30, 6, '#46536E', { rx: .8 }) + r(a + 4, 28, 14, 14, c, { rx: .8 }) + '<path d="M' + (a + 21) + ',30 h13 M' + (a + 21) + ',35 h13 M' + (a + 21) + ',40 h13 M' + (a + 4) + ',47 h30 M' + (a + 4) + ',52 h30 M' + (a + 4) + ',57 h20" stroke="#B9C1D0" stroke-width="1.6"/>'; };
    var b = front(-84, '#A9BEDC') + front(-32, '#D9B8AC') + front(20, '#B9CDB6') + '<circle cx="86" cy="30" r="13" fill="#fff" stroke="#5B7195" stroke-width="2.4"/><path d="M86,30 V21 M86,30 l6,4" stroke="#2C4273" stroke-width="2" stroke-linecap="round"/>';
    var w = P.glass(-40, 18, 56, 40, '#D5E4F0') + '<path d="M-12,18 V58" stroke="#fff" stroke-width="1.8"/>' + r(-42, 58, 60, 3, '#fff', { s: 1 });
    return P.room(x, y, U, V, H, P.T.navy, b, w, null);
  };
  t.N = { x: 392, y: 398, f: 1.45 };
  t.REP = { who: 'Daniel', top: '#B98D5E', topD: '#9A7248', hair: '#5B4032', cut: 'short', wears: 'shirt', pants: '#4A5568', pantsD: '#3A4456' };
  t.EDI = { who: 'Mia', top: '#5F7F78', topD: '#4A6761', hair: '#6E3B2A', cut: 'bun', wears: 'blazer', skin: '#C99B7C', skinD: '#B08566', pants: '#465069', pantsD: '#394259' };
  t.FAC = { who: 'Zoe', top: '#8E78A8', topD: '#745F8E', hair: '#241D1B', cut: 'long', skin: '#8A5F47', skinD: '#744D38', wears: 'jumper' };
  // the desk of the reporter with nothing on it (StudyDesk always has sheets)
  P.K.BareDesk = function (x, y, o) { var q = P.Q(x, y, -4, 15), n = P.n, O = P.OAK; return P.shadow(x, y, -34, 34, -15, 15) + '<g transform="translate(' + n(q[0]) + ' ' + n(q[1] + 11) + ')">' + P.K.Figure(0, 0, Object.assign({ sit: 1, pose: 'type' }, o.who, { flip: 1 })) + '</g>' + P.box(x, y, -31, 31, -11, 12, 0, 25, { t: O.t, l: '#E4D9CA', r: '#CDBFAC' }) + P.box(x, y, -34, 34, -14, 14, 25, 28, O); };
  // one sheet of text, flat on a desk
  P.K.OneText = function (x, y) { var n = P.n, s = P.plate(x, y, -9, 9, -10, 10, 0, '#FFFFFF', { R: 1, e: 1 }), i; for (i = 0; i < 4; i++) { var a = P.Q(x, y, -6, 6 - i * 4, .2), b = P.Q(x, y, i === 3 ? 1 : 6, 6 - i * 4, .2); s += '<path d="M' + n(a[0]) + ',' + n(a[1]) + ' L' + n(b[0]) + ',' + n(b[1]) + '" stroke="#8793AC" stroke-width="1.1"/>'; } return s; };
  t.news = function (o) { return KIT.part(k.under(t.N.x, t.N.y, 118, 70, t.N.f) + k.draw('NewsRoom', t.N.x, t.N.y, t.N.f), t.KP(o)); };
  t.thing = function (name, u, v, o, f, hx, hy) { var p = at(t.N, u, v), F = t.N.f; return k.solid(k.draw(name, p[0], p[1], F, f || {}), o, k.halo(p[0], p[1] + 4, (hx || 44) * F, (hy || 24) * F)); };
})();
// ---- t.track: the empty track of a bar chart that has its label; t.mid moves the drawing of a step down (or up)
(function () {
  var k = KIT, t = k.w3;
  t.track = function (x, y, w, h) { return k.part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#F1F3F8" stroke="#DDE2EC" stroke-width="1.3"/>', t.KP({ on: 0 })); };
  t.mid = function (m) { Object.keys(m).forEach(function (n) { var f = k.S[n]; if (f) k.S[n] = function () { var r = f.apply(this, arguments); r.s = '<g transform="translate(0 ' + m[n] + ')">' + r.s + '</g>'; return r; }; }); };
})();

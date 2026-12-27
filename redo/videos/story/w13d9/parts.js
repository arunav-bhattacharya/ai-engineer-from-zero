/* The parts of the pictures of this video. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, n = P.n, onU = P.onU, ln = P.stroke, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({}, o, { cls: 'keep ' + ((o && o.cls) || '') }); };
  var ring = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var h = {
    B: B, KP: KP, RED: '#C07F6E', TEAL: '#5E9698', OLIVE: '#8E9F66', PLUM: '#84749B', GREY: '#8793AC', ring: ring,
    at: function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; },
    raw: function (s, o) { return part(s, KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.note(x, y, s, a), KP(o)); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); },
    ltag: function (s, x, y, o, f) { return part(label(0, y, s, null, Object.assign({ left: x }, f)), o); },
    // a sheet with a title; the lines of its text come with it
    paper: function (x, y, w, hh, title, c, o, lines) { return part(ring(x, y, w, hh) + k.paper(x, y, w, hh, title, c) + (lines || []).map(function (t, i) { return text(x + 26, y + 96 + i * 34, t); }).join(''), KP(o)); },
    win: function (x, y, w, hh, title, icon, o, fill) { return part(ring(x, y, w, hh, 18) + k.win(x, y, w, hh, title, icon, fill), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 26, y, a) + (b ? text(x + w - 26, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var hh = 26 + rows.length * 34; return part(ring(x, y, w, hh, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (hh - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    // an arrow through its points; the last point is the tip
    ar: function (p, o, c, f) { var a = p[p.length - 2], z = p[p.length - 1], dx = z[0] - a[0], dy = z[1] - a[1], l = Math.hypot(dx, dy), q = p.slice(0, -1).concat([[z[0] - dx / l * 12, z[1] - dy / l * 12]]); return part(k.arrow('M' + q.map(function (e) { return n(e[0]) + ',' + n(e[1]); }).join(' L'), z, c || NAVY, Object.assign({ a: Math.atan2(dy, dx) * 57.2958 }, f)), KP(Object.assign({ cls: 'draw' }, o))); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    // a code panel; lines: [html, on, now, wait]
    code: function (x, y, w, title, lines, o, H, c) { H = H || 40; return h.paper(x, y, w, 76 + lines.length * H, title, c || '#8793AC', o) + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1] || o.on, now: l[2] || [], wait: l[3] || 0, off: o.off }); }).join(''); },
    fig: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)) + (tag === 0 ? '' : label(x, y + 40, tag || who)), o); },
    inr: function (who, g, u, v, o, f) { var p = h.at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); },
    put: function (name, g, u, v, z, o, f, r) { var p = h.at(g, u, v, z), e = g.f * ((f && f.k) || 1); return part((r ? halo(p[0], p[1], r * e, r * .5 * e) : '') + draw(name, p[0], p[1], e, f || {}), KP(o)); },
    pic: function (name, x, y, z, o, f, r) { return part(halo(x, y, (r || 22) * z, (r || 22) * .5 * z) + draw(name, x, y, z, f || {}), KP(o)); },
    net: function (x, y, z, id, o, t) { return k.brain(x, y, z, id, o, t); },
    bar: function (x, y, w, c) { return '<rect x="' + x + '" y="' + (y - 5) + '" width="' + w + '" height="10" rx="5" fill="' + (c || '#D3D8E3') + '"/>'; }
  };
  // runs as squares; four lines; a leading line to a thing
  h.lead = function (s, x, y, to, o) { return part(label(x, y, s, to), o); };
  // a sheet of a sitting place: a full rectangle with a highlight
  h.box = function (x, y, w, hh, o, fill, st) { return part(ring(x, y, w, hh, 14) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="10" fill="' + (fill || '#fff') + '" stroke="' + (st || '#C3CAD8') + '" stroke-width="1.6"/>', KP(o)); };
  // text in a box, centred: a cell
  h.cell = function (x, y, w, hh, s, o, fill, st, f) { return part(ring(x, y, w, hh, 14) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="10" fill="' + (fill || '#fff') + '" stroke="' + (st || '#C3CAD8') + '" stroke-width="1.6"/>' + [].concat(s).map(function (t, i, l) { return text(x + w / 2, y + hh / 2 + 8 + (i - (l.length - 1) / 2) * 32, t, Object.assign({ a: 'middle' }, i ? {} : f || {})); }).join(''), KP(o)); };
  h.GOOD = { s: 'font-weight:650;fill:#4C7A57' }; h.BAD = { s: 'font-weight:650;fill:#8E4636' }; h.END = { a: 'end', s: bold }; h.MID = { a: 'middle' };
  h.L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  k.h = h;
})();
/* New objects (PRO.K): OfficeHall (the hall of an office building: a street door with a keypad, a lab door, a round vault door), HallDesk (a front desk with a screen) */
(function () {
  var k = KIT, h = k.h, P = PRO, K = P.K, Q = P.Q, n = P.n, r = P.r, box = P.box, onU = P.onU, onV = P.onV, ln = P.stroke, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY;
  K.OfficeHall = function (x, y, o) {
    o = o || {};
    var U = 112, V = 62, H = 104, i, g, w = r(-46, 24, 38, H - 24, '#6F87AD', { s: 1 }) + r(-43, 27, 32, H - 27, '#BFD3EA') + ln('M-27,27 V' + H, '#6F87AD', 1.6) + r(4, 50, 13, 20, '#F6F3EE', { rx: 2, s: 1 });
    for (i = 0; i < 9; i++) w += '<circle cx="' + (7.4 + i % 3 * 3.2) + '" cy="' + (55.5 + Math.floor(i / 3) * 4.4) + '" r="1.2" fill="#5E7093"/>';
    g = r(-14, 26, 36, H - 26, '#A98F6C', { s: 1 }) + r(-11, 29, 30, H - 29, '#D9C3A6') + r(-5, 38, 18, 20, '#DCE9F4', { rx: 1.5, s: .8 }) + '<circle cx="14" cy="70" r="1.8" fill="#6B7690"/>';
    g += '<circle cx="76" cy="64" r="27" fill="#8793AC" stroke="#4E5B78" stroke-width="1.4"/><circle cx="76" cy="64" r="21.5" fill="#C3CBDA" stroke="#6B7690" stroke-width="1"/><circle cx="76" cy="64" r="6" fill="#E9EDF4" stroke="#4E5B78" stroke-width="1.4"/>';
    for (i = 0; i < 6; i++) { var a = i * Math.PI / 3, c = Math.cos(a), s = Math.sin(a); g += ln('M' + n(76 + 6 * c) + ',' + n(64 + 6 * s) + ' L' + n(76 + 14 * c) + ',' + n(64 + 14 * s), '#4E5B78', 2); }
    return P.room(x, y, U, V, H, P.T.sage, g, w, 0, { ground: 'tile' });
  };
  // the street door of the hall, open: a dark opening, and its leaf at the side
  K.HallDoor = function (x, y) { return '<g transform="' + onV(x, y, -112, 104) + '">' + r(-46, 24, 38, 80, '#6F87AD', { s: 1 }) + r(-43, 27, 32, 77, '#3B4663') + '<path d="M-43,104 L-43,97 L-11,97 L-11,104 Z" fill="#5C6A8C"/><path d="M-43,27 L-34,50 V127 L-43,104 Z" fill="#BFD3EA" stroke="#5B7195" stroke-width="1.2" stroke-linejoin="round"/></g>'; };
  // a small badge on a band
  K.Badge = function (x, y, o) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ')">' + (o && o.band ? '<path d="M-5,-15 L0,0 L5,-15" fill="none" stroke="#2C6E8E" stroke-width="1.5" stroke-linejoin="round"/>' : '') + '<rect x="-6" y="-1" width="12" height="15" rx="1.8" fill="#fff" stroke="#24304A" stroke-width=".9"/><path d="M-5.500,3 V.8 a1.3,1.3 0 0 1 1.3,-1.3 H4.200 a1.300,1.300 0 0 1 1.300,1.300 V3 Z" fill="#3F9AA0"/><circle cx="0" cy="7" r="2.2" fill="#8793AC"/><path d="M-3.4,11.4 H3.400" stroke="#8793AC" stroke-width="1.3" stroke-linecap="round"/></g>'; };
  K.HallDesk = function (x, y) {
    return P.shadow(x, y, -11, 11, -30, 30) + box(x, y, -9, 9, -28, 28, 0, 31, { t: '#E9DDC9', l: '#C9B08F', r: '#B49A78' }, { R: 3 }) + box(x, y, -11, 11, -30, 30, 31, 34, { t: '#F3EBDD', l: '#D9C3A6', r: '#C9B08F' }, { R: 3 }) + box(x, y, -4, -2, 6, 24, 34, 48, { t: '#6B7690', l: '#4E5B78', r: '#5E7093' }, { R: 1 });
  };
  h.BOB = { top: '#B4705F', topD: '#96594A', hair: '#5A4032', cut: 'short', wears: 'jumper', pants: '#4A5265', pantsD: '#3B4254' };
  h.DESK = { top: '#6F87AD', topD: '#58709A', hair: '#6B6F78', cut: 'short', wears: 'shirt', pants: '#3F4759', pantsD: '#30384A' };
  h.R = { x: 392, y: 404, f: 1.5 };
  h.hall = function () { return h.put('OfficeHall', h.R, 0, 0, 0, { on: 0 }); };
  h.guard = function (o, z) { return h.inr(h.DESK, h.R, -62, -14, o, {}) + h.put('HallDesk', h.R, -40, -14, 0, z || o); };
  h.frames = function () { return ''; };
  h.num = function (x, y, t, o, c) { return h.raw('<circle cx="' + x + '" cy="' + y + '" r="19" fill="#fff" stroke="' + (c || NAVY) + '" stroke-width="2"/>' + text(x, y + 7, String(t), { a: 'middle', s: h.B.s }), o || { on: 0 }); };
  // a large badge: photo place, seal, lines are set by the scene
  h.face = function (x, y, c) { return '<rect x="' + x + '" y="' + y + '" width="86" height="100" rx="8" fill="#EEF1F7" stroke="#C3CAD8" stroke-width="1.5"/><circle cx="' + (x + 43) + '" cy="' + (y + 40) + '" r="18" fill="#D8B79F"/><path d="M' + (x + 25) + ',' + (y + 36) + ' a18,18 0 0 1 36,0 q-18,-10 -36,0 Z" fill="#5A4032"/><path d="M' + (x + 12) + ',' + (y + 99) + ' q0,-34 31,-34 q31,0 31,34 Z" fill="' + c + '"/>'; };
  h.seal = function (x, y, c) { var i, s = '', a; for (i = 0; i < 12; i++) { a = i * Math.PI / 6; s += '<circle cx="' + n(x + 23 * Math.cos(a)) + '" cy="' + n(y + 23 * Math.sin(a)) + '" r="6.5" fill="' + c + '"/>'; } return s + '<circle cx="' + x + '" cy="' + y + '" r="23" fill="' + c + '"/><circle cx="' + x + '" cy="' + y + '" r="16" fill="none" stroke="#fff" stroke-width="2"/><path d="M' + (x - 8) + ',' + y + ' l6,7 l11,-13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'; };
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

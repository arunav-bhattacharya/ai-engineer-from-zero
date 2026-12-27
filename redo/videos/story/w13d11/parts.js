/* The helpers of this video: flat cards and people, and the two kitchens of a cooking show.
   New objects (PRO.K): BareKitchen (an empty kitchen for tests), StudioCamera (a television camera on three legs) */
(function () {
  var k = KIT, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var P = PRO, K = P.K, Q = P.Q, n = P.n, box = P.box, cyl = P.cyl, ln = P.stroke, pt = function (q) { return n(q[0]) + ',' + n(q[1]); };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; }, r = P.r;
  // ---- a bare kitchen for tests: a stove and a counter, and nothing on them
  K.BareKitchen = function (x, y) {
    var w = r(-96, 16, 44, 30, '#D6E2F0', { s: 1, rx: 1 }) + '<path d="M-74,16 v30" stroke="#F7F5F1" stroke-width="2"/>';
    var s = P.room(x, y, 118, 76, 92, P.T.plum || P.T.blue, w, '', null), W = { t: '#EEF1F6', l: '#E3E7EF', r: '#C9D0DD' }, i, q;
    s += box(x, y, -104, -8, 52, 73, 0, 31, { t: '#F4F1EB', l: '#EFEAE1', r: '#D9D1C4' }) + box(x, y, -105, -7, 50, 73, 31, 33.4, W) + box(x, y, -4, 42, 50, 73, 0, 33.4, W);
    for (i = 0; i < 4; i++) { q = Q(x, y, 8 + (i % 2) * 20, 57 + (i >> 1) * 11, 33.6); s += '<ellipse cx="' + n(q[0]) + '" cy="' + n(q[1]) + '" rx="6" ry="3" fill="#46536E"/>'; }
    return s;
  };
  // ---- a camera of a television studio on three legs. It looks to the left
  K.StudioCamera = function (x, y) {
    var s = '<ellipse cx="' + n(x + 2) + '" cy="' + n(y + 1) + '" rx="17" ry="7" fill="#17233F" fill-opacity=".14"/>' + ln('M' + n(x) + ',' + n(y - 40) + ' L' + n(x - 13) + ',' + n(y + 2) + ' M' + n(x) + ',' + n(y - 40) + ' L' + n(x + 14) + ',' + n(y - 1) + ' M' + n(x) + ',' + n(y - 40) + ' L' + n(x + 3) + ',' + n(y + 6), '#5B6780', 2.6);
    s += '<rect x="' + n(x - 12) + '" y="' + n(y - 62) + '" width="28" height="19" rx="4" fill="#5B7195" stroke="#3E4F70" stroke-width="1.1"/><path d="M' + n(x - 12) + ',' + n(y - 57) + ' l-10,-4 v17 l10,-4 Z" fill="#8DA3C4" stroke="#3E4F70" stroke-width="1.1" stroke-linejoin="round"/><circle cx="' + n(x - 2) + '" cy="' + n(y - 68) + '" r="6.6" fill="#8DA3C4" stroke="#3E4F70" stroke-width="1.1"/><circle cx="' + n(x + 10) + '" cy="' + n(y - 68) + '" r="6.6" fill="#8DA3C4" stroke="#3E4F70" stroke-width="1.1"/>';
    return s + '<circle cx="' + n(x + 10) + '" cy="' + n(y - 52) + '" r="2.4" fill="#C07F6E"/>';
  };
  // ---- an open drawer of the CookCounter with the salt in it. (x, y): the place of the counter
  K.SaltDrawer = function (x, y) {
    var q = Q(x, y, 0, -24, 17);
    return box(x, y, -12, 12, -32, -15, 13, 24, { t: '#F4F1EB', l: '#F4F1EB', r: '#DDD5C8' }) + P.well(x, y, -10.4, 10.4, -30.4, -16, 24, 8, 1.5, '#8D8372', '#A89D8A') + K.Salt(q[0], q[1]);
  };
  // ---- a pot, and a small stove for a home with the pot on it. o.steam: it is hot
  K.SoupPot = function (x, y, o) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><path d="M-9.500,-12 V-2 Q-9.500,2.600 0,2.600 Q9.500,2.600 9.500,-2 V-12 Z" fill="#8DA3C4" stroke="#3E4F70" stroke-width=".9"/><path d="M-9.500,-9 h-3.600 M9.500,-9 h3.600" stroke="#3E4F70" stroke-width="2" stroke-linecap="round"/><ellipse cx="0" cy="-12" rx="9.500" ry="4.200" fill="#C3D0E4" stroke="#3E4F70" stroke-width=".9"/><ellipse cx="0" cy="-11.600" rx="7.600" ry="3" fill="#E3B27A"/>' + (o && o.steam ? '<path d="M-3.400,-19 q-2,-3 0,-5.600 q2,-2.600 0,-5.400 M3,-19 q-2,-3 0,-5.600 q2,-2.600 0,-5.400" fill="none" stroke="#8792A8" stroke-width="1.300" stroke-linecap="round"/>' : '') + '</g>';
  };
  K.HomeStove = function (x, y) {
    var p = Q(x, y, 0, 0, 31);
    return box(x, y, -16, 16, -14, 14, 0, 30, { t: '#46536E', l: '#F4F1EB', r: '#DDD5C8' }) + g('translate(' + n(x - 14) + ' ' + n(y - 1) + ')', '<path d="M-12,-19.500 L12,-7.500 V6.500 L-12,-5.500 Z" fill="#5A6884" stroke="#3E4F70" stroke-width=".9" stroke-linejoin="round"/>') + K.SoupPot(p[0], p[1], { steam: 1 });
  };
  var t = {
    B: B, bold: bold, KP: KP, RED: '#C07F6E', hl: hl, L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); }, ltag: function (s, x, y, o, f) { return part(label(0, y, s, null, Object.assign({ left: x }, f)), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); }, txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); }, bt: function (x, y, s, o, a) { return part(text(x, y, s, { a: a, s: bold }), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    sheet: function (x, y, w, h, o) { return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(hl(x, y, w, h) + k.paper(x, y, w, h, title, c), KP(o)); },
    win: function (x, y, w, h, title, icon, o) { return part(hl(x, y, w, h, 18) + k.win(x, y, w, h, title, icon), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // one box with an icon and a name
    box: function (x, y, w, h, icon, s, o) { return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (icon ? k.icon(icon, x + 32, y + h / 2, 1.1) + text(x + 58, y + h / 2 + 8, s, B) : text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', s: bold })), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    net: function (x, y, z, id, o, s) { return k.brain(x, y, z, id, o, s); },
    person: function (who, x, y, z, o, f, s) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (s ? label(x, y + 40, s) : ''), o); },
    obj: function (name, x, y, z, o, f, hw) { return part(halo(x, y, (hw || 30) * z, (hw || 30) * z * .48) + draw(name, x, y, z, f || {}), o); },
    // a table of numbers as squares: col(row, column) gives the colour
    gr: function (x, y, rows, cols, z, col, o, g) { var s = hl(x, y, cols * z + (g || 0), rows * z, 10), r, c; for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) s += '<rect x="' + (x + c * z + (g && c >= cols / 2 ? g : 0) + 1) + '" y="' + (y + r * z + 1) + '" width="' + (z - 2) + '" height="' + (z - 2) + '" rx="4" fill="' + col(r, c) + '"/>'; return part(s, KP(o)); },
    shape: function (cx, cy, s, o) { var w = s.length * 13.8 + 26; return part('<rect class="card" x="' + (cx - w / 2) + '" y="' + (cy - 20) + '" width="' + w + '" height="40" rx="8"/><text class="mono" text-anchor="middle" x="' + cx + '" y="' + (cy + 8) + '">' + s + '</text>', o); },
    // a dial: a hand at an angle (radians from the right side, against the clock)
    dial: function (x, y, r, a, c, o, id) { return part('<circle class="halo" cx="' + x + '" cy="' + y + '" r="' + (r + 12) + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="#AEB8CB" stroke-width="1.8"/>' + [0, 1, 2, 3].map(function (i) { var q = i * Math.PI / 2; return '<path d="M' + (x + Math.cos(q) * (r - 8)) + ',' + (y + Math.sin(q) * (r - 8)) + ' L' + (x + Math.cos(q) * (r - 2)) + ',' + (y + Math.sin(q) * (r - 2)) + '" stroke="#C3CAD8" stroke-width="2"/>'; }).join('') + '<g' + (id ? ' id="' + id + '" style="transform-origin:' + x + 'px ' + y + 'px"' : '') + '><path d="M' + x + ',' + y + ' L' + (x + Math.cos(a) * (r - 14)) + ',' + (y - Math.sin(a) * (r - 14)) + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/></g><circle cx="' + x + '" cy="' + y + '" r="5" fill="' + c + '"/>', KP(o)); }
  };
  // an arrow to the right, to the left or down
  t.h = function (a, b, y, o, c) { return a < b ? t.ar('M' + a + ',' + y + ' H' + (b - 12), [b, y], o, c) : t.ar('M' + a + ',' + y + ' H' + (b + 12), [b, y], o, c, { a: 180 }); };
  t.v = function (x, a, b, o, c) { return t.ar('M' + x + ',' + a + ' V' + (b - 12), [x, b], o, c, { a: 90 }); };
  // a person at a desk with a laptop
  t.desk = function (who, x, y, z, o, s) { var p = PRO.Q(0, 0, 4, 22); return part(halo(x, y, 52 * z, 25 * z) + draw('Figure', x + p[0] * z, y + p[1] * z, z, Object.assign({}, who, { flip: 1 })) + draw('Desk', x, y, z, {}) + (s ? label(x, y + 34 * z + 22, s) : ''), o); };
  // ---- the people and the kitchens of this video
  t.ZOE = k.CAST.Zoe;
  t.KATE = k.CAST.Kate || { top: '#5E9698', topD: '#487A7C', hair: '#C58F5A', cut: 'bob', wears: 'blazer', pants: '#4A5265', pantsD: '#3B4254', glasses: 1 };
  t.COOK = { top: '#EEF1F6', topD: '#D5DCE9', hair: '#5A3D2C', cut: 'crop', wears: 'shirt', pants: '#5A6478', pantsD: '#4A5265', cap: 1 };
  t.HELP = { top: '#A394B8', topD: '#84749B', hair: '#2F2624', cut: 'bun', wears: 'tee', apron: '#DCE6DA', pants: '#4A5265', pantsD: '#3B4254', skin: '#8A5F47', skinD: '#744D38' };
  t.Y = { x: 440, y: 424, f: 1.4 }; t.at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [t.Y.x + t.Y.f * q[0], t.Y.y + t.Y.f * q[1]]; };
  t.room = function (o) { return part(draw('CakeShop', t.Y.x, t.Y.y, t.Y.f, {}), KP(o)); };
  t.put = function (name, u, v, z, m, o, f, id, hw) { var p = t.at(u, v, z), M = t.Y.f * m; return part((id ? '<g id="' + id + '">' : '') + halo(p[0], p[1], (hw || 28) * M, (hw || 28) * M * .48) + draw(name, p[0], p[1], M, f || {}) + (id ? '</g>' : ''), KP(o)); };
  t.hall = function (name) { return part(draw(name, t.Y.x, t.Y.y, t.Y.f, {}), { on: 0, cls: 'keep' }); };
  t.pin = function (x, y, s, at, o) { return part(k.label(x, y, s, at, {}), o); };
  t.answer = function (x, y, s, o, fill) { var m = k.msg(x, y, s, { fill: fill || '#F0EDE6' }); return part(hl(m.x, m.y || y, m.w, m.h, 18) + m.s, KP(o)); };
  t.BADT = 'font-weight:650;fill:#8E4636'; t.OKT = 'font-weight:650;fill:#4C7A57';
  t.ask = function (right, y, s, o) { return part(k.msg(0, y, s, { right: right }).s, KP(o)); };
  // a result: green or red
  t.res = function (x, y, s, ok, o) { var w = k.tw(s) + 40; return part(hl(x, y, w, 46, 12) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="10" fill="' + (ok ? '#EAF1E8' : '#F6E9E4') + '" stroke="' + (ok ? k.GREEN : t.RED) + '" stroke-width="1.8"/>' + text(x + w / 2, y + 31, s, { a: 'middle', s: ok ? t.OKT : t.BADT }), KP(o)); };
  // the chip of a source below an answer
  t.src = function (x, y, s, o) { var w = k.tw(s) + 58; return part(hl(x, y, w, 44, 10) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="9" fill="#F3EFF7" stroke="#A394B8" stroke-width="1.6"/>' + k.page(x + 24, y + 22, .6) + text(x + 44, y + 30, s), KP(o)); };
  // an empty place with a broken line
  t.dash = function (x, y, w, h, s, o, c) { return part(hl(x, y, w, h, 12) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="none" stroke="' + (c || t.RED) + '" stroke-width="2.2" stroke-dasharray="8 7"/>' + text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', s: bold }), KP(o)); };
  // a thumb: down or up
  t.thumb = function (x, y, up, o, c) { return part('<circle class="halo" cx="' + x + '" cy="' + y + '" r="30"/><circle cx="' + x + '" cy="' + y + '" r="21" fill="#fff" stroke="' + (c || '#AEB8CB') + '" stroke-width="2"/><path transform="translate(' + x + ' ' + y + ') scale(' + (up ? 1 : -1) + ')" d="M-9,-1 h4 v9 h-4 Z M-4,7.6 V-1.4 L0,-9.6 q3.4,.4 2.6,4 L2,-2.6 h5.4 q2,.4 1.6,2.4 l-1.6,6 q-.6,1.8 -2.4,1.8 Z" fill="' + (c || '#5B7195') + '"/>', KP(o)); };
  k.w = t;
})();

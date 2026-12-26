/* The helpers of this video: flat cards and people, and a pharmacy.
   New objects (PRO.K): Pharmacy (a room with shelves of medicine and a green cross; gap: one place is empty), MedBox (a box of medicine with a label), OrderBag {nr} (a paper bag with the order number), OrderBook (an open book with the orders) */
(function () {
  var k = KIT, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var P = PRO, K = P.K, Q = P.Q, n = P.n, box = P.box, cyl = P.cyl, ln = P.stroke, pt = function (q) { return n(q[0]) + ',' + n(q[1]); };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; }, r = P.r;
  // a small box of medicine on a wall shelf: white, with a coloured band
  var small = function (x, y, w, h, c) { return r(x, y - h, w, h, '#FFFFFF', { s: 1, w: .7, rx: .8 }) + r(x + .5, y - h * .62, w - 1, h * .34, c, { rx: .4 }); };
  // ---- the room of a pharmacy: three shelves with boxes and a green sign with a cross. o.gap: one place on the shelf is empty
  K.Pharmacy = function (x, y, o) {
    o = o || {}; var C = ['#8DA3C4', '#C48C7D', '#93AB90', '#A394B8', '#5E9698'], s = '', w, i, j, X;
    for (j = 0; j < 3; j++) { X = -70; s += r(-73, 30 + j * 21, 128, 2.6, '#C0AD95', { s: 1 }); for (i = 0; i < 9; i++) { w = [11, 9, 12.6][(i + j) % 3]; if (!(o.gap && j === 0 && i === 5)) s += small(X, 30 + j * 21, w, [12, 14, 10][(i * 2 + j) % 3], C[(i * 3 + j) % 5]); X += w + 3; } }
    s += r(66, 14, 26, 26, '#FFFFFF', { s: 1, w: .8, rx: 3 }) + '<path d="M76,18 h6 v6 h6 v6 h-6 v6 h-6 v-6 h-6 v-6 h6 Z" fill="#5C9A78"/>';
    w = r(-40, 22, 64, 40, '#D6E2F0', { s: 1, rx: 1 }) + '<path d="M-8,22 V62" stroke="#F7F5F1" stroke-width="2"/>' + r(-42, 62, 68, 2.4, '#fff', { s: 1 });
    var p = Q(x, y, -90, 50); return P.room(x, y, 104, 66, 94, P.T.sage, s, w, [-60, 60, -56, 4]) + P.plant(p[0], p[1]);
  };
  // ---- a box of medicine with a label on its long side
  K.MedBox = function (x, y, o) {
    o = o || {}; var c = o.c || '#8DA3C4';
    return P.shadow(x, y, -10, 10, -5, 5) + box(x, y, -10, 10, -5, 5, 0, 13, { t: '#FFFFFF', l: '#F4F6FA', r: '#D5DCE8' }) + g(P.onU(x, y, -5, 13), r(-9, 1.4, 18, 3.4, c, { rx: .6 }) + ln('M-7,7.4 H5 M-7,10 H1', '#5B7195', 1.1));
  };
  // ---- a brown paper bag of the pharmacy with a folded top, a green cross and a tag with the order number
  K.OrderBag = function (x, y, o) {
    var W = 14, D = 4, H = 32;
    return P.shadow(x, y, -W, W, -D, D) + box(x, y, -W, W, -D, D, 0, H, { t: '#E4D2B4', l: '#EBDCC3', r: '#CDB794' }, { R: .6 }) + g(P.onU(x, y, -D, H), '<path d="M' + -W + ',-.6 H' + W + ' V4.400 l-2,1.6 l-2,-1.6 l-2,1.6 l-2,-1.6 l-2,1.6 l-2,-1.6 l-2,1.6 l-2,-1.6 l-2,1.6 l-2,-1.6 l-2,1.6 l-2,-1.6 l-2,1.6 l-2,-1.6 Z" fill="#D9C5A2" stroke="#A8906A" stroke-width=".7" stroke-linejoin="round"/>' + '<path d="M-1.5,7.2 h3 v2.5 h2.5 v3 h-2.5 v2.5 h-3 v-2.5 h-2.5 v-3 h2.5 Z" fill="#5C9A78"/>' + r(-12.4, 16.6, 24.8, 12, '#FFFFFF', { s: 1, w: .7, rx: 1.2 }) + '<text x="0" y="25.800" text-anchor="middle" class="sign" style="font-size:8.6px;font-weight:700;fill:#1B2438">' + ((o && o.nr) || '') + '</text>');
  };
  // ---- a computer screen with its back to the room is too small here: the pharmacist reads an open folder
  K.OrderBook = function (x, y) { var q = function (u, v, z) { return Q(x, y, u, v, z); }; return P.face([q(-12, -8, 0), q(12, -8, 0), q(12, 8, 0), q(-12, 8, 0)], '#5B7195', { w: .8 }) + P.face([q(-11, -7, .8), q(0, -7, 1.6), q(0, 7, 1.6), q(-11, 7, .8)], '#fff', { w: .8 }) + P.face([q(0, -7, 1.6), q(11, -7, .8), q(11, 7, .8), q(0, 7, 1.6)], '#F9F7F3', { w: .8 }) + [0, 1, 2].map(function (i) { return ln('M' + pt(q(-9 + i * 2.8, -5, 1)) + ' L' + pt(q(-9 + i * 2.8, 5, 1)) + ' M' + pt(q(2.4 + i * 2.8, -5, 1.4)) + ' L' + pt(q(2.4 + i * 2.8, 5, 1.4)), '#9FB0CC', .9); }).join(''); };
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
  // ---- the people and the pharmacy of this video
  t.MIA = { top: '#6F87B0', topD: '#586F97', hair: '#5A3A28', cut: 'bob', pants: '#4A5265', pantsD: '#3B4254' };
  t.PH = { who: 'cu13', coat: 1, top: '#93AB90', topD: '#DDE1E9', hair: '#2F2624', cut: 'bun', skin: '#A97C5F', skinD: '#946A50', pants: '#5B5348', pantsD: '#4A443B' };
  t.Y = { x: 440, y: 420, f: 1.78 }; t.at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [t.Y.x + t.Y.f * q[0], t.Y.y + t.Y.f * q[1]]; };
  t.room = function (o, f) { return part(draw('Pharmacy', t.Y.x, t.Y.y, t.Y.f, f || {}), KP(o)); };
  t.put = function (name, u, v, z, m, o, f, id, hw) { var p = t.at(u, v, z), M = t.Y.f * m; return part((id ? '<g id="' + id + '">' : '') + halo(p[0], p[1], (hw || 28) * M, (hw || 28) * M * .48) + draw(name, p[0], p[1], M, f || {}) + (id ? '</g>' : ''), KP(o)); };
  t.counter = function (o) { var p = t.at(0, 2); return part(halo(p[0], p[1] - 10, 96, 50) + draw('ShopCounter', p[0], p[1], t.Y.f * 1.25, {}), o); };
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

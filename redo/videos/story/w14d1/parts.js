/* The helpers of this video: flat cards and people, a museum and an interview room.
   New objects (PRO.K): MuseumHall (a hall with three rooms and paintings), PhotoSign (a sign on a stand: photos allowed, or no) */
(function () {
  var k = KIT, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var P = PRO, K = P.K, Q = P.Q, n = P.n, box = P.box, cyl = P.cyl, ln = P.stroke, pt = function (q) { return n(q[0]) + ',' + n(q[1]); };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; }, r = P.r;
  var RW = { U: 104, V: 62, H: 92 };
  // ---- a museum hall with three rooms next to each other: two short walls between them, and paintings
  K.MuseumHall = function (x, y) {
    var fr = function (u, h, w, hh, a, b, c) { return P.hang(u, h, w, hh, 2) + r(u, h, w, hh, '#D8C6A4', { s: 1, w: .9, rx: 1 }) + r(u + 3, h + 3, w - 6, hh - 6, a) + '<path d="M' + (u + 3) + ',' + (h + hh - 3) + ' v-' + n(hh * .3) + ' q' + n(w * .22) + ',-' + n(hh * .3) + ' ' + n(w * .45) + ',-3 q' + n(w * .2) + ',-' + n(hh * .16) + ' ' + n(w * .55 - 6) + ',2 v' + n(hh * .3 + 1) + ' Z" fill="' + b + '"/><circle cx="' + n(u + w * .7) + '" cy="' + n(h + hh * .3) + '" r="' + n(hh * .1) + '" fill="' + c + '"/>'; };
    var w = fr(-122, 20, 46, 34, '#DCE6F0', '#8FAE94', '#E8D9B4') + fr(-26, 14, 30, 42, '#EFE0DA', '#B98F8C', '#FFFFFF') + fr(10, 22, 24, 26, '#E6E0EE', '#84749B', '#FFFFFF') + fr(62, 18, 52, 36, '#E3ECEA', '#5E9698', '#F0DCC0');
    var s = P.room(x, y, 134, 76, 98, P.T.blue || P.T.sage, w, '', null), C = { t: '#FFFFFF', l: '#EDF0F6', r: '#D5DCE9' };
    return s + [-46, 44].map(function (u) { return box(x, y, u - 2, u + 2, 22, 75, 0, 74, C); }).join('');
  };
  // ---- a sign on a stand: a camera with a green tick, or with a red line (no)
  K.PhotoSign = function (x, y, o) {
    o = o || {}; var c = o.no ? '#C07F6E' : '#5F8F6B', Y = y - 46;
    return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="10" ry="4.6" fill="#AEB8CB" stroke="#8792A8" stroke-width=".9"/>' + ln('M' + n(x) + ',' + n(y - 1) + ' V' + n(Y + 12), '#8792A8', 2.6) + '<circle cx="' + n(x) + '" cy="' + n(Y) + '" r="16" fill="#fff" stroke="' + c + '" stroke-width="2.6"/><path d="M' + n(x - 9) + ',' + n(Y - 4) + ' h4 l2,-3 h6 l2,3 h4 v11 h-18 Z" fill="#5B7195" stroke="#5B7195" stroke-width="1" stroke-linejoin="round"/><circle cx="' + n(x) + '" cy="' + n(Y + 1.4) + '" r="3.3" fill="#fff"/>' + (o.no ? ln('M' + n(x - 11) + ',' + n(Y - 11) + ' L' + n(x + 11) + ',' + n(Y + 11), c, 2.8) : '<circle cx="' + n(x + 12) + '" cy="' + n(Y + 11) + '" r="6.4" fill="' + c + '"/>' + ln('M' + n(x + 9) + ',' + n(Y + 11) + ' l2.2,2.4 l4,-4.6', '#fff', 1.7));
  };
  // a room for interviews: a board with a simple chart on the back wall
  K.TalkRoom = function (x, y) {
    var p = Q(x, y, 92, 50), w = P.hang(-52, 18, 92, 48, 2) + r(-52, 18, 92, 48, '#CBD2DF', { s: 1, rx: 2 }) + r(-49, 21, 86, 42, '#fff', { rx: 1 }) + P.stroke('M-40,30 h30 M-40,37 h22 M-40,44 h26', '#C3CAD8', 2) + [10, 17, 22].map(function (h, i) { return r(4 + i * 10, 56 - h, 6, h, ['#C3D3E8', '#8DA3C4', '#5B7195'][i], { rx: 1 }); }).join('');
    return P.room(x, y, RW.U, RW.V, RW.H, P.T.plum, w, P.view(-34, 26, 56, 42, 3, {}), [-62, 72, -44, 24]) + P.plant(p[0], p[1]);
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
  // ---- the people and the museum of this video
  t.ZOE = k.CAST.Zoe;
  t.REC = { top: '#8E78A8', topD: '#73608C', hair: '#8A4B2E', cut: 'long', wears: 'blouse', pants: '#4A5265', pantsD: '#3B4254' };
  t.INT = { top: '#3F6B7A', topD: '#305663', hair: '#8C9099', cut: 'short', wears: 'cardigan', glasses: 1, pants: '#4A5265', pantsD: '#3B4254' };
  t.GRD = { top: '#4F6288', topD: '#3E4F70', hair: '#3A3230', cut: 'crop', wears: 'blazer', pants: '#3B4254', pantsD: '#2E3444', skin: '#8A5F47', skinD: '#744D38' };
  t.P3 = { top: '#8FA7BF', topD: '#6F88A2', hair: '#4A3428', cut: 'bob', wears: 'shirt', pants: '#5A6478', pantsD: '#4A5265' };
  t.P4 = { top: '#A9826F', topD: '#8D6A59', hair: '#2F2624', cut: 'crop', wears: 'jumper', skin: '#8A5F47', skinD: '#744D38', pants: '#5A6478', pantsD: '#4A5265' };
  t.hole = function () { return ''; };
  t.Y = { x: 440, y: 424, f: 1.4 }; t.at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [t.Y.x + t.Y.f * q[0], t.Y.y + t.Y.f * q[1]]; };
  t.room = function (o) { return part(draw('CakeShop', t.Y.x, t.Y.y, t.Y.f, {}), KP(o)); };
  t.put = function (name, u, v, z, m, o, f, id, hw) { var p = t.at(u, v, z), M = t.Y.f * m; return part((id ? '<g id="' + id + '">' : '') + halo(p[0], p[1], (hw || 28) * M, (hw || 28) * M * .48) + draw(name, p[0], p[1], M, f || {}) + (id ? '</g>' : ''), KP(o)); };
  // the museum of steps 6 and 7
  t.hall = function () { return part(draw('MuseumHall', t.Y.x, t.Y.y, t.Y.f, {}), { on: 0, cls: 'keep' }); };
  t.talk = function (x, y, f, o) { return part(draw('TalkRoom', x, y, f, {}), KP(o || { on: 0 })); };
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

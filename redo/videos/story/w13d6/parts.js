/* The helpers of this video: flat cards and people, and a bakery.
   New objects (PRO.K): Loaf (a loaf of bread; burnt, good), RingTimer (a kitchen timer that stands on a table; ring) */
(function () {
  var k = KIT, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var P = PRO, K = P.K, Q = P.Q, n = P.n, box = P.box, cyl = P.cyl, ln = P.stroke, pt = function (q) { return n(q[0]) + ',' + n(q[1]); };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; }, r = P.r;
  // ---- a loaf of bread, about 30 wide. o.burnt: dark; o.good: light and high
  K.Loaf = function (x, y, o) {
    o = o || {}; var c = o.burnt ? '#6B4A38' : o.good ? '#D9A56B' : '#C8A27C', d = o.burnt ? '#4F3529' : o.good ? '#BD8850' : '#AE8762', h = o.good ? 15 : 11, e = o.burnt ? '#8A6550' : '#F0DCC0';
    var s = '<ellipse cx="' + n(x + 1.5) + '" cy="' + n(y + 2) + '" rx="18" ry="7" fill="#17233F" fill-opacity=".14"/><path d="M' + n(x - 15) + ',' + n(y - 1) + ' q-2,-' + n(h * .9) + ' 7,-' + n(h) + ' q9,-3.4 17,0 q8,' + n(h * .16) + ' 6.4,' + n(h) + ' q-1,6 -15.4,6 q-14.4,0 -15,-6 Z" fill="' + c + '" stroke="' + d + '" stroke-width="1.1" stroke-linejoin="round"/>';
    return s + [-6, 1, 8].map(function (u) { return ln('M' + n(x + u - 2.4) + ',' + n(y - h - .4) + ' q3.4,1.6 3.6,5', e, 1.7); }).join('');
  };
  // ---- a timer that stands on a table, with lines when it rings
  K.RingTimer = function (x, y, o) {
    o = o || {}; var s = P.shadow(x, y, -7, 7, -4, 4) + '<g transform="translate(0 -13)">' + K.KitchenTimer(x, y, { a: o.a || 300 }) + '</g>';
    return s + (o.ring ? ln('M' + n(x - 17) + ',' + n(y - 22) + ' q-4,8 0,17 M' + n(x + 17) + ',' + n(y - 22) + ' q4,8 0,17 M' + n(x - 22) + ',' + n(y - 25) + ' q-6,11 0,23 M' + n(x + 22) + ',' + n(y - 25) + ' q6,11 0,23', '#C07F6E', 1.8) : '');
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
  // ---- the people and the bakery of this video
  t.ZOE = k.CAST.Zoe;
  t.BK = { top: '#8FA7BF', topD: '#6F88A2', hair: '#8A5A3A', cut: 'crop', wears: 'shirt', apron: '#FFFFFF', pants: '#5A6478', pantsD: '#4A5265' };
  t.GU = { top: '#6F87B0', topD: '#586F97', hair: '#4A3428', cut: 'bob', pants: '#4A5265', pantsD: '#3B4254' };
  t.hole = function () { return ''; };
  t.Y = { x: 440, y: 424, f: 1.4 }; t.at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [t.Y.x + t.Y.f * q[0], t.Y.y + t.Y.f * q[1]]; };
  t.room = function (o) { return part(draw('CakeShop', t.Y.x, t.Y.y, t.Y.f, {}), KP(o)); };
  t.put = function (name, u, v, z, m, o, f, id, hw) { var p = t.at(u, v, z), M = t.Y.f * m; return part((id ? '<g id="' + id + '">' : '') + halo(p[0], p[1], (hw || 28) * M, (hw || 28) * M * .48) + draw(name, p[0], p[1], M, f || {}) + (id ? '</g>' : ''), KP(o)); };
  // the bakery of steps 3, 4, 5 and 12: the baker behind the left table, a second table at the right
  t.place = function (o) { var z = { on: 0 }; return t.room(z) + t.put('Figure', -42, 24, 0, .95, o.baker || z, t.BK) + t.put('ShopTable', -40, -2, 0, 1.25, z, {}, 0, 30) + t.put('ShopTable', 44, -2, 0, 1.25, z, {}, 0, 30); };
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

KIT.bk = KIT.w;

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


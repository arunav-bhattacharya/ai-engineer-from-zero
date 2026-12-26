/* The helpers of this video. New objects (PRO.K): Engine (a car engine, o.stand: 1 on a stand with four wheels), TestTrack (a piece of road with a white line; cars drive along u), TripDesk (a map with trips on a table) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, box = P.box, cyl = P.cyl, onU = P.onU, onV = P.onV, ln = P.stroke, r = P.r, n = P.n, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', ST = { t: '#DDE3EC', l: '#B4C0D2', r: '#8B9AB3' }, DK = { t: '#8792A8', l: '#6E7C97', r: '#56627D' }, BL = { t: '#A9BDDA', l: '#8DA3C4', r: '#6E86AB' };
  // ---- a car engine. (x, y): the ground under its middle
  K.Engine = function (x, y, o) {
    o = o || {}; var s = P.shadow(x, y, -32, 34, -17, 17), z = o.stand ? 15 : 0, i, p, g;
    if (z) { [[-26, 12], [26, 12], [-26, -12], [26, -12]].forEach(function (q) { s += cyl(x, y, q[0], q[1], 2.4, 0, 4, DK) + box(x, y, q[0] - 1.8, q[0] + 1.8, q[1] - 1.8, q[1] + 1.8, 4, 12, DK, { R: .8 }); }); s += box(x, y, -31, 31, -16, 16, 11, 15, { t: '#D9A598', l: '#C07F6E', r: '#A06353' }, { R: 3 }); }
    s += box(x, y, -20, 20, -9, 9, z, z + 8, DK, { R: 3 }) + box(x, y, -25, 25, -12, 12, z + 7, z + 26, ST, { R: 4 });
    // the gearbox end, the head with the cover
    s += box(x, y, -24, 24, -10.6, 10.6, z + 26, z + 32, DK, { R: 3 }) + box(x, y, -22, 22, -8.4, 8.4, z + 32, z + 39, BL, { R: 3.4 });
    for (i = 0; i < 4; i++) { s += cyl(x, y, -15 + i * 10, 0, 2, z + 39, z + 43, { t: '#46536E', l: '#46536E', r: '#33405C' }); }
    // the pipes at the front side
    g = ''; [-17, -6, 5, 16].forEach(function (u) { g += '<path d="M' + u + ',-21 C' + u + ',-13 ' + (u - 1) + ',-9 ' + (u * .4 - 2) + ',-5" fill="none" stroke="#8A6A5C" stroke-width="4.6" stroke-linecap="round"/><path d="M' + (u - .9) + ',-20.6 C' + (u - .9) + ',-13 ' + (u - 1.9) + ',-9 ' + (u * .4 - 3) + ',-5.6" fill="none" stroke="#C9A596" stroke-width="1.4" stroke-linecap="round"/>'; });
    s += '<g transform="' + onU(x, y, -12.2, z) + '">' + g + r(-13, -7, 22, 5, '#8A6A5C', { rx: 2.4 }) + '</g>';
    // the wheels and the belt at the right end
    s += '<g transform="' + onV(x, y, 25.4, z) + '"><path d="M-7.6,-9 L-3.4,-27.4 L4.4,-27.4 L8.4,-11 Z" fill="none" stroke="#2B3650" stroke-width="2" stroke-linejoin="round"/>' + [[0, -10, 7.4], [.4, -25.4, 4.6]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="#46536E"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + n(q[2] * .62) + '" fill="#C9D1DF"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="1.5" fill="#46536E"/>'; }).join('') + '</g>';
    return s;
  };
  // ---- a table with a road map and three trips on it
  K.TripDesk = function (x, y) {
    var s = P.shadow(x, y, -38, 38, -20, 20), D = { t: '#E9DDCD', l: '#D6C5AF', r: '#C0AD95' }; [[-33, 15], [33, 15], [-33, -15], [33, -15]].forEach(function (q) { s += box(x, y, q[0] - 2, q[0] + 2, q[1] - 2, q[1] + 2, 0, 28, D, { R: 1 }); });
    s += box(x, y, -38, 38, -20, 20, 28, 31.6, D, { R: 4 }) + P.plate(x, y, -30, 24, -15, 15, 32, '#F6F8FB', { R: 2, e: 1 });
    var L = function (a, c, w) { return ln('M' + a.map(function (q) { var p = Q(x, y, q[0], q[1], 32.2); return n(p[0]) + ',' + n(p[1]); }).join(' L'), c, w); };
    s += L([[-26, 8], [20, 8]], '#D3D8E3', 1.6) + L([[-26, -4], [20, -4]], '#D3D8E3', 1.6) + L([[-14, -12], [-14, 12]], '#D3D8E3', 1.6) + L([[8, -12], [8, 12]], '#D3D8E3', 1.6);
    return s + L([[-26, 8], [-14, 8], [-14, -4], [8, -4], [8, -12]], '#C07F6E', 2.4) + L([[-24, -4], [8, -4], [8, 8], [20, 8]], '#2C4273', 2.4) + L([[-14, -12], [-14, 8], [-2, 8]], '#5C8A67', 2.4);
  };
  // ---- a road along u, U: half of its length; line: where the white line lies
  K.TestTrack = function (x, y, o) {
    o = o || {}; var U = o.U || 170, V = 34, s = box(x, y, -U, U, -V, V, -9, 0, { t: '#C9D5C6', l: '#A8B8A5', r: '#8A9C88' }, { R: 9 }) + P.plate(x, y, -U + 1, U - 1, -23, 23, .2, '#8E98AB', { R: 6 }), i, L = o.line || 90;
    for (i = -U + 14; i < L - 24; i += 32) s += P.plate(x, y, i, i + 16, -1, 1, .4, '#E6EBF2', { R: .8 });
    s += P.plate(x, y, L, L + 7, -22, 22, .5, '#FFFFFF', { R: 1 });
    [L - 6, L + 14].forEach(function () {}); [[L + 3, 29], [L + 3, -29]].forEach(function (q) { var c = Q(x, y, q[0], q[1]); s += '<path d="M' + n(c[0] - 5) + ',' + n(c[1]) + ' L' + n(c[0] - 1.2) + ',' + n(c[1] - 14) + ' h2.4 L' + n(c[0] + 5) + ',' + n(c[1]) + ' a5,2.4 0 0 1 -10,0 Z" fill="#C07F6E" stroke="#8E4F41" stroke-width=".7" stroke-linejoin="round"/><path d="M' + n(c[0] - 3.3) + ',' + n(c[1] - 5.4) + ' q3.3,1.6 6.6,0 l-1,-3.6 q-2.3,1 -4.6,0 Z" fill="#fff"/>'; });
    return s;
  };
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, ln: ln,
    // people of the car story: they have no name
    MAKER: { top: '#7D8BA6', topD: '#647390', hair: '#2F2624', cut: 'short', skin: '#C99B7C', skinD: '#B08566', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' },
    TRIPS: { top: '#B98D5E', topD: '#9A7248', hair: '#5B4032', cut: 'pony', wears: 'cardigan', pants: '#4A5568', pantsD: '#3A4456' },
    BUILD: { top: '#8E9F66', topD: '#72824E', hair: '#3A2C26', cut: 'crop', skin: '#A97C5F', skinD: '#946A50', wears: 'tee', pants: '#5B6478', pantsD: '#4A5265' },
    BOSS: { top: '#84749B', topD: '#6B5C82', hair: '#8C7A6B', cut: 'bob', wears: 'blazer', pants: '#465069', pantsD: '#394259' },
    // Sam next to cards and code is a round portrait with his name, all other people stand
    fig: function (who, x, y, z, o, f, tag) { if (who === k.CAST.Sam && tag) return k.work.who(tag, x, y, z * .82, o, f); return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 38, tag) : ''), o); },
    pic: function (name, x, y, z, o, f, h) { return part((h ? halo(x, y, h[0], h[1]) : '') + draw(name, x, y, z, f || {}), o); },
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    sheet: function (x, y, w, h, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"' + (c ? ' style="fill:' + c + '"' : '') + '/>', KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    win: function (x, y, w, h, title, icon, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon), KP(o)); },
    bar: function (x, y, w, h, c, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(6, w / 2) + '" fill="' + c + '"/>', KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); }
  };
  k.a1 = t;
})();

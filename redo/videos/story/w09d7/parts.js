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
/* New objects (PRO.K): CityWay (a small city on a board: a river, a bridge, a park, a church, a museum, a station; stairs: 1 puts steps into the park), TalkRoom (an office for an interview), TravelCase (a suitcase) */
(function () {
  var k = KIT, h = k.h, P = PRO, K = P.K, Q = P.Q, n = P.n, r = P.r, box = P.box, onU = P.onU, onV = P.onV, ln = P.stroke, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY;
  var CR = { t: '#F6F1E8', l: '#EFE3D4', r: '#DCCBB8' }, U = 124, V = 76;
  var small = function (name, x, y, z) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + z + ')">' + K[name](0, 0, {}) + '</g>'; };
  var tree = function (x, y) { return '<ellipse cx="' + n(x + 2) + '" cy="' + n(y + 1) + '" rx="8" ry="3.4" fill="#17233F" fill-opacity=".13"/><path d="M' + n(x) + ',' + n(y) + ' v-9" stroke="#8A6F55" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="' + n(x) + '" cy="' + n(y - 17) + '" rx="8" ry="10.5" fill="#93AB90" stroke="#5E7A5C" stroke-opacity=".5" stroke-width=".8"/>'; };
  var house = function (x, y, c) { return P.shadow(x, y, -13, 13, -10, 10) + box(x, y, -12, 12, -9, 9, 0, 17, CR) + '<g transform="' + onU(x, y, -9, 17) + '">' + r(-8, 5, 5, 5, '#C3D3E8') + r(2, 5, 5, 12, '#8A6F55') + '</g><g transform="' + onV(x, y, 12, 17) + '">' + r(-3, 5, 5, 5, '#B9C7DF') + '</g>' + P.hip(x, y, 14, 11, 17, 11, c); };
  K.CityWay = function (x, y, o) {
    o = o || {}; var F = function (l, c, z) { return P.face(l.map(function (q) { return Q(x, y, q[0], q[1], z || 0); }), c); }, id = P.newId();
    var road = function (l, w) { return '<path d="M' + l.map(function (q) { var p = Q(x, y, q[0], q[1], 0); return n(p[0]) + ',' + n(p[1]); }).join(' L') + '" fill="none" stroke="#fff" stroke-width="' + (w || 7) + '" stroke-linejoin="round" stroke-linecap="round"/>'; };
    var s = P.shadow(x, y + 6, -U, U, -V, V) + box(x, y, -U, U, -V, V, -9, 0, { t: '#EBE4D7', l: '#DDD5C8', r: '#C9BFAF' });
    s += '<clipPath id="' + id + '"><path d="' + P.ringD(x, y, -U + 1, U - 1, -V + 1, V - 1, P.rad(-U, U, -V, V), 0) + '"/></clipPath><g clip-path="url(#' + id + ')">';
    s += F([[-70, V], [-44, V], [-44, -52], [U, -52], [U, -V], [-70, -V]], '#C6DAEA') + F([[-24, -32], [30, -32], [30, 36], [-24, 36]], '#D5E2D1');
    s += road([[-U, -14], [U, -14]]) + road([[-34, V], [-34, -42], [U, -42]]) + road([[-U, 14], [-82, 14], [-82, -V]], 5) + road([[36, V], [36, -42]], 5) + road([[-34, 46], [U, 46]], 5) + road([[98, -42], [98, -14]]) + '</g>';
    var br = box(x, y, -74, -40, -20, -8, 0, 3, { t: '#F4EFE6', l: '#DDD5C8', r: '#C9BFAF' }) + box(x, y, -74, -40, -9.6, -8, 3, 8, CR);
    var L = [[-102, 44, function (p) { return small('Museum', p[0], p[1], .56); }], [-16, 62, function (p) { return house(p[0], p[1], P.T.sage); }], [82, 62, function (p) { return house(p[0], p[1], P.T.sage); }], [110, 62, function (p) { return house(p[0], p[1], P.T.brick); }],
      [-104, -44, function (p) { return house(p[0], p[1], P.T.brick); }], [54, 27, function (p) { return small('Tower', p[0], p[1], .5); }], [-14, 24, function (p) { return tree(p[0], p[1]); }], [12, 26, function (p) { return tree(p[0], p[1]); }], [24, 10, function (p) { return tree(p[0], p[1]); }], [-16, 2, function (p) { return tree(p[0], p[1]); }], [-14, -25, function (p) { return tree(p[0], p[1]); }], [58, -30, function (p) { return tree(p[0], p[1]); }],
      [-57, -14, function () { return br; }], [100, 12, function (p) { return station(p[0], p[1]); }]];
    if (o.stairs) L.push([4, -14, function (p) { return [0, 1, 2, 3].map(function (i) { return box(p[0], p[1], -10 + i * 5, 10, -6, 6, i * 3, 3 + i * 3, { t: '#F1EBE0', l: '#D9CEBB', r: '#BFB29B' }, { w: .7 }); }).join(''); }]);
    L.sort(function (a, b) { return (a[0] - a[1]) - (b[0] - b[1]); }); return s + L.map(function (q) { return q[2](Q(x, y, q[0], q[1], 0)); }).join('');
  };
  var station = function (x, y) {
    var s = P.shadow(x, y, -21, 21, -13, 13) + box(x, y, -20, 20, -12, 12, 0, 22, CR) + '<g transform="' + onU(x, y, -12, 22) + '">' + r(-15, 8, 7, 14, '#C3D3E8') + r(-5, 8, 10, 14, '#8792A8') + r(8, 8, 7, 14, '#C3D3E8') + '</g>' + box(x, y, -22, 22, -14, 14, 22, 25, { t: '#8DA3C4', l: '#7088AE', r: '#5B7092' });
    return s + box(x, y, -7, 7, -13, -9, 25, 37, CR) + '<g transform="' + onU(x, y, -13, 37) + '"><circle cx="0" cy="6" r="4.4" fill="#fff" stroke="#5B7092" stroke-width="1"/><path d="M0,6 V3 M0,6 H2" stroke="' + NAVY + '" stroke-width="1" stroke-linecap="round"/></g>';
  };
  K.TalkRoom = function (x, y) {
    var u = 92, v = 62, H = 96, g = P.view(-6, 12, 66, 40, 2), w = r(-44, 22, 36, H - 22, '#C9B08F', { s: 1 }) + r(-41, 25, 30, H - 25, '#D9C3A6') + '<circle cx="-15" cy="58" r="1.8" fill="#6B7690"/>', p = Q(x, y, -70, 44);
    return P.room(x, y, u, v, H, P.T.blue, g, w, [-60, 62, -44, 34]) + P.plant(p[0], p[1]);
  };
  K.TravelCase = function (x, y) { return P.shadow(x, y, -9, 9, -5, 5) + box(x, y, -9, 9, -4.6, 4.6, 2, 27, { t: '#7C8FB4', l: '#5F749C', r: '#4A5C80' }, { R: 2 }) + '<g transform="' + onU(x, y, -4.6, 27) + '">' + ln('M-4,3 V22 M4,3 V22', '#4A5C80', 1.1) + '</g>' + '<path d="M' + n(x - 4) + ',' + n(y - 25) + ' v-14 h8 v11" fill="none" stroke="#8792A8" stroke-width="1.6" stroke-linejoin="round"/>'; };
  h.C = { x: 412, y: 372, f: 1.7 };
  h.city = function (o, f) { return h.put('CityWay', h.C, 0, 0, 0, o || { on: 0 }, f); };
  // a way through the city, with a white edge and a head
  h.way = function (l, o, c, f) { var p = l.map(function (q) { return h.at(h.C, q[0], q[1], q[2] || 0); }), a = p[p.length - 2], z = p[p.length - 1], dx = z[0] - a[0], dy = z[1] - a[1], d = Math.hypot(dx, dy), e = p.slice(0, -1).concat([[z[0] - dx / d * 13, z[1] - dy / d * 13]]), D = 'M' + e.map(function (q) { return n(q[0]) + ',' + n(q[1]); }).join(' L'); return h.raw('<path d="' + D + '" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>', o) + h.ar(p, o, c || NAVY, Object.assign({ w: 6 }, f)); };
  h.spot = function (u, v, o, s) { var p = h.at(h.C, u, v, 0); return h.raw('<circle cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" r="15" fill="' + NAVY + '" stroke="#fff" stroke-width="3"/>' + text(p[0], p[1] + 7, s, { a: 'middle', s: 'font-weight:650;fill:#fff;font-size:20px' }), o); };
  h.WOMAN = { top: '#7F9158', topD: '#677843', hair: '#5B4032', cut: 'bob', wears: 'jumper', pants: '#4F5668', pantsD: '#3E4556' };
  h.MAN = { top: '#93806E', topD: '#776654', hair: '#8C9099', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
  h.YOU = { top: '#5E9698', topD: '#47787B', hair: '#2F2624', cut: 'bob', skin: '#C99A76', skinD: '#AF8160', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
})();

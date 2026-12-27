/* The helpers of this video: flat cards, Victor, Python code, the street with the rental car, and its dashboard. Objects: objects-eye.js (StopStreet), objects-garage.js (Car) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, box = P.box, cyl = P.cyl, onU = P.onU, onV = P.onV, ln = P.stroke, r = P.r, n = P.n, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E';
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, ln: ln,
    // people of the car story: they have no name
    MAKER: { top: '#7D8BA6', topD: '#647390', hair: '#2F2624', cut: 'short', skin: '#C99B7C', skinD: '#B08566', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' },
    TRIPS: { top: '#B98D5E', topD: '#9A7248', hair: '#5B4032', cut: 'pony', wears: 'cardigan', pants: '#4A5568', pantsD: '#3A4456' },
    BUILD: { top: '#8E9F66', topD: '#72824E', hair: '#3A2C26', cut: 'crop', skin: '#A97C5F', skinD: '#946A50', wears: 'tee', pants: '#5B6478', pantsD: '#4A5265' },
    BOSS: { top: '#84749B', topD: '#6B5C82', hair: '#8C7A6B', cut: 'bob', wears: 'blazer', pants: '#465069', pantsD: '#394259' },
    fig: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 38, tag) : ''), o); },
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
  // the assistant (F2), the clerk of the bank (F1) and the other user (HOST) have no name
  t.HOST = { top: '#8C7A5E', topD: '#71624A', hair: '#5A4A42', cut: 'short', beard: 1, skin: '#D2A384', skinD: '#B98A6C', wears: 'shirt', pants: '#4E5A52', pantsD: '#3F4942' };
  t.F1 = { top: '#7D8BA6', topD: '#647390', hair: '#2F2624', cut: 'short', skin: '#C99B7C', skinD: '#B08566', wears: 'jumper', pants: '#4A5265', pantsD: '#3B4254' };
  t.F2 = { top: '#B98D5E', topD: '#9A7248', hair: '#5B4032', cut: 'pony', wears: 'cardigan', pants: '#4A5568', pantsD: '#3A4456' };
  // Python code with calm colours: py('return 0.0')
  t.py = function (s) { return s.split(/(#.*$|"[^"]*"|'[^']*'|\b(?:def|return|if|else|for|in|or|is|None|from|import|fun|val|var|null)\b|\b\d+(?:\.\d+)?\b)/).map(function (q, i) { q = q.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); return !(i % 2) ? q : /^#/.test(q) ? '<tspan fill="#6C7896">' + q + '</tspan>' : /^["']/.test(q) ? k.tok.s(q) : /^\d/.test(q) ? k.tok.n(q) : k.tok.k(q); }).join(''); };
  // a line of code with a field behind it
  t.code = function (x, y, s, o, w) { return part((w ? '<rect class="hl" x="' + (x - 12) + '" y="' + (y - 27) + '" width="' + w + '" height="40" rx="7"/>' : '') + k.mono(x, y, t.py(s)), Object.assign({ cls: 'code keep' }, o)); };
  // the dashboard of a car from the seat of the driver: f = { wheel, left, right, gauge, warn, wipe: options }
  t.dash = function (x, y, z, f) {
    var g = function (s, o) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + s + '</g>', KP(Object.assign({ on: 0 }, o))); }, st = function (d, w, c) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
    var gauge = function (cx, a) { return '<circle cx="' + cx + '" cy="-30" r="30" fill="#fff" stroke="#8DA3C4" stroke-width="2.4"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var q = Math.PI * (1.15 - i * .216 - .0) , c = Math.cos(q), s = -Math.sin(q); return st('M' + (cx + 22 * c).toFixed(1) + ',' + (-30 + 22 * s).toFixed(1) + ' L' + (cx + 26 * c).toFixed(1) + ',' + (-30 + 26 * s).toFixed(1), 1.8, '#8793AC'); }).join('') + st('M' + cx + ',-30 l' + a, 2.6, RED) + '<circle cx="' + cx + '" cy="-30" r="3.4" fill="#2C4273"/>'; };
    var lever = function (m, ic) { return st('M' + 46 * m + ',44 L' + 128 * m + ',18', 17, '#3B4A6B') + st('M' + 104 * m + ',25.6 L' + 128 * m + ',18', 17, '#8DA3C4') + '<circle cx="' + 158 * m + '" cy="6" r="21" fill="#fff" stroke="#8DA3C4" stroke-width="2"/>' + (ic === 'light' ? '<path d="M' + (158 * m - 2) + ',-5 a11,11 0 0 0 0,22 z" fill="#5E9698"/>' + st('M' + (158 * m + 3) + ',-1 h9 M' + (158 * m + 3) + ',6 h9 M' + (158 * m + 3) + ',13 h9', 2.4, '#5E9698') : st('M' + (158 * m - 12) + ',2 q12,-11 24,0 M' + 158 * m + ',14 l-7,-13', 2.8, '#2C4273') + '<circle cx="' + 158 * m + '" cy="14" r="2.8" fill="#2C4273"/>'); };
    var s = g('<path d="M-214,-26 Q-206,-92 -110,-92 H110 Q206,-92 214,-26 V62 Q214,82 194,82 H-194 Q-214,82 -214,62 Z" fill="#DCE2EC" stroke="#A9B2C4" stroke-width="2"/><path d="M-84,-64 Q-78,-80 -60,-80 H60 Q78,-80 84,-64 V20 H-84 Z" fill="#EDF1F9"/>', f.body);
    s += g(gauge(-40, '-14,-14') + gauge(40, '-20,6'), f.gauge);
    s += g('<g class="hx"' + (f.id ? ' id="' + f.id + '"' : '') + '>' + lever(-1, f.odd ? 'wipe' : 'light') + '</g>', f.left) + g(lever(1, f.odd ? 'light' : 'wipe'), f.right);
    return s + g('<circle cx="0" cy="66" r="80" fill="none" stroke="#2B3A5C" stroke-width="15"/><circle cx="0" cy="66" r="80" fill="none" stroke="#566685" stroke-width="4"/>' + st('M-70,66 H70 M0,66 V138', 13, '#3B4A6B') + '<circle cx="0" cy="66" r="24" fill="#8DA3C4" stroke="#2B3A5C" stroke-width="3"/>', f.wheel);
  };
  // the warning lamp of the dashboard, clear of the wheel. on: 1 = orange with a glow; 0 = the empty place where the other car has it
  t.lamp = function (x, y, on, o) { return part(on ? '<circle cx="' + x + '" cy="' + y + '" r="46" fill="#F2A33C" fill-opacity=".16"/><circle cx="' + x + '" cy="' + y + '" r="36" fill="#F2A33C" fill-opacity=".28"/><circle cx="' + x + '" cy="' + y + '" r="25" fill="#F0962B" stroke="#B9690F" stroke-width="2.4"/><path d="M' + x + ',' + (y - 13) + ' v14" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="' + x + '" cy="' + (y + 11) + '" r="3" fill="#fff"/>' : '<circle cx="' + x + '" cy="' + y + '" r="25" fill="#F7F9FC" stroke="#8793AC" stroke-width="2.4" stroke-dasharray="6 6"/><path d="M' + (x - 9) + ',' + (y - 9) + ' l18,18 m0,-18 l-18,18" stroke="#B4513C" stroke-width="3.4" stroke-linecap="round"/>', KP(o)); };
  // the windscreen over the dashboard, with the road and two wipers (ids wpA and wpB); t.swing moves them
  t.screen = function (x, y, w, h, o) {
    var e = 34, X = x - w / 2, wp = function (id, a) { return '<g transform="translate(' + a + ' ' + (y + h - 3) + ')"><g id="' + id + '"><path d="M0,0 L0,-46" stroke="#2B3A5C" stroke-width="4" stroke-linecap="round"/><path d="M0,-30 V-' + (h - 14) + '" stroke="#17233F" stroke-width="7" stroke-linecap="round"/></g><circle r="6" fill="#2B3A5C"/></g>'; };
    return part('<path d="M' + X + ',' + (y + h) + ' L' + (X + e) + ',' + (y + 12) + ' Q' + (X + e + 4) + ',' + y + ' ' + (X + e + 18) + ',' + y + ' H' + (X + w - e - 18) + ' Q' + (X + w - e - 4) + ',' + y + ' ' + (X + w - e) + ',' + (y + 12) + ' L' + (X + w) + ',' + (y + h) + ' Z" fill="#DCEAF7" stroke="#8DA3C4" stroke-width="3" stroke-linejoin="round"/><path d="M' + (x - 14) + ',' + (y + h * .42) + ' H' + (x + 14) + ' L' + (x + 92) + ',' + (y + h - 2) + ' H' + (x - 92) + ' Z" fill="#B9C3D4"/><path d="M' + x + ',' + (y + h * .5) + ' v8 m0,10 v12 m0,10 v16" stroke="#fff" stroke-width="3.4"/>' + wp('wpA', x - 96) + wp('wpB', x + 24), KP(o));
  };
  // the two wipers: at rest they lie flat; from `a` ms on they swing two times
  t.swing = function (mv, a) {
    var R = 78, D = a === undefined ? 1 : a + 1560, q = function (ms, g) { return { transform: 'rotate(' + g + 'deg)', offset: ms / D, easing: 'ease-in-out' }; };
    ['wpA', 'wpB'].forEach(function (id) { k.el(id).animate(mv && a !== undefined ? [q(0, R), q(a, R), q(a + 390, -38), q(a + 780, R), q(a + 1170, -38), q(D, R)] : [{ transform: 'rotate(' + R + 'deg)' }, { transform: 'rotate(' + R + 'deg)' }], { duration: (mv ? D : 1) * k.RATE, fill: 'forwards' }); });
  };
  // the street with the car and Victor. f = { car, who }
  t.street = function (x, y, z, f) {
    var at = function (u, v, h) { var q = Q(0, 0, u, v, h || 0); return [x + z * q[0], y + z * q[1]]; }, c = at(-14, 24), w = at(62, -28, 4);
    return part(k.under(x, y, 168, 50, z) + draw('StopStreet', x, y, z), KP({ on: 0 })) + t.pic('Car', c[0], c[1], z * 1.25, Object.assign({ on: 0 }, f.car), {}, [80 * z, 38 * z]) + t.fig(k.CAST.Victor, w[0], w[1], z * 1.12, Object.assign({ on: 0 }, f.who), {});
  };
  // a state on a coloured field: PENDING, EXPIRED
  t.state = function (x, y, s, c, o) { var w = k.tw(s) + 34; return part('<rect class="hl" x="' + (x - w / 2 - 5) + '" y="' + (y - 27) + '" width="' + (w + 10) + '" height="48" rx="12"/><rect x="' + (x - w / 2) + '" y="' + (y - 22) + '" width="' + w + '" height="38" rx="8" fill="#fff" stroke="' + c + '" stroke-width="2.4"/>' + text(x, y + 4, s, { a: 'middle', s: bold }), KP(o)); };
  // a server box with its name; a small rounded word
  t.srv = function (x, y, name, o) { return part('<rect class="hl" x="' + (x - 88) + '" y="' + (y - 58) + '" width="176" height="116" rx="14"/><rect class="sheet" x="' + (x - 82) + '" y="' + (y - 52) + '" width="164" height="104" rx="10"/>' + k.icon('serve', x, y - 16, 1.3) + text(x, y + 34, name, { a: 'middle', s: bold }), KP(o)); };
  t.pill = function (x, y, s, c, o) { var w = k.tw(s) + 26; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 24) + '" width="' + (w + 10) + '" height="48" rx="12"/><rect x="' + x + '" y="' + (y - 19) + '" width="' + w + '" height="38" rx="9" fill="' + c + '"/>' + text(x + w / 2, y + 7, s, { a: 'middle' }), KP(o)); };
  k.a1 = t;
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

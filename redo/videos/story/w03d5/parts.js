/* The helpers of this video: the home of Victor at the left, the pizza shop (or a hair salon) at the right, the list of orders, flat cards.
   New objects: PizzaShop, StoneOven, PizzaPie, PizzaBox. Also used: objects-club.js (EveningRoom), objects-salon.js, objects-kitchen.js (Cook), objects-post.js (HomeHouse) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, box = P.box, face = P.face, r = P.r, n = P.n, onU = P.onU, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var ln = function (d, c, w, o) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (o ? ' stroke-opacity="' + o + '"' : '') + '/>'; };
  // Victor is not in cast.js yet. This look is a proposal for it
  k.CAST.Victor = k.CAST.Victor || { top: '#7C5468', topD: '#634153', hair: '#2B2523', cut: 'curly', skin: '#B98A68', skinD: '#A07253', wears: 'jumper', pants: '#465069', pantsD: '#394259' };

  // ---- a round pizza that lies flat; (x, y) its middle
  K.PizzaPie = function (x, y, o) {
    var z = (o && o.s) || 1, E = function (a, b, p, q, f, s) { return '<ellipse cx="' + n(x + a * z) + '" cy="' + n(y + b * z) + '" rx="' + n(p * z) + '" ry="' + n(q * z) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + n(.8 * z) + '"' : '') + '/>'; };
    return '<path d="M' + n(x - 12 * z) + ',' + n(y) + ' v' + n(2 * z) + ' a' + n(12 * z) + ',' + n(5.8 * z) + ' 0 0 0 ' + n(24 * z) + ',0 v' + n(-2 * z) + ' Z" fill="#C99A5E" stroke="#9A7342" stroke-width="' + n(.8 * z) + '"/>' + E(0, 0, 12, 5.8, '#E3B679', '#9A7342') + E(0, -.1, 9.6, 4.5, '#EFD9A4') + [[-4.4, -1.4], [2.6, -2.4], [5, .8], [-1.2, 2], [-6.4, 1]].map(function (q) { return E(q[0], q[1], 1.8, 1, RED); }).join('') + [[-.8, -.6], [2, .8], [-3.6, .8]].map(function (q) { return E(q[0], q[1], 1, .55, '#748D72'); }).join('');
  };
  // ---- a flat pizza box, closed
  K.PizzaBox = function (x, y, o) { var s = (o && o.s) || 1, a = 13 * s, q = Q(x, y, 0, 0, 5 * s); return box(x, y, -a, a, -a, a, 0, 5 * s, { t: '#FFFFFF', l: '#EEF1F5', r: '#C7D0DE' }) + '<ellipse cx="' + n(q[0]) + '" cy="' + n(q[1]) + '" rx="' + n(9 * s) + '" ry="' + n(4.4 * s) + '" fill="none" stroke="' + RED + '" stroke-width="' + n(1.5 * s) + '"/>'; };
  // ---- a round stone oven with a fire in its mouth (the shape of PizzaOven of the store, in the size of a person of this engine)
  K.StoneOven = function (x, y) {
    var g = P.rg(x - 9, y - 42, 48, [[0, '#EBC9B2'], [.5, '#D3A289'], [1, '#B07A62']]), L = '#8A6250', s = box(x, y, -26, 26, -21, 21, 0, 26, { t: '#EFE4D3', l: '#E2D3BE', r: '#BFA98D' }) + box(x, y, -28, 28, -23, 23, 26, 29, { t: '#EDF0F5', l: '#D2D9E4', r: '#A9B4C8' }), b = y - 29, m;
    s += box(x, b, 6, 12, 6, 12, 34, 62, { t: '#8A725A', l: '#D9B49E', r: '#A97C66' });
    s += '<defs>' + g.d + '</defs><path d="M' + n(x - 28) + ',' + n(b) + ' C' + n(x - 29) + ',' + n(b - 42) + ' ' + n(x + 29) + ',' + n(b - 42) + ' ' + n(x + 28) + ',' + n(b) + ' A28,13 0 0 1 ' + n(x - 28) + ',' + n(b) + ' Z" fill="url(#' + g.id + ')" stroke="' + L + '" stroke-width="1"/>' + ln('M' + n(x + 3) + ',' + n(b - 22) + ' q13,.6 21,5 M' + n(x + 8) + ',' + n(b - 10) + ' q12,.6 19,2 M' + n(x + 12) + ',' + n(b - 21) + ' v10 M' + n(x + 18) + ',' + n(b - 9) + ' v14', L, .8, .5);
    m = '<path d="M-14,24.6 V13 Q-13.4,.6 0,.6 Q13.4,.6 14,13 V24.6 Z" fill="#EFE4D3" stroke="#A58F72" stroke-width=".9" stroke-linejoin="round"/>' + ln('M-13.6,12 l3.8,.8 M-9.4,4.6 l2.8,3 M0,.8 V4.6 M9.4,4.6 l-2.8,3 M13.6,12 l-3.8,.8', '#A58F72', .8) + '<path d="M-9.8,24.6 V14 Q-9.4,4.8 0,4.8 Q9.4,4.8 9.8,14 V24.6 Z" fill="#7C5442"/>';
    m += '<path d="M-5.6,23.6 Q-8,17 -3,12.6 Q-2.6,15.4 -.8,16 Q-1.4,11 2.6,8.6 Q2.4,12.6 5,15.4 Q7.6,19.4 5.4,23.6 Z" fill="#D9905F"/><path d="M-2.6,23.6 Q-3.4,19.6 .2,17 Q3.6,20 2.8,23.6 Z" fill="#F1D6A6"/>';
    return s + '<g transform="' + onU(x, b, -18, 24.6) + '">' + m + '</g>';
  };
  // ---- a pizza shop: the stone oven, a shelf with boxes, a menu on the left wall, a counter in front. o.pies: pizzas on the counter
  K.PizzaShop = function (x, y, o) {
    o = o || {}; var U = 118, V = 76, H = 100, g, w, i, s, p = Q(x, y, -104, -60);
    g = r(-4, 40, 104, 3, '#C0AD95', { s: 1 }) + [[2, 4], [34, 3], [66, 4]].map(function (a) { var t = '', j; for (j = 0; j < a[1]; j++) t += r(a[0], 35.6 - j * 5, 26, 4.4, j % 2 ? '#F4F1EB' : '#FFFFFF', { s: 1, w: .7, rx: .8 }) + r(a[0] + 9, 37 - j * 5, 8, 1.6, RED, { rx: .6 }); return t; }).join('');
    w = r(-46, 16, 64, 42, '#46536E', { s: 1, rx: 1.4 }) + '<ellipse cx="-30" cy="30" rx="8.6" ry="8.6" fill="#EFD9A4" stroke="#C99A5E" stroke-width="2"/><circle cx="-33" cy="28" r="1.7" fill="' + RED + '"/><circle cx="-27" cy="29" r="1.7" fill="' + RED + '"/><circle cx="-30" cy="34" r="1.7" fill="' + RED + '"/>' + ln('M-14,25 h22 M-14,32 h16 M-14,39 h20 M-38,49 h40', '#D5DDEA', 2);
    s = P.room(x, y, U, V, H, T.brick, g, w, null);
    i = Q(x, y, -66, 44); s += K.StoneOven(i[0], i[1]);
    return s;
  };
  // the counter of the shop: it stands in front of its worker. o.pies, o.boxes: what lies on it
  K.PizzaCounter = function (x, y, o) {
    o = o || {}; var s = P.shadow(x, y, -46, 46, -14, 14) + box(x, y, -44, 44, -12, 12, 0, 30, { t: '#EDE6DA', l: '#E8CFC6', r: '#C39C8E' }) + box(x, y, -47, 47, -15, 15, 30, 33.4, { t: '#F6F8FB', l: '#DDE3EC', r: '#B4BFD0' }), i, q;
    s += '<g transform="' + onU(x, y, -12, 30) + '">' + ln('M-15,2 V28 M15,2 V28', '#B98F8C', 1) + '</g>';
    q = Q(x, y, -32, 0, 33.8); s += face([Q(q[0], q[1], -8, -7), Q(q[0], q[1], 8, -7), Q(q[0], q[1], 8, 7), Q(q[0], q[1], -8, 7)], '#fff') + ln([-3.4, 0, 3.4].map(function (v) { var a = Q(q[0], q[1], v, 4.6), b = Q(q[0], q[1], v, -4.6); return 'M' + n(a[0]) + ',' + n(a[1]) + ' L' + n(b[0]) + ',' + n(b[1]); }).join(' '), '#8DA3C4', 1.2);
    for (i = 0; i < (o.pies || 0); i++) { q = Q(x, y, (o.pies === 1 ? 12 : 0) + i * 27, 0, 35); s += K.PizzaPie(q[0], q[1], { s: 1.05 }); }
    return s;
  };

  var A = { x: 300, y: 378, f: 1.24 }, Z = { x: 962, y: 378, f: 1.24 };
  var CLERK = { who: 'work', nr: 1, hair: '#5B4032', skin: '#C99B7C', top: '#EEF1F6', topD: '#CBD3E0', apron: RED, hat: 'cap', hatC: RED };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, A: A, Z: Z, CLERK: CLERK,
    FRIEND: { top: '#6F8F7A', topD: '#587463', hair: '#A0673F', cut: 'bob', wears: 'cardigan', pants: '#4A5568', pantsD: '#3A4456' },
    home: function (o) { return part(draw('EveningRoom', A.x, A.y, A.f), KP(o)); },
    shop: function (o) { return part(draw('PizzaShop', Z.x, Z.y, Z.f), KP(o)); },
    salon: function (o) { var a = at(Z, 6, 36), b = at(Z, 82, 36); return part(draw('Salon', Z.x, Z.y, Z.f) + draw('SalonSeat', a[0], a[1], Z.f) + draw('SalonSeat', b[0], b[1], Z.f), KP(o)); },
    man: function (g, u, v, c, o, f) { var p = at(g, u, v); return k.solid(draw(c.apron ? 'Cook' : 'Figure', p[0], p[1], g.f, Object.assign({}, c, f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); },
    victor: function (o, f, uv) { uv = uv || [14, -10]; return t.man(A, uv[0], uv[1], k.CAST.Victor, o, Object.assign({ pose: 'phone' }, f)); },
    // the worker and the counter. o: the times of the worker; c: what lies on the counter; f: options of the figure
    clerk: function (o, f) { return t.man(Z, 22, 10, CLERK, o, Object.assign({ flip: 1, pose: 'phone' }, f)); },
    counter: function (o, c) { var p = at(Z, 30, -26); return k.solid(draw('PizzaCounter', p[0], p[1], Z.f, c), KP(o)); },
    // the telephone line in the gap between the two places. st: 'ok' | 'busy' | 'cut'
    line: function (st, o, y) {
      y = y || 318; var c = st === 'ok' ? GREEN : RED, x0 = 532, x1 = 706, m = (x0 + x1) / 2;
      if (st === 'ok') return part(arrow('M' + x0 + ',' + y + ' H' + (x1 - 12), [x1, y], GREEN), Object.assign({}, o, { cls: 'draw keep' }));
      if (st === 'busy') return part(ln('M' + x0 + ',' + y + ' H' + (m - 26), RED, 2.4) + '<path d="M' + (m - 24) + ',' + (y - 13) + ' v26" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' + ln('M' + (m - 4) + ',' + y + ' h12 m12,0 h12 m12,0 h12 m12,0 h12', '#B9C1D0', 2.4), KP(o));
      return part(ln('M' + x0 + ',' + y + ' H' + (m - 22) + ' M' + (m + 22) + ',' + y + ' H' + x1, RED, 2.4) + k.cross(m, y), KP(o));
    },
    mid: 619,
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // the list of orders of the shop, below the gap between the rooms
    LX: 498, LY: 474, LW: 276,
    list: function (o) { return t.paper(t.LX, t.LY, t.LW, 166, 'Orders', '#A06353', o); },
    order: function (i, a, b, o) { return t.row(t.LX, t.LY + 98 + i * 48, t.LW, a, b, o); },
    // one request as a square: v answer, x error, m the second model
    sq: function (x, y, c, z) { z = z || 42; return '<rect x="' + x + '" y="' + (y - z / 2) + '" width="' + z + '" height="' + z + '" rx="' + z / 6 + '" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8', n: '#E6ECF6' }[c] || '#fff') + '" stroke="' + ({ x: RED, v: GREEN, n: NAVY }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + (z < 30 ? '' : c === 'x' ? '<path d="M' + (x + z / 2 - 7) + ',' + (y - 7) + ' l14,14 m0,-14 l-14,14" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' : c === 'v' ? k.tick(x + z / 2, y) : ''); },
    // an icon of code in a small window
    dev: function (kind, x, y, z, o, name) { return part('<rect class="hl" x="' + (x - 62 * z) + '" y="' + (y - 50 * z) + '" width="' + 124 * z + '" height="' + 100 * z + '" rx="12"/>' + k.dev(kind, x, y, z), KP(o)) + (name ? part(label(x, y + 50 * z + 26, name), Object.assign({}, o)) : ''); },
    bank: function (x, y, w, h, o, title) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title || 'Payment service', 'serve', '#EDF1F8'), KP(o)); }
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
  k.v5 = t;
})();

/* The places of this video: the kitchen of Sam and the hardware store at the left, flat lists at the right. Objects: objects-hardware.js, objects-kitchen.js (Cook) */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var F = 1.24, CX = 352, CY = 336, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  // real results: nomic-embed-text and the BM25 of the course on 20 short texts, one for each return code
  var CODES = ['R01', 'R02', 'R03', 'R04', 'R05', 'R06', 'R07', 'R08', 'R09', 'R10', 'R11', 'R12', 'R13', 'R14', 'R15', 'R16', 'R17', 'R20', 'R23', 'R24'], MEAN = ['R08', 'R23', 'R11', 'R06', 'R05', 'R03', 'R10', 'R20'];
  var NAME = { R03: 'No account found', R05: 'Wrong payment type', R06: 'Returned at our request', R08: 'Payment stopped', R11: 'Payment does not match', R23: 'Payment refused' };
  var CLERK = { top: '#E6E1D8', topD: '#CFC8BB', hair: '#6B4A35', long: 1 };
  // the parts in the store: number, name, picture
  var COMP = [['5807', 'Shower', 'shower'], ['5831', 'Kitchen tap', 'tap'], ['5846', 'Garden hose', 'hose'], ['5879', 'Bathtub', 'bath']], WOMAN = [['2417', 'Kitchen tap', 'long'], ['5831', 'Kitchen tap', 'tap'], ['6120', 'Kitchen tap', 'seal']];
  var t = {
    B: B, bold: bold, at: at, F: F, KP: KP, CODES: CODES, MEAN: MEAN, NAME: NAME, CLERK: CLERK, COMP: COMP, WOMAN: WOMAN, W: '#8DA3C4', M: '#A394B8', G: '#93AB90',
    kitchen: function (o) { return part(draw('HomeKitchen', CX, CY, F, {}), KP(o)); },
    store: function (o) { return part(draw('HardwareStore', CX, CY, F, {}), KP(o)); },
    screen: function (o, f) { var p = at(-62, 16); return k.solid(draw('StoreScreen', p[0], p[1], F, f || {}), o, halo(p[0], p[1] - 40, 40, 60)); },
    counter: function (o, f) { var p = at(38, 26); return k.solid(draw('StoreCounter', p[0], p[1], F, Object.assign({ who: CLERK }, f)), o, halo(p[0], p[1] - 4, 74, 46)); },
    sam: function (u, v, f, o) { var p = at(u, v); return part(halo(p[0], p[1], 30, 15) + draw('Figure', p[0], p[1], F, Object.assign({}, k.CAST.Sam, f)), o); },
    // a drop that falls from the tap of the kitchen: its id is moved with t.drip(id, moving, times)
    drop: function (id, x, y, s, o) { return part('<g id="' + id + '" opacity="0">' + draw('Drop', x, y, 1, { s: s }) + '</g>', KP(o)); },
    drip: function (id, mv, far, n) { var K = [], i, T0 = 1500; for (i = 0; i < n; i++) K.push([i * T0, [0, 0], 0], [i * T0 + 500, [0, 0], 1], [i * T0 + 800, [0, 2], 1, 'ease-in'], [i * T0 + 1250, [0, far], 1], [i * T0 + 1300, [0, far], 0]); k.fly(id, mv, K); },
    tag: function (s, u, v, z, x, o) { return part(label(0, 520, s, at(u, v, z), { left: x, from: [x + 26, 500] }), o); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    bar: function (x, y, w, c, h) { h = h || 30; return '<rect x="' + x + '" y="' + (y - h / 2) + '" width="' + Math.max(3, w).toFixed(1) + '" height="' + h + '" rx="' + Math.min(5, w / 2) + '" fill="' + c + '"/>'; },
    lines: function (x, y, w, m, st, c) { for (var i = 0, s = ''; i < m; i++) s += '<rect x="' + x + '" y="' + (y + i * (st || 22)) + '" width="' + (w - (i * 47 + 13) % Math.round(w * .3)) + '" height="' + (st && st < 14 ? 5 : 9) + '" rx="' + (st && st < 14 ? 2.5 : 4.5) + '" fill="' + (c || '#DDE2EB') + '"/>'; return s; },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (n === 0 ? '' : label(x, y + 92 * z + 16, n || 'Model')), o); },
    // a small card of one text, 52 x 70 around (0, 0): c = its colour
    chip: function (x, y, code, c, hot) { return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-26" y="-35" width="52" height="70" rx="6" fill="' + (hot ? '#EAF1E8' : '#fff') + '" stroke="' + (hot ? k.GREEN : c || '#8793AC') + '" stroke-width="' + (hot ? 2 : 1.4) + '"/>' + t.lines(-17, 8, 34, 2, 11) + (code ? '<text x="0" y="-8" text-anchor="middle" style="font-size:20px;' + (hot ? bold : '') + '">' + code + '</text>' : t.lines(-17, -19, 34, 1, 11, '#B9C5DA')) + '</g>'; },
    // one line of a list: picture, number, name
    item: function (x, y, a, o) { o = o || {}; return draw('PartIcon', x + 22, y, 1, { kind: a[2] }) + (o.no === 0 ? '' : text(x + 56, y + 8.2, a[0], B)) + (o.name === 0 ? '' : text(x + (o.no === 0 ? 56 : 124), y + 8.2, a[1])); },
    // the part from near with its number; lime: the last two digits are covered
    near: function (x, y, s, num, lime) { return draw('TapPart', x, y, 1, { s: s }) + '<g transform="translate(' + x + ' ' + (y - 40 * s) + ')">' + text(-35, 8, num.slice(0, 2), { s: 'font-weight:650;font-size:26px' }) + (lime ? '<path d="M3,-15 q6,-7 13,-4 q9,-3 13,4 q7,7 2,14 q4,9 -4,13 q-8,6 -14,1 q-9,2 -10,-6 q-5,-8 0,-12 q-3,-6 0,-10 Z" fill="#F1ECE0" stroke="#B9AE97" stroke-width="1.3"/><path d="M8,-6 h.1 M18,-10 h.1 M14,4 h.1 M23,3 h.1" stroke="#CFC5B0" stroke-width="4" stroke-linecap="round"/>' : text(-2, 8, num.slice(2), { s: 'font-weight:650;font-size:26px' })) + '</g>'; },
    // 20 small squares, two rows; n of them are full
    twenty: function (x, y, n, c) { for (var i = 0, s = ''; i < 20; i++) s += '<rect x="' + (x + i % 10 * 17) + '" y="' + (y - 16 + Math.floor(i / 10) * 17) + '" width="14" height="14" rx="3" fill="' + (i < n ? c : '#fff') + '" stroke="' + (i < n ? c : '#C3CAD8') + '" stroke-width="1.2"/>'; return s; }
  };
  t.list = function (X, w, head, c, h, o) { return part('<rect class="hl" x="' + (X - 7) + '" y="99" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.paper(X, 106, w, h, head, c), KP(o)); }; t.ly = function (i) { return 206 + i * 66; };
  k.w6 = t;
})();

// version 3: the flat parts of the engine (k.work) with the parts of this video: a sheet with two lines, a number, a list of rules
(function () {
  var k = KIT, part = k.part, text = k.text, NAVY = k.NAVY, KP = k.work.KP, B = k.work.B, t = k.z = Object.assign({}, k.work), h = { hl: function (x, y, w, H, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (H + 12) + '" rx="' + (r || 12) + '"/>'; } };
  t.duo = function (x, y, w, a, b, o, c, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part(h.hl(x, y, w, 94, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  t.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  t.rules = function (Y, H, dos, donts) {
    var s = '', W = 532, X = [96, 652], HD = 56;
    [['Do', '#E3EFE3', dos], ['Do not', '#F6E9E3', donts]].forEach(function (c, j) {
      var x = X[j], o = { on: j ? 5 : 0, wait: 0 };
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP(o));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP(o));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return s;
  };
})();


/* The object of this video: a track with six texts and a gate. Only four texts get to the model. The order is the real one: search by meaning, then the merged list (nomic-embed-text and BM25, 20 texts) */
(function () {
  var k = KIT, v = k.studio, MEAN = ['R08', 'R23', 'R11', 'R06', 'R05', 'R03'], BOTH = ['R06', 'R08', 'R03', 'R23', 'R05', 'R11'], X = [268, 177, 86, -5, -150, -241], H = 216;
  k.lane = { MEAN: MEAN, BOTH: BOTH,
    html: function (id, fs) { var z = fs || 24;
      return v.shade(id + 'f', 760, 120, .17) + '<div class="a d3" id="' + id + 'g" style="left:0;top:0;width:0;height:0">' + v.solid(id + 'base', '', 640, 26, 'slate', { d: 150, r: 11 }) + MEAN.map(function (q) { return v.solid(id + q, q, 80, H, q === 'R03' ? 'blue' : 'sand', { d: 28, fs: z, r: 12 }); }).join('') + v.solid(id + 'x', 'R03', 80, H, 'clay', { d: 28, fs: z, r: 12 }) + v.solid(id + 'gate', '', 26, 292, 'violet', { d: 140, r: 10 }) + '</div>'; },
    at: function (s, dx, up) { return { x: X[s] + (dx || 0), y: 100 - H / 2 - (up || 0), z: -44 }; },
    base: { x: 12, y: 113, z: 0 }, gate: function (open) { return { x: -80, y: open ? -340 : -46, z: 0 }; }, gone: { x: 0, y: 0, o: 0 },
    // all texts at their places. list: MEAN or BOTH
    set: function (id, list, dx, open) { var l = k.lane; v.move(id + 'base', false, [[0, l.base]]); v.move(id + 'gate', false, [[0, l.gate(open)]]); MEAN.forEach(function (q) { v.move(id + q, false, [[0, l.at(list.indexOf(q), dx)]]); }); v.move(id + 'x', false, [[0, l.gone]]); },
    // from the first order to the merged one: each text goes up, over the others, and down
    swap: function (id, a, ms) { var l = k.lane; MEAN.forEach(function (q, i) { var p = l.at(i), e = l.at(BOTH.indexOf(q)), far = Math.abs(BOTH.indexOf(q) - i); v.move(id + q, true, far ? [[0, p], [a, p, v.IO], [a + ms * .5, { x: (p.x + e.x) / 2, y: p.y - (q === 'R03' ? 190 : 0), z: q === 'R03' ? 60 : -44 - far * 60 }, v.IO], [a + ms, e]] : [[0, p], [a + ms, p]]); }); }
  };
})();

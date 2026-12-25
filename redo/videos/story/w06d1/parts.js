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
  k.w6 = t;
})();

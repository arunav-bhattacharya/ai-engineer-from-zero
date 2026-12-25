/* The food boxes of the youth group of Jack, in the style of pro.js. PRO.K:
   FoodCan {c}               a can of food; c: brick, teal, olive or blue (the colour of its label)
   FoodBread {flat}          a loaf of bread; flat: 1 = pressed flat by a can
   FoodPasta {}              a bag of pasta with a window
   ToyBear {}                a small toy bear that sits
   FoodBox {things, toy, who, w, d, h}   an open box for one home: things: a list of [name, u, v, z, options], default: the good order (cans below, bread on top);
                             toy: 1 = a bear sits in it; who: [adults, children] on the card at the front, 0 = no card
   Loaded after the objects of the engine (MoveBox, CreamBox). u: right and down, v: right and up, z: up. */
(function () {
  'use strict';
  var P = PRO, K = P.K, Q = P.Q, T = P.T, onU = P.onU, r = P.r, n = P.n, mix = P.mix, line = P.stroke;
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; }, mv = function (x, y, s, z) { return g('translate(' + n(x) + ' ' + n(y) + ')' + (z ? ' scale(' + z + ')' : ''), s); };
  var shape = function (d, f, w) { return '<path d="' + d + '" fill="' + f + '" stroke="' + mix(f, '#2B3A5C', .42) + '" stroke-width="' + (w || .8) + '" stroke-linejoin="round"/>'; };
  var LAB = { brick: ['#D9A598', '#C07F6E', '#A06353'], teal: ['#9CC0C0', '#5E9698', '#47787B'], olive: ['#BBC798', '#8E9F66', '#72824E'], blue: ['#B4C4DC', '#8DA3C4', '#6E86AB'] };
  K.FoodCan = function (x, y, o) {
    var c = LAB[(o && o.c) || 'brick'], G = P.lin(-7.4, 7.4, [[0, c[1]], [.3, c[0]], [.6, c[1]], [1, c[2]]]), S = P.lin(-7.4, 7.4, [[0, '#B4BECE'], [.3, '#F1F4F8'], [.6, '#CBD3E0'], [1, '#93A0B7']]);
    return mv(x, y, '<defs>' + G.d + S.d + '</defs><path d="M-7.4,-17 V-.6 A7.4,3.6 0 0 0 7.4,-.6 V-17 Z" fill="url(#' + S.id + ')" stroke="#6B7690" stroke-width=".8"/><path d="M-7.4,-14.4 V-3 A7.4,3.6 0 0 0 7.4,-3 V-14.4 A7.4,3.6 0 0 1 -7.4,-14.4 Z" fill="url(#' + G.id + ')"/><ellipse cx="-.6" cy="-5.6" rx="3.6" ry="3" fill="#FBF7EF"/><ellipse cx="0" cy="-17" rx="7.4" ry="3.6" fill="#E6EAF1" stroke="#6B7690" stroke-width=".8"/><ellipse cx="0" cy="-16.8" rx="5.6" ry="2.6" fill="#CDD5E2"/>' + line('M-1.6,-17.4 q1.8,-1.4 3.4,.2', '#6B7690', .9));
  };
  K.FoodBread = function (x, y, o) {
    var f = o && o.flat, G = P.lin(0, 0, [[0, '#E9C391'], [.55, '#D3A066'], [1, '#B07F4A']], f ? -8 : -14, 2);
    return mv(x, y, '<defs>' + G.d + '</defs>' + (f ? '<path d="M-17,-1 C-20,-6 -14,-9 -7,-7.6 Q0,-4.6 7,-7.8 C15,-9.4 20,-5 17,-.6 Q0,4.6 -17,-1 Z" fill="url(#' + G.id + ')" stroke="#8A6236" stroke-width=".8"/>' : '<path d="M-16,-2 C-19.4,-9 -14,-14.4 -7,-13.8 Q0,-15.4 7,-13.8 C14,-14.4 19.4,-9 16,-2 Q0,4 -16,-2 Z" fill="url(#' + G.id + ')" stroke="#8A6236" stroke-width=".8"/>' + line('M-8.6,-11.4 q2.4,2.4 2,5.4 M-1,-12.4 q2.4,2.4 2,5.4 M6.6,-11.6 q2.4,2.4 2,5.2', '#F6E2C2', 1.7)));
  };
  K.FoodPasta = function (x, y) { return mv(x, y, shape('M-7,-21 H7 L7.8,-1 Q0,2.6 -7.8,-1 Z', '#C9D6E8') + '<path d="M-7,-21 H7 L6.8,-17.4 H-6.8 Z" fill="#6E86AB"/><rect x="-4.4" y="-13.6" width="8.8" height="9.6" rx="2" fill="#F0D9A8" stroke="#A9854C" stroke-width=".6"/>' + line('M-2.6,-11.6 l2,2 M1,-11 l2,2 M-2.4,-7.6 l2,2 M1.4,-7.4 l1.8,1.6', '#B98F50', .9)); };
  K.ToyBear = function (x, y, o) {
    var C = '#B98A62', L = '#E6CDAE', e = '#6B4A30', G = P.rg(-3, -18, 15, [[0, '#D3A980'], [.6, C], [1, '#9A6F4B']]), c = function (a, b, R, f, Y) { return '<ellipse cx="' + a + '" cy="' + b + '" rx="' + R + '" ry="' + (Y || R) + '" fill="' + f + '" stroke="' + e + '" stroke-width=".7"/>'; }, B = 'url(#' + G.id + ')', d = function (a, b, R, f, Y) { return '<ellipse cx="' + a + '" cy="' + b + '" rx="' + R + '" ry="' + (Y || R) + '" fill="' + f + '"/>'; };
    return mv(x, y, '<defs>' + G.d + '</defs>' + c(-7.4, -10.6, 2.7, C, 4.4) + c(7.4, -10.6, 2.7, C, 4.4) + c(0, -7, 7.2, B, 7.6) + d(0, -6.4, 4.4, L, 5) + c(-5.6, -1.4, 3.5, C, 3.1) + c(5.6, -1.4, 3.5, C, 3.1) + d(-5.6, -1.2, 1.9, L, 1.7) + d(5.6, -1.2, 1.9, L, 1.7)
      + c(-5.6, -24.6, 2.9, C) + c(5.6, -24.6, 2.9, C) + d(-5.6, -24.4, 1.5, L) + d(5.6, -24.4, 1.5, L) + c(0, -19, 7.4, B, 6.7) + d(0, -16.6, 3.6, '#F1DFC6', 2.7) + d(0, -17.8, 1.3, '#3A2A20', .9) + d(-2.9, -20.6, .9, '#3A2A20') + d(2.9, -20.6, .9, '#3A2A20') + line('M-1.3,-15.8 Q0,-14.8 1.3,-15.8', '#3A2A20', .6)
      + shape('M0,-11.8 L-4.4,-13.8 V-9.8 Z M0,-11.8 L4.4,-13.8 V-9.8 Z', '#5E9698', .6) + d(0, -11.8, 1.2, '#47787B'), (o && o.s) || 1);
  };
  // adults and children as small signs in one row, the middle of its foot at (0, 0), an adult is 17 high
  P.folk = function (who, c) { var L = [], i, w = 0, s = ''; for (i = 0; i < who[0]; i++) L.push(1); for (i = 0; i < who[1]; i++) L.push(.66); L.forEach(function (z) { w += 11 * z; }); w = -w / 2; L.forEach(function (z) { s += g('translate(' + n(w + 5.5 * z) + ' 0) scale(' + z + ')', '<circle cx="0" cy="-13.4" r="3.3" fill="' + c + '"/><path d="M-4.6,0 V-5.4 a3.4,3.4 0 0 1 3.4,-3.4 h2.4 a3.4,3.4 0 0 1 3.4,3.4 V0 Z" fill="' + c + '"/>'); w += 11 * z; }); return s; };
  var GOOD = [['CreamBox', -13, 10, 12, {}], ['FoodPasta', -2, 11, 13], ['FoodCan', 12, 11, 12, { c: 'teal' }], ['FoodCan', -12, -6, 9, { c: 'brick' }], ['FoodCan', 1, -8, 9, { c: 'olive' }], ['FoodBread', -5, 2, 23]];
  K.FoodBox = function (x, y, o) {
    o = o || {}; var a = 24, b = 18, h = 26, L = (o.things || GOOD).concat(o.toy ? [['ToyBear', 15, -4, 18, { s: 1 }]] : []), s;
    s = K.MoveBox(x, y, { open: 1, p: 'back', h: h, flat: o.flat });
    L.forEach(function (t) { var q = Q(x, y, t[1], t[2], t[3]); s += K[t[0]](q[0], q[1], t[4] || {}); });
    s += K.MoveBox(x, y, { open: 1, p: 'front', h: h, label: 0 });
    return s + (o.who ? g(onU(x, y, -b - .6, h), r(-19, 5, 38, 19, '#FFFFFF', { s: 1, w: .8, rx: 1.6 }) + g('translate(0 22) scale(.92)', P.folk(o.who, '#2C4273'))) : '');
  };
})();

/* The helpers of the scenes: the club room, the boxes, the cards of text, the labels, the rows of fifty runs */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, part = k.part, text = k.text, label = k.label, arrow = k.arrow, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = k.keep, bold = 'font-weight:650';
  // a long table, open below, 28 high. (x, y): the middle of its floor
  K.PackBoard = function (x, y) { var a = 72, b = 17, s = P.shadow(x, y, -a, a, -b, b), L = { t: P.OAK.t, l: '#E4D9CA', r: '#CDBFAC' }; [[-a + 3, b - 6], [a - 7, b - 6], [-a + 3, -b + 2], [a - 7, -b + 2]].forEach(function (q) { s += P.box(x, y, q[0], q[0] + 4, q[1], q[1] + 4, 0, 25, L); }); return s + P.box(x, y, -a, a, -b, b, 25, 28, P.OAK); };
  // a sheet with ten lines on the left wall of ClubRoom (the same origin as the room)
  K.WallSheet = function (x, y) { var i, s = P.r(12, 18, 29, 42, '#fff', { s: 1, rx: 1.4 }) + P.r(15, 21.6, 16, 2.6, '#C07F6E', { rx: 1 }), w = [20, 17, 21, 15, 19, 21, 16, 18, 20, 13]; for (i = 0; i < 10; i++) s += P.stroke('M15.4,' + (27.8 + i * 2.9) + ' h' + w[i], '#8793AC', 1.1); return '<g transform="' + P.onV(x, y, -104, 100) + '">' + s + '</g>'; };
  var t = {
    B: { s: bold }, bold: bold, badf: bold + ';fill:#8E4636', R: { x: 352, y: 384, f: 1.36 }, REAL: 'Real runs on our computer: qwen3.5:4b',
    H1: { top: '#6E93A0', topD: '#587A86', hair: '#7A4330', cut: 'pony', wears: 'tee', skin: '#D0A285', skinD: '#B98A6D', pants: '#4B5A70', pantsD: '#3C495C' },
    H2: { top: '#9A86AE', topD: '#7D6B92', hair: '#211B19', cut: 'short', wears: 'jumper', skin: '#8A5F47', skinD: '#744D38', pants: '#55524C', pantsD: '#44413C' },
    at: function (u, v, z) { var q = Q(0, 0, u, v, z || 0), R = t.R; return [R.x + R.f * q[0], R.y + R.f * q[1]]; },
    // the club room with the long table. The people stand behind it; draw room, people, table, boxes in this order
    room: function (o) { var R = t.R; return part(k.under(R.x, R.y, 104, 62, R.f) + k.draw('ClubRoom', R.x, R.y, R.f, { bags: 0 }), o); },
    table: function (o) { var p = t.at(8, -14); return k.solid(k.draw('PackBoard', p[0], p[1], t.R.f), KP(o)); },
    who: function (n, u, v, o, f) { var p = t.at(u, v), c = n === 'Jack' ? k.CAST.Jack : t[n]; return k.solid(k.draw('Figure', p[0], p[1], t.R.f, Object.assign({}, c, f)), o, k.halo(p[0], p[1], 34, 16)); },
    // a box on the table; u: its place along it
    onTable: function (u, o, f, z) { var p = t.at(8 + u, -14, 28); return k.solid(k.draw('FoodBox', p[0], p[1], t.R.f * (z || .62), Object.assign({ flat: 1 }, f)), o, k.halo(p[0], p[1], 44, 22)); },
    food: function (o) { return [['FoodCan', 40, 6, { c: 'teal' }], ['FoodCan', 50, 7, { c: 'brick' }], ['FoodPasta', 61, 5], ['FoodBread', 44, -8], ['FoodCan', 62, -8, { c: 'olive' }]].map(function (q) { var p = t.at(8 + q[1], -14 + q[2], 28); return part(k.draw(q[0], p[0], p[1], t.R.f * .72, q[3] || {}), KP(o)); }).join(''); },
    // a large box on the page
    box: function (x, y, z, o, f) { return part(k.halo(x, y, 50 * z, 25 * z) + k.draw('FoodBox', x, y, z, f), o); },
    fig: function (n, x, y, z, o, f) { return part(k.halo(x, y, 28 * z, 13 * z) + k.draw('Figure', x, y, z, Object.assign({}, n === 'Jack' ? k.CAST.Jack : t[n], f)), o); },
    hl: function (x, y, w, h) { return '<rect class="hl" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11"/>'; },
    card: function (x, y, w, lines, o, q) { q = q || {}; var g = q.g || 34, h = q.h || lines.length * g + 26; return part(t.hl(x - 7, y - 7, w + 14, h + 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/>' + (q.c ? '<path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + q.c + '" stroke-width="4" stroke-linecap="round"/>' : '') + lines.map(function (l, i) { return text(x + 24, y + 38 + i * g, l, q.head && !i ? t.B : {}); }).join(''), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(t.hl(x - 7, y - 7, w + 14, h + 14) + k.paper(x, y, w, h, title, c), KP(o)); },
    wire: function (d, tip, o, c, q) { return part(arrow(d, tip, c || NAVY, q), Object.assign({}, o, { cls: 'draw keep' })); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    put: function (x, y, s, o, st) { return part(text(x, y, s, st), KP(o)); },
    mark: function (x, y, ok, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + (ok ? '#EAF1E8' : '#F6E9E4') + '" stroke="' + (ok ? GREEN : BAD) + '" stroke-width="1.8"/>' + (ok ? k.tick(x, y) : k.xmark(x, y)), KP(o)); },
    // the width of a label of the model, and the label: its parts in cells, side by side. q.bad: the number of the part that is an accident
    labW: function (p) { return p.reduce(function (a, s) { return a + k.tw(s) + 28; }, 0); },
    lab: function (x, y, p, o, q) {
      q = q || {}; var X = x, w = t.labW(p), s = t.hl(x - 6, y - 27, w + 12, 54) + '<rect class="sheet" x="' + x + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8"/>';
      p.forEach(function (a, i) { var W = k.tw(a) + 28; if (q.bad === i) s += '<path d="M' + X + ',' + (y - 20.3) + ' H' + (X + W - 8.7) + ' a8,8 0 0 1 8,8 V' + (y + 12.3) + ' a8,8 0 0 1 -8,8 H' + X + ' Z" fill="#F4E2DD"/>'; if (i) s += '<path d="M' + X + ',' + (y - 20) + ' V' + (y + 20) + '" stroke="#B9C1D0" stroke-width="1.6"/>'; s += text(X + 14, y + 8.2, a, q.bad === i ? { s: t.badf } : i ? {} : t.B); X += W; });
      return part(s, KP(o));
    },
    // 50 runs as squares, ten in a row. fn(i): 'ok', 'bad', 'blue', 'off'
    fifty: function (x, y, fn, o, z, g) { z = z || 24; g = g || z + 6; return k.cells(x + z / 2, y + z / 2, 50, 10, fn, Object.assign({ step: 14 }, o), z, g); },
    // a change of the kind of some squares: they are drawn over the old ones, at the same places
    over: function (x, y, list, st, o, z, g) { z = z || 24; g = g || z + 6; var w = typeof o.wait === 'string' ? k.when(o.on, o.wait) : o.wait || 0; return list.map(function (i, j) { return part(k.cell(x + z / 2 + (i % 10) * g, y + z / 2 + Math.floor(i / 10) * g, st, z), KP(Object.assign({}, o, { now: [], wait: w + j * 14 }))); }).join(''); },
    chip: function (x, y, w, s, o) { return part(t.hl(x - 6, y - 27, w + 12, 54) + '<rect x="' + x + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8" fill="#fff" stroke="#C3CAD8" stroke-width="1.4"/>' + text(x + w / 2, y + 8.2, s, { a: 'middle' }), KP(o)); },
    prog: function (x, y, o) { return part(t.hl(x - 7, y - 37, 186, 74) + '<rect class="sheet" x="' + x + '" y="' + (y - 30) + '" width="172" height="60" rx="12"/>' + k.icon('code', x + 30, y) + text(x + 54, y + 8, 'Program', t.B), KP(o)); },
    tag: function (s) { return '<tspan style="font-family:\'JetBrains Mono\',monospace;font-size:22px">' + s + '</tspan>'; },
    // a third part comes in 46 of 50 labels with one example, in 13 with two. The index of the good ones, from final.json
    seq: function (a, b) { var r = []; for (; a < b; a++) r.push(a); return r; }
  };
  k.fs = t;
})();

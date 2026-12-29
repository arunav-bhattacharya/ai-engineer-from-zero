/* The calculations: steps 6 to 12 and 16. One very small layer goes through all of them: a grid of 4 x 4 frozen weights and the list 1, 0, 1, 1.
   One colour for one kind of thing: blue = the text, grey = the frozen weights, violet = A (a row), teal = B (a column), navy = what comes out, green = the correction, clay = wrong.
   The numbers: labs/w11/lora_steps.py (made up for the example). */
(function () {
  var k = KIT, S = k.S, n = k.nums, C = n.C, t = k.g, w = k.work, v = k.studio, part = k.part, text = k.text, label = k.label, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, bold = w.bold, L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); };
  var TX = C.blue, FR = '#74819A', CA = '#8570B0', CB = C.teal, OUT = C.navy, OK = C.green, NO = C.clay, G4 = [[2, 0, 0, 0], [1, 1, 0, 2], [0, 3, 1, 0], [1, 0, 2, 1]], X1 = [1, 0, 1, 1], X2 = [0, 1, 0, 1], A = [1, 0, 1, 0], BB = [0, 2, 0, 0];
  var P = 66, W = 60, IN = 226, Y = [286, 340, 394, 448];                                   // P: from column to column, W: the width of a field, IN: the line of the text, Y: the four rows
  // a field with a number and its own light. q: a number, '?' or null (an empty pale field)
  var cell = function (x, y, wd, q, c, o, H) { H = H || 44; var g = q === '?' ? '<rect class="own" x="' + x + '" y="' + (y - H / 2 + 1) + '" width="' + wd + '" height="' + (H - 2) + '" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + wd / 2, y + 8.2, '?', { a: 'middle', s: bold }) : q === null ? '<rect class="own" x="' + x + '" y="' + (y - H / 2) + '" width="' + wd + '" height="' + H + '" rx="9" fill="' + (c || C.pale) + '"/>' : n.chip(x, y, wd, q, c, H); return part('<rect class="hl" x="' + (x - 4) + '" y="' + (y - H / 2 - 4) + '" width="' + (wd + 8) + '" height="' + (H + 8) + '" rx="12"/>' + g, KP(o)); };
  var fn = function (o, i, j) { return typeof o === 'function' ? o(i, j) : o; };
  var row = function (x, y, list, c, o, wd, p) { return list.map(function (q, j) { return cell(x + j * (p || P), y, wd || W, q, c, fn(o, j)); }).join(''); };
  var col = function (x, list, c, o, wd, ys) { return list.map(function (q, i) { return cell(x, (ys || Y)[i], wd || W, q, c, fn(o, i)); }).join(''); };
  var grid = function (x, g, c, o, wd, p, ys) { return g.map(function (r, i) { return r.map(function (q, j) { return cell(x + j * (p || P), (ys || Y)[i], wd || W, q, c, fn(o, i, j), ys ? ys[1] - ys[0] - 10 : 0); }).join(''); }).join(''); };
  var EMPTY = [0, 1, 2, 3].map(function () { return [null, null, null, null]; });
  var head = function (x, y, s, o, a) { return part(text(x, y, s, { a: a || 'middle', s: bold }), KP(o)); }, sign = function (x, y, q, o) { return part(text(x, y + 9, q, { a: 'middle', s: bold + ';font-size:28px;fill:#4A5876' }), KP(o)); };
  var tag = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var big = function (x, y, wd, q, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 28) + '" width="' + (wd + 12) + '" height="56" rx="13"/><rect class="sheet" x="' + x + '" y="' + (y - 22) + '" width="' + wd + '" height="44" rx="10"/>' + text(x + wd / 2, y + 9, q, { a: 'middle', s: bold + ';font-size:26px' }), KP(o)); };
  var frame = function (x, y, wd, H, o, c) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + wd + '" height="' + H + '" rx="14" fill="none" stroke="' + (c || '#4680DB') + '" stroke-width="4"/>', KP(Object.assign({ now: [] }, o))); };
  var sheet = function (x, y, wd, H, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (wd + 12) + '" height="' + (H + 12) + '" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + wd + '" height="' + H + '" rx="12"/>', KP(o)); };
  var lock = function (x, y, o) { return part('<g class="own"><path d="M' + (x - 8) + ',' + (y - 4) + ' v-7 a8,8 0 0 1 16,0 v7" fill="none" stroke="#5E6B85" stroke-width="3.4"/><rect x="' + (x - 13) + '" y="' + (y - 5) + '" width="26" height="20" rx="5" fill="#5E6B85"/></g>', KP(o)); };
  var GX = 184, OX = 484, side = function (y, q, o) { return part(text(GX - 14, y + 8.2, q, { a: 'end', s: bold }), KP(o)); }, note = function () { return part(k.small(1184, 638, 'Made-up numbers for a very small layer', 'end'), KP({ on: 0 })); };

  // step 6: a list goes in, the grid makes a new list
  S[6] = function () {
    var s = '', i, RX = 576, tb = n.table({ x: RX, y: 190, w: 608, rh: 72, head: 50, cols: [{ t: '', x: 24, a: 'start' }, { t: 'Place 1', x: 136, w: 66, c: TX }, { t: '2', x: 230, w: 66, c: TX }, { t: '3', x: 324, w: 66, c: TX }, { t: '4', x: 418, w: 66, c: TX }, { t: 'Sum', x: 516, w: 66, c: OUT }], rows: ['The text', 'Row 2', 'Product'] });
    var at = function (r, c, q, col, o) { return cell(tb.X(c), tb.Y(r), 66, q, col, o); };
    // a model with many layers
    s += part(k.known('llm', 612, 306, 76) + text(612, 376, 'A model', { a: 'middle', s: bold }), KP({ on: 0, off: 3, now: ['1@model'] })) + [0, 1, 2, 3, 4].map(function (i) { var x = 680 + i * 104; return part('<rect class="hl" x="' + (x - 5) + '" y="233" width="96" height="126" rx="13"/><rect class="sheet" x="' + x + '" y="238" width="86" height="116" rx="10"/>' + [0, 1, 2, 3].map(function (r) { return [0, 1, 2, 3].map(function (c) { return '<rect x="' + (x + 13 + c * 16) + '" y="' + (266 + r * 16) + '" width="12" height="12" rx="3" fill="' + ((r * 3 + c) % 4 ? '#9AA6BC' : '#D5DBE6') + '"/>'; }).join(''); }).join(''), KP({ on: 0, off: 3, now: i === 0 ? ['1@layer', '1@grid'] : ['1@layers'] })); }).join('') + part(text(926, 392, 'Many layers, each one with a grid of weights', { a: 'middle' }), KP({ on: 1, off: 3, wait: '@layers' }));
    // the layer
    s += grid(GX, EMPTY, '#DCE1EA', { on: 0, off: '4@weights', now: ['1@weights', '2@grid'] }) + head(GX, 180, 'One layer', { on: 0 }, 'start') + side(Y[1], 'Grid', { on: 0, now: ['1@weights', '2@grid'] }) + side(IN, 'Text', { on: 2, now: ['2@text'], wait: '@text' }) + head(OX + 30, IN + 8, 'Out', { on: 2, wait: '@makes' });
    s += row(GX, IN, ['?', '?', '?', '?'], 0, { on: 2, off: '5@one', now: ['2@list', '3@in'], wait: '@list' }) + col(OX, ['?', '?', '?', '?'], 0, function (i) { return { on: 2, off: ['9@two', '8@three', '9@one', '9@four'][i], now: ['2@new', '3@out'], wait: '@new' }; });
    s += sign(OX - 21, 367, '→', { on: 2, wait: '@makes' });
    s += grid(GX, G4, FR, function (i, j) { return { on: 4, now: ['4@sixteen'], wait: L(4, '@weights') + (i * 4 + j) * 40 }; }) + tag(GX, 512, '4 rows × 4 weights = 16', { on: 4, now: ['4@sixteen'], wait: '@sixteen' });
    s += X1.map(function (q, j) { return cell(GX + j * P, IN, W, q, TX, { on: 5, now: ['5' + ['@one', '@zero', '@one#2', '@one#3'][j]], wait: ['@one', '@zero', '@one#2', '@one#3'][j] }); }).join('');
    s += frame(GX - 9, Y[1] - 29, 4 * P + 12, 58, { on: 6, off: '9@each', wait: '@second' });
    s += tb.sheet({ on: 3, wait: 0 }) + [0, 1, 2].map(function (r) { return part(text(RX + 24, tb.Y(r) + 8.2, ['The text', 'Row 2', 'Product'][r]), KP({ on: [3, 6, 7][r], wait: ['@numbers', '@second', '@multiply'][r] })); }).join('') + [1, 2, 3, 4].map(function (c) { return tb.head(c, { on: 3, wait: '@numbers' }); }).join('');
    s += X1.map(function (q, j) { return cell(tb.X(j + 1), tb.Y(0), 66, '?', 0, { on: 3, off: '5' + ['@one', '@zero', '@one#2', '@one#3'][j], now: ['3@in'], wait: '@numbers' }) + at(0, j + 1, q, TX, { on: 5, now: ['7@lists'], wait: ['@one', '@zero', '@one#2', '@one#3'][j] }) + at(1, j + 1, G4[1][j], FR, { on: 6, now: ['7@lists'], wait: ['@one', '@one#2', '@zero', '@two'][j] }) + at(2, j + 1, [1, 0, 0, 2][j], C.ochre, { on: 7, now: ['7' + ['@one', '@zero', '@zero#2', '@two#2'][j], '8@add'], wait: ['@one', '@zero', '@zero#2', '@two#2'][j] }); }).join('');
    s += [1, 2, 3, 4].map(function (c) { return part(text(tb.X(c) + 33, tb.Y(0) + 44, '×', { a: 'middle', s: bold + ';fill:#4A5876' }), KP({ on: 7, now: [], wait: '@multiply' })); }).join('') + tb.head(5, { on: 8, wait: '@add' }) + at(2, 5, 3, OUT, { on: 8, now: ['8@three'], wait: '@three' }) + [1, 2, 3].map(function (c) { return part(text(tb.X(c) + 80, tb.Y(2) + 8.2, '+', { a: 'middle', s: bold }), KP({ on: 8, now: [], wait: '@add' })); }).join('') + part(text(tb.X(5) - 16, tb.Y(2) + 8.2, '=', { a: 'middle', s: bold }), KP({ on: 8, now: [], wait: '@add' }));
    s += cell(OX, Y[1], W, 3, OUT, { on: 8, now: ['8@output', '9@three'], wait: '@three' }) + [[0, 2, '@two'], [2, 1, '@one'], [3, 4, '@four']].map(function (q) { return cell(OX, Y[q[0]], W, q[1], OUT, { on: 9, now: ['9' + q[2]], wait: q[2] }); }).join('');
    s += part(['1 × 2 + 0 × 0 + 1 × 0 + 1 × 0 = 2', '1 × 0 + 0 × 3 + 1 × 1 + 1 × 0 = 1', '1 × 1 + 0 × 0 + 1 × 2 + 1 × 1 = 4'].map(function (q, i) { return text(RX + 24, 506 + i * 40, 'Row ' + [1, 3, 4][i] + ':', B) + text(RX + 124, 506 + i * 40, q); }).join(''), KP({ on: 9, wait: '@same' }));
    s += tag(RX, 512, 'A weight says how much this number counts', { on: 7, off: '9@same', now: ['7@multiply'], wait: '@multiply' }) + tag(RX, 566, 'One output gets all four parts: add them', { on: 8, off: '9@same', now: ['8@add'], wait: '@add' });
    return { s: s + note(), dy: 0 };
  };

  // the part of the steps 7, 8 and 9 that does not change: the frozen grid, the text and what comes out
  var frozen = function (o) { return side(Y[1], 'Frozen', { on: 0, now: o.name || [] }) + side(Y[1] + 32, 'grid', { on: 0, now: o.name || [] }) + side(IN, 'Text', { on: 0 }) + (o.text === 0 ? '' : row(GX, IN, X1, TX, { on: 0, now: o.text || [] })) + grid(GX, G4, FR, function (i) { return { on: 0, now: (o.rows || {})[i] || [] }; }) + sign(OX - 21, 367, '→', { on: 0 }); };
  var SX = 608, SO = 900, TO = 1022;

  // step 7: a second grid of the same size
  S[7] = function () {
    var s = frozen({ name: ['3@frozen', '5@old'] }), WX = 1120, G2 = [[0, 0, 0, 0], [2, 0, 2, 0], [0, 0, 0, 0], [0, 0, 0, 0]], i;
    s += head(OX + 30, IN + 8, 'Out', { on: 0 }) + col(OX, [2, 3, 1, 4], OUT, function (i) { return { on: 0, now: i === 1 ? ['1@three', '4@add'] : ['2@right'] }; });
    s += head(WX + 32, IN + 8, 'Wanted', { on: 1, wait: '@example' }) + col(WX, [2, 7, 1, 4], OK, function (i) { return { on: 1, now: i === 1 ? ['1@seven', '6@seven'] : ['2@right'], wait: i === 1 ? '@seven' : '@example' }; }, 64);
    s += cell(SO, Y[1], 64, '+4', OK, { on: 2, off: '4@second', now: ['2@four', '2@place'], wait: '@four' }) + head(SO + 32, IN + 8, 'Missing', { on: 2, off: '4@second', wait: '@four' });
    s += lock(GX - 36, Y[2] + 34, { on: 3, now: ['3@frozen'], wait: '@frozen' });
    s += part('<rect class="own" x="' + (SX - 10) + '" y="' + (Y[0] - 34) + '" width="' + (4 * P + 14) + '" height="230" rx="16" fill="#F4F8FE" stroke="#4680DB" stroke-width="2.4" stroke-dasharray="9 7"/>', KP({ on: 3, off: '4@second', wait: '@beside' })) + part(text(SX + 2 * P - 3, 375, 'New numbers', { a: 'middle', s: bold }), KP({ on: 3, off: '4@second', wait: '@new' }));
    s += head(SX, 186, 'A second grid', { on: 4, now: ['4@second'], wait: '@second' }, 'start') + row(SX, IN, X1, TX, { on: 4, now: [], wait: '@second' }) + grid(SX, G2, C.ochre, function (i, j) { return { on: 4, now: ['6@sixteen'], wait: L(4, '@second') + (i * 4 + j) * 35 }; }) + sign(SO - 24, 367, '→', { on: 4, wait: '@add' }) + sign(SX - 38, 367, '+', { on: 4, now: ['4@add', '5@add'], wait: '@add' });
    s += head(SO + 32, IN + 8, 'Out', { on: 4, wait: '@add' }) + col(SO, [0, 4, 0, 0], C.ochre, function (i) { return { on: 4, now: i === 1 ? ['4@results'] : [], wait: '@add' }; }, 64) + sign(TO - 28, 367, '=', { on: 4, wait: '@results' }) + head(TO + 32, IN + 8, 'Sum', { on: 4, wait: '@results' }) + col(TO, ['?', '?', '?', '?'], 0, { on: 4, off: '6@seven', wait: '@results' }, 64) + [2, 7, 1, 4].map(function (q, i) { return cell(TO, Y[i], 64, q, i === 1 ? OK : OUT, { on: 6, now: i === 1 ? ['6@seven'] : [], wait: '@seven' }); }).join('');
    s += tag(OX - 18, 508, '3 is wrong', { on: 1, off: 3, now: ['1@three'], wait: '@three' });
    s += tag(96, 516, 'Add: the old result is not lost', { on: 5, now: ['5@add', '5@lost'], wait: '@add' }) + tag(SX, 516, '16 new numbers', { on: 6, now: ['6@sixteen'], wait: '@sixteen' });
    s += w.card(96, 554, 530, ['A real model: 2 billion new numbers', 'And notes for each one of them'], { on: 7, now: ['7@billion', '7@notes'], wait: '@real' }, NO) + w.card(654, 554, 530, ['Nothing gets smaller', 'Wanted: the same with fewer numbers'], { on: 8, now: ['8@smaller', '8@fewer'], wait: '@nothing' }, NO);
    // the notes: three small blocks on each number of the second grid
    for (i = 0; i < 16; i++) s += part([0, 1, 2].map(function (q) { return '<rect class="own" x="' + (SX + (i % 4) * P + 33 + q * 9) + '" y="' + (Y[Math.floor(i / 4)] - 26) + '" width="7" height="12" rx="2" fill="' + NO + '"/>'; }).join(''), KP({ on: 7, now: [], wait: L(7, '@notes') + i * 30 }));
    return { s: s, dy: -4 };
  };

  // the second way of the steps 8 and 9: IY the text, AY the row A
  var IY = 152, AY = 206;
  // step 8: A gives points, B gives each output its part
  S[8] = function () {
    var s = frozen({ rows: { 1: ['9@frozen'] } }), PX = 608, BX = 728, i;
    s += head(OX + 30, IN + 8, 'Out', { on: 0 }) + col(OX, [2, 3, 1, 4], OUT, function (i) { return { on: 0, now: i === 1 ? ['9@three'] : ['5@outputs'] }; });
    s += head(SX - 14, IY + 8, 'Text', { on: 1, wait: '@second' }, 'end') + row(SX, IY, X1, TX, function (j) { return { on: 1, now: ['2@list'].concat(A[j] ? ['4@pattern'] : []), wait: '@second' }; }) + head(SX - 14, AY + 8, 'A', { on: 1, now: ['1@a'], wait: '@a' }, 'end') + row(SX, AY, A, CA, function (j) { return { on: 1, now: ['1' + ['@one#2', '@zero', '@one#3', '@zero#2'][j], '2@row'].concat(A[j] ? ['4@pattern'] : []), wait: ['@one#2', '@zero', '@one#3', '@zero#2'][j] }; });
    s += sign(SO - 17, AY, '=', { on: 2, wait: '@get' }) + cell(SO, AY, 104, '?', 0, { on: 2, off: '3@two', now: ['2@what'], wait: '@get' }) + cell(SO, AY, 104, '2 points', CA, { on: 3, now: ['3@two', '4@points'], wait: '@two' });
    // place by place, and the sum
    s += part(text(96, 513, 'A × text, and add', B), KP({ on: 2, off: 8, wait: '@multiply' })) + n.eq(SX, 504, [{ v: 1, w: 60, c: C.ochre, o: { on: 3, off: 8, now: ['3@one'], wait: '@one' } }, '+', { v: 0, w: 60, c: C.ochre, o: { on: 3, off: 8, now: ['3@zero'], wait: '@zero' } }, '+', { v: 1, w: 60, c: C.ochre, o: { on: 3, off: 8, now: ['3@one#2'], wait: '@one#2' } }, '+', { v: 0, w: 60, c: C.ochre, o: { on: 3, off: 8, now: ['3@zero#2'], wait: '@zero#2' } }, '=', { v: '2', w: 70, big: 1, o: { on: 3, off: 8, now: ['3@two'], wait: '@two' } }]);
    s += tag(SX, 268, '1: this place counts. 0: it does not', { on: 2, off: '5@four', now: ['2@multiply'], wait: '@multiply' });
    s += tag(96, 560, 'A asks: how much of this pattern is in the text?', { on: 4, now: ['4@question'], wait: '@question' });
    s += col(SO, ['?', '?', '?', '?'], 0, { on: 5, off: '8@four', now: ['5@outputs'], wait: '@four' }, 64);
    s += head(BX + 30, 257, 'B', { on: 6, now: ['6@column'], wait: '@b' }) + col(BX, ['?', '?', '?', '?'], 0, { on: 6, off: '7@zero', now: ['6@column'], wait: '@column' }) + col(BX, BB, CB, function (i) { return { on: 7, now: ['7' + ['@zero', '@two', '@zero#2', '@zero#3'][i]].concat(i === 1 ? ['8@two#2'] : []), wait: ['@zero', '@two', '@zero#2', '@zero#3'][i] }; });
    s += tag(96, 614, 'B says: what does each output get for one point?', { on: 6, now: ['6@point'], wait: '@says' });
    s += [0, 1, 2, 3].map(function (i) { return cell(PX, Y[i], W, 2, CA, { on: 8, now: i === 1 ? ['8@points'] : [], wait: '@points' }) + sign(PX + 90, Y[i], '×', { on: 8, wait: '@times' }) + sign(BX + 116, Y[i], '=', { on: 8, wait: '@is' }); }).join('') + col(SO, [0, 4, 0, 0], OK, function (i) { return { on: 8, now: i === 1 ? ['8@four'] : ['8@nothing'], wait: i === 1 ? '@four' : '@nothing' }; }, 64);
    s += sign(SX - 34, 367, '+', { on: 9, wait: '@plus' }) + sign(TO - 28, 367, '=', { on: 9, wait: '@is' }) + head(TO + 32, IN + 24, 'Sum', { on: 9, wait: '@is' }) + [2, 7, 1, 4].map(function (q, i) { return cell(TO, Y[i], 64, q, i === 1 ? OK : OUT, { on: 9, now: i === 1 ? ['9@seven'] : [], wait: '@seven' }); }).join('');
    s += n.eq(872, 614, [{ v: 3, w: 60, c: OUT, o: { on: 9, now: ['9@three'], wait: '@three' } }, '+', { v: 4, w: 60, c: OK, o: { on: 9, now: ['9@four'], wait: '@four' } }, '=', { v: '7', w: 70, big: 1, o: { on: 9, now: ['9@seven'], wait: '@seven' } }]);
    return { s: s, dy: -4 };
  };

  // step 9: only A, only B, then both with another text
  S[9] = function () {
    var s = '', PX = 608, BX = 728, O2 = [0, 3, 3, 1];
    s += frozen({ text: 0 }) + row(GX, IN, X1, TX, { on: 0, off: '4@zero' }) + row(GX, IN, X2, TX, function (j) { return { on: 4, now: ['4@text'], wait: '@zero' }; }) + head(OX + 30, IN + 8, 'Out', { on: 0 }) + col(OX, [2, 3, 1, 4], OUT, { on: 0, off: '4@zero' }) + col(OX, O2, OUT, { on: 4, now: ['5@changes'], wait: '@zero' });
    s += head(SX - 14, IY + 8, 'Text', { on: 0 }, 'end') + row(SX, IY, X1, TX, { on: 0, off: '4@zero' }) + X2.map(function (q, j) { return cell(SX + j * P, IY, W, q, TX, { on: 4, now: ['4' + ['@zero', '@one', '@zero#2', '@one#2'][j]].concat(A[j] ? ['4@places'] : []), wait: '@zero' }); }).join('');
    s += head(SX - 14, AY + 8, 'A', { on: 0, off: '3@b' }, 'end') + row(SX, AY, A, CA, { on: 0, off: '3@b', now: ['1@parts', '2@a'] }) + sign(SO - 17, AY, '=', { on: 0, off: '3@b' }) + cell(SO, AY, 104, '2 points', CA, { on: 0, off: '3@b', now: ['2@number'] });
    s += head(BX + 30, 257, 'B', { on: 0, off: '1@away' }) + col(BX, BB, CB, { on: 0, off: '1@away', now: ['1@parts'] }) + head(BX + 30, 257, 'B', { on: 3, now: ['3@b'], wait: '@b' }) + col(BX, BB, CB, function (i) { return { on: 3, now: ['3@numbers', '5@column'], wait: '@b' }; });
    s += col(SO, ['?', '?', '?', '?'], 0, { on: 2, off: '3@b', now: ['2@output'], wait: '@which' }, 64) + tag(SX, 506, 'A alone: which output must change?', { on: 2, off: '3@b', now: ['2@which'], wait: '@which' });
    s += [0, 1, 2, 3].map(function (i) { return sign(BX + 116, Y[i], '=', { on: 3, off: '4@take', wait: '@adds' }) + sign(BX + 116, Y[i], '=', { on: 5, wait: '@times' }); }).join('') + col(SO, BB, CB, { on: 3, off: '4@take', now: ['3@same'], wait: '@adds' }, 64) + tag(SX, 506, 'B alone: the same numbers for each text', { on: 3, off: '4@take', now: ['3@same'], wait: '@same' });
    // both, with a text about another topic
    s += head(SX - 14, AY + 8, 'A', { on: 4, wait: '@take' }, 'end') + row(SX, AY, A, CA, function (j) { return { on: 4, now: A[j] ? ['4@places', '6@a'] : [], wait: '@take' }; }) + sign(SO - 17, AY, '=', { on: 4, wait: '@take' }) + cell(SO, AY, 104, '?', 0, { on: 4, off: '5@zero', wait: '@take' }) + cell(SO, AY, 104, '0 points', CA, { on: 5, now: ['5@points'], wait: '@zero' });
    s += [1, 3].map(function (q, i) { return frame(SX + i * 2 * P - 7, IY - 29, W + 14, 112, { on: 4, off: 6, wait: '@places' }); }).join('');
    s += [0, 1, 2, 3].map(function (i) { return cell(PX, Y[i], W, 0, CA, { on: 5, now: [], wait: '@times' }) + sign(PX + 90, Y[i], '×', { on: 5, wait: '@times' }); }).join('') + col(SO, [0, 0, 0, 0], CB, { on: 5, now: ['5@zero#3'], wait: '@zero#3' }, 64);
    s += sign(SX - 34, 367, '+', { on: 5, wait: '@nothing' }) + sign(TO - 28, 367, '=', { on: 5, wait: '@nothing' }) + head(TO + 32, IN + 24, 'Sum', { on: 5, wait: '@nothing' }) + col(TO, O2, OUT, { on: 5, now: ['5@changes'], wait: '@nothing' }, 64) + tag(SX, 506, 'Another topic: nothing changes', { on: 5, now: ['5@changes'], wait: '@changes' }) + tag(96, 506, 'A text about another topic', { on: 4, now: ['4@text'], wait: '@text' });
    s += w.card(96, 544, 530, ['A decides when', 'Is its pattern in the text?'], { on: 6, now: ['6@when'], wait: '@a' }, CA) + w.card(654, 544, 530, ['B decides what', 'What does each output get?'], { on: 6, now: ['6@what'], wait: '@b' }, CB);
    return { s: s, dy: 0 };
  };

  // step 10: two ways through one layer, as blocks
  S[10] = function () {
    var T = { rx: -10 }, at = function (x, y, z) { return Object.assign({ x: x, y: y, z: z || 0 }, T); }, s = '', F = { d: 60, r: 22, fs: 28 };
    var d = k.d3({ id: 'k6', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'x', t: 'List in', w: 170, h: 74, c: 'sky', f: { d: 40, r: 18, fs: 25 }, at: at(181, 250), path: [[0], [2, 'hop', L(2, '@list')]] },
      { k: 'w', t: 'The grid', sub: 'Frozen', w: 380, h: 150, c: 'slate', f: F, at: at(606, 196), path: [[0], [1, 'hop', L(1, '@grid')]] },
      { k: 'a', t: 'A', w: 150, h: 80, c: 'violet', f: { d: 40, r: 18, fs: 34 }, at: at(500, 366), dx: -260, path: [[1, 'slide', L(1, '@narrow'), 760], [4, 'hop', L(4, '@a')]] },
      { k: 'b', t: 'B', w: 150, h: 80, c: 'sand', f: { d: 40, r: 18, fs: 34 }, at: at(712, 366), dx: 260, path: [[1, 'slide', L(1, '@way'), 760], [3, 'hop', L(3, '@b')], [4, 'hop', L(4, '@b')]] },
      { k: 'p', t: '+', w: 80, h: 80, c: 'mint', f: { d: 40, r: 40, fs: 40 }, at: at(930, 250), up: 120, path: [[2, 'drop', L(2, '@end'), 700]] },
      { k: 'y', t: 'List out', w: 150, h: 74, c: 'white', f: { d: 40, r: 18, fs: 25 }, at: at(1108, 250), path: [[0], [2, 'hop', L(2, '@results')]] }] });
    s += t.ar('M272,238 C330,238 340,196 396,196', [408, 196], { on: 0, now: ['2@both'] }) + t.ar('M800,196 C850,196 850,238 872,238', [884, 240], { on: 2, wait: '@end' }) + t.ar('M800,196 C900,196 920,250 1012,250', [1024, 250], { on: 0, off: '2@end' });
    s += t.ar('M272,268 C330,268 340,366 404,366', [416, 366], { on: 1, now: ['2@both'], wait: '@way' }, GREEN) + t.ar('M580,366 H618', [630, 366], { on: 1, wait: '@two' }, GREEN) + t.ar('M792,366 C850,366 850,268 874,268', [886, 266], { on: 2, wait: '@end' }, GREEN) + t.ar('M974,250 H1014', [1026, 250], { on: 2, wait: '@results' });
    s += d.s + t.mid(606, 438, 'Two thin grids', { on: 1, now: [], wait: '@thin' }, B);
    s += t.duo(96, 462, 344, 'Add the two results', 'The grid + the thin way', { on: 2, now: ['2@adds'], wait: '@adds' }, NAVY, 0, { on: 2, wait: '@results' }) + t.duo(468, 462, 344, 'At the start: B is all 0', 'It adds nothing yet', { on: 3, now: ['3@zeros', '3@nothing'], wait: '@full' }, CB, 0, { on: 3, wait: '@nothing' }) + t.duo(840, 462, 344, 'Training moves A and B', 'A little after each group', { on: 4, now: ['4@moves', '4@little'], wait: '@training' }, CA, 0, { on: 4, wait: '@little' });
    s += sheet(96, 580, 1088, 60, { on: 5, now: [], wait: '@lesson' }) + part(text(120, 618, 'A larger error gives a larger step', B), KP({ on: 5, wait: '@step' })) + [['Large error', 200, 560, '@larger'], ['Small error', 40, 930, '@larger#2']].map(function (q) { return part('<rect x="' + q[2] + '" y="595" width="' + q[1] + '" height="30" rx="7" fill="' + OK + '"/>' + text(q[2] + q[1] + 14, 618, q[0]), KP({ on: 5, now: [], wait: q[3] })); }).join('');
    return { s: s, dy: 0, go: d.go };
  };

  // step 11: a column times a row fills a grid
  S[11] = function () {
    var s = '', X = 250, PR = [[0, 0, 0, 0], [2, 0, 2, 0], [0, 0, 0, 0], [0, 0, 0, 0]], RX = 640;
    s += head(X, 172, 'Row A', { on: 2, now: ['2@row'], wait: '@row' }, 'start') + row(X, 210, A, CA, function (j) { return { on: 2, now: ['2@row', '3@row'], wait: L(2, '@row') + j * 90 }; });
    s += part(text(232, 250, 'Column B', { a: 'end', s: bold }), KP({ on: 2, now: ['2@column'], wait: '@column' })) + col(178, BB, CB, function (i) { return { on: 2, now: ['2@column', '3@column'].concat(i === 1 ? ['4@two'] : []), wait: L(2, '@column') + i * 90 }; }, 54);
    s += part('<rect class="own" x="' + (X - 9) + '" y="' + (Y[0] - 31) + '" width="' + (4 * P + 12) + '" height="224" rx="16" fill="#F4F8FE" stroke="#8FB2E6" stroke-width="2"/>', KP({ on: 0 })) + grid(X, EMPTY, '#DFE7F3', { on: 0, off: '3@multiply', now: ['1@places'] }) + EMPTY.map(function (r, i) { return r.map(function (q, j) { return cell(X + j * P, Y[i], W, '?', 0, { on: 3, off: i === 1 ? '5' + ['@two', '@zero', '@two#2', '@zero#2'][j] : '5@only', now: ['3@sixteen'], wait: L(3, '@multiply') + (i * 4 + j) * 55 }); }).join(''); }).join('');
    s += PR.map(function (r, i) { return r.map(function (q, j) { var wd = i === 1 ? ['@two', '@zero', '@two#2', '@zero#2'][j] : '@only'; return cell(X + j * P, Y[i], W, q, C.ochre, { on: 5, now: i === 1 ? ['5' + wd, '6@row'] : [], wait: wd }); }).join(''); }).join('');
    s += frame(169, Y[1] - 29, 4 * P + 96, 58, { on: 5, off: 7, wait: '@second' });
    s += w.card(RX, 112, 544, ['A small case', '4 × 4 = 16 places'], { on: 1, now: ['1@sixteen', '1@small'], wait: '@small' }, FR) + w.card(RX, 224, 544, ['One row and one column', '4 + 4 = 8 numbers'], { on: 2, now: ['2@eight'], wait: '@thinnest' }, CA) + w.card(RX, 336, 544, ['Row 2, place 1: 2 × 1 = 2', '1 point, and output 2 gets 2 for a point'], { on: 3, now: ['3@multiply'], wait: '@multiply' }, C.ochre);
    s += tag(96, 508, 'Only here: a number above zero', { on: 4, off: 6, now: ['4@above'], wait: '@above' });
    // the text goes through the second row
    s += part(text(96, 514, 'Text × second row', B), KP({ on: 6, wait: '@send' })) + n.eq(330, 505, [{ v: '1 × 2', w: 94, c: TX, o: { on: 6, now: ['6@two'], wait: '@two' } }]);
    [['1 × 2', '@two'], ['0 × 0', '@zero'], ['1 × 2', '@two#2'], ['1 × 0', '@zero#2']].forEach(function (q, j) { var x = 330 + j * 140; s += (j ? cell(x, 505, 94, q[0], j === 2 ? TX : 0, { on: 6, now: ['6' + q[1]], wait: q[1] }) : '') + sign(x + 117, 505, j < 3 ? '+' : '=', { on: 6, wait: q[1] }); });
    s += big(890, 505, 80, '4', { on: 6, now: ['6@four'], wait: '@four' }) + part(k.small(990, 512, 'as in “One row asks”'), KP({ on: 6, wait: '@again' }));
    s += w.card(96, 552, 530, ['The thin way = a change in the large grid', 'The same 4 at the second output'], { on: 7, now: ['7@same'], wait: '@same' }, OK) + w.card(654, 552, 530, ['8 numbers', 'They fill 16 places'], { on: 8, now: ['8@eight', '8@sixteen'], wait: '@eight' }, OK);
    return { s: s, dy: 0 };
  };

  // step 12: the same in a real layer
  S[12] = function () {
    var T = n.table({ x: 96, y: 112, w: 760, rh: 66, head: 56, cols: [{ t: 'Layer', x: 24, a: 'start' }, { t: 'The full grid', x: 218, w: 150, c: FR }, { t: 'A and B', x: 418, w: 110, c: CA }, { t: 'A and B ÷ grid', x: 586, w: 120, c: OK }], rows: ['4 × 4', '1 pair', '8 pairs'] }), s = '', GXX = 912, GY = 176, GW = 240, i;
    s += T.sheet({ on: 0 }) + [0, 1, 2, 3].map(function (c) { return T.head(c, { on: 0 }); }).join('') + part(text(T.X(0), T.Y(0) + 8.2, '4 × 4'), KP({ on: 0, now: [] })) + cell(T.X(1), T.Y(0), 150, '16', FR, { on: 1, now: ['1@sixteen'], wait: '@sixteen' }) + cell(T.X(2), T.Y(0), 110, '8', CA, { on: 1, now: ['1@eight'], wait: '@eight' }) + cell(T.X(3), T.Y(0), 120, '50%', OK, { on: 1, now: ['1@half'], wait: '@half' });
    s += part(text(T.X(0), T.Y(1) + 8.2, '4,096, 1 pair'), KP({ on: 2, wait: '@thousand' })) + cell(T.X(1), T.Y(1), 150, '16,777,216', FR, { on: 3, now: ['3@seventeen'], wait: '@seventeen' }) + cell(T.X(2), T.Y(1), 110, '8,192', CA, { on: 4, now: ['4@eight'], wait: '@eight' }) + cell(T.X(3), T.Y(1), 120, '0.05%', OK, { on: 4, now: ['4@only'], wait: '@numbers' });
    s += part(text(T.X(0), T.Y(2) + 8.2, '4,096, 8 pairs'), KP({ on: 5, now: ['5@eight'], wait: '@eight' })) + cell(T.X(1), T.Y(2), 150, '16,777,216', FR, { on: 5, now: [], wait: '@eight' }) + cell(T.X(2), T.Y(2), 110, '65,536', CA, { on: 6, now: ['6@sixty'], wait: '@sixty' }) + cell(T.X(3), T.Y(2), 120, '0.4%', OK, { on: 6, now: ['7@save'], wait: '@numbers' });
    // the large grid as a square, with the pairs as thin lines
    s += part('<rect class="hl" x="' + (GXX - 6) + '" y="' + (GY - 6) + '" width="' + (GW + 12) + '" height="' + (GW + 12) + '" rx="12"/><rect x="' + GXX + '" y="' + GY + '" width="' + GW + '" height="' + GW + '" rx="6" fill="#B9C3D4"/>' + text(GXX + GW / 2, GY + GW / 2 + 8, 'The full grid', { a: 'middle', s: bold }), KP({ on: 2, now: ['2@weights', '3@grid'], wait: '@numbers' })) + part(text(GXX + GW / 2, GY - 16, '4,096 in', { a: 'middle', s: bold }), KP({ on: 2, now: ['2@in'], wait: '@numbers' })) + part(text(GXX + GW / 2, GY + GW + 34, '4,096 out', { a: 'middle', s: bold }), KP({ on: 2, now: ['2@out'], wait: '@come' }));
    s += part('<rect class="own" x="' + (GXX + GW - 1.5) + '" y="' + GY + '" width="1.5" height="' + GW + '" fill="' + CB + '"/><rect class="own" x="' + GXX + '" y="' + GY + '" width="' + GW + '" height="1.5" fill="' + CA + '"/>', KP({ on: 4, off: '6@rows', now: [], wait: '@row' })) + part('<rect class="own" x="' + (GXX + GW - 3) + '" y="' + GY + '" width="3" height="' + GW + '" fill="' + CB + '"/><rect class="own" x="' + GXX + '" y="' + GY + '" width="' + GW + '" height="3" fill="' + CA + '"/>', KP({ on: 6, now: [], wait: '@rows' }));
    s += part(k.small(1184, 482, 'The thin lines are A and B, drawn too thick', 'end'), KP({ on: 4, wait: '@row' }));
    // where the numbers come from
    [['One grid', '4,096 × 4,096 = 16,777,216', 3, '@grid', '@seventeen'], ['One pair', '4,096 + 4,096 = 8,192', 4, '@row', '@eight'], ['Eight pairs', '8 × 8,192 = 65,536', 6, '@rows', '@sixty']].forEach(function (q, i) { s += part('<rect class="hl" x="84" y="' + (406 + i * 48) + '" width="600" height="44" rx="9"/>' + text(96, 436 + i * 48, q[0], B) + text(270, 436 + i * 48, q[1]), KP({ on: q[2], now: [q[2] + q[4]], wait: q[3] })); });
    s += tag(96, 588, 'A larger layer saves more', { on: 7, now: ['7@save'], wait: '@larger' }) + tag(96, 424, 'In a small layer: only one half', { on: 1, off: 2, now: ['1@half'], wait: '@half' });
    return { s: s, dy: 6 };
  };

  // step 16: two changes, one pair or two pairs
  S[16] = function () {
    var s = '', p = 50, wd = 45, ys = [290, 336, 382, 428], WX = 96, OX1 = 500, TX2 = 880, W4 = [[2, 0, 0, 0], [1, 0, 0, 0]], R1 = [1, 0, 1, 0], C1 = [0, 2, 0, 1], g = function (x, m, c, o) { return m.map(function (r, i) { return r.map(function (q, j) { return cell(x + j * p, ys[i], wd, q, typeof c === 'function' ? c(i, j) : c, fn(o, i, j), 40); }).join(''); }).join(''); }, box = function (x, o, W, Y0) { return part('<rect class="own" x="' + (x - 7) + '" y="263" width="209" height="192" rx="13" fill="#F4F8FE" stroke="#8FB2E6" stroke-width="2"/>', KP(o)); };
    var want = [[0, 0, 0, 0], [2, 0, 0, 0], [0, 0, 0, 0], [0, 0, 1, 0]], got = [[0, 0, 0, 0], [2, 0, 2, 0], [0, 0, 0, 0], [1, 0, 1, 0]], side = function (x, y, q, o) { return part(text(x, y, q, { a: 'end' }), KP(o)); };
    // what the layer needs
    s += head(WX, 140, 'What we want', { on: 0 }, 'start') + box(WX, { on: 0 }) + g(WX, want, OK, function (i, j) { return { on: want[i][j] ? i === 1 ? 2 : 3 : 0, now: want[i][j] ? [i === 1 ? '2@two#2' : '3@one', '7@two'] : [], wait: want[i][j] ? i === 1 ? '@two#2' : '@one' : 0 }; });
    s += cell(WX, ys[1], wd, '?', 0, { on: 0, off: '2@two#2' }, 40) + cell(WX + 2 * p, ys[3], wd, '?', 0, { on: 0, off: '3@one' }, 40);
    s += part([1, 2, 3, 4].map(function (q, j) { return text(WX + j * p + wd / 2, 252, q, { a: 'middle', c: 'k' }); }).join('') + text(WX, 222, 'Number of the text', { c: 'k' }), KP({ on: 1, now: ['2@first', '3@third'], wait: '@layer' })) + part([1, 2, 3, 4].map(function (q, i) { return text(WX + 4 * p + 18, ys[i] + 8, q, { c: 'k' }); }).join('') + text(WX + 4 * p + 40, ys[0] - 38, 'Output', { a: 'middle', c: 'k' }), KP({ on: 1, now: ['2@output', '3@output'], wait: '@layer' }));
    s += part(text(WX, 492, 'Number 1 adds 2 to output 2') + text(WX, 526, 'Number 3 adds 1 to output 4'), KP({ on: 4, wait: '@try' })) + w.card(500, 240, 684, ['Change 1', 'Number 1 of the text adds 2 to output 2'], { on: 2, off: '4@first', now: ['2@add'], wait: '@first' }, OK) + w.card(500, 360, 684, ['Change 2', 'Number 3 of the text adds 1 to output 4'], { on: 3, off: '4@first', now: ['3@add'], wait: '@third' }, OK);
    s += tag(WX, 592, 'How many pairs do you need?', { on: 1, now: ['1@pairs'], wait: '@pairs' });
    // one pair
    s += head(OX1 + 56, 140, 'First try: one pair', { on: 4, now: ['4@pair'], wait: '@first' }, 'start') + side(OX1 + 44, 230, 'A', { on: 4, wait: '@row' }) + R1.map(function (q, j) { var wt = ['@one#2', '@zero', '@one#3', '@zero#2'][j]; return cell(OX1 + 56 + j * p, 222, wd, q, CA, { on: 4, now: ['4' + wt, '8@question'], wait: wt }, 40); }).join('') + side(OX1 + 36, 266, 'B', { on: 5, wait: '@column' }) + C1.map(function (q, i) { var wt = ['@zero', '@two', '@zero#2', '@one'][i]; return cell(OX1 - 6, ys[i], wd, q, CB, { on: 5, now: ['5' + wt], wait: wt }, 40); }).join('');
    s += box(OX1 + 56, { on: 4, wait: '@row' }) + g(OX1 + 56, EMPTY, '#DFE7F3', { on: 4, off: '6@multiply', wait: '@row' }) + g(OX1 + 56, got, function (i, j) { return want[i][j] ? OK : NO; }, function (i, j) { return { on: 6, now: got[i][j] ? ['7@four'] : [], wait: L(6, '@multiply') + (i * 4 + j) * 60 }; });
    s += part(text(OX1 - 6, 499, 'Places with a number:'), KP({ on: 6, off: 8, wait: '@many' })) + cell(OX1 + 244, 491, 56, '?', 0, { on: 6, off: '7@four', now: ['6@many'], wait: '@many' }) + cell(OX1 + 244, 491, 56, '4', NO, { on: 7, off: 8, now: ['7@four'], wait: '@four' }) + tag(OX1 - 6, 592, '2 places are wrong', { on: 7, now: ['7@wrong'], wait: '@wrong' });
    s += part(text(OX1 - 6, 492, 'One question for both changes:') + text(OX1 - 6, 526, 'a point goes to both outputs'), KP({ on: 8, now: ['8@question', '8@outputs'], wait: '@one' }));
    // two pairs
    s += head(TX2 + 70, 140, 'Two pairs', { on: 9, now: ['9@pairs'], wait: '@two' }, 'start') + [[1, 0, 0, 0], [0, 0, 1, 0]].map(function (r, z) { return side(TX2 + 60, 182 + z * 44, 'Pair ' + (z + 1), { on: 9, wait: L(9, '@each') + z * 700 }) + r.map(function (q, j) { return cell(TX2 + 124 - 14 + j * p, 174 + z * 44, wd, q, CA, { on: 9, now: ['9@each'], wait: L(9, '@each') + z * 700 }, 38); }).join('') + [[0, 2, 0, 0], [0, 0, 0, 1]][z].map(function (q, i) { return cell(TX2 + 4 + z * 48, ys[i], 43, q, CB, { on: 9, now: ['9@each'], wait: L(9, '@each') + z * 700 }, 40); }).join(''); }).join('');
    s += box(TX2 + 110, { on: 9, wait: '@two' }) + g(TX2 + 110, want, OK, function (i, j) { return { on: 9, now: want[i][j] ? ['9@right'] : [], wait: want[i][j] ? L(9, '@fills') + (i === 1 ? 0 : 500) : '@fills' }; });
    s += part(text(TX2 + 4, 492, 'Pair 1 fills one right place,') + text(TX2 + 4, 526, 'pair 2 the other one'), KP({ on: 9, now: ['9@place'], wait: '@fills' })) + tag(TX2 + 4, 592, '2 changes need 2 pairs', { on: 10, now: ['10@need'], wait: '@changes' });
    return { s: s, dy: 0 };
  };
})();

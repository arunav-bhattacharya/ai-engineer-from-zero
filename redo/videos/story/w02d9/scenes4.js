/* Steps 15 to 20: the size of a row, the norm, one fact from two facts, the zero rule, the feed-forward network, its size in a real model */
(function () {
  var k = KIT, S = k.S, t = k.w, h = k.work, u = k.dv, n = k.nums, b = k.b9, C = n.C, KP = h.KP, part = k.part, text = k.text, L = function (s, w, d) { return k.when(s, w, 0) + (d || 0); }, bold = 'font-weight:650', B = { s: bold }, big = { s: bold + ';font-size:27px' };

  // step 15: the size of the row 1 and 7, one operation below the other
  S[15] = function () {
    var s = '', X = 96, W = 640, y = [152, 240, 328, 416, 504], ln = function (i, name, o) { return b.sheet(X, y[i] - 37, W, 74, o) + b.tx(X + 24, y[i], name, o, B); }, R = 776;
    // two rows of different size, and one fixed number for both
    var old = { on: 0, off: 3 };
    s += [['A small row', 1, 7], ['A large row', 10, 70]].map(function (q, i) { var yy = 172 + i * 118; return b.sheet(96, yy - 50, 640, 100, Object.assign({ now: [i ? '2@large' : '2@small'] }, old)) + b.tx(120, yy, q[0], old, B) + [0, 1].map(function (c) { return part(n.chip(320 + c * 90, yy, 74, q[c + 1], C.blue, 44), KP(old)); }).join('') + b.tx(520, yy, '÷', old, big) + b.ask(610, yy, old, 90, 46); }).join('') + h.ltag('How much smaller?', 96, 392, { on: 1, off: 3, now: ['1@how'], wait: '@how' }) + u.duo(776, 122, 408, 'One fixed number for all rows', 'It does not fit both rows', { on: 2, off: 3, now: ['2@fixed'], wait: '@fixed' }, C.clay, 0, { on: 2, off: 3, wait: '@because' });
    // the row
    s += ln(0, 'The row', { on: 3, now: ['3@row'], wait: 0 }) + b.at(400, y[0], 1, C.blue, { on: 3, now: ['7@one'], wait: '@one' }, 74, 44) + b.at(600, y[0], 7, C.blue, { on: 3, now: ['7@seven'], wait: '@seven' }, 74, 44);
    // first idea: add
    s += h.paper(R, 115, 408, 250, 'First idea: add them', C.grey, { on: 4, wait: 0 }) + n.eq(R + 28, 218, [{ v: -7, w: 78, c: C.blue, o: { wait: '@minus' } }, '+', { v: 7, w: 78, c: C.blue, o: { wait: '@seven#2' } }], { on: 4 }) + b.sg(R + 250, 218, '=', { on: 5, wait: '@sum' }) + b.ask(R + 322, 218, { on: 4, off: '5@zero', wait: '@seven#2' }, 84, 46) + b.res(R + 322, 218, 0, { on: 5, wait: '@zero' }) + b.tx(R + 28, 304, 'But −7 and 7 are not small', { on: 5, wait: '@not' }, B);
    // the same rows as bars: -7 and 7 are far from zero
    var bs = function (V, o) { return part(V.map(function (v, i) { var H = Math.abs(v) * 17, x = 400 + i * 200; return '<rect x="' + (x - 32) + '" y="' + (v > 0 ? 372 - H : 372) + '" width="64" height="' + H + '" rx="6" fill="' + C.blue + '"/>' + text(x, v > 0 ? 372 - H - 12 : 372 + H + 30, n.f(v), { a: 'middle', s: bold }); }).join(''), KP(o)); };
    s += b.sheet(X, 203, W, 338, { on: 3, off: 6, wait: 0 }) + part('<path d="M300,372 H700" stroke="#7F8DA8" stroke-width="2"/>' + text(286, 380, '0', { a: 'end', c: 'k' }), KP({ on: 3, off: 6, wait: 0 })) + bs([1, 7], { on: 3, off: '4@minus', wait: '@one' }) + bs([-7, 7], { on: 4, off: 6, now: ['5@small'], wait: '@minus' }) + b.tx(X + 24, 240, 'The two numbers', { on: 3, off: '4@minus', wait: 0 }, { c: 'k' }) + b.tx(X + 24, 240, 'Another row', { on: 4, off: 6, wait: '@minus' }, { c: 'k' });
    // times itself
    s += ln(1, '1. Times itself', { on: 6, now: ['6@multiply'], wait: '@multiply' }) + [[400, '1 × 1 =', 1, '7@is', '7@one'], [600, '7 × 7 =', 49, '7@forty', '7@seven']].map(function (q) { return b.tx(q[0] - 82, y[1], q[1], { on: 6, wait: '@itself' }) + b.ask(q[0] + 48, y[1], { on: 6, off: q[3], wait: '@itself' }, 74, 44) + b.at(q[0] + 48, y[1], q[2], C.navy, { on: 7, now: [q[3]], wait: '@' + q[3].split('@')[1] }, 74, 44); }).join('');
    s += h.ltag('−7 × −7 = 49: never below zero', R, 404, { on: 6, now: ['6@never'], wait: '@never' });
    s += ln(2, '2. The sum', { on: 8, now: ['8@sum'], wait: 0 }) + b.tx(318, y[2], '1 + 49 =', { on: 8, wait: '@sum' }) + b.at(480, y[2], 50, C.navy, { on: 8, now: ['8@fifty'], wait: '@fifty' }, 84, 44);
    s += ln(3, '3. The mean', { on: 8, now: ['8@mean'], wait: '@two' }) + b.tx(318, y[3], '50 ÷ 2 =', { on: 8, wait: '@two' }) + b.at(480, y[3], 25, C.navy, { on: 8, wait: '@twenty' }, 84, 44) + b.tx(540, y[3], '2 numbers', { on: 8, wait: '@numbers' }, { c: 'k' });
    s += ln(4, '4. Go back', { on: 9, now: ['9@back'], wait: '@back' }) + b.tx(318, y[4], '25 =', { on: 9, wait: '@back' }) + b.tx(384, y[4], '5 × 5', { on: 9, now: [], wait: '@five' }, B) + b.tx(470, y[4], 'back to one number', { on: 9, wait: '@twenty' }, { c: 'k' });
    s += b.sheet(R, 444, 408, 97, { on: 3, now: ['3@size', '10@size'], wait: '@size' }) + b.tx(R + 28, 492, 'Size of this row', { on: 3, wait: '@size' }, B) + b.ask(R + 322, 492, { on: 3, off: '10@five', wait: '@size' }, 84, 46) + b.at(R + 322, 492, 5, C.grey, { on: 10, wait: '@five' }, 84, 46);
    return { s: s, dy: 14 };
  };

  // step 16: divide by the size: two rows, one result. Then the place of the norm in the block
  S[16] = function () {
    var s = '', cy = [174, 246, 312], bw = 200;
    [[96, 'The row', ['1', '7'], '5', 0, 0, [[1, '@one', '@zero'], [2, '@seven', '@one']], ['0.2', '1.4']], [652, 'Ten times larger', ['10', '70'], '50', 3, 0, [[5, '@ten', '@zero'], [5, '@seventy', '@one']], ['0.2', '1.4']]].forEach(function (q, i) {
      var x = q[0], o = function (z) { return Object.assign({ on: q[4] }, z); };
      s += b.sheet(x, 112, 532, 246, o({ wait: 0 })) + b.tx(x + 24, 146, q[1], o({ wait: i ? '@row' : 0 }), B) + b.at(x + 290, 146, q[2][0], C.blue, o({ now: [q[6][0][0] + q[6][0][1]], wait: i ? '@ten#2' : 0 }), 70) + b.at(x + 372, 146, q[2][1], C.blue, o({ now: [q[6][1][0] + q[6][1][1]], wait: i ? '@seventy' : 0 }), 70);
      s += b.tx(x + 24, 200, 'Size', o({ wait: i ? '@size' : 0 }), B) + b.at(x + 290, 200, q[3], C.grey, o({ now: i ? ['3@fifty'] : ['1@size'], wait: i ? '@fifty' : 0 }), 70) + part('<path class="rule" d="M' + (x + 20) + ',228 H' + (x + 512) + '"/>', KP(o({ wait: i ? '@size' : 0 })));
      [0, 1].forEach(function (c) { var y = 262 + c * 54, a = q[6][c], z = { on: i ? 4 : a[0], wait: i ? '@get' : a[1] }; s += b.tx(x + 24, y, q[2][c] + ' ÷ ' + q[3] + ' =', i ? { on: 4, wait: '@now' } : { on: c ? 1 : 1, wait: c ? '@size' : '@size' }) + b.ask(x + 180, y, { on: i ? 4 : 1, off: a[0] + a[2], wait: i ? '@get' : '@size' }) + part(n.chip(x + 143, y, 74, q[7][c], C.teal ? C.navy : 0, 40) + n.bar(x + 240, y, 260, (c ? 1.4 : .2) / 1.5, C.navy), KP({ on: a[0], wait: L(a[0], a[2]) + 150 })); });
    });
    s += h.ltag('The same row', 652, 394, { on: 5, now: ['5@same'], wait: '@same' }) + h.ltag('Still 7 times the first number', 858, 394, { on: 6, now: ['6@seven'], wait: '@seven' }) + h.ltag('Norm: divide the row by its size', 96, 394, { on: 7, now: ['7@norm'], wait: '@norm' });
    s += u.duo(652, 112, 532, 'Divide by the size', 'Each row has its own size', { on: 1, off: 3, now: ['1@size'], wait: '@size' }, C.grey);
    // the way of the row in the block: the row goes straight on, a copy goes through the norm
    var y1 = 466, y2 = 566, P = [[330, 520, 640, 'Attention', 0, 0, 150], [790, 980, 1100, 'Next part', 9, '@each', 150]];
    s += b.box(150, y1, 108, 'Row', { on: 0, now: ['8@row'] }) + h.ar('M212,' + y1 + ' H608', [618, y1], { on: 0, now: [] }, C.green, { w: 4 }) + h.ar('M664,' + y1 + ' H1068', [1078, y1], { on: 9, wait: '@each' }, C.green, { w: 4 }) + h.ar('M1124,' + y1 + ' H1168', [1180, y1], { on: 9, wait: '@each' }, C.green, { w: 4 });
    P.forEach(function (q, i) { var o = { on: q[4], wait: q[5] }, x0 = i ? 690 : 238; s += h.ar('M' + x0 + ',' + (y1 + 3) + ' V' + (y2 - 24) + ' C' + x0 + ',' + y2 + ' ' + x0 + ',' + y2 + ' ' + (x0 + 24) + ',' + y2 + ' H' + (q[0] - 62), [q[0] - 50, y2], o) + (i ? '' : b.box(q[0], y2, 92, '÷ size', { on: 0, off: '7@norm', now: ['1@divide'] })) + b.box(q[0], y2, 92, 'Norm', { on: i ? 9 : 7, now: [i ? '9@norm' : '8@copy'], wait: i ? q[5] : '@norm' }) + h.ar('M' + (q[0] + 50) + ',' + y2 + ' H' + (q[1] - 88), [q[1] - 76, y2], o) + b.box(q[1], y2, q[6], q[3], o) + h.ar('M' + (q[1] + 78) + ',' + y2 + ' H' + (q[2] - 24) + ' C' + q[2] + ',' + y2 + ' ' + q[2] + ',' + y2 + ' ' + q[2] + ',' + (y2 - 24) + ' V' + (y1 + 34), [q[2], y1 + 22], o, null, { a: -90 }) + b.plus(q[2], y1, o); });
    s += b.tx(290, y1 - 22, 'The row keeps its numbers', { on: 8, wait: '@keeps' }, { c: 'k' }) + h.ltag('A copy', 110, y2, { on: 8, now: ['8@copy'], wait: '@copy' }) + h.ltag('Not too big, not too small', 96, 626, { on: 9, now: ['9@stable'], wait: '@stable' });
    return { s: s, dy: 0 };
  };

  // step 17: a sum gives a point also for one half
  S[17] = function () {
    var T = n.table({ x: 96, y: 112, w: 760, rows: ['declined', 'was'], cols: [{ t: 'Word', x: 24 }, { t: 'Thing', x: 150, w: 74, c: C.teal }, { t: 'Action', x: 310, w: 74, c: C.ochre }, { t: 'Sum', x: 470, w: 74, c: C.navy }, { t: 'Event?', x: 630, w: 74, c: C.blue }] }), s = '', y1 = 420, y2 = 492;
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['1@declined'], ['7@was']]) + [0, 1, 2].map(function (c) { return T.head(c, { on: 0 }); }).join('') + T.head(3, { on: 6, wait: '@sum' }) + T.head(4, { on: 4, wait: '@number' }) + [0, 1].map(function (r) { return T.ask(r, 4, { on: 4, wait: '@number' }); }).join('');
    s += T.ask(0, 1, { on: 0, off: '1@thing' }) + T.ask(0, 2, { on: 0, off: '1@action' }) + T.soft(0, 1, .91, { on: 1, off: '2@one', wait: '@thing' }, 1) + T.chip(0, 2, 1.05, { on: 1, off: '2@one', wait: '@action' }) + T.chip(0, 1, 1, { on: 2, wait: '@one' }) + T.chip(0, 2, 1, { on: 2, wait: '@one' }) + T.ring(0, 1, { on: 3, off: 5, wait: '@together' }) + T.ring(0, 2, { on: 3, off: 5, wait: '@together' });
    s += T.ask(1, 1, { on: 0, off: '7@thing' }) + T.ask(1, 2, { on: 0, off: '8@action' }) + T.chip(1, 1, 1, { on: 7, wait: '@thing' }) + T.chip(1, 2, 0, { on: 8, wait: '@action' }) + T.chip(0, 3, 2, { on: 6, wait: L(6, '@two') + 350 }) + T.chip(1, 3, 1, { on: 8, wait: L(8, '@is') + 350 });
    s += u.duo(880, 112, 304, 'Event', 'A thing + an action', { on: 3, now: ['3@event', '4@number'], wait: '@event' }, C.blue) + h.ltag('Rounded: one for both', 96, 334, { on: 2, off: 5, now: ['2@simple'], wait: '@simple' });
    s += part(n.chip(880, 246, 60, 1, C.blue, 40) + text(956, 254, '= an event'), KP({ on: 5, wait: '@one' })) + part(n.chip(880, 298, 60, 0, '', 40) + text(956, 306, '= no event'), KP({ on: 5, wait: '@zero' }));
    // two facts make a new one
    var z = { off: 6 }, fb = function (cx, W, q, c, o) { return part('<rect class="hl" x="' + (cx - W / 2 - 6) + '" y="434" width="' + (W + 12) + '" height="72" rx="16"/><rect x="' + (cx - W / 2) + '" y="440" width="' + W + '" height="60" rx="12" fill="' + c + '"/>' + text(cx, 478, q, { a: 'middle', s: bold + ';fill:#fff' }), KP(Object.assign(o, z))); };
    s += fb(170, 148, 'A thing', C.teal, { on: 0, now: ['1@thing'] }) + b.sg(272, 470, '+', Object.assign({ on: 0 }, z)) + fb(374, 148, 'An action', C.ochre, { on: 0, now: ['1@action'] }) + h.ar('M456,470 H494', [506, 470], Object.assign({ on: 0 }, z)) + b.ask(612, 470, { on: 0, off: '3@event' }, 190, 60) + fb(612, 190, 'An event', C.blue, { on: 3, now: ['3@event'], wait: '@event' }) + b.tx(612, 536, 'Something happened to a thing', Object.assign({ on: 3, wait: '@something' }, z), { a: 'middle', c: 'k' }) + h.ar('M714,470 H820', [832, 470], Object.assign({ on: 4, wait: '@next' }, z)) + b.box(926, 470, 170, 'Next block', Object.assign({ on: 4, now: ['4@block'], wait: '@next' }, z), 60) + b.tx(926, 536, 'finds one number', Object.assign({ on: 4, wait: '@find' }, z), { a: 'middle', c: 'k' });
    s += h.ltag('First try: a sum', 96, 348, { on: 6, now: ['6@sum'], wait: '@first' });
    s += b.tx(96, y1, 'declined', { on: 6, wait: '@declined' }, B) + n.eq(240, y1, [{ v: 1, w: 74, c: C.teal, o: { wait: '@one' } }, '+', { v: 1, w: 74, c: C.ochre, o: { wait: '@one#2' } }, '=', { v: 2, w: 84, big: 1, o: { now: ['6@two'], wait: '@two' } }], { on: 6 }) + b.tx(640, y1, 'a thing and an action', { on: 6, wait: '@two' }, { c: 'k' });
    s += b.tx(96, y2, 'was', { on: 7, wait: '@was' }, B) + n.eq(240, y2, [{ v: 1, w: 74, c: C.teal, o: { on: 7, wait: '@one' } }, '+', { v: 0, w: 74, c: C.ochre, o: { on: 8, wait: '@zero' } }, '=', { v: 1, w: 84, big: 1, o: { on: 8, now: ['8@is'], wait: '@is' } }], { on: 7 }) + h.ltag('A point, but no event', 640, y2, { on: 9, now: ['9@point'], wait: '@point' });
    s += h.ltag('Attention only adds parts: each half counts alone', 96, 574, { on: 10, now: ['10@cannot'], wait: '@cannot' });
    return { s: s, dy: 6 };
  };

  // step 18: the four cases, one operation after the other
  S[18] = function () {
    var R = ['No fact', 'Only a thing (was)', 'Only an action', 'Both (declined)'], T = n.table({ x: 96, y: 112, w: 1088, rows: R, cols: [{ t: 'Facts', x: 24 }, { t: 'Thing', x: 270, w: 74, c: C.teal }, { t: 'Action', x: 400, w: 74, c: C.ochre }, { t: 'Sum', x: 540, w: 74, c: C.navy }, { t: '− 1', x: 690, w: 74, c: C.navy }, { t: 'Zero rule', x: 890, w: 74, c: C.blue }] }), s = '', y = 456;
    var F = [[0, 0], [1, 0], [0, 1], [1, 1]];
    s += T.sheet({ on: 0 }) + T.colhl(4, ['1@take']) + T.colhl(5, ['5@rule', '9@zero']) + T.names({ on: 0 }, [['3@word'], ['2@was'], ['6@action'], ['2@declined', '8@both']]) + [0, 1, 2, 3].map(function (c) { return T.head(c, { on: 0 }); }).join('') + T.head(4, { on: 1, wait: '@take' }) + T.head(5, { on: 5, wait: '@below' }) + F.map(function (f, r) { return T.chip(r, 1, f[0], { on: 0 }) + T.chip(r, 2, f[1], { on: 0 }); }).join('');
    // sum
    s += T.chip(3, 3, 2, { on: 0 }) + T.chip(1, 3, 1, { on: 0 }) + T.ask(0, 3, { on: 0, off: '3@zero' }) + T.chip(0, 3, 0, { on: 3, wait: '@zero' }) + T.ask(2, 3, { on: 0, off: '7@one' }) + T.chip(2, 3, 1, { on: 7, wait: '@one' });
    // minus one, and the zero rule
    [[3, '2@is', 1], [1, '2@zero', 0], [0, '3@is', -1], [2, '7@is#2', 0]].forEach(function (q) { var p = q[1].split('@'); s += T.ask(q[0], 4, { on: 1, off: q[1], wait: L(1, '@take') + q[0] * 90 }) + T.chip(q[0], 4, q[2], { on: +p[0], wait: L(+p[0], '@' + p[1]) + 350 }); });
    [[0, '5@becomes', 0, 0], [1, '5@becomes', 0, 200], [3, '5@becomes', 1, 400], [2, '7@right', 0, 0]].forEach(function (q) { var p = q[1].split('@'); s += T.ask(q[0], 5, { on: 5, off: q[1], wait: '@rule' }) + T.chip(q[0], 5, q[2], { on: +p[0], wait: L(+p[0], '@' + p[1]) + 100 + q[3] }); });
    s += T.ring(3, 5, { on: 8, wait: '@one' }) + T.ring(0, 4, { on: 4, off: 6, wait: '@minus' });
    // the lines of the calculation
    var e = function (x, name, a, r, i, w1, w2, off, sg, m) { var o = { on: i, off: off }; return b.tx(x, y, name, Object.assign({ wait: w1 }, o), B) + n.eq(x + name.length * 12.4 + 22, y, [{ v: a, w: 70, c: a ? C.navy : 0, o: { wait: w1 } }, sg || '−', { v: m === undefined ? 1 : m, w: 70, c: C.navy, o: { wait: L(i, w1) + 300 } }, '=', { v: r, w: 84, big: 1, o: { now: [i + w2], wait: w2 } }], o); };
    s += e(96, 'declined', 2, 1, 2, '@two', '@is', 3) + e(640, 'was', 1, 0, 2, '@minus#2', '@zero', 3) + e(96, 'No fact', 0, -1, 3, '@zero', '@is', 6) + e(96, 'Only an action', 1, 0, 7, '@is', '@is#2', 99);
    s += h.ltag('Both right', 1050, y, { on: 2, off: 3, now: ['2@right'], wait: '@both' });
    s += h.ltag('The block adds this number: it takes 1 away', 640, y, { on: 4, off: 6, now: ['4@takes'], wait: '@adds' }) + h.ltag('Zero rule: each number below zero becomes zero', 96, 536, { on: 5, now: ['5@rule'], wait: '@rule' });
    s += h.ltag('A word with only an action: what do you get?', 96, y, { on: 6, off: 7, now: ['6@get'], wait: '@what' }) + h.ltag('1 only if both facts are there', 740, 536, { on: 8, now: ['8@both'], wait: '@only' }) + h.ltag('A sum alone cannot do this', 96, 602, { on: 9, now: ['9@cannot'], wait: '@cannot' }) + h.ltag('The zero rule makes the difference', 476, 602, { on: 9, now: ['9@difference'], wait: '@rule' });
    return { s: s, dy: 0 };
  };

  // step 19: one row goes through two tables and the zero rule, and comes back as eight numbers
  S[19] = function () {
    var s = '', y = 186, V16 = [1, -1, 2, 0, -2, 1, -1, 3, 0, 1, -2, 1, -1, 0, 2, -1], V8 = [1, 0, 0, 2, 0, 1, 0, 0], O8 = [0, 2, 1, 0, 1, 0, 0, 1], q8 = function (x, yy, V, o, now) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (yy - 34) + '" width="140" height="68" rx="12"/>' + V.map(function (v, i) { return '<rect x="' + (x + (i % 4) * 32) + '" y="' + (yy - 28 + (i >> 2) * 30) + '" width="28" height="26" rx="6" fill="' + (v ? '#8DA3C4' : C.pale) + '"/>'; }).join(''), KP(Object.assign({ now: now || [] }, o))); };
    s += part('<rect class="hl" x="368" y="106" width="552" height="216" rx="22"/><rect class="own" x="374" y="112" width="540" height="204" rx="18" fill="#EEF4FF" stroke="#8FAFE3" stroke-width="2"/>', KP({ on: 1, now: ['1@feed', '7@network'], wait: '@second' })) + part(k.label(644, 290, 'Feed-forward network'), KP({ on: 1, now: ['1@feed'], wait: '@feed' }));
    // the row in, and its way past the network
    s += b.tx(96, y, 'declined', { on: 0 }, B) + q8(214, y, V8, { on: 0 }, ['3@eight']) + h.ar('M352,' + y + ' H378', [390, y], { on: 1, wait: '@feed' }) + b.tx(278, y + 50, '8 numbers', { on: 3, wait: '@eight' }, { a: 'middle', c: 'k' });
    s += b.box(444, y, 100, 'Table 1', { on: 1, now: ['4@table'], wait: '@feed' }, 72) + h.ar('M498,' + y + ' H508', [520, y], { on: 1, wait: '@feed' }) + h.ar('M764,' + y + ' H776', [788, y], { on: 1, wait: '@feed' }) + b.box(844, y, 104, 'Table 2', { on: 1, now: ['6@table'], wait: '@feed' }, 72);
    // the sixteen numbers: first a question in each field, then a number, then the zero rule
    V16.forEach(function (v, i) { var x = 526 + (i % 8) * 29, yy = y - 30 + (i >> 3) * 31, f = function (s0, c, ink) { return '<rect x="' + x + '" y="' + yy + '" width="27" height="28" rx="6" fill="' + c + '"/>' + text(x + 13.5, yy + 21.5, s0, { a: 'middle', s: 'font-size:20px;font-weight:650' + (ink ? ';fill:' + ink : '') }); }; s += part('<g>' + f('?', '#DCE5F4') + '</g>', KP({ on: 1, off: '4@sixteen', now: [], wait: L(1, '@feed') + 200 + i * 25 })) + part(f(n.f(v), v > 0 ? C.blue : v ? '#D3DAE6' : C.pale, v > 0 ? '#fff' : v ? 0 : C.grey), KP({ on: 4, off: v < 0 ? '5@below' : 99, wait: L(4, '@sixteen') + i * 40 })) + (v < 0 ? part(f(0, C.pale, C.grey), KP({ on: 5, wait: '@below' })) : ''); });
    s += b.tx(642, y + 58, '16 numbers', { on: 3, wait: '@sixteen' }, { a: 'middle', c: 'k' }) + part('<rect class="own" x="519" y="' + (y - 37) + '" width="246" height="74" rx="12" fill="none" stroke="#4680DB" stroke-width="4"/>', KP({ on: 2, off: 3, wait: '@many' }));
    s += h.ar('M900,' + y + ' H932', [944, y], { on: 3, wait: '@then' }) + q8(950, y, O8, { on: 3, wait: '@then' }, ['6@eight']) + b.tx(1014, y + 50, '8 numbers', { on: 3, wait: L(3, '@then') + 200 }, { a: 'middle', c: 'k' }) + h.ar('M1084,' + y + ' H1098', [1110, y], { on: 6, wait: '@add' }) + b.plus(1134, y, { on: 6, now: ['6@add'], wait: '@add' });
    s += h.ar('M278,' + (y + 72) + ' V318 C278,342 278,342 302,342 H1110 C1134,342 1134,342 1134,318 V' + (y + 34), [1134, y + 22], { on: 6, wait: '@row' }, C.green, { a: -90, w: 4 }) + b.tx(960, 322, 'the row', { on: 6, wait: '@row' }, { c: 'k' });
    // the other tokens
    s += ['card', 'was'].map(function (q, i) { return b.tx(96, 412 + i * 84, q, { on: 0 }, B) + q8(214, 412 + i * 84, i ? [0, 1, 0, 1, 0, 0, 2, 0] : [2, 0, 1, 0, 0, 1, 0, 1], { on: 0 }); }).join('') + h.ltag('Each token alone', 96, 566, { on: 3, now: ['3@alone'], wait: '@alone' });
    // the rule as a small graph, and the two parts
    var gr = function (x, y, d) { return part('<path d="M' + (x - 34) + ',' + y + ' H' + (x + 34) + ' M' + x + ',' + (y + 14) + ' V' + (y - 36) + '" stroke="#9AA5BA" stroke-width="1.6" fill="none"/><path class="own" d="' + d + '" stroke="' + C.blue + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>', KP({ on: 5, wait: '@rule' })); };
    s += u.duo(400, 376, 380, 'Many questions at once', 'Each one looks for its facts', { on: 2, now: ['2@questions', '4@facts'], wait: '@many' }, C.blue, 0, { on: 2, wait: '@questions' });
    s += u.duo(804, 376, 380, 'Zero rule', 'Below zero: 0', { on: 5, now: ['5@rule'], wait: '@rule' }, C.navy, 0, { on: 5, wait: '@below' }) + gr(1126, 432, 'M1092,432 H1126 L1156,402');
    s += u.duo(400, 490, 380, 'Attention', 'Facts from other tokens', { on: 7, now: ['7@attention'], wait: '@attention' }, C.teal, 0, { on: 7, wait: '@facts' }) + u.duo(804, 490, 380, 'Feed-forward network', 'New facts from them', { on: 7, now: ['7@network'], wait: '@network' }, C.blue, 0, { on: 7, wait: '@new' });
    s += h.ltag('No person writes the questions: the training does', 96, 624, { on: 8, now: ['8@learns'], wait: '@no' }) + h.ltag('Llama: a softer zero rule', 804, 624, { on: 9, now: ['9@softer'], wait: '@llama' }) + part('<path class="own" d="M1108,630 h70" stroke="#9AA5BA" stroke-width="1.6"/><path class="own" d="M1110,627 C1124,630 1130,636 1143,630 C1152,626 1160,612 1172,598" stroke="' + C.blue + '" stroke-width="4.5" stroke-linecap="round" fill="none"/>', KP({ on: 9, wait: '@softer' }));
    return { s: s, dy: -6 };
  };

  // step 20: the size of the two parts in a real model
  S[20] = function () {
    var s = '', X = 96, u1 = 3.35, Y = [226, 372];
    s += b.sheet(X, 112, 380, 400, { on: 0, now: ['1@team'] }) + part('<g transform="translate(' + (X + 24) + ' 136)">' + k.rack(332, 150, '', 'Team server') + k.known('llm', 166, 94, 78) + '</g>', KP({ on: 0 })) + b.tx(X + 24, 330, 'Llama 3 8B', { on: 1, wait: '@llama' }, B) + b.tx(X + 24, 376, '8 billion parameters', { on: 1, now: ['1@parameters'], wait: '@eight' }) + b.tx(X + 24, 428, 'Parameter: a learned number', { on: 2, wait: '@numbers' }, { c: 'k' }) + b.tx(X + 24, 474, 'They fill the memory', { on: 2, wait: '@fill' }, B);
    s += b.sheet(500, 112, 684, 400, { on: 0, now: [] }) + b.tx(524, 150, 'Parameters in each block', { on: 0 }, B) + b.tx(1160, 150, 'One of 32 blocks', { on: 1, wait: '@model' }, { a: 'end', c: 'k' });
    s += [['Attention', 42, '42 million', 3, '@attention', '@forty', C.teal], ['Feed-forward network', 176, '176 million', 4, '@feed', '@one', C.blue]].map(function (q, i) { var W = q[1] * u1; return b.tx(524, Y[i], q[0], { on: i ? 0 : 0 }, B) + part('<rect x="524" y="' + (Y[i] + 26) + '" width="' + 176 * u1 + '" height="54" rx="9" fill="#EEF0F4"/>', KP({ on: 0 })) + part('<rect class="hl" x="518" y="' + (Y[i] + 20) + '" width="' + (W + 12) + '" height="66" rx="14"/><rect x="524" y="' + (Y[i] + 26) + '" width="' + W + '" height="54" rx="9" fill="' + q[6] + '"/>' + (i ? text(524 + W / 2, Y[i] + 62, q[2], { a: 'middle', s: bold + ';fill:#fff' }) : text(524 + W + 18, Y[i] + 62, q[2], B)), KP({ on: q[3], now: [q[3] + q[4]], wait: q[5] })); }).join('');
    s += h.ltag('4 times as many', 524, 562, { on: 4, now: ['4@four'], wait: '@four' });
    return { s: s, dy: 20 };
  };
})();

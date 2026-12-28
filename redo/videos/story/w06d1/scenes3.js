/* Steps 6 to 10: one point for each word, a weight by division, what is still wrong, the count of the divisions, the real weights */
(function () {
  var k = KIT, S = k.S, t = k.w6, h = k.z, n = k.nums, C = n.C, W = k.wc, part = k.part, text = k.text, KP = h.KP, B = h.B, bold = h.bold, L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); };
  var WORDS = ['payment', 'bank', 'R03'], mixo = function (a, b) { return Object.assign({}, a, b); };

  // step 6: one point for each word
  S[6] = function () {
    var s = '', T = k.two('Points of a word', { on: 3, wait: L(3, '@words') }, { on: 3, wait: 0 }), up = { on: 1, off: 3 }, u = function (o) { return mixo(up, o); };
    s += h.txt(96, 134, 'The question, word by word', { on: 0, off: 3 }, B) + ['my', 'payment', 'came', 'back', 'R03'].map(function (q, i) { var w = [58, 122, 82, 78, 74], x = 96 + w.slice(0, i).reduce(function (a, b) { return a + b + 10; }, 0); return part('<rect class="hl" x="' + (x - 5) + '" y="151" width="' + (w[i] + 10) + '" height="54" rx="14"/><rect class="sheet" x="' + x + '" y="156" width="' + w[i] + '" height="44" rx="12"/>' + text(x + w[i] / 2, 186, q, { a: 'middle', s: 'font-weight:600' }), KP(u({ now: ['1@word'], wait: L(1, '@word') + i * 160 }))); }).join('');
    s += h.ar('M312,216 V276', [312, 288], u({ wait: '@looks' }), k.NAVY, { a: 90 }) + t.CODES.slice(0, 12).map(function (c, i) { return part('<g transform="translate(' + (132 + i * 92) + ' 354) scale(1.25)">' + t.chip(0, 0, c) + '</g>', KP(u({ wait: L(1, '@looks') + i * 60 }))); }).join('') + part('<g id="fr6"><rect class="own" x="90" y="300" width="84" height="108" rx="13" fill="none" stroke="#4680DB" stroke-width="4"/></g>', KP(u({ off: 2, wait: '@looks' })));
    s += h.ltag('1 word found', 96, 474, { on: 2, off: 3, now: ['2@point'], wait: '@one' }) + h.txt(292, 482, '=', { on: 2, off: 3, wait: '@point' }, { a: 'middle', s: bold + ';font-size:26px' }) + part(n.chip(320, 474, 64, 1, C.blue, 44) + text(400, 482, 'point', B), KP({ on: 2, off: 3, wait: '@point' }));
    s += T.base([[], ['4@right'], ['5@another']]) + T.head(4, { on: 3, wait: '@example' });
    WORDS.forEach(function (w, c) { var q = '@' + w.toLowerCase(); s += T.head(c + 1, { on: 3, wait: q }) + T.chip(0, c + 1, 1, { on: 3, now: ['7@each'], wait: L(3, q) + 250 }); });
    [[4, 1, [0, 1, 1], ['@words', '@bank', '@r03']], [5, 2, [1, 1, 0], ['@payment', '@bank', '@gets']]].forEach(function (r) { r[2].forEach(function (v, c) { s += T.chip(r[1], c + 1, v, { on: r[0], wait: r[3][c] }); }); s += T.ask(r[1], 4, { on: 3, off: r[0] + '@two', wait: '@example' }) + T.chip(r[1], 4, 2, { on: r[0], now: [r[0] + '@two', '6@equal'], wait: L(r[0], '@two') + 40 }); });
    s += h.txt(96, 448, 'The right text', { on: 4, wait: '@gets' }, B) + n.eq(290, 440, [{ v: 1, c: W.bank, o: { on: 4, wait: '@gets' } }, '+', { v: 1, c: W.R03, o: { on: 4, wait: L(4, '@gets') + 150 } }, '=', { v: 2, big: 1, o: { on: 4, now: ['4@two'], wait: '@two' } }]);
    s += h.txt(96, 508, 'Another text', { on: 5, wait: '@gets' }, B) + n.eq(290, 500, [{ v: 1, c: W.payment, o: { on: 5, wait: '@gets' } }, '+', { v: 1, c: W.bank, o: { on: 5, wait: L(5, '@gets') + 150 } }, '=', { v: 2, big: 1, o: { on: 5, now: ['5@two'], wait: '@two' } }]);
    s += h.ltag('Equal: 2 and 2', 680, 470, { on: 6, now: ['6@equal'], wait: '@equal' }) + T.ring(1, 3, { on: 6, off: 7, wait: '@only' }) + h.ltag('Only here: R03', 900, 470, { on: 6, now: ['6@r03'], wait: '@r03' });
    s += h.ltag('Each word counts the same', 96, 576, { on: 7, now: ['7@same'], wait: '@each' });
    return { s: s, go: { 1: function (mv) { var a = L(1, '@looks', 200), K = [[0, [0, 0], 1], [a, [0, 0], 1]], i; for (i = 1; i < 12; i++) K.push([a + i * 170, [i * 92, 0], 1]); k.fly('fr6', mv, K); } } };
  };

  // step 7: the weight of a word: 20 divided by the texts with this word
  S[7] = function () {
    var s = '', PAY = [1, 5, 7, 9, 10, 15, 17, 18], x = function (i) { return 96 + i * 54.6; }, T = n.table({ x: 96, y: 226, w: 1088, head: 54, rh: 54, rows: ['R03', 'payment', 'bank'], cols: [{ t: 'Word', x: 24, a: 'start' }, { t: 'Texts with it', x: 210, w: 84 }, { t: 'Still possible', x: 370, w: 230 }, { t: '20 ÷ texts with the word', x: 690, w: 300 }] });
    var card = function (i, c, o) { return part('<rect ' + (c ? 'class="own" ' : 'class="sheet" ') + 'x="' + x(i) + '" y="122" width="50" height="72" rx="8"' + (c ? ' fill="' + c + '"' : '') + '/>' + text(x(i) + 25, 166, t.CODES[i], { a: 'middle', s: 'font-size:20px;' + bold + (c ? ';fill:#fff' : '') }), KP(o)); }, ALL = t.CODES.map(function (_, i) { return i; });
    s += ALL.map(function (i) { return card(i, 0, { on: 0 }); }).join('');
    [[ALL, C.grey, 2, 3, '@twenty', 25], [PAY, C.ochre, 3, 4, '@eight', 60], [[2], C.teal, 4, 9, '@one', 0], [PAY, C.ochre, 9, 10, '@eight', 0], [ALL, C.grey, 10, 99, '@twenty#2', 0]].forEach(function (q) { s += q[0].map(function (i, j) { return card(i, q[1], { on: q[2], off: q[3], wait: L(q[2], q[4]) + j * q[5] }); }).join(''); });
    s += T.sheet({ on: 1, wait: '@word' }) + T.names({ on: 1, wait: '@word' }, [['4@code', '8@r03'], ['3@payment', '9@payment'], ['2@bank', '10@bank']]) + T.head(0, { on: 1, wait: '@word' }) + T.head(1, { on: 2, wait: '@bank' }) + T.head(2, { on: 2, wait: '@possible' }) + T.head(3, { on: 6, now: ['6@divided'], wait: '@divided' });
    [[0, 4, 1, 'Only 1: found', '@one', '@finds', 8, 20, '@twenty', '@one', '@twenty#2'], [1, 3, 8, 'Eight', '@eight', '@possible', 9, 2.5, '@twenty', '@eight', '@two'], [2, 2, 20, 'All 20: no help', '@twenty', '@possible', 10, 1, '@twenty', '@twenty#2', '@one']].forEach(function (r) {
      var c = W[['R03', 'payment', 'bank'][r[0]]], y = T.Y(r[0]), o = r[6];
      s += part(n.chip(T.X(1), y, 84, r[2], c), KP({ on: r[1], now: [r[1] + r[4], o + r[9]], wait: r[4] })) + T.put(r[0], 2, r[3], { on: r[1], wait: r[5] });
      s += T.ask(r[0], 3, { on: 6, off: o + r[8], wait: L(6, '@divided') + 100 }) + n.eq(T.X(3) - 40, y, [{ v: 20, w: 72, o: { on: o, wait: L(o, r[8]) + 60 } }, '÷', { v: r[2], w: 72, c: c, o: { on: o, now: [o + r[9]], wait: L(o, r[9]) + (r[0] === 2 ? 60 : 0) } }, '=', { v: r[7], w: 84, big: 1, o: { on: o, now: [o + r[10]], wait: r[10] } }]);
    });
    s += h.ltag('Fewer texts: more weight', 96, 500, { on: 5, now: ['5@more', '5@fewer'], wait: '@weigh' });
    [[2, 10, 96, '@two'], [4, 5, 560, '@give']].forEach(function (q) { s += h.txt(q[2], 568, q[0] + ' texts', { on: 7, wait: q[3] }, B) + n.eq(q[2] + 104, 560, [{ v: 20, w: 64, o: { on: 7, wait: L(7, q[3]) + 60 } }, '÷', { v: q[0], w: 60, c: C.navy, o: { on: 7, wait: L(7, q[3]) + 60 } }, '=', { v: q[1], w: 76, big: 1, o: { on: 7, now: ['7@half'], wait: L(7, q[3]) + 260 } }]); });
    s += h.note(560, 508, 'The count 8 is real. Which 8 cards: an example', { on: 3, wait: '@eight' });
    s += h.ltag('Two times the texts, half the weight', 96, 622, { on: 7, now: ['7@half'], wait: '@half' });
    return { s: s };
  };

  // step 8: the sums with these weights, and two faults
  S[8] = function () {
    var s = '', T = k.two('Weight of a word', { on: 0 }, { on: 0 }), bar = 470;
    s += T.colhl(2, ['4@bank']) + T.base([[], ['1@right'], ['2@other']]) + [1, 2, 3, 4].map(function (c) { return T.head(c, { on: 0 }); }).join('') + [2.5, 1, 20].map(function (v, c) { return T.chip(0, c + 1, v, { on: 0, now: c === 1 ? ['4@one'] : [] }); }).join('');
    s += T.chip(1, 3, 20, { on: 1, wait: '@twenty' }) + T.chip(1, 2, 1, { on: 1, now: ['4@one'], wait: '@one' }) + T.chip(1, 1, 0, { on: 1, wait: '@right' }) + T.chip(2, 1, 2.5, { on: 2, wait: '@two' }) + T.chip(2, 2, 1, { on: 2, now: ['4@one'], wait: '@one' }) + T.chip(2, 3, 0, { on: 2, wait: '@other' });
    s += T.ask(1, 4, { on: 0, off: '1@twenty#2' }) + T.chip(1, 4, 21, { on: 1, now: ['3@wins'], wait: L(1, '@twenty#2') + 40 }) + T.ask(2, 4, { on: 0, off: '2@three' }) + T.chip(2, 4, 3.5, { on: 2, wait: L(2, '@three') + 40 });
    s += h.txt(96, 442, 'The right text', { on: 1, wait: '@twenty' }, B) + n.eq(270, 434, [{ v: 20, w: 62, c: W.R03, o: { on: 1, wait: '@twenty' } }, '+', { v: 1, w: 44, c: W.bank, o: { on: 1, wait: '@one' } }, '=', { v: 21, w: 66, big: 1, o: { on: 1, now: ['1@twenty#2'], wait: '@twenty#2' } }]);
    s += h.txt(96, 498, 'Another text', { on: 2, wait: '@two' }, B) + n.eq(270, 490, [{ v: 2.5, w: 62, c: W.payment, o: { on: 2, wait: '@two' } }, '+', { v: 1, w: 44, c: W.bank, o: { on: 2, wait: '@one' } }, '=', { v: 3.5, w: 66, big: 1, o: { on: 2, now: ['2@three'], wait: '@three' } }]);
    s += h.ltag('bank: 1 in both texts', 590, 434, { on: 4, now: ['4@bank'], wait: '@bank' }) + h.ltag('It must give 0', 880, 434, { on: 4, off: 7, now: ['4@zero'], wait: '@must' });
    s += h.txt(96, 568, 'R03: 1 of 20 texts', { on: 5, wait: '@million' }) + part(n.bar(bar, 560, 700, .008, W.R03, 30) + text(bar + 24, 568, '20 points', B), KP({ on: 5, wait: '@million' }));
    s += h.txt(96, 620, 'A word in 1 of 1,000,000 texts', { on: 5, wait: '@word' }) + part('<rect class="hl" x="' + (bar - 6) + '" y="591" width="726" height="42" rx="10"/><rect x="' + bar + '" y="597" width="714" height="30" rx="6" fill="' + C.clay + '"/><path class="own" d="M1096,592 l-12,40 M1112,592 l-12,40" stroke="#fff" stroke-width="7"/>' + text(bar + 20, 620, '1,000,000 points', { s: bold + ';fill:#fff' }) + text(bar + 420, 620, 'This bar is cut', { s: 'fill:#fff' }), KP({ on: 5, now: ['5@million#2'], wait: '@gets' }));
    s += h.ltag('This one word decides alone', 590, 490, { on: 6, now: ['6@decides'], wait: '@one' }) + h.ltag('Common word: to 0', 940, 434, { on: 7, now: ['7@common'], wait: '@common' }) + h.ltag('Rare word: smaller', 940, 490, { on: 7, now: ['7@rare'], wait: '@rare' });
    return { s: s };
  };

  // step 9: how many times can you divide by 2.7: the logarithm
  S[9] = function () {
    var s = '', X = [96, 386, 676, 966], CW = 150, Y = 206, one = '1 of 1,000,000 texts', T = n.table({ x: 96, y: 278, w: 1088, head: 52, rh: 52, rows: ['R03', 'payment', 'bank', one], cols: [{ t: 'Word', x: 24, a: 'start' }, { t: 'The number', x: 300, w: 140 }, { t: 'Divisions', x: 490, w: 96 }, { t: 'By 2', x: 730, w: 96 }, { t: 'By 10', x: 890, w: 96 }] }), COL = [C.teal, C.ochre, C.grey, C.navy];
    var big = function (i, v, c, o) { return part('<rect class="hl" x="' + (X[i] - 6) + '" y="' + (Y - 34) + '" width="' + (CW + 12) + '" height="68" rx="15"/>' + '<rect x="' + X[i] + '" y="' + (Y - 28) + '" width="' + CW + '" height="56" rx="11" fill="' + c + '"/>' + text(X[i] + CW / 2, Y + 9.6, v, { a: 'middle', s: bold + ';font-size:27px;fill:#fff' }), KP(o)); };
    var step = function (i, o, tx, m) { var a = X[i] + CW + 14, b = X[i + 1] - 14; return h.ar('M' + a + ',' + Y + ' H' + (b - 12), [b, Y], o) + part(text((a + b) / 2, Y + 34, tx || '÷ 2.7', { a: 'middle', s: bold }), KP(o)) + (m ? h.num((a + b) / 2, Y - 26, m, Object.assign({}, o, { cls: 'keep' })) : ''); };
    s += T.sheet({ on: 0 }) + T.names(function (r) { return r < 3 ? { on: 0 } : { on: 9, wait: '@word' }; }, [['3@r03', '5@r03'], ['8@payment'], ['6@bank'], ['9@word']]) + T.head(0, { on: 0 }) + T.head(1, { on: 0, now: ['1@number'] }) + T.head(2, { on: 1, now: ['1@divisions'], wait: '@count' });
    [[20, 3, '5@three#2'], [2.5, 0.9, '8@zero'], [1, 0, '7@zero#2'], ['1,000,000', 14, '9@fourteen']].forEach(function (q, r) {
      var a = q[2].split('@'), on = +a[0], w = '@' + a[1], w0 = r === 2 ? '@zero#2' : w;
      s += part(n.chip(T.X(1), T.Y(r), 140, q[0], COL[r]), KP(r < 3 ? { on: 0, now: ['1@number'] } : { on: 9, wait: '@million' })) + T.ask(r, 2, r < 3 ? { on: 1, off: q[2], wait: '@count' } : { on: 9, off: q[2], wait: '@million' }) + part('<rect class="hl" x="' + (T.X(2) - 6) + '" y="' + (T.Y(r) - 25) + '" width="108" height="50" rx="12"/>' + n.chip(T.X(2), T.Y(r), 96, q[1], COL[r]), KP({ on: on, now: [q[2]], wait: L(on, w0) + 40 }));
      s += part(n.bar(T.X(3), T.Y(r), 334, q[1] / 14, COL[r], 26), KP({ on: on, off: 11, wait: L(on, w0) + 200 }));
    });
    s += h.ltag('Count the divisions', 96, 144, { on: 1, off: 2, now: ['1@count'], wait: '@count' }) + h.ltag('How many times ÷ 2.7, until 1 is left?', 96, 134, { on: 2, now: ['2@many', '6@many'], wait: '@many' });
    var end = '<rect class="own" x="' + X[3] + '" y="' + (Y - 28) + '" width="' + CW + '" height="56" rx="11" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(X[3] + CW / 2, Y + 9.6, '1', { a: 'middle', s: bold + ';font-size:27px' });
    s += part(end, KP({ on: 2, off: '4@one', wait: '@one' }));
    // R03
    s += big(0, 20, C.teal, { on: 3, off: 6, now: ['3@twenty'], wait: '@r03' }) + step(0, { on: 3, off: 6, now: ['5@divided'], wait: '@divided' }, 0, 1) + big(1, 7.4, C.teal, { on: 3, off: 6, now: ['3@seven#2'], wait: '@seven#2' });
    s += step(1, { on: 4, off: 6, now: ['5@divided'], wait: '@divide' }, 0, 2) + big(2, 2.7, C.teal, { on: 4, off: 6, now: ['4@two'], wait: '@two' }) + step(2, { on: 4, off: 6, now: ['5@divided'], wait: '@divide#2' }, 0, 3) + big(3, 1, C.teal, { on: 4, off: 6, now: ['4@one'], wait: L(4, '@one') + 60 });
    // bank
    s += big(0, 1, C.grey, { on: 6, off: 8, now: ['6@one'], wait: '@already' }) + h.txt(262, Y + 8, 'It is already 1', { on: 6, off: 8, wait: L(6, '@already') + 100 }, B) + part('<rect class="own" x="470" y="' + (Y - 24) + '" width="96" height="48" rx="11" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(518, Y + 9, '?', { a: 'middle', s: bold }), KP({ on: 6, off: '7@zero', wait: '@many' })) + part(n.chip(470, Y, 96, 0, C.grey, 48), KP({ on: 7, off: 8, now: ['7@zero'], wait: L(7, '@zero') + 40 })) + h.txt(584, Y + 8, 'divisions', { on: 6, off: 8, wait: '@many' });
    // payment
    s += big(0, 2.5, C.ochre, { on: 8, off: 9, now: ['8@two'], wait: 0 }) + step(0, { on: 8, off: 9, wait: '@full' }) + big(1, 0.93, C.ochre, { on: 8, off: 9, wait: L(8, '@full') + 260 }) + h.txt(554, Y + 8, 'A little below 1: not a full division', { on: 8, off: 9, wait: '@division' }, B);
    // a million
    s += big(0, '1,000,000', C.navy, { on: 9, now: ['9@million'], wait: '@million' }) + step(0, { on: 9, wait: '@gets' }) + part(text(X[1] + CW / 2, Y + 9, '. . .', { a: 'middle', s: bold + ';font-size:27px' }), KP({ on: 9, wait: L(9, '@gets') + 150 })) + step(1, { on: 9, wait: L(9, '@gets') + 200 }) + big(2, 1, C.navy, { on: 9, wait: L(9, '@gets') + 400 }) + h.txt(844, Y + 8, 'about 14 divisions', { on: 9, now: ['9@fourteen'], wait: '@fourteen' }, B);
    s += h.ltag('This count: the logarithm', 96, 600, { on: 10, now: ['10@logarithm'], wait: '@logarithm' });
    s += [3, 4].map(function (c, j) { var V = [[4.3, 1.3, 0, 20], [1.3, .4, 0, 6]][j]; return T.head(c, { on: 11, wait: '@another' }) + V.map(function (v, r) { return part(n.chip(T.X(c), T.Y(r), 96, v, COL[r]), KP({ on: 11, wait: L(11, '@changes') + j * 200 + r * 60 })); }).join(''); }).join('') + h.ltag('Other weights, the same order', 690, 600, { on: 11, now: ['11@order'], wait: '@order' });
    return { s: s };
  };

  // step 10: the weights of BM25, the sums, and the place
  S[10] = function () {
    var s = '', T = k.two('The real formula', { on: 0 }, { on: 0 }), y = 434, o5 = { on: 0, off: 5 };
    s += T.colhl(4, ['5@sum']) + T.base([['1@formula'], ['6@right'], ['6@other']]) + [1, 2, 3, 4].map(function (c) { return T.head(c, { on: 0 }); }).join('') + h.txt(120, y + 8, 'Our count', o5, B) + [.9, 0, 3].map(function (v, c) { return part(n.chip(T.X(c + 1), y, 92, v, T.X(c + 1) && [C.ochre, C.grey, C.teal][c]), KP(o5)); }).join('');
    s += [[3, 2.6, 2, '@two'], [1, .9, 3, '@zero'], [2, .02, 4, '@almost']].map(function (q) { return T.ask(0, q[0], { on: 0, off: q[2] + q[3] }) + T.chip(0, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: L(q[2], q[3]) + 40 }) + [1, 2].map(function (r) { var has = q[0] === 2 || (r === 1 ? q[0] === 3 : q[0] === 1); return T.chip(r, q[0], has ? q[1] : 0, { on: q[2], wait: L(q[2], q[3]) + 300 }); }).join(''); }).join('');
    s += [1, 2].map(function (r) { var w = r === 1 ? '@two' : '@zero'; return T.ask(r, 4, { on: 0, off: '6' + w }) + T.chip(r, 4, r === 1 ? 2.6 : .9, { on: 6, now: ['6' + w], wait: L(6, w) + 40 }); }).join('');
    s += h.ltag('Score of a text = the sum of its weights', 96, y, { on: 5, now: ['5@sum'], wait: '@score' });
    s += [['R03', 2.6, 2, '@two', C.teal], ['payment', .9, 3, '@zero', C.ochre], ['bank', .02, 4, '@almost', C.grey]].map(function (q, i) { var y0 = 500 + i * 50; return part(text(120, y0 + 8.2, q[0], B) + n.bar(536, y0, 440 * q[1] / 2.6, 1, q[4], 32) + text(552 + 440 * q[1] / 2.6, y0 + 8.2, q[1] < .1 ? 'almost nothing' : q[1], B), KP({ on: q[2], off: 7, wait: L(q[2], q[3]) + 250 })); }).join('');
    s += k.z.duo(96, 474, 344, 'Repeated words', 'Each repeat counts less', { on: 7, now: ['7@repeated'], wait: '@repeated' }, '#8DA3C4') + k.z.duo(468, 474, 344, 'Long texts', 'A small correction', { on: 7, now: ['7@long'], wait: '@long' }, '#8DA3C4') + k.z.duo(840, 474, 344, 'BM25: it only counts', 'No model needed', { on: 8, now: ['8@bm25'], wait: '@name' });
    var pl = function (x, a, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="588" width="132" height="56" rx="13"/><rect class="sheet" x="' + x + '" y="594" width="120" height="44" rx="10"/>' + text(x + 60, 624, a, { a: 'middle', s: bold }), KP(o)); };
    s += h.txt(96, 624, 'The question of the customer', { on: 9, wait: '@question' }, B) + pl(450, '1. ?', 0, { on: 9, off: '10@text', wait: '@place' }) + pl(450, '1. R06', 0, { on: 10, now: ['10@text'], wait: L(10, '@text') + 40 }) + pl(590, '2. R03', 0, { on: 9, now: ['9@two'], wait: '@place' }) + h.ltag('R06 has other words of the question', 740, 616, { on: 10, now: ['10@words'], wait: '@other' });
    return { s: s };
  };
})();

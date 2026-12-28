/* Steps 6 to 10 and 12: three topics as numbers, why multiply, add the points, much or a little, numbers without a topic */
(function () {
  var k = KIT, S = k.S, w = k.work, e = k.e4, n = k.nums, C = n.C, KP = w.KP, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, bold = e.bold, B = e.B;
  var ROWS = ['Payment declined', 'Reset your password', 'My card got rejected'], TOP = ['Payment', 'Login', 'Food'], T = e.topics(3, ROWS), M = { a: 'middle', s: bold };

  // step 6: three questions about each text, and the answers as numbers
  S[6] = function () {
    var s = '', o1 = { on: 0, off: '2@start' }, t0 = { on: 2, wait: '@start' }, slot = function (i, t, y, o) { var x = 400 + i * 250; return part(t ? n.chip(x, y, 210, t, '#6B7B96', 52) : '<rect class="own" x="' + x + '" y="' + (y - 26) + '" width="210" height="52" rx="11" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + 105, y + 10, '?', { a: 'middle', s: bold + ';font-size:28px' }), KP(o)); };
    // from the shelf to the text: a place is a list of numbers
    s += part('<rect class="sheet" x="96" y="124" width="1088" height="214" rx="12"/><path class="rule" d="M120,231 H1160"/>' + text(124, 186, 'Baking powder', B), KP(o1)) + ['Aisle 4', 'Shelf 2', 'Meter 3'].map(function (q, i) { return slot(i, q, 178, o1); }).join('');
    s += part('<rect class="hl" x="106" y="240" width="1068" height="88" rx="10"/>' + text(124, 293, 'A text', B), KP({ on: 1, off: '2@start', now: ['1@text'], wait: '@texts' })) + [0, 1, 2].map(function (i) { return slot(i, '', 285, { on: 1, off: '2@start', wait: L(1, '@list', 0) + i * 160 }); }).join('') + w.ltag('A place = a list of numbers', 96, 388, { on: 1, off: '2@start', now: ['1@list'], wait: '@list' });
    // the table
    s += T.base(t0, [['4@page', '8@numbers'], ['5@page'], ['6@question', '7@it', '8@numbers']]) + T.head(0, t0) + T.head(1, { on: 2, wait: '@payment' }) + T.head(2, { on: 2, wait: '@login' }) + T.head(3, { on: 2, wait: '@food' });
    s += [0, 1].map(function (r) { return [1, 2, 3].map(function (c) { return T.ask(r, c, { on: 3, wait: L(3, '@ask', 0) + r * 100 + c * 90, off: r ? ['5@zero', '5@one', '5@zero#2'][c - 1] : ['4@one', '4@zero', '4@zero#2'][c - 1] }); }).join(''); }).join('');
    s += T.row(0, [1, 0, 0], function (i) { return { on: 4, wait: ['@one', '@zero', '@zero#2'][i] }; }) + T.row(1, [0, 1, 0], function (i) { return { on: 5, wait: ['@zero', '@one', '@zero#2'][i] }; });
    s += [1, 2, 3].map(function (c) { return T.ask(2, c, { on: 6, wait: L(6, '@what', 0) + c * 90, off: ['7@one', '7@zero', '7@zero#2'][c - 1] }); }).join('') + T.row(2, [1, 0, 0], function (i) { return { on: 7, wait: ['@one', '@zero', '@zero#2'][i] }; });
    // the question behind each number, at the right
    s += w.paper(896, 112, 288, 270, 'Is the text about ...', NAVY, { on: 2, wait: '@topics' }) + TOP.map(function (q, i) { return part(text(920, T.Y(i) + 12, q), KP({ on: 2, wait: ['@payment', '@login', '@food'][i] })); }).join('');
    var say = function (r, vals, on, at, off) { return vals.map(function (v, i) { return part('<rect class="hl" x="1078" y="' + (T.Y(i) - 18) + '" width="92" height="44" rx="10"/>' + text(1124, T.Y(i) + 12, v ? 'yes' : 'no', { a: 'middle', s: v ? bold : 'fill:#5E6B85' }), KP({ on: on, off: off, now: v ? [on + at] : [], wait: L(on, at, 0) + (v ? 0 : 420) })); }).join(''); };
    s += part([0, 1, 2].map(function (i) { return text(1124, T.Y(i) + 12, '?', M); }).join(''), KP({ on: 3, off: '4@about', wait: '@ask' })) + say(0, [1, 0, 0], 4, '@about', 5) + say(1, [0, 1, 0], 5, '@about', 6) + part([0, 1, 2].map(function (i) { return text(1124, T.Y(i) + 12, '?', M); }).join(''), KP({ on: 6, off: '7@about', wait: '@what' })) + say(2, [1, 0, 0], 7, '@about');
    s += part(n.chip(96, 436, 90, 1, NAVY, 48) + text(204, 445, '= yes', B), KP({ on: 3, now: [], wait: '@one' })) + part(n.chip(326, 436, 90, 0, '#5E6B85', 48) + text(434, 445, '= no', B), KP({ on: 3, wait: '@zero' }));
    s += w.ltag('Other words', 96, 524, { on: 8, now: ['8@different'], wait: '@important' }) + w.ltag('The same numbers', 326, 524, { on: 8, now: ['8@same'], wait: '@numbers' });
    return { s: s };
  };

  // step 7: why multiply. One topic of two texts: a sum, a product
  S[7] = function () {
    var s = '', Q = { on: 0, off: '2@two' }, P = { on: 2, wait: '@two' }, R = [[1, 1, 'yes'], [1, 0, 'no'], [0, 0, 'no']], y = function (i) { return 226 + i * 74; }, X = [190, 326, 490, 720, 1010];
    s += T.base(Q, [['1@see'], [], ['1@see']]) + T.heads(Q) + T.colhl(1, ['2@one'], Q) + [[1, 0, 0], [0, 1, 0], [1, 0, 0]].map(function (v, r) { return T.row(r, v, Q); }).join('');
    s += T.ptsHead('Points', { on: 1, off: '2@two', wait: '@program' }) + T.ptsAsk(0, { on: 1, off: '2@two', wait: '@points' }) + T.ptsAsk(1, { on: 1, off: '2@two', wait: '@points' }) + w.ltag('A calculation that gives points for a match', 96, 436, { on: 1, off: '2@two', now: ['1@calculation'], wait: '@calculation' });
    // the pairs
    s += part('<rect class="sheet" x="96" y="112" width="1088" height="312" rx="12"/><path class="rule" d="M116,176 H1164"/>' + text(X[0], 152, 'Text 1', M) + text(X[1], 152, 'Text 2', M), KP(P)) + part(text(X[2], 152, 'A match?', M), KP({ on: 2, wait: '@match' })) + part(text(X[3], 152, 'Add', M), KP({ on: 3, wait: '@add' })) + part(text(X[4], 152, 'Multiply', M), KP({ on: 6, wait: '@multiply' }));
    var ad = [[3, '@one', '@two'], [4, '@one', '@one#2'], [5, '@sum', '@sum+500']], mu = [['@one', '@one#3'], ['@one#4', '@zero#2'], ['@zero#3', '@zero#5']], hl = [['2@both', '3@one', '7@both'], ['4@one'], ['8@zero']];
    R.forEach(function (q, i) { var v = y(i);
      s += part('<rect class="hl" x="108" y="' + (v - 32) + '" width="1064" height="64" rx="10"/>', KP(Object.assign({}, P, { now: hl[i] }))) + part(n.chip(X[0] - 40, v, 80, q[0], C.teal, 46) + n.chip(X[1] - 40, v, 80, q[1], C.teal, 46), KP({ on: 2, wait: L(2, '@two', 0) + 120 + i * 140 })) + part(text(X[2], v + 9, q[2], M), KP({ on: 2, wait: L(2, '@both', 0) + i * 200 }));
      s += e.ex(X[3] - 100, v, q[0] + ' + ' + q[1], q[0] + q[1], '', { on: ad[i][0], wait: ad[i][1] }, { on: ad[i][0], now: [], wait: ad[i][2] }, 104, 64) + e.ex(X[4] - 100, v, q[0] + ' × ' + q[1], q[0] * q[1], i ? '' : C.green, { on: 6, wait: mu[i][0] }, { on: 6, now: [], wait: mu[i][1] }, 104, 64); });
    s += part(n.chip(X[3] + 14, y(1), 64, 1, C.clay), KP({ on: 4, wait: '@pair' }));
    s += w.ltag('Only one topic: payment', 110, 466, { on: 2, off: '8@two', now: ['2@payment'], wait: '@two' }) + w.ltag('A point, but no match', 576, 466, { on: 4, now: ['4@not'], wait: '@point' }) + w.ltag('A sum is wrong here', 576, 524, { on: 5, now: ['5@wrong'], wait: '@wrong' });
    s += w.ltag('Only for one and one', 870, 466, { on: 7, now: ['7@point'], wait: '@point' }) + w.ltag('Not about food: no point', 870, 524, { on: 8, now: ['8@food'], wait: '@both' });
    return { s: s, dy: 10 };
  };

  // step 8: multiply at each topic, then add
  S[8] = function () {
    var s = T.base({ on: 0 }, [['6@page', '8@right'], ['3@page', '5@page'], ['3@question', '6@question']]) + T.heads({ on: 0 }) + [[1, 0, 0], [0, 1, 0], [1, 0, 0]].map(function (v, r) { return T.row(r, v, { on: 0 }); }).join('');
    s += T.rules(['1@multiply', '4@payment', '7@one'], ['1@add', '2@sum', '5@add', '7@sum'], '@multiply', '@add') + T.ptsHead('Points', { on: 1, wait: '@points' }) + T.ptsAsk(1, { on: 3, wait: '@passwords', off: '5@zero' }) + T.ptsAsk(0, { on: 6, wait: '@what', off: '7@one#4' });
    s += T.pair(1, 1, 4, '@payment', '4@login') + T.pair(1, 2, 4, '@login', '4@food') + T.pair(1, 3, 4, '@food', 5);
    s += T.prod(1, 1, 0, 0, 4, '@one', '@zero#2', 6) + T.prod(2, 0, 1, 0, 4, '@zero#3', '@zero#4', 6) + T.prod(3, 0, 0, 0, 4, '@zero#5', '@zero#7', 6) + T.sum(0, 5, '@add', '@zero', 6) + T.pts(1, 0, { on: 5, wait: '@so' }) + w.txt(T.bx + 72, 513, 'No match', { on: 5, off: 6, wait: '@not' }, B);
    s += T.pair(0, 1, 7, '@payment', '7@other') + T.prod(1, 1, 1, 1, 7, '@one', '@one#3') + T.prod(2, 0, 0, 0, 7, '@other', '@zero') + T.prod(3, 0, 0, 0, 7, '@topics', '@zero+150') + T.sum(1, 7, '@so', '@one#4') + e.open(T.bx, 504, { on: 6, wait: '@what', off: '7@one#4' }) + T.pts(0, 1, { on: 7, now: ['8@wins'], wait: '@one#4+300' }) + w.txt(T.bx + 72, 513, 'A match', { on: 7, wait: '@one#4+300' }, B);
    s += w.ltag('The right page wins', 96, 590, { on: 8, now: ['8@wins'], wait: '@right' }) + w.ltag('Dot product', 420, 590, { on: 9, now: ['9@dot'], wait: '@dot' }) + w.txt(588, 598.4, '= multiply, then add', { on: 9, wait: '@product' }, B);
    return { s: s };
  };

  var barAt = function (r, v, o, c) { return part(n.bar(T.bx + 66, T.Y(r), 150, v, c || NAVY, 22), KP(o)); };
  // step 9: numbers between 0 and 1
  S[9] = function () {
    var s = T.base({ on: 0 }, [['5@page', '10@page'], [], ['3@question', '4@it']]) + T.heads({ on: 0 }), old = { on: 0, off: '2@numbers' };
    s += [[1, 0, 0], [0, 1, 0], [1, 0, 0]].map(function (v, r) { return T.row(r, v, old); }).join('');
    // much and little as two bars
    s += [['Much about a topic', .9, '@much', 436], ['A little about a topic', .1, '@little', 500]].map(function (q, i) { return part('<rect class="hl" x="86" y="' + (q[3] - 28) + '" width="800" height="56" rx="12"/>' + text(96, q[3] + 8.4, q[0], B) + n.bar(426, q[3], 380, q[1], e.TOP[i].c, 30), KP({ on: 1, off: 5, now: ['1' + q[2]], wait: q[2] })) + part(text(860, q[3] + 8.4, n.f(q[1]), M), KP({ on: 2, off: 5, wait: '@numbers' })); }).join('') + part(text(426, 560, '0', M) + text(806, 560, '1', M) + '<path d="M426,532 v8 M806,532 v8 M426,536 H806" stroke="#8793AC" stroke-width="2"/>', KP({ on: 2, off: 5, wait: '@zero' })) + w.ltag('Chosen by hand, for this example', 96, 610, { on: 2, off: 5, now: ['2@hand'], wait: '@hand' });
    s += [0, 1, 2].map(function (r) { return [1, 2, 3].map(function (c) { return T.ask(r, c, { on: 2, wait: L(2, '@numbers', 0) + 260, off: r === 1 ? 99 : (r ? ['3@nine', '4@one', '6@zero#2'] : ['5@eight', '6@two', '6@zero#2'])[c - 1] }); }).join(''); }).join('');
    s += T.row(2, [.9, .1, 0], function (i) { return { on: [3, 4, 6][i], wait: ['@nine', '@one', '@zero#2'][i] }; }) + T.row(0, [.8, .2, 0], function (i) { return { on: [5, 6, 6][i], wait: ['@eight', '@two', '@zero#2'][i] }; });
    s += T.rules(['7@multiply', '8@multiply'], ['9@add'], 0, 0).replace(/data-on="0"/g, 'data-on="5"');
    s += T.pair(0, 1, 7, '@payment', 8) + T.pair(0, 2, 8, '@login', 9) + T.pair(0, 3, 9, '@food', '9@add') + T.prod(1, '0.9', '0.8', '0.72', 7, '@nine', '@seven') + T.prod(2, '0.1', '0.2', '0.02', 8, '@one', '@is') + T.prod(3, 0, 0, 0, 9, '@food', '@zero') + T.sum('0.74', 9, '@add', '@seven');
    s += e.open(T.bx, 504, { on: 7, wait: '@multiply', off: '9@seven' }) + T.ptsHead('Score', { on: 10, wait: '@score' }) + T.pts(0, '0.74', { on: 10, now: ['10@score'], wait: '@score' }) + barAt(0, .74, { on: 10, wait: '@score' });
    return { s: s };
  };

  // step 10: the page about passwords
  S[10] = function () {
    var s = T.base({ on: 0 }, [['8@right'], ['1@page', '6@score'], ['3@payment']]) + T.heads({ on: 0 }) + T.row(2, [.9, .1, 0], { on: 0 }) + T.row(0, [.8, .2, 0], { on: 0 });
    s += [1, 2, 3].map(function (c) { return T.ask(1, c, { on: 0, off: ['1@one', '1@nine', '2@one'][c - 1] }); }).join('') + T.row(1, [.1, .9, .1], function (i) { return { on: [1, 1, 2][i], wait: ['@one', '@nine', '@one'][i] }; });
    s += T.ptsHead('Score', { on: 0 }) + T.pts(0, '0.74', { on: 0, now: ['2@seven', '8@seven'] }) + barAt(0, .74, { on: 0 }) + T.ptsAsk(1, { on: 2, wait: '@score', off: '6@eight' }) + w.ltag('Higher or lower?', T.bx - 50, 414, { on: 2, off: 3, now: ['2@higher'], wait: '@higher' });
    s += T.rules(['3@nine', '4@one'], ['6@add'], 0, 0) + T.pair(1, 1, 3, '@payment', 4) + T.pair(1, 2, 4, '@login', 5) + T.pair(1, 3, 5, '@food', 6);
    s += T.prod(1, '0.9', '0.1', '0.09', 3, '@nine', '@only') + T.prod(2, '0.1', '0.9', '0.09', 4, '@one', '@same') + T.prod(3, 0, '0.1', 0, 5, '@zero', '@is') + T.sum('0.18', 6, '@add', '@eight') + T.pts(1, '0.18', { on: 6, now: ['8@eight'], wait: '@eight+300' }) + barAt(1, .18, { on: 6, wait: '@eight+300' }, '#A9B5CD');
    s += w.ltag('Many points only if both texts say much', 96, 590, { on: 7, now: ['7@both'], wait: '@only' }) + T.ring(0, 1, { on: 7, off: 8, wait: '@both' }) + T.ring(2, 1, { on: 7, off: 8, wait: '@both' }) + w.ltag('The right page wins', 640, 590, { on: 8, now: ['8@wins'], wait: '@right' });
    return { s: s };
  };

  // step 12: the list of a real model
  S[12] = function () {
    var s = '', X = 640, y = function (i) { return 208 + i * 52; }, V = ['0.047', '0.083', '−0.126'], i, d1 = '', d2 = '';
    s += w.paper(96, 112, 456, 272, 'Our list', NAVY, { on: 0 }) + TOP.map(function (q, r) { return part('<rect class="hl" x="108" y="' + (y(r) - 24) + '" width="432" height="48" rx="9"/>' + text(124, y(r) + 8.4, q), KP({ on: 0, now: ['1@topic'] })) + part(n.soft(414, y(r), 110, [.8, .2, 0][r], e.TOP[r].c, 1), KP({ on: 0 })); }).join('') + w.txt(124, 366, '3 topics, and we chose them', { on: 1, wait: '@chose' }, { c: 'k' });
    s += w.paper(X, 112, 544, 272, 'The list of a real model', NAVY, { on: 1, wait: '@number' }) + V.map(function (q, r) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y(r) - 24) + '" width="520" height="48" rx="9"/>' + n.chip(X + 400, y(r), 120, q, '#6B7B96'), KP({ on: 1, now: r === 2 ? ['3@below'] : [], wait: '@number' })) + part(text(X + 28, y(r) + 8.4, 'Topic: ?', B), KP({ on: 2, wait: L(2, '@nobody', 0) + r * 120 })); }).join('') + w.txt(X + 28, 366, '768 numbers', { on: 1, wait: '@number' }, { c: 'k' });
    s += w.ltag('No names for the numbers', 640, 424, { on: 2, off: 6, now: ['2@cannot'], wait: '@cannot' }) + w.txt(X + 196, y(2) + 8.4, 'Below zero', { on: 3, wait: '@below' }, B);
    // equal signs, different signs
    s += e.ex(96, 446, '−1 × −1', 1, C.blue, { on: 4, wait: '@minus' }, { on: 4, wait: '@one#3' }, 116, 64) + w.ltag('Equal signs: a point', 316, 446, { on: 4, now: ['4@equal'], wait: '@equal' }) + e.ex(96, 512, '1 × −1', '−1', '#8A6A62', { on: 5, wait: '@one' }, { on: 5, wait: '@one#3' }, 116, 64) + w.ltag('Different: a point less', 316, 512, { on: 5, now: ['5@different'], wait: '@different' });
    // the same calculation with 768 pairs
    for (i = 0; i < 48; i++) { d1 += 'M' + (762 + i * 8.6) + ',' + (446 - 5 - i * 37 % 11) + ' V' + (446 + 5 + i * 53 % 11) + ' '; d2 += 'M' + (762 + i * 8.6) + ',' + (504 - 5 - i * 29 % 11) + ' V' + (504 + 5 + i * 41 % 11) + ' '; }
    s += part('<rect class="hl" x="630" y="418" width="560" height="114" rx="14"/>' + text(X, 454, 'Question', B) + '<path class="own" d="' + d1 + '" stroke="' + C.blue + '" stroke-width="4" stroke-linecap="round"/>', KP({ on: 6, wait: '@program' })) + part(text(X, 512, 'Page', B) + '<path class="own" d="' + d2 + '" stroke="#6B7B96" stroke-width="4" stroke-linecap="round"/>', KP({ on: 6, wait: '@program+200' })) + part([0, 1, 2, 3, 4].map(function (j) { return text(796 + j * 84, 484, '×', { a: 'middle', s: bold + ';font-size:24px;fill:#4A5876' }); }).join(''), KP({ on: 6, wait: '@multiply' }));
    s += w.ar('M968,534 V558', [968, 570], { on: 6, wait: '@add' }, NAVY, { a: 90 }) + part('<rect class="hl" x="862" y="570" width="212" height="58" rx="14"/><rect class="sheet" x="868" y="576" width="200" height="46" rx="11"/>' + text(968, 608, 'One sum', M), KP({ on: 6, now: ['6@add'], wait: '@add' }));
    s += w.ltag('Our example: 3 pairs', 96, 600, { on: 7, now: ['7@three'], wait: '@more' }) + w.ltag('Model: 768 pairs', 400, 600, { on: 7, now: ['7@seven'], wait: '@seven' });
    return { s: s };
  };
})();

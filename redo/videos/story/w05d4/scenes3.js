/* Steps 3 to 5, 9 and 10: the texts as lists, the distance of the ladder and of the press by hand, why the search reads all, a line of 64 offers with small, long and three kinds of steps. labs/w05/graph_steps.py */
(function () {
  var k = KIT, S = k.S, w = k.work, t = k.g, e = k.v5, n = k.nums, C = n.C, KP = w.KP, part = k.part, text = k.text, L = k.when, B = e.B, M = e.M, NAVY = k.NAVY, eas = 'cubic-bezier(.4,0,.3,1)', TK = k.tokd;
  var Q = [0.8, 0.3, 0], LAD = [0.9, 0.1, 0], PRESS = [0.1, 0.9, 0.1];

  // step 3: three texts, their lists, and the known way to the score
  S[3] = function () {
    var s = '', T = n.table({ x: 96, y: 108, w: 790, head: 54, rh: 58, cols: [{ t: 'Text', x: 24 }].concat([0, 1, 2].map(function (i) { return { t: 'Place ' + (i + 1), x: 420 + i * 120, w: 100, c: e.PC[i] }; })), rows: ['Question: “Light wooden ladder”', 'Offer: wooden ladder', 'Offer: apple press'] }), c0 = { on: 0 };
    s += T.sheet(c0) + T.names(c0, [['1@question', '2@text'], ['1@offers', '2@text'], ['1@offers', '2@text']]) + T.head(0, c0) + [1, 2, 3].map(function (c) { return T.head(c, { on: 3, wait: '@three' }); }).join('') + part(text(96 + 590, 145, 'Its vector', M), KP({ on: 2, off: '3@three', wait: '@list' }));
    s += [0, 1, 2].map(function (r) { return part(e.strip(516, T.Y(r), 17, 16, r * 3), KP({ on: 2, off: '3@three', wait: L(2, '@list', 0) + r * 180 })) + [Q, LAD, PRESS][r].map(function (v, i) { return T.chip(r, i + 1, v, { on: 3, wait: L(3, '@three', 0) + 60 + (r * 3 + i) * 35 }); }).join(''); }).join('');
    s += part('<rect class="hl" x="974" y="138" width="124" height="124" rx="30"/>' + k.known('embedding', 1036, 200, 104) + k.label(1036, 292, 'Embedding model'), { on: 2, now: ['2@model'], wait: '@model' }) + w.ar('M966,200 H914', [900, 200], { on: 2, wait: '@turned' }, NAVY, { a: 180 });
    // the three texts as things
    var th = { on: 0, off: '4@score' };
    s += w.card(96, 382, 330, ['The question', '“Light wooden ladder”'], Object.assign({ now: ['1@question'] }, th)) + part('<rect class="hl" x="490" y="376" width="290" height="248" rx="18"/><rect class="sheet" x="496" y="382" width="278" height="236" rx="14"/>' + k.so.ladder(635, 474, 4.6) + text(635, 594, 'Wooden ladder', M), KP(Object.assign({ now: ['1@offers'] }, th))) + part('<rect class="hl" x="802" y="376" width="290" height="248" rx="18"/><rect class="sheet" x="808" y="382" width="278" height="236" rx="14"/>' + k.draw('ApplePress', 947, 532, 1.15) + text(947, 594, 'Apple press', M), KP(Object.assign({ now: ['1@offers'] }, th)));
    s += w.txt(96, 560, 'A real list: hundreds', { on: 3, off: '4@score', wait: '@hundreds' }, B) + w.txt(96, 596, 'Here: three', { on: 3, off: '4@score', wait: '@three' });
    s += w.txt(96, 408, 'The score of two lists', { on: 4, now: [], wait: '@score' }, B) + w.ltag('Lesson: Embeddings', 360, 400, { on: 4, now: ['4@embeddings'], wait: '@lesson' });
    [['1. Multiply at each place', 'Points only if both are high', '5@multiply', '5@high'], ['2. Add the points', 'All places in one number', '6@add', '6@points'], ['3. Divide by both lengths', 'A long text does not win', '6@divide', '6@win']].forEach(function (q, i) { s += t.duo(96 + i * 368, 446, 352, q[0], q[1], { on: +q[2][0], now: [q[2]], wait: q[2].slice(1) }, '#8DA3C4', 0, { on: +q[3][0], wait: q[3].slice(1) }); });
    // a small example of the first rule
    s += e.ex(96, 590, '1 × 1', 1, C.teal, { on: 5, wait: '@both' }, { on: 5, wait: '@both+300' }, 90, 54) + e.ex(280, 590, '1 × 0', 0, C.teal, { on: 5, wait: '@high' }, { on: 5, wait: '@high+300' }, 90, 54);
    return { s: s };
  };

  // the table of steps 4 and 5, always at the same place
  var T0 = function () { return e.lists({ y: 108, w: 1088, rows: ['Question', 'Wooden ladder', 'Apple press'], rh: 58, yE: 412, yR: 484 }); };
  var frame = function (T, hl) { return T.sheet({ on: 0 }) + T.names({ on: 0 }, hl) + [0, 1, 2, 3].map(function (c) { return T.head(c, { on: 0 }); }).join(''); };

  // step 4: the question and the wooden ladder
  S[4] = function () {
    var T = T0(), s = frame(T, [['1@question', '9@question'], ['2@ladder', '9@ladder'], []]);
    s += T.head(4, { on: 0 }) + T.head(5, { on: 7, wait: '@distance' }) + T.ask(1, 4, { on: 0, off: '6@nine' });
    s += T.row(0, Q, function (i) { return { on: 1, wait: ['@eight', '@three', '@zero#3'][i] }; }) + T.row(1, LAD, function (i) { return { on: 2, wait: ['@nine', '@one', '@zero#3'][i] }; });
    s += w.ltag('1. Multiply', 96, 412, { on: 0, now: ['3@times', '4@times', '5@gives'] }) + w.ltag('2. Add', 96, 484, { on: 0, now: ['5@add'] }) + w.ltag('3. Divide', 96, 556, { on: 0, now: ['6@divides'] });
    s += T.pair(1, 1, { on: 3, off: 4, wait: '@first' }) + T.pair(1, 2, { on: 4, off: 5, wait: '@second' }) + T.pair(1, 3, { on: 5, off: '5@add', wait: '@third' });
    s += T.prod(1, '0.8 × 0.9', 0.72, 3, '@times', '@seven') + T.prod(2, '0.3 × 0.1', 0.03, 4, '@times', '@three#2') + T.prod(3, '0 × 0', 0, 5, '@third', '@gives') + T.plus(5, '@add') + e.open(T.SX, T.yR, { on: 5, off: '5@seven', wait: '@add' }) + T.res('0.75', 5, '@seven');
    s += e.ex(260, 556, '0.75 ÷ both lengths', '0.97', e.SIM, { on: 6, wait: '@divides' }, { on: 6, wait: '@nine' }, 230, 80) + T.chip(1, 4, '0.97', { on: 6, wait: '@nine+300' });
    s += T.ring(1, 4, { on: 7, off: '7@distance', wait: '@high' }) + T.ask(1, 5, { on: 7, off: '8@three', wait: '@distance' }) + w.ltag('4. One minus the score', 96, 620, { on: 8, now: ['8@minus'], wait: '@one' }) + e.ex(330, 620, '1 − 0.97', '0.03', e.DIS, { on: 8, wait: '@minus' }, { on: 8, wait: '@three' }, 160, 80) + T.chip(1, 5, '0.03', { on: 8, wait: '@three+300' }) + T.bar(1, .03, { on: 8, wait: '@three+300' });
    s += w.ltag('Nearly the same numbers', 700, 556, { on: 9, now: ['9@same'], wait: '@nearly' }) + w.ltag('A small distance', 700, 620, { on: 9, now: ['9@small'], wait: '@small' });
    return { s: s };
  };

  // step 5: the apple press; then the query, and why it reads each row
  S[5] = function () {
    var T = T0(), s = frame(T, [['4@question'], [], ['1@press', '6@press']]), z = { on: 0, off: 7 }, ZZ = function (h) { return h.replace(/data-off="99"/g, 'data-off="7"'); };
    s += T.head(4, { on: 0 }) + T.head(5, { on: 0 }) + T.row(0, Q, { on: 0 }) + T.row(1, LAD, { on: 0 }) + T.chip(1, 4, '0.97', { on: 0 }) + T.chip(1, 5, '0.03', { on: 0 }) + T.bar(1, .03, { on: 0 }) + T.ask(2, 4, { on: 0, off: '5@four' }) + T.ask(2, 5, { on: 0, off: '5@five#2' });
    s += T.row(2, PRESS, function (i) { return { on: 1, wait: ['@one', '@nine', '@one#2'][i] }; });
    s += w.ltag('1. Multiply', 96, 412, Object.assign({ now: ['2@times', '3@times'] }, z)) + w.ltag('2. Add', 96, 484, Object.assign({ now: ['4@sum'] }, z)) + w.ltag('3. Divide', 96, 556, Object.assign({ now: ['5@division'] }, z)) + w.ltag('4. One minus the score', 96, 620, { on: 5, off: 7, now: ['5@distance'], wait: '@distance' });
    s += T.pair(2, 1, { on: 2, off: 3, wait: 0 }) + T.pair(2, 2, { on: 3, off: 4, wait: 0 }) + T.pair(2, 3, { on: 4, off: '4@sum', wait: '@zero' });
    s += ZZ(T.prod(1, '0.8 × 0.1', 0.08, 2, '@times', '@eight#2') + T.prod(2, '0.3 × 0.9', 0.27, 3, '@times', '@two') + T.prod(3, '0 × 0.1', 0, 4, '@zero', '@third') + T.plus(4, '@sum') + T.res('0.35', 4, '@three'));
    s += e.ex(260, 556, '0.35 ÷ both lengths', '0.45', e.SIM, { on: 5, off: 7, wait: '@division' }, { on: 5, off: 7, wait: '@four' }, 230, 80) + T.chip(2, 4, '0.45', { on: 5, wait: '@four+250' }) + e.ex(330, 620, '1 − 0.45', '0.55', e.DIS, { on: 5, off: 7, wait: '@distance' }, { on: 5, off: 7, wait: '@five#2' }, 160, 80) + T.chip(2, 5, '0.55', { on: 5, wait: '@five#2+250' }) + T.bar(2, .55, { on: 5, wait: '@five#2+250' });
    s += w.ltag('Very different numbers', 700, 556, { on: 6, off: 7, now: ['6@different'], wait: '@different' }) + w.ltag('A large distance', 700, 620, { on: 6, off: 7, now: ['6@large'], wait: '@large' });
    // the query, and the rows that it reads
    s += w.ide(96, 372, 540, 194, 'search.sql', { on: 7, now: ['7@query'], wait: 0 }) + [[TK.k('SELECT') + ' id ' + TK.k('FROM') + ' offers', 0, []], [TK.k('ORDER BY') + ' embedding &lt;=&gt; question', '@sorts', ['7@sorts']], [TK.k('LIMIT') + ' ' + TK.n('10'), '@ten', ['7@ten']]].map(function (l, i) { return w.src(108, 450 + i * 40, 516, i + 1, l[0], { on: 7, now: l[2], wait: l[1] }); }).join('');
    var X = 676, R = [['Row 1', '0.03'], ['Row 2', '0.55'], ['Row 3, 4, 5 …', ''], ['Row 300,000', '']], y = function (i) { return 399 + i * 47; };
    s += part('<rect class="sheet" x="' + X + '" y="370" width="508" height="198" rx="12"/>', KP({ on: 7, wait: '@rows' })) + R.map(function (q, i) { var rd = i < 2 ? '@reads' : '@read', b = i < 2 ? 8 : 9, at = L(b, rd, 0) + (i % 2) * 380; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y(i) - 22) + '" width="488" height="44" rx="8"/>' + text(X + 28, y(i) + 8.4, q[0], B), KP({ on: 7, now: i < 2 ? ['8@row'] : ['9@all'], wait: '@rows' })) + part('<rect class="own" x="' + (X + 396) + '" y="' + (y(i) - 18) + '" width="84" height="36" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(X + 438, y(i) + 8.4, '?', M), KP({ on: 7, off: b + (i % 2 ? rd + '+380' : rd), wait: '@distance' })) + part(text(X + 376, y(i) + 8.4, 'read', { a: 'end', c: 'k' }) + (q[1] ? n.chip(X + 396, y(i), 84, q[1], e.DIS, 36) : k.tick(X + 438, y(i))), KP({ on: b, wait: at })); }).join('');
    s += w.ltag('Exact search', 96, 614, { on: 10, now: ['10@exact'], wait: '@exact' }) + w.txt(300, 622.4, 'It is slow.', { on: 10, wait: '@slow' }, B) + w.ltag('It never misses', 490, 614, { on: 10, now: ['10@never'], wait: '@never' });
    return { s: s };
  };

  // the numbers of some offers under a line
  var nums = function (y, list, o) { return part(list.map(function (i) { return text(e.lx(i), y + 46, i, { a: 'middle', s: e.bold }); }).join(''), KP(o)); };
  var GREY = '#B4C1D9', BLUE = '#4B7BD0';

  // step 9: steps of one; then only long links
  S[9] = function () {
    var s = '', y = 246, a = L(4, '@sixty', 0), DX = e.lx(2) - e.lx(1), F = function (mv, keys) { k.fly('b9', mv, keys); }, at = function (i) { return [DX * (i - 1), 0]; }, bad = '#C0583F';
    s += e.cells(y, e.every(1).filter(function (i) { return i < 64; }), GREY, { on: 0 }) + e.cells(y, [64], C.green, { on: 0 }) + nums(y, [1, 64], { on: 2, wait: '@sixty' });
    s += part(e.every(1).slice(0, 63).map(function (i) { return '<path class="own" d="M' + (e.lx(i) + 1) + ',' + (y - 21) + ' q7.300,-13 14.600,0" stroke="#8DA3C4" stroke-width="2" fill="none"/>'; }).join(''), KP({ on: 1, off: '5@long', wait: '@small' }));
    s += w.txt(96, 142, 'Start', { on: 0, off: '5@long' }, B) + w.txt(1156, 142, 'The best offer', { on: 0 }, { a: 'end', s: e.bold }) + w.tag('Each one knows only the next one', 640, 134, { on: 2, off: '5@long', now: ['2@knows'], wait: '@knows' });
    s += e.ball('b9', 1, y, { on: 0 });
    // the two tries
    s += w.paper(96, 372, 532, 236, 'Try 1: small steps', NAVY, { on: 2, now: ['2@steps'], wait: 0 }) + w.txt(122, 480, 'Steps for 64 offers', { on: 2, wait: 0 }) + e.open(554, 472, { on: 3, off: '4@sixty', wait: '@how' }, 100) + part(n.chip(504, 472, 100, 63, bad, 44), KP({ on: 4, wait: '@sixty' })) + w.txt(122, 534, 'Steps for 1,000,000 offers', { on: 4, wait: '@million' }) + w.txt(604, 576, 'almost 1,000,000', { on: 4, wait: '@almost' }, { a: 'end', s: e.bold });
    s += w.paper(652, 372, 532, 236, 'Try 2: long links only', NAVY, { on: 5, now: ['5@long'], wait: '@long' }) + w.txt(678, 480, 'Each link goes over 16 places', { on: 5, wait: '@sixteen' }) + w.txt(678, 530, '3 steps: at offer 49', { on: 6, wait: '@forty+400' }) + w.ltag('Too far: past the end', 676, 570, { on: 7, now: ['7@too'], wait: '@far' });
    s += [[1, 17], [17, 33], [33, 49]].map(function (q, i) { return e.jump(q[0], q[1], y - 18, 58, BLUE, { on: 5, wait: L(5, '@each', 0) + i * 160 }); }).join('') + nums(y, [17, 33, 49], { on: 6, wait: '@go' });
    s += e.jump(49, 65, y - 18, 58, bad, { on: 7, wait: '@next' }, 1) + part('<path class="own" d="M' + (e.lx(65) + 13) + ',' + (y - 24) + ' v48" stroke="' + bad + '" stroke-width="4" stroke-linecap="round"/>', KP({ on: 7, wait: '@end' }));
    s += w.tag('Long links alone do not reach it', 362, 330, { on: 8, now: ['8@not'], wait: '@long' }) + w.tag('It needs both: long and short', 918, 330, { on: 8, now: ['8@both'], wait: '@both' });
    var st = function (i) { return function () { F(false, [[0, at(i), 1]]); }; };
    return { s: s, go: { 0: st(1), 1: st(1), 2: st(1), 3: st(1),
      4: function (mv) { F(mv, [[0, at(1), 1], [a, at(1), 1, 'steps(63,end)'], [a + 2600, at(64), 1]]); },
      5: function (mv) { var b = L(5, '@long', 0); F(mv, [[0, at(64), 1], [b, at(64), 1], [b + 200, at(64), 0], [b + 210, at(1), 0], [b + 420, at(1), 1]]); },
      6: function (mv) { var b = L(6, '@go', 0), ks = [[0, at(1), 1]]; [17, 33, 49].forEach(function (i, j) { var u = b + j * 620; ks.push([u, at([1, 17, 33][j]), 1, eas]); ks.push([u + 240, [(at([1, 17, 33][j])[0] + at(i)[0]) / 2, -44], 1, eas]); ks.push([u + 480, at(i), 1]); }); F(mv, ks); },
      7: st(49), 8: st(49) } };
  };

  // step 10: three rows of links, large steps first
  S[10] = function () {
    var s = '', Y = [166, 276, 386], N = [16, 4, 1], F = function (mv, keys) { k.fly('b10', mv, keys); }, at = function (r, i) { return [e.lx(i) - e.lx(1), Y[r] - Y[0]]; }, nm = ['Links over 16 places', 'Links over 4 places', 'Links over 1 place'], wd = ['@sixteen', '@four', '@one'];
    N.forEach(function (d, r) { var o = { on: 1, wait: wd[r] }, list = e.every(d); s += part('<path class="own" d="M' + e.lx(1) + ',' + Y[r] + ' H' + e.lx(list[list.length - 1]) + '" stroke="#8DA3C4" stroke-width="3"/>', KP(o)) + e.cells(Y[r], list, GREY, o) + w.txt(96, Y[r] - 32, nm[r], o, { c: 'k' }); });
    // the ways of the search
    var way = function (r, list, on, wait) { return part('<path class="own" d="M' + e.lx(list[0]) + ',' + Y[r] + ' H' + e.lx(list[list.length - 1]) + '" stroke="' + BLUE + '" stroke-width="6"/>', KP({ on: on, off: 6, wait: L(on, wait, 0) + 1700 })) + list.map(function (i, j) { return e.cells(Y[r], [i], BLUE, { on: on, off: 6, wait: L(on, wait, 0) + (j ? 100 + j * 540 : 0) }); }).join(''); };
    s += e.cells(Y[2], [64], C.green, { on: 1, wait: '@one' }) + w.txt(1156, Y[2] - 32, 'The best offer', { on: 1, wait: '@one' }, { a: 'end', s: e.bold });
    s += way(0, [1, 17, 33, 49], 2, '@three') + way(1, [49, 53, 57, 61], 3, '@three') + way(2, [61, 62, 63, 64], 4, '@three#2') + nums(Y[0], [1, 17, 33, 49], { on: 2, off: 6, wait: '@three' }) + nums(Y[1], [53, 57, 61], { on: 3, off: 6, wait: '@three' }) + nums(Y[2], [1, 64], { on: 4, wait: '@last' });
    s += e.ball('b10', 1, Y[0], { on: 1, wait: '@sixteen' });
    // the count
    [['Steps of 16', '3', 'At offer 49: 15 places left', '2@three', '2@fifteen'], ['Steps of 4', '3', '15 − 12 = 3 places left', '3@three', '4@three'], ['Steps of 1', '3', 'At the last offer', '4@three#2', '4@last']].forEach(function (q, i) { var x = 96 + i * 368, b = +q[3][0], c = +q[4][0]; s += part('<rect class="hl" x="' + (x - 6) + '" y="444" width="364" height="106" rx="15"/><rect class="sheet" x="' + x + '" y="450" width="352" height="94" rx="12"/>' + text(x + 22, 490, q[0], B), KP({ on: 1, now: [q[3]], wait: wd[i] })) + part(n.chip(x + 268, 482, 64, q[1], BLUE, 40), KP({ on: b, wait: L(b, q[3].slice(1), 0) + 1750 })) + w.txt(x + 22, 528, 'How many steps?', { on: 1, off: q[3], wait: wd[i] }, { c: 'k' }) + w.txt(x + 22, 528, q[2], { on: c, wait: L(c, q[4].slice(1), 0) + (i === 2 ? 0 : 200) }, { c: 'k' }); });
    s += w.txt(486, 528, '3 × 4 = 12', { on: 3, off: '4@three', wait: '@twelve' }, { c: 'k' }) + w.tag('16 is too far now', 1046, Y[0], { on: 3, off: 4, now: ['3@far'], wait: '@sixteen' });
    s += part(text(96, 610, '3 + 3 + 3 =', { s: e.bold + ';font-size:28px' }) + n.chip(260, 600, 72, 9, C.green, 48), KP({ on: 5, wait: '@is' })) + w.ltag('9 steps, not 63', 372, 600, { on: 5, now: ['5@nine#2'], wait: '@nine#2' });
    s += e.cells(Y[0], e.every(16), BLUE, { on: 6, wait: '@long' }) + part('<rect class="own" x="86" y="' + (Y[0] - 62) + '" width="826" height="88" rx="15" fill="none" stroke="#4680DB" stroke-width="4"/>', KP({ on: 6, wait: '@long' })) + w.ltag('Only 4 of 64 need the long links', 660, 600, { on: 6, now: ['6@four'], wait: '@only#2' });
    var trip = function (r, list, on, wd2, from) { return function (mv) { var b = L(on, wd2, 0), ks = from ? [[0, from, 1], [Math.max(0, b - 520), from, 1, eas], [b - 40, at(r, list[0]), 1]] : [[0, at(r, list[0]), 1]]; list.slice(1).forEach(function (i, j) { ks.push([b + 60 + j * 540, at(r, list[j]), 1, eas]); ks.push([b + 460 + j * 540, at(r, i), 1]); }); F(mv, ks); }; }, end = function () { F(false, [[0, at(2, 64), 1]]); };
    return { s: s, go: { 0: function () { F(false, [[0, at(0, 1), 1]]); }, 1: function () { F(false, [[0, at(0, 1), 1]]); }, 2: trip(0, [1, 17, 33, 49], 2, '@three'), 3: trip(1, [49, 53, 57, 61], 3, '@three', at(0, 49)), 4: trip(2, [61, 62, 63, 64], 4, '@three#2', at(1, 61)), 5: end, 6: end } };
  };
})();

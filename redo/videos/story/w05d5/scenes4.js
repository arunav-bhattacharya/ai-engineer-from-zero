/* Steps 9 to 14: a long vector wins, divide by the length, the right page wins, similarity and distance, two sorts, the real pages. labs/w05/score_steps.py; the real numbers: nomic-embed-text */
(function () {
  var k = KIT, S = k.S, w = k.work, e = k.v5, n = k.nums, C = n.C, KP = w.KP, part = k.part, text = k.text, L = k.when, B = e.B, M = e.M, eas = 'cubic-bezier(.4,0,.3,1)', X = 624, X1 = 800;
  var F = function (id, mv, keys) { k.fly(id, mv, keys); };
  // the rows of the table that are there from the first sentence. no: the cells that this step draws itself, as 'rowcol'
  function known(T, no) { return e.V.map(function (v, r) { return v.map(function (z, i) { return no.indexOf('' + r + (i + 1)) < 0 ? T.chip(r, i + 1, z, { on: 0 }) : ''; }).join(''); }).join(''); }
  function heads(T, len) { return [0, 2, 4].map(function (c) { return T.head(c, { on: 0 }); }).join('') + (len ? T.head(5, { on: 0 }) : ''); }

  // step 9: page B two times as long
  S[9] = function () {
    var G = e.plane(), T = e.T9(0), s = G.s, slot = function (i) { return X + i * 192; }, card = function (id, i, t, v) { return '<g id="' + id + '">' + part('<rect class="hl" x="' + (slot(i) - 6) + '" y="502" width="188" height="64" rx="14"/><rect class="sheet" x="' + slot(i) + '" y="508" width="176" height="52" rx="11"/>' + text(slot(i) + 16, 542, t, B), KP({ on: 0, now: i === 1 ? ['6@wins'] : i === 0 ? ['7@page'] : [] })) + v + '</g>'; }, num = function (i, v, o) { return part(text(slot(i) + 160, 542, v, { a: 'end', s: e.bold }), KP(o)); };
    s += G.long('g9', { on: 1, off: 99, wait: '@long' }) + G.q({ on: 0 }) + G.a({ on: 0 }) + G.b({ on: 0, off: '1@long+200' }) + part(text(e.PX + 1.72 * e.U, e.PY - 18, 'Page B', M), KP({ on: 1, wait: '@long+400' }));
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [[], ['7@page'], ['1@page', '4@score', '6@page'], []]) + heads(T) + known(T, ['21']) + T.chip(2, 1, 1, { on: 0, off: '2@two' }) + T.chip(2, 1, 2, { on: 2, wait: '@two' }) + T.ring(2, 1, { on: 2, off: 3, wait: '@first' });
    s += T.chip(0 + 1, 4, '0.96', { on: 0 }) + T.chip(3, 4, '0.36', { on: 0 }) + T.chip(2, 4, '0.80', { on: 0, off: '4@one' }) + T.chip(2, 4, '1.60', { on: 4, wait: '@one' }) + T.ring(2, 4, { on: 4, off: 5, wait: '@score' });
    s += w.ltag('The same direction', X, 424, { on: 3, off: 5, now: ['3@direction'], wait: '@same' }) + w.ltag('The same meaning', 904, 424, { on: 3, off: 5, now: ['3@meaning'], wait: '@nothing' });
    s += e.ex(X, 424, '2 × 0.8', '1.60', C.blue, { on: 5, wait: '@two' }, { on: 5, wait: '@one' });
    s += ['1', '2', '3'].map(function (q, i) { return part(text(slot(i), 490, q + '.', B), KP({ on: 0 })); }).join('');
    s += card('c9a', 0, 'Page A', num(0, '0.96', { on: 0 })) + card('c9b', 1, 'Page B', num(1, '0.80', { on: 0, off: '4@one' }) + num(1, '1.60', { on: 4, wait: '@one' })) + card('c9c', 2, 'Page C', num(2, '0.36', { on: 0 }));
    s += w.ltag('First, only because it is long', X, 610, { on: 6, now: ['6@long'], wait: '@only' });
    var up = function () { F('c9a', false, [[0, [192, 0], 1]]); F('c9b', false, [[0, [-192, 0], 1]]); }, st = function () { F('c9a', false, [[0, [0, 0], 1]]); F('c9b', false, [[0, [0, 0], 1]]); }, full = function () { F('g9', false, [[0, e.FULL, 1]]); };
    return { s: s, go: { 0: function () { st(); F('g9', false, [[0, e.SHORT, 1]]); }, 1: function (mv) { st(); var a = L(1, '@long', 0); F('g9', mv, [[0, e.SHORT, 1], [a + 50, e.SHORT, 1, eas], [a + 750, e.FULL, 1]]); }, 2: function () { st(); full(); }, 3: function () { st(); full(); }, 4: function () { st(); full(); }, 5: function () { st(); full(); },
      6: function (mv) { full(); var a = L(6, '@wins', 0); F('c9a', mv, [[0, [0, 0], 1], [a, [0, 0], 1, eas], [a + 700, [192, 0], 1]]); F('c9b', mv, [[0, [0, 0], 1], [a, [0, 0], 1, eas], [a + 260, [-70, -62], 1, eas], [a + 700, [-192, 0], 1]]); }, 7: function () { full(); up(); } } };
  };

  // the four lines of a calculation of a length, under the table
  var y = [424, 474, 524, 574], NAME = ['1. Times itself', '2. Add', '3. Square root', '4. Divide'];

  // step 10: the length of page B, and the division
  S[10] = function () {
    var G = e.plane(), T = e.T9(1), s = G.s, o9 = { on: 1, off: 3 };
    s += G.long('g10', { on: 0, off: '7@vector+900' }) + G.q({ on: 0 }) + G.a({ on: 0 }) + part(text(e.PX + 1.72 * e.U, e.PY - 18, 'Page B', M), KP({ on: 0, off: '7@vector' })) + G.b({ on: 7, now: [], wait: '@vector+700' });
    s += T.sheet({ on: 0 }) + T.colhl(5, ['8@length'], {}) + T.names({ on: 0 }, [[], [], ['1@vector', '3@it', '7@vector'], []]) + heads(T) + T.head(5, { on: 1, wait: '@long' }) + known(T, ['21']) + T.chip(1, 4, '0.96', { on: 0 }) + T.chip(3, 4, '0.36', { on: 0 }) + T.chip(2, 4, '1.60', { on: 0, off: '6@divide' }) + T.ask(2, 4, { on: 6, wait: '@divide' });
    s += T.chip(2, 1, 2, { on: 0, off: '6@one' }) + T.chip(2, 1, 1, { on: 6, wait: '@one' });
    s += w.ltag('2 times as long', X, y[0], Object.assign({ now: ['1@long'], wait: '@long' }, o9)) + w.ltag('2 times as many points', X + 230, y[0], Object.assign({ now: ['1@points'], wait: '@points' }, o9)) + w.ltag('Divide by the length', X, y[1] + 4, { on: 2, off: 3, now: ['2@division'], wait: '@division' });
    s += T.ask(2, 5, { on: 3, off: '5@two#2', wait: '@how' }) + T.chip(2, 5, 2, { on: 5, off: '7@one#2', wait: '@two#2' }) + T.chip(2, 5, 1, { on: 7, wait: '@one#2' }) + [0, 1, 3].map(function (r) { return T.ask(r, 5, { on: 8, wait: L(8, '@each', 0) + r * 120 }); }).join('');
    s += [['3@multiply', '4@two'], ['3@add', '4@zeros'], ['3@square', '5@root'], ['6@divide']].map(function (q, i) { return w.ltag(NAME[i], X, y[i], { on: i === 3 ? 6 : 3, now: q, wait: ['@multiply', '@add', '@take', '@divide'][i] }); }).join('');
    s += T.ring(2, 1, { on: 4, off: 5, wait: '@two' }) + e.ex(X1, y[0], '2 × 2', 4, C.teal, { on: 4, wait: '@two' }, { on: 4, wait: '@four' }) + e.ex(X1, y[1], '4 + 0 + 0', 4, e.LEN, { on: 4, wait: '@zeros' }, { on: 4, wait: '@nothing' }) + e.ex(X1, y[2], '√4', 2, e.LEN, { on: 5, wait: '@root' }, { on: 5, wait: '@two' });
    s += e.ex(X1 - 20, y[3], '2 ÷ 2', 1, C.teal, { on: 6, wait: '@two#2' }, { on: 6, wait: '@one' }, 100, 50) + e.ex(X1 + 164, y[3], '0 ÷ 2', 0, C.ochre, { on: 6, wait: '@zero' }, { on: 6, wait: '@stays' }, 100, 50);
    s += w.ltag('Normalizing: each vector gets the length 1', X, 624, { on: 8, now: ['8@normalizing'], wait: '@normalizing' });
    var go = {}, i; for (i = 0; i <= 6; i++) go[i] = function () { F('g10', false, [[0, e.FULL, 1]]); };
    go[7] = function (mv) { var a = L(7, '@vector', 0); F('g10', mv, [[0, e.FULL, 1], [a, e.FULL, 1, eas], [a + 800, e.SHORT, 1]]); }; go[8] = function () { F('g10', false, [[0, e.SHORT, 1]]); };
    return { s: s, go: go };
  };

  // step 11: all vectors have the length one; ten times longer changes nothing
  S[11] = function () {
    var G = e.plane(), T = e.T9(1), s = G.s, SX = 710, SW = 410, SY = 534, six = 6;
    s += G.long('g11', { on: 8, off: '9@away+900', wait: '@ten' }, 0, 1) + part(text(e.PX + 1.5 * e.U, e.PY - 20, 'Page B: 10 times', M), KP({ on: 8, off: '9@away', wait: '@ten+700' }));
    s += G.P.arc(0, 90, e.U, { on: 5, off: 8, wait: '@wins' }) + G.q({ on: 0, now: ['1@question', '6@direction'] }) + G.a({ on: 0, now: ['5@wins', '6@direction'] }) + G.b({ on: 0, off: '8@ten', now: ['6@direction'] }) + G.b({ on: 9, now: [], wait: '@away+700' });
    s += T.sheet({ on: 0 }) + T.colhl(5, [], {}) + T.names({ on: 0 }, [['1@question', '3@question'], ['4@page', '5@page#2'], ['5@page', '8@page', '9@score'], ['4@page#2']]) + heads(T, 1) + known(T, ['21']) + T.chip(2, 1, 1, { on: 0, off: '8@ten' }) + T.chip(2, 1, 10, { on: 8, wait: '@ten' });
    s += T.ask(0, 5, { on: 0, off: '3@one#3' }) + T.chip(0, 5, 1, { on: 3, wait: '@one#3' }) + [1, 3].map(function (r) { return T.ask(r, 5, { on: 0, off: '4@one' }) + T.chip(r, 5, 1, { on: 4, wait: '@one' }); }).join('') + T.chip(2, 5, 1, { on: 0, off: '8@ten' }) + T.chip(2, 5, 10, { on: 8, wait: '@ten' });
    s += T.chip(1, 4, '0.96', { on: 0 }) + T.chip(3, 4, '0.36', { on: 0 }) + T.ask(2, 4, { on: 0, off: '5@eight' }) + T.chip(2, 4, '0.80', { on: 5, off: '8@what', wait: '@eight' }) + T.ask(2, 4, { on: 8, off: '9@eight', wait: '@what' }) + T.chip(2, 4, '0.80', { on: 9, wait: '@eight' }) + T.ring(1, 4, { on: 5, off: 6, wait: '@wins' });
    // the length of the question
    s += [['1@eight', '1@point#3'], ['2@together'], ['3@root']].map(function (q, i) { return w.ltag(NAME[i], X, y[[0, 2, 3][i]], { on: i + 1, off: six, now: q, wait: [0, '@together', '@square'][i] }); }).join('');
    s += T.ring(0, 1, { on: 1, off: 2, wait: '@eight' }) + T.ring(0, 2, { on: 2, off: '2@together', wait: '@six' });
    s += e.ex(X1, y[0], '0.8 × 0.8', '0.64', C.teal, { on: 1, off: six, wait: '@eight' }, { on: 1, off: six, wait: '@four' }) + e.ex(X1, y[1], '0.6 × 0.6', '0.36', C.ochre, { on: 2, off: six, wait: '@six' }, { on: 2, off: six, wait: '@three' }) + e.ex(X1, y[2], '0.64 + 0.36', 1, e.LEN, { on: 2, off: six, wait: '@together' }, { on: 2, off: six, wait: '@one' }) + e.ex(X1, y[3], '√1', 1, e.LEN, { on: 3, off: six, wait: '@root' }, { on: 3, off: six, wait: '@one#2' });
    s += T.ring(1, 1, { on: 4, off: '4@length', wait: '@same' }) + T.ring(1, 2, { on: 4, off: '4@length', wait: '@same' }) + T.ring(3, 2, { on: 4, off: '4@length', wait: '@other' }) + T.ring(3, 3, { on: 4, off: '4@length', wait: '@other' }) + w.ltag('Page A wins again', X, 624, { on: 5, off: six, now: ['5@wins'], wait: '@wins' });
    // the scale
    s += w.ltag('Cosine similarity', X, 424, { on: 6, now: ['6@cosine'], wait: '@cosine' }) + w.txt(X + 230, 432.4, 'Only the direction counts', { on: 6, wait: '@direction' }, B);
    s += e.scale(SX, SY, SW, { on: 6, off: 9, wait: '@score' }) + [['A', .96], ['B', .8], ['C', .36]].map(function (q, i) { return e.mark(SX, SY, SW, q[1], q[0], { on: 6, off: i === 1 ? '8@what' : 9, now: i === 2 ? ['7@lower'] : [], wait: L(6, '@score', 0) + 200 + i * 140 }); }).join('');
    s += w.txt(SX + SW, 612, 'Same direction', { on: 7, off: 9, wait: '@one' }, { a: 'end' }) + w.txt(SX, 612, 'Further apart', { on: 7, off: 9, wait: '@lower' });
    // ten times
    s += w.ltag('Divided', X, 490, { on: 9, now: ['9@division'], wait: '@division' }) + e.ex(X1, 490, '10 ÷ 10', 1, C.teal, { on: 9, wait: '@ten' }, { on: 9, wait: '@away' }, 130, 60) + w.txt(1024, 498.4, 'Score 0.80', { on: 9, wait: '@eight' }, B);
    s += w.ltag('Not divided', X, 556, { on: 10, now: ['10@without'], wait: '@without' }) + e.ex(X1, 556, '10 × 0.8', 8, C.clay, { on: 10, wait: '@page' }, { on: 10, wait: '@eight' }, 130, 60) + w.ltag('The long page wins', X, 618, { on: 10, now: ['10@wins'], wait: '@wins' });
    var go = {}, i; for (i = 0; i <= 7; i++) go[i] = function () { F('g11', false, [[0, e.SHORT, 1]]); };
    go[8] = function (mv) { var a = L(8, '@ten', 0); F('g11', mv, [[0, e.SHORT, 1], [a + 250, e.SHORT, 1, eas], [a + 1050, e.FULL, 1]]); }; go[9] = function (mv) { var a = L(9, '@away', 0); F('g11', mv, [[0, e.FULL, 1], [a, e.FULL, 1, eas], [a + 800, e.SHORT, 1]]); }; go[10] = go[0];
    return { s: s, go: go };
  };

  // step 12: two scales, and the subtraction between them
  S[12] = function () {
    var s = '', SX = 300, SW = 480, Y1 = 180, Y2 = 336, R = 850, t = k.w, yy = [444, 508, 572], X2 = 664, mk = function (Y, v, tx, o) { return e.mark(SX, Y, SW, v, tx, o); };
    var bar = function (Y, name, sub, good, a, b, c) { return t.scale(SX, Y, SW, undefined, a) + part('<path d="M' + (good ? SX + SW * .72 : SX) + ',' + Y + ' h' + SW * .28 + '" stroke="#8FB296" stroke-width="10" stroke-linecap="round"/>', KP(b)) + w.txt(96, Y + 2, name, a, B) + w.txt(96, Y + 36, sub, b); };
    s += bar(Y1, 'Similarity', 'High is good', 1, { on: 0 }, { on: 1, wait: '@high' }) + mk(Y1, .96, '0.96', { on: 0, off: 4, now: ['1@number'] }) + bar(Y2, 'Distance', 'Low is good', 0, { on: 2, wait: '@distance' }, { on: 2, wait: '@low' });
    s += w.card(R, 112, 334, ['The score of page A', '0.96 is a similarity'], { on: 0, off: 3, now: ['1@similarity'] }) + k.duoI('database', R, 232, 334, 'A database', 'gives a distance', { on: 2, off: 3, now: ['2@distance'], wait: '@database' });
    // two things at one place of a map
    var o3 = { on: 3, off: 4, wait: '@map' }, pin = function (x, y, c) { return '<path class="own" d="M' + x + ',' + y + ' c-7,-15 -19,-22 -19,-37 a19,19 0 0 1 38,0 c0,15 -12,22 -19,37 Z" fill="' + c + '" stroke="#fff" stroke-width="2"/><circle class="own" cx="' + x + '" cy="' + (y - 37) + '" r="7" fill="#fff"/>'; };
    s += part('<rect class="sheet" x="' + R + '" y="112" width="334" height="226" rx="14"/><rect class="own" x="' + (R + 14) + '" y="126" width="306" height="150" rx="9" fill="#EEF3EC"/><path class="own" d="M' + (R + 14) + ',226 H' + (R + 320) + ' M' + (R + 100) + ',126 V276 M' + (R + 240) + ',126 V276 M' + (R + 14) + ',164 H' + (R + 320) + '" stroke="#fff" stroke-width="13" fill="none"/>', KP(o3)) + part(pin(R + 162, 228, C.blue), KP({ on: 3, off: 4, wait: '@two' })) + part(pin(R + 178, 228, C.navy), KP({ on: 3, off: 4, wait: '@same' })) + w.txt(R + 167, 314, 'The same place: distance 0', { on: 3, off: 4, wait: '@distance' }, M);
    s += mk(Y2, 0, '0', { on: 3, off: 7, now: ['3@zero', '4@zero', '5@zero'], wait: '@zero' });
    // two arrows with the same direction
    var P = n.plane(R + 60, 276, 60, 2, {});
    s += part('<rect class="sheet" x="' + R + '" y="112" width="334" height="226" rx="14"/>', KP({ on: 4, wait: 0 })) + P.arrow(3.4, 1.7, C.blue, { on: 4, wait: '@two' }) + n.plane(R + 60, 250, 60, 2, {}).arrow(3.4, 1.7, C.navy, { on: 4, wait: '@texts' }) + w.txt(R + 167, 318, 'The same direction', { on: 4, wait: '@same' }, M) + mk(Y1, 1, '1', { on: 4, off: 7, now: ['4@one'], wait: '@one' });
    // the lines
    s += w.txt(96, yy[0] + 8.4, 'Same direction', { on: 5, wait: '@one' }, B) + e.ex(300, yy[0], '1 − 1', 0, e.DIS, { on: 5, wait: '@one' }, { on: 5, wait: '@zero' }, 140, 86);
    s += w.ltag('Cosine distance = 1 − similarity', X2, yy[0], { on: 6, now: ['6@distance', '6@minus'], wait: '@cosine' });
    [['Page A', .96, .04, 7, '@nine', '@four'], ['Page C', .36, .64, 8, '@three', '@four']].forEach(function (q, i) {
      s += w.txt(96, yy[i + 1] + 8.4, q[0], { on: q[3], wait: '@page' }, B) + e.ex(300, yy[i + 1], '1 − ' + q[1], q[2], e.DIS, { on: q[3], wait: '@one' }, { on: q[3], wait: q[5] }, 140, 86) + mk(Y1, q[1], q[0].slice(5) + ' ' + q[1], { on: q[3], wait: q[4] }) + mk(Y2, q[2], q[0].slice(5) + ' ' + q[2], { on: q[3], now: [i ? '9@weakest' : '9@best'], wait: q[5] }); });
    s += w.ltag('The best page: smallest distance', X2, yy[1], { on: 9, now: ['9@smallest'], wait: '@best' }) + w.ltag('The weakest page: largest distance', X2, yy[2], { on: 9, now: ['9@largest'], wait: '@weakest' });
    return { s: s };
  };

  // step 13: two lists, each with its own sort; then the wrong sort of the second one
  S[13] = function () {
    var s = '', W = 520, X2 = 664, Y = function (i) { return 226 + i * 88; }, P = [['Page A', '0.96', '0.04'], ['Page B', '0.80', '0.20'], ['Page C', '0.36', '0.64']];
    var row = function (id, x, i, v, c, o, now) { var q = Y(i); return '<g id="' + id + '">' + part('<rect class="hl" x="' + (x + 62) + '" y="' + (q - 34) + '" width="' + (W - 80) + '" height="68" rx="14"/><rect class="own" x="' + (x + 68) + '" y="' + (q - 28) + '" width="' + (W - 92) + '" height="56" rx="11" fill="#F1F5FC" stroke="#CBD8EE" stroke-width="1.500"/>' + text(x + 90, q + 8.4, P[i][0], B) + n.chip(x + W - 128, q, 86, v, c), KP(Object.assign({ now: now }, o))) + '</g>'; };
    [[96, 'By similarity', 'two'], [X2, 'By distance', 'two']].forEach(function (q, j) { s += w.paper(q[0], 112, W, 350, q[1], j ? '#94587E' : k.NAVY, { on: 0, now: j ? ['3@distance'] : ['2@similarity'] }) + [0, 1, 2].map(function (i) { return part(text(q[0] + 24, Y(i) + 8.4, (i + 1) + '.', B) + '<rect class="own" x="' + (q[0] + 68) + '" y="' + (Y(i) - 28) + '" width="' + (W - 92) + '" height="56" rx="11" fill="none" stroke="#C3CFE4" stroke-width="1.800" stroke-dasharray="6 6"/>', KP({ on: 0 })); }).join(''); });
    s += w.txt(96 + W - 26, 155, 'high to low', { on: 2, wait: '@high' }, { a: 'end' }) + w.txt(X2 + W - 26, 155, 'low to high', { on: 3, off: '6@high', wait: '@low' }, { a: 'end' }) + w.txt(X2 + W - 26, 155, 'high to low', { on: 6, wait: '@high' }, { a: 'end', s: e.bold + ';fill:#8E4636' });
    s += [0, 1, 2].map(function (i) { return row('l13a' + i, 96, i, P[i][1], e.SIM, { on: 2, wait: ['@page', '@page#2', '@page#3'][i] }, ['5@same']); }).join('') + row('l13b0', X2, 0, P[0][2], e.DIS, { on: 3, wait: '@page' }, ['3@lowest', '5@same']) + row('l13b1', X2, 1, P[1][2], e.DIS, { on: 4, wait: '@page' }, ['5@same']) + row('l13b2', X2, 2, P[2][2], e.DIS, { on: 4, wait: '@page#2' }, ['5@same']);
    s += w.ltag('The same order', 96, 508, { on: 5, off: 6, now: ['5@order'], wait: '@same' }) + part(text(X2, 516.4, 'First:', B), KP({ on: 6, off: '7@page', wait: '@which' })) + e.open(X2 + 134, 508, { on: 6, off: '7@page', wait: '@which' }, 110);
    s += w.ltag('The weakest page is first', X2, 508, { on: 7, now: ['7@weakest'], wait: '@weakest' }) + w.ltag('No error', X2 + 330, 508, { on: 7, now: ['7@error'], wait: '@error' });
    s += w.txt(96, 580, 'The number and the sort must fit together', { on: 8, wait: '@kind' }, B) + w.ltag('Similarity: high to low', 96, 622, { on: 8, now: ['8@direction'], wait: '@number' }) + w.ltag('Distance: low to high', 420, 622, { on: 8, now: ['8@direction'], wait: '@direction' });
    var st = function () { F('l13b0', false, [[0, [0, 0], 1]]); F('l13b2', false, [[0, [0, 0], 1]]); }, end = function () { F('l13b0', false, [[0, [0, 176], 1]]); F('l13b2', false, [[0, [0, -176], 1]]); }, go = { 8: end }, i; for (i = 0; i < 7; i++) go[i] = st;
    go[7] = function (mv) { var a = 60; F('l13b2', mv, [[0, [0, 0], 1], [a, [0, 0], 1, eas], [a + 700, [0, -176], 1]]); F('l13b0', mv, [[0, [0, 0], 1], [a, [0, 0], 1, eas], [a + 700, [0, 176], 1]]); };
    return { s: s, go: go };
  };

  // step 14: the six real pages, with both numbers
  S[14] = function () {
    var PG = [['AutoPay', '0.74', '0.26'], ['Cutoff', '0.71', '0.29'], ['Late fee', '0.59', '0.41'], ['Bank', '0.57', '0.43'], ['Card', '0.55', '0.45'], ['Lunch', '0.54', '0.46']], s = '', R = 770;
    var T = n.table({ x: 96, y: 112, w: 610, head: 56, rh: 62, cols: [{ t: 'Help page', x: 24 }, { t: 'Similarity', x: 250, w: 120, c: e.SIM }, { t: 'Distance', x: 440, w: 120, c: e.DIS }], rows: PG.map(function (q) { return q[0]; }) });
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['2@autopay', '4@page'], [], [], [], [], ['5@lunch', '7@largest']]) + T.head(0, { on: 0 }) + T.head(1, { on: 0 }) + T.head(2, { on: 0 });
    s += T.chip(0, 1, '0.74', { on: 2, wait: '@seven' }) + T.chip(0, 2, '0.26', { on: 3, wait: '@two' }) + [1, 2, 3, 4].map(function (r) { return T.chip(r, 1, PG[r][1], { on: 2, wait: L(2, '@seven', 0) + 250 + r * 60 }) + T.chip(r, 2, PG[r][2], { on: 3, wait: L(3, '@two', 0) + 200 + r * 50 }); }).join('') + T.ask(5, 1, { on: 2, off: '5@five', wait: L(2, '@seven', 0) + 550 }) + T.ask(5, 2, { on: 3, off: '6@four#2', wait: L(3, '@two', 0) + 450 }) + T.chip(5, 1, '0.54', { on: 5, wait: '@five' }) + T.chip(5, 2, '0.46', { on: 6, wait: '@four#2' });
    s += w.txt(R, 142, 'The list of one real page', { on: 1, wait: '@real' }, B) + part(e.strip(R, 176, 21, 15.6), KP({ on: 1, wait: '@lists' })) + w.txt(R, 226, 'The same calculation, but longer', { on: 1, wait: '@longer' });
    s += w.card(R, 256, 414, ['The question', 'When does automatic', 'payment happen?'], { on: 2, now: ['2@question'], wait: '@question' });
    s += w.txt(R, 444, 'AutoPay', { on: 3, wait: 0 }, B) + e.ex(R + 110, 436, '1 − 0.74', '0.26', e.DIS, { on: 3, wait: '@distance' }, { on: 3, wait: '@two' }, 120, 86) + T.ring(0, 1, { on: 4, off: 5, wait: '@highest' }) + T.ring(0, 2, { on: 4, off: 5, wait: '@lowest' });
    s += w.txt(R, 502, 'Lunch', { on: 6, wait: 0 }, B) + e.ex(R + 110, 494, '1 − 0.54', '0.46', e.DIS, { on: 6, wait: '@one' }, { on: 6, wait: '@four#2' }, 120, 86) + T.ring(5, 2, { on: 7, wait: '@largest' }) + w.ltag('Largest distance: the weakest page', R, 562, { on: 7, now: ['7@largest'], wait: '@largest' });
    return { s: s };
  };
})();

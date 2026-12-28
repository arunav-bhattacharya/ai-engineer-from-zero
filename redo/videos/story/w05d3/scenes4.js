/* Steps 14 to 17: the length of an arrow, a vector with three numbers, a cut, and normalize */
(function () {
  var k = KIT, S = k.S, w = k.work, e = k.v5, n = k.nums, C = n.C, KP = w.KP, part = k.part, text = k.text, L = k.when, B = e.B, GREY = e.GREY, z = { on: 0 };

  // step 14: three to the right, four up
  S[14] = function () {
    var PX = 190, PY = 566, u = 80, P = n.plane(PX, PY, u, 5, z), Up = n.plane(PX - 16, PY - 12, u, 5, {}), s = P.s, c = P.at(3, 0), t = P.at(3, 4), X = 672, y = [284, 336, 388], x1 = X + 206;
    var col = function (a) { return [{ t: a, x: 16 }, { t: 'Number 1', x: 156, w: 90, c: GREY }, { t: 'Number 2', x: 282, w: 90, c: GREY }, { t: 'Length', x: 404, w: 84, c: C.navy }]; }, T = n.table({ x: X, y: 112, w: 512, cols: col('Arrow'), rows: ['Long arrow'] });
    s += P.arrow(3, 4, C.blue, { on: 1, wait: '@arrow' });
    // the length: a line beside the arrow, with a name
    var a = P.at(0, 0), nx = -.8 * 26, ny = -.6 * 26, q = [[a[0] + nx, a[1] + ny], [t[0] + nx, t[1] + ny]]; s += part('<path class="own" d="M' + q[0] + ' L' + q[1] + ' M' + (q[0][0] - 8) + ',' + (q[0][1] - 6) + ' l16,12 M' + (q[1][0] - 8) + ',' + (q[1][1] - 6) + ' l16,12" stroke="#4680DB" stroke-width="3" fill="none"/>', KP({ on: 1, off: 5, wait: '@length' })) + e.pt('Length', 316, 330, { on: 1, off: '4@five#2', wait: '@length' }, { a: 'end', s: e.bold }) + e.pt('Length 5', 316, 330, { on: 4, off: 5, wait: '@five#2' }, { a: 'end', s: e.bold });
    s += w.ltag('Not the count of its numbers', X, 284, { on: 1, off: 2, now: ['1@not'], wait: '@not' });
    s += T.sheet({ on: 1, wait: '@arrow' }) + T.names({ on: 1, wait: '@arrow' }, [['2@vector']]) + T.heads({ on: 1, wait: '@arrow' }) + T.ask(0, 1, { on: 1, off: '2@three', wait: '@numbers' }) + T.ask(0, 2, { on: 1, off: '2@four', wait: '@numbers' }) + T.ask(0, 3, { on: 1, off: '4@five#2', wait: '@length' }) + T.chip(0, 1, 3, { on: 2, wait: '@three' }) + T.chip(0, 2, 4, { on: 2, wait: '@four' }) + T.chip(0, 3, 5, { on: 4, now: ['4@length'], wait: '@five#2' });
    s += e.dash('M' + PX + ',' + (PY - 3) + ' H' + c[0], GREY, { on: 2, off: 5, wait: '@three' }) + e.pt('3', PX + 1.5 * u, PY - 16, { on: 2, off: 5, wait: '@three' }, e.M) + e.dash('M' + c[0] + ',' + PY + ' V' + (t[1] + 14), GREY, { on: 2, off: 5, wait: '@four' }) + e.pt('4', c[0] + 22, PY - 2 * u + 8, { on: 2, off: 5, wait: '@four' }, e.M);
    s += w.ltag('1. Times itself', X, y[0], { on: 3, off: 5, now: ['3@itself'], wait: '@multiply' }) + w.ltag('2. Add', X, y[1], { on: 3, off: 5, now: ['3@add', '3@nine'], wait: '@add' }) + w.ltag('3. Square root', X, y[2], { on: 4, off: 5, now: ['4@square'], wait: '@square' });
    var o = function (on, at) { return { on: on, off: 5, wait: at }; };
    s += e.ex(x1 - 20, y[0], '3 × 3', 9, GREY, o(3, '@multiply'), o(3, '@number'), 86) + e.ex(x1 + 146, y[0], '4 × 4', 16, GREY, o(3, '@itself'), o(3, '@itself+300'), 86) + e.ex(x1, y[1], '9 + 16', 25, GREY, o(3, '@nine'), o(3, '@twenty'), 100, 80) + e.ex(x1, y[2], '√25', 5, C.navy, o(4, '@square'), o(4, '@five'), 100, 80);
    // a long and a short arrow that point the same way
    s += Up.arrow(.6, .8, C.violet, { on: 5, off: '6@right', wait: '@short' }) + e.pt('Short', 148, 530, { on: 5, off: '6@right', wait: '@short' }, { a: 'end', s: e.bold }) + e.pt('Long', t[0] + 14, t[1] + 6, { on: 5, off: '6@right', wait: '@long' });
    s += w.ltag('The same way', X, 284, { on: 5, off: 7, now: ['5@way'], wait: '@same' }) + w.ltag('But the long one gets more points', X, 340, { on: 5, off: 7, now: ['5@more'], wait: '@more' }) + w.ltag('Fastest score: multiply and add', X, 396, { on: 6, off: 7, now: ['6@multiplies'], wait: '@fastest' }) + w.ltag('Right only for the length 1', X, 452, { on: 6, off: 7, now: ['6@only#2'], wait: '@right' });
    // normalize: the short arrow lies on the long one
    s += w.ltag('Divide both numbers by 5', X, 284, { on: 7, now: ['7@divide'], wait: '@divide' }) + e.ex(X, 344, '3 ÷ 5', '0.6', C.green, { on: 7, wait: '@numbers' }, { on: 8, wait: '@zero' }, 90, 76) + e.ex(X + 230, 344, '4 ÷ 5', '0.8', C.green, { on: 7, wait: '@numbers+250' }, { on: 8, wait: '@zero#2' }, 90, 76) + e.open(X + 138, 344, { on: 7, off: '8@zero', wait: '@numbers' }, 1, 76) + e.open(X + 368, 344, { on: 7, off: '8@zero#2', wait: '@numbers+250' }, 1, 76);
    s += w.ltag('Normalize', X, 420, { on: 7, now: ['7@normalize'], wait: '@normalize' }) + w.txt(X + 160, 428.4, '= the same direction, length 1', { on: 7, wait: '@same' }, B) + part('<rect class="sheet" x="' + X + '" y="470" width="512" height="68" rx="12"/>' + text(X + 16, 512.4, 'Normalized'), KP({ on: 7, wait: '@normalize' }));
    var cell = function (cc, v, c2, q2) { return part('<rect class="hl" x="' + (X + cc[0] - 6) + '" y="478" width="' + (cc[1] + 12) + '" height="52" rx="13"/>' + n.chip(X + cc[0], 504, cc[1], v, c2), KP(q2)); };
    s += e.open(X + 201, 504, { on: 7, off: '8@zero', wait: '@normalize' }, 1, 90) + e.open(X + 327, 504, { on: 7, off: '8@zero#2', wait: '@normalize' }, 1, 90) + e.open(X + 446, 504, { on: 7, off: '7@one', wait: '@normalize' }, 1, 84) + cell([404, 84], 1, C.navy, { on: 7, now: ['7@one'], wait: '@one' }) + cell([156, 90], '0.6', C.green, { on: 8, wait: '@six+250' }) + cell([282, 90], '0.8', C.green, { on: 8, wait: '@eight+250' });
    s += P.arrow(.6, .8, C.green, { on: 7, wait: '@same' }) + e.pt('Length 1', P.at(.6, .8)[0] + 24, P.at(.6, .8)[1] + 34, { on: 7, wait: '@one' });
    return { s: s };
  };

  // the values of steps 15 to 17
  var ROW = [['0.6', 0, '0.8'], ['0.8', '0.6', 0], ['0.6', 0, '0.8']], num = function (T, r, i, o) { var v = ROW[r][i - 1]; return part(n.soft(T.X(i), T.Y(r), 100, +v, GREY, 1), KP(o)); };

  // step 15: three numbers for each text
  S[15] = function () {
    var T = e.three(), K = T.K, s = T.base(z, [['3@page', '6@page', '8@late'], ['4@page', '7@page'], ['2@question', '3@question']], T.colhl(4, ['5@length'], {})) + T.heads(z), W = [[3, ['@same', '@three', '@numbers'], '3'], [4, ['@zero', '@zero#2', '@zero#3'], '4'], [2, ['@zero', '@zero#2', '@zero#3'], '2']];
    s += W.map(function (q, r) { return [1, 2, 3].map(function (i) { return T.ask(r, i, { on: 1, off: q[0] + q[1][i - 1], wait: '@three' }) + num(T, r, i, { on: q[0], wait: q[1][i - 1] }); }).join('') + T.ask(r, 4, { on: 1, off: '5@one', wait: '@three' }) + T.chip(r, 4, 1, { on: 5, wait: L(5, '@one', 0) }); }).join('');
    s += w.ltag('Three numbers for each text', 96, 420, { on: 1, off: 3, now: ['1@three'], wait: '@three' }) + w.ltag('The same numbers = the same direction', 96, 420, { on: 3, off: 5, now: ['3@exactly'], wait: '@points' });
    // why the length is one: the way of the step before
    s += e.pt('Length: 0.6 × 0.6 + 0.8 × 0.8 = 1, and √1 = 1', 96, 592.4, { on: 5, off: 8, wait: '@three' });
    s += T.ptsHead({ on: 1, wait: '@matter' }) + T.open(0, { on: 1, off: '6@one', wait: '@matter' }) + T.open(1, { on: 1, off: '7@zero#3', wait: '@matter' }) + K.rules(['5@multiply', '6@zero', '7@zero'], ['5@add', '6@plus'], 5, '@multiply', '@add');
    s += [['0.6', '0.6', '0.36', '@zero'], [0, 0, 0, '@zero#2'], ['0.8', '0.8', '0.64', '@zero#3']].map(function (q, i) { return T.pair(0, i + 1, 6, q[3], ['6@plus', '6@plus#2', '6@that'][i]) + K.prod(i, q[0], q[1], q[2], C.teal, 6, L(6, q[3], 0) - 250, q[3], 7); }).join('') + K.sum('1', 6, '@that', '@one', 7) + T.pts(0, '1', { on: 6, now: ['8@wins'], wait: '@one+300' });
    s += T.pair(1, 1, 7, '@zero', '7@that') + K.prod(0, '0.6', '0.8', '0.48', C.ochre, 7, '@zero', '@zero#3') + K.prod(1, 0, '0.6', 0, C.ochre, 7, '@that', '@zero#3') + K.prod(2, '0.8', 0, 0, C.ochre, 7, '@that', '@zero#3') + K.sum('0.48', 7, '@that', '@zero#3') + T.pts(1, '0.48', { on: 7, wait: '@eight#2' });
    s += T.pair(1, 2, 8, 0, '8@late') + T.pair(1, 3, 8, 0, '8@late') + w.ltag('The right page wins', 96, 584, { on: 8, now: ['8@wins'], wait: '@late' });
    return { s: s };
  };

  // step 16: the last number falls away
  S[16] = function () {
    var T = e.three(), K = T.K, s = T.base(z, [['4@page', '7@page'], ['5@page', '6@wrong', '8@page'], []], T.colhl(1, ['2@first'], {}) + T.colhl(3, ['2@cut'], { off: 3 })) + [0, 1, 2, 4].map(function (c) { return T.head(c, z); }).join('') + T.head(3, { on: 0, off: '3@cuts' }) + T.gone({ on: 3, wait: '@off' }), old = { on: 0, off: '3@cuts' }, G = e.plane({ on: 7, wait: '@arrow' });
    s += [0, 1, 2].map(function (r) { return num(T, r, 1, z) + num(T, r, 2, z) + '<g id="f16' + r + '">' + num(T, r, 3, z) + '</g>' + T.chip(r, 4, 1, old); }).join('');
    s += T.ask(0, 4, { on: 3, off: '7@zero', wait: '@off' }) + T.ask(1, 4, { on: 3, off: '8@one', wait: '@off' }) + T.ask(2, 4, { on: 3, off: '7@zero', wait: '@off' }) + T.chip(2, 4, '0.6', { on: 7, wait: '@zero' }) + T.ptsHead(z) + T.pts(0, '1', old) + T.pts(1, '0.48', old) + T.open(0, { on: 3, off: '4@zero#3', wait: '@off' }) + T.open(1, { on: 3, off: '5@zero#3', wait: '@off' });
    s += w.ltag('Save space', 96, 420, { on: 1, off: 4, now: ['1@space'], wait: '@space' }) + w.ltag('The first numbers have the most meaning', 96, 476, { on: 2, off: 4, now: ['2@useful'], wait: '@first' }) + w.ltag('Cut off the last number', 96, 532, { on: 2, off: 4, now: ['2@cut', '3@cuts'], wait: '@cut' });
    s += K.rules(['4@zero', '5@zero'], [], 4, '@page', '@page', 7) + T.pair(0, 1, 4, '@zero', '4@is') + K.prod(0, '0.6', '0.6', '0.36', C.teal, 4, '@zero', '@zero#3', 5) + K.prod(1, 0, 0, 0, C.teal, 4, '@is', '@zero#3', 5) + K.sum('0.36', 4, '@zero#3', '@three', 5, 2) + T.pts(0, '0.36', { on: 4, now: ['7@late'], wait: '@six#3' });
    s += T.pair(1, 1, 5, '@zero', '5@is') + K.prod(0, '0.6', '0.8', '0.48', C.ochre, 5, '@zero', '@zero#3', 7) + K.prod(1, 0, '0.6', 0, C.ochre, 5, '@is', '@zero#3', 7) + K.sum('0.48', 5, '@zero#3', '@four', 7, 2) + T.pts(1, '0.48', { on: 5, now: ['6@wins', '9@higher'], wait: '@eight#2' });
    s += w.ltag('The wrong page wins', 96, 584, { on: 6, off: 7, now: ['6@wins'], wait: '@wrong' }) + w.ltag('No error', 392, 584, { on: 6, off: 7, now: ['6@error'], wait: '@error' }) + w.ltag('What went wrong?', 566, 584, { on: 6, off: 7, now: ['6@what'], wait: '@what' });
    // what each page lost, and the two arrows
    s += part(n.chip(T.X(3), T.Y(0), 100, '0.8', C.clay), KP({ on: 7, wait: '@large' })) + part(n.chip(T.X(3), T.Y(1), 100, 0, GREY), KP({ on: 8, wait: '@zero' })) + T.chip(0, 4, '0.6', { on: 7, wait: '@zero' }) + T.chip(1, 4, 1, { on: 8, wait: '@one' });
    s += G.s + G.late(.6, { on: 7, wait: '@arrow' }) + G.card({ on: 8, wait: '@arrow' }) + w.ltag('Late fee page: a large number is lost', 96, 426, { on: 7, now: ['7@lost'], wait: '@lost' }) + w.ltag('Its arrow is too short: 0.6', 96, 482, { on: 7, now: ['7@short'], wait: '@short' }) + w.ltag('Debit card page: only a zero is lost', 96, 538, { on: 8, now: ['8@lost'], wait: '@lost' }) + w.ltag('More points only because it is longer', 96, 594, { on: 9, now: ['9@longer'], wait: '@only' });
    return { s: s, go: k.d3.go(9, function (m) { [0, 1, 2].forEach(function (r) { k.fly('f16' + r, false, [[0, [0, m < 3 ? 0 : 70], m < 3 ? 1 : 0]]); }); }, { 3: function () { var a = L(3, '@cuts', 0); [2, 1, 0].forEach(function (r, i) { k.fly('f16' + r, true, [[0, [0, 0], 1], [a + i * 90, [0, 0], 1, 'ease-in'], [a + 500 + i * 90, [0, 70], 0]]); }); } }) };
  };

  // step 17: divide by the new length
  S[17] = function () {
    var T = e.three(), s = T.base(z, [['2@late', '3@both', '6@late'], ['3@debit'], ['2@question', '3@both']], T.colhl(4, ['1@length'], { off: 2 })) + [0, 1, 2, 4].map(function (c) { return T.head(c, z); }).join('') + T.gone(z), G = e.plane(z), old = { on: 0, off: '3@one' }, y = [430, 492], big = { on: 3, wait: '@one' };
    s += num(T, 0, 1, old) + num(T, 0, 2, z) + num(T, 1, 1, z) + num(T, 1, 2, z) + num(T, 2, 1, old) + num(T, 2, 2, z) + [0, 2].map(function (r) { return part(n.chip(T.X(1), T.Y(r), 100, 1, C.green), KP(big)) + T.chip(r, 4, '0.6', old) + T.chip(r, 4, 1, big); }).join('') + T.chip(1, 4, 1, z);
    s += T.ptsHead(z) + T.pts(0, '0.36', old) + T.pts(1, '0.48', old) + T.open(0, { on: 3, off: '6@one', wait: '@one' }) + T.open(1, { on: 3, off: '6@zero', wait: '@one' }) + T.pts(0, '1', { on: 6, now: ['6@wins'], wait: '@one' }) + T.pts(1, '0.8', { on: 6, wait: '@zero' });
    s += G.s + G.late(.6, old) + G.late(1, big) + G.card(z);
    s += w.ltag('Divide by the new length', 96, y[0], { on: 1, off: 5, now: ['1@divide'], wait: '@divide' }) + e.ex(400, y[0], '0.6 ÷ 0.6', 1, C.green, { on: 2, off: 5, wait: '@zero' }, { on: 2, off: 5, wait: '@one' }, 138, 60) + w.ltag('Length 1 already: no change', 96, y[1], { on: 3, off: 5, now: ['3@change'], wait: '@length' }) + w.ltag('The two scores?', 96, 554, { on: 4, off: 5, now: ['4@scores'], wait: '@what' });
    s += T.pair(0, 1, 5, '@one', '5@debit') + T.pair(1, 1, 5, '@one#4', 6) + e.pt('Late fee page', 96, y[0] + 8.4, { on: 5, wait: '@late' }) + e.ex(290, y[0], '1 × 1', 1, C.teal, { on: 5, wait: '@one' }, { on: 5, wait: '@one#3' }, 96, 60) + e.ex(520, y[0], '0 × 0', 0, C.teal, { on: 5, wait: '@one#3' }, { on: 5, now: [], wait: '@one#3' }, 96, 60);
    s += e.pt('Debit card page', 96, y[1] + 8.4, { on: 5, wait: '@debit' }) + e.ex(290, y[1], '1 × 0.8', '0.8', C.ochre, { on: 5, wait: '@one#4' }, { on: 5, wait: '@eight+200' }, 96, 60) + e.ex(520, y[1], '0 × 0.6', 0, C.ochre, { on: 5, wait: '@eight' }, { on: 5, now: [], wait: '@eight+200' }, 96, 60);
    s += w.ltag('The right page wins again', 96, 554, { on: 6, now: ['6@wins'], wait: '@late' }) + w.ltag('After each cut: normalize again', 96, 612, { on: 7, now: ['7@normalize'], wait: '@normalize' });
    return { s: s };
  };
})();

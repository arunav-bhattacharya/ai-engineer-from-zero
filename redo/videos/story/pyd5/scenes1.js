/* Steps 2 to 9: the report, the breakfast, what each part means, the errors, the own error, the clean-up, a bad answer, a late answer */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.h7, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  function track(id, B, y, H, W0, wd) { // solid blocks on one line. B: [name, colour, beat, word]
    var n = B.length, st = 1088 / n, xs = function (i) { return 96 + st * i + st / 2; }, q = function (i) { return { x: xs(i), y: y, z: 0, rx: -14, ry: -4 }; };
    return { xs: xs, q: q, s: v.scene(v.shade(id + 'g', 1100, 60, .1) + B.map(function (b, i) { return v.solid(id + 'b' + i, b[0], W0, H, b[1], { d: 62, fs: 29, r: 18 }); }).join(''), { on: 0 }, id, [2600, '50% 25%']) + B.slice(1).map(function (b, i) { return w.ar('M' + (xs(i) + W0 / 2 + 14) + ',' + (y + 2) + ' H' + (xs(i + 1) - W0 / 2 - 24), [xs(i + 1) - W0 / 2 - 10, y + 2], { on: b[2], wait: b[3] }); }).join(''),
      go: [{ id: id + 'g', at: function () { return { x: 640, y: y + H / 2 + 30, z: -220 }; } }].concat(B.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 120); }; return { id: id + 'b' + i, at: function (nn) { return nn >= b[2] && q(i); }, m: m }; })) };
  }

  var R = { x: 400, y: 384, f: 1.45 }, at = function (u, v, z) { return f.at(R, u, v, z || 0); };
  var steam = function (x, y) { return '<path d="M' + (x - 8) + ',' + y + ' q-7,-9 0,-18 t0,-18 M' + (x + 8) + ',' + y + ' q-7,-9 0,-18 t0,-18" fill="none" stroke="#8DA3C4" stroke-width="3" stroke-linecap="round"/>'; };
  var kitchen = function (who, th, on) {
    var tb = at(16, -8), z = at(-52, -8), s = f.pic('Kitchen', R.x, R.y, R.f, { on: 0 }), p = [[tb[0] - 62, tb[1] - 74], [tb[0] - 2, tb[1] - 46], [tb[0] + 60, tb[1] - 16]];
    s += part(k.halo(z[0], z[1], 40, 19) + k.draw('Figure', z[0], z[1], 1.55, k.CAST.Victor), KP({ on: 0, now: who })) + part(label(190, 560, 'Victor'), { on: 0, now: who });
    s += f.pic('KitchenTable', tb[0], tb[1], 2.1, { on: 0 }, {}, [80, 38]);
    s += f.pic('Kettle', p[0][0], p[0][1], 1.5, { on: 0, now: th[0] }) + part(steam(p[0][0], p[0][1] - 52), KP(on[0]));
    s += part(k.halo(p[1][0], p[1][1], 34, 16) + k.draw('Toaster', p[1][0], p[1][1], 1.5, {}), KP({ on: 0, now: th[1] })) + part(k.draw('Toaster', p[1][0], p[1][1], 1.5, { bread: 1 }), KP(on[1]));
    s += f.pic('Pan', p[2][0], p[2][1], 1.6, { on: 0, now: th[2] }) + part(steam(p[2][0], p[2][1] - 26), KP(on[2]));
    return s;
  };

  // step 2: the real report, from the bottom
  S[2] = function () {
    var s = '', X = 262, W = 922;
    s += w.who('Victor', 158, 440, 1.6, { on: 0, now: ['1@victor'] }) + t.duo(X, 104, 451, 'Every day: Kotlin', 'try, catch, coroutines', { on: 2, now: ['2@kotlin'], wait: '@kotlin' }, EDGE, 0, { on: 2, wait: '@work' }) + t.duo(X + 471, 104, 451, 'This script: Python', 'The words are a little different', { on: 2, now: ['2@python'], wait: '@python' }, NAVY, 0, { on: 2, wait: '@python' });
    s += w.term(X, 218, W, 232, 'The log, without the lines of the library', { on: 0, now: ['1@log'] }) + [['Traceback (most recent call last):', 0, 0, ['3@traceback'], 0], ['  File "screen.py", line 17, in simple_screen', 0, 0, ['5@line'], 0], ['    resp.raise_for_status()', 0, 0, ['5@code'], 0], ["httpx.HTTPStatusError: Server error '503 Service Unavailable' ...", 0, 0, ['4@last', '4@error'], 1]].map(function (q, i) { return w.cmd(X + 12, 294 + i * 42, W - 24, nb(q[0]), { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += t.num(X + 16, 516, 1, { on: 4, wait: '@last' }) + t.duo(X + 44, 470, 407, 'The last line', 'The name of the error', { on: 4, now: ['4@last'], wait: '@last' }, BAD, 0, { on: 4, wait: '@name' }) + t.num(X + 487, 516, 2, { on: 5, wait: '@above' }) + t.duo(X + 515, 470, 407, 'The line above it', 'Where it happened', { on: 5, now: ['5@above'], wait: '@above' }, EDGE, 0, { on: 5, wait: '@happened' }) + w.txt(X, 610, 'One bad answer, and no plan for it', { on: 6, now: ['6@plan'], wait: '@bad' }, w.BAD);
    return { s: s };
  };

  // step 3: breakfast, one time
  S[3] = function () {
    var X = 764, U = 132, s = kitchen(['1@victor', '2@waits', '3@starts'], [['1@water', '5@kettle'], ['1@toast', '4@bread'], ['1@eggs']], [{ on: 3, wait: '@three', off: 5 }, { on: 4, wait: '@new' }, { on: 3, wait: '@three' }]), html = '', list = [], C = ['sky', 'sand', 'mint'], N = ['Water', 'Toast', 'Eggs'];
    [0, 1, 2].forEach(function (i) { var a = { x: X + U / 2 + i * U, y: 158 + i * 38, z: 0, rx: -12, ry: -3 }, b = { x: X + U / 2, y: 322 + i * 38, z: 0, rx: -12, ry: -3 }; html += v.solid('g3a' + i, N[i], U - 6, 32, C[i], { d: 26, fs: 21, r: 9 }) + v.solid('g3b' + i, N[i], U - 6, 32, C[i], { d: 26, fs: 21, r: 9 }); list.push({ id: 'g3a' + i, at: function (n) { return n > 1 && a; }, m: { 2: function () { return v.slide(a, L(2, '@one', 0) + i * 420, 560, -120); } } }, { id: 'g3b' + i, at: function (n) { return n > 2 && b; }, m: { 3: function () { return v.slide(b, L(3, '@three', 0) + i * 60, 560, -120); } } }); });
    s += w.txt(X, 126, 'One after the other', { on: 2, wait: '@one' }, B) + w.txt(1184, 126, '12 minutes', { on: 2, now: ['2@twelve'], wait: '@twelve' }, { a: 'end', s: w.BAD.s }) + w.txt(X, 290, 'All at once', { on: 3, wait: '@three' }, B) + w.txt(1184, 290, '4 minutes', { on: 3, now: ['3@four'], wait: '@four' }, { a: 'end', s: w.G.s }) + v.scene(html, { on: 0 }, 'g3', [2600, '75% 40%']);
    s += t.duo(X, 436, 420, 'A slice of bread burns?', 'A new slice, not a new breakfast', { on: 4, now: ['4@burns'], wait: '@burns' }, GREEN, 0, { on: 4, wait: '@new' }) + t.duo(X, 542, 420, 'The kettle stays cold?', 'After ten minutes, stop the wait', { on: 5, now: ['5@cold'], wait: '@cold' }, EDGE, 0, { on: 5, wait: '@stops' });
    return { s: s, go: t.act(5, list) };
  };

  // step 4: a table that fills row by row
  S[4] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 112, C1 = 130, C2 = 640, y = function (i) { return Y + HD + 3 + i * H + H / 2; };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C1, Y + 36, 'In the kitchen', B) + text(C2, Y + 36, 'In the code', B), KP({ on: 0 }));
    [['Kettle, toaster, pan', 'Three calls', 'To the partner', 1, '@kettle', '@three', '@partner'], ['Start all, then wait', 'gather', 'One function starts them together', 2, '@start', '@gather', '@function'], ['A new slice', 'A retry', 'One more try', 3, '@slice', '@retry', '@tries'], ['The end of the wait', 'A timeout', 'After this time, the call stops', 4, '@end', '@timeout', '@stops']].forEach(function (r, i) {
      var py = y(i); if (i) s += part('<path d="M' + (X + 24) + ',' + (py - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (C1 - 14) + '" y="' + (py - 30) + '" width="390" height="60" rx="8"/>' + text(C1, py + 8, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + w.ar('M540,' + py + ' H604', [616, py], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (py - 42) + '" width="520" height="84" rx="8"/>' + text(C2, py - 6, r[1], B), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(C2, py + 27, r[2], { on: r[3], wait: L(r[3], r[6]) + 500 }, { c: 'k' });
    });
    return { s: s };
  };

  // step 5: try, except, else, finally
  S[5] = function () {
    var s = '', X = 96, W = 640, X2 = 760, R = [[C.k('for') + ' raw ' + C.k('in') + ' raw_amounts:', []], ['    ' + C.k('try') + ':', ['3@try']], ['        amount = ' + C.f('float') + '(raw)', ['2@number']], ['    ' + C.k('except') + ' ValueError ' + C.k('as') + ' e:', ['3@except', '4@name']], ['        ' + C.f('print') + '(' + C.s('"skip"') + ', raw, e)', ['4@skips']], ['    ' + C.k('else') + ':', ['5@else']], ['        total += amount', ['5@sum']], ['    ' + C.k('finally') + ':', ['6@finally']]];
    s += w.ide(X, 104, W, 410, 'errors_demo.py', { on: 0, now: [] }) + R.map(function (q, i) { return w.src(X + 12, 184 + i * 41, W - 24, 5 + i, q[0], { on: 0, now: q[1] }); }).join('');
    s += [['“abc” is not a number', 'ValueError, and the script stops', 2, '@letters', '@stops', BAD], ['except, not catch', 'The one error that you expect', 3, '@except', '@except', NAVY], ['else', 'Only when nothing went wrong', 5, '@else', '@only', GREEN], ['finally', 'Each time', 6, '@finally', '@each', EDGE]].map(function (q, i) { return t.duo(X2, 104 + i * 105, 424, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[5], 0, { on: q[2], wait: q[4] }); }).join('');
    s += w.cmd(X, 556, 1088, nb("skip 'abc': could not convert string to float: 'abc'"), { on: 4, now: ['4@row'], wait: '@skips' }, 1) + w.cmd(X, 600, 1088, 'total 144.19', { on: 6, now: ['6@total'], wait: '@prints' }) + w.note(X, 640, 'Real output, two of seven lines', { on: 4, wait: '@skips' });
    return { s: s };
  };

  // step 6: the own error keeps the first one inside
  S[6] = function () {
    var s = '', X = 96, W = 1088, A = { x: 300, y: 196, z: 0, rx: -14, ry: -5 }, P = { x: 860, y: 196, rx: -14, ry: -5 }, IN = v.on(P, { x: 138, y: 0, z: -14 }), NM = v.on(P, { x: -138, y: 0, z: -14 });
    s += v.scene(v.shade('g6g', 1060, 60, .1) + v.solid('g6a', 'ValueError', 300, 104, 'clay', { d: 62, fs: 33, r: 19 }) + v.glass('g6w', 580, 132, '', { d: 78, r: 26, e: 7 }) + v.solid('g6n', 'InvalidAmount', 262, 94, 'violet', { d: 46, fs: 31, r: 16 }) + v.solid('g6c', 'ValueError', 236, 94, 'clay', { d: 46, fs: 29, r: 16 }), { on: 0 }, 'g6', [2600, '50% 25%']) + w.ar('M466,200 H536', [550, 200], { on: 4, wait: '@from' }) + part(label(300, 292, 'It can come from many places'), { on: 1, now: ['1@places'], wait: '@places' }) + part(label(860, 300, 'It says the problem'), { on: 2, now: ['2@name'], wait: '@name' });
    s += w.ide(X, 330, W, 122, 'raise_demo.py', { on: 3, now: [], wait: 0 }) + w.src(X + 12, 414, W - 24, 14, C.k('raise') + ' InvalidAmount(' + C.s('f"not a number: {raw!r}"') + ') ' + C.k('from') + ' e', { on: 3, now: ['3@raise', '4@from'], wait: '@raise' });
    s += w.term(X, 468, W, 174, 'The end of the report', { on: 5, now: [], wait: 0 }) + [["ValueError: could not convert string to float: 'abc'", ['5@why'], 0], ['The above exception was the direct cause of the following exception:', [], 0], ["InvalidAmount: not a number: 'abc'", ['5@what'], 1]].map(function (q, i) { return w.cmd(X + 12, 542 + i * 40, W - 24, nb(q[0]), { on: 5, now: q[1], wait: L(5, '@shows') + i * 200 }, q[2]); }).join('');
    return { s: s, dy: -8, go: t.act(5, [{ id: 'g6g', at: function () { return { x: 640, y: 286, z: -200 }; } }, { id: 'g6a', at: function () { return A; }, m: { 1: function () { return hop(A, L(1, '@value', 0), 14); } } }, { id: 'g6w', at: function (n) { return n > 1 && P; }, m: { 2: function () { return v.drop(P, L(2, '@own', 0), 640, 140); } } }, { id: 'g6n', at: function (n) { return n > 1 && NM; }, m: { 2: function () { return v.drop(NM, L(2, '@invalid', 0), 640, 140); } } }, { id: 'g6c', at: function (n) { return n > 3 && IN; }, m: { 4: function () { var a = L(4, '@keeps', 0), q = mix(A, { s: .9 }); return [[0, mix(q, { o: 0 })], [a, mix(q, { o: 0 }), v.IO], [a + 120, q, v.IO], [a + 520, mix(IN, { x: 600, y: 120, z: 60 }), v.IO], [a + 1100, IN]]; } } }]) };
  };

  // step 7: open, work, close
  S[7] = function () {
    var s = '', X = 96, W = 1088, xs = [236, 640, 1044], q = function (i) { return { x: xs[i], y: 218, z: 0, rx: -14, ry: -4 }; }, E = mix(q(1), { y: 134, z: 40 });
    s += v.scene(v.shade('g7g', 1080, 60, .1) + v.solid('g7a', 'Open', 230, 104, 'sky', { d: 64, fs: 33, r: 19 }) + v.solid('g7b', 'Your work', 230, 104, 'blue', { d: 64, fs: 33, r: 19 }) + v.solid('g7c', 'Close', 230, 104, 'mint', { d: 64, fs: 33, r: 19 }) + v.solid('g7x', 'Close', 230, 104, 'clay', { d: 64, fs: 33, r: 19 }) + v.solid('g7e', 'Error', 170, 58, 'clay', { d: 38, fs: 29, r: 14 }), { on: 0 }, 'g7', [2600, '50% 28%']) + w.ar('M364,220 H498', [512, 220], { on: 1, wait: '@opens' }) + w.ar('M768,220 H902', [916, 220], { on: 1, wait: '@close' });
    s += t.duo(X, 330, 530, 'The error jumps over the last line', 'The connection stays open', { on: 2, now: ['2@jumps'], wait: '@jumps' }, BAD, 0, { on: 2, wait: '@stays' }) + t.duo(X + 558, 330, 530, 'After many errors', 'No connection is free', { on: 3, now: ['3@no'], wait: '@many' }, BAD, 0, { on: 3, wait: '@free' });
    s += w.ide(X, 442, W, 160, 'The pattern', { on: 4, now: [], wait: '@with' }) + w.src(X + 12, 524, W - 24, 1, C.k('with') + ' httpx.' + C.f('Client') + '(timeout=' + C.n('2.0') + ') ' + C.k('as') + ' client:', { on: 4, now: ['4@with'], wait: '@with' }) + w.src(X + 12, 566, W - 24, 2, '    resp = client.' + C.f('get') + '(url)   ' + C.c('# Python closes the client after this block'), { on: 5, now: ['5@block', '5@closes'], wait: '@block' }) + w.txt(1160, 480, 'Kotlin: use { }', { on: 4, now: ['4@use'], wait: '@with' }, { a: 'end', f: 1, s: 'fill:#fff' });
    return { s: s, dy: -4, go: t.act(5, [{ id: 'g7g', at: function () { return { x: 640, y: 308, z: -220 }; } }].concat([['a', 0], ['b', 1]].map(function (b) { return { id: 'g7' + b[0], at: function () { return q(b[1]); }, m: b[1] ? { 5: function () { return hop(q(1), L(5, '@work', 0), 12); } } : {} }; })).concat([{ id: 'g7c', at: function (n) { return (n < 2 || n > 4) && q(2); }, m: { 2: function () { return t.goes(q(2), L(2, '@jumps', 0)); }, 5: function () { var a = L(5, '@closes', 0); return t.comes(q(2), a, [[a + 260, mix(q(2), { y: 200, z: 26 }), v.IO], [a + 640, q(2)]]); } } }, { id: 'g7x', at: function (n) { return n > 1 && n < 5 && q(2); }, m: { 2: function () { var a = L(2, '@jumps', 0); return t.comes(q(2), a, [[a + 300, q(2)]]); }, 5: function () { return t.goes(q(2), L(5, '@closes', 0)); } } }, { id: 'g7e', at: function (n) { return n > 1 && E; }, m: { 2: function () { return v.drop(E, L(2, '@error', 0), 640, 130); } } }])) };
  };

  // step 8: three answers, and a check that turns a bad number into an error
  S[8] = function () {
    var s = '', X = 96, W = 1088, xs = [236, 640, 1044], q = function (i) { return { x: xs[i], y: 178, z: 0, rx: -14, ry: -4 }; };
    s += v.scene(v.shade('g8g', 1080, 60, .1) + v.solid('g8a', '200', 230, 100, 'mint', { d: 62, fs: 42, r: 19 }) + v.solid('g8b', '404', 230, 100, 'sand', { d: 62, fs: 42, r: 19 }) + v.solid('g8y', '404', 230, 100, 'clay', { d: 62, fs: 42, r: 19 }) + v.solid('g8c', 'An error', 250, 100, 'clay', { d: 62, fs: 34, r: 19 }), { on: 0 }, 'g8', [2600, '50% 26%']) + part(label(236, 266, 'Good'), { on: 2, now: ['2@good'], wait: '@good' }) + part(label(640, 266, 'Not found'), { on: 2, now: ['2@found'], wait: '@found' }) + w.ar('M768,180 H890', [904, 180], { on: 5, wait: '@raise' }) + part(label(1044, 266, 'You can catch it'), { on: 5, now: ['5@catch'], wait: '@catch' });
    s += w.term(X, 300, W, 190, 'uv run python pya/http_demo.py', { on: 1, now: [], wait: '@call' }) + [["200 {'payment_id': 'P-1001', 'status': 'settled'}", 2, '@good', ['2@two'], 0], ["404 {'error': 'unknown payment', 'payment_id': 'P-9999'}", 3, '@four', ['3@answer', '4@text'], 0], ['HTTPStatusError: 404', 5, '@raise', ['5@number'], 1]].map(function (r, i) { return w.cmd(X + 12, 376 + i * 43, W - 24, nb(r[0]), { on: r[1], now: r[3], wait: r[2] }, r[4]); }).join('');
    s += t.duo(X, 508, 530, 'Python raises nothing here', 'It is only an answer', { on: 3, now: ['3@not', '4@forget'], wait: '@not' }, BAD, 0, { on: 3, wait: '@only' }) + t.duo(X + 558, 508, 530, 'resp.raise_for_status()', 'A bad number becomes an error', { on: 5, now: ['5@method'], wait: '@method' }, GREEN, 0, { on: 5, wait: '@bad' }) + w.note(X, 632, 'Library: httpx', { on: 1, wait: '@library' });
    return { s: s, dy: -4, go: t.act(5, [{ id: 'g8g', at: function () { return { x: 640, y: 262, z: -220 }; } }, { id: 'g8a', at: function (n) { return n > 1 && q(0); }, m: { 2: function () { return v.drop(q(0), L(2, '@two', 0), 640, 130); } } }, { id: 'g8b', at: function (n) { return n > 1 && n < 5 && q(1); }, m: { 2: function () { return v.drop(q(1), L(2, '@four', 0), 640, 130); }, 5: function () { return t.goes(q(1), L(5, '@raise', 0)); } } }, { id: 'g8y', at: function (n) { return n > 4 && q(1); }, m: { 5: function () { var a = L(5, '@raise', 0); return t.comes(q(1), a, [[a + 300, q(1)]]); } } }, { id: 'g8c', at: function (n) { return n > 4 && q(2); }, m: { 5: function () { return v.drop(q(2), L(5, '@raise', 400), 640, 130); } } }]) };
  };

  // step 9: a limit of two seconds
  S[9] = function () {
    var s = '', X = 96, W = 1088, FL = { x: 640, y: 286, z: 0, rx: -14, ry: -3 }, C1 = { x: 200, y: 212, z: 0, rx: -14, ry: -3 }, AN = { x: 1080, y: 212, z: 0, rx: -14, ry: -3 }, LM = { x: 560, y: 196, z: 0, rx: -14, ry: -10 }, W1 = function (x) { return { x: x, y: 236, z: 40, rx: -14, ry: -3 }; };
    s += v.scene(v.shade('g9g', 1100, 70, .1) + v.solid('g9f', '', 1110, 18, 'slate', { d: 120, r: 9 }) + v.solid('g9c', 'Your call', 210, 96, 'sky', { d: 64, fs: 31, r: 18 }) + v.solid('g9a', 'Answer', 190, 96, 'sand', { d: 64, fs: 31, r: 18 }) + v.solid('g9l', '2 seconds', 190, 150, 'clay', { d: 46, fs: 31, r: 19 }) + v.solid('g9w', 'Wait', 110, 52, 'mint', { d: 40, fs: 25, r: 13 }), { on: 0 }, 'g9', [2600, '50% 30%']) + w.txt(1080, 340, 'After 5 seconds', { on: 2, off: 4, now: ['2@five'], wait: '@five' }, mid);
    s += t.duo(X, 366, 530, 'With no word from you: 5 seconds', 'For each step of the call', { on: 2, now: ['2@five'], wait: '@five' }, EDGE, 0, { on: 2, wait: '@step' }) + t.duo(X + 558, 366, 530, 'A customer is on the phone', 'That is a long time', { on: 3, now: ['3@customer'], wait: '@customer' }, BAD, 0, { on: 3, wait: '@long' });
    s += w.cmd(X, 506, W, nb('client = httpx.Client(timeout=2.0)'), { on: 4, now: ['4@limit', '6@read'], wait: '@writes' }) + w.cmd(X, 552, W, 'timed out: ReadTimeout', { on: 5, now: ['5@timeout'], wait: '@timeout' }, 1) + w.txt(X, 606, 'The screen can say: no answer yet', { on: 5, now: ['5@screen'], wait: '@say' }, w.G);
    return { s: s, go: t.act(6, [{ id: 'g9g', at: function () { return { x: 640, y: 316, z: -240 }; } }, { id: 'g9f', at: function () { return FL; } }, { id: 'g9c', at: function () { return C1; } }, { id: 'g9a', at: function (n) { return n > 0 && (n > 3 ? mix(AN, { o: .3 }) : AN); }, m: { 1: function () { return v.drop(AN, L(1, '@late', 0), 640, 140); }, 4: function () { var a = L(4, '@limit', 0); return [[0, AN], [a, AN], [a + 500, mix(AN, { o: .3 })]]; } } }, { id: 'g9l', at: function (n) { return n > 3 && LM; }, m: { 4: function () { return v.drop(LM, L(4, '@limit', 0), 700, 170); } } }, { id: 'g9w', at: function (n) { return n > 1 && W1(n > 3 ? 404 : 920); }, m: { 2: function () { var a = L(2, '@waits', 0); return [[0, mix(W1(370), { o: 0 })], [a, mix(W1(370), { o: 0 }), v.OUT], [a + 260, W1(370), 'linear'], [a + 2600, W1(920)]]; }, 4: function () { return [[0, W1(920)], [200, W1(920), v.IO], [1000, W1(404)]]; }, 5: function () { return hop(W1(404), L(5, '@over', 0), 12); } } }]) };
  };
})();

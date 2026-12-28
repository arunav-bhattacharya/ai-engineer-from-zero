/* The 3D diagrams: step 5 (five steps of the script), step 6 (one run, one file), step 7 (two scores), step 15 (the whole picture) */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = t.cols, OK = C.OK, BAD = C.BAD, SAND = C.SAND, BLUE = C.BLUE, CLAY = C.CLAY, CAM = [2600, '50% 40%'], GONE = { x: 0, y: 0, o: 0 };
  var tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, P3 = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -12, ry: -12 }; };
  var up = function (id, mv, q, a) { v.move(id, mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { y: q.y - 14, z: (q.z || 0) + 40 }), v.IO], [a + 640, q]]); };

  var SG = function (n) { return k.signed({ Data: 'database', Money: 'cost', Search: 'find', Tasks: 'test', Report: 'document' }[n], n, 28); };
  S[5] = function () {
    k.dir = 'bill-app';
    var s = '', N = [['Data', 'clean test data', 2, '@one', 'blue'], ['Money', '22 tests in code', 2, '@two', 'mint'], ['Search', 'finds the text?', 3, '@three', 'sky'], ['Tasks', '23 tasks, 3 times', 4, '@four', 'violet'], ['Report', 'one file', 4, '@five', 'sky']], at = function (i) { return P3(196 + i * 222, 214); };
    s += v.scene(v.shade('f5s', 1100, 50, .1) + N.map(function (q, i) { return v.solid('f5a' + i, SG(q[0]), 176, 122, q[4], { fs: 28, d: 60, r: 18 }); }).join('') + v.solid('f5h', SG('Search'), 176, 122, 'clay', { fs: 28, d: 60, r: 18 }) + [3, 4].map(function (i) { return v.solid('f5w' + i, SG(N[i][0]), 176, 122, 'slate', { fs: 28, d: 60, r: 18 }); }).join(''), { on: 0 }, 'f5cam', CAM);
    N.forEach(function (q, i) { var x = 196 + i * 222; s += k.num(x, 330, i + 1, { on: 1, wait: L(1, '@five') + i * 160 }) + w.txt(x, 378, q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, { a: 'middle' }); if (i < 4) s += w.ar('M' + (x + 100) + ',330 H' + (x + 108), [x + 120, 330], { on: 1, wait: L(1, '@five') + i * 160 }); });
    s += w.term(96, 412, 1088, 104, 'Terminal', { on: 1, now: ['1@script'], wait: 0 }) + w.typ('ty5', 110, 488, 1060, '$ zsh helper/checkpoint.sh', { on: 1, now: [], wait: 0 }, L(1, '@one'), 46);
    s += w.block(96, 544, 532, 66, 'Step 3 breaks: stop here', BAD[0], BAD[1], { on: 5, now: ['5@breaks', '5@stops'], wait: '@breaks' }) + w.block(652, 544, 532, 66, 'Steps 4 and 5 do not run', '#F3F5F9', '#C3CAD8', { on: 5, now: ['5@later'], wait: '@later' });
    function rest(n) { v.move('f5s', false, [[0, P3(640, 306, -200)]]); N.forEach(function (q, i) { v.move('f5a' + i, false, [[0, n && i > 1 ? GONE : at(i)]]); }); v.move('f5h', false, [[0, n ? at(2) : GONE]]); [3, 4].forEach(function (i) { v.move('f5w' + i, false, [[0, n ? at(i) : GONE]]); }); }
    return k.typed({ s: s, dy: 2, go: { 0: function () { rest(0); }, 1: function (mv) { rest(0); N.forEach(function (q, i) { v.move('f5a' + i, mv, v.drop(at(i), L(1, '@five') - 300 + i * 160, 560, 100)); }); }, 2: function (mv) { rest(0); up('f5a0', mv, at(0), L(2, '@one')); up('f5a1', mv, at(1), L(2, '@two')); }, 3: function (mv) { rest(0); up('f5a2', mv, at(2), L(3, '@three')); }, 4: function (mv) { rest(0); up('f5a3', mv, at(3), L(4, '@four')); up('f5a4', mv, at(4), L(4, '@five')); },
      5: function (mv) { rest(1); if (!mv) return; var a = L(5, '@breaks'), b = L(5, '@later'); [[2, 'f5h', a], [3, 'f5w3', b], [4, 'f5w4', b + 200]].forEach(function (q) { v.move('f5a' + q[0], true, [[0, at(q[0])], [q[2], at(q[0])], [q[2] + 1, tiny(at(q[0]))]]); v.move(q[1], true, [[0, tiny(at(q[0]))], [q[2], tiny(at(q[0]))], [q[2] + 1, at(q[0])]]); }); } } }, 5);
  };

  // step 6: three runs; the report belongs to exactly one of them
  S[6] = function () {
    var s = '', X = [230, 520, 810], G = X.map(function (x) { return P3(x, 214); }), IN = G.map(function (g) { return v.on(g, { x: 0, y: 6, z: -14 }); }), R = P3(1080, 214, 10), T = ['09:00', '11:00', '14:00'];
    s += v.scene(v.shade('r7s', 900, 46, .1) + X.map(function (x, i) { return v.glass('r7g' + i, 220, 140, '', { d: 80, r: 24, e: 7 }); }).join('') + v.solid('r7b0', '100%', 150, 84, 'sky', { d: 46, r: 16, fs: 28 }) + v.solid('r7b1', 'Error', 150, 84, 'clay', { d: 46, r: 16, fs: 28 }) + v.solid('r7b2', '87%', 150, 84, 'mint', { d: 46, r: 16, fs: 28 }) + v.solid('r7r', SG('Report'), 170, 120, 'violet', { d: 54, r: 18, fs: 28, sub: '14:00' }), { on: 0 }, 'r7cam', CAM);
    s += X.map(function (x, i) { return w.txt(x, 336, 'Run ' + T[i], { on: 1, now: i === 2 ? ['1@name'] : [], wait: L(1, '@name') + i * 220 }, { a: 'middle', s: 'font-weight:650' }); }).join('') + w.ar('M932,214 H966', [978, 214], { on: 3, wait: '@exactly' }, GREEN);
    s += w.ide(96, 372, 1088, 142, 'checkpoint.sh', { on: 1, now: ['1@script'], wait: '@line' }) + w.src(110, 448, 1060, 6, 'RUN_ID=$(' + k.tokd.f('date') + ' +%Y%m%d-%H%M%S)', { on: 1, now: ['1@date', '1@name'], wait: '@name' }) + w.src(110, 488, 1060, 19, 'uv run python -m helper.checkpoint --run ' + k.tokd.s('"$RUN"'), { on: 3, now: ['3@report', '3@exactly'], wait: '@report' });
    s += w.block(96, 534, 532, 70, 'A broken run: no report', BAD[0], BAD[1], { on: 4, now: ['4@broken'], wait: '@broken' }) + w.block(652, 534, 532, 70, 'An error is better than an old number', OK[0], OK[1], { on: 4, now: ['4@better'], wait: '@better' });
    function rest(n) { v.move('r7s', false, [[0, P3(520, 312, -200)]]); X.forEach(function (x, i) { v.move('r7g' + i, false, [[0, G[i]]]); v.move('r7b' + i, false, [[0, n > 0 ? IN[i] : GONE]]); }); v.move('r7r', false, [[0, n > 1 ? R : GONE]]); }
    return { s: s, dy: 2, go: { 0: function () { rest(0); }, 1: function (mv) { rest(0); X.forEach(function (x, i) { var a = L(1, '@name') + i * 220; v.move('r7g' + i, mv, [[0, tiny(G[i])], [a, tiny(G[i]), v.OUT], [a + 520, G[i]]]); }); }, 2: function (mv) { rest(1); X.forEach(function (x, i) { v.move('r7b' + i, mv, v.drop(IN[i], L(2, '@results') + i * 260, 560, 100)); }); }, 3: function (mv) { rest(2); if (!mv) return; var a = L(3, '@exactly'); v.move('r7r', true, [[0, tiny(R)], [a, tiny(R), v.OUT], [a + 540, R]]); }, 4: function (mv) { rest(2); up('r7b1', mv, IN[1], L(4, '@broken')); } } };
  };

  // step 7: three tasks, three runs each
  S[7] = function () {
    var s = '', Y = [166, 254, 342], X = [420, 540, 660], RW = [[1, 1, 1], [1, 0, 1], [0, 0, 0]], N = ['pay-water', 'late-fee', 'max-payment'], at = function (r, c) { return P3(X[c], Y[r]); };
    s += v.scene(RW.map(function (q, r) { return q.map(function (g, c) { return v.solid('t7' + r + c, g ? 'ok' : 'no', 96, 60, g ? 'mint' : 'clay', { d: 34, r: 13, fs: 24 }); }).join(''); }).join(''), { on: 0 }, 't7cam', CAM);
    s += N.map(function (n, r) { return w.txt(110, Y[r] + 8, n, { on: 1, now: r === 1 ? ['4@late'] : [], wait: 300 + r * 160 }, B); }).join('');
    s += part(text(860, 120, 'Strict', { a: 'middle', c: 'k' }), KP({ on: 2, wait: '@strict' })) + part(text(1060, 120, 'Soft', { a: 'middle', c: 'k' }), KP({ on: 3, wait: '@next' }));
    s += [[1, 1], [0, 1], [0, 0]].map(function (q, r) { return (q[0] ? w.ok : w.no)(860, Y[r], { on: 2, wait: L(2, '@counts') + r * 240 }) + (q[1] ? w.ok : w.no)(1060, Y[r], { on: 3, wait: L(3, '@here') + r * 240 }); }).join('');
    s += k.duo(96, 412, 532, 'Strict: 87%', '20 of 23 tasks: all three runs pass', { on: 1, now: ['1@eighty', '2@strict'], wait: '@eighty' }, '#84749B', 0, { on: 1, wait: '@twenty' }) + k.duo(652, 412, 532, 'Soft: 91%', '21 of 23 tasks: one good run is enough', { on: 3, now: ['3@ninety'], wait: '@ninety' }, '#8DA3C4', 0, { on: 3, wait: '@good' });
    s += w.block(96, 536, 1088, 66, 'The gap: answers that depend on luck', SAND[0], SAND[1], { on: 5, now: ['5@gap', '5@luck'], wait: '@gap' });
    function rest() { RW.forEach(function (q, r) { q.forEach(function (g, c) { v.move('t7' + r + c, false, [[0, at(r, c)]]); }); }); }
    return { s: s, dy: 2, go: { 0: rest, 1: function (mv) { rest(); RW.forEach(function (q, r) { q.forEach(function (g, c) { v.move('t7' + r + c, mv, v.drop(at(r, c), 300 + (r * 3 + c) * 110, 480, 70)); }); }); }, 2: rest, 3: rest, 4: function (mv) { rest(); up('t711', mv, at(1, 1), L(4, '@failed')); }, 5: rest } };
  };

  S[15] = function () {
    var s = '', at = function (i) { return P3(170 + i * 112, 190); }, R = P3(1010, 196, 10), CO = ['blue', 'mint', 'sky', 'violet', 'sky'];
    s += v.scene(v.shade('y15s', 600, 40, .1) + CO.map(function (c, i) { return v.solid('y15b' + i, String(i + 1), 92, 96, c, { d: 50, r: 15, fs: 28 }); }).join('') + v.solid('y15r', '87% and 91%', 300, 146, 'mint', { d: 60, r: 22, fs: 42, sub: 'run 14:00, and its code' }), { on: 0 }, 'y15cam', CAM);
    s += w.txt(124, 304, 'One script, from clean data', { on: 1, now: ['1@script'], wait: '@script' }, B) + w.ar('M690,190 H834', [846, 190], { on: 2, wait: '@report' }, GREEN) + part(k.label(1010, 304, 'Safety: 8 of 8'), { on: 2, now: ['2@safety'], wait: '@safety' });
    s += [['bitcoin', 2, '@three'], ['max-payment', 2, '@names'], ['late-fee', 2, '@names+300']].map(function (q, i) { return w.block(96 + i * 371, 336, 346, 58, q[0], BAD[0], BAD[1], { on: 2, now: ['2@names', '3@three'], wait: q[2] }); }).join('') + w.txt(96, 434, '20 of 23 pass each time, and you know why 3 do not', { on: 3, now: ['3@twenty'], wait: '@twenty' }, B);
    s += part('<rect x="96" y="472" width="1088" height="128" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 520, 'Your turn', B), KP({ on: 4, wait: 0 })) + k.num(286, 512, 1, { on: 4, wait: '@take' }) + w.txt(314, 520, 'Take the last number that you showed to somebody', { on: 4, now: [], wait: '@take' }) + k.num(286, 566, 2, { on: 5, wait: 0 }) + w.txt(314, 574, 'Which run, and which version of the code?', { on: 5, wait: '@name' });
    function rest(n) { v.move('y15s', false, [[0, P3(394, 274, -160)]]); CO.forEach(function (c, i) { v.move('y15b' + i, false, [[0, n ? at(i) : GONE]]); }); v.move('y15r', false, [[0, n > 1 ? R : GONE]]); }
    return { s: s, dy: 6, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); CO.forEach(function (c, i) { v.move('y15b' + i, mv, v.drop(at(i), L(1, '@script') + i * 160, 520, 80)); }); }, 2: function (mv) { rest(2); if (!mv) return; var a = L(2, '@report'); v.move('y15r', true, [[0, tiny(R)], [a, tiny(R), v.OUT], [a + 560, R]]); }, 3: function () { rest(2); }, 4: function () { rest(2); }, 5: function () { rest(2); } } };
  };
})();

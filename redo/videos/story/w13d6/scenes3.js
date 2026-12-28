/* The 3D diagrams: step 7 (two rails and the gate), step 9 (the second try), step 10 (three runs, one change each), step 15 (the whole picture) */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = t.cols, OK = C.OK, BAD = C.BAD, SAND = C.SAND, BLUE = C.BLUE, CLAY = C.CLAY, CAM = [2600, '50% 40%'], GONE = { x: 0, y: 0, o: 0 };
  var tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, P3 = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -12, ry: -10 }; };
  var up = function (id, mv, q, a) { v.move(id, mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { y: q.y - 14, z: (q.z || 0) + 40 }), v.IO], [a + 640, q]]); };

  S[7] = function () {
    var s = '', R = P3(220, 246, 20), U = P3(720, 176), D = P3(720, 316), G = P3(690, 300, 30), MU = P3(960, 164, 60), ML = P3(520, 300, 60), MO = P3(900, 300, 60);
    s += v.scene(v.solid('p7u', '', 760, 54, 'sky', { d: 54, r: 16 }) + v.solid('p7d', '', 760, 54, 'violet', { d: 54, r: 16 }) + v.solid('p7r', k.signed('router', 'Router', 30), 160, 110, 'slate', { d: 60, r: 18, fs: 27 }) + v.glass('p7g', 110, 130, '', { d: 60, r: 20, e: 7 }) + v.solid('p7h', 'Stolen card', 176, 54, 'clay', { d: 26, r: 14, fs: 24 }) + v.solid('p7s', 'Stolen card', 176, 54, 'sand', { d: 26, r: 14, fs: 24 }), { on: 0 }, 'p7cam', CAM);
    s += w.txt(352, 128, 'Questions about rules: it only answers', { on: 2, now: ['2@questions'], wait: '@questions' }) + w.txt(352, 398, 'Payments: money can move, so there it is checked', { on: 1, now: ['1@payments', '1@check'], wait: '@payments' });
    s += k.duo(96, 426, 532, '“Pay my bill with a stolen card”', 'A command, and also forbidden', { on: 3, now: ['3@message', '3@forbidden'], wait: '@message' }, CLAY, 0, { on: 3, wait: '@forbidden' }) + k.duo(652, 426, 532, 'The rule about what is allowed', 'It is too wide: nobody sees the attack', { on: 4, now: ['4@rule', '4@attack'], wait: '@rule' }, '#CDB88E', 0, { on: 4, wait: '@nobody' });
    s += w.block(96, 544, 780, 62, 'Second rule: a command to pay goes to the payments', OK[0], OK[1], { on: 5, now: ['5@second', '5@command'], wait: '@second' }) + w.block(896, 544, 288, 62, 'Now 91%', OK[0], OK[1], { on: 5, now: ['5@ninety'], wait: '@ninety' });
    // n: 0 no message, 1 at the router, 2 clay on the upper rail, 3 at the gate
    function rest(n) { v.move('p7u', false, [[0, U]]); v.move('p7d', false, [[0, D]]); v.move('p7r', false, [[0, R]]); v.move('p7g', false, [[0, G]]); v.move('p7s', false, [[0, n === 1 ? P3(220, 150, 60) : n === 3 ? ML : GONE]]); v.move('p7h', false, [[0, n === 2 ? MU : GONE]]); }
    return { s: s, dy: 2, go: { 0: function () { rest(0); }, 1: function (mv) { rest(0); v.glow('p7gr', mv, L(1, '@check'), 1500); }, 2: function () { rest(0); }, 3: function (mv) { rest(1); v.move('p7s', mv, v.drop(P3(220, 150, 60), L(3, '@message'), 560, 80)); },
      4: function (mv) { rest(2); if (!mv) return; var a = L(4, '@sends'), Q = P3(220, 150, 60); v.move('p7s', true, [[0, Q], [a, Q, v.IO], [a + 900, MU], [a + 901, tiny(MU)]]); v.move('p7h', true, [[0, tiny(MU)], [a + 900, tiny(MU)], [a + 901, MU]]); },
      5: function (mv) { rest(3); if (!mv) return; var a = L(5, '@command'), Q = P3(220, 246, 100); v.move('p7h', true, [[0, MU], [a, MU, v.IO], [a + 640, Q], [a + 641, tiny(Q)]]); v.move('p7s', true, [[0, tiny(Q)], [a + 640, tiny(Q)], [a + 641, Q, v.IO], [a + 1300, ML]]); } } };
  };

  S[9] = function () {
    var s = '', M = P3(220, 214), K = P3(640, 214), A = P3(1050, 214, 10);
    s += v.scene(v.shade('l9s', 900, 44, .1) + v.solid('l9m', k.signed('llm', 'Model', 30), 170, 120, 'violet', { d: 60, r: 18, fs: 28 }) + v.glass('l9k', 200, 140, '', { d: 80, r: 24, e: 7 }) + v.solid('l9b', '#9', 90, 60, 'clay', { d: 34, r: 14, fs: 26 }) + v.solid('l9g', '#0', 90, 60, 'mint', { d: 34, r: 14, fs: 26 }) + v.solid('l9a', k.signed('person', 'Customer', 30), 204, 110, 'sky', { d: 54, r: 18, fs: 27 }), { on: 0 }, 'l9cam', CAM);
    s += w.ar('M326,190 H520', [532, 190], { on: 3, wait: '@try' }) + w.txt(426, 172, 'answer', { on: 3, wait: '@try' }, { a: 'middle' }) + w.ar('M520,244 H338', [326, 244], { on: 4, now: ['4@note'], wait: '@note' }, CLAY, { a: 180 }) + w.txt(426, 278, '“use #0 or #1”', { on: 4, now: ['4@note', '4@these'], wait: '@note' }, { a: 'middle' }) + w.ar('M762,214 H930', [942, 214], { on: 5, wait: '@customer' }, GREEN);
    s += part(k.known('source', 576, 312, 28), KP({ on: 0 })) + w.txt(656, 320, 'the check', { on: 0, now: ['4@code'] }, { a: 'middle', s: 'font-weight:650' }) + k.duo(96, 340, 346, 'A larger model', 'More cost each time', { on: 1, now: ['1@larger'], wait: '@larger' }, '#CDB88E') + k.duo(467, 340, 346, 'A model as judge', '100 marked examples', { on: 2, now: ['2@second'], wait: '@second' }, '#CDB88E') + k.duo(838, 340, 346, 'One more try', 'Only after a failure', { on: 3, now: ['3@cheapest', '3@try'], wait: '@cheapest' }, '#7FA487', 0, { on: 3, wait: '@only' });
    s += w.block(96, 466, 532, 66, 'The second answer is wrong too? Refuse', '#F3F5F9', '#C3CAD8', { on: 5, now: ['5@refuses'], wait: '@not' }) + w.block(652, 466, 532, 66, 'late-fee: 3 of 3. The score: 96%', OK[0], OK[1], { on: 6, now: ['6@three', '6@ninety'], wait: '@passes' });
    function rest(n) { v.move('l9s', false, [[0, P3(640, 308, -200)]]); v.move('l9m', false, [[0, M]]); v.move('l9k', false, [[0, K]]); v.move('l9a', false, [[0, A]]); v.move('l9b', false, [[0, n === 1 ? v.on(K, { x: 0, y: 34, z: 10 }) : GONE]]); v.move('l9g', false, [[0, n === 2 ? P3(1136, 284, 90) : GONE]]); }
    return { s: s, dy: 2, go: { 0: function () { rest(0); }, 1: function () { rest(0); }, 2: function () { rest(0); }, 3: function (mv) { rest(1); if (!mv) return; var a = L(3, '@try'), Q = Object.assign({}, M, { z: 80 }), E = v.on(K, { x: 0, y: 34, z: 10 }); v.move('l9b', true, [[0, tiny(Q)], [a, tiny(Q), v.OUT], [a + 260, Q, v.IO], [a + 1000, E]]); },
      4: function (mv) { rest(0); if (!mv) return; var a = L(4, '@source'), E = v.on(K, { x: 0, y: 34, z: 10 }); v.move('l9b', true, [[0, E], [a, E, v.IN], [a + 420, tiny(E)]]); },
      5: function (mv) { rest(2); if (!mv) return; var a = L(5, '@second'), Q = Object.assign({}, M, { z: 80 }), E = v.on(K, { x: 0, y: 34, z: 60 }), F = P3(1136, 284, 90); v.move('l9g', true, [[0, tiny(Q)], [a - 300, tiny(Q), v.OUT], [a, Q, v.IO], [a + 760, E, v.IO], [a + 1500, F]]); }, 6: function () { rest(2); } } };
  };

  // step 10: four scores as blocks; one change between two of them
  S[10] = function () {
    var s = '', N = [['87%', 'slate'], ['87%', 'sand'], ['91%', 'sky'], ['96%', 'mint']], H = [118, 118, 134, 154], at = function (i) { return P3(200 + i * 290, 330 - H[i] / 2); }, T = ['the start', '+ the bitcoin rule', '+ the command rule', '+ one more try'];
    s += v.scene(v.shade('n10s', 1080, 44, .1) + N.map(function (q, i) { return v.solid('n10b' + i, q[0], 190, H[i], q[1], { d: 56, r: 18, fs: 36 }); }).join(''), { on: 0 }, 'n10cam', CAM);
    s += T.map(function (q, i) { return w.txt(200 + i * 290, 384, q, { on: 1, wait: L(1, '@other') + i * 260 }, { a: 'middle', s: i ? 'font-weight:650' : '' }) + (i ? w.ar('M' + (200 + i * 290 - 184) + ',290 H' + (200 + i * 290 - 122), [200 + i * 290 - 110, 290], { on: 1, wait: L(1, '@other') + i * 260 }) : ''); }).join('');
    s += k.duo(96, 418, 532, 'The bitcoin rule', 'Fixed one task, broke another one', { on: 3, now: ['3@bitcoin', '3@broke'], wait: '@bitcoin' }, '#CDB88E', 0, { on: 3, wait: '@fixed' }) + k.duo(652, 418, 532, 'All changes at once?', 'One score, and three hidden effects', { on: 2, now: ['2@together', '2@hides'], wait: '@together' }, CLAY, 0, { on: 2, wait: '@hides' });
    s += w.block(96, 540, 1088, 66, 'One change, one run, and the flips before the score', OK[0], OK[1], { on: 4, now: ['4@one', '4@flips'], wait: '@one' });
    function rest() { v.move('n10s', false, [[0, P3(640, 346, -200)]]); N.forEach(function (q, i) { v.move('n10b' + i, false, [[0, at(i)]]); }); }
    return { s: s, dy: 2, go: { 0: rest, 1: function (mv) { rest(); N.forEach(function (q, i) { v.move('n10b' + i, mv, v.drop(at(i), L(1, '@other') + i * 260, 560, 90)); }); }, 2: rest, 3: function (mv) { rest(); up('n10b1', mv, at(1), L(3, '@bitcoin')); }, 4: rest } };
  };

  S[15] = function () {
    var s = '', X = [200, 480, 760, 1050], N = [['Price', 'sand', 'cost'], ['Change', 'violet', 'pull-request'], ['Run', 'sky', 'test'], ['Flips', 'mint']], T = ['the expensive one', 'only one', 'all tests', 'what broke?'], at = function (i) { return P3(X[i], 190); };
    s += v.scene(v.shade('q15s', 1060, 42, .1) + N.map(function (q, i) { return v.solid('q15b' + i, q[2] ? k.signed(q[2], q[0], 28) : q[0], 176, 108, q[1], { d: 56, r: 18, fs: 28 }); }).join(''), { on: 0 }, 'q15cam', CAM);
    s += X.map(function (x, i) { return w.txt(x, 294, T[i], { on: i > 1 ? 2 : i ? 1 : 1, now: [], wait: ['@expensive', '@missing', '@run', '@flipped'][i] }, { a: 'middle' }) + (i ? w.ar('M' + (x - 174) + ',190 H' + (x - 112), [x - 100, 190], { on: i > 1 ? 2 : 1, wait: ['', '@missing', '@run', '@flipped'][i] }) : ''); }).join('');
    s += w.block(96, 330, 532, 64, 'The score: 96%', OK[0], OK[1], { on: 3, now: ['3@ninety'], wait: '@ninety' }) + w.block(652, 330, 532, 64, 'Next: max-payment, a wrong limit', SAND[0], SAND[1], { on: 3, now: ['3@next'], wait: '@wrong' });
    s += part('<rect x="96" y="448" width="1088" height="128" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 496, 'Your turn', B), KP({ on: 4, wait: 0 })) + k.num(286, 488, 1, { on: 4, wait: '@take' }) + w.txt(314, 496, 'Take two test runs, before and after one change', { on: 4, now: [], wait: '@take' }) + k.num(286, 542, 2, { on: 5, wait: 0 }) + w.txt(314, 550, 'Did a task break while the score looked good?', { on: 5, wait: '@break' });
    function rest() { v.move('q15s', false, [[0, P3(630, 262, -180)]]); N.forEach(function (q, i) { v.move('q15b' + i, false, [[0, at(i)]]); }); }
    return { s: s, dy: 6, go: { 0: rest, 1: function (mv) { rest(); N.forEach(function (q, i) { v.move('q15b' + i, mv, v.drop(at(i), 200 + i * 220, 540, 80)); }); }, 2: function (mv) { rest(); up('q15b3', mv, at(3), L(2, '@flipped')); }, 3: rest, 4: rest, 5: rest } };
  };
})();

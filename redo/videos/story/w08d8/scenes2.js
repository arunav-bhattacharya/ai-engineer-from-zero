/* The 3D diagrams: tracks, gates and solid blocks, as in the opening (steps 5, 6, 7, 9, 12 and 15). */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.w3, z = k.o8, w = k.work, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, T = z.T, up = z.up, tiny = z.tiny;
  var P = function (x, y, d, more) { return Object.assign({ x: x, y: y, z: d || 0, rx: -10, ry: -8 }, more); };
  var TOOL = [['Search rules', 'sand'], ['Search questions', 'sand'], ['Find bills', 'sky'], ['Check a payment', 'sky'], ['Plan a payment', 'sky']];

  // step 5: the fixed steps on a rail, and the model with its tools
  S[5] = function () {
    var s = '', M = P(310, 446), TP = TOOL.map(function (q, i) { return i < 2 ? P(630 + i * 250, 352) : P(630 + (i - 2) * 222, 490); }), R = [P(250, 180), P(520, 180), P(790, 180)], A = P(1080, 180), RAIL = P(640, 206, -46);
    s += t.txt(96, 126, 'The pipeline: the clerk', { on: 1, wait: 0 }, B) + t.txt(96, 326, 'The agent: the librarian', { on: 1, wait: '@librarian' }, B);
    s += v.scene(v.solid('a5r', '', 1040, 14, 'slate', { d: 60, r: 7 }) + ['Search', 'Check', 'Write'].map(function (q, i) { return v.solid('a5s' + i, (i + 1) + '. ' + q, 210, 74, 'sky', { d: 40, fs: 26 }); }).join('') + v.solid('a5a', k.signed('answer', 'Answer', 27), 180, 74, 'mint', { d: 40, fs: 26 }) + v.solid('a5m', k.signed('llm', 'Model', 32), 200, 132, 'violet', { d: 60, fs: 30 }) + TOOL.map(function (q, i) { return v.solid('a5t' + i, q[0], i < 2 ? 228 : 206, 76, q[1], { d: 40, fs: 22 }); }).join('') + v.solid('a5b', '', 38, 38, 'blue', { d: 24, r: 19 }), { on: 0 }, 'a5cam', [2600, '50% 40%']);
    s += t.tag('Your code runs the tool', 310, 556, { on: 3, now: ['3@code'], wait: '@code' }) + t.tag('Two for the help texts', 760, 418, { on: 4, now: ['4@help'], wait: '@help' }) + t.tag('Three for bills and payments', 844, 556, { on: 4, now: ['4@bills'], wait: '@bills' }) + t.tag('It can go in circles', 310, 610, { on: 6, now: ['6@circles'], wait: '@circles' }) + t.tag('At most 6 model calls', 844, 610, { on: 6, now: ['6@six'], wait: '@six' });
    var things = [['a5r', up(1, RAIL)], ['a5a', up(1, A)], ['a5m', up(1, M)], ['a5b', function () { return 0; }]]; R.forEach(function (p, i) { things.push(['a5s' + i, up(1, p)]); }); TP.forEach(function (p, i) { things.push(['a5t' + i, up(i < 2 ? 2 : 4, p)]); });
    return { s: s, dy: 2, go: z.stage(things, {
      1: function () { v.move('a5r', true, v.slide(RAIL, 0, 600, 200)); R.concat([A]).forEach(function (p, i) { v.move(i < 3 ? 'a5s' + i : 'a5a', true, v.drop(p, 250 + i * 160, 540, 120)); }); v.move('a5m', true, v.drop(M, T(1, '@agent', -200), 640, 150)); },
      2: function () { [0, 1].forEach(function (i) { v.move('a5t' + i, true, v.slide(TP[i], T(2, '@search', i * 180 - 100), 620, 240)); }); },
      4: function () { [0, 1].forEach(function (i) { z.lift('a5t' + i, TP[i], T(4, '@two', i * 100)); }); [2, 3, 4].forEach(function (i) { v.move('a5t' + i, true, v.slide(TP[i], T(4, '@three', (i - 2) * 160 - 100), 620, 240)); }); },
      5: function () { var h = P(310, 372, 70), g = function (i) { return Object.assign({}, TP[i], { y: TP[i].y - 50, z: 70 }); }, a = T(5, '@picks', 0), K = [[0, Object.assign({ o: 0 }, h)], [a, Object.assign({ o: 0 }, h)], [a + 120, h, v.IO], [a + 700, g(3), v.IO], [a + 900, g(3), v.IO], [a + 1450, h, v.IO], [a + 1650, h, v.IO], [a + 2250, g(0), v.IO], [a + 2450, g(0), v.IO], [a + 3000, h], [a + 3150, Object.assign({}, h, { o: 0 })]]; v.move('a5b', true, K); },
      6: function () { z.lift('a5m', M, T(6, '@model', -100)); }
    }, 6) };
  };

  // step 6: the router
  S[6] = function () {
    var s = '', Y = [178, 330, 482], R = P(488, 330, 0, { ry: -22 }), MSG = ['Thanks, that helped', 'How much is the late fee?', 'My payment failed'], LB = ['direct', 'docs', 'account'], IN = function (i) { return P(254, Y[i]); }, SM = function (x, i, r) { return P(x, Y[i] + (r || 0), 0); };
    var A = [['b6a', 'A short answer', 'mint', 210, SM(767, 0), 3, '@answers']], D = [['b6d0', 'Search rules', 'sand', 210, SM(767, 1), 4, '@two'], ['b6d1', 'Search questions', 'sand', 210, SM(990, 1), 4, '@two']], C = TOOL.map(function (q, i) { return ['b6c' + i, q[0], q[1], i < 2 ? 210 : 172, i < 2 ? SM(767 + i * 223, 2, -36) : SM(748 + (i - 2) * 182, 2, 36), 5, '@five']; }), BL = A.concat(D, C);
    s += v.scene(v.shade('b6s', 360, 40, .12) + MSG.map(function (m, i) { return v.solid('b6m' + i, m, 326, 60, 'blue', { d: 26, fs: 23, r: 22 }); }).join('') + v.glass('b6r', 120, 440, '', { d: 86, r: 28, e: 9 }) + BL.map(function (q) { return v.solid(q[0], q[0] === 'b6a' ? k.signed('answer', q[1], 22) : q[1], q[3], 58, q[2], { d: 30, fs: 20 }); }).join(''), { on: 0 }, 'b6cam', [2600, '50% 44%']);
    s += t.tag('Router: one small call', 496, 590, { on: 1, now: ['1@router', '2@call'], wait: '@router' }, { icon: 'router' }) + LB.map(function (q, i) { return t.right(588, 640, Y[i], { on: 3 + i, wait: '@' + q }) + t.txt(603, Y[i] - 18, q, { on: 3 + i, wait: '@' + q }, { a: 'middle', s: 'font-weight:650' }); }).join('') + t.tag('No tool can pay here', 878, 383, { on: 6, now: ['6@never'], wait: '@never' });
    var things = [['b6s', up(1, { x: 500, y: 566, z: -200 })], ['b6r', up(1, R)]]; MSG.forEach(function (m, i) { things.push(['b6m' + i, up(i ? 3 + i : 1, IN(i))]); }); BL.forEach(function (q) { things.push([q[0], up(q[5], q[4])]); });
    var acts = { 1: function () { v.move('b6m0', true, v.slide(IN(0), 100, 620, -200)); v.move('b6r', true, v.drop(R, T(1, '@router', -300), 700, 200)); }, 2: function () { v.glow('b6rr', true, T(2, '@label', -100), 1400); }, 6: function () { D.forEach(function (q) { z.lift(q[0], q[4], T(6, '@fee', 0)); }); } };
    [3, 4, 5].forEach(function (n) { acts[n] = function () { if (n > 3) v.move('b6m' + (n - 3), true, v.slide(IN(n - 3), 0, 560, -200)); BL.filter(function (q) { return q[5] === n; }).forEach(function (q, j) { v.move(q[0], true, v.slide(q[4], T(n, q[6], j * 90 - 100), 560, -160)); }); }; });
    return { s: s, dy: 0, go: z.stage(things, acts, 6) };
  };

  // step 7: the words of the model, and the limit of the score
  S[7] = function () {
    var s = '', X = 420, W = 760, R = [['Can I pay with PayPal?', .71, 3, '@each'], ['weather tomorrow', .56, 6, '@weather'], ['who won the world cup', .44, 5, '@who']], Y = [360, 440, 520], bar = function (i) { return P(X + R[i][1] * W / 2, Y[i], 0, { ry: 0 }); }, G = P(X + .5 * W, 438, 30, { ry: -20 });
    s += k.duoI('pipeline', 96, 112, 530, 'The pipeline', '“Will you try it again?”', { on: 1, now: ['1@customer'], wait: 0 }) + k.duoI('agent', 654, 112, 530, 'The agent', '“retry a failed payment”', { on: 2, now: ['2@words'], wait: '@agent' }, 0, { on: 2, wait: '@retry' });
    s += t.txt(96, 276, 'The best score of each search', { on: 3, wait: '@score' }, B) + R.map(function (r, i) { return t.txt(96, Y[i] + 8, r[0], { on: r[2], wait: r[3] }) + t.txt(X + Math.max(r[1], .56) * W + 24, Y[i] + 8, r[1].toFixed(2), { on: r[2], wait: r[3] }, i === 2 ? { s: 'font-weight:650;fill:#8E4636' } : B); }).join('');
    s += v.scene(R.map(function (r, i) { return v.solid('c7b' + i, '', r[1] * W, 46, 'sky', { d: 30, r: 9 }); }).join('') + v.solid('c7x', '', R[2][1] * W, 46, 'clay', { d: 30, r: 9 }) + v.glass('c7g', 26, 250, '', { d: 80, r: 12, e: 6 }), { on: 3, wait: '@each' }, 'c7cam', [2600, '50% 60%']);
    s += t.tag('Limit: 0.5', X + .5 * W, 292, { on: 4, now: ['4@zero'], wait: '@zero' }) + t.tag('Warning, no text', 1066, 520, { on: 5, now: ['5@no'], wait: '@no' }) + t.tag('It passes', 996, 440, { on: 6, now: ['6@passes'], wait: '@passes' }) + t.note(96, 600, 'Real scores with nomic-embed-text', { on: 3, wait: '@score' });
    return { s: s, dy: 4, go: z.stage([['c7b0', up(3, bar(0))], ['c7b1', up(6, bar(1))], ['c7b2', function () { return 0; }], ['c7x', up(5, bar(2))], ['c7g', up(4, G)]], {
      3: function () { v.move('c7b0', true, v.slide(bar(0), T(3, '@each', 0), 700, -160)); }, 4: function () { v.move('c7g', true, v.drop(G, T(4, '@under', -300), 700, 200)); },
      5: function () { var a = T(5, '@who', -100), p = bar(2); z.swap('c7b2', 'c7x', p, Math.max(a + 800, T(5, '@zero', 0))); v.move('c7b2', true, v.slide(p, a, 700, -160).concat([[Math.max(a + 800, T(5, '@zero', 0)), p], [Math.max(a + 800, T(5, '@zero', 0)) + 1, tiny(p)]])); }, 6: function () { v.move('c7b1', true, v.slide(bar(1), T(6, '@weather', -100), 700, -160)); }
    }, 6) };
  };

  // step 9: three gates, and a reply that goes through
  S[9] = function () {
    var s = '', GX = [372, 674, 962], G = GX.map(function (x) { return P(x, 246, 30, { ry: -24 }); }), RP = [P(196, 250), P(526, 250), P(822, 250), P(1112, 250)], D = [['Check 1: text numbers', 'Did the agent see them?', 2, '@one', '@see'], ['Check 2: a source', 'Or a payment looked up?', 4, '@two', '@payment'], ['Check 3: enough text?', 'Only with a source', 6, '@three', '@source']];
    s += v.scene(v.shade('d9s', 1060, 44, .12) + G.map(function (p, i) { return v.glass('d9g' + i, 78, 250, '', { d: 84, r: 24, e: 8 }); }).join('') + v.solid('d9r', k.signed('answer', 'The reply', 26), 172, 84, 'sky', { d: 40, fs: 26 }), { on: 0 }, 'd9cam', [2600, '50% 36%']);
    s += D.map(function (d, i) { return z.duo(96 + i * 372, 408, 344, d[0], d[1], { on: d[2], now: [d[2] + d[3]], wait: d[3] }, NAVY, { on: d[2], wait: d[4] }); }).join('') + t.tag('No text number', 268, 540, { on: 3, now: ['3@nothing'], wait: '@no' }) + t.tag('A payment: it passes', 640, 540, { on: 5, now: ['5@passes'], wait: '@passes' }) + t.tag('No source: not used', 1012, 540, { on: 6, now: ['6@needs'], wait: '@needs' });
    s += t.tag('Nobody looks for the missing rule', 640, 604, { on: 7, now: ['7@missing'], wait: '@no' });
    var things = [['d9s', up(0, { x: 640, y: 376, z: -200 })], ['d9r', function (n) { return RP[n >= 6 ? 3 : n >= 5 ? 2 : n >= 3 ? 1 : 0]; }]]; G.forEach(function (p, i) { things.push(['d9g' + i, up(1, p)]); });
    var go = function (i, a) { z.way('d9r', [[0, RP[i]], [a, RP[i + 1], 1000]], 1000); };
    return { s: s, dy: 4, go: z.stage(things, {
      1: function () { G.forEach(function (p, i) { v.move('d9g' + i, true, v.drop(p, T(1, '@three', i * 180 - 100), 640, 170)); }); }, 2: function () { v.glow('d9g0r', true, T(2, '@one', -100), 1500); }, 3: function () { go(0, T(3, '@nothing', -300)); }, 4: function () { v.glow('d9g1r', true, T(4, '@two', -100), 1500); }, 5: function () { go(1, T(5, '@passes', -500)); }, 6: function () { v.glow('d9g2r', true, T(6, '@three', -100), 1400); go(2, T(6, '@source', 0)); }, 7: function () { z.lift('d9r', RP[3], T(7, '@missing', -100)); }
    }, 7) };
  };

  // step 12: the same 21 questions
  S[12] = function () {
    var s = '', X = 372, U = 30, R = [['Pipeline', 18, 'mint', 3, '@pipeline', '1'], ['Agent, lowest run', 13, 'sky', 4, '@thirteen', '4'], ['Agent, best run', 16, 'sky', 4, '@sixteen', '4'], ['Agent, repaired', 16, 'violet', 5, '@passes', '4']], Y = function (i) { return 268 + i * 66; }, bar = function (i) { return P(X + R[i][1] * U / 2, Y(i), 0, { ry: 0 }); };
    s += t.txt(96, 130, '21 test questions, the same model', { on: 1, wait: 0 }, B) + k.cells(114, 262, 21, 21, function () { return 'off'; }, { on: 1, off: 3, wait: '@twenty', step: 50 }, 34, 42) + z.duo(724, 98, 460, 'A reply passes with', 'The right facts and the right source', { on: 2, now: ['2@passes'], wait: '@passes' }, GREEN) + t.txt(X, 230, 'Passed', { on: 3, wait: 0 }, { c: 'k' }) + t.txt(1184, 230, 'Calls for a question', { on: 3, wait: '@call' }, { c: 'k', a: 'end' });
    s += R.map(function (r, i) { return t.rect(X, Y(i) - 22, 21 * U, 44, '#EEF2F9', { on: r[3], wait: r[4] }) + t.txt(96, Y(i) + 8, r[0], { on: r[3], wait: r[4] }, i ? {} : B) + t.txt(1184, Y(i) + 8, r[5], { on: r[3], wait: r[4] }, { a: 'end' }); }).join('') + v.scene(R.map(function (r, i) { return v.solid('e2b' + i, String(r[1]), r[1] * U, 44, r[2], { d: 30, fs: 24, r: 9 }); }).join(''), { on: 1 }, 'e2cam', [2600, '50% 50%']);
    s += t.tag('One search is enough for most', 300, 590, { on: 6, now: ['6@one'], wait: '@one' }) + t.tag('4 times as many calls', 1010, 590, { on: 7, now: ['7@four'], wait: '@costs' });
    return { s: s, dy: 2, go: z.stage(R.map(function (r, i) { return ['e2b' + i, up(r[3], bar(i))]; }), (function () { var a = {}; R.forEach(function (r, i) { var o = a[r[3]]; a[r[3]] = function () { if (o) o(); v.move('e2b' + i, true, v.slide(bar(i), T(r[3], r[4], 0), 720, -200)); }; }); return a; })(), 7) };
  };

  // step 15: the whole picture
  S[15] = function () {
    var s = '', Y = [150, 246, 342], R = P(330, 246, 0, { ry: -22 }), Q = P(166, 246), PI = P(700, 150), LK = P(560, 246), P2 = P(800, 246), AG = P(560, 342), CK = P(810, 342, 20, { ry: -22 }), AN = [P(1090, 150), P(1090, 246), P(1090, 342)];
    s += v.scene(v.solid('f5q', 'Question', 168, 62, 'blue', { d: 30, fs: 24, r: 22 }) + v.glass('f5r', 92, 290, '', { d: 76, r: 24, e: 8 }) + v.solid('f5p', k.signed('pipeline', 'Pipeline: one search', 25), 400, 62, 'sky', { d: 32, fs: 23 }) + v.solid('f5l', 'Payment', 160, 62, 'sand', { d: 32, fs: 23 }) + v.solid('f5p2', k.signed('pipeline', 'Pipeline', 25), 210, 62, 'sky', { d: 32, fs: 23 }) + v.solid('f5a', k.signed('agent', 'Agent', 25), 160, 62, 'violet', { d: 32, fs: 23 }) + v.glass('f5c', 210, 74, '', { d: 60, r: 18, e: 6 }) + z.name3('f5cn', 'Checks', 23) + AN.map(function (p, i) { return v.solid('f5n' + i, k.signed('answer', 'Answer', 25), 170, 62, 'mint', { d: 32, fs: 23 }); }).join(''), { on: 0 }, 'f5cam', [2600, '50% 34%']);
    s += t.tag('Router', 330, 412, { on: 1, now: ['2@router'], wait: 0 }, { icon: 'router' }) + Y.map(function (y, i) { return t.right(394, [488, 470, 470][i], y, { on: 3 + i, wait: ['@pipeline', '@payment', '@agent'][i] }) + t.right([912, 916, 926][i], 994, y, { on: 3 + i, wait: ['@answer', '@same', '@reply'][i] }); }).join('') + t.right(650, 684, 246, { on: 4, wait: '@same' }) + t.right(650, 694, 342, { on: 5, wait: '@checks' });
    s += part(k.paper(96, 440, 1088, 172, '', NAVY) + text(124, 482, 'Your turn: ten questions from your users', B) + '<path class="rule" d="M124,500 H1156"/>', KP({ on: 6, wait: 0 })) + t.txt(124, 542, 'Is one search enough?', { on: 6, wait: '@mark' }) + t.txt(124, 586, 'Do you know the steps before you start?', { on: 6, wait: '@one' }) + t.txt(1156, 542, 'Pipeline', { on: 6, wait: '@mark' }, { a: 'end', s: 'font-weight:650' }) + t.txt(1156, 586, 'Steps in your code', { on: 6, wait: '@one' }, { a: 'end', s: 'font-weight:650' });
    var things = [['f5q', up(1, Q)], ['f5r', up(1, R)], ['f5p', up(3, PI)], ['f5l', up(4, LK)], ['f5p2', up(4, P2)], ['f5a', up(5, AG)], ['f5c', up(5, CK)], ['f5cn', up(5, P(772, 328, 30, { ry: -22 }))], ['f5n0', up(3, AN[0])], ['f5n1', up(4, AN[1])], ['f5n2', up(5, AN[2])]], sl = function (id, p, a) { v.move(id, true, v.slide(p, a, 600, -160)); };
    return { s: s, dy: 2, go: z.stage(things, {
      1: function () { v.move('f5r', true, v.drop(R, 150, 700, 180)); }, 2: function () { v.move('f5q', true, v.slide(Q, T(2, '@question', -300), 600, -160)); v.glow('f5rr', true, T(2, '@router', -100), 1400); },
      3: function () { sl('f5p', PI, T(3, '@pipeline', -100)); sl('f5n0', AN[0], T(3, '@answer', -100)); }, 4: function () { sl('f5l', LK, T(4, '@payment', -100)); sl('f5p2', P2, T(4, '@same', -200)); sl('f5n1', AN[1], T(4, '@way', 0)); }, 5: function () { sl('f5a', AG, T(5, '@agent', -100)); v.move('f5c', true, v.drop(CK, T(5, '@checks', -200), 600, 120)); v.move('f5cn', true, v.drop(P(772, 328, 30, { ry: -22 }), T(5, '@checks', -200), 600, 120)); sl('f5n2', AN[2], T(5, '@reply', 0)); }
    }, 6) };
  };
})();

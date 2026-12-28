/* The 3D diagrams (steps 6, 8, 11, 14 and 17): switches, blocks, ranges of glass and gates. */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.w3, u = k.o9, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = t.RED, T = u.T, up = u.up, tiny = u.tiny, X = 96, W = 1088;
  var P = function (x, y, d, more) { return Object.assign({ x: x, y: y, z: d || 0, rx: -10, ry: -8 }, more); };

  // step 6: two switches and the four settings
  S[6] = function () {
    var s = '', Q = [P(230, 330), P(503, 330), P(776, 330), P(1049, 330)], N = [['none', 'slate'], ['rules', 'sky'], ['skill', 'sand'], ['both', 'mint']], F = [[1, 'rules', 'sky', 0, 0], [2, 'skill', 'sand', 0, 0], [3, 'rules', 'sky', -56, 0], [3, 'skill', 'sand', 56, 0]], KN = [P(470, 158, 24), P(900, 158, 24)], RL = [P(470, 158), P(900, 158)];
    s += v.scene(RL.map(function (p, i) { return v.solid('x6r' + i, '', 120, 50, i ? 'sand' : 'sky', { d: 22, r: 25 }) + v.solid('x6k' + i, '', 44, 44, 'white', { d: 26, r: 22 }); }).join('') + N.map(function (q, i) { return v.solid('x6b' + i, '', 236, 170, 'slate', { d: 70, r: 26 }) + u.name3('x6n' + i, q[0], 29); }).join('') + F.map(function (f, i) { return v.solid('x6f' + i, f[1], 100, 60, f[2], { d: 30, fs: 24, r: 14 }); }).join(''), { on: 0 }, 'x6cam', [2600, '50% 40%']);
    s += t.txt(212, 166, 'House rules', { on: 1, wait: '@file' }, B) + t.txt(720, 166, 'Skill', { on: 1, wait: '@file' }, B) + t.tag('Only these two?', 640, 470, { on: 3, now: ['3@only'], wait: '@only', off: '5@four' }) + [0, 3].map(function (i) { return t.ok(Q[i].x, 470, { on: 3, wait: '@none' }); }).join('') + [1, 2].map(function (i) { return t.ok(Q[i].x, 470, { on: 5, wait: '@four' }); }).join('');
    s += u.duo(X, 516, 520, 'none and both', 'They help together. Which one did it?', { on: 4, now: ['4@together', '4@which'], wait: '@together' }, RED) + u.duo(X + 568, 516, 520, 'All four settings', 'A factorial design: you see each file', { on: 5, now: ['5@four', '5@factorial'], wait: '@four' }, GREEN);
    var th = [], nm = function (i) { return P(Q[i].x - 30, Q[i].y - 58, 40); }, ff = function (i) { var f = F[i]; return P(Q[f[0]].x + f[3], Q[f[0]].y + 24, 36); };
    RL.forEach(function (p, i) { th.push(['x6r' + i, up(1, p)]); th.push(['x6k' + i, up(1, Object.assign({}, KN[i], { x: KN[i].x + 34 }))]); }); N.forEach(function (q, i) { th.push(['x6b' + i, up(2, Q[i])]); th.push(['x6n' + i, up(2, nm(i))]); }); F.forEach(function (f, i) { th.push(['x6f' + i, up(2, ff(i))]); });
    return { s: s, dy: 0, go: u.stage(th, {
      1: function () { RL.forEach(function (p, i) { v.move('x6r' + i, true, v.drop(p, 150 + i * 160, 560, 90)); var a = Object.assign({}, KN[i], { x: KN[i].x - 34 }), b = Object.assign({}, KN[i], { x: KN[i].x + 34 }), c = T(1, '@there', 0), d = T(1, '@not', 0); v.move('x6k' + i, true, [[0, tiny(a)], [700, tiny(a), v.OUT], [820, a, v.IO], [c, a, v.IO], [c + 260, b, v.IO], [Math.max(d, c + 500), b, v.IO], [Math.max(d, c + 500) + 260, a, v.IO], [Math.max(d, c + 500) + 1100, a, v.IO], [Math.max(d, c + 500) + 1360, b]]); }); },
      2: function () { ['@none', '@rules', '@skill', '@both'].forEach(function (q, i) { var a = T(2, q, -200); v.move('x6b' + i, true, v.drop(Q[i], a, 600, 120)); v.move('x6n' + i, true, v.drop(nm(i), a, 600, 120)); F.forEach(function (f, j) { if (f[0] === i) v.move('x6f' + j, true, v.drop(ff(j), a + 260 + (j === 3 ? 160 : 0), 560, 130)); }); }); },
      5: function () { [0, 1, 2, 3].forEach(function (i) { u.lift('x6b' + i, Q[i], T(5, '@four', i * 90 - 200)); v.move('x6n' + i, false, [[0, nm(i)]]); }); }
    }, 5) };
  };

  // step 8: the grid of trials
  S[8] = function () {
    var s = '', N = 4, X0 = [276, 530, 784, 1038], cell = function (c, i) { return P(X0[c] - 48 + (i % 3) * 48, 176 + (i / 3 | 0) * 46, 0); }, one = [P(420, 250), P(640, 250), P(860, 250)], th = [], c, i, html = '';
    html += ['mint', 'clay', 'mint'].map(function (q, j) { return v.solid('y8o' + j, 'Run ' + (j + 1), 180, 90, q, { d: 50, fs: 27 }); }).join('');
    for (c = 0; c < 4; c++) for (i = 0; i < 18; i++) html += v.solid('y8c' + c + '_' + i, '', 40, 36, ['slate', 'sky', 'sand', 'mint'][c], { d: 18, r: 9 });
    s += v.scene(html, { on: 0 }, 'y8cam', [2600, '50% 40%']) + t.tag('One task, one setting', 640, 342, { on: 1, off: 2, now: ['1@agent'], wait: '@agent' }) + t.tag('Luck?', 860, 176, { on: 1, off: 2, now: ['1@luck'], wait: '@luck' });
    s += ['none', 'rules', 'skill', 'both'].map(function (q, j) { return t.txt(X0[j], 138, q, { on: 3, wait: 0 }, { a: 'middle', s: 'font-weight:650' }); }).join('') + t.txt(X, 284, '6 tasks', { on: 3, wait: '@six' }) + t.tag('3 repeats', 276, 452, { on: 3, now: ['3@three'], wait: '@three' }) + t.tag('6 × 3 × 4 = 72 trials', 774, 452, { on: 3, now: ['3@trials'], wait: '@make' });
    s += u.duo(X, 500, W, 'A small model on his own Mac', 'qwen3.5:4b, with no key and no cost', { on: 4, now: ['4@small', '4@free'], wait: '@small' }, GREEN);
    for (i = 0; i < 3; i++) (function (i) { th.push(['y8o' + i, function (n) { return n === 1 || n === 2 ? one[i] : 0; }]); })(i); for (c = 0; c < 4; c++) for (i = 0; i < 18; i++) (function (c, i) { th.push(['y8c' + c + '_' + i, up(3, cell(c, i))]); })(c, i);
    return { s: s, dy: 0, go: u.stage(th, {
      1: function () { one.forEach(function (p, i) { v.move('y8o' + i, true, v.drop(p, T(1, '@another', i * 260 - 300), 600, 130)); }); }, 2: function () { one.forEach(function (p, i) { u.lift('y8o' + i, p, T(2, '@three', i * 160 - 200)); }); },
      3: function () { for (var c = 0; c < 4; c++) for (var i = 0; i < 18; i++) { var p = cell(c, i), a = T(3, '@six', -300) + c * 320 + (i / 3 | 0) * 60 + (i % 3) * 30; v.move('y8c' + c + '_' + i, true, [[0, tiny(p)], [a, tiny(p), v.OUT], [a + 300, p]]); } }
    }, 4) };
  };

  // step 11: the ranges on one scale
  S[11] = function () {
    var s = '', X0 = 330, U = 8.2, R = [['no file', 12, 51, 28, 3, '@range'], ['house rules', 6, 39, 17, 3, '@range'], ['skill', 39, 80, 61, 4, '@skill'], ['both files', 49, 88, 72, 4, '@skill']], Y = function (i) { return 178 + i * 82; }, box = function (i) { return P(X0 + (R[i][1] + R[i][2]) / 2 * U, Y(i), 0, { ry: 0 }); }, dot = function (i) { return P(X0 + R[i][3] * U, Y(i), 30, { ry: 0 }); }, COL = ['slate', 'sky', 'sand', 'mint'];
    s += [0, 25, 50, 75, 100].map(function (q) { return part('<path class="rule" d="M' + (X0 + q * U) + ',136 V470"/>' + text(X0 + q * U, 502, q + '%', { a: 'middle', c: 'k' }), KP({ on: 1, wait: 0 })); }).join('');
    s += R.map(function (r, i) { return t.txt(X, Y(i) + 8, r[0], { on: 1, wait: 0 }, B); }).join('');
    s += v.scene(R.map(function (r, i) { return v.glass('z1g' + i, (r[2] - r[1]) * U, 52, '', { d: 40, r: 14, e: 5 }) + v.solid('z1d' + i, '', 30, 30, COL[i] === 'slate' ? 'blue' : COL[i] === 'sky' ? 'blue' : COL[i] === 'sand' ? 'blue' : 'blue', { d: 20, r: 15 }); }).join(''), { on: 0 }, 'z1cam', [2600, '50% 50%']);
    s += R.map(function (r, i) { return t.txt(X0 + r[2] * U + 16 > 1080 ? X0 + r[1] * U - 16 : X0 + r[2] * U + 16, Y(i) - (0) + 8, r[1] + ' to ' + r[2], { on: r[4], wait: r[5] }, { c: 'k', a: X0 + r[2] * U + 16 > 1080 ? 'end' : 'start' }); }).join('');
s += u.duo(X, 534, W, 'No file, and the skill alone', 'The ranges overlap a lot: 18 trials prove nothing yet', { on: 5, now: ['5@overlap', '5@prove'], wait: '@overlap' }, RED);
    var th = [], ac = { 1: function () { R.forEach(function (r, i) { v.move('z1d' + i, true, v.drop(dot(i), T(1, '@sure', i * 110 - 500), 560, 90)); }); } };
    R.forEach(function (r, i) { th.push(['z1d' + i, up(1, dot(i))]); th.push(['z1g' + i, up(2, box(i))]); var add = function (n, g) { var f = ac[n]; ac[n] = function () { if (f) f(); g(); }; }, b = box(i);
      // the four ranges open in sentence 2. In sentences 3 and 4, a range comes forward when its numbers are read
      add(2, function () { var a = T(2, '@range', i * 260); v.move('z1g' + i, true, [[0, tiny(b)], [a, tiny(b), v.OUT], [a + 700, b]]); });
      add(r[4], function () { var a = T(r[4], r[5], (i % 2) * 260), u = Object.assign({}, b, { z: (b.z || 0) + 70 }); v.move('z1g' + i, true, [[0, b], [a, b, v.IO], [a + 260, u, v.IO], [a + 760, b]]); }); });
    return { s: s, dy: -2, go: u.stage(th, ac, 5) };
  };

  // step 12: the same trials in two groups
  S[12] = function () {
    var s = '', X0 = 420, U = 6.4, N = [['none', 'slate'], ['rules', 'sky'], ['skill', 'sand'], ['both', 'mint']], TOP = [P(214, 168), P(498, 168), P(782, 168), P(1066, 168)], A = [P(760, 168), P(930, 168), P(214, 168), P(384, 168)], BB = [P(760, 168), P(214, 168), P(930, 168), P(384, 168)], R = [['With the skill', 50, 80, 67, 3, '@with', '24 of 36', 296], ['Without it', 12, 38, 22, 3, '@without', '8 of 36', 356], ['With the rules', 30, 60, 44, 5, '@with', '16 of 36', 456], ['Without them', 30, 60, 44, 5, '@without', '16 of 36', 516]];
    var box = function (r) { return P(X0 + (r[1] + r[2]) / 2 * U, r[7], 0, { ry: 0 }); }, dot = function (r) { return P(X0 + r[3] * U, r[7], 30, { ry: 0 }); }, pos = function (n, i) { return n < 1 ? 0 : n < 2 ? TOP[i] : n < 5 ? A[i] : BB[i]; };
    s += v.scene(N.map(function (q, i) { return v.solid('q2b' + i, q[0], 150, 74, q[1], { d: 50, fs: 27, r: 18 }); }).join('') + R.map(function (r, i) { return v.glass('q2g' + i, (r[2] - r[1]) * U, 46, '', { d: 36, r: 13, e: 5 }) + v.solid('q2d' + i, '', 28, 28, i % 2 ? 'slate' : 'blue', { d: 18, r: 14 }); }).join(''), { on: 0 }, 'q2cam', [2600, '50% 50%']);
    s += t.tag('36 with it', 299, 240, { on: 2, off: 5, now: ['2@skill'], wait: '@skill' }) + t.tag('36 without it', 845, 240, { on: 2, off: 5, now: ['2@compare'], wait: '@not' }) + t.tag('36 with them', 299, 240, { on: 5, now: ['5@with'], wait: '@house' }) + t.tag('36 without them', 845, 240, { on: 5, now: ['5@without'], wait: '@house' });
    s += R.map(function (r) { return t.txt(X, r[7] + 8, r[0], { on: r[4], wait: r[5] }, B) + t.txt(260 + 40, r[7] + 8, r[6], { on: r[4], wait: r[5] }) + t.txt(1184, r[7] + 8, r[1] + '% to ' + r[2] + '%', { on: r[4], wait: r[5] }, { a: 'end', c: 'k' }); }).join('');
    s += t.tag('The ranges do not touch: the skill helps', 640, 406, { on: 4, now: ['4@touch', '4@helps'], wait: '@touch' }) + t.tag('The same ranges: no clear difference', 640, 572, { on: 6, now: ['6@same', '6@clear'], wait: '@same' });
    var th = [], ac = {
      1: function () { TOP.forEach(function (p, i) { v.move('q2b' + i, true, v.drop(p, T(1, '@four', i * 140 - 300), 600, 120)); }); },
      2: function () { TOP.forEach(function (p, i) { u.way('q2b' + i, [[0, p], [T(2, '@skill', i * 60 - 600), A[i], 900]], 900); }); },
      5: function () { A.forEach(function (p, i) { u.way('q2b' + i, [[0, p], [i * 60 + 100, BB[i], 800]], 800); }); }
    };
    N.forEach(function (q, i) { th.push(['q2b' + i, function (n) { return pos(n, i); }]); });
    R.forEach(function (r, i) { th.push(['q2g' + i, up(r[4], box(r))]); th.push(['q2d' + i, up(r[4], dot(r))]); var f = ac[r[4]]; ac[r[4]] = function () { if (f) f(); var a = T(r[4], r[5], 0), b = box(r); v.move('q2g' + i, true, [[0, tiny(b)], [a, tiny(b), v.OUT], [a + 560, b]]); v.move('q2d' + i, true, v.drop(dot(r), a + 200, 460, 60)); }; });
    return { s: s, dy: 0, go: u.stage(th, ac, 6) };
  };

  // step 15: three gates in front of a paid run
  S[15] = function () {
    var s = '', G = [P(398, 250, 20, { ry: -24 }), P(680, 250, 20, { ry: -24 }), P(962, 250, 20, { ry: -24 })], A = [P(196, 254), P(541, 254), P(823, 254), P(1106, 254)], N = [['The budget', 'Somebody approves it', 2, '@budget', '@approve'], ['The version', 'Write it down', 3, '@version', '@write'], ['The same plan', 'Tasks, tests, repeats', 4, '@same', '@tasks']];
    N[2][3] = '@keep';
    s += v.scene(v.shade('a4s', 980, 44, .12) + G.map(function (p, i) { return v.glass('a4g' + i, 96, 250, '', { d: 80, r: 24, e: 8 }); }).join('') + v.solid('a4r', k.signed('agent', 'Paid agent', 26), 184, 90, 'violet', { d: 50, fs: 26 }), { on: 0 }, 'a4cam', [2600, '50% 36%']);
    s += N.map(function (q, i) { return u.duo(X + i * 372, 406, 344, (i + 1) + '. ' + q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, NAVY, { on: q[2], wait: q[4] }); }).join('');
    s += u.duo(X, 526, W, 'First the full plan with a small model', 'A fault in the plan costs nothing there', { on: 5, now: ['5@small', '5@fault'], wait: '@small' }, GREEN);
    return { s: s, dy: 2, go: u.stage([['a4s', up(1, { x: 700, y: 384, z: -200 })], ['a4r', function (n) { return n ? A[Math.min(3, Math.max(0, n - 1))] : 0; }]].concat(G.map(function (p, i) { return ['a4g' + i, up(1, p)]; })), {
      1: function () { G.forEach(function (p, i) { v.move('a4g' + i, true, v.drop(p, 150 + i * 160, 620, 150)); }); v.move('a4r', true, v.slide(A[0], T(1, '@agent', -200), 620, -200)); },
      2: function () { u.way('a4r', [[0, A[0]], [T(2, '@approve', 200), A[1], 1000]], 1000); }, 3: function () { u.way('a4r', [[0, A[1]], [T(3, '@write', 200), A[2], 1000]], 1000); }, 4: function () { u.way('a4r', [[0, A[2]], [T(4, '@keep', 200), A[3], 1000]], 1000); }
    }, 5) };
  };

  // step 18: the whole picture
  S[18] = function () {
    var s = '', Q = [P(214, 214), P(498, 214), P(782, 214), P(1066, 214)], N = [['4 settings', 'sky', 2, '@four', 'settings'], ['Hidden tests', 'violet', 3, '@hidden', 'test'], ['The record', 'sand', 3, '@record', 'log'], ['The ranges', 'mint', 4, '@range']], U = ['The same tasks', 'They decide', 'One line for a trial', 'What you can say'];
    s += v.scene(N.map(function (q, i) { return v.solid('c7a' + i, q[4] ? k.signed(q[4], q[0], 26) : q[0], i === 1 ? 224 : 216, 116, q[1], { d: 76, fs: 28, r: 24 }); }).join(''), { on: 1 }, 'c7cam', [2600, '50% 34%']);
    s += [0, 1, 2].map(function (i) { return t.right([338, 622, 906][i], [378, 662, 946][i], 214, { on: N[i + 1][2], wait: N[i + 1][3] }); }).join('') + N.map(function (q, i) { return t.tag(U[i], [214, 498, 782, 1066][i], 314, { on: q[2], now: [q[2] + q[3]], wait: q[3] }); }).join('');
    s += part(k.paper(X, 372, W, 196, '', NAVY) + text(X + 28, 414, 'Your turn: one file that you wrote for your agent', B) + '<path class="rule" d="M' + (X + 28) + ',432 H' + (X + W - 28) + '"/>', KP({ on: 5, wait: 0 }));
    s += t.txt(X + 28, 482, '1. Write six tasks with hidden tests', { on: 6, wait: '@write' }) + t.txt(X + 28, 532, '2. Run them with the file and without it, three times each', { on: 6, wait: '@run' });
    var th = [], ac = {}; N.forEach(function (q, i) { var pale = Object.assign({}, Q[i], { o: .3 }), f = ac[q[2]]; th.push(['c7a' + i, function (m) { return m >= q[2] ? Q[i] : pale; }]);      // all four are there from the start, pale, and each one gets its colour at its word
      ac[q[2]] = function () { var a = T(q[2], q[3], -200); if (f) f(); v.move('c7a' + i, true, [[0, pale], [a + 1, pale, 'ease-in-out'], [a + 420, Q[i]]]); }; });
    return { s: s, dy: 4, go: u.stage(th, ac, 6) };
  };
})();

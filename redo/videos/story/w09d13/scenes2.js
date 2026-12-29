/* The 3D diagrams (steps 6, 8, 17 and 20): switches, blocks and gates. The ranges (steps 11 to 14) are in scenes3.js. */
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
      1: function () { RL.forEach(function (p, i) { v.move('x6r' + i, true, v.drop(p, 150 + i * 160, 560, 90)); var a = Object.assign({}, KN[i], { x: KN[i].x - 34 }), b = Object.assign({}, KN[i], { x: KN[i].x + 34 }), c = T(1, '@there', 0), d = T(1, '@not', 0); v.move('x6k' + i, true, [[0, tiny(a)], [700, tiny(a), v.OUT], [820, a, v.IO], [c, a, v.IO], [c + 260, b, v.IO], [Math.max(d, c + 500), b, v.IO], [Math.max(d, c + 500) + 260, a, v.IO], [Math.max(d, c + 500) + 760, a, v.IO], [Math.max(d, c + 500) + 1020, b]]); }); },
      2: function () { ['@none', '@rules', '@skill', '@both'].forEach(function (q, i) { var a = T(2, q, -200); v.move('x6b' + i, true, v.drop(Q[i], a, 600, 120)); v.move('x6n' + i, true, v.drop(nm(i), a, 600, 120)); F.forEach(function (f, j) { if (f[0] === i) v.move('x6f' + j, true, v.drop(ff(j), a + 260 + (j === 3 ? 160 : 0), 560, 130)); }); }); },
      5: function () { [0, 1, 2, 3].forEach(function (i) { u.lift('x6b' + i, Q[i], T(5, '@four', i * 90 - 200)); v.move('x6n' + i, false, [[0, nm(i)]]); }); }
    }, 5) };
  };

  // step 8: the grid of trials
  S[8] = function () {
    var s = '', N = 4, X0 = [276, 530, 784, 1038], cell = function (c, i) { return P(X0[c] - 48 + (i % 3) * 48, 176 + (i / 3 | 0) * 46, 0); }, one = [P(406, 250), P(640, 250), P(874, 250)], th = [], c, i, html = '';
    html += ['mint', 'clay', 'mint'].map(function (q, j) { return v.solid('y8o' + j, 'Run ' + (j + 1) + [' passes', ' fails', ' passes'][j], 206, 90, q, { d: 50, fs: 27 }); }).join('');
    for (c = 0; c < 4; c++) for (i = 0; i < 18; i++) html += v.solid('y8c' + c + '_' + i, '', 40, 36, ['slate', 'sky', 'sand', 'mint'][c], { d: 18, r: 9 });
    s += v.scene(html, { on: 0 }, 'y8cam', [2600, '50% 40%']) + t.tag('One task, one setting', 640, 342, { on: 1, off: 2, now: ['1@agent'], wait: '@agent' }) + t.tag('One trial can be luck', 640, 150, { on: 1, off: 2, now: ['1@luck'], wait: '@luck' });
    s += ['none', 'rules', 'skill', 'both'].map(function (q, j) { return t.txt(X0[j], 138, q, { on: 3, wait: 0 }, { a: 'middle', s: 'font-weight:650' }); }).join('') + t.txt(X, 284, '6 tasks', { on: 3, wait: '@six' }) + t.tag('3 repeats', 276, 452, { on: 3, now: ['3@three'], wait: '@three' }) + t.tag('6 × 3 × 4 = 72 trials', 774, 452, { on: 3, now: ['3@trials'], wait: '@make' });
    s += u.duo(X, 500, W, 'A small model on his own Mac', 'qwen3.5:4b, with no key and no cost', { on: 4, now: ['4@small', '4@free'], wait: '@small' }, GREEN);
    for (i = 0; i < 3; i++) (function (i) { th.push(['y8o' + i, function (n) { return n === 1 || n === 2 ? one[i] : 0; }]); })(i); for (c = 0; c < 4; c++) for (i = 0; i < 18; i++) (function (c, i) { th.push(['y8c' + c + '_' + i, up(3, cell(c, i))]); })(c, i);
    return { s: s, dy: 0, go: u.stage(th, {
      1: function () { one.forEach(function (p, i) { v.move('y8o' + i, true, v.drop(p, T(1, '@another', i * 260 - 300), 600, 130)); }); }, 2: function () { one.forEach(function (p, i) { u.lift('y8o' + i, p, T(2, '@three', i * 160 - 200)); }); },
      3: function () { for (var c = 0; c < 4; c++) for (var i = 0; i < 18; i++) { var p = cell(c, i), a = T(3, '@six', -300) + c * 320 + (i / 3 | 0) * 60 + (i % 3) * 30; v.move('y8c' + c + '_' + i, true, [[0, tiny(p)], [a, tiny(p), v.OUT], [a + 300, p]]); } }
    }, 4) };
  };

  // step 17: three gates in front of a paid run
  S[17] = function () {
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

  // step 20: the whole picture
  S[20] = function () {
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

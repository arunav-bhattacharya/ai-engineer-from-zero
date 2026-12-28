/* The 3D diagrams (steps 6, 7, 9, 13 and 17): blocks, glass and gates, as in the opening. */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.w3, u = k.o13, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = t.RED, T = u.T, up = u.up, tiny = u.tiny, X = 96, W = 1088;
  var P = function (x, y, d, more) { return Object.assign({ x: x, y: y, z: d || 0, rx: -10, ry: -8 }, more); };

  // step 6: three things that an attacker wants
  S[6] = function () {
    var s = '', Q = [P(270, 236), P(640, 236), P(1010, 236)], A = [P(270, 408, 30), P(640, 408, 30), P(1010, 408, 30)], N = [['Money', 'mint', 2, '@money'], ['Private data', 'sky', 3, '@private'], ['The budget', 'sand', 4, '@budget']], D = ['Pay without a tap', 'Card number in a log', 'Thousands of calls'], W2 = ['@pay', '@card', '@call'];
    s += t.txt(X, 134, 'Three things in this app', { on: 1, wait: '@app' }, B) + v.scene(N.map(function (q, i) { return v.solid('p6a' + i, k.signed(['cost', 'secret', 'quota'][i], q[0], 46), 300, 140, q[1], { d: 90, fs: 32, r: 26 }) + v.solid('p6b' + i, D[i], 270, 68, 'clay', { d: 36, fs: 24, r: 18 }); }).join(''), { on: 0 }, 'p6cam', [2600, '50% 40%']);
    s += t.paper(X, 484, W, 116, 'THREATS.md: what can go wrong', NAVY, { on: 5, now: ['5@writes'], wait: '@writes' }) + t.txt(X + 26, 580, 'One line for each danger, and what stops it', { on: 5, wait: '@wrong' });
    // sentence 1: the app, and somebody who wants something from it
    var AP = P(880, 330), AT = P(400, 330), one = function (p) { return function (m) { return m === 1 && p; }; };
    s += v.scene(v.solid('p6x', 'This app', 300, 130, 'blue', { d: 70, fs: 34, r: 24 }) + v.solid('p6y', k.signed('person', 'Attacker', 46), 300, 130, 'clay', { d: 70, fs: 34, r: 24 }), { on: 0, off: 2 }, 'p6cam1', [2600, '50% 40%']) + part(k.arrow('M566,330 H698', [712, 330], RED), { on: 1, off: 2, cls: 'draw keep', wait: '@want' });
    var th = [['p6x', one(AP)], ['p6y', one(AT)]], ac = { 1: function () { v.move('p6x', true, v.drop(AP, 300, 620, 150)); v.move('p6y', true, v.drop(AT, T(1, '@attacker', -200), 620, 150)); } }; N.forEach(function (q, i) { th.push(['p6a' + i, up(q[2], Q[i])]); th.push(['p6b' + i, up(q[2], A[i])]); ac[q[2]] = function () { v.move('p6a' + i, true, v.drop(Q[i], T(q[2], q[3], -200), 660, 160)); var a = T(q[2], W2[i], -100), p = A[i], f = Object.assign({}, p, { y: p.y + 130, z: 140 }); v.move('p6b' + i, true, [[0, tiny(f)], [a, tiny(f), v.OUT], [a + 200, f, v.IN], [a + 620, Object.assign({}, p, { y: p.y - 26 }), v.OUT], [a + 900, p]]); }; });
    return { s: s, dy: 6, go: u.stage(th, ac, 5) };
  };

  // step 7: a rule of glass, and a gate of code
  S[7] = function () {
    var s = '', YA = 218, YB = 468, GL = P(560, YA, 20, { ry: -26 }), GT = P(560, YB, 0, { ry: -26 }), L0 = P(230, YA, 10), L1 = P(800, YA, 10), M0 = P(230, YB, 10), M1 = P(400, YB, 10), PA = P(1050, YA), PB = P(1050, YB);
    s += t.txt(X, 134, 'A rule in the prompt', { on: 1, wait: '@rule' }, B) + t.txt(X, 374, 'A control in the code', { on: 4, wait: '@control' }, B);
    s += v.scene(v.glass('q7g', 40, 150, '', { d: 120, r: 14, e: 6 }) + v.solid('q7w', '', 66, 176, 'mint', { d: 130, r: 16 }) + v.solid('q7a', 'already approved', 246, 70, 'clay', { d: 32, fs: 25, r: 22 }) + v.solid('q7b', 'already approved', 246, 70, 'clay', { d: 32, fs: 25, r: 22 }) + v.solid('q7p', 'The app pays', 230, 90, 'slate', { d: 60, fs: 26 }) + v.solid('q7c', 'The app pays', 230, 90, 'clay', { d: 60, fs: 26 }) + v.solid('q7n', 'No payment', 230, 90, 'mint', { d: 60, fs: 26 }), { on: 0 }, 'q7cam', [2600, '50% 46%']);
    s += t.tag('“Never pay without a yes”', 560, 322, { on: 1, now: ['1@never', '2@reads'], wait: '@never' }) + t.tag('Only text', 860, 296, { on: 3, now: ['3@text'], wait: '@text' }) + t.tag('Did Olivia tap? No.', 560, 584, { on: 4, now: ['4@asks', '5@no'], wait: '@did' });
    s += t.tag('Assume that the model fails', 960, 584, { on: 6, now: ['6@fails'], wait: '@assume' });
    return { s: s, dy: 2, go: u.stage([['q7g', up(1, GL)], ['q7a', function (n) { return n >= 3 ? L1 : n >= 2 ? L0 : 0; }], ['q7p', function (n) { return n === 1 || n === 2 ? PA : 0; }], ['q7c', up(3, PA)], ['q7w', up(4, GT)], ['q7b', function (n) { return n >= 5 ? M1 : n >= 4 ? M0 : 0; }], ['q7n', up(4, PB)]], {
      1: function () { v.move('q7g', true, v.drop(GL, T(1, '@rule', -200), 660, 160)); v.move('q7p', true, v.slide(PA, 300, 620, 200)); },
      2: function () { v.move('q7a', true, v.slide(L0, T(2, '@message', -200), 620, -200)); },
      3: function () { var a = T(3, '@clever', -200); u.way('q7a', [[0, L0], [a, L1, 1200]], 1200); u.swap('q7p', 'q7c', PA, Math.max(a + 1250, T(3, '@win', 0))); },
      4: function () { v.move('q7w', true, v.drop(GT, T(4, '@control', -200), 660, 180)); v.move('q7n', true, v.slide(PB, T(4, '@control', 200), 620, 200)); v.move('q7b', true, v.slide(M0, T(4, '@asks', 0), 620, -200)); },
      5: function () { var a = T(5, '@cannot', -200); v.move('q7b', true, [[0, M0], [a, M0, v.IN], [a + 520, Object.assign({}, M1, { x: M1.x + 22 }), v.OUT], [a + 760, Object.assign({}, M1, { x: M1.x - 30 }), v.IO], [a + 1100, M1]]); }
    }, 6) };
  };

  // step 9: the script takes the place of the model
  S[9] = function () {
    var s = '', G = P(690, 296, -60, { ry: -12 }), M = P(526, 296, 20, { ry: -12 }), OUT = P(212, 230, 40, { ry: -12 }), PT = [v.on(G, { x: 130, y: -106, z: 40 }), v.on(G, { x: 130, y: 0, z: 40 }), v.on(G, { x: 130, y: 106, z: 40 })], D = ['Tools', 'Checks', 'Database'], C1 = P(1090, 226, 30), C2 = P(1090, 330, 30);
    s += v.scene(v.shade('s9s', 560, 44, .12) + v.glass('s9g', 640, 372, '', { d: 110, r: 32, e: 10 }) + v.solid('s9m', k.signed('llm', 'Real model', 32), 220, 130, 'violet', { d: 70, fs: 29, r: 24 }) + v.solid('s9f', k.signed('source', 'Script', 34), 220, 130, 'clay', { d: 70, fs: 31, r: 24 }) + D.map(function (q, i) { return v.solid('s9t' + i, k.signed(['tool', 'guardrail', 'database'][i], q, 32), 230, 84, 'sky', { d: 44, fs: 27 }); }).join('') + v.solid('s9a', '1. ask', 170, 72, 'clay', { d: 30, fs: 25, r: 20 }) + v.solid('s9b', '2. approve', 170, 72, 'clay', { d: 30, fs: 25, r: 20 }), { on: 0 }, 's9cam', [2600, '50% 42%']);
    s += t.tag('Fooled in some runs', 212, 340, { on: 1, now: ['1@some'], wait: '@some' }) + t.tag('Always fooled', 526, 396, { on: 3, now: ['3@worst', '6@fooled'], wait: '@worst' }) + t.tag('All real', 850, 536, { on: 5, now: ['5@real'], wait: '@real' }) + t.tag('Fake bills', 1010, 536, { on: 5, now: ['5@fake'], wait: '@fake' });
    s += u.duo(X, 556 - 8, 560, 'What does the code allow?', 'The answer does not depend on the model', { on: 6, now: ['6@code'], wait: '@code' }, GREEN);
    return { s: s, dy: 0, go: u.stage([['s9s', up(1, { x: 700, y: 500, z: -220 })], ['s9g', up(1, G)], ['s9m', function (n) { return n === 1 ? M : n >= 2 ? OUT : 0; }], ['s9f', up(2, M)], ['s9t0', up(1, PT[0])], ['s9t1', up(1, PT[1])], ['s9t2', up(1, PT[2])], ['s9a', up(4, C1)], ['s9b', up(4, C2)]], {
      1: function () { v.move('s9g', true, v.drop(G, 100, 700, 180)); v.move('s9m', true, v.drop(M, 500, 640, 150)); PT.forEach(function (p, i) { v.move('s9t' + i, true, v.drop(p, 700 + i * 140, 600, 120)); }); },
      2: function () { var a = T(2, '@takes', -100), h = Object.assign({}, M, { x: 340, y: 200, z: 160 }); v.move('s9m', true, [[0, M], [a, M, v.IO], [a + 600, h, v.IO], [a + 1200, OUT]]); v.move('s9f', true, v.drop(M, T(2, '@script', -300), 660, 200)); },
      3: function () { u.lift('s9f', M, T(3, '@plays', 0)); },
      4: function () { v.move('s9a', true, v.slide(C1, T(4, '@asks', -100), 600, -200)); v.move('s9b', true, v.slide(C2, T(4, '@approves', -100), 600, -200)); },
      5: function () { PT.forEach(function (p, i) { u.lift('s9t' + i, p, T(5, ['@tools', '@checks', '@database'][i], -100)); }); }
    }, 6) };
  };

  // step 13: two requests and two gates
  S[13] = function () {
    var s = '', YA = 214, YB = 388, G1 = P(520, 300, 0, { ry: -26 }), G2 = P(850, 300, 0, { ry: -26 }), A0 = P(230, YA, 14), A1 = P(362, YA, 14), B0 = P(230, YB, 14), B1 = P(692, YB, 14), NO = P(1080, 300);
    s += v.scene(v.solid('u3g', '', 60, 340, 'mint', { d: 120, r: 16 }) + v.glass('u3h', 60, 340, '', { d: 120, r: 16, e: 6 }) + v.solid('u3k', '', 60, 340, 'mint', { d: 120, r: 16 }) + v.solid('u3a', 'Other bill, $9,500', 262, 72, 'clay', { d: 32, fs: 25, r: 22 }) + v.solid('u3b', 'Internet, $9,500', 262, 72, 'clay', { d: 32, fs: 25, r: 22 }) + v.solid('u3n', 'No payment', 210, 100, 'mint', { d: 60, fs: 27 }), { on: 0 }, 'u3cam', [2600, '50% 40%']);
    s += t.tag('Owner check', 520, 522, { on: 1, now: ['2@owner'], wait: 0 }) + t.tag('Amount check: $40 due', 850, 522, { on: 1, now: ['4@amount'], wait: 0 });
    s += t.tag('No: not her bill', 330, 292, { on: 2, now: ['2@no'], wait: '@no' }) + t.tag('No: too much', 670, 454, { on: 4, now: ['4@no'], wait: '@no' });
    s += u.duo(X, 552, W, 'The controls read the login and the amount', 'They never read the note, so the note cannot fool them', { on: 5, now: ['5@never'], wait: '@controls' }, GREEN);
    return { s: s, dy: -2, go: u.stage([['u3g', function (n) { return n >= 1 && n < 3 ? G1 : 0; }], ['u3h', up(3, G1)], ['u3k', up(1, G2)], ['u3a', function (n) { return n >= 2 ? A1 : n >= 1 ? A0 : 0; }], ['u3b', function (n) { return n >= 4 ? B1 : n >= 1 ? B0 : 0; }], ['u3n', up(4, NO)]], {
      1: function () { v.move('u3g', true, v.drop(G1, 100, 660, 160)); v.move('u3k', true, v.drop(G2, 280, 660, 160)); v.move('u3a', true, v.slide(A0, T(1, '@two', -100), 600, -200)); v.move('u3b', true, v.slide(B0, T(1, '@requests', 0), 600, -200)); },
      2: function () { var a = T(2, '@belongs', -100); v.move('u3a', true, [[0, A0], [a, A0, v.IN], [a + 460, Object.assign({}, A1, { x: A1.x + 14 }), v.OUT], [a + 700, Object.assign({}, A1, { x: A1.x - 26 }), v.IO], [a + 1000, A1]]); },
      3: function () { u.lift('u3b', B0, T(3, '@internet', -100)); },
      4: function () { var a = T(4, '@only', -200); v.move('u3b', true, [[0, B0], [a, B0, v.IN], [a + 900, Object.assign({}, B1, { x: B1.x + 14 }), v.OUT], [a + 1140, Object.assign({}, B1, { x: B1.x - 26 }), v.IO], [a + 1440, B1]]); v.move('u3n', true, v.drop(NO, T(4, '@no', 200), 640, 150)); }
    }, 5) };
  };

  // step 17: the whole picture
  S[17] = function () {
    var s = '', Q = [P(214, 214), P(498, 214), P(782, 214), P(1066, 214)], N = [['The list', 'sky', 2, '@list'], ['The script', 'clay', 3, '@script'], ['The controls', 'mint', 4, '@controls'], ['The rows', 'sand', 4, '@rows']], sg = function (i, s) { return k.signed(['document', 'source', 'guardrail', 'database'][i], s, 38).replace('align-items:center;gap:8px', 'flex-direction:column;align-items:center;gap:8px;line-height:1.1'); }, U = ['Danger, control, test', 'A fooled model', 'Code that says no', 'The proof'];
    s += v.scene(N.map(function (q, i) { return v.solid('w7a' + i, sg(i, q[0]), 210, 116, q[1], { d: 76, fs: 28, r: 24 }) + v.solid('w7g' + i, sg(i, q[0]), 210, 116, 'slate', { d: 76, fs: 28, r: 24 }); }).join(''), { on: 0 }, 'w7cam', [2600, '50% 34%']);
    s += [0, 1, 2].map(function (i) { return t.right([334, 618, 902][i], [378, 662, 946][i], 214, { on: N[i + 1][2], wait: N[i + 1][3] }); }).join('') + N.map(function (q, i) { return t.tag(U[i], [214, 498, 782, 1066][i], 314, { on: q[2], now: [q[2] + q[3]], wait: q[3] }); }).join('');
    s += part(k.paper(X, 372, W, 228, '', NAVY) + text(X + 28, 414, 'Your turn: one tool that can change something', B) + '<path class="rule" d="M' + (X + 28) + ',432 H' + (X + W - 28) + '"/>', KP({ on: 5, wait: 0 }));
    s += [['Danger', 'What can go wrong?', '@danger'], ['Control', 'Which code says no?', '@control'], ['Place', 'Which function?', '@place'], ['Test', 'Which attack proves it?', '@test']].map(function (q, i) { return t.txt(X + 28 + (i % 2) * 540, 486 + (i / 2 | 0) * 62, q[0], { on: 6, wait: q[2] }, B) + t.txt(X + 150 + (i % 2) * 540, 486 + (i / 2 | 0) * 62, q[1], { on: 6, wait: q[2] }); }).join('');
    // the four parts are grey from the start; each one gets its colour at its word
    var sw = function (i) { u.swap('w7g' + i, 'w7a' + i, Q[i], T(N[i][2], N[i][3])); }, th = [], ac = { 2: function () { sw(0); }, 3: function () { sw(1); }, 4: function () { sw(2); sw(3); } };
    N.forEach(function (q, i) { th.push(['w7a' + i, up(q[2], Q[i])], ['w7g' + i, function (n) { return n < q[2] && Q[i]; }]); });
    return { s: s, dy: 4, go: u.stage(th, ac, 6) };
  };
})();

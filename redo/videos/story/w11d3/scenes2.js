/* The 3D diagrams (steps 6, 7, 12, 14 and 15), and steps 13, 16, 17 and 18. */
(function () {
  var k = KIT, S = k.S, v = k.studio, z = k.z, t = k.w3, u = k.o3, w = k.work, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, RED = z.RED, NO = z.NO, T = u.T, up = u.up, tiny = u.tiny, X = 96, W = 1088;
  var P = function (x, y, d, more) { return Object.assign({ x: x, y: y, z: d || 0, rx: -10, ry: -8 }, more); };

  // step 6: the weights as sliders in a glass block
  S[6] = function () {
    var s = '', G = P(620, 262, -40, { ry: -16 }), N = 9, H = [[60, 20, -46, 34, -10, 52, -30, 8, -54], [44, 34, -30, 20, 4, 38, -44, 22, -40], [20, 52, -6, 0, 26, 16, -58, 44, -16]], bar = function (i, m) { return v.on(G, { x: -168 + i * 42, y: H[m][i] * .8 + 6, z: 34 }); }, rail = function (i) { return v.on(G, { x: -168 + i * 42, y: 6, z: 20 }); };
    var EX = P(196, 214), LB = P(196, 306), GU = P(1056, 214), RI = P(1056, 306), i;
    s += v.scene(v.shade('g6s', 460, 40, .12) + v.glass('g6g', 440, 270, '', { d: 90, r: 28, e: 9 }) + H[0].map(function (h, i) { return v.solid('g6r' + i, '', 8, 176, 'slate', { d: 6, r: 4 }); }).join('') + H[0].map(function (h, i) { return v.solid('g6b' + i, '', 32, 30, 'violet', { d: 18, r: 9 }); }).join('') + v.solid('g6e', 'stop autopay', 200, 66, 'blue', { d: 30, fs: 24, r: 22 }) + v.solid('g6l', 'autopay', 200, 66, 'mint', { d: 30, fs: 24 }) + v.solid('g6u', 'cancel_payment', 214, 66, 'clay', { d: 30, fs: 24 }) + v.solid('g6v', 'autopay', 214, 66, 'mint', { d: 30, fs: 24 }), { on: 0 }, 'g6cam', [2600, '50% 40%']);
    s += t.tag('Weights: billions of numbers', 620, 442, { on: 2, now: ['2@weights'], wait: '@numbers' }) + t.txt(96, 160, 'One example', { on: 3, wait: '@example' }, B) + t.txt(949, 160, 'The guess', { on: 4, wait: '@guess' }, B) + t.right(306, 372, 214, { on: 4, wait: '@makes' }) + t.right(862, 930, 214, { on: 4, wait: '@guess' });
    s += t.tag('How far off?', 1056, 292, { on: 4, now: ['4@off'], wait: '@measures' }) + t.tag('A very small step', 620, 494, { on: 5, now: ['5@step'], wait: '@small' });
    s += u.duo(X, 536, 520, 'One step', 'Almost nothing changes', { on: 6, now: ['6@nothing'], wait: '@one' }, '#8793AC') + u.duo(X + 568, 536, 520, 'Hundreds of steps', 'The right label comes each time', { on: 6, now: ['6@hundreds'], wait: '@hundreds' }, GREEN);
    var things = [['g6s', up(1, { x: 640, y: 418, z: -200 })], ['g6g', up(1, G)], ['g6e', up(3, EX)], ['g6l', up(3, LB)], ['g6u', function (n) { return n === 4 || n === 5 ? GU : 0; }], ['g6v', up(6, GU)]]; for (i = 0; i < N; i++) (function (i) { things.push(['g6r' + i, up(2, rail(i))]); things.push(['g6b' + i, function (n) { return n < 2 ? 0 : bar(i, n < 5 ? 0 : n < 6 ? 1 : 2); }]); })(i);
    var each = function (f) { for (var i = 0; i < N; i++) f(i); };
    return { s: s, dy: 0, go: u.stage(things, {
      1: function () { v.move('g6g', true, v.drop(G, 150, 760, 200)); },
      2: function () { each(function (i) { v.move('g6r' + i, true, v.drop(rail(i), T(2, '@numbers', i * 50 - 200), 500, 90)); v.move('g6b' + i, true, v.drop(bar(i, 0), T(2, '@numbers', i * 50), 500, 90)); }); },
      3: function () { v.move('g6e', true, v.slide(EX, T(3, '@message', -200), 620, -200)); v.move('g6l', true, v.slide(LB, T(3, '@label', -200), 620, -200)); },
      4: function () { v.glow('g6gr', true, T(4, '@makes', 0), 1100); v.move('g6u', true, v.slide(GU, T(4, '@guess', 0), 620, -200)); },
      5: function () { each(function (i) { v.move('g6b' + i, true, [[0, bar(i, 0)], [T(5, '@moves', i * 60), bar(i, 0), v.IO], [T(5, '@moves', i * 60 + 900), bar(i, 1)]]); }); },
      6: function () { u.swap('g6u', 'g6v', GU, T(6, '@hundreds', 700)); each(function (i) { v.move('g6b' + i, true, [[0, bar(i, 1)], [T(6, '@hundreds', i * 60 - 200), bar(i, 1), v.IO], [T(6, '@hundreds', i * 60 + 1000), bar(i, 2)]]); }); }
    }, 6) };
  };

  // step 7: many pushes, and one push
  S[7] = function () {
    var s = '', YA = 206, YB = 402, RA = P(640, YA + 34, -30), RB = P(640, YB + 34, -30), LA = function (x) { return P(x, YA - 16, 10); }, FE = function (x) { return P(x, YB - 16, 10); }, N = 8, st = function (i) { return P(150, YA - 6, 10); };
    s += t.txt(X, 136, 'One label: 32 examples', { on: 1, wait: 0 }, B) + t.txt(X, 330, 'The late fee: 1 or 2 examples', { on: 3, wait: '@add' }, B);
    s += v.scene(v.solid('h7a', '', 1080, 16, 'slate', { d: 70, r: 8 }) + v.solid('h7b', '', 1080, 16, 'slate', { d: 70, r: 8 }) + v.solid('h7l', 'autopay', 190, 78, 'sky', { d: 44, fs: 26 }) + v.solid('h7g', 'autopay', 190, 78, 'mint', { d: 44, fs: 26 }) + v.solid('h7f', '$15', 190, 78, 'sand', { d: 44, fs: 28 }) + v.solid('h7c', '$15', 190, 78, 'clay', { d: 44, fs: 28 }) + v.solid('h7n', 'New fee: $20', 220, 78, 'mint', { d: 44, fs: 26 }) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return v.solid('h7p' + i, '', 40, 40, 'blue', { d: 26, r: 20 }); }).join('') + v.solid('h7q', '', 40, 40, 'blue', { d: 26, r: 20 }), { on: 1 }, 'h7cam', [2600, '50% 44%']);
    s += t.tag('A habit', 1090, 282, { on: 2, now: ['2@habit'], wait: '@habit' }) + t.tag('A weak push', 420, 478, { on: 3, now: ['3@weak'], wait: '@weak' }) + t.tag('The document', 1070, 478, { on: 4, now: ['4@changes'], wait: '@changes' }) + t.tag('The weights', 420, 478, { on: 99 }) + t.tag('No source', 640, 478, { on: 5, now: ['5@where'], wait: '@cannot' });
    s += u.duo(X, 524, 520, 'Habits', 'Train them', { on: 6, now: ['6@habits'], wait: '@habits' }, GREEN) + u.duo(X + 568, 524, 520, 'Facts', 'Take them from a document', { on: 6, now: ['6@facts'], wait: '@facts' }, GREEN);
    var L0 = 260, L1 = 1090, F0 = 260, F1 = 330, NF = P(1070, YB - 16, 10), things = [['h7a', up(1, RA)], ['h7b', up(3, RB)], ['h7l', function (n) { return n === 1 ? LA(L0) : 0; }], ['h7g', up(2, LA(L1))], ['h7f', function (n) { return n === 3 ? FE(F0) : 0; }], ['h7c', up(4, FE(F0))], ['h7n', up(4, NF)], ['h7q', function () { return 0; }]]; [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (i) { things.push(['h7p' + i, function () { return 0; }]); });
    // a ball comes from the left and hits the block; the block goes on from a to b
    var hit = function (id, y, a, x, ms) { var o = P(100, y, 10), e = P(x - 118, y, 10); v.move(id, true, [[0, tiny(o)], [a, tiny(o), v.OUT], [a + 100, o, v.IN], [a + ms, e, v.OUT], [a + ms + 160, Object.assign({}, e, { x: e.x - 30 }), v.IN], [a + ms + 240, tiny(e)]]); };
    return { s: s, dy: 0, go: u.stage(things, {
      1: function () { v.move('h7a', true, v.slide(RA, 100, 640, 200)); v.move('h7l', true, v.slide(LA(L0), T(1, '@label', -400), 600, -200)); },
      2: function () { var a = T(2, '@push', -200), K = [[0, LA(L0)]], step = (L1 - L0) / N, i, x, e; for (i = 0; i < N; i++) { x = L0 + i * step; e = a + i * 430 + 330; hit('h7p' + i, YA + 6, a + i * 430, x, 330); K.push([e, LA(x), v.OUT]); K.push([e + 260, LA(x + step)]); } e += 261; K.push([e, LA(L1)]); K.push([e + 1, tiny(LA(L1))]); v.move('h7l', true, K); v.move('h7g', true, [[0, tiny(LA(L1))], [e, tiny(LA(L1))], [e + 1, LA(L1), v.IO], [e + 220, Object.assign({}, LA(L1), { y: LA(L1).y - 10 }), v.IO], [e + 520, LA(L1)]]); },
      3: function () { v.move('h7b', true, v.slide(RB, T(3, '@add', -100), 640, 200)); v.move('h7f', true, v.drop(FE(F0), T(3, '@fee', -200), 600, 150)); var a = T(3, '@push', -200); hit('h7q', YB + 6, a, F0, 380); v.move('h7f', true, v.drop(FE(F0), T(3, '@fee', -200), 600, 150).concat([[a + 380, FE(F0), v.OUT], [a + 700, FE(F1), v.IO], [Math.max(a + 1100, T(3, '@stay', -400)), FE(F1), v.IO], [Math.max(a + 1100, T(3, '@stay', -400)) + 900, FE(F0)]])); },
      4: function () { v.move('h7n', true, v.drop(NF, T(4, '@changes', -200), 620, 160)); u.swap('h7f', 'h7c', FE(F0), T(4, '@old', -100)); }, 5: function () { u.lift('h7c', FE(F0), T(5, '@number', 0)); }
    }, 6) };
  };

  // step 12: two prompts, and the bill of a month
  S[12] = function () {
    var s = '', x0 = 420, U = 4.7, A = 125, C = 28, bar = function (n, y) { return P(x0 + n * U / 2, y, 0, { ry: 0 }); }, BA = bar(A, 200), BC = bar(C, 280);
    s += t.txt(X, 140, 'The prompt of one call', { on: 1, wait: '@shorter' }, B) + t.txt(X, 208, 'A line for each label', { on: 2, wait: '@lines' }) + t.txt(X, 288, 'A trained model', { on: 3, wait: '@trained' }) + t.txt(x0 + A * U + 26, 208, A + ' tokens', { on: 2, wait: '@tokens' }, B) + t.txt(x0 + C * U + 26, 288, C + ' tokens', { on: 3, wait: '@short' }, B);
    s += v.scene(v.solid('j2a', '', A * U, 56, 'sand', { d: 36, r: 10 }) + v.solid('j2b', '', C * U, 56, 'mint', { d: 36, r: 10 }), { on: 1 }, 'j2cam', [2600, '50% 34%']);
    s += t.paper(X, 348, W, 232, 'The cost of these prompts in one month', '#8793AC', { on: 4, wait: '@million' }) + t.txt(470, 440, 'All lines', { on: 4, wait: '@million' }, { c: 'k', a: 'end' }) + t.txt(760, 440, 'Short line', { on: 4, wait: '@million' }, { c: 'k', a: 'end' }) + t.txt(1150, 440, 'You save', { on: 4, wait: '@saves' }, { c: 'k', a: 'end' });
    [['2 million a day', '$7,500', '$1,680', '$5,820', 4, '@million', '@saves'], ['5,000 a day', '$19', '$4', '$15', 5, '@few', '@nothing']].forEach(function (r, i) { var y = 492 + i * 52; s += z.row(X, y, W, r[0], r[3], { on: r[4], now: [r[4] + r[6]], wait: r[5] }) + t.txt(470, y, r[1], { on: r[4], wait: r[5] }, { a: 'end' }) + t.txt(760, y, r[2], { on: r[4], wait: r[5] }, { a: 'end' }); });
    s += t.note(X, 612, 'Example price: 1 dollar for a million tokens', { on: 4, wait: '@example' });
    return { s: s, dy: 0, go: u.stage([['j2a', up(2, BA)], ['j2b', up(3, BC)]], { 2: function () { v.move('j2a', true, v.slide(BA, T(2, '@lines', 0), 760, -200)); }, 3: function () { v.move('j2b', true, v.slide(BC, T(3, '@short', -200), 700, -160)); } }, 5) };
  };

  S[13] = function () {
    var s = '', D = [['A message and its label', ['“stop autopay for water”', 'autopay'], 'Copies the label', 'SFT', 2, '@message', '@copy'], ['A good and a bad reply', ['“Your bill is due Friday.”', '“PAY NOW!!”'], 'Learns a tone', 'DPO', 3, '@good', '@tone'], ['Points for each try', ['Try 1: 0 points', 'Try 2: 1 point'], 'Gets more points', 'RFT', 4, '@program', '@more']];
    D.forEach(function (d, i) { var x = X + i * 372, w0 = 344; s += t.paper(x, 116, w0, 196, d[0], [NAVY, '#5E9698', '#84749B'][i], { on: d[4], now: [d[4] + d[5]], wait: d[5] }) + d[1].map(function (q, j) { return t.txt(x + 60, 218 + j * 50, q, { on: d[4], wait: d[5] }) + z.badge(x + 34, 210 + j * 50, i === 0 ? 1 : i === 1 ? !j : j, { on: d[4], wait: d[5] }); }).join('') + t.down(x + w0 / 2, 322, 362, { on: d[4], wait: d[6] }) + u.duo(x, 372, w0, d[2], 'Method: ' + d[3], { on: d[4], now: [d[4] + d[6]], wait: d[6] }, GREEN); });
    s += u.duo(X, 116, 530, 'Examples', 'The training needs them', { on: 1, off: 2, now: ['1@examples'], wait: 300 }, GREEN) + u.duo(X + 558, 116, 530, 'Documents', 'They do not help here', { on: 1, off: 2, now: ['1@documents'], wait: '@documents' }, '#A06353');
    s += t.dash(X, 508, W, 78, '100 pages of help text: no examples, so use a document search', { on: 5, wait: '@pages' });
    return { s: s, dy: 6 };
  };

  // step 14: one base model, three adapters
  S[14] = function () {
    var s = '', B0 = P(470, 372, -40, { ry: -14 }), AD = [['Labels', 'mint'], ['Receipts', 'sand'], ['Replies', 'sky']], A = AD.map(function (q, i) { return P(262 + i * 206, 216, 10, { ry: -14 }); }), MX = P(1030, 330, 0, { ry: -14 });
    s += v.scene(v.shade('l4s', 560, 44, .12) + v.solid('l4b', 'Base model', 640, 170, 'violet', { d: 110, r: 26, fs: 34 }) + AD.map(function (q, i) { return v.solid('l4a' + i, q[0], 180, 78, q[1], { d: 60, fs: 26, r: 16 }); }).join('') + v.solid('l4n', 'Receipts, new', 180, 78, 'blue', { d: 60, fs: 23, r: 16 }) + v.solid('l4m', 'Mixed model', 250, 170, 'clay', { d: 100, r: 26, fs: 30 }), { on: 1 }, 'l4cam', [2600, '50% 40%']);
    s += t.txt(X, 134, 'Three jobs of the bot', { on: 1, wait: '@three' }, B) + t.tag('Adapters: small files', 250, 502, { on: 3, now: ['3@adapter'], wait: '@small' }) + t.tag('The base does not change', 560, 502, { on: 3, now: ['3@change'], wait: '@not' }) + t.tag('Only this one is new', 470, 132, { on: 4, now: ['4@one'], wait: '@one' }) + t.tag('Test each job again', 1030, 460, { on: 5, now: ['5@test'], wait: '@test' });
    var RE = function (i) { return A[i]; }, side = function (i) { return Object.assign({}, A[i], { y: 216 }); };
    return { s: s, dy: 10, go: u.stage([['l4s', up(2, { x: 470, y: 474, z: -200 })], ['l4b', up(2, B0)], ['l4a0', up(1, side(0))], ['l4a1', function (n) { return n >= 1 && n < 4 ? side(1) : 0; }], ['l4a2', up(1, side(2))], ['l4n', up(4, A[1])], ['l4m', up(5, MX)]], {
      1: function () { [['l4a0', '@labels'], ['l4a1', '@receipts'], ['l4a2', '@replies']].forEach(function (q, i) { v.move(q[0], true, v.drop(side(i), T(1, q[1], -100), 620, 150)); }); },
      2: function () { v.move('l4b', true, [[0, Object.assign({}, B0, { y: B0.y + 220, s: .001 })], [T(2, '@no', 0), Object.assign({}, B0, { y: B0.y + 220, s: .001 })], [T(2, '@no', 1), Object.assign({}, B0, { y: B0.y + 220, o: 0 }), v.OUT], [T(2, '@no', 760), B0]]); [0, 1, 2].forEach(function (i) { u.lift('l4a' + i, A[i], T(2, '@adapter', i * 120)); }); },
      4: function () { var a = T(4, '@change', 0), p = A[1], q = Object.assign({}, p, { y: p.y - 130, z: 60 }), e = Object.assign({}, q, { x: q.x + 420 }); v.move('l4a1', true, [[0, p], [a, p, v.IO], [a + 450, q, v.IO], [a + 1000, Object.assign({}, e, { o: .9 })], [a + 1100, tiny(e)]]); v.move('l4n', true, v.drop(p, a + 1000, 640, 170)); },
      5: function () { v.move('l4m', true, v.slide(MX, T(5, '@mix', 0), 700, 220)); }
    }, 5) };
  };

  // step 15: three places
  S[15] = function () {
    var s = '', Q = [P(270, 224), P(640, 224), P(1010, 224)], D0 = P(640, 556, -30), DB = P(430, 502, 10), DA = P(850, 502, 10);
    s += v.scene([['Her own Mac', 'mint'], ['A rented computer', 'sky'], ['A hosted service', 'slate']].map(function (q, i) { return v.solid('m5p' + i, q[0], 316, 150, q[1], { d: 80, fs: 28, r: 24 }); }).join('') + v.solid('m5c', 'A hosted service', 316, 150, 'clay', { d: 80, fs: 28, r: 24 }) + v.solid('m5d', '', 1000, 18, 'slate', { d: 100, r: 9 }) + v.solid('m5b', 'Open model', 330, 80, 'violet', { d: 60, fs: 28, r: 18 }) + v.solid('m5a', 'Your adapter', 330, 80, 'mint', { d: 60, fs: 28, r: 18 }), { on: 0 }, 'm5cam', [2600, '50% 44%']);
    s += t.tag('A small open model', 270, 342, { on: 1, now: ['1@small'], wait: '@small' }) + t.tag('A strong graphics card (GPU)', 640, 342, { on: 2, now: ['2@graphics'], wait: '@strong' }) + t.tag('It can close', 1010, 342, { on: 3, off: 4, now: ['3@close'], wait: '@close' }) + t.tag('OpenAI: ended December 2026', 1010, 342, { on: 4, now: ['4@ended'], wait: '@ended' }) + t.txt(96, 424, 'On your own disk', { on: 5, wait: '@open' }, B);
    return { s: s, dy: 4, go: u.stage([['m5p0', up(1, Q[0])], ['m5p1', up(2, Q[1])], ['m5p2', function (n) { return n === 3 ? Q[2] : 0; }], ['m5c', up(4, Q[2])], ['m5d', up(5, D0)], ['m5b', up(5, DB)], ['m5a', up(5, DA)]], {
      1: function () { v.move('m5p0', true, v.drop(Q[0], T(1, '@mac', -500), 660, 170)); }, 2: function () { v.move('m5p1', true, v.drop(Q[1], T(2, '@computer', -400), 660, 170)); }, 3: function () { v.move('m5p2', true, v.drop(Q[2], T(3, '@service', -300), 660, 170)); }, 4: function () { u.swap('m5p2', 'm5c', Q[2], T(4, '@ended', -100)); },
      5: function () { v.move('m5d', true, v.slide(D0, T(5, '@open', -300), 640, 200)); v.move('m5b', true, v.drop(DB, T(5, '@open', 0), 640, 150)); v.move('m5a', true, v.drop(DA, T(5, '@adapter', -100), 640, 150)); }
    }, 5) };
  };

  S[16] = function () {
    var s = z.win(X, 106, 480, 300, 'The page of the vendor', 'web', { on: 1, now: ['1@vendor'], wait: 0 }) + t.txt(X + 32, 206, 'Small model for banks', { on: 1, wait: '@small' }, B) + part(text(X + 32, 300, '88.8%', { s: 'font-size:76px;font-weight:700;letter-spacing:-.03em;fill:#2F6FE0' }), KP({ on: 1, now: ['1@nine'], wait: '@nine' })) + t.txt(X + 32, 352, 'right labels', { on: 1, wait: '@right' });
    s += u.duo(616, 106, 568, '1. Who checked the labels?', 'A second model, and no person', { on: 2, now: ['2@who'], wait: '@who' }, NAVY, { on: 2, wait: '@second' }) + u.duo(616, 222, 568, '2. Did it see the test in its training?', 'The page is not clear about it', { on: 3, now: ['3@see'], wait: '@see' }, NAVY, { on: 3, wait: '@clear' }) + t.dash(616, 338, 568, 68, 'Memory, and not skill', { on: 4, wait: '@memory' });
    s += u.shell(X, 440, 640, 3, 'Terminal: her own 48 messages', [['$ uv run python w11/baseline.py', { on: 5, now: ['5@own'], wait: '@own' }], ['the new model:  ?/48', { on: 5, wait: '@forty' }]], { on: 5, wait: 0 }) + t.tag('Only this number counts', 966, 520, { on: 5, now: ['5@counts'], wait: '@number' });
    return { s: s, dy: 2 };
  };
  S[17] = function () {
    return { s: u.dd([['Write the test first', 'It shows if the training helped', 2, '@test'], ['Make the prompt good', 'Hours, and not weeks', 3, '@prompt'], ['Plan the next training', 'The base model goes away one day', 4, '@plan']], [['Train for facts', 'Prices and rules change', 5, '@facts'], ['Train with unclear labels', 'The model learns the confusion', 6, '@disagree'], ['Trust a score too early', 'What did the training see?', 7, '@trust']]), dy: 24 };
  };
  S[18] = function () {
    var s = z.person('Olivia', 176, 296, 1.8, { on: 0, now: ['1@olivia'] }, {}, 0) + z.tag('Olivia', 176, 350, { on: 0, now: ['1@olivia'] });
    s += w.issue(330, 100, 854, 316, 'Do we need our own model?', 31, { on: 0 }, { by: 'manager', repo: 'bill-app / support' }) + w.comment(352, 246, 810, 'olivia', [['Late fee: comes from the help docs, ready today', '', { on: 2, now: ['2@document'], wait: '@late' }], ['Labels: 46 of 48 with a better prompt, before 35', '', { on: 3, now: ['3@better'], wait: '@better' }], ['Training: not now. Again if the misses cost too much', '', { on: 4, now: ['4@not'], wait: '@not' }]], { on: 1, wait: '@answers' });
    s += t.paper(X, 436, W, 176, 'Your turn: the last 10 mistakes of your bot', NAVY, { on: 5, wait: '@bot' }) + t.txt(X + 28, 528, '“Wrong label for a refund”', { on: 6, wait: '@next' }) + t.txt(X + 28, 576, '“Old price in the answer”', { on: 6, wait: '@next' }) + z.ltag('habit', 560, 520, { on: 6, now: ['6@habit'], wait: '@habit' }) + z.ltag('fact', 560, 568, { on: 6, now: ['6@fact'], wait: '@fact' }) + t.txt(700, 528, 'Better prompt, then training', { on: 6, wait: '@habit' }) + t.txt(700, 576, 'A document', { on: 6, wait: '@fact' });
    return { s: s, dy: 0 };
  };
})();

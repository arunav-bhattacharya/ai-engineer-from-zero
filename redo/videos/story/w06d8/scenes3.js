/* The 3D diagrams: step 6 (four empty places, and who fills them), step 8 (nine whole files, two go to the model), step 9 (34 pieces, four go to the model), step 15 (the whole picture) */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = t.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, SAND = C.SAND, CLAY = C.CLAY, CAM = [2600, '45% 40%'], GONE = { x: 0, y: 0, o: 0 };
  var sway = function (id, mv) { if (mv) v.sway(id, 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: 2.5 }, 'ease-in-out'], [1, { ry: -1 }]]); };
  var up = function (id, mv, q, a) { v.move(id, mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { y: q.y - 12, z: (q.z || 0) + 30 }), v.IO], [a + 640, q]]); };
  var NAME = ['Size', 'Number', 'Prompt', 'Limit'];

  // step 6: a tray with four places
  S[6] = function () {
    var s = '', G = { x: 640, y: 262, rx: -13, ry: -9 }, at = function (i) { return v.on(G, { x: -372 + i * 248, y: 2, z: -20 }); }, X = function (i) { return 640 + (-372 + i * 248) * .985; }, Q = [['How large is a piece?', 2, '@large', '1024 tokens'], ['How many pieces?', 2, '@many', '2 pieces'], ['What does it say?', 3, '@say', 'its own rules'], ['When to refuse?', 3, '@know', 'none']];
    s += v.scene(v.shade('f6s', 980, 52, .12) + v.glass('f6g', 1040, 156, '', { d: 92, r: 30, e: 8 }) + NAME.map(function (q, i) { return v.solid('f6' + i, Q[i][3], 226, 104, 'slate', { fs: 25, d: 54, sub: 'a default' }); }).join(''), { on: 0 }, 'f6cam', CAM);
    s += NAME.map(function (q, i) { return w.txt(X(i), 142, q, { on: 1, now: [Q[i][1] + Q[i][2]], wait: L(1, '@four') + i * 220 }, { a: 'middle', s: w.bold }) + w.txt(X(i), 406, Q[i][0], { on: Q[i][1], wait: Q[i][2] }, { a: 'middle' }); }).join('');
    s += k.duo(96, 484, 532, 'The framework fills it', 'It must choose something', { on: 4, now: ['4@framework'], wait: '@framework' }, '#8793AC', 0, { on: 4, wait: '@fills' }) + k.duo(652, 484, 532, 'It never saw your pages', 'So the value can be wrong for them', { on: 5, now: ['5@never'], wait: '@values' }, CLAY, 0, { on: 5, wait: '@fit' });
    function rest(n) { v.move('f6g', false, [[0, G]]); v.move('f6s', false, [[0, { x: G.x, y: G.y + 96, z: -160 }]]); NAME.forEach(function (q, i) { v.move('f6' + i, false, [[0, n > 3 ? at(i) : GONE]]); }); }
    var go = {}; [0, 2, 3].forEach(function (n) { go[n] = function () { rest(n); }; }); go[1] = function (mv) { rest(1); sway('f6cam', mv); v.glow('f6gr', mv, L(1, '@four'), 1500); };
    go[4] = function (mv) { rest(4); NAME.forEach(function (q, i) { v.move('f6' + i, mv, v.drop(at(i), L(4, '@fills') - 300 + i * 260, 620, 170)); }); }; go[5] = function (mv) { rest(5); NAME.forEach(function (q, i) { up('f6' + i, mv, at(i), L(5, '@values') + i * 180); }); };
    return { s: s, dy: 2, go: go };
  };

  // the pages of Grace in a tray, and the prompt with the pieces that the model reads
  var FILES = ['autopay', 'cutoff', 'failed', 'late-fees', 'methods', 'scheduled', 'security', 'returns', 'staff'];
  function pages(p, big) {
    var G = { x: 372, y: 346, rx: -11, ry: -12 }, M = { x: 976, y: 268, rx: -12, ry: -9 }, i, A = [], Z = [];
    for (i = 0; i < 9; i++) A.push(v.on(G, { x: -166 + i % 3 * 166, y: -106 + Math.floor(i / 3) * 106, z: -18 }));
    for (i = 0; i < 34; i++) Z.push(v.on(G, { x: -219 + i % 7 * 73, y: -122 + Math.floor(i / 7) * 61, z: -18 }));
    return { G: G, M: M, A: A, Z: Z, html: v.shade(p + 's', 520, 48, .12) + v.glass(p + 'g', 560, 372, '', { d: 92, r: 32, e: 8 }) + v.shade(p + 'u', 380, 40, .12) + v.glass(p + 'm', 420, big ? 150 : 170, '', { d: 80, r: 28, e: 8 }), base: function () { v.move(p + 'g', false, [[0, G]]); v.move(p + 's', false, [[0, { x: G.x, y: G.y + 206, z: -160 }]]); v.move(p + 'm', false, [[0, M]]); v.move(p + 'u', false, [[0, { x: M.x, y: M.y + 100, z: -160 }]]); } };
  }

  // step 8: nine files, each in one piece; two of them go to the model
  S[8] = function () {
    var s = '', P = pages('j8', 1), HIT = [3, 2], to = [v.on(P.M, { x: -94, y: 0, z: -16 }), v.on(P.M, { x: 94, y: 0, z: -16 })];
    s += part(k.known('document', 112, 114, 32) + text(138, 122, 'Her files', B), KP({ on: 0, now: ['3@files'] })) + part(k.known('llm', 786, 154, 32) + text(812, 162, 'The model reads', B), KP({ on: 1, now: ['4@model'], wait: '@works' }));
    s += v.scene(P.html + FILES.map(function (q, i) { return v.solid('j8' + i, q, 152, 92, 'sand', { fs: 23, d: 50 }); }).join('') + v.solid('j8x', FILES[7], 152, 92, 'clay', { fs: 23, d: 50 }), { on: 0 }, 'j8cam', CAM);
    s += k.duo(740, 406, 444, 'Cut after 1024 tokens', 'Each file is shorter', { on: 2, now: ['2@cuts'], wait: '@cuts' }, '#8793AC', 0, { on: 2, wait: '@thousand' }) + k.duo(740, 520, 444, 'Read 2 pieces', 'An answer from 3 pages: too few', { on: 4, now: ['4@two'], wait: '@two' }, '#8793AC', 0, { on: 4, wait: '@pages' });
    s += w.txt(96, 604, '9 files, 9 pieces', { on: 3, now: ['3@one'], wait: '@stays' }, B);
    function rest(n) { P.base(); FILES.forEach(function (q, i) { var j = HIT.indexOf(i); v.move('j8' + i, false, [[0, j >= 0 && n > 3 ? to[j] : n > 4 && i === 7 ? GONE : P.A[i]]]); }); v.move('j8x', false, [[0, n > 4 ? P.A[7] : GONE]]); }
    var go = {}; [0, 2].forEach(function (n) { go[n] = function () { rest(n); }; }); go[1] = function (mv) { rest(1); sway('j8cam', mv); };
    go[3] = function (mv) { rest(3); FILES.forEach(function (q, i) { up('j8' + i, mv, P.A[i], L(3, '@each') + i * 90); }); };
    go[4] = function (mv) { rest(4); if (mv) HIT.forEach(function (i, j) { var a = L(4, '@reads') + j * 420, q = P.A[i]; v.move('j8' + i, true, [[0, q], [a, q, v.IO], [a + 300, Object.assign({}, q, { y: q.y - 30, z: 130 }), v.IO], [a + 1000, to[j]]]); }); };
    // the answer needs three pages: two are in the box, the third one is not read
    go[5] = function (mv) { rest(5); if (!mv) return; var a = L(5, '@three'), q = P.A[7], T = Object.assign({}, q, { s: .001 }), H = Object.assign({}, q, { y: q.y - 30, z: (q.z || 0) + 120 }); HIT.forEach(function (i, j) { up('j8' + i, mv, to[j], a + j * 200); }); v.move('j87', true, [[0, q], [a + 500, q], [a + 501, T]]); v.move('j8x', true, [[0, T], [a + 500, T], [a + 501, q, v.IO], [a + 900, H, v.IO], [a + 1500, q]]); };
    return { s: s, dy: 2, go: go };
  };

  // step 9: the same files cut at each heading; four small pieces go to the model
  S[9] = function () {
    var s = '', P = pages('j9'), HIT = [12, 17, 9, 25], to = [0, 1, 2, 3].map(function (i) { return v.on(P.M, { x: -138 + i * 92, y: 0, z: -16 }); });
    s += part(k.known('document', 112, 114, 32) + text(138, 122, 'Her files', B), KP({ on: 0, now: ['2@files'] })) + part(k.known('llm', 786, 144, 32) + text(812, 152, 'The model reads', B), KP({ on: 0, now: ['3@model'] }));
    s += v.scene(P.html + FILES.map(function (q, i) { return v.solid('j9f' + i, q, 152, 92, 'sand', { fs: 23, d: 50 }); }).join('') + P.Z.map(function (q, i) { return v.solid('j9' + i, '', 58, 46, HIT.indexOf(i) < 0 ? 'sand' : 'mint', { d: 32, r: 9 }); }).join(''), { on: 0 }, 'j9cam', CAM);
    s += w.txt(96, 604, '9 files, 34 pieces', { on: 2, now: ['2@pieces'], wait: '@thirty' }, B) + w.txt(330, 604, 'One topic in each', { on: 1, wait: '@topic' });
    s += part('<rect class="sheet" x="740" y="406" width="444" height="196" rx="12"/>' + text(766, 448, 'Words for the model', B), KP({ on: 4, now: [], wait: 0 }));
    [['2 whole files', 163, '#C3CAD8', '@two'], ['4 small pieces', 83, '#7FA487', '@four']].forEach(function (q, i) { var y = 492 + i * 60; s += w.txt(766, y + 8, q[0], { on: 4, wait: q[3] }) + part('<rect x="940" y="' + (y - 14) + '" width="' + q[1] + '" height="28" rx="8" fill="' + q[2] + '"/>' + text(954 + q[1], y + 8, String(q[1]), B), KP({ on: 4, now: [], wait: q[3] })); });
    function rest(n) { P.base(); FILES.forEach(function (q, i) { v.move('j9f' + i, false, [[0, n < 1 ? P.A[i] : GONE]]); }); P.Z.forEach(function (q, i) { var j = HIT.indexOf(i); v.move('j9' + i, false, [[0, n < 1 ? GONE : j >= 0 && n > 2 ? to[j] : q]]); }); }
    var go = {}; [0, 4].forEach(function (n) { go[n] = function () { rest(n); }; });
    // each file goes, and its pieces stand there
    go[1] = function (mv) { rest(1); sway('j9cam', mv); if (!mv) return; var a = L(1, '@cut'); FILES.forEach(function (q, i) { var b = a + i * 70, z = P.A[i]; v.move('j9f' + i, true, [[0, z], [b, z, v.IN], [b + 260, Object.assign({}, z, { z: z.z - 40, s: .001 })]]); }); P.Z.forEach(function (q, i) { var f = P.A[Math.min(8, Math.floor(i / 3.8))], b = a + 150 + i * 32, u = Object.assign({}, f, { s: .001 }); v.move('j9' + i, true, [[0, u], [b, u, v.OUT], [b + 620, q]]); }); };
    go[2] = function (mv) { rest(2); P.Z.forEach(function (q, i) { up('j9' + i, mv, q, L(2, '@thirty') + i * 16); }); };
    go[3] = function (mv) { rest(3); if (mv) HIT.forEach(function (i, j) { var a = L(3, '@reads') + j * 300, q = P.Z[i]; v.move('j9' + i, true, [[0, q], [a, q, v.IO], [a + 300, Object.assign({}, q, { y: q.y - 30, z: 130 }), v.IO], [a + 1000, to[j]]]); }); };
    go[5] = function (mv) { rest(5); HIT.forEach(function (i, j) { up('j9' + i, mv, to[j], L(5, '@four') + j * 160); }); };
    return { s: s, dy: 2, go: go };
  };

  // step 15: the box, the tray with the four places, the test questions
  S[15] = function () {
    var s = '', BX = { x: 200, y: 214, rx: -12, ry: -14 }, G = { x: 780, y: 212, rx: -13, ry: -8 }, at = function (i) { return v.on(G, { x: -258 + i * 172, y: 0, z: -16 }); };
    s += w.ar('M322,214 H378', [390, 214], { on: 1, wait: '@connects' }) + w.txt(436, 326, 'Four choices', { on: 2, now: ['2@decides'], wait: 0 }, B) + w.txt(606, 326, 'first from the framework', { on: 2, off: '3@set', wait: '@size' }) + w.txt(606, 326, 'now your own values', { on: 3, now: ['3@own'], wait: '@set' }, w.G);
    s += v.scene(v.shade('y9s', 700, 44, .12) + v.solid('y9b', 'Framework', 190, 136, 'sky', { fs: 25, d: 96, r: 18, sub: 'less code' }) + v.glass('y9g', 740, 118, '', { d: 80, r: 26, e: 7 }) + NAME.map(function (q, i) { return v.solid('y9d' + i, q, 156, 80, 'slate', { fs: 25, d: 46 }) + v.solid('y9o' + i, q, 156, 80, 'mint', { fs: 25, d: 46 }); }).join(''), { on: 0 }, 'y9cam', CAM);
    s += w.chip(96, 398, 520, 'print(engine.get_prompts())', { on: 3, now: ['3@print'], wait: '@print' }) + w.block(652, 366, 532, 62, 'Your test questions decide', OK[0], OK[1], { on: 4, now: ['4@questions'], wait: 0 });
    s += part('<rect x="96" y="486" width="1088" height="124" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 532, 'Your turn', B), KP({ on: 5, wait: 0 })) + k.num(286, 524, 1, { on: 5, wait: '@take' }) + w.txt(314, 532, 'Print one prompt of a framework in your code', { on: 5, now: [], wait: '@take' }) + k.num(286, 578, 2, { on: 6, wait: 0 }) + w.txt(314, 586, 'Find one line that you did not write: do you keep it?', { on: 6, wait: '@line' });
    function rest(n) { v.move('y9b', false, [[0, BX]]); v.move('y9g', false, [[0, G]]); v.move('y9s', false, [[0, { x: G.x, y: G.y + 78, z: -160 }]]); NAME.forEach(function (q, i) { v.move('y9d' + i, false, [[0, n === 2 ? at(i) : GONE]]); v.move('y9o' + i, false, [[0, n > 2 ? at(i) : GONE]]); }); }
    var go = {}; [0, 4, 5, 6].forEach(function (n) { go[n] = function () { rest(n); }; }); go[1] = function (mv) { rest(1); sway('y9cam', mv); up('y9b', mv, BX, L(1, '@framework')); };
    go[2] = function (mv) { rest(2); ['@size', '@number', '@prompt', '@limit'].forEach(function (q, i) { v.move('y9d' + i, mv, v.drop(at(i), L(2, q), 580, 90)); }); };
    go[3] = function (mv) { rest(3); if (mv) NAME.forEach(function (q, i) { var a = L(3, '@set') + i * 220, z = at(i), out = Object.assign({}, z, { y: z.y + 70, z: 110, o: 0 }); v.move('y9d' + i, true, [[0, z], [a, z, v.IO], [a + 420, out]]); v.move('y9o' + i, true, v.drop(z, a + 380, 560, 90)); }); };
    return { s: s, dy: 6, go: go };
  };
})();

/* The 3D diagrams: step 5 (one set of files feeds both versions) and step 15 (the whole check) */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = t.cols, OK = C.OK, BAD = C.BAD, SAND = C.SAND, BLUE = C.BLUE, CLAY = C.CLAY, CAM = [2600, '50% 40%'], GONE = { x: 0, y: 0, o: 0 };
  var P3 = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -12, ry: -10 }; }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); };
  var up = function (id, mv, q, a) { v.move(id, mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { y: q.y - 16, z: (q.z || 0) + 50 }), v.IO], [a + 680, q]]); };

  S[5] = function () {
    var s = '', T = P3(640, 190), R = P3(640, 316), PY = P3(210, 250), KT = P3(1070, 250), CP = P3(1070, 392, 30);
    s += v.scene(v.shade('q5s', 1000, 46, .1) + v.solid('q5t', '23 tasks', 290, 92, 'sand', { d: 56, r: 18, fs: 28 }) + v.solid('q5r', 'Recorded replies', 290, 92, 'mint', { d: 56, r: 18, fs: 28 }) + v.solid('q5p', 'Python', 220, 170, 'violet', { d: 80, r: 24, fs: 32 }) + v.solid('q5k', 'Kotlin', 220, 170, 'sky', { d: 80, r: 24, fs: 32 }) + v.solid('q5c', 'An old copy', 210, 60, 'clay', { d: 26, r: 14, fs: 25 }), { on: 0 }, 'q5cam', CAM);
    s += w.ar('M478,196 H346', [334, 196], { on: 3, wait: '@both' }, NAVY, { a: 180 }) + w.ar('M478,316 H346', [334, 316], { on: 3, wait: L(3, '@both') + 200 }, NAVY, { a: 180 }) + w.ar('M802,196 H932', [944, 196], { on: 3, wait: '@both' }) + w.ar('M802,316 H932', [944, 316], { on: 3, wait: L(3, '@both') + 200 });
    s += k.duo(96, 450, 346, 'A task', '“Pay my water bill”', { on: 1, now: ['1@tasks'], wait: '@example' }, '#CDB88E') + k.duo(467, 450, 346, 'A recorded reply', 'What the model said earlier', { on: 2, now: ['2@recorded'], wait: '@recorded' }, '#7FA487', 0, { on: 2, wait: '@answers' }) + k.duo(838, 450, 346, 'The same words for both', 'No model, no key, no cost', { on: 3, now: ['3@same'], wait: '@same' }, '#8DA3C4', 0, { on: 3, wait: '@no' });
    s += w.block(96, 562, 532, 58, 'A copy: one day, the tests are different', BAD[0], BAD[1], { on: 4, now: ['4@copy', '5@different'], wait: '@copy' }) + w.block(652, 562, 532, 58, 'Both read the same files', OK[0], OK[1], { on: 5, now: ['5@same'], wait: '@both' });
    function rest(n) { v.move('q5s', false, [[0, P3(640, 420, -240)]]); v.move('q5t', false, [[0, T]]); v.move('q5r', false, [[0, n > 1 ? R : GONE]]); v.move('q5p', false, [[0, PY]]); v.move('q5k', false, [[0, KT]]); v.move('q5c', false, [[0, n === 4 ? CP : GONE]]); }
    return { s: s, dy: 0, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); v.move('q5t', mv, v.drop(T, L(1, '@twenty'), 560, 110)); }, 2: function (mv) { rest(2); v.move('q5r', mv, v.drop(R, L(2, '@recorded'), 560, 110)); }, 3: function (mv) { rest(3); up('q5p', mv, PY, L(3, '@both')); up('q5k', mv, KT, L(3, '@both') + 200); }, 4: function (mv) { rest(4); if (mv) { var a = L(4, '@copy'); v.move('q5c', true, [[0, tiny(R)], [a, tiny(R), v.IO], [a + 900, CP]]); } }, 5: function (mv) { rest(5); if (mv) { var b = L(5, '@same'); v.move('q5c', true, [[0, CP], [b, CP, v.IN], [b + 420, tiny(CP)]]); } } } };
  };

  S[15] = function () {
    var s = '', N = [['Tasks', 'sand', P3(190, 236), 1, '@tasks', 190, 110], ['Python', 'violet', P3(520, 176), 1, '@both', 200, 92], ['Kotlin', 'sky', P3(520, 300), 1, '@both+300', 200, 92], ['Script', 'mint', P3(850, 236), 2, '@script', 190, 110]];
    s += v.scene(v.shade('q8s', 900, 46, .1) + N.map(function (n, i) { return v.solid('q8' + i, n[0], n[5], n[6], n[1], { d: 60, r: 18, fs: 29 }); }).join(''), { on: 0 }, 'q8cam', CAM);
    s += w.ar('M302,214 C340,196 360,184 394,180', [404, 179], { on: 1, wait: '@versions' }, NAVY, { a: -8 }) + w.ar('M302,254 C340,274 360,288 394,298', [404, 300], { on: 1, wait: '@versions' }, NAVY, { a: 12 }) + w.ar('M642,176 C680,180 700,196 728,212', [738, 217], { on: 2, wait: '@compares' }, NAVY, { a: 24 }) + w.ar('M642,302 C680,298 700,282 728,264', [738, 258], { on: 2, wait: '@compares' }, NAVY, { a: -28 });
    s += k.duo(988, 128, 196, 'Same', 'Go on', { on: 2, now: [], wait: '@did' }, '#7FA487') + k.duo(988, 242, 196, 'Different', 'A fault', { on: 3, now: ['3@fault'], wait: '@fault' }, CLAY);
    s += w.block(96, 384, 532, 56, 'A planted fault: does the check work?', SAND[0], SAND[1], { on: 3, now: ['3@planted'], wait: '@planted' }) + w.block(652, 384, 532, 56, 'New cases: what did it not see?', BLUE[0], BLUE[1], { on: 3, now: ['3@cases'], wait: '@cases' });
    s += part('<rect x="96" y="470" width="1088" height="124" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 516, 'Your turn', B), KP({ on: 4, wait: 0 })) + k.num(286, 508, 1, { on: 4, wait: '@take' }) + w.txt(314, 516, 'Take a function that works with money', { on: 4, now: [], wait: '@take' }) + k.num(286, 560, 2, { on: 5, wait: 0 }) + w.txt(314, 568, 'Give it 19.99, and look at the cents', { on: 5, wait: '@give' });
    function rest(n) { v.move('q8s', false, [[0, P3(560, 376, -220)]]); N.forEach(function (q, i) { v.move('q8' + i, false, [[0, q[3] <= n ? q[2] : GONE]]); }); }
    var go = { 0: function () { rest(0); }, 3: function (mv) { rest(3); up('q82', mv, N[2][2], L(3, '@fault')); }, 4: function () { rest(3); }, 5: function () { rest(3); } };
    [1, 2].forEach(function (n) { go[n] = function (mv) { rest(n); N.forEach(function (q, i) { if (q[3] === n) v.move('q8' + i, mv, v.drop(q[2], L(n, q[4].split('+')[0]) + (+q[4].split('+')[1] || 0), 560, 100)); }); }; });
    return { s: s, dy: 0, go: go };
  };
})();

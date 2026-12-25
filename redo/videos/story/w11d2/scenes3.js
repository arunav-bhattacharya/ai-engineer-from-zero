/* The 3D diagrams: step 6 (one scale, then a scale for each group), step 10 (the memory with the open chat), step 17 (the whole picture) */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = t.cols, OK = C.OK, BAD = C.BAD, SAND = C.SAND, BLUE = C.BLUE, CLAY = C.CLAY, CAM = [2600, '50% 40%'], GONE = { x: 0, y: 0, o: 0 };
  var tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, swap = function (a, b, mv, P, at) { if (!mv) return; v.move(a, true, [[0, P], [at, P], [at + 1, tiny(P)]]); v.move(b, true, [[0, tiny(P)], [at - 1, tiny(P)], [at, P]]); };

  // step 6: twelve weights as blocks in three groups; the tall one stands in the second group
  S[6] = function () {
    var s = '', H = [54, 78, 40, 66, 48, 190, 60, 36, 72, 44, 62, 50], X = function (i) { return 150 + i * 80 + Math.floor(i / 4) * 32; }, BASE = 330, at = function (i, h) { return { x: X(i), y: BASE - h / 2, z: 0, rx: -8, ry: -16 }; }, flat = function (i) { return i !== 5; }, near = [5, 7];
    s += v.scene(v.shade('q6s', 1080, 46, .1) + H.map(function (h, i) { return v.solid('q6a' + i, '', 56, h, i === 5 ? 'violet' : 'sky', { d: 40, r: 12 }) + (flat(i) ? v.solid('q6z' + i, '', 56, 12, 'clay', { d: 40, r: 5 }) : ''); }).join(''), { on: 0 }, 'q6cam', CAM);
    s += w.txt(700, 150, 'One very large weight', { on: 1, now: ['1@large'], wait: '@large' }, B);
    s += w.block(96, 366, 1088, 46, 'One scale for all of them', BAD[0], BAD[1], { on: 3, off: 4, now: ['3@scale'], wait: '@scale' }) + [0, 1, 2].map(function (g) { return w.block(108 + g * 352, 366, 336, 46, 'Scale ' + (g + 1), OK[0], OK[1], { on: 4, now: ['4@scale'], wait: L(4, '@scale') + g * 180 }); }).join('');
    s += k.duo(96, 440, 532, 'One scale for a full table', '80% became zero', { on: 3, now: ['3@table', '3@eighty'], wait: '@table' }, CLAY, 0, { on: 3, wait: '@eighty' }) + k.duo(652, 440, 532, 'One scale for 64 weights', '16% became zero', { on: 4, now: ['4@sixty', '4@sixteen'], wait: '@sixty' }, '#7FA487', 0, { on: 4, wait: '@sixteen' });
    s += w.block(96, 560, 532, 58, 'A real file: millions of scales', BLUE[0], BLUE[1], { on: 5, now: ['5@millions'], wait: '@millions' }) + w.block(652, 560, 532, 58, '4 bits become 4.1 to 4.9', SAND[0], SAND[1], { on: 5, now: ['5@four'], wait: '@four' }) + part(k.small(96, 134, 'Our run: 1.54 billion real weights'), KP({ on: 2, wait: '@real' }));
    // n: 0 all stand, 1 the small ones are zero, 2 only the neighbours of the large one are lower
    function rest(n) { v.move('q6s', false, [[0, { x: 640, y: BASE + 18, z: -200 }]]); H.forEach(function (h, i) { var z = n === 1 && flat(i) || n === 2 && i === 7; v.move('q6a' + i, false, [[0, z ? GONE : at(i, h)]]); if (flat(i)) v.move('q6z' + i, false, [[0, z ? at(i, 12) : GONE]]); }); }
    return { s: s, dy: 2, go: { 0: function () { rest(0); },
      1: function (mv) { rest(0); H.forEach(function (h, i) { v.move('q6a' + i, mv, v.drop(at(i, h), (i === 5 ? L(1, '@large') : 200 + i * 60), 560, 100)); }); },
      2: function () { rest(0); },
      3: function (mv) { rest(1); if (!mv) return; var a = L(3, '@eighty'); H.forEach(function (h, i) { if (!flat(i)) return; var P = at(i, h), q = a + i * 40, D = { x: P.x, y: BASE - 6, z: 0, rx: -8, ry: -16 }; v.move('q6a' + i, true, [[0, P], [q, P, v.IN], [q + 340, Object.assign({}, D, { s: .2 })], [q + 341, tiny(D)]]); v.move('q6z' + i, true, [[0, tiny(D)], [q + 330, tiny(D)], [q + 340, D]]); }); },
      4: function (mv) { rest(2); if (!mv) return; var a = L(4, '@sixty'); H.forEach(function (h, i) { if (!flat(i) || i === 7) return; var P = at(i, h), q = a + i * 40, D = at(i, 12); v.move('q6z' + i, true, [[0, D], [q, D], [q + 1, tiny(D)]]); v.move('q6a' + i, true, [[0, tiny(P)], [q, tiny(P), v.OUT], [q + 460, P]]); }); },
      5: function () { rest(2); } } };
  };

  // step 10: the memory of the laptop. The chat block has three sizes
  var U = 34, TW = 16 * U, TRAY = function (x, y) { return { x: x, y: y, rx: -12, ry: -8 }; };
  S[10] = function () {
    var s = '', T = TRAY(420, 232), XS = -TW / 2 + 1.5 * U + 10, XM = XS + 1.5 * U + 2.5 * U + 6, wid = [.5 * U + 14, 4.3 * U, 17 * U], left = XM + 2.5 * U + 6, IN = function (n) { return v.on(T, { x: left + wid[n] / 2, y: 4, z: -16 }); }, OUT = { x: 420 + left + wid[2] / 2, y: 236, z: 70, rx: -12, ry: -8 };
    s += v.scene(v.shade('m10s', 560, 50, .13) + v.glass('m10g', TW + 24, 176, '', { d: 90, r: 28, e: 8 }) + v.solid('m10y', 'System', 3 * U, 120, 'slate', { fs: 22, d: 50, r: 16 }) + v.solid('m10m', 'Weights', 5 * U, 120, 'violet', { fs: 26, d: 50, r: 16, sub: '5 GB' }) + v.solid('m10a', '', wid[0], 120, 'sky', { d: 50, r: 10 }) + v.solid('m10b', 'Chat', wid[1], 120, 'sky', { fs: 26, d: 50, r: 16, sub: '4 GB' }) + v.solid('m10c', 'Chat', wid[2], 120, 'clay', { fs: 30, d: 50, r: 18, sub: '17 GB' }), { on: 0 }, 'm10cam', CAM);
    s += w.txt(140, 372, 'The laptop: 16 GB', { on: 1, wait: 0 }, B) + w.txt(810, 150, 'It does not fit', { on: 5, now: ['5@more'], wait: '@seventeen' }, { s: w.BAD.s });
    s += [['4,000 tokens', '0.5 GB for the chat', 3, '@four', '@half', '#7FA487'], ['32,000 tokens', '4.3 GB for the chat', 4, '@thirty', '@four', '#8DA3C4'], ['130,000 tokens', '17 GB for the chat', 5, '@hundred', '@seventeen', CLAY]].map(function (q, i) { return k.duo(96 + i * 371, 412, 346, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[5], 0, { on: q[2], wait: q[4] }); }).join('');
    s += w.block(96, 534, 532, 66, 'KV cache: numbers for each token', BLUE[0], BLUE[1], { on: 2, now: ['2@keeps', '2@cache'], wait: '@numbers' }) + w.block(652, 534, 532, 66, 'More text, more memory', SAND[0], SAND[1], { on: 5, now: ['5@model'], wait: '@more' });
    function rest(n) { v.move('m10s', false, [[0, { x: 420, y: 340, z: -160 }]]); v.move('m10g', false, [[0, T]]); v.move('m10y', false, [[0, v.on(T, { x: XS, y: 4, z: -16 })]]); v.move('m10m', false, [[0, v.on(T, { x: XM, y: 4, z: -16 })]]); v.move('m10a', false, [[0, n === 1 ? IN(0) : GONE]]); v.move('m10b', false, [[0, n === 2 ? IN(1) : GONE]]); v.move('m10c', false, [[0, n === 3 ? OUT : GONE]]); }
    return { s: s, dy: 2, go: { 0: function () { rest(0); },
      1: function (mv) { rest(0); v.move('m10m', mv, v.drop(v.on(T, { x: XM, y: 4, z: -16 }), L(1, '@weights'), 620, 100)); }, 2: function () { rest(0); },
      3: function (mv) { rest(1); v.move('m10a', mv, v.drop(IN(0), L(3, '@half'), 600, 100)); },
      4: function (mv) { rest(2); if (!mv) return; var a = L(4, '@four'); v.move('m10a', true, [[0, IN(0)], [a, IN(0)], [a + 1, tiny(IN(0))]]); v.move('m10b', true, [[0, tiny(IN(1))], [a, tiny(IN(1)), v.OUT], [a + 560, IN(1)]]); },
      5: function (mv) { rest(3); if (!mv) return; var a = L(5, '@seventeen'), N = Object.assign({}, OUT, { y: -200 }); v.move('m10b', true, [[0, IN(1)], [a - 400, IN(1), v.IN], [a, tiny(IN(1))]]); v.move('m10c', true, [[0, N], [a, N, v.IN], [a + 600, OUT, v.OUT], [a + 720, Object.assign({}, OUT, { y: OUT.y - 12 }), v.IN], [a + 840, OUT]]); } } };
  };

  // step 17: the whole picture
  S[17] = function () {
    var s = '', T = TRAY(420, 208), D = { x: 1010, y: 206, z: 20, rx: -10, ry: -12 }, P = function (x) { return v.on(T, { x: x, y: 4, z: -16 }); }, XS = -TW / 2 + 1.5 * U + 10, XM = XS + 4 * U + 6, XC = XM + 2.5 * U + 6 + 2.15 * U;
    s += v.scene(v.shade('z17s', 560, 46, .13) + v.glass('z17g', TW + 24, 160, '', { d: 90, r: 28, e: 8 }) + v.solid('z17y', 'System', 3 * U, 106, 'slate', { fs: 22, d: 50, r: 16 }) + v.solid('z17m', 'Weights', 5 * U, 106, 'violet', { fs: 26, d: 50, r: 16, sub: '4 bits' }) + v.solid('z17b', 'Chat', 4.3 * U, 106, 'sky', { fs: 26, d: 50, r: 16 }) + v.solid('z17n', 'Answer', 220, 96, 'mint', { fs: 27, d: 46, r: 18, sub: 'on this laptop' }), { on: 0 }, 'z17cam', CAM);
    s += w.txt(140, 338, 'The laptop: 16 GB', { on: 1, now: ['1@laptop'], wait: 0 }, B) + w.txt(560, 338, 'free room', { on: 2, now: ['2@free'], wait: '@free' }) + w.ar('M728,206 H870', [882, 206], { on: 3, wait: '@answers' }, GREEN) + w.txt(900, 338, 'The notes stay here', { on: 3, now: ['3@notes'], wait: '@notes' });
    s += w.block(96, 372, 346, 62, 'Fewer bits', OK[0], OK[1], { on: 1, now: ['1@bits'], wait: '@bits' }) + w.block(464, 372, 346, 62, 'Room for the chat', OK[0], OK[1], { on: 2, now: ['2@chat'], wait: '@chat' }) + w.block(832, 372, 352, 62, 'A closed server', OK[0], OK[1], { on: 3, now: ['3@computer'], wait: '@computer' });
    s += part('<rect x="96" y="472" width="1088" height="128" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 520, 'Your turn', B), KP({ on: 4, wait: 0 })) + k.num(286, 512, 1, { on: 4, wait: '@look' }) + w.txt(314, 520, 'ollama show: billions × bits / 8', { on: 4, now: [], wait: '@look' }) + k.num(286, 566, 2, { on: 5, wait: 0 }) + w.txt(314, 574, 'ollama ps: why is this number larger?', { on: 5, wait: '@ollama' });
    function rest(n) { v.move('z17s', false, [[0, { x: 420, y: 306, z: -160 }]]); v.move('z17g', false, [[0, T]]); v.move('z17y', false, [[0, P(XS)]]); v.move('z17m', false, [[0, n ? P(XM) : GONE]]); v.move('z17b', false, [[0, n > 1 ? P(XC) : GONE]]); v.move('z17n', false, [[0, n > 2 ? D : GONE]]); }
    return { s: s, dy: 6, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); v.move('z17m', mv, v.drop(P(XM), L(1, '@model'), 620, 100)); }, 2: function (mv) { rest(2); v.move('z17b', mv, v.drop(P(XC), L(2, '@chat'), 620, 100)); }, 3: function (mv) { rest(3); if (!mv) return; var a = L(3, '@answers'); v.move('z17n', true, [[0, tiny(D)], [a, tiny(D), v.OUT], [a + 540, D]]); }, 4: function () { rest(3); }, 5: function () { rest(3); } } };
  };
})();

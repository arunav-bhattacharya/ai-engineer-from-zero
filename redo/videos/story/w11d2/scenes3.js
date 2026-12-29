/* The 3D diagrams: step 6 (one scale, then a scale for each group), step 10 (the memory with the open chat), step 17 (the whole picture) */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = t.cols, OK = C.OK, BAD = C.BAD, SAND = C.SAND, BLUE = C.BLUE, CLAY = C.CLAY, CAM = [2600, '50% 40%'], GONE = { x: 0, y: 0, o: 0 };
  var tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, swap = function (a, b, mv, P, at) { if (!mv) return; v.move(a, true, [[0, P], [at, P], [at + 1, tiny(P)]]); v.move(b, true, [[0, tiny(P)], [at - 1, tiny(P)], [at, P]]); };

  // step 13: the memory of the laptop. The chat block has three sizes
  var U = 34, TW = 16 * U, TRAY = function (x, y) { return { x: x, y: y, rx: -12, ry: -8 }; };
  // step 20: the whole picture
  S[20] = function () {
    var s = '', T = TRAY(420, 208), D = { x: 1010, y: 206, z: 20, rx: -10, ry: -12 }, P = function (x) { return v.on(T, { x: x, y: 4, z: -16 }); }, XS = -TW / 2 + 1.5 * U + 10, XM = XS + 4 * U + 6, XC = XM + 2.5 * U + 6 + 2.15 * U;
    s += v.scene(v.shade('z17s', 560, 46, .13) + v.glass('z17g', TW + 24, 160, '', { d: 90, r: 28, e: 8 }) + v.solid('z17y', 'System', 3 * U, 106, 'slate', { fs: 22, d: 50, r: 16 }) + v.solid('z17m', 'Weights', 5 * U, 106, 'violet', { fs: 26, d: 50, r: 16, sub: '4 bits' }) + v.solid('z17b', 'Chat', 4.3 * U, 106, 'sky', { fs: 26, d: 50, r: 16 }) + v.solid('z17n', 'Answer', 220, 96, 'mint', { fs: 27, d: 46, r: 18, sub: 'on this laptop' }), { on: 0 }, 'z17cam', CAM);
    s += w.txt(140, 338, 'The laptop: 16 GB', { on: 1, now: ['1@laptop'], wait: 0 }, B) + w.txt(560, 338, 'free room', { on: 2, now: ['2@free'], wait: '@free' }) + w.ar('M728,206 H870', [882, 206], { on: 3, wait: '@answers' }, GREEN) + w.txt(900, 338, 'The notes stay here', { on: 3, now: ['3@notes'], wait: '@notes' });
    s += w.block(96, 372, 346, 62, 'Fewer bits', OK[0], OK[1], { on: 1, now: ['1@bits'], wait: '@bits' }) + w.block(464, 372, 346, 62, 'Room for the chat', OK[0], OK[1], { on: 2, now: ['2@chat'], wait: '@chat' }) + w.block(832, 372, 352, 62, 'A closed server', OK[0], OK[1], { on: 3, now: ['3@computer'], wait: '@computer' });
    s += part('<rect x="96" y="472" width="1088" height="128" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 520, 'Your turn', B), KP({ on: 4, wait: 0 })) + k.num(286, 512, 1, { on: 4, wait: '@look' }) + w.txt(314, 520, 'ollama show: billions × bits / 8', { on: 4, now: [], wait: '@look' }) + k.num(286, 566, 2, { on: 5, wait: 0 }) + w.txt(314, 574, 'ollama ps: why is this number larger?', { on: 5, wait: '@ollama' });
    function rest(n) { v.move('z17s', false, [[0, { x: 420, y: 306, z: -160 }]]); v.move('z17g', false, [[0, T]]); v.move('z17y', false, [[0, P(XS)]]); v.move('z17m', false, [[0, n ? P(XM) : GONE]]); v.move('z17b', false, [[0, n > 1 ? P(XC) : GONE]]); v.move('z17n', false, [[0, n > 2 ? D : GONE]]); }
    return { s: s, dy: 6, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); v.move('z17m', mv, v.drop(P(XM), L(1, '@model'), 620, 100)); }, 2: function (mv) { rest(2); v.move('z17b', mv, v.drop(P(XC), L(2, '@chat'), 620, 100)); }, 3: function (mv) { rest(3); if (!mv) return; var a = L(3, '@answers'); v.move('z17n', true, [[0, tiny(D)], [a, tiny(D), v.OUT], [a + 540, D]]); }, 4: function () { rest(3); }, 5: function () { rest(3); } } };
  };
})();

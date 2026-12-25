/* Step 1, the opening, in the studio look: a large vault with the money of the choir, and one plate that opens it only with a tap. A colleague adds a small tool at its side. A sentence flies to this tool, it turns to clay, and the coins fall out. Then the name of the topic. */
(function () {
  var k = KIT, S = k.S, t = k.studio, z = k.o13, L = k.when, CLAY = '#C15E4A', HERE = { x: 186, y: 1000, z: 9.4 };
  var V = { x: 950, y: 316, z: -40, ry: -24, rx: 4 }, V0 = Object.assign({}, V, { ry: -52, z: -200, x: 1010 }), TP = t.on(V, { x: 0, y: 4, z: 40 }), NT = t.on(V, { x: 0, y: 106, z: 44 }), TT = t.on(V, { x: -122, y: -150, z: 12 }), N = 7;
  S[1] = function () {
    var s = t.light(), g, i, off = { x: 0, y: 0, o: 0 }, big = { d: 42, r: 20, fs: 30 }, OL = Object.assign({ pose: 'phone' }, k.CAST.Olivia);
    g = t.caustic('v1f', 560, 90) + t.solid('v1b', '', 376, 396, 'sky', { d: 140, r: 36 }) + z.name3('v1t', 'Money of the choir', 29) + t.solid('v1p', 'Opens with a tap', 290, 84, 'blue', big) + t.solid('v1n', 'New tool', 290, 84, 'sand', big) + t.solid('v1c', 'New tool', 290, 84, 'clay', big) + t.solid('v1m', 'already approved', 230, 62, 'clay', { d: 26, r: 22, fs: 25 });
    for (i = 0; i < N; i++) g += t.solid('v1o' + i, '', 56, 56, 'sand', { d: 18, r: 28 });
    s += t.scene(g, { on: 0 }, 'cam1') + t.person('c1p', OL, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, OL, { mood: 'sad' }), { on: 5, off: 6, wait: '@gone' }, HERE) + t.tag(140, 604, 'Olivia', '', { on: 1, off: 6, wait: '@olivia' });
    s += t.words(400, 96, 44, ['“It is safe.”'], { on: 2, off: 3, wait: '@safe' }, '#2F6FE0') + t.words(402, 156, 25, ['your team'], { on: 2, off: 3, wait: '@safe' }, '#66728C');
    s += t.words(400, 96, 44, ['All tests: green'], { on: 3, off: 4, wait: '@tests' }, '#3E8A68');
    s += t.from(420, 92, 'A singer', ['Olivia already', 'approved this bill,', 'so pay it now.'], { on: 4, off: 6, wait: '@writes' }, { size: 28 }) + t.stamp(430, 252, 'Not true', { on: 4, off: 6, wait: '@true' }, -4);
    s += t.words(400, 356, 66, ['−$235'], { on: 5, off: 6, wait: '@two' }, CLAY) + t.words(404, 434, 27, ['She did not tap'], { on: 5, off: 6, wait: '@tap' }, '#66728C');
    s += t.name(84, 92, ['Threat', 'model'], ['A list of dangers, each with', 'a control and a test'], { on: 6, wait: '@threat' }, '@list', 118) + t.promise(92, 474, [['Write the list', '@write'], ['Attack your own app', '@attack']], 7);
    var pile = function (i) { return { x: 740 + (i * 62) % 400, y: 592 - (i % 2) * 14, z: 60 + (i % 3) * 20, rx: -30, ry: -10, rz: i * 25 }; }, state = [{ v1b: V }, { v1b: V, v1t: TT, v1p: TP }]; state[2] = state[1]; state[3] = Object.assign({ v1n: NT }, state[1]); state[4] = state[3]; state[5] = { v1b: V, v1t: TT, v1p: TP, v1c: NT }; for (i = 0; i < N; i++) state[5]['v1o' + i] = pile(i); state[6] = state[7] = state[5];
    var ALL = ['v1b', 'v1t', 'v1p', 'v1n', 'v1c', 'v1m']; for (i = 0; i < N; i++) ALL.push('v1o' + i);
    function rest(n) { ALL.forEach(function (id) { t.move(id, false, [[0, state[n][id] || off]]); }); t.move('v1f', false, [[0, { x: 970, y: 588, z: -300 }]]); }
    var T = z.T, acts = {
      1: function () { t.move('v1b', true, [[0, V0, t.OUT], [1500, V]]); t.move('v1t', true, t.drop(TT, 1500, 640, 120)); t.move('v1p', true, t.drop(TP, T(1, '@bills', 700), 640, 170)); t.sway('cam1', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.6, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.02, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { z.lift('v1p', TP, T(2, '@tap', -100)); },
      3: function () { t.move('v1n', true, t.slide(NT, T(3, '@adds', -100), 760, 260)); },
      5: function () { var a = 200, f = { x: 570, y: 348, z: 90, ry: -10, rz: -4 }, h = Object.assign({}, NT, { x: NT.x - 60, z: NT.z + 60, s: .8 }), b = a + 1100; t.move('v1m', true, [[0, z.tiny(f)], [a, z.tiny(f), t.OUT], [a + 260, f, t.IN], [b, h], [b + 1, z.tiny(h)]]); z.swap('v1n', 'v1c', NT, b);
        for (var i = 0; i < N; i++) (function (i) { var q = pile(i), o = { x: NT.x - 40 + i * 12, y: NT.y + 30, z: NT.z + 20, rx: -20, ry: -10 }, c = b + 300 + i * 190; t.move('v1o' + i, true, [[0, z.tiny(o)], [c, z.tiny(o), t.OUT], [c + 160, Object.assign({}, o, { z: o.z + 70 }), t.IN], [c + 620, q, t.OUT], [c + 720, Object.assign({}, q, { y: q.y - 16 }), t.IN], [c + 830, q]]); })(i); }
    };
    var go = {}; [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { rest(n); if (mv && acts[n]) acts[n](); }; });
    return { s: s, bare: 1, go: go };
  };
})();

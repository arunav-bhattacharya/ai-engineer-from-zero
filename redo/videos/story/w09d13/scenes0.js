/* Step 1, the opening, in the studio look: the coding agent is a large block. Two files click onto it, and six tasks turn green. A medal goes to the wrong file, and copies of it fly to other projects, which stay grey. Then the name of the topic. */
(function () {
  var k = KIT, S = k.S, t = k.studio, z = k.o9, L = k.when, CLAY = '#C15E4A', HERE = { x: 186, y: 1000, z: 9.4 };
  var A = { x: 820, y: 300, z: -40, ry: -20, rx: 4 }, A0 = Object.assign({}, A, { ry: -48, z: -200, x: 880 }), F1 = t.on(A, { x: 0, y: -40, z: 40 }), F2 = t.on(A, { x: 0, y: 62, z: 40 }), TT = t.on(A, { x: -96, y: -142, z: 10 }), NP = 5, TK = 6;
  var PJ = function (i) { return { x: 1126, y: 110 + i * 100, z: -20, rx: -6, ry: -18 }; }, TS = function (i) { return { x: 610 + i * 72, y: 536, z: 30, rx: -10, ry: -8 }; };
  S[1] = function () {
    var s = t.light(), g, i, off = { x: 0, y: 0, o: 0 }, f = { d: 40, r: 18, fs: 27 }, VI = Object.assign({ pose: 'phone' }, k.CAST.Victor);
    g = t.caustic('w1f', 520, 90) + t.solid('w1a', '', 340, 360, 'violet', { d: 120, r: 34 }) + z.name3('w1t', 'Coding agent', 31) + t.solid('w1r', 'House rules', 256, 78, 'sky', f) + t.solid('w1s', 'Money skill', 256, 78, 'sand', f) + t.solid('w1w', 'House rules', 256, 78, 'clay', f) + t.solid('w1g', 'Money skill', 256, 78, 'mint', f);
    for (i = 0; i < TK; i++) g += t.solid('w1k' + i, '', 54, 54, 'slate', { d: 26, r: 14 }) + t.solid('w1m' + i, '', 54, 54, 'mint', { d: 26, r: 14 });
    for (i = 0; i < NP; i++) g += t.solid('w1p' + i, 'Team ' + (i + 2), 142, 74, 'slate', { d: 40, r: 16, fs: 23 }) + t.solid('w1c' + i, '', 96, 18, 'sky', { d: 14, r: 8 });
    s += t.scene(g, { on: 0 }, 'cam1') + t.person('c1p', VI, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, VI, { mood: 'sad' }), { on: 4, off: 6, wait: '@nothing' }, HERE) + t.tag(134, 604, 'Victor', '', { on: 1, off: 6, wait: '@victor' });
    s += t.words(576, 588, 24, ['6 of 6 tasks'], { on: 1, off: 6, wait: '@solves' }, '#3E8A68') + t.says(330, 70, ['The house rules', 'did it!'], { on: 2, off: 5, wait: '@rules' }, { size: 30, tail: 34 }) + t.stamp(372, 250, 'Not tested', { on: 5, off: 6, wait: '@nobody' }, -4);
    s += t.name(84, 92, ['A fair', 'test'], ['Which file helps', 'your coding agent?'], { on: 6, wait: '@fair' }, '@each', 122) + t.promise(92, 474, [['Build the test', '@build'], ['Run it', '@run'], ['Read the result', '@read']], 7);
    var base = { w1a: A, w1t: TT, w1r: F1, w1s: F2 }; for (i = 0; i < TK; i++) base['w1m' + i] = TS(i);
    var st = [{ w1a: A }, base, base], more = Object.assign({}, base); for (i = 0; i < NP; i++) { more['w1p' + i] = PJ(i); more['w1c' + i] = Object.assign({}, PJ(i), { x: PJ(i).x, y: PJ(i).y + 24, z: 34 }); } st[3] = more; st[4] = Object.assign({}, more, { w1r: 0, w1s: 0, w1w: F1, w1g: F2 }); st[5] = st[4]; st[6] = { w1a: A, w1t: TT, w1w: F1, w1g: F2 }; st[7] = st[6];
    var ALL = ['w1a', 'w1t', 'w1r', 'w1s', 'w1w', 'w1g']; for (i = 0; i < TK; i++) ALL.push('w1k' + i, 'w1m' + i); for (i = 0; i < NP; i++) ALL.push('w1p' + i, 'w1c' + i);
    function rest(n) { ALL.forEach(function (id) { t.move(id, false, [[0, st[n][id] || off]]); }); t.move('w1f', false, [[0, { x: 830, y: 590, z: -300 }]]); }
    var T = z.T, acts = {
      1: function () { var j; t.move('w1a', true, [[0, A0, t.OUT], [1400, A]]); t.move('w1t', true, t.drop(TT, 1300, 600, 120)); t.move('w1r', true, t.slide(F1, T(1, '@two', -200), 700, -260)); t.move('w1s', true, t.slide(F2, T(1, '@files', -100), 700, -260)); for (j = 0; j < TK; j++) { t.move('w1k' + j, true, t.drop(TS(j), 700 + j * 90, 500, 90)); z.swap('w1k' + j, 'w1m' + j, TS(j), T(1, '@solves', j * 170 - 200)); }
        t.sway('cam1', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.4, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.02, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { z.lift('w1r', F1, T(2, '@rules', -100)); },
      3: function () { for (var j = 0; j < NP; j++) (function (j) { var c = st[3]['w1c' + j], a = T(3, '@copy', j * 200 - 200), o = Object.assign({}, F1, { z: 90, s: .9 }); t.move('w1p' + j, true, t.slide(PJ(j), 60 + j * 90, 560, 200)); t.move('w1c' + j, true, [[0, z.tiny(o)], [a, z.tiny(o), t.OUT], [a + 180, o, t.IO], [a + 980, c]]); })(j); },
      4: function () { z.swap('w1r', 'w1w', F1, T(4, '@nothing', 0)); z.swap('w1s', 'w1g', F2, T(4, '@other', 0)); }
    };
    var go = {}; [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { rest(n); if (mv && acts[n]) acts[n](); }; });
    return { s: s, bare: 1, go: go };
  };
})();

/* Step 1, the opening, in the studio look: the words of Nora go as sound bars into the voice agent, a large block. A clean text comes out, and next to the small amount a tower for the wrong amount grows. Then the name of the topic. */
(function () {
  var k = KIT, S = k.S, t = k.studio, z = k.o12, L = k.when, CLAY = '#C15E4A', HERE = { x: 186, y: 1000, z: 9.4 };
  var A = { x: 760, y: 236, z: -50, ry: -20, rx: 4 }, A0 = Object.assign({}, A, { ry: -48, z: -210, x: 820 }), TT = t.on(A, { x: -80, y: -76, z: 10 }), CD = t.on(A, { x: 0, y: 26, z: 40 }), NW = 11, NB = 9;
  var CUST = Object.assign({ pose: 'phone' }, k.CAST.Nora || { top: '#6484B4', topD: '#4F6C98', hair: '#6E4A35', cut: 'long', pants: '#2A3350', pantsD: '#212940' });
  S[1] = function () {
    var s = t.light(), g, i, off = { x: 0, y: 0, o: 0 };
    g = t.caustic('y1f', 520, 90) + t.solid('y1a', '', 330, 260, 'violet', { d: 120, r: 34 }) + z.name3('y1t', 'Voice agent', 31) + t.solid('y1c', 'Pay $8033', 250, 84, 'sky', { d: 40, r: 18, fs: 32 }) + t.solid('y1d', 'Pay $8033', 250, 84, 'clay', { d: 40, r: 18, fs: 32 }) + t.solid('y1s', '', 150, 40, 'mint', { d: 70, r: 10 });
    for (i = 0; i < NW; i++) g += t.solid('y1w' + i, '', 10, 26 + (i * 37) % 54, 'blue', { d: 10, r: 5 });
    for (i = 0; i < NB; i++) g += t.solid('y1b' + i, '', 150, 40, 'clay', { d: 70, r: 10 });
    s += t.scene(g, { on: 0 }, 'cam1') + t.person('c1p', CUST, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUST, { mood: 'sad' }), { on: 4, off: 6, wait: '@eight' }, HERE) + t.tag(140, 604, 'Nora', '', { on: 1, off: 6, wait: '@nora' });
    s += t.says(330, 64, ['Eighty', 'thirty-three.'], { on: 2, off: 6, wait: '@eighty' }, { size: 31, tail: 34 });
    s += t.words(580, 436, 40, ['$80.33'], { on: 2, off: 6, wait: '@dollars' }, '#3E8A68') + t.words(582, 482, 24, ['what she means'], { on: 2, off: 6, wait: '@dollars' }, '#66728C');
    s += t.words(1010, 612, 40, ['$8,033'], { on: 4, off: 6, wait: '@eight' }, CLAY) + t.words(580, 536, 52, ['100 × too much'], { on: 5, off: 6, wait: '@hundred' }, CLAY);
    s += t.name(84, 92, ['Voice', 'agent'], ['It hears a person', 'and speaks the answer'], { on: 6, wait: '@voice' }, '@hears', 122) + t.promise(92, 474, [['How it works', '@works'], ['Why numbers go wrong', '@why'], ['How to stop a wrong payment', '@stop']], 7);
    var SM = { x: 452, y: 566, z: 0, rx: -12, ry: -10 }, TW = function (i) { return { x: 1096, y: 566 - i * 47, z: -10, rx: -12, ry: -10 }; }, base = { y1a: A, y1t: TT }, st = [{ y1a: A }, base, Object.assign({ y1s: SM }, base)]; st[3] = Object.assign({ y1c: CD }, st[2]); st[4] = Object.assign({}, st[2], { y1d: CD }); for (i = 0; i < NB; i++) st[4]['y1b' + i] = TW(i); st[5] = st[4]; st[6] = Object.assign({}, st[4], { y1s: 0 }); st[7] = st[6];
    var ALL = ['y1a', 'y1t', 'y1c', 'y1d', 'y1s']; for (i = 0; i < NW; i++) ALL.push('y1w' + i); for (i = 0; i < NB; i++) ALL.push('y1b' + i);
    function rest(n) { ALL.forEach(function (id) { t.move(id, false, [[0, st[n][id] || off]]); }); t.move('y1f', false, [[0, { x: 770, y: 420, z: -300, s: .8 }]]); }
    var T = z.T, acts = {
      1: function () { t.move('y1a', true, [[0, A0, t.OUT], [1400, A]]); t.move('y1t', true, t.drop(TT, 1400, 600, 120)); t.sway('cam1', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.4, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.02, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { for (var j = 0; j < NW; j++) (function (j) { var a = T(2, '@eighty', -100) + j * 110, p = { x: 400, y: 236, z: 40 }, q = { x: 560, y: 240, z: 90 }, e = { x: 700, y: 236, z: -20, s: .5 }; t.move('y1w' + j, true, [[0, z.tiny(p)], [a, z.tiny(p), t.OUT], [a + 160, p, 'linear'], [a + 700, q, t.IN], [a + 1200, e], [a + 1210, z.tiny(e)]]); })(j); t.move('y1s', true, t.drop(SM, T(2, '@dollars', 0), 600, 140)); },
      3: function () { t.move('y1c', true, t.drop(CD, T(3, '@writes', 0), 640, 150)); },
      4: function () { z.swap('y1c', 'y1d', CD, T(4, '@eight', 0)); for (var j = 0; j < NB; j++) t.move('y1b' + j, true, t.drop(TW(j), T(4, '@eight', 0) + 200 + j * 190, 420, 200)); }
    };
    st[4].y1c = 0;
    var go = {}; [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { rest(n); if (mv && acts[n]) acts[n](); }; });
    return { s: s, bare: 1, go: go };
  };
})();

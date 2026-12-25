/* Step 1, the opening, in the studio look: the model of the bot is a large block with two mistakes on its front, labels and late fee. Hundreds of examples fly into it. One mistake turns green, the other one stays. Then the name of the topic. */
(function () {
  var k = KIT, S = k.S, t = k.studio, z = k.o3, L = k.when, CLAY = '#C15E4A', HERE = { x: 186, y: 1000, z: 9.4 };
  var CUSTOMER = { pose: 'phone', top: '#D08A5B', topD: '#B87447', hair: '#2B211E', cut: 'bob', skin: '#D9A483', skinD: '#C18C6B', wears: 'blazer', pants: '#2A3350', pantsD: '#212940' };
  var M = { x: 960, y: 330, z: -40, ry: -24, rx: 4 }, M0 = Object.assign({}, M, { ry: -50, z: -190, x: 1010 }), FA = t.on(M, { x: 0, y: -14, z: 40 }), FB = t.on(M, { x: 0, y: 92, z: 40 }), N = 14, TH = t.on(M, { x: -112, y: -168, z: 12 });
  S[1] = function () {
    var s = t.light(), g, i, off = { x: 0, y: 0, o: 0 }, big = { d: 44, r: 20, fs: 32 };
    g = t.caustic('i1f', 560, 90) + t.solid('i1m', '', 372, 392, 'violet', { d: 130, r: 34 }) + z.name3('i1t', 'Your AI model', 33)
      + t.solid('i1a', 'Wrong labels', 278, 82, 'clay', big) + t.solid('i1g', 'Right labels', 278, 82, 'mint', big) + t.solid('i1b', 'Invented fee', 278, 82, 'clay', big);
    for (i = 0; i < N; i++) g += t.solid('i1e' + i, '', 92, 56, ['sky', 'sand', 'blue'][i % 3], { d: 16, r: 12 });
    s += t.scene(g, { on: 0 }, 'cam1') + t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 6, wait: '@invents' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: 300 });
    s += t.words(400, 100, 48, ['200 examples'], { on: 2, off: 4, wait: '@hundreds' }, '#2F6FE0') + t.words(400, 170, 48, ['2 weeks'], { on: 2, off: 4, wait: '@two' }, '#2F6FE0') + t.words(402, 236, 24, ['Example numbers'], { on: 2, off: 4, wait: '@hundreds' }, '#66728C');
    s += t.says(330, 60, ['How much is', 'the late fee?'], { on: 4, off: 6, wait: '@how' }, { size: 31, tail: 34 }) + t.sheet(372, 212, 300, 154, 'Your bot', { on: 4, off: 6, wait: '@bot' }, 1) + t.words(404, 288, 44, ['$10'], { on: 4, off: 6, wait: '@invents' }, CLAY) + t.stamp(420, 400, 'No such fee', { on: 4, off: 6, wait: '@number' }, -4);
    s += t.name(84, 96, ['Fine-tuning'], ['You train a ready model a little', 'more, with your own examples'], { on: 6, wait: '@fine' }, '@train', 104) + t.promise(92, 400, [['What it repairs', '@repairs'], ['What it does not repair', '@not'], ['When it is worth the work', '@worth']], 7);
    var state = [{ i1m: M }, { i1m: M, i1t: TH, i1a: FA, i1b: FB }]; state[2] = state[1]; state[3] = { i1m: M, i1t: TH, i1g: FA, i1b: FB }; state[4] = state[5] = state[6] = state[7] = state[3];
    var ALL = ['i1m', 'i1t', 'i1a', 'i1g', 'i1b']; for (i = 0; i < N; i++) ALL.push('i1e' + i);
    function rest(n) { ALL.forEach(function (id) { t.move(id, false, [[0, state[n][id] || off]]); }); t.move('i1f', false, [[0, { x: 980, y: 590, z: -300 }]]); }
    var T = z.T, drop = function (id, p, a) { t.move(id, true, t.drop(p, a, 640, 170)); };
    var acts = {
      1: function () { t.move('i1m', true, [[0, M0, t.OUT], [1500, M]]); drop('i1t', TH, 1500); drop('i1a', FA, T(1, '@wrong', -100)); drop('i1b', FB, T(1, '@invents', -100)); t.sway('cam1', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.6, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.02, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { var a = T(2, '@collects', -200), i; for (i = 0; i < N; i++) (function (i) { var b = a + i * 260, y = 520 - (i * 53) % 140, p = { x: 410, y: y + 10, z: 60, rx: -14, ry: -10, rz: -8 }, q = { x: 610, y: y - 40, z: 130, rx: -14, ry: -14, rz: 6 }, r = { x: 850, y: 330, z: -30, ry: -24, s: .5 }; t.move('i1e' + i, true, [[0, Object.assign({}, p, { s: .001 })], [b, Object.assign({}, p, { s: .001 }), t.OUT], [b + 300, p, t.IO], [b + 900, q, t.IN], [b + 1500, r], [b + 1520, Object.assign({}, r, { s: .001 })]]); })(i); },
      3: function () { z.swap('i1a', 'i1g', FA, T(3, '@right', -200)); },
      4: function () { z.lift('i1b', FB, T(4, '@invents', 0)); }, 5: function () { z.lift('i1b', FB, T(5, '@wrong', 0)); }
    };
    var go = {}; [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { rest(n); if (mv && acts[n]) acts[n](); }; });
    return { s: s, bare: 1, go: go };
  };
})();

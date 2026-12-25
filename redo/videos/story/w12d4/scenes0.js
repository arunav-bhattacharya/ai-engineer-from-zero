/* Step 1, the opening, in the studio look: the helper is a wide block with three slots. A stub is in the first one, and the customer gets the same sentence for each question. The finished bot stands beside it. The stub falls out, and the bot goes into the slot. */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.b7, L = k.when, HERE = { x: 186, y: 1000, z: 9.4 }, CUST = { pose: 'phone', top: '#84749B', topD: '#6C5E82', hair: '#A8764A', cut: 'bun', skin: '#E2B08C', skinD: '#C9966F', pants: '#2A3350', pantsD: '#212940' };
  S[1] = function () {
    var s = v.light(), h = '', put = t.put, off = t.off, P = function (x, y, m) { return Object.assign({ x: x, y: y, rx: -4, ry: -18 }, m); }, BX = P(980, 232), SL = [0, 1, 2].map(function (i) { return v.on(BX, { x: 0, y: -96 + i * 96, z: 30 }); }), BOT = P(900, 556, { z: 40 }), OUT = P(1130, 640, { rz: 16, z: 80 });
    s += v.person('c1p', CUST, { on: 0, off: 6 }, HERE) + v.person('c1q', Object.assign({}, CUST, { mood: 'sad' }), { on: 3, off: 6, wait: '@sentence' }, HERE) + v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: 0 });
    s += v.says(306, 40, ['How much is', 'the late fee?'], { on: 1, off: '3@each', wait: '@how' }, { size: 30, tail: 34 }) + v.says(306, 40, ['Can I pay', 'with a card?'], { on: 3, off: 6, wait: L(3, '@each') + 200 }, { size: 30, tail: 34 });
    s += v.sheet(394, 190, 344, 152, 'Your app', { on: 2, off: 6, wait: 0 }, 1) + v.typing('c1d', 428, 288, { on: 2, off: '2@policy', wait: 0 }) + v.words(426, 252, 27, ['Policy answers arrive', 'when you add RAG.'], { on: 2, off: 6, wait: '@policy' }) + v.stamp(512, 352, 'Each time', { on: 3, off: 6, wait: '@question' }, -4);
    h += v.shade('c1s', 520, 60, .13) + v.solid('c1b', '', 400, 312, t.PALE, { d: 130, r: 36 }) + v.solid('c1a', 'Account', 340, 76, 'mint', { d: 30, r: 20, fs: 28 }) + v.solid('c1o1', 'Other', 340, 76, 'sand', { d: 30, r: 20, fs: 28 }) + v.solid('c1u', 'Policy: stub', 340, 76, 'slate', { d: 30, r: 20, fs: 28 }) + v.solid('c1x', 'Policy: stub', 340, 76, v.KIND.hot, { d: 30, r: 20, fs: 28 }) + v.solid('c1r', 'RAG bot', 340, 76, 'blue', { d: 60, r: 20, fs: 30 });
    s += v.scene(h, { on: 0 }, 'c1o') + v.note(980, 26, 'The helper in your app', { on: 1, wait: '@helper' }) + v.note(900, 616, 'Finished, but not connected', { on: 4, off: '6@add', wait: '@finished' });
    s += v.name(84, 86, ['Add', 'RAG'], ['Your pages, and a model', 'that answers from them'], { on: 6, wait: '@add' }, '@rag', 128) + v.promise(92, 498, [['Connect it with one function', '@function'], ['See why an answer is wrong', '@why']], 7);
    // stage 0: the stub is in; 1: it is clay; 2: the bot stands beside it; 3: the bot is in
    function base(g) { put('c1s', { x: 975, y: 420, z: -160 }); put('c1b', BX); put('c1a', SL[1]); put('c1o1', SL[2]); put('c1u', g < 1 ? SL[0] : off(SL[0])); put('c1x', g === 1 || g === 2 ? SL[0] : off(SL[0])); put('c1r', g === 2 ? BOT : g > 2 ? SL[0] : off(BOT)); }
    return { s: s, bare: 1, go: {
      0: function () { base(0); },
      1: function (mv) { base(0); if (!mv) return; v.move('c1b', true, [[0, Object.assign({}, BX, { ry: -58, z: -160 }), v.OUT], [1300, BX]]); [['c1u', SL[0]], ['c1a', SL[1]], ['c1o1', SL[2]]].forEach(function (q, i) { v.move(q[0], true, v.slide(q[1], 900 + i * 260, 560, 200)); }); v.sway('c1o', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { base(0); v.dots('c1d', mv, 100, 1300); t.up(mv, 'c1u', SL[0], L(2, '@policy', 0), 60); },
      3: function (mv) { base(1); if (!mv) return; var a = L(3, '@stub', 0), way = [[0, SL[0]], [a, SL[0], v.IO], [a + 300, Object.assign({}, SL[0], { z: SL[0].z + 60 }), v.IO], [a + 900, SL[0]]]; v.move('c1u', true, way); v.tint('c1u', 'c1x', way, a, 320); },
      4: function (mv) { base(2); v.move('c1r', mv, v.slide(BOT, L(4, '@bot', 0), 800, 320)); },
      5: function (mv) { base(2); t.up(mv, 'c1r', BOT, L(5, '@search', 0), 60); },
      6: function (mv) {      // the stub falls out, and the bot goes into its place
        base(3); if (!mv) return; var a = L(6, '@add', 0); v.move('c1x', true, [[0, SL[0]], [a, SL[0], v.OUT], [a + 340, Object.assign({}, SL[0], { x: SL[0].x + 60, z: 150 }), v.IN], [a + 1100, off(OUT)]]);
        v.move('c1r', true, [[0, BOT], [a + 500, BOT, v.IO], [a + 1000, Object.assign({}, SL[0], { y: SL[0].y + 60, z: 220 }), v.IO], [a + 1600, SL[0]], [a + 1700, Object.assign({}, SL[0], { z: SL[0].z - 8 })], [a + 1820, SL[0]]]);
      },
      7: function (mv) { base(3); t.up(mv, 'c1r', SL[0], L(7, '@connect', 0), 60); }
    } };
  };
})();

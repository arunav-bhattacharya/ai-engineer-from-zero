/* Step 1, the opening, in the studio look: the bot is one closed machine with one lamp. The answer is wrong, and the lamp turns to clay. Two developers blame two different halves. Then the machine opens, each half has its name and its own score: the search is the bad one. */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.b7, L = k.when, HERE = { x: 186, y: 1000, z: 9.4 }, CUST = { pose: 'phone', top: '#C08A4E', topD: '#A37240', hair: '#2B2523', cut: 'bun', skin: '#B98A68', skinD: '#A07253', pants: '#2A3350', pantsD: '#212940' };
  S[1] = function () {
    var s = v.light(), h = '', put = t.put, off = t.off, P = function (x, y, m) { return Object.assign({ x: x, y: y, rx: 2, ry: -24 }, m); };
    var PALE = ['#EFF5FE', '#DCE8F9', '#C9DAF3', '#9DB4DB', '#1B2C52'], ONE = P(968, 322), CL = [P(882, 322), P(1055, 322)], OP = [P(834, 352), P(1086, 352)], LA = P(968, 142, { z: -40 }), GA = [P(834, 168, { z: 20 }), P(1086, 168, { z: 20 })];
    s += v.person('c1p', CUST, { on: 0, off: 6 }, HERE) + v.person('c1q', Object.assign({}, CUST, { mood: 'sad' }), { on: 2, off: 6, wait: '@help' }, HERE) + v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: 0 });
    // the two halves: first without a name, one machine; then with a name and a colour
    h += v.shade('c1s', 560, 70, .15) + [0, 1].map(function (i) { return v.solid('c1h' + i, '', 178, 250, PALE, { d: 128, r: 26 }) + v.solid('c1n' + i, ['Search', 'AI model'][i], 178, 250, ['sky', 'violet'][i], { d: 128, r: 26, fs: 28 }); }).join('') + v.solid('c1w', 'Support bot', 352, 250, PALE, { d: 128, r: 30, fs: 34 });
    h += v.solid('c1l', '', 78, 78, 'slate', { d: 34, r: 39 }) + v.solid('c1k', '!', 78, 78, v.KIND.hot, { d: 34, r: 39, fs: 46 }) + v.solid('c1g0', '1 of 2', 178, 88, v.KIND.hot, { d: 56, r: 22, fs: 38 }) + v.solid('c1g1', '2 of 2', 178, 88, 'mint', { d: 56, r: 22, fs: 38 });
    s += v.scene(h, { on: 0 }, 'c1c') + v.says(306, 40, ['How much can', 'I pay at once?'], { on: 1, off: 6, wait: '@asks' }, { size: 30, tail: 34 });
    s += v.sheet(394, 190, 300, 150, 'Support bot', { on: 2, off: 6, wait: 0 }, 1) + v.typing('c1d', 428, 288, { on: 2, off: '2@five', wait: 0 }) + v.words(426, 256, 58, ['$5,000'], { on: 2, off: 6, wait: '@five' }) + v.stamp(566, 162, 'Wrong', { on: 2, off: 6, wait: '@help' }) + v.note(544, 350, 'Help page: $10,000', { on: 2, off: 6, wait: '@ten' });
    s += v.from(486, 436, 'One developer', ['It is the model'], { on: 4, off: 6, wait: '@developer' }, { kind: 'you', size: 27 }) + v.from(486, 548, 'Another one', ['It is the search'], { on: 4, off: 6, wait: '@another' }, { kind: 'you', size: 27 });
    s += v.note(968, 470, 'One score for all', { on: 1, off: 6, wait: '@bot' }) + v.stamp(886, 526, 'No proof', { on: 5, off: 6, wait: '@prove' }, -4);
    s += v.note(834, 506, 'The right texts', { on: 6, wait: '@each' }) + v.note(1086, 506, 'True to the texts', { on: 6, wait: '@score' });
    s += v.name(84, 86, ['RAG', 'evaluation'], ['One score for the search,', 'and one for the answer'], { on: 6, wait: '@rag' }, '@evaluation', 112) + v.promise(92, 494, [['Measure both halves', '@measure'], ['Know what to repair first', '@repair']], 8);
    // stage 0: closed, 1: closed with the clay lamp, 2: the halves have names, 3: open with two scores
    function base(g) { put('c1s', { x: 960, y: 486, z: -200 }); [0, 1].forEach(function (i) { put('c1h' + i, off(CL[i])); put('c1n' + i, g < 2 ? off(CL[i]) : g < 3 ? CL[i] : OP[i]); put('c1g' + i, g < 3 ? off(GA[i]) : GA[i]); }); put('c1w', g < 2 ? ONE : off(ONE)); put('c1l', g < 1 ? LA : off(LA)); put('c1k', g === 1 || g === 2 ? LA : off(LA)); }
    return { s: s, bare: 1, go: {
      0: function () { base(0); },
      1: function (mv) {
        base(0); v.move('c1w', mv, [[0, Object.assign({}, ONE, { ry: -62, z: -160 }), v.OUT], [1500, ONE]]); v.move('c1l', mv, v.drop(LA, 1100, 600, 90));
        if (mv) { v.sway('c1c', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { base(1); v.dots('c1d', mv, 100, 1500); var a = L(2, '@help', 0), way = [[0, LA], [a, LA, v.IO], [a + 300, Object.assign({}, LA, { y: LA.y - 10, z: 40 }), v.IO], [a + 900, LA]]; if (mv) { v.move('c1l', true, way); v.tint('c1l', 'c1k', way, a, 340); } },
      3: function (mv) {      // each half shows what it is, and the machine stays closed
        base(2); if (!mv) return; var a = L(3, '@searches', 0), b = Math.max(a + 900, L(3, '@model', 0)), C = CL[1], way = [[0, off(C)], [a, off(C)], [a + 180, C], [b, C, v.IO], [b + 340, Object.assign({}, C, { z: 70 }), v.IO], [b + 950, C]]; v.move('c1w', true, [[0, ONE], [a + 60, ONE], [a + 260, off(ONE)]]); v.move('c1n0', true, [[0, off(CL[0])], [a, off(CL[0])], [a + 180, CL[0], v.IO], [a + 520, Object.assign({}, CL[0], { z: 70 }), v.IO], [a + 1100, CL[0]]]);
        v.move('c1h1', true, way); v.tint('c1h1', 'c1n1', way, b + 40, 320);
      },
      4: function (mv) { base(2); t.up(mv, 'c1n1', CL[1], L(4, '@model'), 80); t.up(mv, 'c1n0', CL[0], L(4, '@search'), 80); },
      5: function (mv) { base(2); t.up(mv, 'c1k', LA, L(5, '@score'), 70); },
      6: function (mv) {      // the machine opens, the one lamp goes, and each half gets its own score
        base(3); var a = L(6, '@opens', 0), b = L(6, '@each', 100); [0, 1].forEach(function (i) { v.move('c1n' + i, mv, [[0, CL[i]], [a, CL[i], v.IO], [a + 1000, OP[i]]]); v.move('c1g' + i, mv, v.drop(GA[i], Math.max(a + 700, b) + i * 420, 620, 110)); }); if (mv) v.move('c1k', true, [[0, LA], [a, LA, v.IN], [a + 420, off(LA, { y: LA.y - 80 })]]);
      },
      7: function (mv) { base(3); t.up(mv, 'c1g0', GA[0], L(7, '@search'), 70); t.up(mv, 'c1n0', OP[0], L(7, '@search') + 160, 80); },
      8: function (mv) { base(3); t.up(mv, 'c1g0', GA[0], L(8, '@both'), 60); t.up(mv, 'c1g1', GA[1], L(8, '@both') + 260, 60); }
    } };
  };
})();

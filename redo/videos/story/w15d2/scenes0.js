/* Step 1, the opening, in the studio look: a thick board with a number. After the repair all 36 runs end, in green. Then the board turns around, and its back shows the wrong answers: 15 before, 27 now. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, d = k.d3;
  var N = { x: 930, y: 286, rx: -9, ry: -22, s: 1 }, A0 = { x: 980, y: 300, z: -300, rx: -9, ry: -60, s: 1 }, C = { x: 936, y: 286, rx: -9, ry: -22, s: .95 };
  var CUSTOMER = { pose: 'phone', top: '#7C6AA8', topD: '#67578F', hair: '#4A2E22', cut: 'curly', skin: '#B98764', skinD: '#A07252', pants: '#3A3F4F', pantsD: '#2D313F' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var F = d.board('c1s', N, [['sky', d.big('22 of 36', 'runs end', '#1B2438')], ['mint', d.big('36 of 36', 'runs end', '#17402B')]], [['sand', d.big('15 of 36', 'wrong answers', '#1B2438')], ['clay', d.big('27 of 36', 'wrong answers', '#fff')]]), s = t.light();
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 6, wait: '@payment' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 3, off: 6, wait: '@customer' });
    s += t.says(306, 44, ['I paid', 'my bill!'], { on: 3, off: 6, wait: '@paid' }, { size: 30, tail: 34 });
    s += t.sheet(372, 214, 270, 186, 'AI helper', { on: 3, off: 6, wait: '@say' }, 1) + t.words(400, 280, 39, ['No payment', 'found'], { on: 3, off: 6, wait: '@have' }) + t.stamp(520, 384, 'Wrong', { on: 4, off: 6, wait: '@wrong' });
    s += t.note(930, 600, 'Your test', { on: 1, off: 2, wait: '@test' }) + t.note(930, 600, 'After your repair', { on: 2, off: 4, wait: '@repair' }) + t.note(930, 600, 'Before the repair', { on: 4, off: 5, wait: '@before' }) + t.note(930, 600, 'After the repair', { on: 5, off: 6, wait: 0 });
    s += t.name(84, 86, ['Put the helper', 'in a harness'], ['All the code around the model'], { on: 6, wait: '@harness' }, '@code', 84);
    s += t.promise(92, 460, [['Build a harness', '@build'], ['Test it with a crash', '@crash'], ['See what it cannot do', '@cannot']], 7);
    s += t.scene(F.wrap(), { on: 0 }, 'c1c');
    var st = function (n) { return n < 2 ? { a: 0 } : n < 4 ? { a: 1 } : n < 5 ? { a: 1, turn: 180, b: 0 } : { a: 1, turn: 180, b: 1 }; }, set = function (n, P) { F.rest(Object.assign({ P: P }, st(n))); };
    return { s: s, bare: 1, go: {
      0: function () { set(0, A0); },
      1: function (mv) { set(1, N); if (!mv) return; t.move('c1s', true, [[0, A0, t.OUT], [1700, N]]);
        t.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { set(2, N); if (!mv) return; var a = L(2, '@thirty', 0); d.swap('c1sa0', 'c1sa1', [[0, F.F()], [a, F.F(), t.IO], [a + 260, F.F({ z: 60 }), t.IO], [a + 640, F.F()]], a + 260); },
      3: function () { set(3, N); },
      4: function (mv) { set(4, N); if (mv) F.turn(0, 180, L(4, '@count', 0), 1300, 1, 0); },
      5: function (mv) { set(5, N); if (!mv) return; var a = L(5, '@twenty', 0); d.swap('c1sz0', 'c1sz1', [[0, F.Z()], [a, F.Z(), t.IO], [a + 260, F.Z({ z: -113 }), t.IO], [a + 640, F.Z()]], a + 260); },
      6: function (mv) { set(6, C); t.move('c1s', mv, [[0, N], [330, N, t.IO], [1380, C]]); },
      7: function () { set(7, C); }
    } };
  };
})();

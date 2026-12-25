/* Step 1, the opening, in the studio look: Mia asks her chat app to pay a bill, and it cannot. The tool stands in the glass of another app: her request hits the glass and falls. Copies of the tools go wrong. Then one server is the door to the tools. */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.b7, L = k.when, HERE = { x: 186, y: 1000, z: 9.4 }, MIA = { pose: 'phone', top: '#6E8FB4', topD: '#587799', hair: '#7A4A2E', cut: 'bob', skin: '#E2B08C', skinD: '#C9966F', pants: '#2A3350', pantsD: '#212940' };
  S[1] = function () {
    var s = v.light(), h = '', put = t.put, off = t.off, P = function (x, y, m) { return Object.assign({ x: x, y: y, rx: -5, ry: -20 }, m); };
    var GP = P(970, 262), T = ['Find a bill', 'Pay a bill', 'Payment status'], IT = function (i) { return v.on(GP, { x: 0, y: -88 + i * 88, z: -20 }); }, HIT = P(712, 330, { z: 60 }), LIE = P(610, 570, { z: 60, rz: -9 }), CP = [P(864, 556), P(1084, 556)], DOOR = v.on(GP, { x: 0, y: 214, z: 20 });
    s += v.person('c1p', MIA, { on: 0, off: 6 }, HERE) + v.person('c1q', Object.assign({}, MIA, { mood: 'sad' }), { on: 2, off: 6, wait: '@answers' }, HERE) + v.tag(112, 604, 'Mia', '', { on: 1, off: 6, wait: 0 });
    s += v.says(306, 40, ['Please pay', 'my power bill'], { on: 1, off: 6, wait: '@please' }, { size: 30, tail: 34 }) + v.sheet(394, 184, 330, 128, 'Chat app', { on: 2, off: 6, wait: 0 }, 1) + v.typing('c1d', 428, 268, { on: 2, off: '2@cannot', wait: 0 }) + v.words(426, 252, 33, ['I cannot pay bills'], { on: 2, off: 6, wait: '@cannot' });
    h += v.shade('c1s', 520, 70, .15) + v.glass('c1g', 380, 316, '', { d: 120, r: 34, e: 10 }) + T.map(function (q, i) { return v.solid('c1t' + i, q, 300, 70, ['sky', 'mint', 'violet'][i], { d: 52, r: 18, fs: 28 }); }).join('');
    h += v.solid('c1r', 'Pay a bill?', 216, 66, 'blue', { d: 44, r: 18, fs: 27 }) + v.solid('c1x', 'Pay a bill?', 216, 66, v.KIND.hot, { d: 44, r: 18, fs: 27 }) + [0, 1].map(function (i) { return v.solid('c1c' + i, 'Copy ' + (i + 1), 184, 84, t.PALE, { d: 46, r: 20, fs: 28 }) + v.solid('c1w' + i, 'Copy ' + (i + 1), 184, 84, v.KIND.hot, { d: 46, r: 20, fs: 28 }); }).join('') + v.solid('c1m', 'MCP server', 380, 78, 'blue', { d: 90, r: 24, fs: 32 });
    s += v.scene(h, { on: 0 }, 'c1o') + v.note(970, 34, 'Bill app', { on: 3, wait: '@another' }) + v.stamp(500, 454, 'No way in', { on: 4, off: 5, wait: '@reach' }, -5) + v.note(955, 626, 'Written again for each app', { on: 5, off: 6, wait: '@writes' });
    s += v.name(84, 86, ['MCP', 'server'], ['One door to your tools,', 'for many apps'], { on: 6, wait: '@mcp' }, '@server', 124) + v.promise(92, 498, [['Build it', '@build'], ['Test it', '@test'], ['Connect it to a chat app', '@connect']], 7);
    function base(g) { put('c1s', { x: 960, y: 462, z: -200 }); put('c1g', g >= 1 ? GP : off(GP)); T.forEach(function (q, i) { put('c1t' + i, g >= 1 ? IT(i) : off(IT(i))); }); put('c1r', off(HIT)); put('c1x', g === 2 || g === 3 ? LIE : off(LIE)); [0, 1].forEach(function (i) { put('c1c' + i, g === 3 && !i ? CP[i] : off(CP[i])); put('c1w' + i, g === 3 && i ? CP[i] : off(CP[i])); }); put('c1m', g >= 4 ? DOOR : off(DOOR)); }
    return { s: s, bare: 1, go: {
      0: function () { base(1); },
      1: function (mv) {
        base(1); v.move('c1g', mv, [[0, Object.assign({}, GP, { ry: -58, z: -160 }), v.OUT], [1500, GP]]); T.forEach(function (q, i) { v.move('c1t' + i, mv, v.drop(IT(i), 500 + (2 - i) * 260, 620, 130)); });
        if (mv) { v.sway('c1o', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { base(1); v.dots('c1d', mv, 100, 1300); },
      3: function (mv) { base(1); t.up(mv, 'c1t1', IT(1), L(3, '@tool', 0), 90); },
      4: function (mv) {      // the request flies to the glass, hits it and falls
        base(2); if (!mv) return; T.forEach(function (q, i) { t.up(true, 'c1t' + i, IT(i), L(4, '@three', 0) + i * 160, 50); });
        var a = L(4, '@other', 0), A = P(520, 330, { z: 60, s: .7 }), way = [[0, off(A)], [a - 500, off(A)], [a - 380, A, v.IN], [a, HIT, v.OUT], [a + 180, Object.assign({}, HIT, { x: HIT.x - 26, rz: -4 }), v.IN], [a + 700, LIE, v.OUT], [a + 780, Object.assign({}, LIE, { y: LIE.y - 8 }), 'ease-in'], [a + 860, LIE]]; way = t.hid(way); v.move('c1r', true, way); v.tint('c1r', 'c1x', way, a, 260);
      },
      5: function (mv) {
        base(3); [0, 1].forEach(function (i) { var at = L(5, '@writes', 0) + i * 420, way = v.drop(CP[i], at, 640, 170); if (!i) return v.move('c1c0', mv, way); if (!mv) return; var a = L(5, '@wrong', 0); way = way.concat([[a, CP[1], v.IO], [a + 260, Object.assign({}, CP[1], { z: 60 }), v.IO], [a + 800, CP[1]]]); way = t.hid(way); v.move('c1c1', true, way); v.tint('c1c1', 'c1w1', way, a, 320); });
      },
      6: function (mv) {      // the copies and the request go, and the door comes
        base(4); if (mv) [['c1c0', CP[0]], ['c1w1', CP[1]], ['c1x', LIE]].forEach(function (q) { v.move(q[0], true, [[0, q[1], v.IN], [420, off(q[1], { y: q[1].y + 90 })]]); });
        v.move('c1m', mv, v.drop(DOOR, L(6, '@server', 0) - 200, 760, 200)); if (mv) T.forEach(function (q, i) { t.up(true, 'c1t' + i, IT(i), L(6, '@tools', 0) + i * 140, 60); });
      },
      7: function (mv) { base(4); t.up(mv, 'c1m', DOOR, L(7, '@connect'), 60); }
    } };
  };
})();

/* Step 1, the opening, in the studio look: a board with sixty keys, each one is an answer. Only five have a vote, and the dashboard sees only them. At the name of the topic, a wave goes over the board, and the wrong answers rise and turn to clay. */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, L = k.when, mix = t.mix, NC = 10, NR = 6, N = NC * NR, VOTE = [3, 17, 28, 41, 55], BADT = [6, 12, 15, 24, 27, 33, 38, 44, 46, 52, 57, 21], I = [];
  for (var q0 = 0; q0 < N; q0++) I.push(q0);
  var CUSTOMER = { pose: 'phone', top: '#4F7F9B', topD: '#3E6780', hair: '#1F1B1A', cut: 'afro', skin: '#7A5240', pants: '#3F4B66', pantsD: '#323D56' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 846, y: 460, z: -220, rx: 62, rz: -34, s: .84 }, A = { x: 850, y: 448, rx: 50, rz: -14, s: .8 }, Z = { x: 940, y: 326, rx: 48, rz: -14, s: .64 };
  S[1] = function () {
    var s = v.light(), key = function (id, kind, tx) { return v.solid(id, tx || '', 56, 50, kind, { d: 26, fs: 26, r: 11 }); };
    s += v.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + v.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 2, off: 6, wait: '@fails' }, HERE) + v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += v.scene(v.solid('c1f', '', 690, 400, 'slate', { d: 26, r: 26 }) + I.map(function (i) { return key('c1k' + i, VOTE.indexOf(i) < 0 ? t.ICE : 'blue', '') + (BADT.indexOf(i) < 0 ? '' : key('c1x' + i, 'clay')); }).join(''), { on: 0 }, 'c1c', [1700, '60% 45%']);
    s += v.says(326, 44, ['When does AutoPay', 'take the money?'], { on: 1, off: 6, wait: '@asks' }, { size: 28, tail: 40 });
    s += v.sheet(384, 192, 336, 128, 'Your bot', { on: 2, off: 4, wait: '@bot' }, 1) + v.words(416, 252, 38, ['On the due date'], { on: 2, off: 4, wait: '@gives' }) + v.stamp(640, 170, 'Wrong', { on: 2, off: 4, wait: '@wrong' }) + v.note(1000, 250, 'Account on that day: $0', { on: 2, off: 4, wait: '@empty' });
    s += v.sheet(384, 192, 394, 128, 'Your dashboard', { on: 4, off: 6, wait: '@dashboard' }) + v.words(416, 252, 38, ['No problems found'], { on: 4, off: 6, wait: '@shows' }) + v.sure(716, 204, { on: 4, off: 6, wait: '@problem' });
    s += v.note(980, 612, 'Votes: 5 of 60 answers', { on: 5, off: 6, wait: '@eight' }) + v.note(980, 612, 'No vote', { on: 3, off: 5, wait: '@touch' });
    s += v.name(84, 78, ['User', 'feedback'], ['Votes, and all the things', 'that people do'], { on: 6, wait: 150 }, '@people', 104) + v.promise(92, 474, [['Read the signals', '@read'], ['Learn why votes mislead', '@why'], ['Turn a signal into a test', '@turn']], 7);
    var HID = { x: 0, y: 0, o: 0 }, F = function (C) { return v.on(C, { x: 0, y: 0, z: -34 }); }, K = function (C, i, z) { return v.on(C, { x: -288 + (i % NC) * 64, y: -145 + Math.floor(i / NC) * 58, z: z || 0 }); }, UP = function (i) { return VOTE.indexOf(i) < 0 ? 0 : 34; };
    function put(id, P) { v.move(id, false, [[0, P || HID]]); }
    function base(C, up) { put('c1f', F(C)); I.forEach(function (i) { put('c1k' + i, K(C, i, up ? UP(i) : 0)); if (BADT.indexOf(i) >= 0) put('c1x' + i); }); }
    function cured(C) { base(C, 1); BADT.forEach(function (i) { put('c1k' + i); put('c1x' + i, K(C, i, 40)); }); }
    return { s: s, bare: 1, go: {
      0: function () { base(A0); },
      1: function (mv) { base(A); if (mv) { v.move('c1f', true, [[0, F(A0), v.IO], [1700, F(A)]]); I.forEach(function (i) { v.move('c1k' + i, true, [[0, K(A0, i), v.IO], [1700, K(A, i)]]); }); v.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { base(A); if (mv) { var a = L(2, '@wrong', 0), P = K(A, 24); v.move('c1k24', true, [[0, P], [a, P, v.IO], [a + 300, K(A, 24, 60), v.IO], [a + 900, P]]); } },
      3: function (mv) { base(A); if (mv) { var a = L(3, '@touch', -200), P = K(A, 24); v.move('c1k24', true, [[0, P], [a, P, v.IO], [a + 260, K(A, 24, -16), v.IO], [a + 620, P]]); } },
      4: function (mv) { base(A); if (mv) { var a = L(4, '@next', 0); [27, 33, 46].forEach(function (i, j) { var P = K(A, i), b = a + j * 420; v.move('c1k' + i, true, [[0, P], [b, P, v.IO], [b + 260, K(A, i, 50), v.IO], [b + 760, P]]); }); } },
      5: function (mv) { base(A, 1); if (mv) VOTE.forEach(function (i, j) { var a = L(5, '@eight', 0) + j * 150, P = K(A, i); v.move('c1k' + i, true, [[0, P], [a, P, v.OUT], [a + 420, K(A, i, 48), v.IO], [a + 760, K(A, i, 34)]]); }); },
      6: function (mv) {
        cured(Z); if (!mv) return; v.move('c1f', true, [[0, F(A)], [300, F(A), v.IO], [1400, F(Z)]]); var g = Math.max(1700, L(6, '@people', -200));
        I.forEach(function (i) { var c = i % NC, r = Math.floor(i / NC), a = g + c * 130 + r * 40, P = K(A, i, UP(i)), Q = K(Z, i, UP(i)), b = BADT.indexOf(i) >= 0, m = [[0, P], [300, P, v.IO], [1400, Q], [a, Q, v.IO], [a + 220, K(Z, i, UP(i) + 26), v.IO]]; if (!b) { v.move('c1k' + i, true, m.concat([[a + 520, Q]])); return; } var T = K(Z, i, 40); v.move('c1k' + i, true, m.concat([[a + 330, T], [a + 420, mix(T, { o: 0 })]])); v.move('c1x' + i, true, [[0, mix(T, { o: 0 })], [a + 300, mix(T, { o: 0 })], [a + 400, T], [a + 620, K(Z, i, 58), v.IO], [a + 900, T]]); });
      },
      7: function () { cured(Z); }
    } };
  };
})();

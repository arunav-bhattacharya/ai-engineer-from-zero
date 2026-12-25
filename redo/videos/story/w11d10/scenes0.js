/* Step 1, the opening, in the studio look: the memory of the server as twelve glass places, each with a tiny block. The question of the customer finds no free place, turns to clay and falls. Then the glass goes, the tiny blocks move together, and the question gets a place. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var LEO = Object.assign({}, k.CAST.Leo, { pose: 'phone' }), HERE = { x: 184, y: 1000, z: 9.4 }, N = 12, V = { rx: -12, ry: -14 };
  var GX = function (i) { return 736 + (i % 4) * 142; }, GY = function (i) { return 298 + Math.floor(i / 4) * 104; }, G = function (i) { return Object.assign({ x: GX(i), y: GY(i), z: 0 }, V); }, TINY = function (i) { return t.on(G(i), { x: -36, y: 4, z: -8 }); }, PACK = function (i) { return Object.assign({ x: 734 + (i % 6) * 48, y: 320 + Math.floor(i / 6) * 76, z: 10 }, V); };
  S[1] = function () {
    var s = t.light(), CQ = { fs: 25, h: 62, w: 236, r: 15, d: 9, pad: 18 };
    s += t.person('k1p', LEO, { on: 0, off: 6 }, HERE) + t.person('k1q', Object.assign({}, LEO, { mood: 'sad' }), { on: 2, off: 5, wait: '@busy' }, HERE) + t.tag(106, 604, 'Leo', 'customer', { on: 1, off: 6, wait: '@leo' });
    s += t.says(292, 40, ['Is my water', 'bill paid?'], { on: 1, off: 6, wait: '@water' }, { size: 27, tail: 34 });
    s += t.scene(t.caustic('k1f', 640, 110) + Array.from({ length: N }, function (_, i) { return t.solid('k1b' + i, '', 34, 54, 'blue', { d: 30, r: 9 }); }).join('') + Array.from({ length: N }, function (_, i) { return t.glass('k1g' + i, 126, 86, '', { d: 46, r: 18, e: 5 }); }).join('') + t.glass('k1t', 560, 220, '', { d: 90, r: 30, e: 8 }) + t.shade('k1u', 210, 36, .16) + t.card('k1c', 'Leo’s question', Object.assign({ kind: 'me' }, CQ)) + t.card('k1h', 'Leo’s question', Object.assign({ kind: 'hot' }, CQ)) + t.solid('k1l', 'Leo', 78, 54, 'mint', { d: 30, r: 12, fs: 24 }), { on: 0 }, 'k1z');
    s += t.note(950, 592, 'The memory of the server', { on: 3, off: 6, wait: '@server' }) + t.stamp(330, 250, 'Busy', { on: 2, off: 5, wait: '@busy' }, -4) + t.log(456, 420, 'in use: 17%', { on: 4, off: 6, wait: '@empty' });
    s += t.name(84, 84, ['The KV cache', 'in blocks'], ['Many chats,', 'one memory'], { on: 6, wait: 0 }, '@fills', 80);
    s += t.promise(92, 464, [['See what fills the memory', '@fills'], ['Use small blocks', '@blocks'], ['Set the right limit', '@limit']], 6);
    var hide = [0, { x: 0, y: 0, o: 0 }], tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, C0 = { x: 640, y: 116, z: 130, rz: -2 }, HIT = { x: 950, y: 190, z: 120, rz: 2 }, F = { x: 556, y: 566, z: 90, rx: 38, rz: -8 }, UF = { x: 560, y: 592, z: 40 }, LP = Object.assign({ x: 1066, y: 320, z: 10 }, V), TR = Object.assign({ x: 944, y: 356, z: -30 }, V);
    // n: 0 the places, 1 the question at Leo, 2 clay on the floor, 3 packed
    function rest(n) { for (var i = 0; i < N; i++) { t.move('k1g' + i, false, [n > 2 ? hide : [0, G(i)]]); t.move('k1b' + i, false, [[0, n > 2 ? PACK(i) : TINY(i)]]); } t.move('k1t', false, [n > 2 ? [0, TR] : hide]); t.move('k1f', false, [[0, { x: 950, y: 560, z: -300, s: 1.2 }]]); t.move('k1c', false, [n === 1 ? [0, C0] : hide]); t.move('k1h', false, [n === 2 ? [0, F] : hide]); t.move('k1u', false, [n === 2 ? [0, UF] : hide]); t.move('k1l', false, [n > 2 ? [0, LP] : hide]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return; for (var i = 0; i < N; i++) { var a = 100 + i * 70, P = G(i), Q = Object.assign({}, P, { ry: -58, z: -160 }); t.move('k1g' + i, true, [[0, Q], [a, Q, t.OUT], [a + 900, P]]); t.move('k1b' + i, true, t.drop(TINY(i), a + 700, 520, 70)); } var c = L(1, '@asks', 0) + 900, U = tiny({ x: 500, y: 100, z: 100 }); t.move('k1c', true, [[0, U], [c, U, t.OUT], [c + 560, C0]]);
        t.sway('k1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.4, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['k1p', 'k1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(2); if (!mv) return; var a = L(2, '@goes', 100), d = Math.max(L(2, '@busy', 100), a + 900); t.move('k1c', true, [[0, C0], [a, C0, t.IO], [a + 700, HIT], [d, HIT], [d + 1, tiny(HIT)]]);
        t.move('k1h', true, [[0, tiny(HIT)], [d, tiny(HIT)], [d + 1, HIT, t.IO], [d + 240, Object.assign({}, HIT, { y: HIT.y - 18, rz: -6 }), t.IN], [d + 900, F, t.OUT], [d + 1030, Object.assign({}, F, { y: F.y - 16, rx: 30, rz: -11 }), t.IN], [d + 1160, F]]); t.move('k1u', true, [[0, tiny(UF)], [d + 560, tiny(UF)], [d + 900, UF]]); },
      3: function (mv) { rest(2); for (var i = 0; i < 4; i++) t.glow('k1g' + i + 'r', mv, L(3, '@each', 0) + i * 160, 900); },
      4: function (mv) { rest(2); if (!mv) return; for (var i = 0; i < N; i++) { var P = TINY(i), a = L(4, '@inside', 0) + i * 40; t.move('k1b' + i, true, [[0, P], [a, P, t.IO], [a + 260, Object.assign({}, P, { y: P.y - 8, z: P.z + 26 }), t.IO], [a + 640, P]]); } },
      5: function (mv) { rest(3); if (!mv) return; var a = L(5, '@takes', 100), b = Math.max(L(5, '@fit', 0), a + 1500), i; for (i = 0; i < N; i++) { var P = G(i), q = a + i * 40; t.move('k1g' + i, true, [[0, P], [q, P, t.IN], [q + 420, tiny(P)]]); t.move('k1b' + i, true, [[0, TINY(i)], [q + 420, TINY(i), t.IO], [q + 1150, PACK(i)]]); }
        t.move('k1h', true, [[0, F], [b - 500, F, t.IN], [b, tiny(Object.assign({}, F, { y: 420, rx: 0 }))]]); t.move('k1u', true, [[0, UF], [b - 500, UF], [b - 200, tiny(UF)]]); t.move('k1l', true, t.drop(LP, b, 640, 110)); t.move('k1t', true, [[0, tiny(TR)], [a + 700, tiny(TR), t.OUT], [a + 1300, TR]]); },
      6: function (mv) { rest(3); var P = LP, a = L(6, '@limit', 0); t.move('k1l', mv, [[0, P], [a, P, t.IO], [a + 300, Object.assign({}, P, { y: P.y - 14, z: P.z + 40 }), t.IO], [a + 800, P]]); }
    } };
  };
})();

/* Step 1, the opening, in the studio look: a thick report with a green block of 100 percent. The answer to one question is wrong. The tag with the time of the run swings out: 9:00. The block of the new run falls next to it, broken, and the green block turns to clay. Then the report of a new run, with 87 percent and its name. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var ZOE = Object.assign({}, k.CAST.Zoe, { pose: 'stand' }), HERE = { x: 184, y: 1000, z: 9.4 }, V = { rx: -10, ry: -16 };
  var R = Object.assign({ x: 900, y: 320, z: 0 }, V), M = t.on(R, { x: 0, y: 14, z: 34 }), TG = t.on(R, { x: 132, y: -112, z: 46 }), F = { x: 860, y: 572, z: 90, rx: 38, rz: -7 }, UF = { x: 864, y: 598, z: 40 };
  S[1] = function () {
    var s = t.light();
    s += t.person('z1p', ZOE, { on: 0, off: 6 }, HERE) + t.person('z1q', Object.assign({}, ZOE, { mood: 'sad' }), { on: 3, off: 6, wait: '@wrong' }, HERE) + t.tag(106, 604, 'Zoe', 'developer', { on: 1, off: 6, wait: '@zoe' });
    s += t.says(330, 40, ['What is the', 'late fee?'], { on: 3, off: 6, wait: '@question' }, { size: 27, tail: 34 }) + t.sheet(396, 166, 226, 130, 'The helper', { on: 3, off: 6, wait: '@answer' }) + t.words(424, 246, 28, ['I don’t know.'], { on: 3, off: 6, wait: '@answer' }) + t.stamp(430, 316, 'Wrong', { on: 3, off: 6, wait: '@wrong' }, -4);
    s += t.scene(t.caustic('z1f', 620, 110) + t.shade('z1s', 420, 50, .15) + t.solid('z1r', '', 480, 330, 'sky', { d: 56, r: 28 }) + t.solid('z1m', '100%', 380, 170, 'mint', { d: 50, r: 26, fs: 72, sub: 'of the tests pass' }) + t.solid('z1h', '100%', 380, 170, 'clay', { d: 50, r: 26, fs: 72, sub: 'an old number' }) + t.solid('z1n', '87%', 380, 170, 'mint', { d: 50, r: 26, fs: 72, sub: 'run of today, 14:00' }) + t.shade('z1u', 210, 34, .16) + t.card('z1t', 'Run of 9:00', { kind: 'you', fs: 25, h: 56, w: 190, r: 14, d: 9, pad: 18 }) + t.card('z1b', 'Run of 11:00: error', { kind: 'hot', fs: 25, h: 60, w: 290, r: 15, d: 9, pad: 18 }), { on: 0 }, 'z1z');
    s += t.note(900, 98, 'The report', { on: 2, off: 6, wait: '@report' });
    s += t.name(84, 84, ['A checkpoint'], ['One full run,', 'one honest report'], { on: 6, wait: 0 }, '@checkpoint', 84);
    s += t.promise(92, 404, [['Make one full run', '@run'], ['Write an honest report', '@report'], ['Plan a fix for each fault', '@plan']], 6);
    var hide = [0, { x: 0, y: 0, o: 0 }], tiny = function (P) { return Object.assign({}, P, { s: .001 }); };
    // m: 1 green, 2 clay, 3 the new number. n: 0 no tag, 1 the tag, 2 also the broken run
    function rest(m, n) { t.move('z1f', false, [[0, { x: 900, y: 560, z: -300, s: 1.2 }]]); t.move('z1s', false, [[0, { x: 900, y: 526, z: -160 }]]); t.move('z1r', false, [[0, R]]); [['z1m', 1], ['z1h', 2], ['z1n', 3]].forEach(function (q) { t.move(q[0], false, [m === q[1] ? [0, M] : hide]); }); t.move('z1t', false, [n ? [0, TG] : hide]); t.move('z1b', false, [n > 1 ? [0, F] : hide]); t.move('z1u', false, [n > 1 ? [0, UF] : hide]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(1, 0); },
      1: function (mv) { rest(1, 0); if (!mv) return; var a = Object.assign({}, R, { ry: -58, z: -200 }); t.move('z1r', true, [[0, a, t.OUT], [1300, R]]); t.move('z1m', true, t.drop(M, 1200, 640, 110));
        t.sway('z1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.4, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['z1p', 'z1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(1, 0); if (!mv) return; var a = L(2, '@hundred', 0); t.move('z1m', true, [[0, M], [a, M, t.IO], [a + 280, Object.assign({}, M, { y: M.y - 14, z: M.z + 40 }), t.IO], [a + 760, M]]); },
      3: function () { rest(1, 0); },
      4: function (mv) { rest(1, 2); if (!mv) return; var a = L(4, '@morning', 100), b = L(4, '@broke', 200), U = Object.assign({}, TG, { y: TG.y + 60, s: .001 }), H = { x: 960, y: -90, z: 210, rx: 0, rz: 4 }; t.move('z1t', true, [[0, U], [a, U, t.OUT], [a + 560, TG]]);
        t.move('z1b', true, [[0, H], [b, H, t.IN], [b + 720, F, t.OUT], [b + 850, Object.assign({}, F, { y: F.y - 16, rx: 30, rz: -10 }), t.IN], [b + 980, F]]); t.move('z1u', true, [[0, tiny(UF)], [b + 380, tiny(UF)], [b + 720, UF]]); },
      5: function (mv) { rest(2, 2); if (!mv) return; var a = L(5, '@true', 200), o = L(5, '@old', 0); t.move('z1t', true, [[0, TG], [o, TG, t.IO], [o + 320, Object.assign({}, TG, { y: TG.y - 18, z: TG.z + 70 }), t.IO], [o + 900, TG]]); t.move('z1m', true, [[0, M], [a, M], [a + 1, tiny(M)]]); t.move('z1h', true, [[0, tiny(M)], [a, tiny(M)], [a + 1, M]]); },
      6: function (mv) { rest(3, 0); if (!mv) return; var a = L(6, '@run', 200), B = Object.assign({}, M, { y: M.y - 60, z: M.z + 60, s: .001 }); t.move('z1h', true, [[0, M], [a - 300, M, t.IN], [a, tiny(M)]]); t.move('z1n', true, [[0, B], [a, B, t.OUT], [a + 600, M]]); t.move('z1t', true, [[0, TG, t.IN], [400, tiny(TG)]]); t.move('z1b', true, [[0, F, t.IN], [400, tiny(F)]]); t.move('z1u', true, [[0, UF], [300, tiny(UF)]]); }
    } };
  };
})();

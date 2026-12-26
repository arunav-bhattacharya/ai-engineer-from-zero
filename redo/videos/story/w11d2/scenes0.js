/* Step 1, the opening, in the studio look: a doctor with private notes, and the memory of the laptop as a glass tray. The large block of the model falls on it, does not fit, turns to clay and slides off. Then the small block of the same model drops in, and room is left. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var DOC = { pose: 'phone', top: '#E9EEF6', topD: '#C6D1E3', hair: '#8C9099', cut: 'crop', glasses: 1, skin: '#D9AE8E', skinD: '#C29473', wears: 'cardigan', pants: '#3A4560', pantsD: '#2F3850' }, HERE = { x: 184, y: 1000, z: 9.4 };
  var TR = { x: 916, y: 416, rx: -12, ry: -14 }, SY = { x: -168, y: 14, z: -20 }, SM = { x: 28, y: 14, z: -20 };
  S[1] = function () {
    var s = t.light();
    s += t.person('d1p', DOC, { on: 0, off: 6 }, HERE) + t.person('d1q', Object.assign({}, DOC, { mood: 'sad' }), { on: 4, off: 5, wait: '@fit' }, HERE) + t.tag(106, 604, 'Doctor', '', { on: 1, off: 6, wait: '@doctor' });
    s += t.sheet(330, 60, 268, 214, 'Patient notes', { on: 1, off: 6, wait: '@notes' }) + t.words(360, 146, 28, ['Private:', 'stay on', 'this laptop'], { on: 2, off: 6, wait: '@private' });
    s += t.scene(t.caustic('d1f', 700, 100) + t.shade('d1u', 420, 50, .16) + t.glass('d1g', 540, 230, '', { d: 110, r: 32, e: 9 }) + t.solid('d1s', 'System', 130, 150, 'slate', { d: 60, r: 20, fs: 25 }) + t.solid('d1m', 'AI model', 480, 190, 'blue', { d: 90, r: 28, fs: 38, sub: '16 GB' }) + t.solid('d1n', 'AI model', 480, 190, 'clay', { d: 90, r: 28, fs: 38, sub: '16 GB' }) + t.solid('d1o', 'Same model', 196, 150, 'mint', { d: 60, r: 20, fs: 26, sub: '5 GB' }), { on: 0 }, 'd1z');
    s += t.note(916, 590, 'The laptop', { on: 2, off: '3@laptop', wait: '@laptop' });
    s += t.note(916, 590, 'Memory of the laptop: 16 GB', { on: 3, off: 6, wait: '@laptop' }) + t.stamp(890, 446, 'Does not fit', { on: 4, off: 5, wait: '@fit' }, -4);
    s += t.name(84, 84, ['Your own', 'model'], ['On your laptop,', 'and private'], { on: 6, wait: 0 }, '@calculate', 96);
    s += t.promise(92, 464, [['Calculate its size', '@calculate'], ['Load it on your laptop', '@load'], ['Keep it private', '@keep']], 6);
    var hide = [0, { x: 0, y: 0, o: 0 }], tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, UP = { x: 916, y: -240, z: 80, rx: -12, ry: -14 }, HIT = { x: 926, y: 236, z: 90, rx: -12, ry: -14, rz: -2 }, TIP = { x: 946, y: 214, z: 120, rx: -8, ry: -14, rz: 9 }, OUT = { x: 1560, y: 520, z: 160, rx: -8, ry: -14, rz: 38 };
    // n: 0 the tray with the system, 1 the large block lies on it, 2 the small one is in it
    function rest(n) { t.move('d1g', false, [[0, TR]]); t.move('d1s', false, [[0, t.on(TR, SY)]]); t.move('d1f', false, [[0, { x: 916, y: 560, z: -300, s: 1.2 }]]); t.move('d1u', false, [[0, { x: 916, y: 566, z: -200 }]]); t.move('d1m', false, [n === 1 ? [0, HIT] : hide]); t.move('d1n', false, [n === 2 ? [0, TIP] : hide]); t.move('d1o', false, [n === 3 ? [0, t.on(TR, SM)] : hide]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(0); if (!mv) return; var a = Object.assign({}, TR, { ry: -56, z: -200 }); t.move('d1g', true, [[0, a, t.OUT], [1400, TR]]); t.move('d1s', true, t.drop(t.on(TR, SY), 1300, 640, 100));
        t.sway('d1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.4, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['d1p', 'd1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { rest(0); },
      3: function (mv) { rest(1); if (!mv) return; var a = L(3, '@needs', 200); t.move('d1m', true, [[0, UP], [a, UP, t.IN], [a + 620, HIT, t.OUT], [a + 760, Object.assign({}, HIT, { y: HIT.y - 16, rz: 1 }), t.IN], [a + 900, HIT]]); },
      4: function (mv) { rest(2); if (!mv) return; var a = L(4, '@fit', 200); t.move('d1m', true, [[0, HIT], [a, HIT], [a + 1, tiny(HIT)]]); t.move('d1n', true, [[0, tiny(HIT)], [a - 1, tiny(HIT)], [a, HIT, t.IO], [a + 520, TIP]]); },
      5: function (mv) { rest(3); if (!mv) return; var b = L(5, '@same', 200); t.move('d1n', true, [[0, TIP, t.IN], [760, OUT], [800, tiny(OUT)]]); t.move('d1o', true, t.drop(t.on(TR, SM), Math.max(b, 900), 640, 100)); },
      6: function (mv) { rest(3); t.glow('d1gr', mv, L(6, '@size', 0), 1500); }
    } };
  };
})();

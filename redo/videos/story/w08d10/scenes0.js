/* Step 1, the opening, in the studio look: a machine, the app, with one card of the address in front of it. The customer says forget, and the card goes. One week later the address stands in a message again, in clay. The machine turns, and three more copies stand behind it. Then the name, Real delete, and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var A0 = { x: 900, y: 330, z: -260, ry: -52, rx: 6 }, A = { x: 912, y: 334, ry: -24, rx: 6 }, B = { x: 930, y: 334, ry: 46, rx: 7, s: .96 }, C = { x: 996, y: 344, ry: 50, rx: 7, s: .88 };
  var HERE = { x: 186, y: 1000, z: 9.4 }, WHO = { pose: 'phone', top: '#5F7F9C', topD: '#4C6883', skin: '#F0C9AE', skinD: '#DBAF92', hair: '#2E2B33', cut: 'bob', pants: '#2A3350', pantsD: '#212940' };
  S[1] = function () {
    var s = t.light(), AD = '12 Mill Lane';
    s += t.person('d1p', WHO, { on: 0, off: 6 }, HERE) + t.person('d1q', Object.assign({}, WHO, { mood: 'sad' }), { on: 4, off: 6, wait: '@stranger' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 0, off: 6 });
    s += t.scene(t.shade('d1f', 700, 100, .15) + '<div class="a d3" id="d1w" style="left:0;top:0">' + t.solid('d1m', 'Your app', 330, 250, 'white', { d: 150, r: 30, fs: 40 }) + t.solid('d1l', '', 330, 18, 'blue', { d: 152, r: 8 })
      + t.solid('d1a', AD, 230, 74, 'blue', { d: 34, fs: 30, r: 14 }) + [0, 1, 2].map(function (i) { return t.solid('d1x' + i, AD, 230, 74, 'clay', { d: 34, fs: 30, r: 14 }); }).join('') + '</div>', { on: 0 }, 'd1z');
    s += t.says(326, 40, ['Please forget', 'my old address.'], { on: 1, off: 3, wait: '@forget' }, { size: 32, tail: 40 });
    s += t.sheet(372, 196, 300, 130, 'Assistant', { on: 2, off: 3, wait: 0 }) + t.words(404, 262, 40, ['Done'], { on: 2, off: 3, wait: '@done' }) + t.sure(530, 258, { on: 2, off: 3, wait: '@done' });
    s += t.sheet(340, 60, 392, 236, 'One week later: the message', { on: 3, off: '5@copies', wait: 0 }) + t.words(372, 124, 32, ['Please bring', 'my bike to'], { on: 3, off: '5@copies', wait: '@message' }) + t.words(372, 208, 36, [AD], { on: 3, off: '5@copies', wait: '@old' }, '#A14B3A');
    s += t.stamp(430, 268, 'Old address', { on: 4, off: '5@copies', wait: 0 });
    s += t.name(84, 92, ['Real delete'], ['It finds each copy of a fact', 'and removes all of them'], { on: 6, wait: '@real' }, '@finds', 104) + t.promise(92, 380, [['Find the four places', '@places'], ['Clean them in the right order', '@clean'], ['Prove it with a test', '@prove']], 7);
    var foot = function (P) { return { x: P.x - 30, y: P.y + 176 * (P.s || 1), z: -200, s: P.s || 1 }; }, front = { x: 0, y: 84, z: 110 }, side = function (i) { return { x: 0, y: [84, 0, -84][i], z: -436 - i * 8, ry: -58 }; }, GONE = { x: 0, y: 0, o: 0 };
    // n: 0 the note is there; 1 it is gone; 2 the machine is turned, and the copies stand at its back
    function rest(P, n, c) {
      t.move('d1w', false, [[0, P]]); t.move('d1f', false, [[0, foot(P)]]); t.move('d1m', false, [[0, { x: 0, y: 0, z: 0 }]]); t.move('d1l', false, [[0, { x: 0, y: -88, z: 2 }]]);
      t.move('d1a', false, [[0, n ? GONE : front]]); [0, 1, 2].forEach(function (i) { t.move('d1x' + i, false, [[0, c ? side(i) : GONE]]); });
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) { rest(A, 0); t.move('d1w', mv, [[0, A0, t.OUT], [1500, A]]); t.move('d1f', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); var a = L(1, '@address', 0); if (mv) { t.move('d1a', true, [[0, front], [a, front, t.IO], [a + 300, Object.assign({}, front, { z: 170 }), t.IO], [a + 900, front]]);
        t.sway('d1z', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['d1p', 'd1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { rest(A, 1); var a = L(2, '@deletes', 0); if (mv) t.move('d1a', true, [[0, front], [a, front, t.IO], [a + 260, Object.assign({}, front, { z: 160, s: 1.06 }), t.IN], [a + 800, Object.assign({}, front, { s: .001 })]]); },
      3: function () { rest(A, 1); },
      4: function () { rest(A, 1); },
      5: function (mv) { rest(B, 1, 1); if (!mv) return; t.move('d1w', true, [[0, A], [200, A, t.IO], [1900, B]]); t.move('d1f', true, [[0, foot(A)], [200, foot(A), t.IO], [1900, foot(B)]]);
        [0, 1, 2].forEach(function (i) { var a = Math.max(1300, L(5, '@copies', -100)) + i * 260, P = side(i), H = Object.assign({}, P, { z: -40, s: .5 }), Z = Object.assign({}, H, { s: .001 }); t.move('d1x' + i, true, [[0, Z], [a, Z], [a + 20, H, t.OUT], [a + 800, P]]); }); },
      6: function (mv) { rest(C, 1, 1); t.move('d1w', mv, [[0, B], [330, B, t.IO], [1300, C]]); t.move('d1f', mv, [[0, foot(B)], [330, foot(B), t.IO], [1300, foot(C)]]); },
      7: function (mv) { rest(C, 1, 1); if (mv) [0, 1, 2].forEach(function (i) { var a = L(7, '@places', 0) + i * 200, P = side(i); t.move('d1x' + i, true, [[0, P], [a, P, t.IO], [a + 260, Object.assign({}, P, { s: 1.07 }), t.IO], [a + 700, P]]); }); }
    } };
  };
})();

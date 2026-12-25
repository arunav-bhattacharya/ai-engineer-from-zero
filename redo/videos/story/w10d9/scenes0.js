/* Step 1, the opening, in the studio look: a conveyor belt goes from Sam to the phones of the customers. The block New version rides on it, nothing stops it, and the phones turn to clay. The old version is gone. Then the name, Pipeline: three gates drop onto the belt, and the way back opens. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var A0 = { x: 800, y: 366, z: -300, ry: -46, rx: 12 }, A = { x: 800, y: 362, ry: -22, rx: 12, s: .81 }, C = { x: 872, y: 452, ry: -24, rx: 13, s: .8 }, HERE = { x: 186, y: 1000, z: 9.4 };
  var BY = 70, TOP = BY - 13, PX = [262, 330, 398], GX = [-150, -20, 110];
  S[1] = function () {
    var s = t.light(), html = '', i;
    s += t.person('g1p', k.CAST.Sam, { on: 0, off: 6 }, HERE) + t.person('g1q', Object.assign({}, k.CAST.Sam, { mood: 'sad' }), { on: 3, off: 6, wait: '@know' }, HERE) + t.tag(100, 604, 'Sam', 'developer', { on: 0, off: 6 });
    html += t.solid('g1b', '', 800, 26, 'white', { d: 150, r: 12 }) + [-300, 0, 300].map(function (x, j) { return t.solid('g1l' + j, '', 40, 96, 'white', { d: 100, r: 8 }); }).join('');
    for (i = 0; i < 3; i++) html += t.solid('g1h' + i, '', 54, 96, 'slate', { d: 22, r: 12, fs: 34 }) + t.solid('g1s' + i, 'New', 54, 96, 'sky', { d: 22, r: 12, fs: 22 }) + t.solid('g1x' + i, '?', 54, 96, 'clay', { d: 22, r: 12, fs: 40 }) + t.solid('g1g' + i, ['Test', 'Eval', 'Try'][i], 74, 150, 'violet', { d: 160, r: 14, fs: 27 });
    html += t.solid('g1n', 'New version', 176, 78, 'blue', { d: 90, r: 14, fs: 27 });
    s += t.scene(t.shade('g1f', 960, 120, .14) + '<div class="a d3" id="g1w" style="left:0;top:0">' + html + '</div>', { on: 0 }, 'g1z');
    s += t.sheet(372, 60, 330, 152, 'One number', { on: 1, off: 3, wait: '@number' }) + t.words(404, 126, 40, ['0.5 to 0.7'], { on: 1, off: 3, wait: '@number' });
    s += t.from(424, 60, 'Customer', ['My payment bounced.', 'Will you try it again?'], { on: 3, off: 6, wait: '@questions' }) + t.sheet(400, 212, 330, 130, 'Help bot', { on: 3, off: 6, wait: '@questions' }) + t.words(432, 274, 36, ['I do not know.'], { on: 3, off: 6, wait: '@know' });
    s += t.stamp(840, 96, 'Old version: gone', { on: 5, off: 6, wait: '@gone' });
    s += t.name(84, 72, ['Pipeline'], ['A fixed way to your customers,', 'with a gate at each step'], { on: 6, wait: '@pipeline' }, '@fixed', 128) + t.promise(640, 92, [['Build the gates', '@build'], ['Let a new version in slowly', '@slowly'], ['Keep the way back open', '@back']], 7);
    var foot = function (P) { return { x: P.x, y: P.y + 176 * (P.s || 1), z: -260, s: P.s || 1 }; }, NO = { x: 0, y: 0, o: 0 }, n0 = { x: -290, y: TOP - 39, z: 0 }, ph = function (i, m) { return Object.assign({ x: PX[i], y: TOP - 48, z: 0 }, m); }, gate = function (i, m) { return Object.assign({ x: GX[i], y: TOP - 75, z: 0 }, m); }, small = function (p) { return Object.assign({}, p, { s: .001 }); };
    // n: 0 the block at the start; 1 half way; 2 on all phones; 3 the phones are clay; 4 with the gates
    function rest(P, n) {
      t.move('g1w', false, [[0, P]]); t.move('g1f', false, [[0, foot(P)]]); t.move('g1b', false, [[0, { x: 40, y: BY, z: 0 }]]); [-300, 40, 380].forEach(function (x, j) { t.move('g1l' + j, false, [[0, { x: x, y: BY + 61, z: 0 }]]); });
      t.move('g1n', false, [[0, n === 0 ? n0 : n === 1 ? { x: -60, y: n0.y, z: 0 } : n > 3 ? n0 : NO]]);
      for (var i = 0; i < 3; i++) { t.move('g1h' + i, false, [[0, n < 2 || n > 3 ? ph(i) : NO]]); t.move('g1s' + i, false, [[0, n === 2 ? ph(i) : NO]]); t.move('g1x' + i, false, [[0, n === 3 ? ph(i) : NO]]); t.move('g1g' + i, false, [[0, n > 3 ? gate(i) : NO]]); }
    }
    var swap = function (a, b, i, at) { var p = ph(i), q = small(p); t.move(a + i, true, [[0, p], [at, p], [at + 10, q]]); t.move(b + i, true, [[0, q], [at, q], [at + 10, p, t.IO], [at + 240, ph(i, { y: TOP - 62 }), t.IN], [at + 480, p]]); };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) { rest(A, 1); t.move('g1w', mv, [[0, A0, t.OUT], [1500, A]]); t.move('g1f', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); if (!mv) return; var a = L(1, '@rides', -100); t.move('g1n', true, [[0, n0], [a, n0, t.IO], [a + 1500, { x: -60, y: n0.y, z: 0 }]]);
        t.sway('g1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.5, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['g1p', 'g1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(A, 2); if (!mv) return; var a = Math.max(200, L(2, '@everybody', -900)), h = { x: -60, y: n0.y, z: 0 }, e = { x: 170, y: n0.y, z: 0 }; t.move('g1n', true, [[0, h], [a, h, t.IO], [a + 1000, e, t.IN], [a + 1300, small(e)]]); for (var i = 0; i < 3; i++) swap('g1h', 'g1s', i, a + 1200 + i * 200); },
      3: function (mv) { rest(A, 3); if (mv) for (var i = 0; i < 3; i++) swap('g1s', 'g1x', i, L(3, '@know', -100) + i * 220); },
      4: function (mv) { rest(A, 3); var a = L(4, '@messages', 100); if (mv) for (var i = 0; i < 3; i++) t.move('g1x' + i, true, [[0, ph(i)], [a + i * 150, ph(i), t.IO], [a + i * 150 + 200, ph(i, { y: TOP - 64, rz: -5 }), t.IO], [a + i * 150 + 420, ph(i, { rz: 4 }), t.IO], [a + i * 150 + 640, ph(i)]]); },
      5: function () { rest(A, 3); },
      6: function (mv) { rest(C, 4); if (!mv) return; t.move('g1w', true, [[0, A], [330, A, t.IO], [1300, C]]); t.move('g1f', true, [[0, foot(A)], [330, foot(A), t.IO], [1300, foot(C)]]); for (var i = 0; i < 3; i++) { swap('g1x', 'g1h', i, 700 + i * 120); var a = L(6, '@gate', 0) + i * 260, u = gate(i, { y: TOP - 175 }); t.move('g1g' + i, true, [[0, small(u)], [a, small(u), t.OUT], [a + 140, u, t.IN], [a + 480, gate(i), t.OUT], [a + 560, gate(i, { y: TOP - 81 }), t.IN], [a + 640, gate(i)]]); } t.move('g1n', true, [[0, small(n0)], [900, small(n0), t.OUT], [1300, n0]]); },
      7: function (mv) { rest(C, 4); var a = L(7, '@build', 0); if (mv) for (var i = 0; i < 3; i++) t.move('g1g' + i, true, [[0, gate(i)], [a + i * 160, gate(i), t.IO], [a + i * 160 + 260, gate(i, { y: TOP - 92 }), t.IO], [a + i * 160 + 700, gate(i)]]); }
    } };
  };
})();

/* Step 1, the opening, in the studio look: a thick white boat looks perfect in the demo. At sea, two payments fall off its deck, and it sinks. Then it turns, and its other side has five holes. At the end five plugs close them, and the boat comes up. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, d = k.d3;
  var N = { x: 950, y: 372, rx: -7, ry: -22, s: .92 }, A0 = { x: 1130, y: 366, z: -120, rx: -7, ry: -40, s: .92 }, LOW = { x: 950, y: 418, rx: -7, ry: -22, rz: 6, s: .92 }, TURN = { x: 950, y: 408, rx: -7, ry: 160, rz: -5, s: .92 }, UP = { x: 950, y: 362, rx: -7, ry: 160, s: .92 }, SEA = { x: 918, y: 420, z: 130 };
  var CUSTOMER = { pose: 'phone', top: '#B5677A', topD: '#985465', hair: '#23201F', long: 1, skin: '#D9A883', skinD: '#C08F6B', pants: '#3A3F4F', pantsD: '#2D313F' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var F = d.boat('c1b', N), s = t.light(), PAY = function (i, m) { return Object.assign({ x: 84 + i * 104, y: -78, z: 40 }, m); }, OFF = function (i, m) { return Object.assign({ x: 210 + i * 66, y: 96 + i * 8, z: 170, rz: 18 + i * 12 }, m); };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 2, off: 6, wait: '@writes' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customers' });
    s += t.scene(F.html([0, 1].map(function (i) { return t.solid('c1bs' + i, '$84', 92, 58, 'sky', { d: 44, fs: 30, r: 12 }) + t.solid('c1bx' + i, '$84', 92, 58, 'clay', { d: 44, fs: 30, r: 12 }); }).join('')) + d.sea('c1w', 490, 138), { on: 0 }, 'c1c');
    s += t.says(306, 44, ['You took my money', 'two times!'], { on: 2, off: 6, wait: '@took' }, { size: 30, tail: 34 });
    s += t.sheet(372, 214, 282, 150, 'Agent log', { on: 4, off: 6, wait: '@log' }, 1) + t.words(402, 290, 42, ['Done.'], { on: 4, off: 6, wait: '@done' });
    s += t.stamp(420, 392, 'Who said yes?', { on: 4, off: 6, wait: '@allowed' });
    s += t.note(950, 604, 'The demo: perfect', { on: 1, off: 2, wait: '@perfect' }) + t.note(950, 604, 'Five holes. Nobody asked', { on: 5, off: 6, wait: '@holes' });
    s += t.name(84, 86, ['Production', 'review'], ['Five questions before', 'real customers use an agent'], { on: 6, wait: '@production' }, '@questions', 100);
    s += t.promise(92, 470, [['Follow one payment', '@follow'], ['Find a proof for each answer', '@proof'], ['Close the holes', '@close']], 7);
    function rest(P, pays, plugs) { F.rest({ P: P, plugs: plugs }); t.move('c1w', false, [[0, SEA]]); [0, 1].forEach(function (i) { t.move('c1bs' + i, false, [[0, PAY(i, pays === 1 && !i ? {} : { o: 0 })]]); t.move('c1bx' + i, false, [[0, OFF(i, { o: 0 })]]); }); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0, 0); },
      1: function (mv) { rest(N, 1, 0); if (!mv) return; t.move('c1b', true, [[0, A0, t.OUT], [1900, N], [3000, N, t.IO], [3700, Object.assign({}, N, { y: N.y - 9, rz: 1.5 }), t.IO], [4500, N]]); t.move('c1bs0', true, t.drop(PAY(0), L(1, '@pays', 0), 200));
        t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(N, 0, 0); if (!mv) return; var a = L(2, '@two', 0); t.move('c1bs1', true, [[0, PAY(1, { s: .001 })], [a - 500, PAY(1, { s: .001 }), t.OUT], [a - 200, PAY(1)], [a, PAY(1)], [a + 1, PAY(1, { s: .001 })]]);
        [0, 1].forEach(function (i) { var A = PAY(i), b = a + i * 170; d.swap('c1bs' + i, 'c1bx' + i, [[0, A], [b, A, 'ease-out'], [b + 260, PAY(i, { x: A.x + 50, y: A.y - 40, z: 110, rz: 8 }), 'ease-in'], [b + 800, OFF(i), t.IO], [b + 1500, OFF(i, { y: 190, rz: 40 })]], b + 230); });
        [0, 1].forEach(function (i) { t.move('c1bs' + i, true, i ? [[0, PAY(1, { s: .001 })], [a - 420, PAY(1, { s: .001 }), t.OUT], [a - 160, PAY(1)], [a + 399, PAY(1, { x: PAY(1).x + 50, y: PAY(1).y - 40, z: 110, rz: 8 })], [a + 400, PAY(1, { s: .001 })]] : [[0, PAY(0)], [a, PAY(0), 'ease-out'], [a + 229, PAY(0, { x: PAY(0).x + 50, y: PAY(0).y - 40, z: 110, rz: 8 })], [a + 230, PAY(0, { s: .001 })]]); }); },
      3: function (mv) { rest(LOW, 0, 0); if (!mv) return; var a = L(3, '@restarts', 0); t.move('c1b', true, [[0, N], [a, N, t.IO], [a + 260, Object.assign({}, N, { rz: -3, y: N.y - 6 }), t.IO], [a + 1500, LOW]]); },
      4: function (mv) { rest(LOW, 0, 0); if (!mv) return; var a = L(4, '@nobody', 0); t.move('c1b', true, [[0, LOW], [a, LOW, t.IO], [a + 700, Object.assign({}, LOW, { rz: 4, y: LOW.y + 4 }), t.IO], [a + 1500, LOW]]); },
      5: function (mv) { rest(TURN, 0, 0); if (!mv) return; var a = L(5, '@demo', 0); t.move('c1b', true, [[0, LOW], [a, LOW, t.IO], [a + 1700, TURN]]); },
      6: function (mv) { rest(TURN, 0, 0); if (!mv) return; var a = L(6, '@questions', 0); t.move('c1b', true, [[0, TURN], [a, TURN, t.IO], [a + 700, Object.assign({}, TURN, { rz: -3, y: TURN.y - 4 }), t.IO], [a + 1500, TURN]]); },
      7: function (mv) { rest(UP, 0, 5); if (!mv) return; var a = L(7, '@close', -100), i; for (i = 0; i < 5; i++) t.move('c1bg' + i, true, [[0, F.plug(i, { z: -240, s: .001 })], [a + i * 150, F.plug(i, { z: -240, s: .001 }), t.OUT], [a + i * 150 + 160, F.plug(i, { z: -200 }), 'ease-in'], [a + i * 150 + 420, F.plug(i)]]); t.move('c1b', true, [[0, TURN], [a + 1000, TURN, t.IO], [a + 2000, UP]]); }
    } };
  };
})();

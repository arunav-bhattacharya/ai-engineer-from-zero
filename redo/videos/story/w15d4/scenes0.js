/* Step 1, the opening, in the studio look: a report of four slabs, one on the other. The slab with the money is wrong. The full stack is written again, two times. Then only the wrong slab goes out, gets repaired, and comes back. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var CUS = { pose: 'phone', top: '#7A8F6A', topD: '#647857', hair: '#B0703C', cut: 'bun', skin: '#E8C0A0', skinD: '#CDA182', wears: 'jumper', pants: '#3A4560', pantsD: '#2F3850' }, HERE = { x: 184, y: 1000, z: 9.4 };
  var N = ['Facts', 'Plan', 'Money', 'Letter'], V = { rx: -12, ry: -16 }, X = 900, Y = function (i) { return 196 + i * 92; }, P = function (i, dx, z) { return Object.assign({ x: X + (dx || 0), y: Y(i), z: z || 0 }, V); };
  S[1] = function () {
    var s = t.light();
    s += t.person('g1p', CUS, { on: 0, off: 6 }, HERE) + t.person('g1q', Object.assign({}, CUS, { mood: 'sad' }), { on: 3, off: 5, wait: '@waits' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.says(300, 40, ['What must I', 'pay now?'], { on: 1, off: 6, wait: '@must' }, { size: 27, tail: 34 });
    s += t.scene(t.caustic('g1f', 600, 110) + t.shade('g1s', 380, 50, .16) + N.map(function (n, i) { return t.solid('g1b' + i, n, 400, 78, i === 2 ? 'clay' : 'sky', { d: 90, r: 20, fs: 28 }); }).join('') + t.solid('g1m', 'Money', 400, 78, 'mint', { d: 90, r: 20, fs: 28 }), { on: 0 }, 'g1z');
    s += t.note(900, 88, 'The report: 11 fields', { on: 2, wait: '@report' }) + t.stamp(800, 566, 'Wrong fee', { on: 2, off: 5, wait: '@fee' }, -4) + [2, 4, 6].map(function (n, i) { return t.log(394, 250 + i * 62, 'call ' + n, { on: i < 2 ? 3 : 4, off: 5, wait: ['@again', '@waits', '@six'][i] }); }).join('');
    s += t.name(84, 84, ['Repair only', 'what failed'], ['And keep', 'the rest'], { on: 6, wait: 0 }, '@split', 80);
    s += t.promise(92, 464, [['Split the task', '@split'], ['Repair only what failed', '@repair'], ['Take the sums to code', '@sums']], 6);
    var hide = [0, { x: 0, y: 0, o: 0 }], tiny = function (Q) { return Object.assign({}, Q, { s: .001 }); };
    function rest(good) { t.move('g1f', false, [[0, { x: X, y: 580, z: -300, s: 1.2 }]]); t.move('g1s', false, [[0, { x: X, y: 556, z: -160 }]]); N.forEach(function (n, i) { t.move('g1b' + i, false, [i === 2 && good ? hide : [0, P(i)]]); }); t.move('g1m', false, [good ? [0, P(2)] : hide]); }
    // the full stack goes away and comes back, slab after slab
    function again(id, i, a, two) { var Q = P(i), U = Object.assign({}, Q, { y: Q.y - 60, z: 60, s: .001 }), z = [[0, Q], [a, Q, t.IN], [a + 420, tiny(Object.assign({}, Q, { y: Q.y + 40 }))], [a + 520 + i * 160, U, t.OUT], [a + 980 + i * 160, Q]]; if (two) z = z.concat([[two, Q, t.IN], [two + 420, tiny(Object.assign({}, Q, { y: Q.y + 40 }))], [two + 520 + i * 160, U, t.OUT], [two + 980 + i * 160, Q]]); t.move(id, true, z); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(0); if (!mv) return; N.forEach(function (n, i) { t.move('g1b' + i, true, t.drop(P(i), 400 + (3 - i) * 260, 640, 120)); });
        t.sway('g1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.4, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['g1p', 'g1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(0); if (!mv) return; var a = L(2, '@wrong', 0), Q = P(2); t.move('g1b2', true, [[0, Q], [a, Q, t.IO], [a + 300, P(2, 26, 40), t.IO], [a + 800, Q]]); },
      3: function (mv) { rest(0); if (!mv) return; var a = L(3, '@writes', 100), b = Math.max(L(3, '@waits', 0) - 600, a + 2300); N.forEach(function (n, i) { again('g1b' + i, i, a, b); }); },
      4: function (mv) { rest(0); if (!mv) return; var a = L(4, '@calls', 100); N.forEach(function (n, i) { again('g1b' + i, i, a); }); },
      5: function (mv) { rest(1); if (!mv) return; var a = L(5, '@only', 100), Q = P(2), O = P(2, -190, 120); t.move('g1b2', true, [[0, Q], [a, Q, t.IO], [a + 640, O], [a + 760, O], [a + 761, tiny(O)]]); t.move('g1m', true, [[0, tiny(O)], [a + 760, tiny(O)], [a + 761, O, t.IO], [a + 1500, Q]]); },
      6: function (mv) { rest(1); var Q = P(2), a = L(6, '@repair', 0); t.move('g1m', mv, [[0, Q], [a, Q, t.IO], [a + 320, P(2, 40, 50), t.IO], [a + 860, Q]]); }
    } };
  };
})();

/* Step 1, the opening: the finished steps of a payment stand as solid blocks on a glass plate, the memory of the program. A new version pushes the plate away, and all blocks fall out of the picture. The next program builds them again, and a second payment lands next to the first one. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, GONE = { x: 0, y: 0, o: 0 }, FAR = { x: -3000, y: 0 };
  var WHO = { top: '#4F8A8B', topD: '#3F7071', hair: '#3A2A22', cut: 'crop', wears: 'jumper', skin: '#B98463', skinD: '#A06F50', pose: 'phone' }, HERE = { x: 182, y: 1000, z: 9.4 };
  var P = { x: 890, y: 226, rx: -12, ry: -12 }, N = [['r', 'Request', 'violet', 128], ['b', 'Bill', 'sand', 104], ['y', 'Yes', 'sky', 104], ['d', 'Pay', 'blue', 104]], X = [-172, -48, 64, 176], at = function (i) { return t.on(P, { x: X[i], y: 6, z: -30 }); }, PAY = [{ x: 780, y: 520, rx: -10, ry: -10 }, { x: 1000, y: 520, rx: -10, ry: -10 }], NEW = t.on(P, { x: 0, y: 0, z: 60 });
  function pay(id, c) { return t.solid(id, '$96.50', 190, 84, c, { d: 26, fs: 34, r: 18 }); }
  S[1] = function () {
    var s = t.light();
    s += t.person('c1p', WHO, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, WHO, { mood: 'sad' }), { on: 5, off: 6, wait: '@customer' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(t.shade('c1f', 620, 80, .14) + t.glass('c1g', 520, 176, '', { d: 92, r: 32, e: 10 }) + N.map(function (n) { return t.solid('c1' + n[0], n[1], n[3], 96, n[2], { d: 40, fs: 26, r: 14 }); }).join('') + t.solid('c1n', 'New version', 300, 92, 'slate', { d: 30, fs: 32, r: 20 }) + pay('c1u', 'mint') + pay('c1v', 'mint') + pay('c1w', 'clay'), { on: 0 }, 'c1z');
    s += t.says(318, 60, ['Pay my bill'], { on: 1, off: 6, wait: '@pay' }, { size: 30, tail: 34 });
    s += t.words(652, 92, 27, ['Memory of the program'], { on: 0, off: 6 }, '#66728C') + t.words(690, 424, 27, ['Payments'], { on: 1, off: 6, wait: '@sends' }, '#66728C');
    s += t.words(790, 200, 44, ['Empty'], { on: 3, off: 4, wait: '@empty' }, '#A14B3A') + t.stamp(960, 420, 'Paid twice', { on: 5, off: 6, wait: '@two' }, 4) + t.log(840, 586, '0 errors', { on: 5, off: 6, wait: '@no' });
    s += t.name(84, 86, ['Durable', 'execution'], ['The run goes on', 'where it stopped'], { on: 6, wait: '@called' }, '@durable', 104) + t.promise(92, 462, [['Who remembers the steps', '@who'], ['What protects the open one', '@protects']], 7);
    var small = Object.assign({}, P, { s: .001 });
    function rest(n) {
      t.move('c1f', false, [[0, { x: P.x + 10, y: 640, z: -160 }]]); t.move('c1g', false, [[0, n === 2 || n === 3 ? small : P]]);
      N.forEach(function (q, i) { t.move('c1' + q[0], false, [[0, n === 1 || n > 3 ? at(i) : GONE]]); }); t.move('c1n', false, [[0, n === 2 ? NEW : GONE]]);
      t.move('c1u', false, [[0, n ? PAY[0] : GONE]]); t.move('c1v', false, [[0, n === 4 ? PAY[1] : GONE]]); t.move('c1w', false, [[0, n > 4 ? PAY[1] : GONE]]);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) {
        rest(1); if (!mv) return; ['@pay', '@finds', '@asks', '@sends'].forEach(function (w, i) { t.move('c1' + N[i][0], true, t.drop(at(i), L(1, w, 0), 620, 130)); });
        var a = L(1, '@money', 200), o = Object.assign({}, at(3), { z: 40, s: .6, o: 0 }); t.move('c1u', true, [[0, o], [a, o], [a + 100, Object.assign({}, o, { o: 1 }), t.IO], [a + 800, PAY[0]]]);
        t.sway('c1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); });
      },
      2: function (mv) {      // the new version lands on the plate, the plate goes, and the blocks fall out of the picture
        rest(2); if (!mv) return; var a = L(2, '@new', 0), b = Math.max(a + 900, L(2, '@stops', 0)); t.move('c1n', true, t.drop(NEW, a, 640, 150)); t.move('c1g', true, [[0, P], [b, P, t.IN], [b + 260, small]]);
        N.forEach(function (q, i) { var p = at(i), c = b + 90 + i * 110; t.move('c1' + q[0], true, [[0, p], [c, p, t.IN], [c + 760, Object.assign({}, p, { y: 860, rz: i % 2 ? 24 : -20 })]]); });
      },
      3: function (mv) { rest(3); if (mv) { var a = L(3, '@memory', 0); t.move('c1n', true, [[0, NEW], [a, NEW, t.IO], [a + 700, Object.assign({}, NEW, { x: 1500 })]]); } },
      4: function (mv) {
        rest(4); if (!mv) return; var a = 150, b = Math.max(a + 2300, L(4, '@pays', 0)); t.move('c1g', true, [[0, small], [a, small, t.OUT], [a + 420, P]]);
        N.forEach(function (q, i) { t.move('c1' + q[0], true, t.drop(at(i), i < 3 ? a + 420 + i * 520 : b, 560, 130)); }); var o = Object.assign({}, at(3), { z: 40, s: .6, o: 0 }); t.move('c1v', true, [[0, o], [b + 560, o], [b + 660, Object.assign({}, o, { o: 1 }), t.IO], [b + 1350, PAY[1]]]);
      },
      5: function (mv) { rest(5); if (mv) { var a = L(5, '@customer', 0), way = [[0, PAY[1]], [a, PAY[1], t.OUT], [a + 260, Object.assign({}, PAY[1], { y: PAY[1].y - 14, z: 50 }), t.IO], [a + 860, PAY[1]]]; t.move('c1v', true, way); t.move('c1w', true, way); t.tint('c1v', 'c1w', way, a, 260); } },
      6: function () { rest(6); }, 7: function () { rest(7); }
    } };
  };
})();

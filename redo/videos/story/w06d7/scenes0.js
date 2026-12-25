/* Step 1, the opening, in the studio look: a chain of three boxes of glass with a lamp at its end. The lamp turns to clay. Three repairs land on the chain, and the lamp stays clay. Then the box in the middle shakes: nobody looked there. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, d = k.d3;
  var N = { x: 958, y: 396, rx: -12, ry: -13, s: .92 }, A0 = { x: 1010, y: 420, z: -300, rx: -12, ry: -48, s: .92 }, C = { x: 944, y: 380, rx: -12, ry: -13, s: .92 };
  var CUSTOMER = { pose: 'phone', top: '#8A7BA6', topD: '#6F618A', hair: '#A34E2E', cut: 'pony', skin: '#F0CDB2', skinD: '#DBAF90', pants: '#3A3F4F', pantsD: '#2D313F' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var EX = [['e0', 'Larger model', 176, 'violet', { x: 100, y: -58, z: 0 }], ['e1', 'New prompt', 158, 'sand', { x: -56, y: -58, z: 0 }], ['e2', 'Second search', 184, 'sand', { x: 30, y: -110, z: 0, rz: -1.5 }]];
  S[1] = function () {
    var F = d.chain('c1l', N), s = t.light();
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 2, off: 6, wait: '@wrong' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(F.html(EX.map(function (e) { return t.solid('c1l' + e[0], e[1], e[2], 48, e[3], { d: 60, fs: 24, r: 12 }); }).join('')), { on: 0 }, 'c1c');
    s += t.says(306, 44, ['What does the', 'code R03 mean?'], { on: 1, off: 6, wait: '@what' }, { size: 30, tail: 34 });
    s += t.sheet(384, 202, 312, 186, 'Support bot', { on: 2, off: 6, wait: '@writes' }, 1) + t.words(414, 268, 42, ['Your account', 'is closed'], { on: 2, off: 6, wait: '@answer' });
    s += t.stamp(436, 400, 'Wrong', { on: 2, off: 6, wait: '@wrong' });
    s += t.note(958, 612, '3 weeks, 3 repairs, still wrong', { on: 5, off: 6, wait: '@three' });
    s += t.name(84, 86, ['Repair a', 'RAG bot'], ['It searches your pages,', 'and then answers from them'], { on: 6, wait: '@repair' }, '@searches', 104);
    s += t.promise(92, 470, [['Find the broken part', '@find'], ['Choose one repair', '@choose'], ['Prove that it works', '@prove']], 7);
    function rest(P, l, n, bad) { F.rest({ P: P, l: l, bad: bad }); EX.forEach(function (e, i) { t.move('c1l' + e[0], false, [[0, i < n ? e[4] : Object.assign({}, e[4], { o: 0 })]]); }); }
    function land(i, a) { t.move('c1l' + EX[i][0], true, t.drop(EX[i][4], a, 300)); }
    function still(a) { F.shake('l2', F.lamp(), a); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0, 0); },
      1: function (mv) { rest(N, 0, 0); if (!mv) return; t.move('c1l', true, [[0, A0, t.OUT], [1700, N]]); t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -5, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(N, 2, 0); if (!mv) return; [['@searches', 0], ['@pages', 1], ['@writes', 2]].forEach(function (q) { var a = L(2, q[0], 0), A = F.box(q[1]); t.move('c1lg' + q[1], true, [[0, A], [a, A, t.IO], [a + 260, F.box(q[1], { y: A.y - 26 }), t.IO], [a + 620, A]]); }); F.light(0, 2, L(2, '@wrong', 0)); },
      3: function (mv) { rest(N, 2, 1); if (!mv) return; land(0, L(3, '@larger', -100)); still(L(3, '@still', 0)); },
      4: function (mv) { rest(N, 2, 3); if (!mv) return; land(1, L(4, '@new', -100)); land(2, L(4, '@second', -100)); still(L(4, '@still', 0)); },
      5: function (mv) { rest(N, 2, 3, 1); if (!mv) return; var a = L(5, '@which', 0), A = F.name(1); d.swap('c1ln1', 'c1lnx', [[0, A], [a, A, t.IO], [a + 250, F.name(1, { z: 120 }), t.IO], [a + 600, A]], a + 250); F.shake('g1', F.box(1), a + 300); },
      6: function (mv) { rest(C, 2, 3, 1); t.move('c1l', mv, [[0, N], [330, N, t.IO], [1380, C]]); },
      7: function (mv) { rest(C, 2, 3, 1); if (mv) F.shake('g1', F.box(1), L(7, '@broken', 0)); }
    } };
  };
})();

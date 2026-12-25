/* Step 1, the opening, in the studio look: a question of a customer becomes a thick arrow on a floor with help pages. It points to the right page. Then a teammate changes the model, the arrow swings to another page and turns to clay, and the answer is wrong. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, d = k.d3;
  var N = { x: 950, y: 398, rx: 56, s: .73 }, A0 = { x: 990, y: 410, z: -240, rx: 74, s: .73 }, C = { x: 948, y: 376, rx: 56, s: .74 };
  var CUSTOMER = { pose: 'phone', top: '#C08A6B', topD: '#A47356', hair: '#D9B98A', cut: 'bob', skin: '#EBC3A4', skinD: '#D6A985', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var F = d.floor('c1w', N, d.arrow('c1a', 330, 40, 'blue') + d.arrow('c1x', 330, 40, 'clay') + d.piece('c1m', 96, 96, 58, 24, 'sky', '') + d.piece('c1n', 96, 96, 58, 24, 'violet', '')), s = t.light(), g0 = F.deg(0), g1 = F.deg(1);
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 6, wait: '@wrong#2' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(F.html, { on: 0 }, 'c1c');
    s += t.says(306, 44, ['Can I skip', 'the late fee?'], { on: 1, off: 6, wait: '@can' }, { size: 30, tail: 34 });
    s += t.note(968, 618, 'The model for questions', { on: 2, off: 3, wait: '@model' }) + t.note(968, 618, 'A new model for questions', { on: 3, off: 6, wait: '@changes+500' });
    s += t.sheet(384, 202, 298, 186, 'Help bot', { on: 5, off: 6, wait: '@bot' }, 1) + t.words(414, 268, 42, ['You pay $3', 'with a card'], { on: 5, off: 6, wait: '@answer' });
    s += t.stamp(556, 178, 'Wrong', { on: 5, off: 6, wait: '@answer+300' }) + t.log(410, 410, 'app.log: 0 errors', { on: 5, off: 6, wait: '@no' });
    s += t.name(84, 86, ['Embedding', 'models'], ['They turn a text into numbers', 'that stand for its meaning'], { on: 6, wait: '@embedding' }, '@numbers', 104);
    s += t.promise(92, 470, [['Choose one', '@choose'], ['Call it in the right way', '@call'], ['Keep both sides the same', '@keep']], 7);
    var MZ = { x: F.foot[0], y: F.foot[1], z: 60 }, hide = function (P, m) { return Object.assign({}, P, m, { o: 0 }); };
    function rest(P, o) { F.rest({ P: P, bad: o.bad, none: o.none }); t.move('c1a', false, [[0, F.arrow(o.r === undefined ? g0 : o.r, o.a ? {} : { o: 0 })]]); t.move('c1x', false, [[0, F.arrow(g1, o.x ? {} : { o: 0 })]]); t.move('c1m', false, [[0, o.m ? MZ : hide(MZ)]]); t.move('c1n', false, [[0, o.n ? MZ : hide(MZ)]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, { none: 1 }); },
      1: function (mv) { rest(N, {}); if (!mv) return; t.move('c1w', true, [[0, A0, t.OUT], [1700, N]]); F.up(500);
        t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(N, { a: 1, m: 1 }); if (!mv) return; var a = L(2, '@model', 0), b = L(2, '@arrow', -100); t.move('c1m', true, [[0, hide(MZ, { z: 320 })], [Math.max(100, a - 300), hide(MZ, { z: 320 }), t.IN], [a + 260, MZ, t.OUT], [a + 360, Object.assign({}, MZ, { z: 72 }), t.IN], [a + 460, MZ]]);
        t.move('c1a', true, [[0, F.arrow(-90, { s: .1, o: 0 })], [b, F.arrow(-90, { s: .1, o: 0 }), t.OUT], [b + 200, F.arrow(-90, { s: .5 }), t.OUT], [b + 700, F.arrow(-90), t.IO], [b + 1500, F.arrow(g0 - 5), t.IO], [b + 1850, F.arrow(g0)]]); },
      3: function (mv) { rest(N, { a: 1, n: 1 }); if (!mv) return; var a = L(3, '@changes', 0); t.move('c1m', true, [[0, MZ], [a, MZ, t.IO], [a + 650, Object.assign({}, MZ, { z: 330, x: MZ.x - 190 })], [a + 850, hide(MZ, { z: 380, x: MZ.x - 260 })]]); t.move('c1n', true, [[0, hide(MZ, { z: 380, x: MZ.x + 260 })], [a + 450, hide(MZ, { z: 380, x: MZ.x + 260 }), t.OUT], [a + 750, Object.assign({}, MZ, { z: 250, x: MZ.x + 120 }), t.IN], [a + 1250, MZ]]); },
      4: function (mv) { rest(N, { x: 1, n: 1, bad: 1 }); if (!mv) return; var a = L(4, '@points', -300), way = [[0, F.arrow(g0)], [a, F.arrow(g0), t.IO], [a + 1300, F.arrow(g1 + 7), t.IO], [a + 1700, F.arrow(g1)]]; d.swap('c1a', 'c1x', way, a + 650); F.turn(1, a + 1500); },
      5: function (mv) { rest(N, { x: 1, n: 1, bad: 1 }); if (mv) hop(L(5, '@wrong', 0)); },
      6: function (mv) { rest(C, { x: 1, n: 1, bad: 1 }); t.move('c1w', mv, [[0, N], [330, N, t.IO], [1380, C]]); },
      7: function (mv) { rest(C, { x: 1, n: 1, bad: 1 }); if (mv) hop(L(7, '@keep', 0)); }
    } };
    function hop(a) { var A = F.sign(1); t.move('c1wsc', true, [[0, A], [a, A, t.IO], [a + 300, Object.assign({}, A, { z: A.z + 40 }), t.IO], [a + 700, A]]); }
  };
})();

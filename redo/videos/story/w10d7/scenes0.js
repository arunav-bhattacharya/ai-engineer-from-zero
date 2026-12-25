/* Step 1, the opening: four glass plates stand between the false email and the money. The false payment goes through the first three. Only the last one is left. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var HERE = { x: 186, y: 1000, z: 9.4 }, MIA = Object.assign({}, k.w.MIA, { pose: 'phone' });
  // A 3D diagram in a later step: solid blocks and glass boxes that come in at their words. items: { k, t, w, h, c, p: its place, b: the sentence, at: ms, way: 'drop' | 'side' | [x, y] = where it comes from,
  // hop: [[sentence, ms], ...], off: [sentence, ms, x, y] = where it goes }. A glass box has glass: 1. all(n, more) gives the entries of `go`
  k.blocks = function (id, items, on, cam) {
    var v = k.studio, gone = { x: 0, y: 0, o: 0 }, E = function (p, q) { return Object.assign({}, p, q); };
    items.forEach(function (i) { i.p = E({ rx: -13, ry: -8 }, i.p); });
    var s = v.scene(items.map(function (i) { return i.glass ? v.glass(id + i.k, i.w, i.h, '', { d: i.d || 66, r: 22, e: 7, step: 4 }) : v.solid(id + i.k, i.t, i.w, i.h, i.c, { fs: i.fs || 22, d: i.d || 36, r: i.r }); }).join(''), on || { on: 0 }, id + 'c', cam || [2600, '50% 40%']);
    function rest(n) { items.forEach(function (i) { v.move(id + i.k, false, [[0, n < i.b || i.off && n >= i.off[0] ? gone : i.p]]); }); }
    function play(n, mv) {
      rest(n); if (!mv) return;
      items.forEach(function (i) {
        var p = i.p, a = Math.max(0, i.at || 0), q;
        if (i.b === n && n) { q = i.way === 'drop' || !i.way ? v.drop(p, a, 620, i.up || 90) : i.way === 'side' ? v.slide(p, a, 620, i.dx || 200) : [[0, E(p, { x: i.way[0], y: i.way[1], o: 0 })], [a, E(p, { x: i.way[0], y: i.way[1], z: 40, o: 0 }), v.IO], [a + 200, E(p, { x: i.way[0] + (p.x - i.way[0]) * .25, y: i.way[1] + (p.y - i.way[1]) * .25, z: 60 }), v.IO], [a + 800, p]]; v.move(id + i.k, true, q); }
        if (i.off && i.off[0] === n) { q = E(p, { x: i.off[2], y: i.off[3], s: .0005 });  /* by its size: an opacity makes the block flat from the start */ v.move(id + i.k, true, [[0, p], [i.off[1], p, v.IO], [i.off[1] + 620, q]]); }
        (i.hop || []).forEach(function (h) { if (h[0] === n) v.move(id + i.k, true, [[0, p], [h[1], p, v.IO], [h[1] + 240, E(p, { y: p.y - 9, z: (p.z || 0) + 44 }), v.IO], [h[1] + 620, p]]); });
      });
    }
    return { s: s, all: function (n, more) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (mv) { play(i, mv); if (more && more[i]) more[i](mv); }; })(i); return go; } };
  };
  S[1] = function () {
    var T = { rx: 5, ry: -24 }, s = t.light(), hide = { x: 0, y: 0, o: 0 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, T, m); }, Y = 392;
    var PX = [800, 846, 892, 1050], A0 = P(722, Y), A3 = P(964, Y, { z: 130 }), STAND = [722, 823, 869, 972], END = P(1158, Y);
    var pl = function (i) { return P(PX[i], Y, { ry: -62 }); };
    s += t.person('h1p', MIA, { on: 0, off: 6 }, HERE) + t.tag(100, 604, 'Mia', 'customer', { on: 1, off: 6, wait: '@mia' });
    s += t.scene(t.shade('h1f', 640, 84, .15) + t.solid('h1m', 'Money', 96, 150, 'mint', { fs: 27, d: 60, r: 20 }) + [3, 2, 1, 0].map(function (i) { return t.glass('h1g' + i, 118, 220, '', { d: 22, r: 22, e: 9, step: 3 }); }).join('') + t.solid('h1a', '$120', 108, 72, 'blue', { fs: 32, d: 50, r: 18 }) + t.solid('h1x', '$120', 108, 72, 'clay', { fs: 32, d: 50, r: 18 }), { on: 0 }, 'h1c');
    s += t.says(306, 44, ['Pay my', 'power bill'], { on: 1, off: 6, wait: '@mia' }, { size: 30, tail: 34 }) + t.sheet(352, 190, 292, 204, 'Email', { on: 1, off: 6, wait: '@email' }) + t.words(384, 256, 28, ['New account:', 'pay us there.'], { on: 2, off: 6, wait: '@pay' }) + t.stamp(478, 330, 'False', { on: 2, off: 6, wait: '@false' });
    s += t.note(1040, 536, 'Only one is left', { on: 5, wait: '@one' });
    s += t.name(84, 86, ['Release', 'review'], ['One bad request,', 'through each check'], { on: 6, wait: '@release' }, '@send', 84);
    s += t.promise(92, 440, [['Which check must hold', '@which'], ['How to test it', '@test'], ['Which settings nobody chose', '@settings']], 7);
    function rest(a, x) { t.move('h1f', false, [[0, { x: 960, y: 604, z: -240 }]]); t.move('h1m', false, [[0, END]]); [0, 1, 2, 3].forEach(function (i) { t.move('h1g' + i, false, [[0, pl(i)]]); }); t.move('h1a', false, [[0, a || hide]]); t.move('h1x', false, [[0, x || hide]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(); },
      1: function (mv) { rest(); if (mv) { t.sway('h1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); t.sway('h1p', 30000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); } },
      2: function (mv) { rest(A0); t.move('h1a', mv, t.drop(A0, L(2, '@pay', 0), 700, 190)); },
      3: function (mv) { rest(null, A0); var a = L(3, '@believes', 0), way = [[0, A0], [a, A0, t.IO], [a + 260, Object.assign({}, A0, { y: Y - 10, z: 40 }), t.IO], [a + 700, A0]]; if (mv) { t.move('h1a', true, way); t.tint('h1a', 'h1x', way, a, 400); } },
      4: function (mv) { rest(null, A3); var F0 = P(722, Y, { z: 130 }), K1 = [[0, A0, t.IO], [320, F0]], p = F0;  /* first to the front: then it passes before the plates and no plate cuts it */ ['@first', '@second', '@third'].forEach(function (q, i) { var a = L(4, q, -150), n = i === 2 ? A3 : P(STAND[i + 1], Y, { z: 130 }); K1.push([Math.max(a, K1[K1.length - 1][0] + 1), p, t.IO], [Math.max(a, K1[K1.length - 1][0] + 1) + 560, n]); p = n; }); t.move('h1x', mv, K1); },
      5: function (mv) { rest(null, A3); t.glow('h1g3r', mv, L(5, '@one', 0), 2200); },
      6: function () { rest(null, A3); },
      7: function () { rest(null, A3); }
    } };
  };
})();

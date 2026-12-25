/* Step 1, the opening: the public helper is a glass box. In the night, messages fall into it one after the other, and the stack of coins next to it grows and turns red. Then three plates stand before the box, and a message stops there. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var HERE = { x: 186, y: 1000, z: 9.4 }, ZOE = Object.assign({}, k.CAST.Zoe);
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
    var T = { rx: 5, ry: -24 }, s = t.light(), hide = { x: 0, y: 0, o: 0 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, T, m); };
    var BOX = P(912, 400), M = [0, 1, 2, 3, 4, 5, 6, 7], C = 9, COIN = function (i) { return P(1126, 520 - i * 34, { z: 10 }); }, IN = t.on(BOX, { x: 0, y: 30, z: -30 }), FROM = P(700, 190, { z: 60 }), BAD = P(884, 424, { z: 110 }), ASIDE = { x: 640, y: 588, z: 40, rx: 20, ry: -16, rz: -8, s: .8 };
    var WALL = function (i) { return P(652 + i * 44, 404, { ry: -62 }); };
    s += t.person('h1p', ZOE, { on: 0, off: '2@night' }, HERE) + t.person('h1q', Object.assign({}, ZOE, { mood: 'sad' }), { on: 4, off: 6, wait: 0 }, HERE) + t.tag(100, 604, 'Zoe', 'developer', { on: 1, off: '2@night', wait: '@zoe' });
    s += t.scene(t.shade('h1f', 640, 84, .15) + t.glass('h1g', 300, 270, '<div class="a t" style="left:-112px;top:-110px;white-space:nowrap;font-size:28px;font-weight:700">Public helper</div>', { d: 110, r: 36 }) + Array.from({ length: C }, function (_, i) { return t.solid('h1c' + i + 'x', i === 0 ? '$' : i === 4 || i === 8 ? '$' : '', 118, 30, i < 2 ? 'sand' : 'clay', { fs: 23, d: 66, r: 10 }); }).join('') + M.map(function (i) { return t.solid('h1m' + i, 'message', 132, 44, 'white', { fs: 23, d: 22, r: 14 }); }).join('') + t.solid('h1x', 'I approved it', 218, 66, 'clay', { fs: 28, d: 40, r: 18 }) + [2, 1, 0].map(function (i) { return t.solid('h1w' + i, '', 130, 250, 'mint', { d: 16, r: 18 }); }).join(''), { on: 0 }, 'h1k');
    s += t.words(92, 210, 58, ['In the', 'night'], { on: 2, off: 4, wait: '@night' }) + t.words(92, 370, 34, ['0 customers'], { on: 3, off: 4, wait: '@money' }, '#66728C') + t.stamp(966, 140, 'One month', { on: 4, off: 6, wait: '@month' });
    s += t.name(84, 86, ['Guardrails'], ['Checks that stop', 'a bad message'], { on: 6, wait: '@guardrails' }, '@stop', 90) + t.promise(92, 430, [['Which checks come first', '@which'], ['How to test them', '@test'], ['How to keep good customers', '@keep']], 7);
    function rest(coins, bad, wall) { t.move('h1f', false, [[0, { x: 960, y: 604, z: -240 }]]); t.move('h1g', false, [[0, BOX]]); for (var i = 0; i < C; i++) t.move('h1c' + i + 'x', false, [[0, i < coins ? COIN(i) : hide]]); M.forEach(function (i) { t.move('h1m' + i, false, [[0, hide]]); }); t.move('h1x', false, [[0, bad || hide]]); [0, 1, 2].forEach(function (i) { t.move('h1w' + i, false, [[0, wall ? WALL(i) : hide]]); }); }
    // a message flies into the box, and it is gone inside
    function fly(i, a) { t.move('h1m' + i, true, [[0, Object.assign({}, FROM, { o: 0 })], [a, Object.assign({}, FROM, { o: 0 })], [a + 160, FROM, t.IN], [a + 620, IN, t.IN], [a + 800, Object.assign({}, IN, { s: .001 })]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(1); },
      1: function (mv) { rest(1); if (mv) { t.sway('h1k', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['h1p', 'h1q'].forEach(function (id) { t.sway(id, 30000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { rest(1); if (mv) { var a = L(2, '@sends', -300); M.forEach(function (i) { fly(i, a + i * 330); }); } },
      3: function (mv) { rest(5); if (mv) { M.forEach(function (i) { fly(i, 200 + i * 360); }); [1, 2, 3, 4].forEach(function (i) { t.move('h1c' + i + 'x', true, t.drop(COIN(i), 600 + i * 560, 420, 110)); }); } },
      4: function (mv) { rest(C); if (mv) [5, 6, 7, 8].forEach(function (i) { t.move('h1c' + i + 'x', true, t.drop(COIN(i), L(4, '@bill', -200) + (i - 5) * 260, 420, 110)); }); },
      5: function (mv) { rest(C, BAD); var a = L(5, '@ignore', -200); t.move('h1x', mv, [[0, Object.assign({}, FROM, { o: 0 })], [a, Object.assign({}, FROM, { o: 0 })], [a + 200, FROM, t.OUT], [a + 1000, BAD]]); },
      6: function (mv) { rest(1, ASIDE, 1); if (!mv) return; for (var i = 1; i < C; i++) t.move('h1c' + i + 'x', true, [[0, COIN(i)], [600, Object.assign({}, COIN(i), { s: .001 })]]); var a = Math.max(700, L(6, '@stop', -500)); [0, 1, 2].forEach(function (j) { t.move('h1w' + j, true, t.drop(WALL(j), a + j * 220, 620, 160)); }); t.move('h1x', true, [[0, BAD], [200, BAD, t.IO], [900, ASIDE]]); },
      7: function () { rest(1, ASIDE, 1); }
    } };
  };
})();

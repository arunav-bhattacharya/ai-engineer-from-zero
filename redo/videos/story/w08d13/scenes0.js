/* Step 1, the opening: the payment request is a sheet with five fields as solid blocks. After each repair, some fields turn green, and then the pay date turns red again. The counter at the right says five, three, two, three. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var HERE = { x: 186, y: 1000, z: 9.4 }, SAM = Object.assign({}, k.CAST.Sam, { pose: 'phone' });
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
    var T = { rx: 4, ry: -22 }, s = t.light(), hide = { x: 0, y: 0, o: 0 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, T, m); };
    var F = ['Amount', 'Account', 'Memo', 'Pay date', 'Approval'], SH = P(884, 330), ON = function (i) { return t.on(SH, { x: 0, y: -164 + i * 82, z: 24 }); }, N = ['5', '3', '2', '3'], CN = function (i) { return P(1130, 176 + i * 104, { z: 10 }); };
    s += t.person('h1p', SAM, { on: 0, off: 6 }, HERE) + t.person('h1q', Object.assign({}, SAM, { mood: 'sad' }), { on: 5, off: 6, wait: 0 }, HERE) + t.tag(100, 604, 'Sam', 'customer', { on: 1, off: 6, wait: '@sam' });
    s += t.scene(t.shade('h1f', 640, 84, .15) + t.solid('h1s', '', 326, 440, 'slate', { d: 24, r: 24 }) + F.map(function (n, i) { return t.solid('h1r' + i, n, 262, 66, 'clay', { fs: 28, d: 38, r: 15 }) + t.solid('h1g' + i, n, 262, 66, 'mint', { fs: 28, d: 38, r: 15 }); }).join('') + N.map(function (n, i) { return t.solid('h1n' + i, n, 92, 84, i === 3 ? 'clay' : 'blue', { fs: 44, d: 44, r: 18 }); }).join(''), { on: 0 }, 'h1k');
    s += t.says(306, 44, ['Pay my', 'water bill'], { on: 1, off: 6, wait: '@pay' }, { size: 30, tail: 34 }) + t.sheet(372, 200, 296, 160, 'Bill app', { on: 3, off: 6, wait: '@app' }, 1) + t.words(404, 266, 46, ['Fix it.'], { on: 3, off: 6, wait: '@fix' });
    s += t.stamp(1046, 566, 'Again', { on: 4, off: 6, wait: '@again' });
    s += t.name(84, 86, ['Stuck repair', 'loop'], ['It goes on, but it', 'does not get better'], { on: 6, wait: '@stuck' }, '@goes', 80) + t.promise(92, 430, [['Find a stuck loop', '@find'], ['When to stop it', '@stop'], ['What to write then', '@write']], 7);
    // good: the fields that are right; n: how many numbers stand
    function rest(good, n, sheet) { t.move('h1f', false, [[0, { x: 960, y: 608, z: -240 }]]); t.move('h1s', false, [[0, sheet === 0 ? hide : SH]]); F.forEach(function (_, i) { var g = good.indexOf(i) >= 0; t.move('h1r' + i, false, [[0, sheet === 0 || g ? hide : ON(i)]]); t.move('h1g' + i, false, [[0, sheet !== 0 && g ? ON(i) : hide]]); }); N.forEach(function (_, i) { t.move('h1n' + i, false, [[0, i < n ? CN(i) : hide]]); }); }
    // a field changes its colour: it comes to the front, turns, and goes back
    function flip(i, a, bad) { var p = ON(i), way = [[0, p], [a, p, t.IO], [a + 260, Object.assign({}, p, { z: (p.z || 0) + 46 }), t.IO], [a + 640, p]], from = (bad ? 'h1g' : 'h1r') + i, to = (bad ? 'h1r' : 'h1g') + i; t.move(from, true, way); t.tint(from, to, way, a + 160, 260); }
    function num(i, a) { t.move('h1n' + i, true, t.drop(CN(i), a, 600, 120)); }
    return { s: s, bare: 1, go: {
      0: function () { rest([], 0, 0); },
      1: function (mv) { rest([], 0, 0); if (mv) { t.sway('h1k', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['h1p', 'h1q'].forEach(function (id) { t.sway(id, 30000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { rest([], 1); if (!mv) return; var a = L(2, '@writes', -200); t.move('h1s', true, t.slide(SH, a, 800, 260)); F.forEach(function (_, i) { t.move('h1r' + i, true, t.drop(ON(i), a + 700 + i * 160, 560, 110)); }); num(0, L(2, '@five', -100)); },
      3: function (mv) { rest([0, 1, 3], 3); if (!mv) return; var a = L(3, '@three', -500), b = L(3, '@two', -500); flip(0, a); flip(1, a + 160); num(1, a + 500); flip(3, b); num(2, b + 500); },
      4: function (mv) { rest([0, 1], 4); if (!mv) return; var a = L(4, '@date', 0); flip(3, a, 1); num(3, L(4, '@number', 0)); },
      5: function () { rest([0, 1], 4); },
      6: function () { rest([0, 1], 4); },
      7: function () { rest([0, 1], 4); }
    } };
  };
})();

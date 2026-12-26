/* Step 1, the opening: two notes, each one is a pair of solid blocks. Orchard Water and ClearPath, ClearPath and Cedar Bank. The bot takes a wrong block, Harbor Bank. Then the two notes join at the name that both have. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var HERE = { x: 186, y: 1000, z: 9.4 }, HIM = Object.assign({}, k.CAST.Daniel, { pose: 'phone' });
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
    var T = { rx: 5, ry: -16 }, s = t.light(), hide = { x: 0, y: 0, o: 0 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, T, m); }, big = { fs: 29, d: 50, r: 17 };
    var OW = P(806, 170), C1 = P(1074, 170), C2 = P(806, 420), CB = P(1074, 420), HB = P(940, 540, { z: 30 }), CB2 = P(1074, 330), C2B = P(1074, 170), GONE = P(820, 560, { z: 20, rz: -9, s: .7 }), N = [['a', 'Orchard Water', 'blue'], ['b', 'ClearPath', 'white'], ['d', 'ClearPath', 'white'], ['e', 'Cedar Bank', 'mint'], ['x', 'Harbor Bank', 'clay']];
    s += t.person('h1p', HIM, { on: 0, off: 5 }, HERE) + t.person('h1q', Object.assign({}, HIM, { mood: 'sad' }), { on: 2, off: 5, wait: '@not' }, HERE) + t.tag(100, 604, 'Daniel', 'customer', { on: 1, off: 5, wait: '@daniel' });
    s += t.scene(t.shade('h1f', 620, 84, .15) + N.map(function (n) { return t.solid('h1' + n[0], n[1], 240, 86, n[2], big); }).join(''), { on: 0 }, 'h1k');
    s += t.says(306, 40, ['Which bank gets', 'my payment?'], { on: 1, off: 5, wait: '@which' }, { size: 30, tail: 34 }) + t.sheet(372, 200, 290, 150, 'Help bot', { on: 2, off: 5, wait: '@says' }, 1) + t.words(404, 262, 34, ['Harbor Bank'], { on: 2, off: 5, wait: '@harbor' });
    s += t.stamp(1046, 566, 'Wrong', { on: 2, off: 5, wait: '@not' }) + t.words(690, 92, 24, ['Note one: found'], { on: 4, off: 5, wait: '@two' }, 1) + t.words(690, 342, 24, ['Note two: not found'], { on: 4, off: 5, wait: '@only' }, 1);
    s += t.name(84, 86, ['Graph search'], ['From one fact, follow a', 'link to the next one'], { on: 5, wait: '@graph' }, '@first', 84) + t.promise(92, 400, [['Build a graph in Postgres', '@build'], ['Follow its links', '@follow'], ['When it pays off', '@pays']], 6);
    // n: 0 nothing, 1 the company, 2 the wrong bank, 3 the right bank, 4 the two notes, 5 one path
    function rest(n) { var put = function (id, p) { t.move('h1' + id, false, [[0, p || hide]]); }; t.move('h1f', false, [[0, { x: 940, y: 620, z: -240 }]]); put('a', n > 0 && OW); put('b', n > 3 && C1); put('d', n === 4 && C2); put('e', n > 2 && (n > 4 ? CB2 : CB)); put('x', n > 1 && (n > 4 ? GONE : HB)); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return; t.sway('h1k', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['h1p', 'h1q'].forEach(function (id) { t.sway(id, 30000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); t.move('h1a', true, t.drop(OW, L(1, '@orchard', -200), 700, 130)); },
      2: function (mv) { rest(2); if (mv) t.move('h1x', true, t.drop(HB, L(2, '@harbor', -150), 700, 130)); },
      3: function (mv) { rest(3); if (mv) t.move('h1e', true, t.drop(CB, L(3, '@cedar', -150), 700, 130)); },
      4: function (mv) { rest(4); if (!mv) return; t.move('h1b', true, t.drop(C1, L(4, '@two', -100), 640, 110)); t.move('h1d', true, t.drop(C2, L(4, '@notes', 0), 640, 110)); },
      5: function (mv) { rest(5); if (!mv) return; var a = L(5, '@first', 0); t.move('h1d', true, [[0, C2], [a, C2, t.IO], [a + 900, C2B], [a + 901, Object.assign({}, C2B, { o: 0 })]]); t.move('h1e', true, [[0, CB], [a + 300, CB, t.IO], [a + 1200, CB2]]); t.move('h1x', true, [[0, HB], [200, HB, t.IO], [900, GONE]]); },
      6: function () { rest(5); }
    } };
  };
})();

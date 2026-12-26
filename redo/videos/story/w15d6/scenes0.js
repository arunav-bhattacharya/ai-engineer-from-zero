/* Step 1, the opening: a wall of forty small solid blocks, thirty-six green and four sand. One green block flies out and becomes a letter to the customer: we propose a dispute. It turns red, and then two more blocks in the wall turn red. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var HERE = { x: 186, y: 1000, z: 9.4 }, HIM = Object.assign({}, k.CAST.Jack, { pose: 'phone' });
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
    var T = { rx: 5, ry: -16 }, s = t.light(), hide = { x: 0, y: 0, o: 0 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, T, m); };
    var AT = function (i) { return P(716 + (i % 8) * 62, 132 + Math.floor(i / 8) * 62); }, STOP = [15, 22, 31, 38], ONE = 27, MORE = [4, 18], LT = P(946, 520, { z: 40 }), C = function (i) { return STOP.indexOf(i) >= 0 ? 'sand' : 'mint'; };
    s += t.person('h1p', HIM, { on: 0, off: 6 }, HERE) + t.person('h1q', Object.assign({}, HIM, { mood: 'sad' }), { on: 3, off: 6, wait: 0 }, HERE) + t.tag(100, 604, 'Customer', '', { on: 2, off: 6, wait: '@customer' });
    var W = ''; for (var i = 0; i < 40; i++) W += t.solid('h1w' + i, '', 50, 46, C(i), { d: 34, r: 13 });
    s += t.scene(t.shade('h1f', 620, 80, .14) + W + MORE.concat([ONE]).map(function (n) { return t.solid('h1b' + n, '', 50, 46, 'clay', { d: 34, r: 13 }); }).join('') + t.solid('h1l', 'We propose a dispute', 400, 92, 'mint', { fs: 34, d: 44, r: 20 }) + t.solid('h1m', 'We propose a dispute', 400, 92, 'clay', { fs: 34, d: 44, r: 20 }), { on: 0 }, 'h1k');
    s += t.words(330, 96, 40, ['36 of 40'], { on: 1, off: 6, wait: '@green' }) + t.words(330, 142, 26, ['test runs are green'], { on: 1, off: 6, wait: '@green' }, 1);
    s += t.stamp(620, 420, 'Not asked for', { on: 3, off: 6, wait: '@nobody' });
    s += t.name(84, 86, ['Ship with', 'limits'], ['A number, and what', 'it cannot see'], { on: 6, wait: '@limits' }, '@number', 84) + t.promise(92, 440, [['Read the runs', '@read'], ['Lock a check', '@lock'], ['Write the limits', '@write']], 7);
    // lt: 0 no letter, 1 green, 2 red; bad: which blocks of the wall are red
    function rest(n, lt, bad) { t.move('h1f', false, [[0, { x: 940, y: 610, z: -240 }]]); for (var i = 0; i < 40; i++) { var out = i >= n || bad.indexOf(i) >= 0; t.move('h1w' + i, false, [[0, out ? hide : AT(i)]]); } MORE.concat([ONE]).forEach(function (m) { t.move('h1b' + m, false, [[0, bad.indexOf(m) >= 0 ? AT(m) : hide]]); }); t.move('h1l', false, [[0, lt === 1 ? LT : hide]]); t.move('h1m', false, [[0, lt === 2 ? LT : hide]]); }
    function red(m, a) { var p = AT(m), way = [[0, p], [a, p, t.IO], [a + 260, Object.assign({}, p, { z: 46 }), t.IO], [a + 640, p]]; t.move('h1w' + m, true, way); t.tint('h1w' + m, 'h1b' + m, way, a + 160, 260); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0, 0, []); },
      1: function (mv) { rest(40, 0, []); if (!mv) return; t.sway('h1k', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['h1p', 'h1q'].forEach(function (id) { t.sway(id, 30000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); for (var i = 0; i < 40; i++) t.move('h1w' + i, true, t.drop(AT(i), 200 + i * 55, 460, 90)); },
      2: function (mv) { rest(40, 1, []); if (!mv) return; var a = L(2, '@letter', -300); t.move('h1w' + ONE, true, [[0, AT(ONE)], [a, AT(ONE), t.IO], [a + 260, Object.assign({}, AT(ONE), { z: 70 }), t.IO], [a + 640, AT(ONE)]]); t.move('h1l', true, t.drop(LT, a + 420, 700, 120)); },
      3: function (mv) { rest(40, 2, [ONE]); if (!mv) return; var a = L(3, '@nobody', 0); t.move('h1l', true, [[0, LT], [a + 400, LT]]); t.tint('h1l', 'h1m', [[0, LT], [a + 400, LT]], a, 300); red(ONE, a); },
      4: function () { rest(40, 2, [ONE]); },
      5: function (mv) { rest(40, 2, [ONE].concat(MORE)); if (!mv) return; red(MORE[0], L(5, '@two', 0)); red(MORE[1], L(5, '@two', 420)); },
      6: function () { rest(40, 2, [ONE].concat(MORE)); },
      7: function () { rest(40, 2, [ONE].concat(MORE)); }
    } };
  };
})();

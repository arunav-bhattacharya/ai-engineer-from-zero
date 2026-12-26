/* Step 1, the opening: two glass boxes, the Mac of Nina and the Mac of Victor. Both have the script. The library is only in the box of Victor. At the end, the library comes into the box of Nina too. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var HERE = { x: 186, y: 1000, z: 9.4 }, NINA = Object.assign({}, k.CAST.Nina, { pose: 'phone' });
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
    var T = { rx: 4, ry: -14 }, s = t.light(), hide = { x: 0, y: 0, o: 0 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, T, m); };
    var A = P(786, 330), V = P(1076, 330), IN = function (B, y) { return t.on(B, { x: 0, y: y, z: 26 }); }, name = function (q) { return '<div class="a t" style="left:-108px;top:-150px;white-space:nowrap;font-size:27px;font-weight:700">' + q + '</div>'; }, big = { fs: 32, d: 46, r: 18 };
    s += t.person('h1p', k.CAST.Nina, { on: 0, off: 6 }, HERE) + t.person('h1q', Object.assign({}, k.CAST.Nina, { mood: 'sad' }), { on: 2, off: 6, wait: '@stops' }, HERE) + t.tag(100, 604, 'Nina', 'developer', { on: 1, off: 6, wait: '@nina' });
    s += t.scene(t.shade('h1f', 640, 84, .15) + t.glass('h1a', 250, 340, name('Mac of Nina'), { d: 90, r: 34 }) + t.glass('h1v', 250, 340, name('Mac of Victor'), { d: 90, r: 34 }) + t.solid('h1s', 'script', 186, 84, 'sky', big) + t.solid('h1t', 'script', 186, 84, 'sky', big) + t.solid('h1m', 'no httpx', 186, 84, 'clay', big) + t.solid('h1n', 'httpx', 186, 84, 'mint', big) + t.solid('h1h', 'httpx', 186, 84, 'mint', big), { on: 0 }, 'h1k');
    s += t.stamp(700, 540, 'Stopped', { on: 2, off: 6, wait: '@stops' }) + t.words(1014, 556, 32, ['It runs'], { on: 3, off: 6, wait: '@runs' });
    s += t.words(330, 96, 32, ['The same code'], { on: 4, off: 5, wait: '@same' }) + t.words(330, 96, 32, ['Installed by hand,', 'in no file'], { on: 5, off: 6, wait: '@hand' });
    s += t.name(84, 86, ['uv project'], ['It writes down each', 'library of the script'], { on: 6, wait: '@project' }, '@writes', 92) + t.promise(92, 400, [['Start a project', '@start'], ['Share it', '@share'], ['Test it on two Macs', '@test']], 7);
    // n: 0 nothing, 1 the script of Nina, 2 the library is missing, 3 the Mac of Victor, 6 the library is on both
    function rest(n) { var put = function (id, on, p) { t.move(id, false, [[0, on ? p : hide]]); }; t.move('h1f', false, [[0, { x: 930, y: 612, z: -240 }]]); put('h1a', n > 0, A); put('h1s', n > 0, IN(A, -34)); put('h1m', n > 1 && n < 6, IN(A, 84)); put('h1v', n > 2, V); put('h1t', n > 2, IN(V, -34)); put('h1n', n > 2, IN(V, 84)); put('h1h', n > 5, IN(A, 84)); }
    function hop(id, p, a) { t.move(id, true, [[0, p], [a, p, t.IO], [a + 260, Object.assign({}, p, { z: (p.z || 0) + 50 }), t.IO], [a + 640, p]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return; t.sway('h1k', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['h1p', 'h1q'].forEach(function (id) { t.sway(id, 30000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); t.move('h1a', true, t.slide(A, 150, 900, 300)); t.move('h1s', true, t.drop(IN(A, -34), L(1, '@script', 0), 700, 130)); },
      2: function (mv) { rest(2); if (mv) t.move('h1m', true, t.drop(IN(A, 84), L(2, '@library', -200), 640, 120)); },
      3: function (mv) { rest(3); if (!mv) return; t.move('h1v', true, t.slide(V, 0, 800, 260)); t.move('h1t', true, t.drop(IN(V, -34), L(3, '@script', -300), 640, 120)); t.move('h1n', true, t.drop(IN(V, 84), L(3, '@runs', -300), 640, 120)); },
      4: function (mv) { rest(3); if (!mv) return; hop('h1s', IN(A, -34), L(4, '@same', 0)); hop('h1t', IN(V, -34), L(4, '@same', 200)); },
      5: function (mv) { rest(3); if (mv) hop('h1n', IN(V, 84), L(5, '@library', 0)); },
      6: function (mv) { rest(6); if (!mv) return; var a = L(6, '@library', -200), p = IN(A, 84); t.move('h1m', true, [[0, p], [a + 500, p]]); t.tint('h1m', 'h1h', [[0, p], [a, p, t.IO], [a + 260, Object.assign({}, p, { z: (p.z || 0) + 50 }), t.IO], [a + 640, p]], a + 160, 260); },
      7: function () { rest(6); }
    } };
  };
})();

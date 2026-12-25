/* Step 1, the opening: the app and its help agent stand side by side. The agent moves to another server, a gap opens, and the question of Kate falls into it. Then a bridge with the name A2A closes the gap, and a new question goes over it. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var HERE = { x: 186, y: 1000, z: 9.4 }, KATE = Object.assign({}, k.CAST.Kate, { pose: 'phone' });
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
    var T = { rx: 6, ry: -20 }, s = t.light(), hide = { x: 0, y: 0, o: 0 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, T, m); };
    var APP = P(782, 424), NEAR = P(990, 424), FAR = P(1102, 424), TOPA = P(782, 306), OVER = P(944, 290), TOPB = P(1102, 306), LIE = { x: 912, y: 574, z: 70, rx: 20, ry: -14, rz: -10 }, ASIDE = { x: 690, y: 590, z: 40, rx: 22, ry: -14, rz: -10, s: .7 }, BR = P(948, 392, { z: -50 });
    var Q = { fs: 32, d: 60, r: 18 };
    s += t.person('h1p', KATE, { on: 0, off: 6 }, HERE) + t.person('h1q', Object.assign({}, KATE, { mood: 'sad' }), { on: 5, off: 6, wait: 0 }, HERE) + t.tag(100, 604, 'Kate', 'customer', { on: 1, off: 6, wait: '@kate' });
    s += t.scene(t.shade('h1f', 660, 84, .15) + t.solid('h1m', 'Your app', 190, 142, 'white', { fs: 32, d: 96, r: 22 }) + t.solid('h1b', 'A2A', 150, 52, 'mint', { fs: 30, d: 96, r: 12 }) + t.solid('h1h', 'Help agent', 206, 142, 'violet', { fs: 32, d: 96, r: 22 }) + t.solid('h1a', 'Fee?', 150, 76, 'blue', Q) + t.solid('h1x', 'Fee?', 150, 76, 'clay', Q) + t.solid('h1n', 'Fee?', 150, 76, 'blue', Q), { on: 0 }, 'h1c');
    s += t.says(306, 44, ['Is there a fee', 'for a debit card?'], { on: 1, off: 6, wait: '@is' }, { size: 30, tail: 34 }) + t.sheet(372, 206, 312, 172, 'Bill app', { on: 5, off: 6, wait: 0 }, 1) + t.words(400, 272, 31, ['The help service', 'is not available.'], { on: 5, off: 6, wait: '@help' });
    s += t.stamp(1004, 214, 'Moved', { on: 3, off: 5, wait: '@moved' }) + t.note(1110, 512, 'Another team', { on: 3, wait: '@another' });
    s += t.name(84, 86, ['A2A'], ['Agent to agent: a standard', 'to give work to an agent'], { on: 6, wait: '@a2a' }, '@means', 124);
    s += t.promise(92, 420, [['Find the agent', '@find'], ['Follow its work', '@follow'], ['Share your own', '@share']], 7);
    function rest(o) { t.move('h1f', false, [[0, { x: 970, y: 604, z: -240 }]]); [['h1m', APP], ['h1h', o.h || FAR], ['h1a', o.a], ['h1x', o.x], ['h1n', o.n], ['h1b', o.b]].forEach(function (q) { t.move(q[0], false, [[0, q[1] || hide]]); }); }
    return { s: s, bare: 1, go: {
      0: function () { rest({ h: NEAR }); },
      1: function (mv) { rest({ h: NEAR, a: TOPA }); t.move('h1a', mv, t.drop(TOPA, L(1, '@fee', -300), 700, 170)); if (mv) { t.sway('h1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['h1p', 'h1q'].forEach(function (id) { t.sway(id, 30000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { rest({ h: NEAR, a: TOPA }); var a = L(2, '@agent', 0); t.move('h1h', mv, [[0, NEAR], [a, NEAR, t.IO], [a + 320, P(990, 412, { z: 50 }), t.IO], [a + 900, NEAR]]); },
      3: function (mv) { rest({ a: TOPA }); var a = L(3, '@moved', -200); t.move('h1h', mv, [[0, NEAR], [a, NEAR, t.IO], [a + 1100, FAR]]); },
      4: function (mv) { rest({ x: LIE }); var a = L(4, '@question', 0), way = [[0, TOPA], [a, TOPA, t.IO], [a + 520, OVER, t.IN], [a + 1050, LIE, t.OUT], [a + 1160, Object.assign({}, LIE, { y: LIE.y - 9 }), t.IN], [a + 1260, LIE]]; if (mv) { t.move('h1a', true, way); t.tint('h1a', 'h1x', way, a + 450, 300); } },
      5: function () { rest({ x: LIE }); },
      6: function (mv) { rest({ x: ASIDE, b: BR, n: TOPB }); var a = Math.max(900, L(6, '@standard', -200)), b = L(6, '@give', 0); t.move('h1x', mv, [[0, LIE], [60, LIE, t.IO], [900, ASIDE]]); t.move('h1b', mv, t.drop(BR, a, 700, 160)); t.move('h1n', mv, [[0, Object.assign({}, TOPA, { o: 0 })], [b, Object.assign({}, TOPA, { o: 0 })], [b + 200, TOPA, t.IO], [b + 700, P(944, 326), t.IO], [b + 1250, TOPB]]); },
      7: function () { rest({ x: ASIDE, b: BR, n: TOPB }); }
    } };
  };
})();

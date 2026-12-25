/* Step 1, the opening: the request of Rosa is a solid block in a glass box, the memory of the server. The server restarts: the glass goes, the block turns to clay and falls. At the end it stands in a new box, the saved copy. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var HERE = { x: 186, y: 1000, z: 9.4 }, ROSA = Object.assign({}, k.CAST.Rosa, { pose: 'phone' });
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
    var T = { rx: 3, ry: -30 }, X = 972, s = t.light(), hide = { x: 0, y: 0, o: 0 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, T, m); };
    var BOX = P(X, 330), TURN = P(X + 40, 330, { z: -170, ry: -56 }), IN = t.on(BOX, { x: 0, y: 34, z: -30 }), LIE = { x: 936, y: 520, z: 60, rx: 16, ry: -22, rz: -9 }, ASIDE = { x: 640, y: 570, z: 60, rx: 22, ry: -18, rz: -11, s: .6 }, OUT = Object.assign({}, BOX, { s: .001 });
    var big = { fs: 46, d: 84, r: 26 }, W = 316, H = 118, name = function (q) { return '<div class="a t" style="left:-160px;top:-134px;white-space:nowrap;font-size:29px;font-weight:700">' + q + '</div>'; };
    s += t.person('h1p', ROSA, { on: 0, off: 6 }, HERE) + t.person('h1q', Object.assign({}, ROSA, { mood: 'sad' }), { on: 5, off: 6, wait: '@hello' }, HERE) + t.tag(100, 604, 'Rosa', 'customer', { on: 1, off: 6, wait: '@rosa' });
    s += t.scene(t.shade('h1f', 560, 84, .16) + t.glass('h1g', 456, 330, name('Memory of the server'), { d: 130, r: 40 }) + t.glass('h1s', 456, 330, name('Saved copy'), { d: 130, r: 40 }) + t.solid('h1a', 'Pay $84.20', W, H, 'blue', big) + t.solid('h1x', 'Pay $84.20', W, H, 'clay', big), { on: 0 }, 'h1c');
    s += t.says(306, 44, ['Pay my', 'power bill'], { on: 1, off: 5, wait: '@pay' }, { size: 30, tail: 34 }) + t.sheet(384, 202, 318, 172, 'Bill agent', { on: 2, off: 5, wait: '@finds' }, 1) + t.words(416, 270, 31, ['I found it: $84.20.', 'Pay it today?'], { on: 2, off: 5, wait: '@waits' });
    s += t.stamp(884, 64, 'Restart', { on: 3, off: 5, wait: '@restarts' });
    s += t.says(306, 90, ['Yes!'], { on: 5, off: 6, wait: '@yes' }, { size: 30, tail: 34 }) + t.sheet(384, 202, 318, 172, 'Bill agent', { on: 5, off: 6, wait: 0 }, 1) + t.words(416, 268, 34, ['Hello! How can', 'I help you?'], { on: 5, off: 6, wait: '@hello' }) + t.log(424, 408, 'bill: still open', { on: 5, off: 6, wait: '@open' });
    s += t.name(84, 86, ['LangGraph'], ['It saves the work of an', 'agent after each step'], { on: 6, wait: '@langgraph' }, '@saves', 96);
    s += t.promise(92, 400, [['Build an agent as a graph', '@build'], ['Wait for a yes', '@waits'], ['Pay one time', '@pays']], 7);
    function rest(g, a, x, n) { t.move('h1f', false, [[0, { x: X - 20, y: 604, z: -240 }]]); t.move('h1g', false, [[0, g || hide]]); t.move('h1a', false, [[0, a || hide]]); t.move('h1x', false, [[0, x || hide]]); t.move('h1s', false, [[0, n ? BOX : hide]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(TURN); },
      1: function (mv) { rest(BOX, IN); t.move('h1g', mv, [[0, TURN, t.OUT], [1600, BOX]]); t.move('h1a', mv, t.drop(IN, Math.max(1500, L(1, '@pay', 0)), 700, 190)); if (mv) { t.sway('h1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['h1p', 'h1q'].forEach(function (id) { t.sway(id, 30000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { rest(BOX, IN); var a = L(2, '@waits', 0); t.move('h1a', mv, [[0, IN], [a, IN, t.IO], [a + 320, Object.assign({}, IN, { z: IN.z + 60, y: IN.y - 10 }), t.IO], [a + 900, IN]]); },
      3: function (mv) { rest(null, IN); var a = L(3, '@restarts', 0), r = function (d) { return Object.assign({}, BOX, { rz: d }); }; if (mv) t.move('h1g', true, [[0, BOX], [a, BOX, t.IO], [a + 180, r(-1.6), t.IO], [a + 380, r(1.4), t.IO], [a + 560, BOX, t.IN], [a + 1050, OUT]]); },
      4: function (mv) { rest(null, null, LIE); var a = L(4, '@gone', -300), way = t.fall(IN, LIE, a, 1000); if (mv) { t.move('h1a', true, way); t.tint('h1a', 'h1x', way, Math.max(0, a - 250), 300); } },
      5: function () { rest(null, null, LIE); },
      6: function (mv) { rest(null, IN, ASIDE, 1); var a = Math.max(900, L(6, '@saves', -500)); t.move('h1x', mv, [[0, LIE], [60, LIE, t.IO], [900, ASIDE]]); t.move('h1s', mv, [[0, OUT], [a, OUT, t.OUT], [a + 800, BOX]]); t.move('h1a', mv, t.drop(IN, a + 900, 700, 190)); },
      7: function () { rest(null, IN, ASIDE, 1); }
    } };
  };
})();

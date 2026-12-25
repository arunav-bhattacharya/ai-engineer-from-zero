/* Step 1, the opening: the answer "$29" stands in the air. Its source is missing: it turns to clay and falls. Then the source comes, and a new answer stands on it. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var CUSTOMER = { pose: 'phone', top: '#5F86B4', topD: '#4D7099', hair: '#7D6A5C', cut: 'bob', skin: '#D7AB8A', skinD: '#C29373', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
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
    var T = { rx: 3, ry: -30 }, X = 978, s = t.light(), hide = { x: 0, y: 0, o: 0 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, T, m); };
    var TOP = P(X, 318), SRC = P(X, 474), LIE = { x: 936, y: 520, z: 60, rx: 16, ry: -22, rz: -9 }, ASIDE = { x: 668, y: 560, z: 80, rx: 22, ry: -18, rz: -11, s: .62 }, TURN = P(X + 40, 318, { z: -150, ry: -58 });
    var big = { fs: 74, d: 116, r: 30 }, W = 330, H = 146;
    s += t.person('h1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('h1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 5, wait: 0 }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.part('<div class="a" style="left:' + (X - 168) + 'px;top:408px;width:326px;height:140px;border-radius:30px;border:3.5px dashed #B9C8E2;display:flex;align-items:center;justify-content:center;font-size:29px;font-weight:650;color:#66728C"><span class="t">No source</span></div>', { on: 3, off: '4@source', wait: '@made' });
    s += t.scene(t.shade('h1f', 520, 80, .17) + t.solid('h1s', 'Your fee rules', W, H - 8, 'sand', { fs: 34, d: 116, r: 28 }) + t.solid('h1a', '$29', W, H, 'blue', big) + t.solid('h1x', '$29', W, H, 'clay', big) + t.solid('h1n', '$30', W, H, 'blue', big), { on: 0 }, 'h1c');
    s += t.says(306, 44, ['What is', 'your late fee?'], { on: 1, off: 5, wait: '@what' }, { size: 30, tail: 34 }) + t.sheet(394, 202, 304, 176, 'Support bot', { on: 2, off: 5, wait: 0 }, 1) + t.words(425, 270, 74, ['$29'], { on: 2, off: 5, wait: '@says' }) + t.sure(572, 286, { on: 2, off: 5, wait: '@sure' });
    s += t.stamp(540, 172, 'Made up', { on: 3, off: 5, wait: '@made' }) + t.log(424, 404, 'bot.log: 0 errors', { on: 4, off: 5, wait: '@no#2' });
    s += t.name(84, 86, ['Hallucination'], ['It sounds right, but', 'no source supports it'], { on: 5, wait: '@hallucination' }, '@sounds', 92);
    s += t.sure(1146, 212, { on: 6, wait: '@check' }) + t.promise(92, 400, [['Why a model guesses', '@guesses'], ['How to give it sources', '@sources'], ['How to check the answer', '@check']], 7);
    function rest(a, x, n) { t.move('h1f', false, [[0, { x: X - 20, y: 596, z: -240 }]]); t.move('h1a', false, [[0, a || hide]]); t.move('h1x', false, [[0, x || hide]]); t.move('h1s', false, [[0, n ? SRC : hide]]); t.move('h1n', false, [[0, n ? TOP : hide]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(TURN); },
      1: function (mv) { rest(TOP); t.move('h1a', mv, [[0, TURN, t.OUT], [1600, TOP]]); if (mv) { t.sway('h1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['h1p', 'h1q'].forEach(function (id) { t.sway(id, 30000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { rest(TOP); var a = L(2, '@says', 0); t.move('h1a', mv, [[0, TOP], [a, TOP, t.IO], [a + 320, Object.assign({}, TOP, { z: 60, y: TOP.y - 12 }), t.IO], [a + 900, TOP]]); },
      3: function (mv) { rest(TOP); var a = L(3, '@made', 0), r = function (d) { return Object.assign({}, TOP, { rz: d }); }; t.move('h1a', mv, [[0, TOP], [a, TOP, t.IO], [a + 260, r(-2.2), t.IO], [a + 560, r(2), t.IO], [a + 860, r(-1.2), t.IO], [a + 1150, TOP]]); },
      4: function (mv) { rest(null, LIE); var a = L(4, '@source', 0), way = t.fall(TOP, LIE, a, 1000); if (mv) { t.move('h1a', true, way); t.tint('h1a', 'h1x', way, Math.max(0, a - 150), 300); } },
      5: function (mv) { rest(null, LIE); },
      6: function (mv) { rest(null, ASIDE, 1); var a = L(6, '@source', -200), b = L(6, '@answer', 0); t.move('h1x', mv, [[0, LIE], [60, LIE, t.IO], [900, ASIDE]]); t.move('h1s', mv, t.slide(SRC, Math.max(500, a), 700, 300)); t.move('h1n', mv, t.drop(TOP, Math.max(a + 900, b), 700, 200)); },
      7: function () { rest(null, ASIDE, 1); }
    } };
  };
})();

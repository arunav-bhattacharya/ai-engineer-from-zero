/* Step 1, the opening: the parts of the big plan stand on each other as a tower. One question of the manager comes, the lowest part fails, and the tower falls. Then three blocks stand on one white sheet, the scope. k.blocks draws the 3D diagrams of the later steps. */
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
    var T = { rx: 6, ry: -24 }, X = 960, s = t.light(), hide = { x: 0, y: 0, o: 0 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, T, m); };
    var N = ['5 agents', 'Servers', 'Voice', 'Web page'], C = ['violet', 'sand', 'sky', 'mint'], ID = ['h1a', 'h1b', 'h1d', 'h1e'], W = 252, H = 72;
    var UP = N.map(function (_, i) { return P(X, 482 - i * 76); });
    var DOWN = [{ x: 812, y: 584, z: 0, rx: 16, ry: -20, rz: -3 }, { x: 1078, y: 578, z: 0, rx: 18, ry: -18, rz: 5 }, { x: 826, y: 486, z: 30, rx: 20, ry: -16, rz: -11 }, { x: 1076, y: 478, z: 30, rx: 20, ry: -18, rz: 9 }];
    var SH = P(958, 356), PR = P(X, 430), ON = function (i) { return t.on(SH, { x: 0, y: -92 + i * 92, z: 26 }); }, J = ['Answer', 'Look up', 'Prepare'];
    s += t.person('h1p', ZOE, { on: 0, off: 6 }, HERE) + t.person('h1q', Object.assign({}, ZOE, { mood: 'sad' }), { on: 4, off: 6, wait: '@no' }, HERE) + t.tag(100, 604, 'Zoe', 'developer', { on: 1, off: 6, wait: '@zoe' });
    s += t.scene(t.shade('h1f', 620, 84, .16) + N.map(function (n, i) { return t.solid(ID[i], n, W, H, C[i], { fs: 30, d: 96, r: 16 }); }).join('') + t.solid('h1x', N[0], W, H, 'clay', { fs: 30, d: 96, r: 16 }) + t.solid('h1s', '', 330, 400, 'slate', { d: 22, r: 24 }) + J.map(function (n, i) { return t.solid('h1j' + i, n, 250, 72, ['violet', 'sky', 'mint'][i], { fs: 29, d: 40, r: 16 }); }).join('') + t.solid('h1k', 'My project', 300, 96, 'blue', { fs: 34, d: 110, r: 18 }), { on: 0 }, 'h1c');
    s += t.words(430, 150, 42, ['The goal: a job', 'as an AI engineer'], { on: 1, off: 2, wait: '@job' });
    s += t.from(440, 150, 'Manager', ['When is my', 'bill due?'], { on: 3, off: 6, wait: '@question' }) + t.stamp(430, 330, 'No answer', { on: 4, off: 6, wait: '@no' }) + t.words(400, 420, 34, ['Weeks of work'], { on: 5, off: 6, wait: '@weeks' });
    s += t.name(84, 86, ['Scope'], ['One page: what it does,', 'and what it does not do'], { on: 6, wait: '@scope' }, '@says', 124);
    s += t.promise(92, 430, [['Cut a plan to three jobs', '@cut'], ['Write a scope', '@write'], ['Check it with a script', '@check']], 7);
    function rest(up, down, sheet, project) { t.move('h1k', false, [[0, project ? PR : hide]]); t.move('h1f', false, [[0, { x: X, y: 612, z: -240 }]]); ID.forEach(function (id, i) { t.move(id, false, [[0, i < up ? UP[i] : down && i ? DOWN[i] : hide]]); }); t.move('h1x', false, [[0, down ? DOWN[0] : hide]]); t.move('h1s', false, [[0, sheet ? SH : hide]]); J.forEach(function (_, i) { t.move('h1j' + i, false, [[0, sheet ? ON(i) : hide]]); }); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(0, 0, 0, 1); if (mv) { t.move('h1k', true, t.drop(PR, L(1, '@builds', -250), 620, 170)); t.sway('h1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['h1p', 'h1q'].forEach(function (id) { t.sway(id, 30000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { rest(4); if (mv) { var b = L(2, '@big', 100); t.move('h1k', true, [[0, PR], [b, PR, t.IO], [b + 420, Object.assign({}, PR, { s: .001 })]]); } ['@five', '@servers', '@voice', '@web'].forEach(function (q, i) { t.move(ID[i], mv, t.drop(UP[i], L(2, q, -200), 620, 170)); }); },
      3: function () { rest(4); },
      4: function (mv) {
        rest(0, 1); if (!mv) return; var a = L(4, '@fails', -100), w0 = [[0, UP[0]], [a, UP[0], t.IO], [a + 180, Object.assign({}, UP[0], { rz: -2 }), t.IO], [a + 360, Object.assign({}, UP[0], { rz: 2 }), t.IO], [a + 700, DOWN[0]]];
        t.move(ID[0], true, w0); t.tint(ID[0], 'h1x', w0, a, 240);
        [1, 2, 3].forEach(function (i) { t.move(ID[i], true, t.fall(UP[i], DOWN[i], a + 420 + i * 130, 900)); });
      },
      5: function () { rest(0, 1); },
      6: function (mv) { rest(0, 0, 1); if (!mv) return; ID.slice(1).forEach(function (id, j) { t.move(id, true, [[0, DOWN[j + 1]], [500, Object.assign({}, DOWN[j + 1], { s: .001 })]]); }); t.move('h1x', true, [[0, DOWN[0]], [500, Object.assign({}, DOWN[0], { s: .001 })]]); var a = Math.max(700, L(6, '@page', -200)); t.move('h1s', true, t.slide(SH, a, 800, 300)); J.forEach(function (_, i) { t.move('h1j' + i, true, t.drop(ON(i), a + 900 + i * 260, 600, 140)); }); },
      7: function () { rest(0, 0, 1); }
    } };
  };
})();

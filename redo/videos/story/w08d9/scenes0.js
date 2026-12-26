/* Step 1, the opening in three parts: Rosa at her garden gate, the phone with the chat, and behind the scene the memory of the server with the three things that it knows. The server restarts, and they fall out. Her yes comes into an empty memory.
   At the title the three things are saved, and the bill is paid one time. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, sc;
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
  var RH = 112, ST = RH + 12, G = '#CFE8DF', C = '#F6D5CB', GT = '#1F5F40', CL = '#A03E28', KNOWS = [['The request', 'Pay the power bill'], ['The bill', '$84.20'], ['Waits for', 'Her yes']];
  var FOOT = [['f0', 'The server works', '#DCE5F2', '#17233F'], ['f1', 'The server restarts', C, CL], ['f2', '“Hello! How can I help?”', C, CL], ['f3', 'The bill stays open', C, CL], ['f4', 'Saved after each step', G, GT], ['f5', 'Paid one time', G, GT]];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, u = x + 12, v = w - 24, slot = function (i) { return y + 12 + i * ST; };
    return T.top('h1', '', 'Memory of the server') + T.top('h2', '', 'The memory is empty') + T.top('h3', '', 'The work is saved')
      + T.svg(T.box(x, y, w, 3 * ST + 12, 18, '#F3F6FB', 1.6) + [0, 1, 2].map(function (i) { return '<rect x="' + u + '" y="' + slot(i) + '" width="' + v + '" height="' + RH + '" rx="13" fill="none" stroke="#9DB0D0" stroke-width="1.6" stroke-dasharray="7 7"/>'; }).join(''))
      + KNOWS.map(function (q, i) { var r = slot(i), b = function (id, c) { return T.g(id + i, T.svg(T.box(u, r, v, RH, 13, c, 1.3))); }; return T.g('r' + i, T.svg(T.box(u, r, v, RH, 13, '#C6D9F6', 1.3)) + b('rc', C) + b('rg', G) + T.t(u + 20, r + 18, q[0], 21.5, { c: '#3D4C6B' }) + T.t(u + 20, r + 49, q[1], 29, { b: 2 }) + T.g('rt' + i, T.svg(T.tick(u + v - 42, r + RH / 2, 20)), u + v - 42, r + RH / 2), u + v / 2, r + RH / 2); }).join('')
      + T.g('yes', T.svg(T.box(u, slot(2), v, RH, 13, T.BLUE, 1.3)) + T.t(u + 20, slot(2) + 18, 'Rosa says', 21.5, { c: '#fff' }) + T.t(u + 20, slot(2) + 49, 'Yes', 29, { b: 2, c: '#fff' }) + T.g('what', T.svg(T.box(u + v - 172, slot(2) + 30, 152, 52, 12, C, 1.2)) + T.row(u + v - 160, slot(2) + 30, 52, 'Yes to what?', 21.5, { c: CL, b: 1, w: 128, al: 'center' })))
      + FOOT.map(function (q) { return T.g(q[0], T.svg(T.box(x, y + 3 * ST + 26, w, 84, 14, q[2], 1.4)) + T.row(x + 12, y + 3 * ST + 26, 84, q[1], 25, { b: 2, c: q[3], w: w - 24, al: 'center' })); }).join('');
  };
  sc = k.scr({ id: 'd1', pair: 'rosa-phone', clean: 1, big: { x: 0 }, tag: 'Rosa, customer', app: 'Bill app', sad: [5, '@hello'], three: [3, 0], off: [6, 0], panel: panel,
    chat: [{ me: ['Pay my power bill.'], on: [1, '@pay'] }, { from: 'Bill agent', it: ['I found $84.20.', 'Pay it now?'], think: [2, '@agent'], on: [2, '@finds'] }, { me: ['Yes.'], on: [5, '@yes'] }, { it: ['Hello! How', 'can I help?'], on: [5, '@hello'] }] });
  var life = function (id, a, z) { sc.play(id, { o: 0 }, (a ? [[a[0], a[1], { o: 1 }, 280, a[2] || 0]] : []).concat(z ? [[z[0], z[1], { o: 0 }, 180, z[2] || 0]] : [])); };
  sc.play('h1', {}, [[4, '@gone', { o: 0 }, 180, -350]]); life('h2', [4, '@gone', -600], [6, '@saves', 200]); life('h3', [6, '@saves', -50]);
  KNOWS.forEach(function (q, i) {
    var way = function (s) { return [[4, '@gone', { y: 130, r: [5, -4, 6][i], o: 0 }, 460, 160 - (2 - i) * 130], [6, '@saves', { y: 0, r: 0 }, 20, 500], [6, '@saves', { o: 1 }, 320, 60 - i * 330]]; };
    sc.play('r' + i, {}, way()); life('rc' + i, [4, '@memory', 200], [6, '@saves', 700]); life('rg' + i, [6, '@saves', 500]); sc.play('rt' + i, { o: 0, s: .4 }, [[6, '@saves', { o: 1, s: 1 }, 260, -140 - i * 330]]);
  });
  sc.play('yes', { x: 120, o: 0 }, [[5, '@yes', { x: 0, o: 1 }, 460, 100], [6, 0, { o: 0 }, 260]]); life('what', [5, '@only']);
  sc.play('f0', {}, [[3, '@restarts', { o: 0 }, 160, 60]]); life('f1', [3, '@restarts', -80], [5, '@hello', 200]); life('f2', [5, '@hello', 0], [5, '@bill', 200]); life('f3', [5, '@bill', 0], [6, '@saves', 200]); life('f4', [6, '@saves', 0], [7, '@pays', 200]); life('f5', [7, '@pays', 0]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['LangGraph'], ['It saves the work of an', 'agent after each step'], { on: 6, wait: 700 }, '@saves', 104) + t.promise(92, 400, [['Build an agent as a graph', '@build'], ['Wait for a yes', '@waits'], ['Pay one time', '@pays']], 7) };
  };
})();

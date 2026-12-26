/* Step 1, the opening in three parts: a customer in a café, the phone with the support bot, and behind the scene the answer "$29" as a stone plate on a wall. The wall falls down, and no column stands behind it: no source. The answer turns red and drops to the ground.
   At the title two columns and the fee rules stand there, and a new answer lies on them. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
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
  // the panel is a small building of stone, seen from the front: the answer is the plate on top, v = its lower edge, F = the upper step of the ground
  var sc, panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 92, v = y + 108, F = B.y + 584, H = F - v, cx = x + w / 2, C = [x + 24, x + w - 92];
    var plate = function (f) { return T.svg(T.box(x + 18, y + 94, w - 36, 14, 0, f, 1.4) + T.box(x + 10, y + 16, w - 20, 78, 0, f, 1.6) + T.box(x, y, w, 16, 0, f, 1.6)); }, sum = function (s) { return T.row(x + 30, y + 16, 78, s, 58, { w: w - 60, al: 'center', b: 2 }); };
    var column = function (a) { return T.box(a, v, 68, 13, 0, d.c.mid, 1.4) + T.box(a + 5, v + 13, 58, 9, 0, d.c.mid, 1.4) + T.box(a + 9, v + 22, 50, H - 44, 0, d.c.pale, 1.4) + d.many(4, function (q) { return d.line('M' + (a + 19 + q * 10) + ' ' + (v + 30) + 'V' + (F - 30), '#9DB2D6', 1.3); }) + T.box(a + 5, F - 22, 58, 9, 0, d.c.mid, 1.4) + T.box(a, F - 13, 68, 13, 0, d.c.mid, 1.4); };
    var empty = function (a) { return d.shape('M' + (a + 1) + ' ' + (v + 3) + 'h66v20h-9V' + (F - 23) + 'h9v20h-66v-20h9V' + (v + 23) + 'h-9Z', '#FBEFEA', 0) + d.line('M' + (a + 1) + ' ' + (v + 3) + 'h66v20h-9V' + (F - 23) + 'h9v20h-66v-20h9V' + (v + 23) + 'h-9Z', d.c.red, 2, '8 8'); };
    // the wall of stones: seven rows, each row half a stone further
    var RH = H / 7, wall = T.box(x + 18, v, w - 36, H, 0, '#C6D9F6', 1.5) + d.many(6, function (q) { return d.line('M' + (x + 18) + ' ' + (v + (q + 1) * RH) + 'h' + (w - 36), '#8EA9D8', 1.3); }) + d.many(7, function (q) { return d.many(q % 2 ? 4 : 3, function (j) { return d.line('M' + (x + 18 + (w - 36) * (q % 2 ? (j + .5) / 4 : (j + 1) / 4)) + ' ' + (v + q * RH) + 'v' + RH, '#8EA9D8', 1.3); }); });
    return T.top('h1', '', 'The answer stands') + T.top('h2', '0', 'sources under it', T.CLAY) + T.top('h4', '0', 'sources under it') + T.top('h3', '1', 'source under it')
      + T.svg(T.box(x + 16, F, w - 32, 16, 0, d.c.mid, 1.4) + T.box(x + 8, F + 16, w - 16, 16, 0, d.c.mid, 1.4) + T.box(x, F + 32, w, 16, 0, d.c.mid, 1.4))
      + T.g('no', T.svg(empty(C[0]) + empty(C[1])) + T.t(x + 96, v + 84, 'No source', 40, { w: w - 192, al: 'center', b: 2, c: T.CLAY }) + T.t(x + 96, v + 146, 'Nobody gave this<br>number to the bot', 23, { w: w - 192, al: 'center', lh: 1.34 }))
      + T.g('doc', T.svg(column(C[0]) + column(C[1]) + T.box(x + 106, v, 240, H, 0, '#fff', 1.6) + T.box(x + 106, v + 86, 240, 124, 0, d.c.green, 1.4) + d.text(x + 124, v + 62, 200, 1, 14, 5) + d.text(x + 124, v + 232, 200, 5, 16, 9)) + T.t(x + 124, v + 16, 'Your fee rules', 26, { b: 2 }) + T.t(x + 124, v + 98, 'A late fee of $30<br>applies after<br>the due date.', 24, { b: 1, lh: 1.38 }) + T.t(x + 124, F - 64, 'These rules are<br>an example.', 20.5, { c: T.MUT }))
      + T.g('front', T.svg(wall) + T.g('fw', T.svg(T.box(cx - 124, v + 2 * RH, 248, 3 * RH, 0, d.c.pale, 1.5)) + T.t(cx - 124, v + 2 * RH + 38, 'Support bot', 34, { w: 248, al: 'center', b: 2 }) + T.t(cx - 124, v + 2 * RH + 90, 'It sounds sure', 24, { w: 248, al: 'center' })), cx, F)
      + T.g('old', plate('#fff') + T.g('a1', plate(d.c.clay)) + sum('$29'), cx, y + 54) + T.g('new', plate(d.c.green) + sum('$30')) + T.g('ok', T.svg(T.tick(x + w - 54, y + 55, 21)));
  };
  sc = k.scr({ id: 'h1', open: 1, pair: 'cu1-cafe', clean: 1, tag: 'Customer', app: 'Support bot', sad: [3, '@not'], three: [3, '@the'], off: [5, '@hallucination'], cue: { want: ['$30', [3, '@real']], got: ['$29', [3, '@this']] }, panel: panel,
    chat: [{ me: ['What is your', 'late fee?'], on: [1, '@what'] }, { from: 'Support bot', it: ['Our late fee', 'is $29.'], think: [2, '@the'], on: [2, '@twenty'] }, { bad: 'Not the real fee', on: [3, '@not'] }] });
  sc.play('h1', {}, [[4, '@it', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@it', { o: 1 }, 300, -200], [5, '@hallucination', { o: 0 }, 200]]); sc.play('h4', { o: 0 }, [[5, '@hallucination', { o: 1 }, 200], [6, '@source', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@source', { o: 1 }, 300, -200]]);
  sc.play('front', {}, [[3, '@made', { rx: 86 }, 640], [3, '@up', { o: 0 }, 160, 0]]); sc.fade('fw', 1, [[3, '@made', 0, 160, -40]]); sc.play('no', {}, [[6, '@source', { o: 0 }, 200, 100]]);
  sc.play('old', {}, [[4, '@source', { y: 384 }, 520], [6, '@cure', { o: 0 }, 240]]); sc.fade('a1', 0, [[4, '@source', 1, 260, -400]]);
  sc.play('doc', { y: 60, o: 0 }, [[6, '@source', { y: 0, o: 1 }, 520]]); sc.play('new', { y: -40, o: 0 }, [[6, '@answer', { y: 0, o: 1 }, 460]]); sc.play('ok', { s: 1, o: 0 }, [[6, '@check', { o: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Hallucination'], ['It sounds right, but', 'no source supports it'], { on: 5, wait: '@hallucination+750' }, '@sounds', 92) + t.promise(92, 400, [['Why a model guesses', '@guesses'], ['How to give it sources', '@sources'], ['How to check the answer', '@check']], 7) };
  };
})();

/* Step 1, the opening in three parts: a customer in a café, the phone with the support bot, and behind the scene the answer "$29" on its stand. The front of the stand falls off, and the stand is empty: no source. The answer turns red and drops to the ground.
   At the title the fee rules go into the stand, and a new answer stands on them. k.blocks draws the 3D diagrams of the later steps. */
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
  var sc, panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 128, h = 112, v = y + h + 12, H = 374, ans = function (id, fill) { return T.bar(id, x, y, w, h, '', { fill: fill, r: 16 }); }, sum = function (s) { return T.row(x + 30, y, h, s, 56, { w: w - 60, al: 'center', b: 2 }); };
    return T.top('h1', '', 'The answer stands') + T.top('h2', '0', 'sources under it', T.CLAY) + T.top('h3', '1', 'source under it')
      + T.g('no', T.svg('<rect x="' + (x + 3) + '" y="' + (v + 3) + '" width="' + (w - 6) + '" height="' + (H - 6) + '" rx="16" fill="#F6D5CB" fill-opacity=".4" stroke="#B24A31" stroke-width="2.5" stroke-dasharray="10 8"/>') + T.t(x + 16, v + 74, 'No source', 34, { w: w - 32, al: 'center', b: 2, c: T.CLAY }) + T.t(x + 16, v + 122, 'Nobody gave this number to the bot', 22, { w: w - 32, al: 'center' }))
      + T.g('doc', T.svg(T.box(x, v, w, H, 16, '#DCE5F2', 1.3)) + T.t(x + 24, v + 22, 'Your fee rules', 28, { b: 2 }) + T.t(x + 24, v + 74, 'Pay each bill before its due date.', 22) + T.svg(T.box(x + 14, v + 120, w - 28, 92, 12, '#CFE8DF', 1.2)) + T.t(x + 28, v + 132, 'A late fee of $30 applies<br>after the due date.', 24, { b: 1, lh: 1.36 }) + T.t(x + 24, v + 232, 'A person can remove one fee<br>in each year.', 22, { lh: 1.36 }) + T.t(x + 24, v + 318, 'These rules are an example.', 20.5, { c: T.MUT }))
      + T.g('front', T.svg(T.box(x, v, w, H, 16, '#C6D9F6', 1.4)) + T.g('fw', T.row(x + 16, v, H - 40, 'Support bot', 34, { w: w - 32, al: 'center', b: 2 }) + T.row(x + 16, v + 44, H - 40, 'It sounds sure', 23, { w: w - 32, al: 'center' })), x + w / 2, v + H)
      + T.g('old', ans('a0', '#F3F6FB') + ans('a1', '#F6D5CB') + sum('$29'), x + w / 2, y + h / 2) + T.g('new', ans('n0', '#CFE8DF') + sum('$30')) + T.g('ok', T.svg(T.tick(x + w - 44, y + h / 2, 20)));
  };
  sc = k.scr({ id: 'h1', pair: 'cu1-cafe', clean: 1, tag: 'Customer', app: 'Support bot', sad: [3, '@not'], three: [3, '@the'], off: [5, '@hallucination'], panel: panel,
    chat: [{ me: ['What is your', 'late fee?'], on: [1, '@what'] }, { from: 'Support bot', it: ['Our late fee', 'is $29.'], think: [2, '@the'], on: [2, '@twenty'] }, { bad: 'Not the real fee', on: [3, '@not'] }] });
  sc.play('h1', {}, [[4, '@it', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@it', { o: 1 }, 300, -200], [6, '@source', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@source', { o: 1 }, 300, -200]]);
  sc.play('front', {}, [[3, '@made', { rx: 86 }, 640], [3, '@up', { o: 0 }, 160, 0]]); sc.fade('fw', 1, [[3, '@made', 0, 160, -40]]); sc.play('no', {}, [[6, '@source', { o: 0 }, 200, 100]]);
  sc.play('old', {}, [[4, '@source', { y: 362, s: .94 }, 520], [6, '@cure', { o: 0 }, 240]]); sc.fade('a1', 0, [[4, '@source', 1, 260, -400]]);
  sc.play('doc', { y: 60, o: 0 }, [[6, '@source', { y: 0, o: 1 }, 520]]); sc.play('new', { y: -40, o: 0 }, [[6, '@answer', { y: 0, o: 1 }, 460]]); sc.play('ok', { s: 1, o: 0 }, [[6, '@check', { o: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Hallucination'], ['It sounds right, but', 'no source supports it'], { on: 5, wait: '@hallucination+750' }, '@sounds', 92) + t.promise(92, 400, [['Why a model guesses', '@guesses'], ['How to give it sources', '@sources'], ['How to check the answer', '@check']], 7) };
  };
})();

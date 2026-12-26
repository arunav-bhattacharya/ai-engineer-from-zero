/* Step 1, the opening in three parts: Daniel in a cafe, his payment did not arrive, the phone with the name of a wrong bank, and behind the scene the two notes of the bot. The search finds note 1, and the bank stands in note 2. Both notes have the name ClearPath.
   At the title the second note moves up until the two equal names lie on each other: one chain, from the company to the right bank. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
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
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, G = '#23614A', H = 74, N = [y + 50, y + 160, y + 300, y + 410];
    var fact = function (id, i, s, c, col) { return T.g(id, T.svg(T.box(x + 28, N[i], w - 56, H, 13, c, 1.5)) + T.row(x + 28, N[i], H, s, 29, { b: 1, c: col, w: w - 56, al: 'center' })); };
    var link = function (id, i) { return T.g(id, T.svg('<path d="M' + (x + w / 2) + ' ' + (N[i] + H) + 'V' + N[i + 1] + '" stroke="' + T.BLUE + '" stroke-width="6"/>')); };
    var note = function (i, v, s) { return T.g('n' + i, T.svg(T.box(x, v, w, 240, 16, '#EEF3FB', 1.4)) + T.row(x + 28, v + 7, 38, s, 23, { b: 1 })); };
    var tag = function (id, v, m, s, c) { return T.g(id, T.svg(m(x + w - 160, v + 26, 12)) + T.row(x + w - 140, v + 7, 38, s, 22, { b: 1, c: c })); };
    return T.top('h0', '', 'The bot knows the bank') + T.top('h1', '2', 'notes, and 1 is found', T.CLAY) + T.top('h2', '', 'It follows the link')
      + note(0, y, 'Note 1') + note(1, y + 250, 'Note 2') + tag('t0', y, T.tick, 'Found', G) + tag('t1', y + 250, T.cross, 'Not found', T.CLAY)
      + link('k0', 0) + fact('a', 0, 'Orchard Water', '#C6D9F6') + fact('b', 1, 'ClearPath', '#FFFFFF') + fact('b9', 1, 'ClearPath', '#C6D9F6')
      + T.g('two', link('k1', 2) + fact('c', 2, 'ClearPath', '#FFFFFF') + fact('d', 3, 'Cedar Bank', '#CFE8DF', G))
      + T.g('gl', T.row(x + 28, y + 7, 38, 'The graph', 23, { b: 1 })) + T.g('res', T.svg(T.box(x, y + 396, w, 88, 14, '#CFE8DF', 1.4) + T.tick(x + 42, y + 440, 16)) + T.row(x + 74, y + 396, 88, 'The right bank', 27, { b: 1, c: G }));
  };
  sc = k.scr({ id: 'h1', pair: 'daniel-phone', clean: 1, tag: 'Daniel, customer', app: 'Help bot', sad: [2, '@not'], three: [3, '@right'], off: [5, '@graph'], panel: panel,
    chat: [{ me: ['My payment to', 'Orchard Water', 'did not arrive.'], on: [1, '@money'] }, { me: ['Which bank', 'got it?'], on: [1, '@which'] }, { from: 'Help bot', it: ['Harbor Bank.'], think: [2, '@bot'], on: [2, '@harbor'] }, { bad: 'Not there', on: [2, '@not'] }] });
  sc.play('n0', { in: 1 }, [[3, '@facts', {}, 320, 200], [5, '@first', { o: 0 }, 260, 300]]); ['k0', 'a', 'b'].forEach(function (id) { sc.play(id, { in: 1 }, [[3, '@facts', {}, 320, 200]].concat(id === 'b' ? [[5, '@link', { o: 0 }, 20, -250]] : [])); });
  sc.play('n1', { in: 1 }, [[3, '@bank', {}, 320, 100], [5, '@first', { o: 0 }, 260, 300]]);
  // note 2 moves up until ClearPath lies on ClearPath
  sc.play('two', { in: 1 }, [[3, '@bank', {}, 320, 100], [5, '@follow', { y: -140 }, 900]]); sc.play('c', {}, [[5, '@link', { o: 0 }, 20, -250]]); sc.play('b9', { o: 0 }, [[5, '@link', { o: 1 }, 20, -250]]);
  sc.play('gl', { o: 0 }, [[5, '@follow', { o: 1 }, 300]]); sc.play('t0', { in: 1 }, [[4, '@finds', {}, 320], [5, '@graph', { o: 0 }, 200]]); sc.play('t1', { in: 1 }, [[4, '@one', {}, 320], [5, '@graph', { o: 0 }, 200]]);
  sc.play('res', { in: 1 }, [[5, '@next', {}, 340, -100]]);
  sc.play('h0', {}, [[4, '@two', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[4, '@two', { o: 1 }, 260, -170], [5, '@graph', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@graph', { o: 1 }, 260, -170]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Graph', 'search'], ['From one fact, follow a', 'link to the next one'], { on: 5, wait: '@graph+300' }, '@first', 104) + t.promise(92, 462, [['Build a graph in Postgres', '@build'], ['Follow its links', '@follow'], ['When it pays off', '@pays']], 6) };
  };
})();

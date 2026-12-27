/* Step 1, the opening in three parts: Daniel in a cafe, his payment did not arrive, the phone with the name of a wrong bank, and behind the scene a pin board with the two notes of the bot. The search finds note 1, and the bank stands in note 2. Both notes have the name ClearPath.
   At the title a thread goes from fact to fact, from the company over the equal name to the right bank. k.blocks draws the 3D diagrams of the later steps. */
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
  // the panel is a pin board: the two notes hang on it, and a thread goes from fact to fact, over the equal name from note 1 to note 2
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, w = B.w, y = B.y, G = '#23614A', H = 60, W = 292, N = [[x + 32, y + 126], [x + w - 32 - W, y + 398]], P = [];
    var note = function (i, s) { var q = N[i]; return T.svg(d.sheet(q[0], q[1], W, 208, '#fff', 0) + d.disc(q[0] + W / 2, q[1] + 1, 7.5, C.mid, 1.4) + d.disc(q[0] + W / 2, q[1] + 1, 2.6, '#fff', 0)) + T.row(q[0] + 18, q[1] + 10, 34, s, 22, { b: 1 }); };
    var fact = function (i, j, s, id) { var q = N[i], v = q[1] + 50 + j * 78; P[2 * i + j] = [q[0] + W - 40, v + H / 2]; return T.svg(d.box(q[0] + 16, v, W - 32, H, 6, C.pale, 1.3)) + T.g(id, T.svg(d.box(q[0] + 16, v, W - 32, H, 6, j && i ? C.green : '#C6D9F6', 1.5))) + T.row(q[0] + 34, v, H, s, 25, { b: 1 }); };
    var tag = function (id, i, m, s, c, wide) { var q = N[i]; return T.g(id, T.svg(m(q[0] + W - 24 - wide, q[1] + 27, 11)) + T.row(q[0] + W - 7 - wide, q[1] + 10, 34, s, 21, { b: 1, c: c })); };
    var pin = function (q) { return d.disc(q[0], q[1], 8.5, C.deep, 1.4) + d.disc(q[0], q[1], 2.8, '#fff', 0); }, r = d.rnd(5);
    var n0 = note(0, 'Note 1') + fact(0, 0, 'Orchard Water', 'a9') + fact(0, 1, 'ClearPath', 'b9'), n1 = note(1, 'Note 2') + fact(1, 0, 'ClearPath', 'c9') + fact(1, 1, 'Cedar Bank', 'd9');
    var thread = function (id, i) { var a = P[i], b = P[i + 1]; return T.g(id, T.svg(d.line('M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1], T.BLUE, 3.6) + pin(a) + pin(b))); };
    return T.top('h0', '', 'The bot knows the bank') + T.top('h1', '2', 'notes, and 1 is found', T.CLAY) + T.top('h2', '', 'It follows the link')
      + T.svg(d.box(x, y + 92, w, 540, 6, C.mid, 1.8) + d.box(x + 14, y + 106, w - 28, 512, 2, C.blue, 1.3) + d.many(150, function () { return d.disc(x + 22 + r() * (w - 44), y + 114 + r() * 496, 1.5, '#A9BFE4', 0); }) + [[x + 7, y + 99], [x + w - 7, y + 99], [x + 7, y + 625], [x + w - 7, y + 625]].map(function (q) { return d.disc(q[0], q[1], 2.6, '#fff', 1); }).join(''))
      + T.g('n0', n0) + T.g('n1', n1) + tag('t0', 0, T.tick, 'Found', G, 62) + tag('t1', 1, T.cross, 'Not found', T.CLAY, 98) + T.g('res', T.svg(T.tick(P[3][0] - 44, P[3][1], 13)))
      + thread('k2', 2) + thread('k1', 1) + thread('k0', 0) + T.g('pa', T.svg(pin(P[0])));
  };
  sc = k.scr({ open: 1, id: 'h1', pair: 'daniel-phone', clean: 1, tag: 'Daniel, customer', app: 'Help bot', sad: [2, '@not'], three: [3, '@right'], off: [5, '@graph'], cue: { want: ['Cedar Bank', [3, '@cedar']], got: ['Harbor Bank', [2, '@but']] }, panel: panel,
    chat: [{ me: ['My payment to', 'Orchard Water', 'did not arrive.'], on: [1, '@money'] }, { me: ['Which bank', 'got it?'], on: [1, '@which'] }, { from: 'Help bot', it: ['Harbor Bank.'], think: [2, '@bot'], on: [2, '@harbor'] }, { bad: 'Not there', on: [2, '@not'] }] });
  sc.play('n0', { in: 1 }, [[3, '@facts', {}, 320, 200]]); sc.play('n1', { in: 1 }, [[3, '@bank', {}, 320, 100]]);
  // the thread: from the first fact to the next one, over ClearPath in both notes
  sc.play('pa', { o: 0 }, [[5, '@first', { o: 1 }, 200]]); sc.play('k0', { o: 0 }, [[5, '@follow', { o: 1 }]]); sc.play('k1', { o: 0 }, [[5, '@link', { o: 1 }]]); sc.play('k2', { o: 0 }, [[5, '@next', { o: 1 }, 320, 100]]);
  sc.fade('a9', 0, [[5, '@first', 1]]); sc.fade('b9', 0, [[5, '@follow', 1]]); sc.fade('c9', 0, [[5, '@link', 1]]); sc.fade('d9', 0, [[5, '@next', 1, 320, 100]]); sc.play('t0', { in: 1 }, [[4, '@finds', {}, 320], [5, '@graph', { o: 0 }, 200]]); sc.play('t1', { in: 1 }, [[4, '@one', {}, 320], [5, '@graph', { o: 0 }, 200]]);
  sc.play('res', { in: 1 }, [[5, '@next', {}, 340, -100]]);
  sc.play('h0', {}, [[4, '@two', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[4, '@two', { o: 1 }, 260, -170], [5, '@graph', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@graph', { o: 1 }, 260, -170]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Graph', 'search'], ['From one fact, follow a', 'link to the next one'], { on: 5, wait: '@graph+300' }, '@first', 104) + t.promise(92, 462, [['Build a graph in Postgres', '@build'], ['Follow its links', '@follow'], ['When it pays off', '@pays']], 6) };
  };
})();

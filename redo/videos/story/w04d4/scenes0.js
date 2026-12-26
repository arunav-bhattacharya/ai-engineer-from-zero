/* Step 1, the opening in three parts: a customer at the window, the phone with the same question last month ($25) and today ($35), and behind the scene the pages that the model gets. The right page lies under page after page, and an old page with $35 lands in front. At the title the extra pages go away, and only the right text stays.
   k.blocks draws the 3D diagrams of the later steps. */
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
  // ---- the opening. Each page covers the one before and leaves only its title line; STEP = the height of this line
  var STEP = 58, PH = 232, MORE = ['Cards', 'Passwords', 'Contracts'];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 128;
    var page = function (id, i, s, o) { o = o || {}; var v = y + i * STEP; return T.g(id, T.bar(id + 'b', x, v, w, PH, '', { fill: o.fill || '#F3F6FB', r: 14 }) + (o.lost ? T.bar(id + 'c', x, v, w, PH, '', { fill: '#F6D5CB', r: 14 }) : '') + T.row(x + 20, v, STEP, s, 24, { b: 1 }) + (o.big ? T.g(id + 'n', T.t(x + 20, v + 58, o.big, 92, { b: 2 }) + T.t(x + 22, v + 172, o.small, 24)) + T.g(id + 'v', T.row(x + w - 130, v, STEP, o.big, 24, { b: 2, w: 110, al: 'right' })) : T.svg([0, 1, 2, 3].map(function (j) { return T.box(x + 20, v + 74 + j * 36, [340, 290, 322, 210][j], 11, 5.5, '#DCE5F2', 0); }).join('')))); };
    return T.top('h1', '1', 'page for the model') + T.top('h2', '338', 'pages for the model') + T.top('h3', '', 'The app says $35', T.CLAY) + T.top('h4', '', 'Same model, other text') + T.top('h5', '', 'Only the right text')
      + page('e0', 0, 'Rules') + page('e1', 1, 'Due dates') + page('a', 0, 'Late fee', { fill: '#CFE8DF', big: '$25', small: 'This year' }) + MORE.map(function (q, i) { return page('m' + i, i + 1, q); }).join('') + page('o', 4, 'Late fee', { big: '$35', small: 'Last year', lost: 1 })
      + T.bar('q', x, y + 2 * STEP + PH + 22, w, 78, 'How much is my late fee?', { fill: T.BLUE, c: '#fff', z: 24, r: 14 });
  };
  // the chat, with a line for the date as in each chat app: last month the right answer, today the wrong one. me = 1: a message of the customer
  var bub = function (b, T, id, y, ls, me) { var h = ls.length * 28 + 27; return T.g(id, '<div class="a" style="' + (me ? 'right:' + (1280 - b.x - b.w) : 'left:' + b.x) + 'px;top:' + y + 'px;padding:13px 17px 14px;border-radius:22px;border-bottom-' + (me ? 'right' : 'left') + '-radius:7px;background:' + (me ? T.BLUE : '#E8EDF5') + ';color:' + (me ? '#fff' : '#17233F') + ';font-size:calc(var(--hk)*22px);line-height:1.26;white-space:nowrap;font-weight:var(--h0)"><span class="t">' + ls.join('<br>') + '</span></div>', me ? b.x + b.w : b.x, y + h); };
  var wait = function (b, T, id, y) { return T.g(id, T.svg(T.box(b.x, y, 86, 50, 22, '#E8EDF5', 0)) + [0, 1, 2].map(function (j) { return '<div class="a" id="' + T.id(id + j) + '" style="left:' + (b.x + 20 + j * 18) + 'px;top:' + (y + 20) + 'px;width:11px;height:11px;border-radius:50%;background:#8FA3C8"></div>'; }).join('')); };
  var body = function (b, T) {
    var y = b.y, Q = ['How much is', 'my late fee?'], day = function (id, v, s) { return T.g(id, T.row(b.x, v, 28, s, 20.5, { c: T.MUT, b: 1, w: b.w, al: 'center' })); };
    return day('d1', y - 4, 'Last month') + bub(b, T, 'u1', y + 32, Q, 1) + wait(b, T, 'w1', y + 128) + bub(b, T, 'r1', y + 128, ['It is $25.'])
      + day('d2', y + 200, 'Today') + bub(b, T, 'u2', y + 236, Q, 1) + wait(b, T, 'w2', y + 332) + bub(b, T, 'r2', y + 332, ['It is $35.']) + T.g('bad', T.svg(T.cross(b.x + 14, y + 410, 13)) + T.row(b.x + 38, y + 396, 28, 'Wrong', 22.5, { c: T.CLAY, b: 2 }));
  };
  sc = k.scr({ id: 'b1', pair: 'cu5-window', clean: 1, tag: 'Customer', app: 'Support app', sad: [4, '@customer'], three: [2, '@code'], off: [6, '@context'], ray: [1, '@asks'], body: body, panel: panel });
  var NEW = { s: .82, o: 0 }, SEEN = { s: 1, o: 1 }, OFF = { o: 0 };
  sc.play('d1', {}, []); sc.play('u1', NEW, [[1, '@asks', SEEN, 300]]); sc.play('w1', OFF, [[1, '@fee', { o: 1 }, 180], [1, '@right', OFF, 60, 90]]); sc.play('r1', NEW, [[1, '@right', SEEN, 300]]);
  sc.play('d2', OFF, [[2, '@model', { o: 1 }, 260, 420]]); sc.play('u2', NEW, [[2, '@model', SEEN, 300]]); sc.play('w2', OFF, [[2, '@writes', { o: 1 }, 180, -120], [4, '@thirty', OFF, 60, 90]]); sc.play('r2', NEW, [[4, '@thirty', SEEN, 300]]); sc.play('bad', NEW, [[4, '@wrong', SEEN, 300]]);
  var DROP = { y: -40, o: 0 }, IN = { y: 0, o: 1 };
  sc.play('h1', {}, [[2, '@whole', { o: 0 }, 160, 300]]); sc.play('h2', { o: 0 }, [[2, '@whole', { o: 1 }, 260, 100], [4, '@thirty', { o: 0 }, 160, 100]]); sc.play('h3', { o: 0 }, [[4, '@thirty', { o: 1 }, 260, -100], [5, '@model', { o: 0 }, 160, 100]]);
  sc.play('h4', { o: 0 }, [[5, '@model', { o: 1 }, 260, -100], [6, '@choose', { o: 0 }, 160, 100]]); sc.play('h5', { o: 0 }, [[6, '@choose', { o: 1 }, 260, -100]]);
  // the manual falls on the right page, then the old page
  MORE.forEach(function (q, i) { sc.play('m' + i, DROP, [[2, '@whole', IN, 420, 300 - i * 420], [6, '@choose', { x: 60, o: 0 }, 360, -200 + i * 90]]); });
  sc.play('o', DROP, [[3, '@old', IN, 420, 250], [5, '@text', { y: -14 }, 240, 100], [5, '@text', { y: 0 }, 300], [6, '@choose', { x: 60, o: 0 }, 360]]);
  sc.play('a', {}, [[3, '@right', { x: 14 }, 260, 150], [3, '@still', { x: 0 }, 320, -200], [6, '@called', { y: 2 * STEP }, 600, 200]]);
  sc.fade('an', 1, [[2, '@whole', 0, 120, -120], [6, '@choose', 1, 200, -300]]); sc.fade('av', 0, [[2, '@whole', 1, 160, -160], [6, '@choose', 0, 160, -300]]); sc.fade('ov', 0, []); sc.fade('oc', 0, [[4, '@thirty', 1]]);
  sc.play('e0', DROP, [[6, '@engineering', IN, 420, 300]]); sc.play('e1', DROP, [[6, '@engineering', IN, 420, 60]]); sc.play('q', { in: 1 }, [[6, '@engineering', {}, 320, -400]]);
  S[1] = function () {
    var go = sc.all(7), L = k.when, think = function (j, id, from, n) { var g = go[j]; go[j] = function (mv) { g(mv); if (mv) for (var i = 0, a = from ? L(j, from, 0) : 0; i < n; i++) t.dots(sc.p(id), 1, a + i * 1500, 1500); }; };
    think(1, 'w1', '@fee', 1); think(2, 'w2', '@writes', 3); think(3, 'w2', '', 3);
    return { bare: 1, go: go, s: t.light() + sc.html + t.name(84, 86, ['Context', 'engineering'], ['Choose the text that', 'the model gets'], { on: 6, wait: '@context+300' }, '@choose', 92) + t.promise(92, 452, [['Pick the right pages', '@pick'], ['Shorten a long chat', '@shorten'], ['Find a mistake early', '@find']], 7) };
  };
})();

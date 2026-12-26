/* Step 1, the opening in three parts: Sam in his kitchen, the phone with his bill app, and behind the scene the payment request with five fields. Each repair makes some fields right, and then the pay date is wrong again. The row at the bottom counts: 5, 3, 2, 3.
   k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, F = ['Amount', 'Account', 'Memo', 'Pay date', 'Approval'], N = ['5', '3', '2', '3'], NAME = ['Start', 'Repair 1', 'Repair 2', 'Repair 3'], H = 76, sc;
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
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, fy = y + 5 * H + 8, c = (w - 36) / 4;
    var head = function (id, n, s, col) { return T.top(id, n, s, col); };
    return head('h0', '5', 'fields to check') + head('h1', '5', 'fields are wrong', T.CLAY) + head('h2', '3', 'are still wrong', T.CLAY) + head('h3', '2', 'are still wrong', T.CLAY) + head('h4', '3', 'are wrong again', T.CLAY) + head('h5', '', 'Stop, find the cause', '#2F7D55')
      + F.map(function (q, i) { var v = y + i * H, h = H - 12; return T.bar('f' + i, x, v, w, h, '', {}) + T.bar('r' + i, x, v, w, h, '', { fill: '#F6D5CB' }) + T.bar('g' + i, x, v, w, h, '', { fill: '#CFE8DF' }) + T.row(x + 18, v, h, q, 24, { b: 1 }) + T.g('x' + i, T.svg(T.cross(x + w - 32, v + h / 2, 14)) + T.row(x + w - 160, v, h, 'wrong', 22, { w: 104, al: 'right', c: T.CLAY, b: 1 })) + T.g('o' + i, T.svg(T.tick(x + w - 32, v + h / 2, 14)) + T.row(x + w - 160, v, h, 'right', 22, { w: 104, al: 'right', c: '#1F5F40', b: 1 })); }).join('')
      + N.map(function (n, i) { var u = x + i * (c + 12); return T.svg(T.box(u, fy, c, 104, 12, '#FBFCFE', 1.2, '#8496B8')) + T.row(u, fy + 8, 30, NAME[i], 21, { w: c, al: 'center', c: T.MUT }) + T.g('n' + i, T.row(u, fy + 40, 54, n, 42, { w: c, al: 'center', b: 2, c: i === 3 ? T.CLAY : '#17233F' })); }).join('')
      + T.g('ring', T.svg(T.box(x + 3 * (c + 12) - 4, fy - 4, c + 8, 112, 15, 'none', 4.5, '#B24A31')));
  };
  sc = k.scr({ id: 'h1', pair: 'sam-kitchen', clean: 1, big: { x: 0 }, tag: 'Sam, customer', app: 'Bill app', sad: [5, '@waits'], three: [2, '@writes'], off: [6, '@stuck'], panel: panel,
    chat: [{ me: ['Please pay my', 'water bill.'], on: [1, '@please'] }, { from: 'Bill app', it: ['One moment,', 'please.'], think: [1, '@bill#2'], on: [2, '@ai'] }] });
  var OFF = { o: 0 }, ON = { o: 1 }, swap = function (a, b, s, w, d) { a.push([s, w, OFF, 160, 160 - (d || 0)]); b.push([s, w, ON, 260, -(d || 0)]); };
  // the life of each field: [sentence, word, right or wrong]
  var LIFE = [[[3, '@three', 1]], [[3, '@three', 1]], [], [[3, '@two#2', 1], [4, '@wrong', 0]], []];
  F.forEach(function (q, i) {
    var x = [[2, '@five', ON, 260, -i * 110]], o = [], r = [[2, '@five', 1, 260, -i * 110]], g = [];
    LIFE[i].forEach(function (e, j) { var d = i === 1 ? 160 : 0; swap(e[2] ? x : o, e[2] ? o : x, e[0], e[1], d); g.push([e[0], e[1], e[2], 300, -d]); });
    sc.play('x' + i, OFF, x); sc.play('o' + i, OFF, o); sc.fade('r' + i, 0, r); sc.fade('g' + i, 0, g);
  });
  var h = [['h0', 0, [2, '@five']], ['h1', [2, '@five'], [3, '@three']], ['h2', [3, '@three'], [3, '@two#2']], ['h3', [3, '@two#2'], [4, '@number']], ['h4', [4, '@number'], [7, '@stop']], ['h5', [7, '@stop'], 0]];
  h.forEach(function (q) { var K = []; if (q[1]) K.push([q[1][0], q[1][1], ON, 260]); if (q[2]) K.push([q[2][0], q[2][1], OFF, 160, 160]); sc.play(q[0], q[1] ? OFF : {}, K); });
  [[2, '@five'], [3, '@three'], [3, '@two#2'], [4, '@number']].forEach(function (q, i) { sc.play('n' + i, { in: 1 }, [[q[0], q[1], {}, 320]]); });
  sc.play('ring', OFF, [[6, '@not', ON]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Stuck repair', 'loop'], ['It goes on, but it', 'does not get better'], { on: 6, wait: '@stuck+300' }, '@goes', 100) + t.promise(92, 462, [['Find a stuck loop', '@find'], ['When to stop it', '@stop'], ['What to write then', '@write']], 7) };
  };
})();

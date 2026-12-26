/* Step 1, the opening in three parts: Kate in the park, the chat of her bill app, and behind the scene two switchboards with sockets and cables, one for each server. The help agent moves down to the board of another team; its old place is empty and switched off, and the question stops there.
   With A2A a green cable goes from one server to the other, and the question arrives. k.blocks draws the 3D diagrams of the later steps. */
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
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, u = x + 22, v = w - 44, c = x + 374, y0 = B.y + 92, y1 = B.y + 478, A = y0 + 48, G = y0 + 204, Z = y1 + 66, H = 62;
    var jack = function (X, Y, r) { return d.disc(X, Y, r || 11, '#fff', 1.4) + d.disc(X, Y, (r || 11) * .42, T.INK, 0); }, screw = function (X, Y) { return d.disc(X, Y, 5.5, '#fff', 1.1) + d.line('M' + (X - 3.5) + ' ' + Y + 'h7', 0, 1.2); };
    var board = function (y, h) { return T.box(x, y, w, h, 6, d.c.blue, 1.8) + T.box(x + 6, y + 6, w - 12, h - 12, 3, 'none', 1, '#8EA3C6') + screw(x + 18, y + 18) + screw(x + w - 18, y + 18) + screw(x + 18, y + h - 14) + screw(x + w - 18, y + h - 14); };
    var gap = function (y) { return T.box(u, y, v, H, 3, '#C3D1EA', 1.3) + d.line('M' + (u + 5) + ' ' + (y + H - 5) + 'V' + (y + 5) + 'H' + (u + v - 5), '#8EA3C6', 1.3) + jack(c, y + 31, 13); }, unit = function (y) { return T.box(u, y, v, H, 3, '#fff', 1.6) + d.many(3, function (i) { return d.line('M' + (c - 102 + i * 10) + ' ' + (y + 20) + 'v22', '#8EA3C6', 2.4); }) + jack(c, y + 31, 13); };
    var plug = function (y, col, up) { return T.box(c - 8, up ? y : y - 26, 16, 26, 3, col, 1.3) + d.line('M' + (c - 4) + ' ' + (up ? y + 20 : y - 20) + 'h8', '#fff', 1.6); }, cable = function (a, b, col) { return d.line('M' + c + ' ' + a + 'V' + b, T.INK, 8) + d.line('M' + c + ' ' + a + 'V' + b, col, 5.4); };
    var J = function (i) { return x + 44 + i * 35; }, JY = A + H + 26, loop = function (i, j, h) { return d.line('M' + J(i) + ' ' + JY + 'C' + J(i) + ' ' + (JY + h) + ' ' + J(j) + ' ' + (JY + h) + ' ' + J(j) + ' ' + JY, '#8EA9DB', 4); };
    var emp = function (id, y, s, col, lamp) { return T.g(id, (lamp ? T.svg(d.disc(u + 24, y + 31, 7, lamp, 1.3)) : '') + T.row(u + (lamp ? 42 : 18), y, H, s, 22, { c: col || T.MUT, b: lamp ? 1 : 0 })); };
    return T.top('h1', '', 'One app, two parts') + T.top('h2', '', 'The agent moved', T.CLAY) + T.top('h4', '', 'The question reaches nobody', T.CLAY) + T.top('h3', '', 'A2A joins them')
      + T.svg(board(y0, 290) + board(y1, 154) + gap(G) + gap(Z) + d.many(8, function (i) { return jack(J(i), JY); }) + loop(0, 2, 44) + loop(3, 4, 30) + loop(5, 7, 44)) + T.row(u + 12, y0 + 8, 36, 'Your server', 22, { b: 1 }) + T.row(u + 12, y1 + 16, 36, 'Server of another team', 22, { b: 1 })
      + emp('e1', G, 'Empty') + emp('e3', G, 'Switched off', T.CLAY, '#B24A31') + emp('e4', G, 'Works again', '#1F5F40', '#2F7D55') + emp('e2', Z, 'Empty')
      + T.svg(unit(A)) + T.row(u + 18, A, H, 'Your app', 24, { b: 1 }) + T.g('ag', T.svg(unit(G)) + T.row(u + 18, G, H, 'Help agent', 24, { b: 1 }))
      + T.svg(cable(A + H - 6, G + 6, T.BLUE) + plug(A + 32, T.BLUE, 1) + plug(G + 30, T.BLUE))
      + T.g('ln', T.svg(cable(G + H - 6, Z + 6, '#2F7D55') + plug(G + 32, '#2F7D55', 1) + plug(Z + 30, '#2F7D55')))
      + T.bar('br', x + 22, y0 + 314, 288, 48, 'A2A: one standard way', { fill: '#CFE8DF', b: 1, z: 23, r: 4, mid: 1 })
      + T.g('q', T.bar('q1', c - 52, y0 + 137, 104, 42, '', { fill: T.BLUE }) + T.bar('q2', c - 52, y0 + 137, 104, 42, '', { fill: '#B24A31' }) + T.row(c - 52, y0 + 137, 42, 'A fee?', 22, { c: '#fff', b: 1, w: 104, al: 'center' }));
  };
  sc = k.scr({ id: 'a1', open: 1, pair: 'kate-phone', clean: 1, big: { x: 0 }, tag: 'Kate, customer', app: 'Bill app', sad: [5, '@help'], three: [2, '@help'], off: [6, '@a2a'], cue: { want: ['The debit card fee', [1, '@fee']], got: ['Not available', [5, '@not']] }, panel: panel,
    chat: [{ me: ['Is there a fee', 'for a debit card?'], on: [1, '@is'] }, { from: 'Bill app', it: ['The help service', 'is not available.'], think: [2, '@app'], on: [5, '@help'] }] });
  sc.play('h1', {}, [[3, '@moved', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[3, '@moved', { o: 1 }, 300, -200], [4, '@switched', { o: 0 }, 180, 100]]); sc.play('h4', { o: 0 }, [[4, '@switched', { o: 1 }, 300, -100], [6, '@a2a', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@a2a', { o: 1 }, 300, -200]]);
  sc.play('e1', { o: 0 }, [[3, '@moved', { o: 1 }, 300, -350], [4, '@switched', { o: 0 }, 160, 160]]); sc.play('e3', { o: 0 }, [[4, '@switched', { o: 1 }, 260], [6, '@standard', { o: 0 }, 160]]); sc.play('e4', { o: 0 }, [[6, '@give', { o: 1 }, 260, -400]]); sc.play('e2', {}, [[3, '@moved', { o: 0 }, 200, -350]]);
  sc.play('ag', {}, [[3, '@moved', { y: 248 }, 1100]]);
  sc.play('q', { x: 30, o: 0 }, [[2, '@this', { x: 0, o: 1 }], [4, '@call', { y: 77 }, 700], [6, '@standard', { y: 325 }, 1300, -300]]);
  sc.fade('q2', 0, [[4, '@switched', 1], [6, '@standard', 0]]);
  sc.fade('ln', 0, [[6, '@standard', 1, 300, 300]]); sc.play('br', { x: 60, o: 0 }, [[6, '@standard', { x: 0, o: 1 }, 500, 500]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['A2A'], ['Agent to agent: a standard', 'to give work to an agent'], { on: 6, wait: '@a2a+300' }, '@means', 124) + t.promise(92, 420, [['Find the agent', '@find'], ['Follow its work', '@follow'], ['Share your own', '@share']], 7) };
  };
})();

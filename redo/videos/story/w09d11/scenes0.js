/* Step 1, the opening in three parts: Kate in the park, the chat of her bill app, and behind the scene two servers. The help agent moves down to the server of another team; its old place is switched off, and the question stops there.
   With A2A a way goes from one server to the other, and the question arrives. k.blocks draws the 3D diagrams of the later steps. */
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
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, u = x + 16, v = w - 32, c = x + w - 92, slot = function (yy) { return T.svg('<path d="M' + (u + 12) + ' ' + (yy + 2) + 'H' + (u + v - 12) + 'a10 10 0 0 1 10 10v38a10 10 0 0 1-10 10H' + (u + 12) + 'a10 10 0 0 1-10-10v-38a10 10 0 0 1 10-10Z" fill="#fff" stroke="#8496B8" stroke-width="1.5" stroke-dasharray="6 6"/>'); }, emp = function (id, yy, s, o) { return T.g(id, T.row(u + 18, yy, 62, s || 'Empty', 22, o || { c: T.MUT })); };
    var line = function (a, b, col, da) { return T.svg('<path d="M' + c + ' ' + a + 'V' + b + '" stroke="' + col + '" stroke-width="5"' + (da ? ' stroke-dasharray="8 8"' : '') + '/>'); };
    return T.top('h1', '', 'One app, two parts') + T.top('h2', '', 'The agent moved', T.CLAY) + T.top('h3', '', 'A2A joins them')
      + T.svg(T.box(x, y, w, 232, 16, '#EAF1FC', 1.3) + T.box(x, y + 306, w, 122, 16, '#EAF1FC', 1.3)) + T.row(u + 2, y + 6, 32, 'Your server', 21, { b: 1 }) + T.row(u + 2, y + 312, 32, 'Server of another team', 21, { b: 1 })
      + slot(y + 154) + slot(y + 350) + emp('e1', y + 154) + emp('e3', y + 154, 'Switched off', { c: T.CLAY, b: 1 }) + emp('e4', y + 154, 'Works again', { c: '#1F5F40', b: 1 }) + emp('e2', y + 350) + line(y + 106, y + 154, T.BLUE)
      + T.g('ln', line(y + 216, y + 350, '#2F7D55')) + T.bar('br', x, y + 246, w, 46, 'A2A: one standard way', { fill: '#CFE8DF', b: 2, z: 23 })
      + T.bar('app', u, y + 44, v, 62, 'Your app', { fill: '#C6D9F6', b: 1, z: 24 }) + T.bar('ag', u, y + 154, v, 62, 'Help agent', { fill: '#C6D9F6', b: 1, z: 24 })
      + T.g('q', T.bar('q1', c - 60, y + 54, 120, 42, '', { fill: T.BLUE }) + T.bar('q2', c - 60, y + 54, 120, 42, '', { fill: '#B24A31' }) + T.row(c - 60, y + 54, 42, 'A fee?', 22, { c: '#fff', b: 1, w: 120, al: 'center' }))
      + T.bar('s0', x, y + 437, w, 52, 'The agent reads the help pages', { mid: 1 }) + T.bar('s1', x, y + 437, w, 52, 'The question reaches nobody', { fill: '#F6D5CB', b: 1, c: T.CLAY, mid: 1 }) + T.bar('s2', x, y + 437, w, 52, 'The question arrives', { fill: '#CFE8DF', b: 1, mid: 1 });
  };
  sc = k.scr({ id: 'a1', pair: 'kate-phone', clean: 1, big: { x: 0 }, tag: 'Kate, customer', app: 'Bill app', sad: [5, '@help'], three: [2, '@help'], off: [6, '@a2a'], panel: panel,
    chat: [{ me: ['Is there a fee', 'for a debit card?'], on: [1, '@is'] }, { from: 'Bill app', it: ['The help service', 'is not available.'], think: [2, '@app'], on: [5, '@help'] }] });
  sc.play('h1', {}, [[3, '@moved', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[3, '@moved', { o: 1 }, 300, -200], [6, '@a2a', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@a2a', { o: 1 }, 300, -200]]);
  sc.play('e1', { o: 0 }, [[3, '@moved', { o: 1 }, 300, -350], [4, '@switched', { o: 0 }, 160, 160]]); sc.play('e3', { o: 0 }, [[4, '@switched', { o: 1 }, 260], [6, '@standard', { o: 0 }, 160]]); sc.play('e4', { o: 0 }, [[6, '@give', { o: 1 }, 260, -400]]); sc.play('e2', {}, [[3, '@moved', { o: 0 }, 200, -350]]);
  sc.play('ag', {}, [[3, '@moved', { y: 196 }, 1100]]);
  sc.play('q', { x: 30, o: 0 }, [[2, '@this', { x: 0, o: 1 }], [4, '@call', { y: 110 }, 900], [6, '@standard', { y: 306 }, 1300, -300]]);
  sc.fade('q2', 0, [[4, '@switched', 1], [6, '@standard', 0]]);
  sc.play('s0', { in: 1 }, [[2, '@reads', {}, 300], [4, '@switched', { o: 0 }, 200, 100]]); sc.play('s1', { in: 1 }, [[4, '@switched', {}, 300], [6, '@a2a', { o: 0 }, 200]]); sc.play('s2', { in: 1 }, [[6, '@give', {}, 300, -400]]);
  sc.fade('ln', 0, [[6, '@standard', 1, 300, 300]]); sc.play('br', { x: 60, o: 0 }, [[6, '@standard', { x: 0, o: 1 }, 500, 500]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['A2A'], ['Agent to agent: a standard', 'to give work to an agent'], { on: 6, wait: '@a2a+300' }, '@means', 124) + t.promise(92, 420, [['Find the agent', '@find'], ['Follow its work', '@follow'], ['Share your own', '@share']], 7) };
  };
})();

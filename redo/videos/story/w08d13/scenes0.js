/* Step 1, the opening in three parts: Sam in his kitchen, the phone with his bill app, and behind the scene a water tank with a scale: its level is the number of wrong fields in the payment request, and the five fields stand beside it. Each repair lets water out: 5, 3, 2. Then the pay date is wrong again, and the water rises to 3.
   k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, F = ['Amount', 'Account', 'Memo', 'Pay date', 'Approval'], NAME = ['Start', 'Repair 1', 'Repair 2', 'Repair 3'], H = 74, sc;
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
  // the panel has the shape of its topic: a tank on legs with an inlet at the top, a tap below and a scale from 0 to 5. The water is the group wa
  var panel = function (B, T) {
    var d = T.d, x = B.x + 40, w = 226, r = x + w, f0 = 592, Y = function (n) { return f0 - n * H; }, top = 190, ix = r - 46, fx = r + 34, fw = B.x + B.w - fx, head = T.top;
    var mark = function (i, n, u, al, c) { return T.g('n' + i, T.svg(d.line('M' + (x + 4) + ' ' + Y(n) + 'H' + (r - 4), c === T.CLAY ? d.c.red : '#5F7FB8', c === T.CLAY ? 2.6 : 1.6, c === T.CLAY ? '' : '6 6')) + T.row(u, Y(n) + 6, 30, NAME[i], 22, { w: 92, al: al, b: 1, c: c })); };
    return head('h0', '5', 'fields to check') + head('h1', '5', 'fields are wrong', T.CLAY) + head('h2', '3', 'are still wrong', T.CLAY) + head('h3', '2', 'are still wrong', T.CLAY) + head('h4', '3', 'are wrong again', T.CLAY) + head('h6', '3', 'are wrong again') + head('h5', '', 'Stop, find the cause', '#2F7D55')
      // the tank: legs, wall, lid, inlet, tap
      + T.svg(d.box(x + 18, f0 + 12, 16, 60, 0, d.c.blue, 1.5) + d.box(r - 34, f0 + 12, 16, 60, 0, d.c.blue, 1.5) + d.box(x + 8, f0 + 68, 36, 8, 0, d.c.mid, 1.5) + d.box(r - 44, f0 + 68, 36, 8, 0, d.c.mid, 1.5) + d.line('M' + (x + 34) + ' ' + (f0 + 42) + 'H' + (r - 34), 0, 1.5)
        + d.box(ix - 11, 148, 22, 40, 0, d.c.blue, 1.5) + d.box(ix - 17, 142, 34, 10, 2, d.c.mid, 1.4) + d.box(x - 10, top - 14, w + 20, 14, 3, d.c.mid, 1.6) + d.box(x - 8, top, w + 16, f0 - top + 14, 4, d.c.blue, 1.8) + d.box(x, top, w, f0 - top, 1, '#fff', 1.3)
        + d.box(r + 8, f0 - 26, 38, 16, 0, d.c.blue, 1.5) + d.shape('M' + (r + 46) + ' ' + (f0 - 30) + 'h22a10 10 0 0 1 10 10v20h-16v-8h-16Z', d.c.mid, 1.5) + d.box(r + 52, f0 - 42, 6, 12, 0, d.c.mid, 1.3) + d.box(r + 40, f0 - 50, 30, 9, 4, d.c.deep, 1.3))
      + '<div class="a" style="left:' + (x + 1) + 'px;top:' + (top + 1) + 'px;width:' + (w - 2) + 'px;height:' + (f0 - top - 2) + 'px;overflow:hidden">' + T.g('fl', T.svg(d.box(ix - x - 7, 0, 12, 400, 0, '#9DB8E6', 0))) + T.g('wa', T.svg(d.box(-4, Y(5) - top - 1, w + 8, 5 * H + 20, 0, '#C6D9F6', 1.8, d.c.deep))) + '</div>'
      + T.g('ring', T.svg(d.box(x + 1.5, Y(3), w - 3, H, 0, '#F6D5CB', 0))) + mark(0, 5, x + 12, 'left') + mark(1, 3, x + 12, 'left') + mark(2, 2, x + 12, 'left') + mark(3, 3, r - 104, 'right', T.CLAY)
      // the scale at the left wall
      + T.svg(d.many(26, function (q) { var v = f0 - q * H / 5; return d.line('M' + (x - 9) + ' ' + v.toFixed(1) + 'h' + (q % 5 ? -7 : -13), 0, 1.3); })) + [0, 1, 2, 3, 4, 5].map(function (n) { return T.row(B.x - 2, Y(n) - 16, 32, n, 24, { b: 1, w: 16, al: 'right' }).replace('width:16px', 'width:17px'); }).join('')
      + T.g('dr', T.svg(d.many(3, function (q) { return d.box(r + 67, f0 + 8 + q * 20, 6, 13, 3, d.c.deep, 0); })))
      // the five fields: a sign for each one
      + F.map(function (q, i) { var v = 190 + i * 66; return T.row(fx + 38, v, 48, q, 23, { b: 1 }) + T.g('e' + i, T.svg(d.disc(fx + 14, v + 24, 13, '#fff', 1.6, '#8EA3C6'))) + T.g('x' + i, T.svg(T.cross(fx + 14, v + 24, 14))) + T.g('o' + i, T.svg(T.tick(fx + 14, v + 24, 14))) + (i < 4 ? T.svg(d.line('M' + fx + ' ' + (v + 57) + 'h' + fw, '#C3D1E8', 1.3)) : ''); }).join('');
  };  sc = k.scr({ id: 'h1', pair: 'sam-kitchen', clean: 1, big: { x: 0 }, tag: 'Sam, customer', app: 'Bill app', open: 1, sad: [5, '@waits'], three: [2, '@writes'], off: [6, '@stuck'], cue: { want: ['0 faults', [3, '@fix']], got: ['3 wrong again', [4, '@three']] }, panel: panel,
    chat: [{ me: ['Please pay my', 'water bill.'], on: [1, '@please'] }, { from: 'Bill app', it: ['One moment,', 'please.'], think: [1, '@bill#2'], on: [2, '@ai'] }] });
  var OFF = { o: 0 }, ON = { o: 1 }, swap = function (a, b, s, w, d) { a.push([s, w, OFF, 160, 160 - (d || 0)]); b.push([s, w, ON, 260, -(d || 0)]); };
  // the life of each field: [sentence, word, right or wrong]
  var LIFE = [[[3, '@three', 1]], [[3, '@three', 1]], [], [[3, '@two#2', 1], [4, '@wrong', 0]], []];
  F.forEach(function (q, i) {
    var x = [[2, '@five', ON, 260, -i * 110]], o = [];
    LIFE[i].forEach(function (e, j) { var d = i === 1 ? 160 : 0; swap(e[2] ? x : o, e[2] ? o : x, e[0], e[1], d); });
    sc.play('x' + i, OFF, x); sc.play('o' + i, OFF, o);
  });
  var h = [['h0', 0, [2, '@five']], ['h1', [2, '@five'], [3, '@three']], ['h2', [3, '@three'], [3, '@two#2']], ['h3', [3, '@two#2'], [4, '@number']], ['h4', [4, '@number'], [6, '@stuck']], ['h6', [6, '@stuck'], [7, '@stop']], ['h5', [7, '@stop'], 0]];
  h.forEach(function (q) { var K = []; if (q[1]) K.push([q[1][0], q[1][1], ON, 260]); if (q[2]) K.push([q[2][0], q[2][1], OFF, 160, 160]); sc.play(q[0], q[1] ? OFF : {}, K); });
  // the water: it comes with the five faults, the tap lets it out at each repair, and at the third one it rises again
  sc.play('wa', { y: 5 * H + 8 }, [[2, '@five', { y: 0 }, 800], [3, '@three', { y: 2 * H }, 600], [3, '@two#2', { y: 3 * H }, 420], [4, '@number', { y: 2 * H }, 900, 300]]);
  sc.play('dr', OFF, [[3, '@three', ON, 120], [3, '@three', OFF, 160, -620], [3, '@two#2', ON, 120], [3, '@two#2', OFF, 160, -460]]); sc.play('fl', OFF, [[2, '@five', ON, 120, 100], [2, '@five', OFF, 160, -760], [4, '@number', ON, 120, 400], [4, '@number', OFF, 160, -560]]);
  [[2, '@five', -760], [3, '@three', -560], [3, '@two#2', -380], [4, '@number', -600]].forEach(function (q, i) { sc.play('n' + i, OFF, [[q[0], q[1], ON, 260, q[2]]]); });
  sc.fade('ring', 0, [[4, '@number', 1, 300, -600]]);  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Stuck repair', 'loop'], ['It goes on, but it', 'does not get better'], { on: 6, wait: '@stuck+300' }, '@goes', 100) + t.promise(92, 462, [['Find a stuck loop', '@find'], ['When to stop it', '@stop'], ['What to write then', '@write']], 7) };
  };
})();

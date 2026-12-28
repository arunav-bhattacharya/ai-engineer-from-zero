/* Step 1, the opening in three parts: Mia with her laptop, the terminal with the result of her test and one of its letters, and then behind the scene a crate with forty eggs, one for each test run, thirty-six of them green. The letter is one of the green ones: the checks look at fields, dates and amounts,
   and no check looks at the sentences. It turns to clay with a crack, and two more. The checks stand on the label of the crate. At the title the limit stands there too. k.blocks draws the 3D diagrams of the later steps. */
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
  // the runs that stop (no tick), the run with this letter, and two more that are wrong
  var STOP = [15, 22, 31, 38], ONE = 27, MORE = [4, 18], SEE = ['Fields', 'Dates', 'Amounts', 'Sentences'];
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 92, E = 14, CW = (w - 2 * E) / 8, RW = 45, h = 5 * RW + 2 * E, L = y + h + 24, RH = 57, L0 = B.y + 632 - 4 * RH, W = '';
    // an egg, seen from the front: 30 wide and 37 high. A line of a crack goes over the wrong ones
    var egg = function (a, b, f) { return d.shape('M' + a + ' ' + (b - 19) + 'c8.500 0 15 12 15 21.500a15 15 0 0 1-30 0c0-9.500 6.500-21.500 15-21.500Z', f, 1.3); };
    for (var i = 0; i < 40; i++) (function (i) {
      var a = x + E + CW * (i % 8 + .5), b = y + E + RW * (Math.floor(i / 8) + .5), stop = STOP.indexOf(i) >= 0;
      W += T.g('w' + i, T.svg(egg(a, b, stop ? '#fff' : d.c.green) + (stop ? d.line('M' + (a - 7) + ' ' + (b + 3) + 'h14', d.c.grey, 3) : T.tick(a, b + 3, 8)))
        + (i === ONE || MORE.indexOf(i) >= 0 ? T.g('x' + i, T.svg(egg(a, b, '#EFB4A4') + d.line('M' + (a - 14.5) + ' ' + (b + 1) + 'l6 5 5-8 6 9 5-8 6.500 5', d.c.red, 2.2))) : ''), a, b);
    })(i);
    var crate = d.line('M' + (x + 70) + ' ' + (y + h - 4) + 'V' + (L + 14) + 'M' + (x + w - 70) + ' ' + (y + h - 4) + 'V' + (L + 14), 0, 1.6) + T.box(x, y, w, h, 3, d.c.mid, 1.7) + T.box(x + E, y + E, w - 2 * E, h - 2 * E, 0, d.c.pale, 1.4)
      + d.many(7, function (q) { return d.line('M' + (x + E + (q + 1) * CW) + ' ' + (y + E) + 'v' + 5 * RW, '#A9BFE0', 1.2); }) + d.many(4, function (q) { return d.line('M' + (x + E) + ' ' + (y + E + (q + 1) * RW) + 'h' + 8 * CW, '#A9BFE0', 1.2); }) + d.many(4, function (q) { return d.disc(q % 2 ? x + w - 7 : x + 7, q > 1 ? y + h - 7 : y + 7, 2.2, T.INK, 0); });
    return T.top('h1', '36', 'of 40 are green') + T.top('h2', '3', 'green runs are wrong', T.CLAY) + T.top('h3', '36', 'of 40, with limits') + T.svg(crate) + W
      + T.svg(T.box(x, L, w, L0 + 4 * RH - L, 4, '#fff', 1.6) + [x + 70, x + w - 70].map(function (a) { return d.disc(a, L + 15, 5, d.c.pale, 1.5); }).join('') + d.many(4, function (q) { return d.line('M' + (x + 1) + ' ' + (L0 + q * RH) + 'h' + (w - 2), '#A9B9D6', 1.2); }))
      + SEE.map(function (q, i) { var v = L0 + i * RH, bad = i === 3; return T.g('s' + i, (bad ? T.svg(T.box(x, v, w, RH, 4, d.c.clay, 1.6)) : '') + T.row(x + 20, v, RH, q, 25, { b: 1 })) + (bad ? T.g('sn', T.row(x + w - 160, v, RH, 'No check', 24, { c: T.CLAY, b: 1, w: 142, al: 'right' })) + T.bar('lim', x, v, w, RH, 'Not checked: sentences', { fill: T.BLUE, c: '#fff', z: 25, b: 1, r: 4, sw: 1.6 }) : T.g('st' + i, T.svg(T.tick(x + w - 34, v + RH / 2, 13)))); }).join('');
  };
  // ---- the window: the test run in the terminal, and the letter of one green run (the case of step 8)
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, v = y + 172;
    return T.cmd('a0', x, y, '$ uv run python ship.py') + T.cmd('a1', x, y + 36, '40 runs', { c: T.dark.dim }) + T.did('a2', x, y + 72, '36 of 40 solved', { ok: 1 })
      + T.did('a3', x, y + 130, 'Run C-16: solved', { ok: 1 })
      + T.g('a4', T.svg(T.box(x, v, w, 78, 11, '#2C3444', 0)) + T.g('lb', T.svg(T.box(x, v, w, 78, 11, '#4A2B2B', 0))) + T.t(x + 16, v + 9, 'The letter of this run', 20.5, { c: '#D9E1F0' }) + T.g('l0', T.t(x + 16, v + 38, 'We propose a dispute', 24, { b: 2, c: '#fff' })) + T.g('l1', T.t(x + 16, v + 38, 'We propose a dispute', 24, { b: 2, c: T.dark.bad })))
      + T.did('a5', x, y + 266, 'Nobody asked for it', { bad: 1 }) + T.did('a6', x, y + 302, 'Reason: account closed') + T.did('a7', x, y + 338, 'Right: add an account', { ok: 1 })
      + T.card2('a8', x, y + 392, w, 'After the reading', '2 more are wrong', 'bad') + T.cmd('a9', x, y + 488, 'errors: 0', { c: T.dark.dim });
  };
  k.dir = '';      // this window is narrow: the arrow alone
  sc = k.scr({ id: 'h1', open: 1, pair: 'mia-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Mia, developer', sad: [3, '@nobody'], three: [3, '@app'], off: [6, '@ship'], cue: { want: ['A new bank account', [3, '@new']], got: ['A dispute', [3, '@dispute']] }, ray: [1, 0], x: 428, wide: 338, panelWidth: 356, shift: { x: 90 }, body: body, panel: panel });
  [['a0', 1, '@command'], ['a1', 1, '@forty'], ['a2', 1, '@thirty'], ['a3', 2, '@one'], ['a4', 2, '@letter'], ['a5', 3, '@nobody'], ['a6', 3, '@closed'], ['a7', 3, '@needs'], ['a8', 5, '@two'], ['a9', 5, '@no', 260]].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2], {}, 320, q[3] || 0]]); });
  sc.fade('lb', 0, [[3, '@nobody', 1]]); sc.play('l0', {}, [[3, '@nobody', { o: 0 }, 120]]); sc.play('l1', { o: 0 }, [[3, '@nobody', { o: 1 }, 200, -120]]);
  var pop = function (i, b, w, lead) { sc.play('w' + i, {}, [[b, w, { s: 1.16 }, 200, lead], [b, w, { s: 1 }, 260, lead - 200]]); sc.play('x' + i, { o: 0 }, [[b, w, { o: 1 }, 160, lead]]); };
  pop(ONE, 4, '@see', 0); pop(MORE[0], 5, '@two', 0); pop(MORE[1], 5, '@two', -420);
  ['@fields', '@dates', '@amounts', '@not'].forEach(function (q, i) { sc.play('s' + i, { in: 1 }, [[4, q, {}, 300]].concat(i === 3 ? [[6, '@cannot', { o: 0 }, 160]] : [])); sc.play(i === 3 ? 'sn' : 'st' + i, { o: 0 }, [[4, q, { o: 1 }, 240, -240]].concat(i === 3 ? [[6, '@cannot', { o: 0 }, 160]] : [])); });
  sc.play('lim', { o: 0 }, [[6, '@cannot', { o: 1 }, 300, -160]]);
  sc.play('h1', {}, [[5, '@wrong', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@wrong', { o: 1 }, 240, -180], [6, '@ship', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@ship', { o: 1 }, 240, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Ship with', 'its limits'], ['A number, and what', 'this number cannot see'], { on: 6, wait: '@ship+800' }, '@number', 104) + t.promise(92, 462, [['Read the runs', '@read'], ['Lock a check', '@lock'], ['Write down the limits', '@write']], 7) };
  };
})();

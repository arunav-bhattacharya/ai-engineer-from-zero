/* Step 1, the opening in three parts: Mia with her laptop, the terminal with the result of her test and one of its letters, and then behind the scene a wall of forty test runs, thirty-six of them green. The letter is one of the green ones: the checks look at fields, dates and amounts,
   and no check looks at the sentences. It turns to clay, and two more. At the title the limits stand below the number. k.blocks draws the 3D diagrams of the later steps. */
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
  var STOP = [15, 22, 31, 38], ONE = 27, MORE = [4, 18], CW = 33.4, STEP = 40.3, SEE = ['Fields', 'Dates', 'Amounts', 'Sentences'];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, L0 = y + 5 * STEP + 16, RH = 56, RP = 65, W = '', P = function (i) { return [x + (i % 8) * STEP, y + Math.floor(i / 8) * STEP]; };
    for (var i = 0; i < 40; i++) (function (i) {
      var p = P(i), stop = STOP.indexOf(i) >= 0, m = [p[0] + CW / 2, p[1] + CW / 2];
      W += T.g('w' + i, T.svg(T.box(p[0], p[1], CW, CW, 9, stop ? '#F3F6FB' : '#CFE8DF', 1.2) + (stop ? '<path d="M' + (m[0] - 8) + ' ' + m[1] + 'h16" stroke="#8496B8" stroke-width="3" stroke-linecap="round"/>' : T.tick(m[0], m[1], 9)))
        + (i === ONE || MORE.indexOf(i) >= 0 ? T.g('x' + i, T.svg(T.box(p[0], p[1], CW, CW, 9, '#F6D5CB', 1.2) + T.cross(m[0], m[1], 9))) : ''), m[0], m[1]);
    })(i);
    return T.top('h1', '36', 'of 40 are green') + T.top('h2', '3', 'green runs are wrong', T.CLAY) + T.top('h3', '36', 'of 40, with limits') + W
      + SEE.map(function (q, i) { var v = L0 + i * RP, bad = i === 3; return T.svg(T.dash(x + 2, v + 2, w - 4, RH - 4, 10)) + T.bar('s' + i, x, v, w, RH, q, { fill: bad ? '#F6D5CB' : '#F3F6FB', z: 24, b: bad ? 1 : 0 }) + (bad ? T.g('sn', T.row(x + w - 160, v, RH, 'No check', 23, { c: T.CLAY, b: 1, w: 142, al: 'right' })) + T.bar('lim', x, v, w, RH, 'Not checked: sentences', { fill: T.BLUE, c: '#fff', z: 23.5, b: 1 }) : T.g('st' + i, T.svg(T.tick(x + w - 32, v + RH / 2, 13)))); }).join('');
  };
  // ---- the window: the test run in the terminal, and the letter of one green run (the case of step 8)
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, v = y + 172;
    return T.cmd('a0', x, y, '$ python -m w15.d6_ship') + T.cmd('a1', x, y + 36, '40 runs', { c: T.dark.dim }) + T.did('a2', x, y + 72, '36 of 40 solved', { ok: 1 })
      + T.did('a3', x, y + 130, 'Run C-16: solved', { ok: 1 })
      + T.g('a4', T.svg(T.box(x, v, w, 78, 11, '#2C3444', 0)) + T.g('lb', T.svg(T.box(x, v, w, 78, 11, '#4A2B2B', 0))) + T.t(x + 16, v + 9, 'The letter of this run', 20.5, { c: '#D9E1F0' }) + T.g('l0', T.t(x + 16, v + 38, 'We propose a dispute', 24, { b: 2, c: '#fff' })) + T.g('l1', T.t(x + 16, v + 38, 'We propose a dispute', 24, { b: 2, c: T.dark.bad })))
      + T.did('a5', x, y + 266, 'Nobody asked for it', { bad: 1 }) + T.did('a6', x, y + 302, 'Reason: account closed') + T.did('a7', x, y + 338, 'Right: add an account', { ok: 1 })
      + T.card2('a8', x, y + 392, w, 'Read by a person', '2 more are wrong', 'bad') + T.cmd('a9', x, y + 488, 'errors: 0', { c: T.dark.dim });
  };
  sc = k.scr({ id: 'h1', pair: 'mia-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Mia, developer', sad: [3, '@nobody'], three: [3, '@app'], off: [6, '@ship'], ray: [1, 0], x: 428, wide: 338, panelWidth: 356, shift: { x: 90 }, body: body, panel: panel });
  [['a1', 1, '@forty'], ['a2', 1, '@thirty'], ['a3', 2, '@one'], ['a4', 2, '@letter'], ['a5', 3, '@nobody'], ['a6', 3, '@closed'], ['a7', 3, '@needs'], ['a8', 5, '@two'], ['a9', 5, '@no']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  sc.fade('lb', 0, [[3, '@nobody', 1]]); sc.play('l0', {}, [[3, '@nobody', { o: 0 }, 120]]); sc.play('l1', { o: 0 }, [[3, '@nobody', { o: 1 }, 200, -120]]);
  var pop = function (i, b, w, lead) { sc.play('w' + i, {}, [[b, w, { s: 1.16 }, 200, lead], [b, w, { s: 1 }, 260, lead - 200]]); sc.play('x' + i, { o: 0 }, [[b, w, { o: 1 }, 160, lead]]); };
  pop(ONE, 4, '@see', 0); pop(MORE[0], 5, '@two', 0); pop(MORE[1], 5, '@two', -420);
  ['@fields', '@dates', '@amounts', '@not'].forEach(function (q, i) { sc.play('s' + i, { in: 1 }, [[4, q, {}, 300]].concat(i === 3 ? [[6, '@cannot', { o: 0 }, 160]] : [])); sc.play(i === 3 ? 'sn' : 'st' + i, { o: 0 }, [[4, q, { o: 1 }, 240, -240]].concat(i === 3 ? [[6, '@cannot', { o: 0 }, 160]] : [])); });
  sc.play('lim', { o: 0 }, [[6, '@cannot', { o: 1 }, 300, -160]]);
  sc.play('h1', {}, [[5, '@wrong', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@wrong', { o: 1 }, 240, -180], [6, '@number', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@number', { o: 1 }, 240, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Ship with', 'its limits'], ['A number, and what', 'this number cannot see'], { on: 6, wait: '@ship+800' }, '@number', 104) + t.promise(92, 462, [['Read the runs', '@read'], ['Lock a check', '@lock'], ['Write down the limits', '@write']], 7) };
  };
})();

/* Step 1, the opening in three parts: a customer at the post office, the phone with her message in the wrong queue, and behind the scene the test of the prompt: an open envelope, and out of it comes the sheet with twenty green tests. The letter of the next customer lands in the wrong queue below it.
   At the title the open envelope becomes the first of three: open, with a window, and closed with a seal. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, SETS = [['Repair set', 'Read each failure'], ['Choice set', 'See only the score'], ['Sealed set', 'Open it one time']];
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, cx = x + w / 2, ny = 516, nh = 160, EY = 396, EH = 104, Z = .86, y2 = 334, y3 = 506;
    var tiles = function (tick, from, to) { return d.many((to || 20) - (from || 0), function (q) { var i = q + (from || 0), a = x + 50 + (i % 5) * 84 * Z, b = 150 + Math.floor(i / 5) * 68 * Z; return T.box(a, b, 74 * Z, 58 * Z, 5, tick ? '#CFE8DF' : d.c.blue, 1.2) + (tick ? T.tick(a + 37 * Z, b + 29 * Z, 13) : ''); }); };
    var name = function (i, y) { return T.t(x + 22, y, SETS[i][0], 28, { b: 2 }) + T.t(x + 22, y + 40, SETS[i][1], 22, { c: T.MUT }); };
    return T.top('hh', '', 'The test of the prompt') + T.top('h0', '20', 'of 20 tests passed') + T.top('h1', '', 'It learned the test', T.CLAY) + T.top('h2', '', 'Three sets of messages')
      // the open envelope: its flap behind the sheet, the sheet, the pocket in front of it
      + T.g('s0f', T.svg(d.shape('M' + x + ' ' + EY + 'l46-58a8 8 0 0 1 6-3h' + (w - 104) + 'a8 8 0 0 1 6 3l46 58Z', d.c.mid, 1.6) + d.line('M' + (x + 26) + ' ' + (EY - 14) + 'l34-42h' + (w - 120) + 'l34 42', '#fff', 2.4)))
      + T.g('gr', T.svg(T.box(x + 34, 134, w - 68, 320, 2, '#fff', 1.6) + tiles()) + [0, 1, 2, 3].map(function (i) { return T.g('t' + i, T.svg(tiles(1, i * 5, i * 5 + 5))); }).join(''), x + 34, 134)
      + T.g('s0', T.svg(T.box(x, EY, w, EH, 4, d.c.blue, 1.8)) + T.g('s0a', T.row(x, EY, EH, '20 messages', 28, { b: 1, w: w, al: 'center' })) + T.g('s0b', name(0, EY + 16)))
      // the second envelope has a window, the third one a seal
      + T.g('s1', T.svg(T.box(x, y2, w, 156, 4, d.c.blue, 1.8) + T.box(x + 250, y2 + 34, 178, 88, 10, '#fff', 1.6) + T.box(x + 268, y2 + 88, 142, 14, 7, d.c.pale, 1.2) + T.box(x + 268, y2 + 88, 106, 14, 7, T.BLUE, 1.2)) + T.t(x + 268, y2 + 46, 'Score', 23, { b: 1 }) + name(1, y2 + 42))
      + T.g('s2', T.svg(T.box(x, y3, w, 170, 4, d.c.blue, 1.8) + d.shape('M' + x + ' ' + (y3 + 4) + 'a4 4 0 0 1 4-4h' + (w - 8) + 'a4 4 0 0 1 4 4L' + (cx + 10) + ' ' + (y3 + 90) + 'a14 14 0 0 1-20 0Z', d.c.mid, 1.6)) + T.t(x + 22, y3 + 84, SETS[2][0], 28, { b: 2 }) + T.t(x + 22, y3 + 124, SETS[2][1], 22, { c: T.MUT }))
      + T.g('sl', T.svg(d.disc(cx, y3 + 84, 37, T.BLUE, 1.8) + d.disc(cx, y3 + 84, 29, 'none', 1.4, '#9DB8E6') + d.line('M' + (cx - 8) + ' ' + (y3 + 81) + 'v-6a8 8 0 0 1 16 0v6', '#fff', 3) + T.box(cx - 13, y3 + 80, 26, 20, 4, '#fff', 0)), cx, y3 + 84)
      // the letter of the next customer
      + T.g('em', T.svg(T.dash(x, ny, w, nh, 4)) + T.g('et', T.row(x + 80, ny, nh, 'The next customer?', 25, { c: T.MUT, w: w - 160, al: 'center' })))
      + T.g('nx', T.svg(d.sheet(x, ny, w, nh, '#fff', 26)) + T.t(x + 22, ny + 14, 'The next customer', 22, { c: T.MUT }) + T.t(x + 22, ny + 45, 'Overcharged for water', 29, { b: 1 }))
      + T.g('no', T.svg(T.box(x + 1, ny + 98, w - 2, 61, 0, '#F6D5CB', 0) + d.line('M' + x + ' ' + (ny + 98) + 'h' + w, 0, 1.4) + T.cross(x + w - 38, ny + 129, 15)) + T.row(x + 22, ny + 98, 62, 'Wrong queue: Other', 25, { b: 1, c: T.CLAY }));
  };
  sc = k.scr({ id: 'e1', open: 1, pair: 'cu11-post', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@other'], three: [3, '@zoe'], off: [5, '@need'], cue: { want: ['Team for disputes', [1, '@team']], got: ['Other things', [2, '@other']] }, panel: panel,
    chat: [{ me: ['I think I was', 'overcharged', 'for water.'], on: [1, '@think'] }, { from: 'AI model', it: ['Your message goes', 'to the queue', '“Other”.'], think: [1, '@work'], on: [2, '@puts'] }, { bad: 'Wrong queue', on: [2, '@other'] }] });
  sc.play('gr', {}, [[5, '@experiment', { x: 206, y: 14, s: .5 }, 800, 500]]); ['s0', 's0f'].forEach(function (q) { sc.play(q, {}, [[5, '@experiment', { y: -182 }, 800, 500]]); }); sc.play('s0a', {}, [[3, '@all', { o: 1 }, 10], [5, '@need', { o: 0 }, 240]]); sc.play('s0b', { o: 0 }, [[5, '@experiment', { o: 1 }, 300, -200]]);
  sc.play('nx', { in: 1 }, [[4, '@next', {}, 320], [5, '@need', { o: 0 }, 260]]); sc.play('no', { in: 1 }, [[4, '@wrong', {}, 320], [5, '@need', { o: 0 }, 260]]);
  sc.play('s1', { in: 1 }, [[5, '@experiment', {}, 360, -500]]); sc.play('s2', { in: 1 }, [[5, '@sealed', {}, 320, 200]]); sc.play('sl', { s: 1.5, o: 0 }, [[5, '@sealed', { s: 1, o: 1 }, 260, -240]]);
  sc.play('hh', {}, [[3, '@all', { o: 0 }, 160, 120]]); [0, 1, 2, 3].forEach(function (i) { sc.fade('t' + i, 0, [[3, '@tested', 1, 260, 100 - i * 420]]); });
  sc.play('em', {}, [[4, '@next', { o: 0 }, 10, -330]]); sc.fade('et', 1, [[4, '@next', 0, 160, 160]]);
  sc.play('h0', { o: 0 }, [[3, '@all', { o: 1 }, 260, -60], [5, '@learned', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@learned', { o: 1 }, 260, -170], [5, '@need', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@experiment', { o: 1 }, 300, -170]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Prompt', 'experiments'], ['With a test that the prompt', 'never saw'], { on: 5, wait: '@need+800' }, '@sealed', 104) + t.promise(92, 462, [['Which messages can judge', '@judge'], ['When to stop', '@stop'], ['How to go back', '@back']], 6) };
  };
})();

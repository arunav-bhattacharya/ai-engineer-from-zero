/* Step 1, the opening in three parts: Helen at her desk, the window with the help bot, and behind the scene a cutting table with the help page on it. The script is the head of the cutter: it cuts the page into three pieces. The second cut goes through a sentence: the piece with the warning falls off the table, and only the lower piece goes to the bot.
   At the title the warning goes back to its place, the good piece gets a header, and a test proves it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, GAP = 14, HA = 78, HB = 112, HC = 118, sc;
  // the page: piece A (its name), B (ends with the warning), C (begins with the command). The heights without the gaps
  var YB = HA, YC = HA + HB, FALL = 294;
  var panel = function (B, T) {
    var d = T.d, x = B.x + 34, w = 284, ty = B.y + 92, y = ty + 52, lay = function (id, s) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + T.svg(s) + '</div>'; }, bx = function (v, h, c) { return T.box(x, y + v, w, h, 1.5, c, 1.4); };
    var grey = function (v, q) { return q.map(function (l, i) { return T.box(x + 16, y + v + i * 20, l, 7, 3.5, '#C9D5E8', 0); }).join(''); }, say = function (v, s) { return T.row(x + 15, y + v, 40, s, 20.5, { b: 1 }); };
    return T.top('h1', '', 'The help page') + T.top('h2', '3', 'pieces') + T.top('h3', '', 'The warning is lost', T.CLAY) + T.top('h5', '3', 'chunks') + T.top('h4', '', 'One good piece')
      // the table: a mat with a fine grid, a scale at its left edge, and a rail at each side for the bridge of the cutter
      + T.svg(T.box(B.x + 4, ty, B.w - 8, 404, 8, d.c.blue, 1.8) + d.many(9, function (i) { return d.line('M' + (x - 2) + ' ' + (ty + 30 + i * 43) + 'h' + (w + 4), '#C2D1EA', 1); }) + d.many(7, function (i) { return d.line('M' + (x + 24 + i * 40) + ' ' + (ty + 10) + 'v384', '#C2D1EA', 1); }) + T.box(B.x + 10, ty + 10, 8, 384, 2, '#fff', 1.1) + T.box(B.x + B.w - 17, ty + 10, 8, 384, 2, '#fff', 1.1) + d.ruler(B.x + 20, ty + 52, 336, { up: 1, gap: 8 }))
      + lay('pg', d.sheet(x, y, w, HA + HB + HC, '#fff', 24)) + lay('bc', T.box(x, y + YB + GAP, w, HB + HC, 1.5, d.c.green, 1.4))
      + T.g('c', lay('c0', bx(YC, HC, '#fff')) + lay('c1', bx(YC, HC, '#C6D9F6')) + say(YC + 12, 'then restart the program.') + T.svg(grey(YC + 68, [250, 190])))
      + T.g('a', lay('a0', d.sheet(x, y, w, HA, '#fff', 24)) + T.row(x + 16, y, HA, 'Payments stop', 27, { b: 2 }))
      + T.g('b', lay('b0', bx(YB, HB, '#fff')) + lay('b1', bx(YB, HB, d.c.clay)) + lay('bg', grey(YB + 24, [256, 200])) + say(YB + HB - 50, 'First stop the import,') + lay('jn', T.box(x + 1, y + YC - 2, w - 2, 4, 0, '#fff', 0)), x + w / 2, y + YB + HB / 2)
      + T.bar('hd', x + 10, y + YB + 12, w - 20, 44, 'Payments stop', { fill: T.BLUE, c: '#fff', b: 1, z: 22, r: 4 })
      + T.bar('s', x + 4, y + YC + GAP * 2 + 12, w - 8, 40, 'then restart the program.', { fill: T.BLUE, c: '#fff', b: 1, z: 20.5, r: 4 })
      // the bridge with the head of the cutter. The blade is the point below the head
      + T.g('gn', T.svg(T.box(B.x - 2, ty + 12, 32, 28, 4, d.c.mid, 1.4) + T.box(B.x + B.w - 30, ty + 12, 32, 28, 4, d.c.mid, 1.4) + T.box(B.x + 12, ty + 18, B.w - 24, 16, 2, '#fff', 1.4) + d.line('M' + (B.x + 30) + ' ' + (ty + 26) + 'h' + (B.w - 60), '#9DB8E6', 1.4))
        + T.g('k', T.svg(d.shape('M' + (x + 38) + ' ' + (ty + 42) + 'h12v3l-6 6l-6-6z', '#fff', 1.3) + T.box(x, ty + 6, 88, 38, 5, d.c.mid, 1.4)) + T.g('kt', T.svg(T.box(x, ty + 6, 88, 38, 5, T.BLUE, 1.4)) + T.row(x, ty + 6, 38, 'Script', 21, { c: '#fff', b: 1, w: 88, al: 'center' }))))
      + T.g('t', T.svg(T.box(x - 34 + 4, y + 372, B.w - 8, 112, 8, d.c.green, 1.4) + T.tick(x + 2, y + 450, 13)) + T.row(x - 14, y + 382, 36, 'Test: can I restart?', 22, { c: T.MUT }) + T.row(x + 26, y + 430, 40, 'First stop the import.', 22.5, { b: 1 }));
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'helen-office', clean: 1, title: 'Help bot', tag: 'Helen, developer', sad: [5, '@customers'], three: [0], off: [6, '@chunks'], cue: { want: ['Stop the import first', [3, '@warning']], got: ['Restart at once', [4, '@restart']] }, x: 408, wide: 300, panelWidth: 340, shift: { x: 64 }, ray: [1, '@night'], panel: panel,
    chat: [{ from: 'Alarm at night', it: ['All payments stop.'], on: [1, '@night'] }, { me: ['Can I restart', 'the program?'], on: [1, '@can'] }, { from: 'Help bot', it: ['Yes, restart', 'the program.'], think: [4, '@model'], on: [4, '@yes'] }, { bad: 'Paid two times', on: [5, '@two'] }, { ok: 'No error in the log', on: [5, '@times+400'] }] });
  var W = 200, NO = { o: 0 }, AT = 26;      // AT = from the rest of the bridge to the upper edge of the page
  sc.play('h1', {}, [[2, '@cuts', NO, 200]]); sc.play('h2', NO, [[2, '@pieces', { o: 1 }, 300, 100], [3, '@falls', NO, 200]]); sc.play('h3', NO, [[3, '@falls', { o: 1 }, 300, -250], [6, '@these', NO, 200]]); sc.play('h5', NO, [[6, '@chunks', { o: 1 }, 300], [7, '@where', NO, 200, 200]]); sc.play('h4', NO, [[7, '@where', { o: 1 }, 300, -50]]);
  // the bridge goes to the first line, the head cuts; then the second line, and the head cuts on its way back
  sc.play('kt', NO, [[2, '@script', { o: 1 }, 200, 100]]);
  sc.play('gn', {}, [[2, '@cuts', { y: AT + YB }, 300, 480], [2, '@cuts', { y: AT + YC + GAP * 1.5 }, 240, -280], [2, '@cuts', { y: 0 }, 420, -1000]]);
  sc.play('k', {}, [[2, '@cuts', { x: W }, 420, 160], [2, '@cuts', { x: 0 }, 420, -540]]);
  sc.fade('pg', 1, [[2, '@cuts', 0, 200]]); ['a0', 'b0', 'c0'].forEach(function (q) { sc.fade(q, 0, [[2, '@cuts', 1, 200, 50]].concat(q === 'a0' ? [] : [[7, '@cut', 0, 320, -100]])); });
  sc.fade('jn', 1, [[2, '@cuts', 0, 80, -560]]);      // no line between the two pieces before the second cut
  // the pieces go apart, then B falls off the table
  sc.play('a', {}, [[6, '@these', { y: -5 }, 160], [6, '@these', { y: 0 }, 200]]);
  sc.play('b', {}, [[2, '@cuts', { y: GAP }, 240, -260], [3, '@falls', { y: FALL + 8 }, 560], [3, '@falls', { y: FALL }, 160], [7, '@where', { y: GAP }, 640, 300]]);
  sc.play('c', {}, [[2, '@cuts', { y: GAP }, 240, -260], [2, '@cuts', { y: GAP * 2 }, 260, -960], [7, '@cut', { y: GAP }, 420, 100]]);
  sc.fade('b1', 0, [[3, '@falls', 1, 320, -500], [6, '@these', 0, 320]]); sc.fade('bc', 0, [[7, '@cut', 1, 320, -100]]); sc.fade('c1', 0, [[4, '@gets', 1, 300], [7, '@cut', 0, 320, -100]]);
  sc.play('s', NO, [[4, '@lower', { o: 1 }, 160, 100], [4, '@lower', { x: 392, y: -56, s: .8 }, 760], [4, '@writes', { x: 392, y: -56, o: 0 }, 160]]);
  sc.play('hd', { y: GAP - 26, o: 0 }, [[7, '@write', { y: GAP, o: 1 }, 380, 200]]); sc.fade('bg', 1, [[7, '@write', 0, 240, -300]]);
  sc.play('t', { in: 1 }, [[7, '@test', {}, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Chunking'], ['Cut long pages into small pieces,', 'so that a search can find them'], { on: 6, wait: '@chunks+750' }, '@cut', 104) + t.promise(92, 400, [['Where to cut', '@where'], ['What to write on each piece', '@write'], ['How to test a piece', '@test']], 7) };
  };
})();

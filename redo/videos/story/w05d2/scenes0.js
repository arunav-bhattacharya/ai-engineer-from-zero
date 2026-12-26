/* Step 1, the opening in three parts: Helen at her desk, the window with the help bot, and behind the scene the help page. A script cuts the page into three pieces. The second cut goes through a sentence: the piece with the warning falls down, and only the lower piece goes to the bot.
   At the title the warning goes back to its place, the good piece gets a header, and a test proves it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, GAP = 14, HA = 84, HB = 138, HC = 124, sc;
  // the page: piece A (its name), B (ends with the warning), C (begins with the command). The heights without the gaps
  var YB = HA, YC = HA + HB, FLOOR = 354;
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 124, lay = function (id, s) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + s + '</div>'; }, bx = function (v, h, c) { return T.svg(T.box(x, y + v, w, h, 12, c, 1.3)); };
    var grey = function (v, q) { return T.svg(q.map(function (l, i) { return T.box(x + 18, y + v + i * 20, l, 8, 4, '#C9D5E8', 0); }).join('')); }, say = function (v, s) { return T.row(x + 16, y + v, 40, s, 22.5, { b: 1 }); };
    var cut = function (id, v) { return T.g(id, T.svg('<path d="M' + (x - 8) + ' ' + (y + v) + 'H' + (x + w + 8) + '" stroke="' + T.BLUE + '" stroke-width="3" stroke-dasharray="9 7"/>')); };
    return T.top('h1', '', 'The help page') + T.top('h2', '3', 'pieces') + T.top('h3', '', 'The warning is lost', T.CLAY) + T.top('h4', '', 'One good piece')
      + lay('pg', bx(0, HA + HB + HC, '#F3F6FB'))
      + T.g('c', lay('c0', bx(YC, HC, '#F3F6FB')) + lay('c1', bx(YC, HC, '#C6D9F6')) + lay('c2', bx(YC, HC, '#CFE8DF')) + say(YC + 14, 'then restart the program.') + grey(YC + 74, [250, 190]))
      + T.g('a', lay('a0', bx(0, HA, '#F3F6FB')) + T.row(x + 18, y, HA, 'Payments stop', 28, { b: 2 }))
      + T.g('b', lay('b0', bx(YB, HB, '#F3F6FB')) + lay('b1', bx(YB, HB, '#F6D5CB')) + lay('b2', bx(YB, HB, '#CFE8DF')) + lay('bg', grey(YB + 24, [262, 206])) + say(YB + HB - 54, 'First stop the import,'), x + w / 2, y + YB + HB / 2)
      + T.bar('hd', x + 12, y + YB + 14, w - 24, 48, 'Payments stop', { fill: T.BLUE, c: '#fff', b: 1, z: 23 })
      + cut('l1', YB) + cut('l2', YC) + T.bar('k', x - 8, y + YB - 18, 86, 36, 'Script', { fill: T.BLUE, c: '#fff', b: 1, mid: 1, z: 21, r: 10 })
      + T.bar('s', x + 12, y + YC + GAP * 2 + 14, w - 24, 40, 'then restart the program.', { fill: T.BLUE, c: '#fff', b: 1, z: 22 })
      + T.g('t', T.svg(T.box(x, y + 372, w, 116, 12, '#CFE8DF', 1.3) + T.tick(x + 30, y + 453, 13)) + T.row(x + 16, y + 384, 36, 'Test: can I restart?', 22, { c: T.MUT }) + T.row(x + 54, y + 433, 40, 'First stop the import.', 22.5, { b: 1 }));
  };
  sc = k.scr({ id: 'c1', pair: 'helen-office', clean: 1, title: 'Help bot', tag: 'Helen, developer', sad: [5, '@customers'], three: [0], off: [6, '@chunks'], x: 408, wide: 300, panelWidth: 340, shift: { x: 64 }, ray: [1, '@night'], panel: panel,
    chat: [{ from: 'Alarm at night', it: ['All payments stop.'], on: [1, '@night'] }, { me: ['Can I restart', 'the program?'], on: [1, '@can'] }, { from: 'Help bot', it: ['Yes, restart', 'the program.'], think: [4, '@model'], on: [4, '@yes'] }, { bad: 'Paid two times', on: [5, '@two'] }, { ok: 'No error in the log', on: [5, '@no'] }] });
  var W = 308 - 86 + 16, NO = { o: 0 };
  sc.play('h1', {}, [[2, '@cuts', NO, 200]]); sc.play('h2', NO, [[2, '@pieces', { o: 1 }, 300, 100], [3, '@falls', NO, 200]]); sc.play('h3', NO, [[3, '@falls', { o: 1 }, 300, -250], [7, '@where', NO, 200, 200]]); sc.play('h4', NO, [[7, '@where', { o: 1 }, 300, -50]]);
  // the script goes along both lines, and each line is a cut
  sc.play('k', NO, [[2, '@script', { o: 1 }, 200, 200], [2, '@cuts', { x: W }, 520, 200], [2, '@cuts', { y: HB + GAP }, 260], [2, '@cuts', { x: 0 }, 520], [2, '@pieces', { x: 0, o: 0 }, 200, -500]]);
  sc.play('l1', NO, [[2, '@cuts', { o: 1 }, 300, 100], [2, '@pieces', NO, 200, -100]]); sc.play('l2', NO, [[2, '@into', { o: 1 }, 300, -200], [2, '@search', NO, 200]]);
  sc.fade('pg', 1, [[2, '@cuts', 0, 200]]); ['a0', 'b0', 'c0'].forEach(function (q) { sc.fade(q, 0, [[2, '@cuts', 1, 200, 50]]); });
  // the pieces go apart, then B falls
  sc.play('a', {}, [[6, '@these', { y: -5 }, 160], [6, '@these', { y: 0 }, 200]]);
  sc.play('b', {}, [[2, '@into', { y: GAP }, 320], [3, '@falls', { y: GAP + 14, r: 4 }, 260, 150], [3, '@falls', { y: FLOOR - YB, r: -3 }, 520], [3, '@falls', { y: FLOOR - YB, r: 0 }, 160], [7, '@where', { y: GAP }, 640, 300]]);
  sc.play('c', {}, [[2, '@into', { y: GAP }, 320], [2, '@pieces', { y: GAP * 2 }, 320, -350], [7, '@cut', { y: GAP }, 420, 100]]);
  sc.fade('b1', 0, [[3, '@falls', 1, 320, -500], [7, '@where', 0, 320, -100]]); sc.fade('b2', 0, [[7, '@cut', 1, 320, -100]]); sc.fade('c2', 0, [[7, '@cut', 1, 320, -100]]); sc.fade('c1', 0, [[4, '@gets', 1, 300]]);
  sc.play('s', NO, [[4, '@lower', { o: 1 }, 160, 100], [4, '@lower', { x: 392, y: -56, s: .8 }, 760], [4, '@writes', { x: 392, y: -56, o: 0 }, 160]]);
  sc.play('hd', { y: GAP - 26, o: 0 }, [[7, '@write', { y: GAP, o: 1 }, 380, 200]]); sc.fade('bg', 1, [[7, '@write', 0, 240, -300]]);
  sc.play('t', { in: 1 }, [[7, '@test', {}, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Chunking'], ['Cut long pages into small pieces,', 'so that a search can find them'], { on: 6, wait: '@chunks+300' }, '@cut', 104) + t.promise(92, 400, [['Where to cut', '@where'], ['What to write on each piece', '@write'], ['How to test a piece', '@test']], 7) };
  };
})();

/* Step 1, the opening in three parts: Sam at his desk in the evening, the window with the test of his help bot, and behind the scene the search index: five tickets, each a row of bars, and the memory of the server. The five rows are much higher than the memory. With less detail they fit,
   but now two rows look the same, and the search takes the wrong one. At the title the two come out again in full detail, and the right one gets the tick. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, J = [0, 1, 2, 3, 4], BH = 80, BP = 88, SH = 32, SP = 37, END = 616, WRONG = 1, RIGHT = 3;
  var FINE = [[5, 3, 6, 2, 4, 7, 3, 5, 2, 6, 4, 3], [7, 6, 7, 6, 2, 1, 2, 1, 6, 5, 7, 6], [2, 3, 1, 2, 6, 7, 7, 6, 5, 6, 7, 5], [5, 7, 6, 7, 1, 3, 2, 2, 7, 6, 5, 7], [3, 2, 1, 2, 7, 6, 6, 7, 2, 1, 3, 2]], COARSE = [[1, 0, 1], [1, 0, 1], [0, 1, 1], [1, 0, 1], [0, 1, 0]]; COARSE[0] = [1, 1, 0];
  var BY = function (i) { return END - (5 - i) * BP + 4; }, SY = function (i) { return END - (5 - i) * SP + 1; };
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, two = function (id, v, a, c, f, cl) { return T.g(id, T.svg(T.box(x, v, w, 70, 13, f, 1.2)) + T.t(x + 18, v + 9, a, 21, { c: T.MUT }) + T.t(x + 18, v + 34, c, 24, { b: 1, c: cl })); };
    return two('w0', y, 'To search', '10 million old texts', '#F3F6FB') + two('t0', y, 'The help bot', 'Answers questions', '#CFE8DF') + two('t1', y + 80, 'It searches', 'Old support tickets', '#F3F6FB') + two('w1', y + 80, 'The index needs', '39 GB of memory', '#F3F6FB') + two('w2', y + 80, 'The index needs', 'More than the server has', '#F6D5CB', T.CLAY) + two('w3', y + 80, 'The index', 'It fits, and it is fast', '#CFE8DF')
      + T.g('q', T.svg(T.box(x + w - 230, y + 172, 230, 78, 20, T.BLUE, 0)) + T.t(x + w - 212, y + 183, 'Why did I pay<br>two times?', 23, { c: '#fff', lh: 1.22 }), x + w, y + 250)
      + T.g('wt', T.svg(T.box(x, y + 270, 236, 50, 20, '#E8EDF5', 0)) + T.row(x + 18, y + 270, 50, 'I search the texts.', 23))
      + T.g('a', T.svg(T.box(x, y + 270, 236, 50, 20, '#E8EDF5', 0)) + T.row(x + 18, y + 270, 50, 'You paid one time.', 23)) + T.g('bad', T.svg(T.cross(x + 14, y + 350, 13)) + T.row(x + 38, y + 334, 32, 'Wrong', 23, { b: 1, c: T.CLAY }))
      + T.g('log', T.svg(T.box(x, y + 396, w, 70, 13, '#F3F6FB', 1.2)) + T.t(x + 18, y + 405, 'Log of the bot', 21, { c: T.MUT }) + T.t(x + 18, y + 430, 'No error', 24, { b: 1 }));
  };
  var panel = function (B, T) {
    var x = B.x + 28, w = B.w - 56, mem = 184, bars = function (i, v, h, list, c, th) { var x0 = x + 122, ww = w - 136, n = list.length, q = ''; list.forEach(function (a, j) { var X = x0 + (j + .5) * ww / n; q += 'M' + X.toFixed(1) + ' ' + (v + h - 8) + 'v' + (-(h - 16) * a).toFixed(1); }); return '<path d="' + q + '" stroke="' + c + '" stroke-width="' + th + '" fill="none"/>'; };
    var big = function (id, i, f) { return T.g(id, T.svg(T.box(x, BY(i), w, BH, 11, f, 1.3) + bars(i, BY(i), BH, FINE[i].map(function (a) { return a / 7; }), T.BLUE, 7)) + T.row(x + 16, BY(i), BH, 'Ticket ' + (i + 1), 22, { b: 1 })); };
    var small = function (i) { var b = function (f) { return T.svg(T.box(x + 8, SY(i), w - 16, SH, 8, f, 1.2) + bars(i, SY(i), SH, COARSE[i].map(function (a) { return a ? 1 : .22; }), T.BLUE, 30)); }; return T.g('s' + i, b('#F3F6FB') + (i === WRONG ? T.g('sr', b('#F6D5CB')) : '') + (i === RIGHT ? T.g('sg', b('#CFE8DF')) : '') + T.row(x + 24, SY(i), SH, 'Ticket ' + (i + 1), 20.5, { b: 1 })); };
    return T.top('h0', '', 'The search index') + T.top('h1', '39', 'GB is too much', T.CLAY) + T.top('h2', '', 'Less detail: it fits') + T.top('h3', '', 'Two look the same', T.CLAY) + T.top('h4', '', 'The second look')
      + T.svg(T.box(x - 12, END - mem - 8, w + 24, mem + 50, 14, '#DCE5F2', 1.4)) + T.row(x + 6, END + 6, 32, 'Server memory: 16 GB', 22, { b: 1 })
      + J.map(function (i) { return big('b' + i, i, '#F3F6FB'); }).join('') + J.map(small).join('')
      + T.g('hit', T.svg(T.box(x, 296, w, 106, 13, '#F6D5CB', 1.2) + T.cross(x + w - 28, 326, 13)) + T.t(x + 18, 310, 'The search takes', 22, { c: T.MUT }) + T.t(x + 18, 344, 'Ticket 2', 32, { b: 1, c: T.CLAY })) + T.g('mis', T.svg(T.box(x, 176, w, 106, 13, '#CFE8DF', 1.2)) + T.t(x + 18, 190, 'The right answer is in', 22, { c: T.MUT }) + T.t(x + 18, 224, 'Ticket 4', 32, { b: 1 }))
      + T.g('ex', T.svg(T.box(x, 190, w, 150, 13, '#F3F6FB', 1.2)) + T.t(x + 18, 206, 'Each number is stored<br>with less detail:<br>4 bytes, now 1 bit', 24, { lh: 1.4 }))
      + big('u0', WRONG, '#F3F6FB') + big('u1', RIGHT, '#CFE8DF') + T.g('tk', T.svg(T.tick(x + w + 3, 268, 14)));
  };
  sc = k.scr({ id: 'q1', pair: 'sam-office', clean: 1, title: 'Test of the help bot', tag: 'Sam, developer', sad: [5, '@wrong'], three: [0], off: [6, '@numbers'], ray: [1, '@sam'], x: 424, wide: 332, panelWidth: 350, shift: { x: 96 }, big: { x: 0 }, fade: 600, body: body, panel: panel });
  sc.play('w1', { in: 1 }, [[2, '@thirty', {}, 300, 200], [2, '@sixteen', { o: 0 }, 160, 0]]); sc.play('w2', { in: 1 }, [[2, '@sixteen', {}, 300, -160], [4, '@fits', { o: 0 }, 160, 200]]); sc.play('w3', { in: 1 }, [[4, '@fits', {}, 300]]);
  sc.play('t0', {}, [[1, '@ten', { o: 0 }, 160, 200]]); sc.play('t1', { in: 1 }, [[1, '@old', {}, 300], [2, '@thirty', { o: 0 }, 160, 300]]); sc.play('w0', { in: 1 }, [[1, '@ten', {}, 300, 0]]); sc.play('q', { in: 1 }, [[4, '@ticket', {}, 300, 300]]); sc.play('wt', { in: 1 }, [[4, '@answer', {}, 300, 0], [5, '@bot', { o: 0 }, 140, 100]]); sc.play('a', { in: 1 }, [[5, '@bot', {}, 300, -50]]); sc.play('bad', { in: 1 }, [[5, '@wrong', {}, 300]]); sc.play('log', {}, [[5, '@no', { y: -7 }, 180], [5, '@no', { y: 0 }, 220]]);
  J.forEach(function (i) {
    var a = -i * 150; sc.play('b' + i, {}, [[1, '@search', { y: -8 }, 180, a / 2], [1, '@search', { y: 0 }, 220, a / 2 - 180], [3, '@smaller', { y: SY(i) + SH / 2 - BY(i) - BH / 2, o: 0 }, 480, a]]); sc.play('s' + i, { o: 0 }, [[3, '@smaller', { o: 1 }, 240, a - 330]]);
  });
  sc.play('ex', { in: 1 }, [[3, '@stores', {}, 320], [4, '@ticket', { o: 0 }, 200, 400], [6, '@less', { o: 1 }, 300], [6, '@second', { o: 0 }, 180, 250]]);
  sc.play('mis', { in: 1 }, [[4, '@right', {}, 300], [6, '@numbers', { o: 0 }, 180]]); sc.play('hit', { in: 1 }, [[4, '@not', {}, 300], [6, '@numbers', { o: 0 }, 180]]); sc.fade('sg', 0, [[4, '@right', 1]]); sc.fade('sr', 0, [[4, '@not', 1], [6, '@second', 0]]);
  [WRONG, RIGHT].forEach(function (i, n) { sc.play('u' + n, { y: SY(i) + SH / 2 - BY(i) - BH / 2, o: 0 }, [[6, '@second', { o: 1 }, 160, -n * 200], [6, '@second', { y: (n ? 266 : 172) - BY(i) }, 640, -n * 200 - 160]]); });
  sc.play('tk', { o: 0, s: .5 }, [[7, '@back', { o: 1, s: 1 }, 260]]);
  sc.play('h0', {}, [[2, '@thirty', { o: 0 }, 160, 200]]); sc.play('h1', { o: 0 }, [[2, '@thirty', { o: 1 }, 250], [3, '@smaller', { o: 0 }, 160, 200]]); sc.play('h2', { o: 0 }, [[3, '@smaller', { o: 1 }, 250], [4, '@not', { o: 0 }, 160, 200]]); sc.play('h3', { o: 0 }, [[4, '@not', { o: 1 }, 250], [6, '@numbers', { o: 0 }, 180]]); sc.play('h4', { o: 0 }, [[6, '@second', { o: 1 }, 300, 200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Quantization'], ['Store each number with less detail,', 'then look again with full detail'], { on: 6, wait: '@numbers+300' }, '@less', 92) + t.promise(92, 400, [['How to shrink an index', '@shrink'], ['What you lose', '@lose'], ['How to get it back', '@back']], 7) };
  };
})();

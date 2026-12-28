/* Step 1, the opening in three parts: Jack, the terminal with his script (the same command as in step 2), and behind the scene the server as a machine with a paper feeder. Its window is small: the last seven pages go in, the first 23 are cut off, and page one has the answer. At the title the cut stays, and at the words "stop a silent cut" the window is large enough: all 30 pages are read, and page one is green (the repair of step 13). */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the panel has the shape of its topic: a machine that is fed with paper. The pile of 30 pages stands in its feeder, the window shows how many pages go in, and the counter counts them
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, w = 380, sx = x + 52, sw = w - 104, y = B.y, wy = y + 402, my = y + 376, bot = y + 616;
    var strip = function (v, h, fill) { return T.box(sx, v, sw, h, 1.5, fill, 1.2); };
    var body = function (top, win) { return [x + 36, x + w - 86].map(function (q) { return T.box(q, bot - 2, 50, 16, 3, C.mid, 1.4); }).join('') + T.box(x, top, w, bot - top, 14, C.blue, 1.8) + T.box(x + 34, win, w - 68, wy + 136 - win, 6, '#fff', 1.6) + [[13, 14], [w - 13, 14], [13, bot - top - 14], [w - 13, bot - top - 14]].map(function (q) { return d.disc(x + q[0], top + q[1], 4.5, '#fff', 1.2) + d.line('M' + (x + q[0] - 2.6) + ' ' + (top + q[1]) + 'h5.2', 0, 1.1); }).join(''); };
    var count = function (id, q, c) { return T.g(id, T.row(x + w - 118, y + 556, 46, q, 32, { w: 84, al: 'center', b: 2, c: c })); };
    return T.top('h0', '', 'The server') + T.top('h1', '30', 'pages sent') + T.top('h2', '7', 'pages read', T.CLAY) + T.top('h3', '30', 'pages read', '#2F7D55')
      + T.g('small', T.svg([x + 28, x + w - 40].map(function (q) { return T.box(q, y + 96, 12, 270, 2, C.mid, 1.4); }).join('') + [[x + 26, x + 18], [x + w - 26, x + w - 18]].map(function (q) { return d.disc(q[0], my - 6, 12, '#fff', 1.6) + d.disc(q[0], my - 6, 3, C.ink, 0); }).join('') + body(my + 4, wy - 6)))
      + T.g('large', T.svg(body(y + 92, y + 106)))
      + T.svg(T.box(x + w - 118, y + 556, 84, 46, 5, C.ink, 0)) + T.t(x + 34, y + 553, 'The space<br>of the server', 21.5, { c: T.BLUE, b: 1, lh: 1.2 }) + count('n0', '0', '#fff') + count('n7', '7', '#F4B3A3') + count('n30', '30', '#A9E0BC')
      + d.many(7, function (i) { return T.g('q' + i, T.svg(strip(wy + 5 + i * 17.6, 13, '#fff')) + T.g('qb' + i, T.svg(strip(wy + 5 + i * 17.6, 13, '#9DB8E6'))) + T.g('qg' + i, T.svg(strip(wy + 5 + i * 17.6, 13, C.green)))); })
      + T.g('up', d.many(4, function (n) { return T.g('r' + n, T.svg(d.many(n < 2 ? 6 : 5, function (i) { return strip(y + 152 + ([0, 6, 12, 17][n] + i) * 9.4, 6.6, '#fff'); })) + T.g('rc' + n, T.svg(d.many(n < 2 ? 6 : 5, function (i) { return strip(y + 152 + ([0, 6, 12, 17][n] + i) * 9.4, 6.6, C.clay); }))) + T.g('rg' + n, T.svg(d.many(n < 2 ? 6 : 5, function (i) { return strip(y + 152 + ([0, 6, 12, 17][n] + i) * 9.4, 6.6, C.green); })))); })
        + T.g('p0', T.svg(d.sheet(sx, y + 102, sw, 44, '#fff', 12)) + T.g('c0', T.svg(d.sheet(sx, y + 102, sw, 44, C.clay, 12))) + T.g('g0', T.svg(d.sheet(sx, y + 102, sw, 44, C.green, 12))) + T.row(sx + 14, y + 102, 44, 'Page 1', 22, { b: 1 }) + T.row(sx + sw - 170, y + 102, 44, 'Late fee: $25', 21.5, { w: 150, al: 'right', b: 1 }), x + w / 2, y + 124)
        + T.g('off', T.svg(T.box(x + w / 2 - 104, y + 236, 208, 40, 6, C.red, 0)) + T.row(x + w / 2 - 104, y + 236, 40, '23 pages cut off', 22, { w: 208, al: 'center', b: 1, c: '#fff' }), x + w / 2, y + 256))
      + T.g('gate', T.svg(T.box(x + 44, my - 10, w - 88, 9, 2, C.red, 1.3)));
  };
  // the terminal: the command, what the script sends, and the answer. A row is 32 high
  var body = function (b, T) {
    var x = b.x, y = b.y, D = T.dark, sp = '&nbsp;&nbsp;', ln = function (id, v, a, c) { return T.g('t' + id, a.map(function (q, i) { return T.cmd('t' + id + i, x, y + v + i * 32, q, { c: c, z: 22 }); }).join('')); };
    return ln('c', 0, ['$ uv run python \\', '  ask_fees.py \\', '  fees.txt']) + ln('q', 116, ['question:', sp + 'What does a late', sp + 'payment cost?'], '#fff') + ln('n', 232, ['sends: 30 pages'], '#fff')
      + ln('w', 284, ['answer:'], D.dim) + ln('r', 316, [sp + 'The provided text', sp + 'does not contain any', sp + 'information …'], D.bad) + T.card2('tbad', x, y + 434, b.w, 'Exit code 0, no error', 'The answer is wrong', 'bad');
  };
  k.dir = '';      // this window is narrow: the arrow alone
  sc = k.scr({ id: 'a1', open: 1, pair: 'jack-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Jack, developer', sad: [5, '@wrong'], three: [0], off: [6, '@call'], cue: { want: ['The price on page 1', [2, '@page']], got: ['It finds no price', [5, '@price']] }, ray: [1, '@asks'], big: { x: 0 }, fade: 470, panel: panel, body: body });
  [['q', 1, '@asks'], ['n', 2, '@thirty'], ['w', 5, '@model'], ['r', 5, '@text'], ['bad', 5, '@wrong']].forEach(function (q) { sc.play('t' + q[0], { in: 1 }, [[q[1], q[2]]]); });
  sc.play('h0', {}, [[2, '@thirty', { o: 0 }, 200], [6, '@call', { o: 1 }, 300], [7, '@stop', { o: 0 }, 200, 200]]); sc.play('h1', { o: 0 }, [[2, '@thirty', { o: 1 }, 300, -200], [3, '@cuts', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[3, '@cuts', { o: 1 }, 300, -200], [6, '@call', { o: 0 }, 200, 100]]); sc.play('h3', { o: 0 }, [[7, '@stop', { o: 1 }, 300, -200]]);
  sc.play('small', {}, [[7, '@stop', { o: 0 }, 300]]); sc.play('large', { o: 0 }, [[7, '@stop', { o: 1 }, 300]]); sc.play('up', {}, [[7, '@stop', { y: 34 }, 1300]]);
  // the last page goes in first; page one lies on the top of the pile
  [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { sc.play('q' + i, { y: -40, o: 0 }, [[2, '@sends', { y: 0, o: 1 }, 300, -(6 - i) * 110]]); sc.fade('qb' + i, 0, [[3, '@part', 1, 240, -(6 - i) * 70]]); });
  [0, 1, 2, 3].forEach(function (i) { sc.play('r' + i, { y: -40, o: 0 }, [[2, '@sends', { y: 0, o: 1 }, 300, -780 - (3 - i) * 170]]); sc.fade('rc' + i, 0, [[3, '@cuts', 1, 300, -300], [7, '@stop', 0, 300]]); });
  sc.play('p0', { y: -30, o: 0 }, [[2, '@sends', { y: 0, o: 1 }, 380, -1480], [4, '@one', { s: 1.06 }, 200], [4, '@one', { s: 1 }, 300, -240]]); sc.fade('c0', 0, [[3, '@cuts', 1, 300, -300], [7, '@stop', 0, 300]]); sc.fade('g0', 0, [[7, '@stop', 1, 300]]);
  sc.play('gate', { x: -120, o: 0 }, [[3, '@cuts', { x: 0, o: 1 }, 260], [7, '@stop', { o: 0 }, 200]]); sc.play('off', { s: .8, o: 0 }, [[3, '@cuts', { s: 1, o: 1 }, 260, -420], [7, '@stop', { o: 0 }, 200]]);
  sc.play('n0', {}, [[3, '@part', { o: 0 }, 160]]); sc.play('n7', { o: 0 }, [[3, '@part', { o: 1 }, 200, -160], [7, '@stop', { o: 0 }, 160]]); sc.play('n30', { o: 0 }, [[7, '@stop', { o: 1 }, 200, -160]]);
  [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { sc.fade('qg' + i, 0, [[7, '@stop', 1, 300, -300]]); }); [0, 1, 2, 3].forEach(function (i) { sc.fade('rg' + i, 0, [[7, '@stop', 1, 300, -300]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Model call'], ['The model knows only', 'what arrives in the request'], { on: 6, wait: '@call+300' }, '@arrives', 104) + t.promise(92, 400, [['Make a call', '@make'], ['See what the model read', '@see'], ['Stop a silent cut', '@stop']], 7) };
  };
})();

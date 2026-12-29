/* Step 1, the opening in three parts: Kate at home in the evening, the window of her app, and behind the scene what the model reads. a roll of paper with the lines of the chat under a reading head. For each question the head begins at line 1 again, and strokes count it: twenty times read and paid.
   At the title, with a cache, the old lines are green, and the head reads only the new line. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, HT = [1, 2, 3, 4, 5, 6, 8], NQ = ['1', '2', '3', '4', '5', '6', '20'];
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, ask = [['Where is my tea?', 'It comes on Friday.'], ['Can I change it?', 'Yes, until Thursday.'], ['And the price?', 'It stays the same.']];
    return T.ttl('ti1', b, 'Chat of the tea shop') + T.ttl('ti2', b, 'Inbox') + ask.map(function (q, i) { var v = y + 4 + i * 126; return T.g('q' + i, T.svg(T.box(x + w - 208, v, 208, 48, 19, T.BLUE, 0)) + T.row(x + w - 208, v, 48, q[0], 22, { c: '#fff', w: 208, al: 'center' })) + T.g('a' + i, T.svg(T.box(x, v + 58, 226, 48, 19, '#E8EDF5', 0)) + T.row(x, v + 58, 48, q[1], 22, { w: 226, al: 'center' })); }).join('')
      + T.g('inv', T.svg(T.box(x, y + 4, w, 196, 13, '#F6D5CB', 1.3)) + T.t(x + 18, y + 18, 'Invoice of the month', 22, { c: T.MUT }) + T.t(x + 18, y + 46, '$400', 58, { b: 2, c: T.CLAY }) + T.row(x + 18, y + 128, 32, 'Your plan: $100', 23)) + T.g('four', T.row(x + 18, y + 160, 32, '4 times higher', 23, { b: 1, c: T.CLAY }))
      + T.g('wait', T.svg(T.box(x, y + 216, w, 140, 13, '#F3F6FB', 1.2)) + T.t(x + 18, y + 230, 'A customer', 22, { c: T.MUT }) + T.row(x + 18, y + 262, 34, 'I still wait for', 24) + T.row(x + 18, y + 296, 34, 'my answer …', 24));
  };
  // the panel is a reading machine: a roll of paper with the lines of the chat, and a reading head on two rods. For each question the head begins at line 1 again. The strokes at the right count how often it read line 1
  var ROW = function (i) { return i * 52 + (i > 5 ? 24 : 0); };
  var panel = function (B, T) {
    var d = T.d, x = B.x, y0 = B.y + 156, px = x + 20, pw = 230, rx = x + 282, end = y0 + ROW(6) + 62;
    var band = function (id, i, c) { return T.g(id + i, T.svg(T.box(px + 9, y0 + ROW(i), pw - 18, 44, 4, c, 1.2))); };
    var words = function (id, i, dark) { return T.g(id + i, T.svg(i ? T.box(px + 56, y0 + ROW(i) + 19, [0, 128, 104, 134, 92, 118, 126][i], 6, 3, dark ? '#fff' : '#8FA8D2', 0) : '') + T.row(px + 9, y0 + ROW(i), 44, NQ[i], 22, { b: 2, w: 40, al: 'center', c: dark ? '#fff' : 0 }) + (i ? '' : T.row(px + 46, y0, 44, 'Where is my tea?', 20.5, { c: dark ? '#fff' : 0 }))); };
    var mark = function (i) { var g = Math.floor(i / 5), X = rx + g % 2 * 38, Y = y0 + 1 + Math.floor(g / 2) * 42, q = i % 5; return T.g('y' + i, T.svg(q < 4 ? d.line('M' + (X + 4 + q * 7) + ' ' + Y + 'v30', d.c.red, 2.6) : d.line('M' + (X - 1) + ' ' + (Y + 24) + 'L' + (X + 30) + ' ' + (Y + 6), d.c.red, 2.6))); };
    return T.top('h0', '', 'The model reads') + T.top('h1', '20', 'times it read line 1', T.CLAY) + T.top('h2', '', 'Only the new line')
      + T.svg(d.line('M' + (x + 9) + ' ' + (B.y + 126) + 'V' + (end + 26) + 'M' + (x + 261) + ' ' + (B.y + 126) + 'V' + (end + 26), 0, 5) + d.line('M' + (x + 9) + ' ' + (B.y + 126) + 'V' + (end + 26) + 'M' + (x + 261) + ' ' + (B.y + 126) + 'V' + (end + 26), '#fff', 2.4)
        + d.shape('M' + px + ' ' + (B.y + 126) + 'V' + end + d.many(24, function (q) { return 'l' + (pw / 24).toFixed(3) + ' ' + (q % 2 ? 7 : -7); }) + 'V' + (B.y + 126) + 'Z', '#fff', 1.5)
        + T.box(x, B.y + 96, 18, 44, 4, d.c.mid, 1.5) + T.box(x + 252, B.y + 96, 18, 44, 4, d.c.mid, 1.5) + T.box(x + 18, B.y + 100, 234, 36, 3, d.c.blue, 1.5) + d.line('M' + (x + 26) + ' ' + (B.y + 109) + 'h218M' + (x + 26) + ' ' + (B.y + 118) + 'h218M' + (x + 26) + ' ' + (B.y + 127) + 'h218', '#8FA8D2', 1.1))
      + HT.map(function (n, i) { return T.g('w' + i, band('o', i, '#F4F7FC') + (i < 6 ? band('k', i, d.c.green) : '') + (i ? '' : band('r', i, d.c.clay)) + words('v', i) + T.g('t' + i, T.svg(T.box(px + 9, y0 + ROW(i), pw - 18, 44, 4, T.BLUE, 1.2)) + T.deco(T.deco(words('u', i, 1))))); }).join('')
      + T.g('gap', T.svg([0, 1, 2].map(function (q) { return d.disc(px + pw / 2 - 14 + q * 14, y0 + ROW(5) + 60, 2.6, '#8FA8D2', 0); }).join('')))
      + d.many(20, mark) + T.g('nl', T.t(rx, y0 - 5, 'New<br>line', 21.5, { b: 1, c: T.BLUE, lh: 1.2 }))
      + T.g('ca', T.svg(d.line('M' + rx + ' ' + (y0 + 2) + 'h8V' + (y0 + ROW(5) + 42) + 'h-8', d.c.ok, 2)) + T.t(rx + 15, y0 + ROW(3) - 44, 'From<br>the<br>cache', 21.5, { b: 1, c: '#1F5B3E', lh: 1.2 }))
      + T.g('hd', T.svg(T.box(x + 6, y0 - 8, 258, 7, 2, d.c.mid, 1.3) + T.box(x + 6, y0 + 45, 258, 7, 2, d.c.mid, 1.3) + T.box(x, y0 - 8, 18, 60, 4, d.c.mid, 1.5) + T.box(x + 252, y0 - 8, 18, 60, 4, d.c.mid, 1.5) + [[9, 3], [9, 41], [261, 3], [261, 41]].map(function (q) { return d.disc(x + q[0], y0 + q[1], 3, '#fff', 1.1); }).join('')))
      + T.svg(T.box(x, end + 24, 270, 44, 5, d.c.blue, 1.5)) + NQ.map(function (q, j) { return T.g('n' + j, T.row(x, end + 24, 44, 'Question ' + q, 23, { b: 1, w: 270, al: 'center' })); }).join('');
  };

  sc = k.scr({ id: 'k1', open: 1, pair: 'kate-home', clean: 1, title: ' ', tag: 'Kate, developer', sad: [4, '@four'], three: [0], off: [6, '@cost'], cue: { want: ['$100 a month', [4, '@plan']], got: ['$400 a month', [4, '@four']] }, ray: [1, '@chat'], x: 424, wide: 332, panelWidth: 350, shift: { x: 132 }, big: { x: 0 }, fade: 600, body: body, panel: panel });
  // the window: three questions with their answers; then the invoice and a customer who waits
  sc.play('ti1', {}, [[4, '@month', { o: 0 }, 180, 300]]); sc.play('ti2', { o: 0 }, [[4, '@month', { o: 1 }, 260, 100]]);
  sc.play('q0', {}, [[4, '@month', { o: 0 }, 180, 300]]); sc.play('a0', { in: 1 }, [[1, '@answers', {}, 300], [4, '@month', { o: 0 }, 180, 300]]);
  [[2, '@new', '@question'], [2, '@first', '@line']].forEach(function (q, i) { sc.play('q' + (i + 1), { in: 1 }, [[q[0], q[1], {}, 280, 200], [4, '@month', { o: 0 }, 180, 300]]); sc.play('a' + (i + 1), { in: 1 }, [[q[0], q[2], {}, 280, -350], [4, '@month', { o: 0 }, 180, 300]]); });
  sc.play('inv', { in: 1 }, [[4, '@month', {}, 320]]); sc.play('four', { in: 1 }, [[4, '@four', {}, 300]]); sc.play('wait', { in: 1 }, [[5, '@customers', {}, 320]]);
  // the lines of the chat come one by one. AT = [when the line comes, when the next one takes its place as the new line]
  var AT = [0, [2, '@new', 200], [2, '@first', 500], [3, '@twenty', 500], [3, '@twenty', 260], [3, '@twenty', 20], [3, '@twenty', -220]];
  HT.forEach(function (n, j) {
    var q = AT[j], z = AT[j + 1];
    if (j) sc.play('w' + j, { y: 26, o: 0 }, [[q[0], q[1], { y: 0, o: 1 }, 260, q[2]]]);
    sc.play('t' + j, {}, z ? [[z[0], z[1], { o: 0 }, 200, z[2]]] : []); sc.play('n' + j, j ? { o: 0 } : {}, (j ? [[q[0], q[1], { o: 1 }, 20, q[2]]] : []).concat(z ? [[z[0], z[1], { o: 0 }, 20, z[2]]] : []));
    if (j < 6) sc.fade('k' + j, 0, [[6, '@caching', 1, 300, -j * 110]]);
  });
  sc.fade('r0', 0, [[3, '@first', 1, 240], [6, '@caching', 0, 300]]); sc.play('gap', { o: 0 }, [[3, '@twenty', { o: 1 }, 200, -220]]);
  sc.play('nl', {}, AT.slice(1).map(function (q, i) { return [q[0], q[1], { y: ROW(i + 1) }, 220, q[2]]; }));
  // the reading head: back to line 1, then down to the new line, for each question. After twenty questions it stands on line 1. With the cache it goes only to the new line
  sc.play('hd', {}, [[2, '@reads', { y: ROW(1) }, 700, -60], [2, '@first', { y: 0 }, 420, 600], [2, '@line', { y: ROW(2) }, 700, 60], [3, '@twenty', { y: 0 }, 260, 520], [3, '@twenty', { y: ROW(4) }, 360, 200], [3, '@twenty', { y: 0 }, 300, -200], [3, '@read', { y: ROW(6) }, 480, 60], [3, '@first', { y: 0 }, 400, 120], [6, '@caching', { y: ROW(6) }, 700, -200]]);
  for (var m = 0; m < 20; m++) sc.play('y' + m, { o: 0 }, [m === 0 ? [2, '@reads', { o: 1 }, 160] : m === 1 ? [2, '@first', { o: 1 }, 160, 100] : m === 2 ? [3, '@twenty', { o: 1 }, 160, 200] : [3, '@first', { o: 1 }, 120, 300 - m * 55], [6, '@caching', { o: 0 }, 200, 100]]);
  sc.play('ca', { o: 0 }, [[6, '@caching', { o: 1 }, 300, -500]]);
  sc.play('h0', {}, [[3, '@first', { o: 0 }, 160, 200]]); sc.play('h1', { o: 0 }, [[3, '@first', { o: 1 }, 250], [6, '@cost', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[6, '@caching', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 60, ['Cost,', 'latency,', 'caching'], ['What you pay, how long you wait,', 'and how to keep finished work'], { on: 6, wait: '@cost+800' }, '@latency', 96) + t.promise(92, 500, [['What you pay for', '@pay'], ['How a cache cuts the price', '@cache'], ['What breaks it', '@breaks']], 7) };
  };
})();

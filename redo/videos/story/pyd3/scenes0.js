/* Step 1, the opening in three parts: a customer in his armchair, the phone with a wrong total, and behind the scene a board with two round holes, one for each number. The values are square pieces, texts, so they do not fit, but nobody checks it: they go down into the total side by side, 1001.5.
   At the title a check stands between the board and the total: the pieces are round numbers now, they fit, and the total is right. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, G = '#23614A';
  // the panel has the shape of its topic: a board with holes for pieces. Round = a number, square = a text. A square piece lies on the round hole and does not go in
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y + 92, X = [x + 114, x + w - 114], hy = y + 118, HR = 70, N = [['Amount', '100'], ['Fee', '1.5']], y2 = B.y + 432, my = B.y + 356, mid = x + w / 2;
    var piece = function (i) {
      var row = function (v, h, s, z, c, b) { return T.row(X[i] - 100, v, h, s, z, { b: b, c: c, w: 200, al: 'center' }); }, lab = function (id, s, c) { return T.g(id + i, row(y + 198, 36, s, 23, c, 1)); };
      return T.svg(d.disc(X[i], hy, HR, '#fff', 1.8) + d.disc(X[i], hy, HR + 7, 'none', 1.1)) + row(y + 6, 32, N[i][0], 23, T.MUT, 0)
        + T.g('r' + i, T.svg(d.box(X[i] - 62, hy - 62, 124, 124, 2, d.c.clay, 1.8, d.c.red))) + T.g('g' + i, T.svg(d.disc(X[i], hy, HR - 3, d.c.green, 1.8, d.c.ok)))
        + T.g('p' + i, row(hy - 43, 86, N[i][1], 50, 0, 2)) + T.g('q' + i, row(hy - 43, 86, '“' + N[i][1] + '”', 41, T.CLAY, 2)) + lab('lh', 'Type: number') + lab('lt', 'It is a text', T.CLAY) + lab('lg', 'A number', G);
    };
    var wide = function (id, c, s, col) { return T.g(id, T.svg(T.box(x, my, w, 58, 3, c, 1.6)) + T.row(x, my, 58, s, 27, { b: 1, c: col, w: w, al: 'center' })); };
    var sum = function (id, a, col) { return T.g(id, T.row(x, y2 + 150, 40, a, 24, { c: col, b: 1, w: w, al: 'center' })); };
    // a half of the total: the piece of a text, with its inner edge in the middle
    var half = function (id, i, s) { return T.g(id, T.svg(d.box(i ? mid : mid - 170, y2 + 24, 170, 108, 2, d.c.clay, 1.8, d.c.red)) + T.row(i ? mid + 9 : mid - 170, y2 + 24, 108, s, 72, { b: 2, c: T.CLAY, w: 161, al: i ? 'left' : 'right' })); };
    return T.top('h0', '', 'A type for each value') + T.top('h1', '', 'Two texts, side by side', T.CLAY) + T.top('h2', '', 'A check before the total')
      + T.svg(d.box(x, y, w, 244, 8, d.c.blue, 1.8) + d.line('M' + mid + ' ' + (y + 16) + 'V' + (y + 228), '#8EA3C6', 1.4) + [[16, 16], [w - 16, 16], [16, 228], [w - 16, 228]].map(function (q) { return d.disc(x + q[0], y + q[1], 6, '#fff', 1.3) + d.line('M' + (x + q[0] - 3.500) + ' ' + (y + q[1]) + 'h7', 0, 1.3); }).join(''))
      + piece(0) + piece(1)
      // the tray of the total
      + T.svg(d.shape('M' + x + ' ' + y2 + 'v188a12 12 0 0 0 12 12h' + (w - 24) + 'a12 12 0 0 0 12-12v-188h-14v138h-' + (w - 28) + 'v-138Z', d.c.blue, 1.8)) + sum('s0', 'The total', T.MUT) + sum('s1', 'The total: a text', T.CLAY) + sum('s2', 'The total: a number', G)
      + half('d0', 0, '100') + half('d1', 1, '1.5') + T.g('d2', T.svg(d.box(mid - 150, y2 + 24, 300, 108, 54, d.c.green, 1.8, d.c.ok)) + T.row(mid - 150, y2 + 24, 108, '101.5', 72, { b: 2, c: G, w: 300, al: 'center' }))
      + wide('ne', d.c.pale, 'No error') + wide('ck', T.BLUE, 'Validation', '#FFFFFF');
  };
  // the page of the bill: the payment, the fee, and a total that is wrong
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, r = { h: 58, z: 23 };
    return T.t(x, y, 'Your bill', 30, { b: 2 }) + T.t(x, y + 40, 'Power, March', 21, { c: T.MUT }) + T.line('b1', x, y + 82, w, 'Payment', '$100.00', r) + T.line('b2', x, y + 150, w, 'Fee', '$1.50', r) + T.sum('s8', x, y + 226, w, 'Total', '') + T.sum('s9', x, y + 226, w, 'Total', '$1,001.50', { bad: 1 }) + T.mark('wr', x, y + 344, 'Wrong');
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu2-lamp', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@fifty'], three: [3, '@code'], off: [5, '@validation'], cue: { want: ['$101.50', [1, '@dollar']], got: ['$1,001.50', [2, '@thousand']] }, panel: panel, field: false, ray: [1, '@customer'], big: { x: 0 }, body: body });
  sc.play('b1v', { x: -10, o: 0 }, [[1, '@one', { x: 0, o: 1 }, 260]]); sc.play('b2v', { x: -10, o: 0 }, [[1, '@fifty', { x: 0, o: 1 }, 260]]); sc.play('s8', {}, [[2, '@thousand', { o: 0 }, 140, 200]]); sc.play('s9', { o: 0 }, [[2, '@thousand', { o: 1 }, 240, 60]]); sc.play('wr', { in: 1 }, [[2, '@fifty', {}, 300]]);
  sc.play('h0', {}, [[4, '@texts', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[4, '@texts', { o: 1 }, 260, -170], [5, '@validation', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@stops', { o: 1 }, 260, -170]]);
  [0, 1].forEach(function (i) {
    sc.play('p' + i, {}, [[4, '@texts', { o: 0 }, 140, -i * 200], [5, '@opens', { o: 1 }, 260, -200 - i * 250]]); sc.play('q' + i, { o: 0 }, [[4, '@texts', { o: 1 }, 260, -150 - i * 200], [5, '@opens', { o: 0 }, 140, -i * 250]]);
    sc.play('lh' + i, { in: 1 }, [[3, '@type', {}, 300, -i * 220], [4, '@texts', { o: 0 }, 140, -i * 200]]); sc.play('lt' + i, { o: 0 }, [[4, '@texts', { o: 1 }, 260, -150 - i * 200], [5, '@opens', { o: 0 }, 140, -i * 250]]); sc.play('lg' + i, { o: 0 }, [[5, '@opens', { o: 1 }, 260, -200 - i * 250]]);
    sc.fade('r' + i, 0, [[4, '@texts', 1, 300, -i * 200], [5, '@opens', 0, 300, -i * 250]]); sc.fade('g' + i, 0, [[5, '@opens', 1, 300, -i * 250]]);
    sc.play('d' + i, { x: i ? 25 : -25, y: -250, o: 0 }, [[4, '@python', { o: 1 }, 140, -i * 120], [4, '@python', { x: 0, y: 0 }, 640, -160 - i * 120], [5, '@stops', { o: 0 }, 200]]);
  });
  sc.play('ne', { in: 1 }, [[3, '@error', {}, 320], [4, '@python', { o: 0 }, 160, 260]]); sc.play('ck', { x: -60, o: 0 }, [[5, '@stops', { x: 0, o: 1 }, 420]]);
  sc.play('s0', {}, [[4, '@side', { o: 0 }, 160]]); sc.play('s1', { o: 0 }, [[4, '@side', { o: 1 }, 260, -160], [5, '@checks', { o: 0 }, 160]]); sc.play('s2', { o: 0 }, [[5, '@checks', { o: 1 }, 260, -160]]); sc.play('d2', { y: -40, o: 0 }, [[5, '@checks', { y: 0, o: 1 }, 420, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Validation'], ['Open each value from outside,', 'and check it before you use it'], { on: 5, wait: '@validation+500' }, '@opens', 104) + t.promise(92, 400, [['What types in Python do', '@types'], ['How to check data', '@check'], ['Where: at the door', '@door']], 6) };
  };
})();

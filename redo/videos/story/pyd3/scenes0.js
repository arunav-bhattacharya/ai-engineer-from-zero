/* Step 1, the opening in three parts: a customer in his armchair, the phone with a wrong total, and behind the scene two values with the label "number". They are texts: they go down into the total side by side, 1001.5.
   At the title a check stands between the values and the total: it makes numbers of the texts, and the total is right. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, G = '#23614A';
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, gap = 16, cw = (w - gap) / 2, X = [x, x + cw + gap], N = [['Amount', '100'], ['Fee', '1.5']], y2 = y + 306;
    var tile = function (i) {
      var lab = function (id, s, c) { return T.g(id + i, T.row(X[i] + 14, y + 164, 36, s, 23, { b: 1, c: c, w: cw - 28, al: 'center' })); }, bg = function (id, c) { return T.bar(id + i, X[i], y, cw, 210, '', { fill: c, r: 15 }); };
      return T.g('v' + i, bg('w', '#F3F6FB') + bg('r', '#F6D5CB') + bg('g', '#CFE8DF') + T.row(X[i] + 14, y + 14, 34, N[i][0], 23, { c: T.MUT, w: cw - 28, al: 'center' })
        + T.g('p' + i, T.row(X[i] + 14, y + 62, 86, N[i][1], 56, { b: 2, w: cw - 28, al: 'center' })) + T.g('q' + i, T.row(X[i] + 14, y + 62, 86, '“' + N[i][1] + '”', 56, { b: 2, c: T.CLAY, w: cw - 28, al: 'center' }))
        + lab('lh', 'Type: number') + lab('lt', 'It is a text', T.CLAY) + lab('lg', 'A number', G));
    };
    var wide = function (id, v, h, c, s, z, col) { return T.g(id, T.svg(T.box(x, v, w, h, 11, c, 1.2)) + T.row(x + 20, v, h, s, z, { b: 1, c: col, w: w - 40, al: 'center' })); };
    var sum = function (id, c, a, col) { return T.g(id, T.svg(T.box(x, y2, w, 184, 15, c, 1.4)) + T.row(x + 20, y2 + 134, 36, a, 23, { c: col, w: w - 40, al: 'center' })); };
    return T.top('h0', '', 'A type for each value') + T.top('h1', '', 'Two texts, side by side', T.CLAY) + T.top('h2', '', 'A check before the total')
      + T.svg('<path d="M' + (X[0] + cw / 2) + ' ' + (y + 210) + 'V' + y2 + 'M' + (X[1] + cw / 2) + ' ' + (y + 210) + 'V' + y2 + '" stroke="' + T.BLUE + '" stroke-width="5"/>')
      + tile(0) + tile(1)
      + sum('s0', '#F3F6FB', 'The total', T.MUT) + sum('s1', '#F6D5CB', 'The total: a text', T.CLAY) + sum('s2', '#CFE8DF', 'The total: a number', G)
      // the two texts go down and stand side by side
      + T.g('d0', T.row(x + w / 2 - 164, y2 + 26, 96, '100', 80, { b: 2, c: T.CLAY, w: 180, al: 'right' })) + T.g('d1', T.row(x + w / 2 + 18, y2 + 26, 96, '1.5', 80, { b: 2, c: T.CLAY, w: 160 })) + T.g('d2', T.row(x + 20, y2 + 26, 96, '101.5', 80, { b: 2, c: G, w: w - 40, al: 'center' }))
      + wide('ne', y + 230, 56, '#DCE5F2', 'No error', 25) + wide('ck', y + 226, 64, T.BLUE, 'Validation', 29, '#FFFFFF');
  };
  // the page of the bill: the payment, the fee, and a total that is wrong
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, r = { h: 58, z: 23 };
    return T.t(x, y, 'Your bill', 30, { b: 2 }) + T.t(x, y + 40, 'Power, March', 21, { c: T.MUT }) + T.line('b1', x, y + 82, w, 'Payment', '$100.00', r) + T.line('b2', x, y + 150, w, 'Fee', '$1.50', r) + T.sum('s8', x, y + 226, w, 'Total', '') + T.sum('s9', x, y + 226, w, 'Total', '$1,001.50', { bad: 1 }) + T.mark('wr', x, y + 344, 'Wrong');
  };
  sc = k.scr({ id: 'c1', pair: 'cu2-lamp', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@fifty'], three: [3, '@code'], off: [5, '@validation'], panel: panel, field: false, ray: [1, '@customer'], big: { x: 0 }, body: body });
  sc.play('b1v', { x: -10, o: 0 }, [[1, '@one', { x: 0, o: 1 }, 260]]); sc.play('b2v', { x: -10, o: 0 }, [[1, '@fifty', { x: 0, o: 1 }, 260]]); sc.play('s8', {}, [[2, '@thousand', { o: 0 }, 140, 200]]); sc.play('s9', { o: 0 }, [[2, '@thousand', { o: 1 }, 240, 60]]); sc.play('wr', { in: 1 }, [[2, '@fifty', {}, 300]]);
  sc.play('h0', {}, [[4, '@texts', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[4, '@texts', { o: 1 }, 260, -170], [5, '@stops', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@stops', { o: 1 }, 260, -170]]);
  [0, 1].forEach(function (i) {
    sc.play('p' + i, {}, [[4, '@texts', { o: 0 }, 140, -i * 200], [5, '@opens', { o: 1 }, 260, -200 - i * 250]]); sc.play('q' + i, { o: 0 }, [[4, '@texts', { o: 1 }, 260, -150 - i * 200], [5, '@opens', { o: 0 }, 140, -i * 250]]);
    sc.play('lh' + i, { in: 1 }, [[3, '@type', {}, 300, -i * 220], [4, '@texts', { o: 0 }, 140, -i * 200]]); sc.play('lt' + i, { o: 0 }, [[4, '@texts', { o: 1 }, 260, -150 - i * 200], [5, '@opens', { o: 0 }, 140, -i * 250]]); sc.play('lg' + i, { o: 0 }, [[5, '@opens', { o: 1 }, 260, -200 - i * 250]]);
    sc.fade('r' + i, 0, [[4, '@texts', 1, 300, -i * 200], [5, '@opens', 0, 300, -i * 250]]); sc.fade('g' + i, 0, [[5, '@opens', 1, 300, -i * 250]]);
    sc.play('d' + i, { x: i ? 40 : -40, y: -112, o: 0 }, [[4, '@python', { o: 1 }, 140, -i * 120], [4, '@python', { x: 0, y: 0 }, 640, -160 - i * 120], [5, '@stops', { o: 0 }, 200]]);
  });
  sc.play('ne', { in: 1 }, [[3, '@error', {}, 320], [4, '@python', { o: 0 }, 160, 260]]); sc.play('ck', { x: -60, o: 0 }, [[5, '@stops', { x: 0, o: 1 }, 420]]);
  sc.play('s0', {}, [[4, '@side', { o: 0 }, 160]]); sc.play('s1', { o: 0 }, [[4, '@side', { o: 1 }, 260, -160], [5, '@checks', { o: 0 }, 160]]); sc.play('s2', { o: 0 }, [[5, '@checks', { o: 1 }, 260, -160]]); sc.play('d2', { y: -40, o: 0 }, [[5, '@checks', { y: 0, o: 1 }, 420, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Validation'], ['Open each value from outside,', 'and check it before you use it'], { on: 5, wait: '@validation+300' }, '@opens', 104) + t.promise(92, 400, [['What types in Python do', '@types'], ['How to check data', '@check'], ['Where: at the door', '@door']], 6) };
  };
})();

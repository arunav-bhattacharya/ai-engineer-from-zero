/* Step 1, the opening in three parts: a customer on the sofa, the phone with the order to pay, and behind the scene the window of a bank clerk with its tray. The app stands in front of it: the payment goes in, the answer gets lost on its way back, and the app pays again, so two equal slips lie behind the glass.
   At the title the second payment has the same number as the first one, so the bank finds the first one and the second one stays outside. */
(function () {
  var k = KIT, S = k.S, t = k.studio, OUT = 250, sc;
  // the panel has the shape of its topic: the window of a bank clerk, with a sign, glass, speaking holes, a counter and a tray. OUT = the way of a slip from its place behind the glass down to the front of the counter
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y + 92, SW = 200, SH = 116, SX = [x + 18, x + w - 18 - SW], sy = y + 58, cy = y + 270, ay = B.y + 538, wy = B.y + 436, mid = x + w / 2;
    var stat = function (id, s, c, col) { return T.g(id, T.svg(T.box(x, ay, w, 92, 12, c, 1.6)) + T.t(x + 22, ay + 11, 'The app', 22, { c: T.MUT }) + T.t(x + 22, ay + 40, s, 28, { b: 2, c: col })); };
    var note = function (id, i, s, tick) { return T.g(id, (tick ? T.svg(T.tick(SX[i] + SW - 28, sy + 88, 12)) : '') + T.row(SX[i] + 16, sy + 72, 32, s, 22, { b: 1, c: tick ? '#23614A' : 0 })); };
    var pay = function (i, more) { return T.g('p' + i, T.svg(d.slip(SX[i], sy, SW, SH, '#fff') + d.box(SX[i], sy, SW, 66, 0, d.c.deep, 1.6)) + T.t(SX[i] + 16, sy + 5, 'Power bill', 21, { c: '#fff' }) + T.t(SX[i] + 16, sy + 26, '$235', 29, { b: 2, c: '#fff' }) + more, SX[i] + SW / 2, sy + SH / 2); };
    var sum = function (id, s, col) { return T.g(id, T.row(x + w - 148, y + 192, 44, s, 34, { b: 2, c: col, w: 126, al: 'right' })); };
    return T.top('h1', '', 'The app pays the bank') + T.top('h2', '', 'Paid two times', T.CLAY) + T.top('h3', '0', 'errors in the log') + T.top('h4', '', 'Paid only one time')
      + T.svg(d.box(x + 4, y + 40, w - 8, 230, 0, d.c.pale, 1.6) + T.dash(SX[0], sy, SW, SH + 4, 3) + T.dash(SX[1], sy, SW, SH + 4, 3) + d.many(19, function (q) { return d.disc(mid - 108 + q * 12, y + 252, 2.6, '#8EA3C6', 0); })
        + [SX[0] + 100, SX[1] + 100].map(function (q) { return d.line('M' + q + ' ' + (cy + 22) + 'V' + ay, '#A9BFE0', 3, '1 9'); }).join(''))
      + T.row(x + 22, y + 192, 44, 'Taken from the account', 22, { c: T.MUT }) + sum('t0', '$0') + sum('t1', '$235') + sum('t2', '$470', T.CLAY)
      + T.g('lost', T.svg(T.dash(SX[0], wy, SW, 62, 8, '#B24A31')) + T.row(SX[0], wy, 62, 'Answer lost', 24, { b: 1, c: T.CLAY, w: SW, al: 'center' })) + T.bar('ans', SX[0], wy, SW, 62, 'Paid', { fill: '#CFE8DF', z: 26, b: 2, mid: 1, r: 8, sw: 1.6 })
      + pay(0, note('n0', 0, 'Paid', 1) + note('k0', 0, 'No. 1042')) + pay(1, note('n1', 1, 'Paid', 1) + note('k2', 1, 'No. 1042'))
      + T.svg(d.box(x, y, w, 42, 3, d.c.deep, 1.6) + d.box(x + 4, y + 42, 9, 228, 0, d.c.mid, 1.4) + d.box(x + w - 13, y + 42, 9, 228, 0, d.c.mid, 1.4) + d.shape('M' + (mid - 84) + ' ' + (cy + 18) + 'h168l-14 16h-140Z', d.c.blue, 1.6) + d.box(x, cy, w, 20, 3, d.c.mid, 1.6) + d.box(mid - 70, cy + 6, 140, 8, 4, d.c.ink, 0)) + T.row(x, y, 42, 'The bank', 25, { c: '#fff', b: 1, w: w, al: 'center' })
      + T.g('k1', T.svg(T.box(SX[0], wy, SW, 62, 8, '#CFE8DF', 1.6) + T.tick(SX[0] + 28, wy + 31, 13)) + T.row(SX[0] + 50, wy, 62, 'Already paid', 22, { b: 1, c: '#23614A' }))
      + stat('a1', 'Sends a payment', '#C6D9F6') + stat('a2', 'No answer', '#F6D5CB', T.CLAY) + stat('a3', 'Tries again', '#F6D5CB', T.CLAY) + stat('a4', 'The customer said yes', '#CFE8DF', '#23614A');
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu1-sofa', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [4, '@second'], three: [2, '@app'], off: [6, '@add'], cue: { want: ['$235, one time', [2, '@two']], got: ['$235, two times', [4, '@second']] }, panel: panel,
    chat: [{ me: ['Please pay my', 'power bill.'], on: [1, '@asks'] }, { from: 'Help bot', it: ['Yes. I pay', '$235 now.'], think: [1, '@bot'], on: [1, '@bill'] }, { bad: 'Paid two times', on: [4, '@second'] }] });
  sc.play('h1', {}, [[4, '@same', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@same', { o: 1 }, 260, -100], [5, '@log', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[5, '@log', { o: 1 }, 260, -100], [6, '@only#2', { o: 0 }, 180, 100]]); sc.play('h4', { o: 0 }, [[6, '@only#2', { o: 1 }, 260, -100]]);
  sc.play('a1', {}, [[3, '@thinks', { o: 0 }, 160]]); sc.play('a2', { o: 0 }, [[3, '@thinks', { o: 1 }, 240, -100], [3, '@tries', { o: 0 }, 160]]); sc.play('a3', { o: 0 }, [[3, '@tries', { o: 1 }, 240, -100], [6, '@yes', { o: 0 }, 160]]); sc.play('a4', { o: 0 }, [[6, '@yes', { o: 1 }, 240, -100]]);
  sc.play('p0', { x: 212, y: OUT, o: 0 }, [[2, '@sends', { o: 1 }, 240, -900], [2, '@dollars', { x: 0, y: 0 }, 700]]); sc.play('n0', { o: 0 }, [[2, '@dollars', { o: 1 }, 240, -760], [6, '@tools', { o: 0 }, 160]]); sc.play('k0', { o: 0 }, [[6, '@tools', { o: 1 }, 260, -120]]);
  sc.play('t0', {}, [[2, '@dollars', { o: 0 }, 140, -700]]); sc.play('t1', { o: 0 }, [[2, '@dollars', { o: 1 }, 240, -800], [4, '@second', { o: 0 }, 140], [6, '@only#2', { o: 1 }, 240, -500]]); sc.play('t2', { o: 0 }, [[4, '@second', { o: 1 }, 240, -100], [6, '@only#2', { o: 0 }, 140, -300]]);
  sc.play('ans', { y: -76, o: 0 }, [[2, '@answer', { o: 1 }, 200], [2, '@answer', { y: 0 }, 700, -200], [2, '@lost', { o: 0 }, 260]]); sc.play('lost', { o: 0 }, [[2, '@lost', { o: 1 }, 260, -200], [6, '@tools', { o: 0 }, 200]]);
  sc.play('p1', { y: OUT, o: 0 }, [[3, '@tries', { o: 1 }, 260, -200], [4, '@pays', { y: 0 }, 800], [6, '@only#2', { y: OUT }, 700, 100]]); sc.play('n1', { o: 0 }, [[4, '@pays', { o: 1 }, 240, -860], [6, '@only#2', { o: 0 }, 140, 200]]); sc.play('k2', { o: 0 }, [[6, '@only#2', { o: 1 }, 240, -60]]); sc.play('k1', { o: 0 }, [[6, '@only#2', { o: 1 }, 260, -660]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Add', 'tools'], ['They pay after a yes,', 'and only one time'], { on: 6, wait: '@add+300' }, '@pay', 116) + t.promise(92, 484, [['The model can only ask', '@ask'], ['The limits are in code', '@limits'], ['A second try is safe', '@safe']], 7) };
  };
})();

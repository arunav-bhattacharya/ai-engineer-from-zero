/* Step 1, the opening in three parts: a customer in the train, the phone with the email, and behind the scene the way of the data. The first card falls through the opening of "Your code" into the payment system. The next one has a friendly sentence on top: it is too wide,
   so the card stays stuck in the opening. At the title the sentence goes away, and the card falls through. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, GY = 408, GH = 62, CH = 56, SH = 50, CW = 182, W1 = 292, TY = 528;
  var panel = function (B, T) {
    var x = B.x + 29, w = B.w - 58, y = B.y + 128, cx = x + (w - CW) / 2, gw = (w - CW - 12) / 2, card = function (id) { return T.g(id, T.bar(id + 'a', cx, W1, CW, CH, '', { fill: '#C6D9F6' }) + T.bar(id + 'b', cx, W1, CW, CH, '', { fill: '#CFE8DF' }) + T.row(cx, W1, CH, '$120, Friday', 25, { b: 1, w: CW, al: 'center' })); };
    return T.top('h1', '', 'From an email to data') + T.top('h2', '', 'The data is stuck', T.CLAY) + T.top('h3', '', 'One fixed form')
      + T.svg(T.box(x, TY, w, 132, 14, '#DCE5F2', 1.3)) + T.row(x + 18, TY + 8, 36, 'Payment system', 23, { b: 1 })
      + T.bar('form', x, W1, w, CH, 'The form: amount, date', { fill: '#CFE8DF', b: 1, z: 24, mid: 1 })
      + card('a') + T.g('b', card('b0') + T.g('s', T.bar('s1', x + 26, W1 - SH, w - 52, SH, '', { fill: '#F3F6FB' }) + T.bar('s2', x + 26, W1 - SH, w - 52, SH, '', { fill: '#F6D5CB' }) + T.row(x + 26, W1 - SH, SH, 'Sure! Here is your data:', 24, { w: w - 52, al: 'center' })))
      + T.bar('m', x, y, w, 62, 'AI model', { fill: T.BLUE, c: '#fff', b: 1, z: 26, mid: 1 })
      + T.bar('g0', x, GY, gw, GH, 'Your<br>code', { fill: '#DCE5F2', b: 1, z: 22, mid: 1 }).replace(/line-height:62px/, 'line-height:25px;margin-top:5px') + T.svg(T.box(x + w - gw, GY, gw, GH, 11, '#DCE5F2', 1.2)) + T.g('ok', T.svg(T.tick(x + w - gw / 2, GY + GH / 2, 15))) + T.g('no', T.svg(T.cross(x + w - gw / 2, GY + GH / 2, 15)))
      + T.bar('f0', x + 14, TY + 54, (w - 40) / 2, 62, 'Not sent', { fill: '#F6D5CB', c: T.CLAY, b: 1, z: 24, mid: 1 }) + T.bar('f1', x + 26 + (w - 40) / 2, TY + 54, (w - 40) / 2, 62, 'Late fee: $25', { fill: '#F6D5CB', c: T.CLAY, b: 1, z: 24, mid: 1 });
  };
  sc = k.scr({ id: 'c1', pair: 'cu3-train', clean: 1, tag: 'Customer', app: 'Bill app', sad: [5, '@stops'], three: [2, '@gives'], off: [6, '@structured'], panel: panel,
    chat: [{ me: ['Please pay $120', 'by Friday.'], on: [1, '@please'] }, { from: 'Bill app', it: ['Thank you.', 'I pay it on time.'], think: [1, '@friday'], on: [2, '@reads'] }] });
  var IN = TY + 58 - W1, HANG = GY - W1, UP = { y: -86, o: 0 };
  sc.play('a', UP, [[2, '@gives', { y: -24, o: 1 }, 600, -1000], [3, '@read', { y: HANG }, 700, 200], [3, '@drops', { y: IN }, 600, 200], [4, '@next', { o: 0 }, 250, 300]]); sc.fade('aa', 1, []); sc.fade('ab', 0, [[3, '@drops', 1, 250, -350]]);
  sc.play('b', { y: -86, o: 0 }, [[4, '@puts', { y: 0, o: 1 }, 600, 200], [4, '@cannot', { y: HANG }, 360, 200], [4, '@cannot', { y: HANG - 14 }, 130], [4, '@cannot', { y: HANG }, 130], [5, '@amount', { y: HANG - 10 }, 200], [5, '@amount', { y: HANG }, 200], [6, '@code', { y: IN }, 700, 400]]);
  sc.play('s', {}, [[6, '@fixed', { x: 90, o: 0 }, 420, 500]]); sc.fade('s2', 0, [[4, '@cannot', 1, 250, -160]]); sc.fade('b0b', 0, [[6, '@code', 1, 250, -250]]);
  sc.fade('ok', 0, [[3, '@read', 1, 200, -200], [4, '@next', 0, 200], [6, '@code', 1, 250, 200]]); sc.fade('no', 0, [[4, '@cannot', 1, 200, -160], [6, '@fixed', 0, 200, 200]]);
  sc.play('f0', { in: 1 }, [[5, '@stops', {}, 300], [6, '@fixed', { o: 0 }, 200, 500]]); sc.play('f1', { in: 1 }, [[5, '@late', {}, 300], [6, '@fixed', { o: 0 }, 200, 500]]);
  sc.play('form', { in: 1 }, [[6, '@fixed', {}, 320, -100]]); sc.play('h1', {}, [[4, '@cannot', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[4, '@cannot', { o: 1 }, 250, -180], [6, '@structured', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@output', { o: 1 }, 300, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Structured', 'output'], ['The model must reply', 'in one fixed form'], { on: 6, wait: '@output' }, '@reply', 104) + t.promise(92, 462, [['Ask for the form', '@ask'], ['See how it is forced', '@forces'], ['Check the values', '@check']], 7) };
  };
})();

/* Step 1, the opening in three parts: a customer in the train, the mail app on the phone (she writes, sends, and later a mail with the late fee comes), and behind the scene the way of the data. The first card falls through the opening of "Your code" into the payment system. The next one has a friendly sentence on top: it is too wide,
   so the card stays stuck in the opening. At the title the sentence goes away, and the card falls through. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, GY = 408, GH = 62, CH = 56, SH = 50, CW = 182, W1 = 292, TY = 528;
  // a mail app on the phone. In k.scr: app: 'Mail', icon: mailIcon(k), field: false, body: function (b, T) { return mail(T, 'ml', b, { to: 'Bill app', subject: 'My bill', text: ['Hello,', 'line 2'], y: 0 }) + mailIn(T, 'mi', b, 352, 'Bill app', 'Late fee: $25', 'bad'); }
  // ids: ml0, ml1 ... = the lines of the text; mlp = the button Send, and mls = the same button in green, "Sent". mailIn = a new mail under it, y = its place below the top of b, kind 'bad', 'ok' or ''; 112 high
  var mailIcon = function (k) { return function (x, y) { return '<path d="M' + (x - 9) + ' ' + (y - 6) + 'h18v13h-18zm0 .5l9 7l9 -7" fill="#fff" stroke="#24345A" stroke-width="1.4" stroke-linejoin="round"/>'; }; };
  var mail = function (T, id, b, o) {
    var x = b.x, w = b.w, y = b.y + (o.y || 0), n = o.text.length, sy = y + 124 + n * 44 + 14;
    return T.row(x, y, 48, 'To', 22, { c: T.MUT }) + T.row(x + 90, y, 48, o.to, 25, { b: 1 }) + T.row(x, y + 54, 48, 'Subject', 22, { c: T.MUT }) + T.row(x + 90, y + 54, 48, o.subject, 25, { b: 1 }) + T.svg('<path d="M' + x + ' ' + (y + 51) + 'h' + w + 'M' + x + ' ' + (y + 105) + 'h' + w + '" stroke="#C6D1E4" stroke-width="1.4"/>')
      + o.text.map(function (q, i) { return T.g(id + i, T.row(x, y + 118 + i * 44, 44, q, 30)); }).join('')
      + T.bar(id + 'p', x, sy, w, 56, 'Send', { fill: T.BLUE, c: '#fff', b: 1, z: 27, mid: 1, sw: 0, r: 28 }) + T.g(id + 's', T.svg(T.box(x, sy, w, 56, 28, '#CFE8DF', 1.2) + T.tick(x + w / 2 - 44, sy + 28, 14)) + T.row(x + w / 2 - 20, sy, 56, 'Sent', 27, { b: 1 }));
  };
  var mailIn = function (T, id, b, y, from, line, kind) { var v = b.y + y; return T.g(id, T.svg(T.box(b.x, v, b.w, 112, 16, kind === 'bad' ? '#F6D5CB' : kind === 'ok' ? '#CFE8DF' : '#F3F6FB', 1.3)) + T.t(b.x + 18, v + 15, from, 24, { c: T.MUT }) + T.t(b.x + 18, v + 52, line, 32, { b: 2, c: kind === 'bad' ? T.CLAY : '' }), b.x + b.w / 2, v + 56); };
  var body = function (b, T) { return mail(T, 'ml', b, { to: 'Bill app', subject: 'My bill', text: ['Hello,', 'please pay $120', 'by Friday.'], y: -12 }) + mailIn(T, 'mi', b, 352, 'Bill app', 'Late fee: $25', 'bad'); };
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
  sc = k.scr({ id: 'c1', pair: 'cu3-train', clean: 1, tag: 'Customer', app: 'Mail', icon: mailIcon(k), field: false, ray: [1, '@emails'], sad: [5, '@stops'], three: [2, '@gives'], off: [6, '@structured'], body: body, panel: panel });
  // she writes the text line by line, sends it, and with the late fee a new mail comes
  sc.play('ml1', { o: 0 }, [[1, '@please', { o: 1 }, 260]]); sc.play('ml2', { o: 0 }, [[1, '@by', { o: 1 }, 260]]); sc.play('mlp', {}, [[1, '@friday', { s: .95 }, 120, -520], [1, '@friday', { s: 1, o: 0 }, 160, -700]]); sc.play('mls', { o: 0 }, [[1, '@friday', { o: 1 }, 200, -720]]); sc.play('mi', { in: 1 }, [[5, '@gets', {}, 300]]);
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

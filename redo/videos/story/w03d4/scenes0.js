/* Step 1, the opening in three parts: a customer in the train, the mail app on the phone (she writes, sends, and later a mail with the late fee comes), and behind the scene a funnel, "Your code", that stands on the payment system. The first card of the AI model falls through it. The next one has a friendly sentence on top:
   it is wider than the neck, so it stays stuck on the walls. At the title a plate with two cut places (amount, date) comes under the model, the sentence goes away, and the card falls through. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, CARD = 220, HANG = 137, NECK = 214, IN = 306;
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
  // the panel has the shape of its topic: a funnel between the model and the payment system. All heights count from B.y
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y, w = B.w, m = x + w / 2, CW = 196, SW = 316, cx = m - CW / 2, sx = m - SW / 2, Y = y + CARD;
    var wall = function (o) { return 'M' + (m - 222 - o) + ' ' + (y + 300) + 'L' + (m - 108 - o) + ' ' + (y + 430) + 'V' + (y + 506) + 'H' + (m + 108 + o) + 'V' + (y + 430) + 'L' + (m + 222 + o) + ' ' + (y + 300) + 'Z'; };
    var card = function (id) { var c = function (q, fill) { return T.g(id + q, T.svg(T.box(cx, Y, CW, 56, 6, fill, 1.5) + d.line('M' + (cx + 88) + ' ' + (Y + 10) + 'v36', '#7F9FD3', 1.3))); }; return T.g(id, c('a', '#C6D9F6') + c('b', d.c.green) + T.row(cx, Y, 56, '$120', 25, { b: 1, w: 88, al: 'center' }) + T.row(cx + 88, Y, 56, 'Friday', 25, { b: 1, w: 108, al: 'center' }), m, Y + 28); };
    var bad = function (id, X, s) { return T.bar(id, X, y + 526, 202, 56, s, { fill: d.c.clay, c: T.CLAY, b: 1, z: 24, mid: 1, r: 6 }); };
    return T.top('h1', '', 'From an email to data') + T.top('h2', '', 'The data is stuck', T.CLAY) + T.top('h3', '', 'One fixed form')
      + T.svg(d.box(x, y + 506, w, 126, 8, d.c.mid) + d.box(x + 12, y + 518, w - 24, 72, 4, '#fff', 1.2) + [x + 14, x + w - 14].map(function (X) { return d.disc(X, y + 611, 3.4, '#fff', 1.2); }).join('')
        + d.shape(wall(0), d.c.mid, 1.6) + d.shape('M' + (m - 206) + ' ' + (y + 300) + 'L' + (m - 100) + ' ' + (y + 426) + 'V' + (y + 519) + 'H' + (m + 100) + 'V' + (y + 426) + 'L' + (m + 206) + ' ' + (y + 300) + 'Z', d.c.pale, 1.2) + '<path d="M' + (m - 99) + ' ' + (y + 517) + 'h198v4h-198z" fill="#fff"/>'
        + d.box(m - 226, y + 292, 26, 10, 2, d.c.mid) + d.box(m + 200, y + 292, 26, 10, 2, d.c.mid) + d.box(m - 124, y + 496, 24, 10, 2, d.c.mid) + d.box(m + 100, y + 496, 24, 10, 2, d.c.mid))
      + T.row(x, y + 594, 34, 'Payment system', 23, { b: 1, w: w, al: 'center' }) + T.t(x + 6, y + 424, 'Your<br>code', 24, { b: 1 }) + T.g('ok', T.svg(T.tick(x + w - 40, y + 456, 18))) + T.g('no', T.svg(T.cross(x + w - 40, y + 456, 18)))
      + T.g('form', T.svg(d.box(x, y + 178, w, 72, 8, d.c.green, 1.6) + d.box(x + 128, y + 192, 146, 44, 5, '#fff', 1.3) + d.box(x + 290, y + 192, 146, 44, 5, '#fff', 1.3)) + T.row(x + 18, y + 178, 72, 'The form', 23, { b: 1 }) + T.row(x + 128, y + 192, 44, 'Amount', 23, { w: 146, al: 'center' }) + T.row(x + 290, y + 192, 44, 'Date', 23, { w: 146, al: 'center' }), m, y + 214)
      + card('a') + T.g('b', card('b0') + T.g('s', T.bar('s1', sx, Y - 48, SW, 48, '', { fill: '#fff', r: 6, sw: 1.5 }) + T.bar('s2', sx, Y - 48, SW, 48, '', { fill: d.c.clay, r: 6, sw: 1.5 }) + T.row(sx, Y - 48, 48, 'Sure! Here is your data:', 24, { w: SW, al: 'center' })))
      + T.svg(d.box(m - 116, y + 146, 232, 14, 2, d.c.mid) + d.box(m - 150, y + 92, 300, 56, 8, d.c.deep, 1.6)) + T.row(m - 150, y + 92, 56, 'AI model', 26, { b: 1, c: '#fff', w: 300, al: 'center' })
      + bad('f0', x + 18, 'Not sent') + bad('f1', x + w - 220, 'Late fee: $25');
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu3-train', clean: 1, tag: 'Customer', app: 'Mail', icon: mailIcon(k), field: false, ray: [1, '@emails'], sad: [5, '@stops'], three: [2, '@gives'], off: [6, '@structured'], cue: { want: ['$120, paid by Friday', [5, '@right']], got: ['The payment stops', [5, '@stops']] }, body: body, panel: panel });
  // she writes the text line by line, sends it, and with the late fee a new mail comes
  sc.play('ml1', { o: 0 }, [[1, '@please', { o: 1 }, 260]]); sc.play('ml2', { o: 0 }, [[1, '@by', { o: 1 }, 260]]); sc.play('mlp', {}, [[1, '@friday', { s: .95 }, 120, -520], [1, '@friday', { s: 1, o: 0 }, 160, -700]]); sc.play('mls', { o: 0 }, [[1, '@friday', { o: 1 }, 200, -720]]); sc.play('mi', { in: 1 }, [[5, '@gets', {}, 300]]);
  var UP = { y: -86, o: 0 };
  sc.play('a', UP, [[2, '@gives', { y: -20, o: 1 }, 600, -1000], [3, '@read', { y: NECK }, 700, 200], [3, '@drops', { y: IN }, 600, 200], [4, '@next', { o: 0 }, 250, 300]]); sc.fade('aa', 1, []); sc.fade('ab', 0, [[3, '@drops', 1, 250, -350]]);
  sc.play('b', { y: -86, o: 0 }, [[4, '@puts', { y: 0, o: 1 }, 600, 200], [4, '@cannot', { y: HANG }, 360, 200], [4, '@cannot', { y: HANG - 14 }, 130], [4, '@cannot', { y: HANG }, 130], [5, '@amount', { y: HANG - 10 }, 200], [5, '@amount', { y: HANG }, 200], [6, '@code', { y: IN }, 700, 400]]);
  sc.play('s', {}, [[6, '@fixed', { x: 90, o: 0 }, 420, 500]]); sc.fade('s2', 0, [[4, '@cannot', 1, 250, -160]]); sc.fade('b0b', 0, [[6, '@code', 1, 250, -250]]);
  sc.fade('ok', 0, [[3, '@read', 1, 200, -200], [4, '@next', 0, 200], [6, '@code', 1, 250, 200]]); sc.fade('no', 0, [[4, '@cannot', 1, 200, -160], [6, '@fixed', 0, 200, 200]]);
  sc.play('f0', { in: 1 }, [[5, '@stops', {}, 300], [6, '@fixed', { o: 0 }, 200, 500]]); sc.play('f1', { in: 1 }, [[5, '@late', {}, 300], [6, '@fixed', { o: 0 }, 200, 500]]);
  sc.play('form', { in: 1 }, [[6, '@fixed', {}, 320, -100]]); sc.play('h1', {}, [[4, '@cannot', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[4, '@cannot', { o: 1 }, 250, -180], [6, '@structured', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@output', { o: 1 }, 300, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Structured', 'output'], ['The model must reply', 'in one fixed form'], { on: 6, wait: '@structured+800' }, '@reply', 104) + t.promise(92, 462, [['Ask for the form', '@ask'], ['See how it is forced', '@forces'], ['Check the values', '@check']], 7) };
  };
})();

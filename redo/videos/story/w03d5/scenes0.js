/* Step 1, the opening in three parts: a customer in the airport, the phone with the payment, and behind the scene two ways between "Your app" and the payment service. The payment goes down on the left way. The reply goes up on the right way, a plank breaks, and the reply falls back, in red.
   The app tries again, and the second payment is one too many. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, YA = 170, YS = 470, YP = 526, CW = 178, CH = 62;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, c0 = x + 14, c1 = x + w - 14 - CW, m0 = c0 + CW / 2, m1 = c1 + CW / 2, rail = function (cx, a, b) { return T.box(cx - 13, a, 26, b - a, 4, '#DCE5F2', 1.2); }, chip = function (id, cx, y, s, f) { return T.bar(id, cx, y, CW, CH, s, { fill: f, b: 1, z: 27, mid: 1 }); };
    return T.top('h0', '', 'One payment') + T.top('h1', '', 'The reply is lost', T.CLAY) + T.top('h2', '', 'Paid two times', T.CLAY) + T.top('h3', '', 'One key, one payment')
      + T.svg(rail(m0, YA + 74, YS) + rail(m1, YA + 74, 290) + rail(m1, 382, YS)) + T.g('pl', T.svg(rail(m1, 292, 380)), m1, 336)
      + T.svg(T.box(x, YS, w, 184, 14, '#F3F6FB', 1.4)) + T.row(x + 18, YS + 8, 40, 'Payment service', 24, { b: 1 }) + '<svg style="position:absolute;left:0;top:0;overflow:visible" width="1280" height="720">' + [c0, c1].map(function (v) { return '<rect x="' + v + '" y="' + YP + '" width="' + CW + '" height="' + CH + '" rx="11" fill="#fff" stroke="#8FA3C8" stroke-width="1.6" stroke-dasharray="7 6"/>'; }).join('') + '</svg>'
      + T.g('sum', T.row(x + 18, YP + CH + 14, 40, '$124.80 is gone', 24, { b: 1, c: T.CLAY })) + T.g('ok1', T.row(x + 18, YP + CH + 14, 40, '$62.40 arrived', 24, { b: 1, c: '#2F7D55' }))
      + T.g('kn', T.row(c1, YP, CH, 'Same key: no', 24, { b: 1, c: '#2F7D55', w: CW, al: 'center' })) + T.g('one', T.row(x + 18, YP + CH + 14, 40, '$62.40, one time', 24, { b: 1, c: '#2F7D55' }))
      + chip('p1', c0, YP, '$62.40', '#CFE8DF') + chip('p2', c1, YP, '$62.40', '#F6D5CB')
      + T.g('re', T.bar('ra', m1 - 62, YS - 60, 124, 54, 'Paid', { fill: '#CFE8DF' }).replace(/<div class="a t".*?<\/div>/, '') + T.bar('rb', m1 - 62, YS - 60, 124, 54, '', { fill: '#F6D5CB' }) + T.row(m1 - 62, YS - 60, 54, 'Paid', 26, { b: 1, w: 124, al: 'center' }), m1, YS - 33)
      + T.bar('app', x, YA, w, 74, 'Your app', { fill: T.BLUE, c: '#fff', b: 1, z: 26 }) + [['s0', 'No reply', '#F6D5CB'], ['s1', 'Try again', '#F3F6FB'], ['s2', '0 errors', '#F3F6FB']].map(function (q) { return T.bar(q[0], x + w - 154, YA + 14, 140, 46, q[1], { fill: q[2], z: 23, b: 1, mid: 1 }); }).join('');
  };
  sc = k.scr({ id: 'r1', pair: 'cu10-airport', clean: 1, tag: 'Customer', app: 'Bill app', sad: [4, '@two'], three: [1, '@dollars'], off: [5, '@second'], panel: panel,
    chat: [{ me: ['I pay my bill:', '$62.40'], on: [1, '@pays'] }, { from: 'Bill app', it: ['I send it now.'], on: [1, '@app'] }] });
  var UP = YA + 10 - YP, WAY = 330 - YP;
  sc.play('p1', { y: UP, s: .7, o: 0 }, [[1, '@forty', { y: WAY, s: 1, o: 1 }, 700, -900], [2, '@moves', { y: 0 }, 650, 200]]);
  sc.play('p2', { x: -1 * (412 - 28 - CW), y: UP, s: .7, o: 0 }, [[3, '@sends', { y: WAY, s: 1, o: 1 }, 700, 200], [3, '@payment', { y: YS - CH - 8 - YP }, 420, 100], [3, '@payment', { x: 0, y: 0 }, 520, -350], [5, '@damage', { y: -12 }, 200], [5, '@damage', { y: 0 }, 220], [6, '@pay', { o: 0 }, 220, 200]]);
  sc.play('re', { y: 40, o: 0 }, [[2, '@reply', { y: 0, o: 1 }, 300, 200], [2, '@service', { y: -100 }, 900, 500], [2, '@lost', { y: 0 }, 420, 0], [2, '@lost', { y: -12 }, 110], [2, '@lost', { y: 0 }, 110], [6, '@pay', { y: -150 }, 650, -350]]); sc.fade('rb', 0, [[2, '@lost', 1, 300, -100], [6, '@pay', 0, 300, -350]]);
  sc.play('pl', {}, [[2, '@lost', { y: 90, rz: 24, o: 0 }, 460, 60], [6, '@pay', { y: 0, rz: 0, o: 1 }, 300, 100]]);
  sc.play('s0', { in: 1 }, [[2, '@back', {}, 300], [3, '@app', { o: 0 }, 160]]); sc.play('s1', { in: 1 }, [[3, '@app', {}, 300, -150], [4, '@app', { o: 0 }, 160]]); sc.play('s2', { in: 1 }, [[4, '@app', {}, 300, -150]]);
  sc.play('ok1', { in: 1 }, [[2, '@moves', {}, 300, -450], [3, '@again', { o: 0 }, 160]]); sc.play('sum', { in: 1 }, [[4, '@two', {}, 300], [6, '@pay', { o: 0 }, 160, 200]]); sc.play('one', { in: 1 }, [[6, '@pay', {}, 300]]); sc.play('kn', { o: 0 }, [[6, '@pay', { o: 1 }, 260, -100]]); sc.play('h3', { o: 0 }, [[6, '@pay', { o: 1 }, 260]]);
  sc.play('h0', {}, [[2, '@lost', { o: 0 }, 160, -200]]); sc.play('h1', { o: 0 }, [[2, '@lost', { o: 1 }, 250, -360], [4, '@paid', { o: 0 }, 160, 200]]); sc.play('h2', { o: 0 }, [[4, '@paid', { o: 1 }, 250], [6, '@pay', { o: 0 }, 160, 200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Retries'], ['A retry is a second try', 'after a failed call'], { on: 5, wait: '@second+400' }, '@retry', 104) + t.promise(92, 400, [['Which errors deserve one', '@errors'], ['How long to wait', '@long'], ['How to pay only once', '@pay']], 6) };
  };
})();

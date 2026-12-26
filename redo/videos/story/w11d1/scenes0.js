/* Step 1, the opening in three parts: a customer in his hallway, the phone with the page of a product (first "Coming soon", then "Ready" and a button to buy it), and the page of a free AI model. This page goes away, and the license stands there as a real page: its last line does not permit a paid product.
   At the title the license of another model has a green line in this place. */
(function () {
  var k = KIT, S = k.S, t = k.studio, RULE = ['You may download it', 'You may change it', 'You may use it at home', 'Not for paid products'], sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, H = 62, STEP = 70, Y0 = y + 66, end = y + 384;
    var row = function (id, i, c, sign) { var v = Y0 + i * STEP; return T.g(id, T.svg(T.box(x + 10, v, w - 20, H, 11, c, 1.2, '#A9B9D6') + (sign ? T[sign](x + w - 40, v + H / 2, 15) : '')), x + w / 2, v + H / 2); }, rule = function (id, i, s, c) { return T.g(id, T.row(x + 58, Y0 + i * STEP, H, s, 25, { b: 1, c: c })); };
    var prod = function (id, c, s, col) { return T.g(id, T.svg(T.box(x, end, w, 110, 14, c, 1.4)) + T.t(x + 20, end + 17, 'Your product, 3 months of work', 22, { c: T.MUT }) + T.t(x + 20, end + 52, s, 31, { b: 2, c: col })); };
    var cube = '<g transform="translate(' + (x + w / 2) + ' ' + (y + 124) + ')" stroke="' + T.INK + '" stroke-width="1.8" stroke-linejoin="round"><path d="M0-84 78-42V42L0 84-78 42V-42Z" fill="#FFFFFF"/><path d="M0 0 78-42V42L0 84Z" fill="#A9C2EA"/><path d="M0 0-78-42V42L0 84Z" fill="#DCE8FA"/></g>';
    return T.top('h0', '', 'It comes with the model') + T.top('h1', '', 'Nobody read it') + T.top('h2', '', 'A text with four rules') + T.top('h3', '', 'Free, but not for sale', T.CLAY) + T.top('h4', '', 'Read it first')
      + T.g('in', T.svg(T.box(x, y, w, 366, 14, '#FFFFFF', 1.5)) + T.g('la', T.t(x + 20, y + 15, 'License of this model', 27, { b: 2 })) + T.g('lb', T.t(x + 20, y + 15, 'License of another model', 27, { b: 2 }))
        + row('r0', 0, '#F3F6FB') + row('g0', 0, '#CFE8DF', 'tick') + row('r1', 1, '#F3F6FB') + row('g1', 1, '#CFE8DF', 'tick') + row('r2', 2, '#F3F6FB') + row('g2', 2, '#CFE8DF', 'tick') + row('r3', 3, '#F3F6FB') + row('b3', 3, '#F6D5CB', 'cross') + row('g3', 3, '#CFE8DF', 'tick')
        + [0, 1, 2, 3].map(function (i) { return T.row(x + 28, Y0 + i * STEP, H, (i + 1) + '.', 25, { c: T.MUT, b: 1 }); }).join('') + rule('t0', 0, RULE[0]) + rule('t1', 1, RULE[1]) + rule('t2', 2, RULE[2]) + rule('t3', 3, RULE[3]) + rule('t4', 3, 'For paid products too')
        + prod('p0', '#DCE5F2', 'Ready') + prod('p1', '#F6D5CB', 'You cannot sell it', T.CLAY) + prod('p2', '#CFE8DF', 'You can sell it', '#23614A'))
      + T.g('door', T.svg(T.box(x, y, w, 494, 14, '#C6D9F6', 1.6) + cube) + T.t(x, y + 224, 'AI model', 34, { b: 2, w: w, al: 'center' }) + T.g('ev', T.t(x, y + 274, 'Everybody can download it', 23, { c: T.MUT, w: w, al: 'center' })) + T.g('fr', T.bar('dl', x + w / 2 - 110, y + 328, 220, 60, 'Free', { fill: T.BLUE, c: '#FFFFFF', b: 2, mid: 1, z: 28, r: 18, sw: 0 }), x + w / 2, y + 358)
        + T.bar('li', x + 20, y + 414, w - 40, 60, 'License', { fill: '#FFFFFF', b: 1, z: 25, right: 'not opened', rw: 160, rz: 23, rc: T.MUT, rb: 0 }), x, y + 247);
  };
  // the page of the product on the phone: a bar fills while the team builds, then the customer can buy it, and at the end not
  var body = function (b, T) {
    var x = b.x, y = b.y - 2, w = b.w, cx = x + w / 2;
    return T.svg(T.box(x, y, w, 144, 14, '#DCE7F8', 1.3, '#A9B9D6') + T.box(cx - 66, y + 24, 132, 96, 10, '#FFFFFF', 1.6) + '<path d="M' + (cx - 66) + ' ' + (y + 46) + 'h132" stroke="' + T.INK + '" stroke-width="1.4"/>' + T.box(cx - 52, y + 58, 46, 48, 6, '#C6D9F6', 0) + T.box(cx + 6, y + 60, 46, 10, 5, '#A9C2EA', 0) + T.box(cx + 6, y + 78, 46, 10, 5, '#DCE5F2', 0) + T.box(cx + 6, y + 96, 30, 10, 5, '#DCE5F2', 0))
      + T.sum('s0', x, y + 158, w, 'The new product', 'Coming soon', { z: 32 }) + T.sum('s1', x, y + 158, w, 'The new product', 'Ready', { z: 32, ok: 1 }) + T.load('ld', x, y + 272, w, .1) + T.line('pr', x, y + 304, w, 'Price', '$20')
      + T.btn('b0', x, y + 366, w, 'Buy', { off: 1 }) + T.btn('b1', x, y + 366, w, 'Buy') + T.btn('b2', x, y + 366, w, 'Not for sale', { bad: 1 }) + T.tap('tp', x + w - 60, y + 392);
  };
  sc = k.scr({ id: 'l1', pair: 'cu10-hallway', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Your product', icon: function (x, y) { return '<path d="M' + (x - 9) + ' ' + (y - 7) + 'h18v14h-18zM' + (x - 9) + ' ' + (y - 2.5) + 'h18" fill="#fff" stroke="#24345A" stroke-width="1.4" stroke-linejoin="round"/>'; }, sad: [4, '@cannot'], three: [1, '@model'], off: [6, '@open'], head: 'The license of the model', panelFont: 'text', panel: panel, field: false, ray: [1, '@team'], body: body });
  sc.play('ldb', {}, [[2, '@build', { x: 218 }, 1700]]); sc.play('s0', {}, [[2, '@months', { o: 0 }, 140, -200]]); sc.play('s1', { o: 0 }, [[2, '@months', { o: 1 }, 240, -340]]); sc.play('b0', {}, [[2, '@months', { o: 0 }, 140, -200]]);
  sc.play('b1', { o: 0 }, [[2, '@months', { o: 1 }, 240, -340], [2, '@wants', { s: .95 }, 120, -40], [2, '@wants', { s: 1 }, 140, -220], [4, '@sell', { o: 0 }, 140, 160]]); sc.play('tp', { s: 1.6, o: 0 }, [[2, '@wants', { s: 1, o: 1 }, 220, 180], [2, '@wants', { s: 1.5, o: 0 }, 260, -260]]); sc.play('b2', { o: 0 }, [[4, '@sell', { o: 1 }, 260]]);
  sc.play('fr', { s: .7, o: 0 }, [[1, '@free', { s: 1, o: 1 }, 300]]); sc.play('ev', { in: 1 }, [[1, '@everybody', {}, 320]]); sc.play('h0', {}, [[2, '@first', { o: 0 }, 160]]); sc.play('li', {}, [[2, '@first', { s: 1.04 }, 200, -160], [2, '@first', { s: 1 }, 240, -380]]);
  sc.play('t3', {}, [[7, '@license', { o: 0 }, 140, 60]]); sc.play('t4', { o: 0 }, [[7, '@license', { o: 1 }, 260, -100]]);
  sc.play('door', {}, [[3, '@license', { ry: -89.5 }, 700, 200], [3, '@license', { o: 0 }, 10]]); sc.play('in', { o: 0 }, [[3, '@license', { o: 1 }, 20, 220]]);
  [1, 2].forEach(function (i) { sc.play('g' + i, { o: 0 }, [[3, '@rules', { o: 1 }, 260, -i * 260]]); });
  sc.play('b3', { o: 0 }, [[4, '@not', { o: 1 }, 260], [5, '@may', { s: 1.03 }, 200], [5, '@not', { s: 1 }, 260], [7, '@license', { o: 0 }, 180]]); sc.play('g3', { o: 0 }, [[7, '@license', { o: 1 }, 280, -100]]);
  sc.play('g0', { o: 0 }, [[3, '@rules', { o: 1 }, 260], [5, '@download', { s: 1.03 }, 200], [5, '@free', { s: 1 }, 260]]);
  sc.play('p0', {}, [[4, '@cannot', { o: 0 }, 160]]); sc.play('p1', { o: 0 }, [[4, '@cannot', { o: 1 }, 260, -120], [7, '@choose', { o: 0 }, 160]]); sc.play('p2', { o: 0 }, [[7, '@choose', { o: 1 }, 260, -120]]);
  sc.play('la', {}, [[7, '@license', { o: 0 }, 160, 200]]); sc.play('lb', { o: 0 }, [[7, '@license', { o: 1 }, 260]]);
  sc.play('h1', { o: 0 }, [[2, '@first', { o: 1 }, 260, -170], [3, '@license', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@license', { o: 1 }, 260, -160], [4, '@paid', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[4, '@paid', { o: 1 }, 260, -160], [6, '@who', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[6, '@who', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Open and', 'closed models'], ['Who holds the model,', 'and what you may do with it'], { on: 6, wait: '@open+300' }, '@who', 92) + t.promise(92, 440, [['Compare the two kinds', '@compare'], ['Read a license', '@read'], ['Choose with your own test', '@choose']], 7) };
  };
})();

/* Step 1, the opening in three parts: a customer in his hallway, the phone with the page of a product (first "Coming soon", then "Ready" and a button to buy it), and a wooden box with a free AI model. The small label of the box is its license. The label comes near and is a real page: its last line does not permit a paid product.
   At the title the license of another model has a green line in this place. */
(function () {
  var k = KIT, S = k.S, t = k.studio, RULE = ['You may download it', 'You may change it', 'You may use it at home', 'Not for paid products'], sc;
  // the panel is a wooden box with the AI model in it. The license is the small label at its corner, and nobody reads it. Then the label comes near and is a full page
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 94, bh = 392, px = x + 24, pw = w - 48, py = y + 9, ph = 374, H = 64, STEP = 73, Y0 = py + 66, end = y + bh + 18, lx = x + w - 24 - 14 - 184, ly = y + bh - 34 - 14 - 146;
    var row = function (id, i, c, sign) { var v = Y0 + i * STEP; return T.g(id, T.svg(T.box(px + 12, v, pw - 24, H, 4, c, 0) + (sign ? T[sign](px + pw - 40, v + H / 2, 15) : '')), px + pw / 2, v + H / 2); }, rule = function (id, i, s) { return T.g(id, T.row(px + 58, Y0 + i * STEP, H, s, 25, { b: 1 })); };
    var prod = function (id, c, s, col) { return T.g(id, T.svg(T.box(x, end, w, 114, 6, c, 1.6)) + T.t(x + 24, end + 18, 'Your product, 3 months of work', 22, { c: T.MUT }) + T.t(x + 24, end + 53, s, 31, { b: 2, c: col })); };
    var nail = function (X, Y) { return d.disc(X, Y, 2.6, '#fff', 1.1); };
    return T.top('h0', '', 'It comes with the model') + T.top('h1', '', 'Nobody read it') + T.top('h2', '', 'A text with four rules') + T.top('h3', '', 'Free, but not for sale', T.CLAY) + T.top('h4', '', 'Read it first')
      + T.svg(T.box(x + 2, y + 2, w - 4, bh - 4, 0, d.c.pale, 1.5) + d.many(6, function (i) { var v = y + 34 + i * 54, q = d.rnd(i + 3); return d.line('M' + (x + 24) + ' ' + v + 'h' + (w - 48), 0, 1.4) + (i === 1 || i === 2 ? '' : d.line('M' + (x + 40 + 60 * q()) + ' ' + (v + 17) + 'h' + (70 + 60 * q()) + 'm' + (30 + 40 * q()) + ' 0h' + (30 + 40 * q()) + 'M' + (x + 60 + 90 * q()) + ' ' + (v + 37) + 'h' + (110 + 60 * q()), '#D5DFF0', 1.4)); })
        + T.box(x, y, w, 34, 0, d.c.blue, 1.7) + T.box(x, y + bh - 34, w, 34, 0, d.c.blue, 1.7) + T.box(x, y, 24, bh, 0, d.c.mid, 1.7) + T.box(x + w - 24, y, 24, bh, 0, d.c.mid, 1.7) + d.many(7, function (i) { return i === 0 || i === 6 ? nail(x + 12, i ? y + bh - 17 : y + 17) + nail(x + w - 12, i ? y + bh - 17 : y + 17) : nail(x + 12, y + 34 + (i - .5) * 54) + nail(x + w - 12, y + 34 + (i - .5) * 54); }))
      + T.g('ct', T.row(x, y + 88, 54, 'AI model', 42, { b: 2, w: w, al: 'center' }) + T.g('ev', T.row(x, y + 142, 54, 'Everybody can download it', 24, { w: w, al: 'center' })) + T.bar('fr', x + 48, ly + 38, 148, 66, 'Free', { fill: T.BLUE, c: '#FFFFFF', b: 2, mid: 1, z: 30, r: 6, sw: 0 }))
      + T.g('li', T.svg(T.box(lx, ly, 184, 146, 2, '#fff', 1.5) + d.line('M' + (lx + 16) + ' ' + (ly + 76) + 'h152', '#8FA8D2', 1.2) + d.text(lx + 16, ly + 88, 152, 5, 10, 5)) + T.t(lx + 16, ly + 12, 'License', 23, { b: 2 }) + T.t(lx + 16, ly + 42, 'not opened', 20.5, { c: T.MUT }), lx + 92, ly + 73)
      + T.g('in', T.svg(T.box(px, py, pw, ph, 3, '#FFFFFF', 1.7)) + T.g('la', T.t(px + 24, py + 17, 'License of this model', 27, { b: 2 })) + T.g('lb', T.t(px + 24, py + 17, 'License of another model', 27, { b: 2 }))
        + T.svg([0, 1, 2, 3].map(function (i) { return d.line('M' + (px + 12) + ' ' + (Y0 - 4 + i * STEP) + 'h' + (pw - 24), '#BFD0EE', 1.3); }).join(''))
        + row('g0', 0, '#CFE8DF', 'tick') + row('g1', 1, '#CFE8DF', 'tick') + row('g2', 2, '#CFE8DF', 'tick') + row('b3', 3, '#F6D5CB', 'cross') + row('g3', 3, '#CFE8DF', 'tick')
        + [0, 1, 2, 3].map(function (i) { return T.row(px + 26, Y0 + i * STEP, H, (i + 1) + '.', 25, { c: T.MUT, b: 1 }); }).join('') + rule('t0', 0, RULE[0]) + rule('t1', 1, RULE[1]) + rule('t2', 2, RULE[2]) + rule('t3', 3, RULE[3]) + rule('t4', 3, 'For paid products too'), px + pw / 2, py + ph / 2)
      + prod('p0', '#DCE6F6', 'Ready') + prod('p1', '#F6D5CB', 'You cannot sell it', T.CLAY) + prod('p2', '#CFE8DF', 'You can sell it', '#23614A');
  };

  // the page of the product on the phone: a bar fills while the team builds, then the customer can buy it, and at the end not
  var body = function (b, T) {
    var x = b.x, y = b.y - 2, w = b.w, cx = x + w / 2;
    return T.svg(T.box(x, y, w, 144, 14, '#DCE7F8', 1.3, '#A9B9D6') + T.box(cx - 66, y + 24, 132, 96, 10, '#FFFFFF', 1.6) + '<path d="M' + (cx - 66) + ' ' + (y + 46) + 'h132" stroke="' + T.INK + '" stroke-width="1.4"/>' + T.box(cx - 52, y + 58, 46, 48, 6, '#C6D9F6', 0) + T.box(cx + 6, y + 60, 46, 10, 5, '#A9C2EA', 0) + T.box(cx + 6, y + 78, 46, 10, 5, '#DCE5F2', 0) + T.box(cx + 6, y + 96, 30, 10, 5, '#DCE5F2', 0))
      + T.sum('s0', x, y + 158, w, 'The new product', 'Coming soon', { z: 32 }) + T.sum('s1', x, y + 158, w, 'The new product', 'Ready', { z: 32, ok: 1 }) + T.load('ld', x, y + 272, w, .1) + T.line('pr', x, y + 304, w, 'Price', '$20')
      + T.btn('b0', x, y + 366, w, 'Buy', { off: 1 }) + T.btn('b1', x, y + 366, w, 'Buy') + T.btn('b2', x, y + 366, w, 'Not for sale', { bad: 1 }) + T.tap('tp', x + w - 60, y + 392);
  };
  sc = k.scr({ id: 'l1', open: 1, pair: 'cu10-hallway', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Your product', icon: function (x, y) { return '<path d="M' + (x - 9) + ' ' + (y - 7) + 'h18v14h-18zM' + (x - 9) + ' ' + (y - 2.5) + 'h18" fill="#fff" stroke="#24345A" stroke-width="1.4" stroke-linejoin="round"/>'; }, sad: [4, '@cannot'], three: [1, '@model'], off: [6, '@open'], cue: { want: ['Free for each use', [1, '@free']], got: ['Not for paid products', [4, '@not']] }, head: 'The license of the model', panelFont: 'text', panel: panel, field: false, ray: [1, '@team'], body: body });
  sc.play('ldb', {}, [[2, '@build', { x: 218 }, 1700]]); sc.play('s0', {}, [[2, '@months', { o: 0 }, 140, -200]]); sc.play('s1', { o: 0 }, [[2, '@months', { o: 1 }, 240, -340]]); sc.play('b0', {}, [[2, '@months', { o: 0 }, 140, -200]]);
  sc.play('b1', { o: 0 }, [[2, '@months', { o: 1 }, 240, -340], [2, '@wants', { s: .95 }, 120, -40], [2, '@wants', { s: 1 }, 140, -220], [4, '@sell', { o: 0 }, 140, 160]]); sc.play('tp', { s: 1.6, o: 0 }, [[2, '@wants', { s: 1, o: 1 }, 220, 180], [2, '@wants', { s: 1.5, o: 0 }, 260, -260]]); sc.play('b2', { o: 0 }, [[4, '@sell', { o: 1 }, 260]]);
  sc.play('fr', { s: .7, o: 0 }, [[1, '@free', { s: 1, o: 1 }, 300]]); sc.play('ev', { in: 1 }, [[1, '@everybody', {}, 320]]); sc.play('h0', {}, [[2, '@first', { o: 0 }, 160]]); sc.play('li', {}, [[2, '@first', { s: 1.04 }, 200, -160], [2, '@first', { s: 1 }, 240, -380], [3, '@license', { o: 0 }, 120, 120]]);
  sc.play('t3', {}, [[7, '@license', { o: 0 }, 140, 60]]); sc.play('t4', { o: 0 }, [[7, '@license', { o: 1 }, 260, -100]]);
  sc.play('ct', {}, [[3, '@license', { o: 0 }, 200, 200]]); sc.play('in', { x: 96, y: 88, s: .46, o: 0 }, [[3, '@license', { o: 1 }, 100, 220], [3, '@license', { x: 0, y: 0, s: 1 }, 600, 120]]);
  [1, 2].forEach(function (i) { sc.play('g' + i, { o: 0 }, [[3, '@rules', { o: 1 }, 260, -i * 260]]); });
  sc.play('b3', { o: 0 }, [[4, '@not', { o: 1 }, 260], [5, '@may', { s: 1.03 }, 200], [5, '@not', { s: 1 }, 260], [7, '@license', { o: 0 }, 180]]); sc.play('g3', { o: 0 }, [[7, '@license', { o: 1 }, 280, -100]]);
  sc.play('g0', { o: 0 }, [[3, '@rules', { o: 1 }, 260], [5, '@download', { s: 1.03 }, 200], [5, '@free', { s: 1 }, 260]]);
  sc.play('p0', { in: 1 }, [[2, '@months', {}, 320, -340], [4, '@cannot', { o: 0 }, 160]]); sc.play('p1', { o: 0 }, [[4, '@cannot', { o: 1 }, 260, -120], [7, '@choose', { o: 0 }, 160]]); sc.play('p2', { o: 0 }, [[7, '@choose', { o: 1 }, 260, -120]]);
  sc.play('la', {}, [[7, '@license', { o: 0 }, 160, 200]]); sc.play('lb', { o: 0 }, [[7, '@license', { o: 1 }, 260]]);
  sc.play('h1', { o: 0 }, [[2, '@first', { o: 1 }, 260, -170], [3, '@license', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@license', { o: 1 }, 260, -160], [4, '@paid', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[4, '@paid', { o: 1 }, 260, -160], [6, '@open', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[6, '@who', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Open and', 'closed models'], ['Who holds the model,', 'and what you may do with it'], { on: 6, wait: '@open+300' }, '@who', 92) + t.promise(92, 440, [['Compare the two kinds', '@compare'], ['Read a license', '@read'], ['Choose with your own test', '@choose']], 7) };
  };
})();

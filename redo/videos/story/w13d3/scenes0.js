/* Step 1, the opening in three parts: Zoe at her desk, her messages with Kate and later her bill, and behind the scene the package. The app goes from the laptop of Zoe into the package, and the secret key goes in too.
   Then the package lies in a public store, everybody can download it, and a stranger takes the key out of a copy. At the title the packages have no key: it lies in the safe of the server. */
(function () {
  var k = KIT, S = k.S, t = k.studio, STEP = 108, H = 100, BH = 48, TOP = 62, sc, HY = TOP + 3 * STEP + 6, home = [0, 1, 2].map(function (i) { return HY + 46 - (TOP + i * STEP + 42); });
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y0 = B.y + 118, y = y0 + TOP, hy = y0 + HY, HH = 106, tw = 100, kw = 164, kx = x + w - 20 - kw, ky = function (i) { return y + i * STEP + 42; };
    var key = function (v, h, c) { return '<circle cx="' + (v + 22) + '" cy="' + (h + 17) + '" r="6.500" fill="none" stroke="' + c + '" stroke-width="3.500"/><path d="M' + (v + 22) + ' ' + (h + 24) + 'v13m0-4h6" stroke="' + c + '" stroke-width="3.500" fill="none" stroke-linecap="round"/>'; };
    var pack = function (i) { var v = y + i * STEP, r = function (c) { return T.svg(T.box(x + 8, v, w - 16, H, 13, c, 1.4)); }; return T.g('p' + i, r('#E4ECF9') + '<div class="a" id="' + T.id('pg' + i) + '" style="inset:0">' + r('#CFE8DF') + '</div>' + T.row(x + 24, v + 6, 32, i ? 'Copy ' + i : 'Package', 21, { c: '#33445F' })) + T.bar('a' + i, x + 20, ky(i), tw, BH, 'App', { fill: '#C6D9F6', mid: 1, z: 23, b: 1 }); };
    var ring = function (i) { return T.g('k' + i, T.svg(T.box(kx, ky(i), kw, BH, 11, '#FFFFFF', 1.3)) + '<div class="a" id="' + T.id('kc' + i) + '" style="inset:0">' + T.svg(T.box(kx, ky(i), kw, BH, 11, '#F6D5CB', 1.3)) + '</div>' + T.svg(key(kx, ky(i), '#24345A')) + T.row(kx + 38, ky(i), BH, 'Secret key', 21, { b: 1 })); };
    var base = function (id, fill, s, c) { return T.g(id, T.svg(T.box(x, hy, w, HH, 14, fill, 1.5)) + T.row(x + 18, hy + 7, 32, s, 22, { b: 1, c: c }), x + w / 2, hy + HH / 2); };
    var frame = function (id, c, st) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + T.svg(T.box(x, y0, w, TOP + 3 * STEP - 2, 16, c, 1.5, st)) + '</div>'; }, name = function (id, a, b, c) { return T.g(id, T.t(x + 18, y0 + 5, a, 22, { b: 2, c: c }) + T.t(x + 18, y0 + 30, b, 20.5, { c: c || T.MUT })); };
    return T.top('h1', '', 'On one laptop') + T.top('h2', '', 'All in one package') + T.top('h3', '', 'A key in each copy', T.CLAY) + T.top('h4', '', 'The key stays out')
      + frame('f0', '#F3F6FB', '#8EA3C6') + frame('f1', '#FBEAE4', '#A03E28') + frame('f2', '#E9F5EF', '#2F7D55') + name('n0', 'For the server', 'one package with the app') + name('n1', 'Public store', 'everybody can download', T.CLAY) + name('n2', 'Public store', 'no key in the package', '#23614A')
      + T.svg([0, 1, 2].map(function (i) { return T.dash(x + 8, y + i * STEP, w - 16, H, 13); }).join('')) + base('b1', '#DCE5F2', 'Laptop of Zoe') + base('b2', '#F6D5CB', 'A stranger', T.CLAY) + base('b3', '#CFE8DF', 'Safe on the server', '#23614A')
      + pack(2) + pack(1) + pack(0) + ring(2) + ring(1) + ring(0);
  };
  // the bill under the messages: a card of the AI model, no message
  var body = function (b, T) {
    var x = b.x, w = b.w, v = b.y + 404;
    return T.g('bl', T.svg(T.box(x, v, w, 136, 14, '#F3F6FB', 1.4)) + T.t(x + 18, v + 14, 'Bill: AI model, this month', 20.5, { c: T.MUT }) + T.load('ld', x + 18, v + 52, w - 36, .08, { bad: 1 })) + T.g('no', T.svg(T.cross(x + 31, v + 103, 13)) + T.row(x + 54, v + 87, 32, 'Not my calls', 24, { b: 2, c: T.CLAY }));
  };
  sc = k.scr({ id: 'q1', pair: 'zoe-office', clean: 1, screen: 'window', title: 'Messages', tag: 'Zoe, developer', sad: [4, '@stranger'], three: [0], off: [5, '@has'], x: 424, wide: 360, panelWidth: 352, shift: { x: 100 }, panel: panel, body: body,
    chat: [{ me: ['This is my new app.'], on: [0] }, { from: 'Kate, manager', it: ['Can I try your app?'], on: [1, '@can'] }, { me: ['It runs only', 'on my laptop.'], on: [2, '@runs'] }, { me: ['Now it is on a server.'], on: [3, '@server'] }] });
  sc.play('bl', { in: 1 }, [[4, '@uses', {}]]); sc.play('ldb', {}, [[4, '@model', { x: 262 }, 1500]]); sc.play('ld', {}, []); sc.play('no', { in: 1 }, [[4, '@pays', {}]]);
  sc.play('h1', {}, [[2, '@packs', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[2, '@packs', { o: 1 }, 260], [4, '@stranger', { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[4, '@stranger', { o: 1 }, 260], [5, '@deploy', { o: 0 }, 180, 180]]); sc.play('h4', { o: 0 }, [[5, '@deploy', { o: 1 }, 260]]);
  // the frame around the packages: for the server, then the public store, then the store with no key
  sc.play('n0', {}, [[4, '@public', { o: 0 }, 160, 160]]); sc.play('n1', { o: 0 }, [[4, '@public', { o: 1 }, 260], [5, '@deploy', { o: 0 }, 160, 160]]); sc.play('n2', { o: 0 }, [[5, '@deploy', { o: 1 }, 260]]); sc.fade('f1', 0, [[4, '@public', 1, 300]]); sc.fade('f2', 0, [[5, '@deploy', 1, 300]]);
  // the app goes from the laptop into the package, then the key
  sc.play('p0', { o: 0 }, [[2, '@packs', { o: 1 }, 300, 300]]); sc.play('a0', { y: home[0] }, [[2, '@app', { s: 1.06 }, 220], [2, '@runs', { s: 1 }, 240], [2, '@packs', { y: 0 }, 800]]);
  sc.play('k0', { y: home[0] }, [[3, '@secret', { s: 1.06 }, 220], [3, '@goes', { y: 0, s: 1 }, 760, 60], [5, '@deploy', { o: 0 }, 200]]);
  // two copies come out of the package, and the key of the last one goes to a stranger
  [1, 2].forEach(function (i) { var F = { y: -i * STEP, o: 0 }, on = [4, '@store', { o: 1 }, 40, 160], go = [4, '@store', { y: 0 }, 620, 120]; sc.play('p' + i, F, [on, go]); sc.play('a' + i, F, [on, go]); sc.play('k' + i, F, [on, go].concat(i === 2 ? [[4, '@takes', { y: home[2] }, 760, 100]] : [[5, '@deploy', { o: 0 }, 200]])); });
  [0, 1, 2].forEach(function (i) { sc.fade('kc' + i, 0, [[4, '@stranger', 1, 300]].concat(i === 2 ? [[5, '@deploy', 0, 300]] : [])); sc.fade('pg' + i, 0, [[5, '@deploy', 1, 400]]); });
  sc.play('b1', {}, [[1, '@developer', { s: 1.03 }, 240], [1, '@wants', { s: 1 }, 260], [4, '@stranger', { o: 0 }, 160]]); sc.play('b2', { o: 0 }, [[4, '@stranger', { o: 1 }, 260, -120], [5, '@deploy', { o: 0 }, 160]]); sc.play('b3', { o: 0 }, [[5, '@deploy', { o: 1 }, 260, -120]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Deploy'], ['Put an app on a server', 'for other people'], { on: 5, wait: '@has+800' }, '@deploy', 104) + t.promise(92, 400, [['Pack an app', '@pack'], ['Keep the keys out', '@keys'], ['Test the public link', '@test']], 6) };
  };
})();

/* Step 1, the opening in three parts: Zoe at her desk, her messages with Kate and later her bill, and behind the scene the package as a shipping container that opens. The app goes from the laptop of Zoe into it, and the secret key goes in too.
   Then the package lies in a public store, everybody can download it, and a stranger takes the key out of a copy. At the title the packages have no key: it lies in the safe of the server. */
(function () {
  var k = KIT, S = k.S, t = k.studio, STEP = 114, H = 110, BH = 44, TOP = 122, KEY = 46, BASE = 486, BKEY = 56, sc, home = [0, 1, 2].map(function (i) { return BASE + BKEY - (TOP + i * STEP + KEY); });
  // a shipping container that opens, and two copies of it, stacked as in a port. Below them stands the laptop of Zoe, later that of a stranger, at the end the safe of the server
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y0 = B.y, y = y0 + TOP, IN = 32, ax = x + 47, tw = 84, kx = ax + tw + 10, kw = 164, ky = function (i) { return y + i * STEP + KEY; }, by = y0 + BASE, bk = by + BKEY;
    var key = function (v, h, c) { return '<circle cx="' + (v + 22) + '" cy="' + (h + 16) + '" r="6.500" fill="none" stroke="' + c + '" stroke-width="3.500"/><path d="M' + (v + 22) + ' ' + (h + 23) + 'v13m0-4h6" stroke="' + c + '" stroke-width="3.500" fill="none" stroke-linecap="round"/>'; };
    // the wall of the container: rails, folds in the steel, four castings at the corners. leaf = one half of the closed door with its bars and handle
    var ribs = function (u, v, n, h, g) { return d.many(n, function (q) { return d.line('M' + (u + q * g) + ' ' + v + 'v' + h, 'rgba(36,52,90,.45)', 1.2); }); };
    var shell = function (v, c) { return T.svg(d.box(x, v, w, H, 3, c, 1.6) + ribs(x + 8, v + 14, 3, H - 28, 7) + ribs(x + w - 22, v + 14, 3, H - 28, 7) + d.line('M' + x + ' ' + (v + 9) + 'H' + (x + w) + 'M' + x + ' ' + (v + H - 9) + 'H' + (x + w), 0, 1.2) + d.box(x + IN - 2, v + 9, w - 2 * IN + 4, H - 18, 0, '#fff', 1.4) + [[0, 0], [w - 14, 0], [0, H - 10], [w - 14, H - 10]].map(function (q) { return d.box(x + q[0], v + q[1], 14, 10, 1.5, T.INK, 0); }).join('')); };
    var half = (w - 2 * IN + 4) / 2, leaf = function (id, s) { var u = x + IN - 2 + (s ? half : 0); return T.g(id, T.svg(d.box(u, y + 9, half, H - 18, 0, d.c.mid, 1.4) + ribs(u + 13, y + 16, 10, H - 32, (half - 26) / 9) + [.32, .68].map(function (q) { return d.box(u + half * q - 2.5, y + 12, 5, H - 24, 2, '#fff', 1.2); }).join('') + d.box(u + (s ? 12 : half - 46), y + H / 2 - 4, 34, 8, 3, T.INK, 0))); };
    var pack = function (i) { var v = y + i * STEP; return T.g('p' + i, shell(v, d.c.mid) + '<div class="a" id="' + T.id('pg' + i) + '" style="inset:0">' + shell(v, d.c.green) + '</div>' + T.row(ax, v + 14, 28, i ? 'Copy ' + i : 'Package', 21, { c: '#33445F', b: 1 }) + (i ? '' : '<div class="a" style="inset:0;clip-path:inset(0 ' + (1280 - x - w + IN - 2) + 'px 0 ' + (x + IN - 2) + 'px)">' + leaf('d0', 0) + leaf('d1', 1) + '</div>')) + T.bar('a' + i, ax, ky(i), tw, BH, 'App', { fill: '#C6D9F6', mid: 1, z: 23, b: 1, r: 5 }); };
    var ring = function (i) { return T.g('k' + i, T.svg(d.box(kx, ky(i), kw, BH, 5, '#FFFFFF', 1.3)) + '<div class="a" id="' + T.id('kc' + i) + '" style="inset:0">' + T.svg(d.box(kx, ky(i), kw, BH, 5, '#F6D5CB', 1.3)) + '</div>' + T.svg(key(kx, ky(i), '#24345A')) + T.row(kx + 38, ky(i), BH, 'Secret key', 21, { b: 1 })); };
    var laptop = function (id, c, s, col) { return T.g(id, T.svg(d.box(x + 24, by, w - 48, 124, 9, T.INK, 0) + d.box(x + 33, by + 9, w - 66, 108, 3, c, 0) + d.shape('M' + x + ' ' + (by + 124) + 'H' + (x + w) + 'l-10 15H' + (x + 10) + 'Z', d.c.mid, 1.6) + d.box(x + w / 2 - 34, by + 124, 68, 5, 2, T.INK, 0)) + T.row(x + 24, by + 15, 30, s, 22, { b: 1, c: col, w: w - 48, al: 'center' }), x + w / 2, by + 70); };
    var safe = T.g('b3', T.svg(d.box(x + 40, by + 132, 34, 8, 0, T.INK, 0) + d.box(x + w - 74, by + 132, 34, 8, 0, T.INK, 0) + d.box(x + 14, by - 4, w - 28, 136, 8, d.c.green, 1.7) + d.box(x + 24, by + 6, w - 48, 116, 4, '#EAF6F1', 1.3) + d.box(x + 8, by + 18, 12, 26, 3, d.c.ok, 1.2) + d.box(x + 8, by + 84, 12, 26, 3, d.c.ok, 1.2) + d.disc(x + 82, by + 82, 24, '#fff', 1.6) + d.dial(x + 82, by + 82, 21, 24, 6) + d.disc(x + 82, by + 82, 5, T.INK, 0)) + T.row(x + 24, by + 14, 30, 'Safe on the server', 22, { b: 1, c: '#1F5F40', w: w - 48, al: 'center' }), x + w / 2, by + 60);
    var name = function (id, a, b, c) { return T.g(id, T.row(x + 2, y0 + 88, 28, '<span style="font-weight:var(--h2)">' + a + '</span>' + b, 21.5, { c: c })); };
    return T.top('h1', '', 'On one laptop') + T.top('h2', '', 'All in one package') + T.top('h3', '', 'A key in each copy', T.CLAY) + T.top('h4', '', 'The key stays out')
      + name('n0', 'For the server', '') + name('n1', 'Public store', ' for everybody', T.CLAY) + name('n2', 'Public store', ', no key inside', '#1F5F40')
      + T.svg([0, 1, 2].map(function (i) { return T.dash(x + 1, y + i * STEP + 1, w - 2, H - 2, 3); }).join('')) + laptop('b1', '#fff', 'Laptop of Zoe') + laptop('b2', d.c.clay, 'A stranger', T.CLAY) + safe
      + pack(2) + pack(1) + pack(0) + ring(2) + ring(1) + ring(0);
  };
  // the bill under the messages: a card of the AI model, no message
  var body = function (b, T) {
    var x = b.x, w = b.w, v = b.y + 404;
    return T.g('bl', T.svg(T.box(x, v, w, 136, 14, '#F3F6FB', 1.4)) + T.t(x + 18, v + 14, 'Bill: AI model, this month', 20.5, { c: T.MUT }) + T.load('ld', x + 18, v + 52, w - 36, .08, { bad: 1 })) + T.g('no', T.svg(T.cross(x + 31, v + 103, 13)) + T.row(x + 54, v + 87, 32, 'Not my calls', 24, { b: 2, c: T.CLAY }));
  };
  sc = k.scr({ id: 'q1', open: 1, pair: 'zoe-office', clean: 1, screen: 'window', title: 'Messages', tag: 'Zoe, developer', sad: [4, '@stranger'], three: [0], off: [5, '@has'], cue: { want: ['Kate tries the app', [1, '@try']], got: ['A stranger has the key', [4, '@stranger']] }, x: 424, wide: 360, panelWidth: 352, shift: { x: 100 }, panel: panel, body: body,
    chat: [{ me: ['This is my new app.'], on: [0] }, { from: 'Kate, manager', it: ['Can I try your app?'], on: [1, '@can'] }, { me: ['It runs only', 'on my laptop.'], on: [2, '@runs'] }, { me: ['Now it is on a server.'], on: [3, '@server'] }] });
  sc.play('bl', { in: 1 }, [[4, '@uses', {}]]); sc.play('ldb', {}, [[4, '@model', { x: 262 }, 1500]]); sc.play('ld', {}, []); sc.play('no', { in: 1 }, [[4, '@pays', {}]]);
  sc.play('h1', {}, [[2, '@packs', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[2, '@packs', { o: 1 }, 260], [4, '@stranger', { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[4, '@stranger', { o: 1 }, 260], [5, '@has', { o: 0 }, 180]]); sc.play('h4', { o: 0 }, [[5, '@deploy', { o: 1 }, 260]]);
  // the frame around the packages: for the server, then the public store, then the store with no key
  sc.play('n0', { o: 0 }, [[2, '@server', { o: 1 }, 260], [4, '@public', { o: 0 }, 160, 160]]); sc.play('n1', { o: 0 }, [[4, '@public', { o: 1 }, 260], [5, '@has', { o: 0 }, 160]]); sc.play('n2', { o: 0 }, [[5, '@deploy', { o: 1 }, 260]]);
  // the app goes from the laptop into the package, then the key
  sc.play('p0', { o: 0 }, [[2, '@server', { o: 1 }, 300]]); sc.play('d0', {}, [[2, '@packs', { x: -146 }, 460, 160]]); sc.play('d1', {}, [[2, '@packs', { x: 146 }, 460, 160]]); sc.play('a0', { y: home[0] }, [[2, '@app', { s: 1.06 }, 220], [2, '@runs', { s: 1 }, 240], [2, '@packs', { y: 0 }, 700, -320]]);
  sc.play('k0', { y: home[0] }, [[3, '@secret', { s: 1.06 }, 220], [3, '@goes', { y: 0, s: 1 }, 760, 60], [5, '@deploy', { o: 0 }, 200]]);
  // two copies come out of the package, and the key of the last one goes to a stranger
  [1, 2].forEach(function (i) { var F = { y: -i * STEP, o: 0 }, on = [4, '@store', { o: 1 }, 40, 160], go = [4, '@store', { y: 0 }, 620, 120]; sc.play('p' + i, F, [on, go]); sc.play('a' + i, F, [on, go]); sc.play('k' + i, F, [on, go].concat(i === 2 ? [[4, '@takes', { y: home[2] }, 760, 100]] : [[5, '@deploy', { o: 0 }, 200]])); });
  [0, 1, 2].forEach(function (i) { sc.fade('kc' + i, 0, [[4, '@stranger', 1, 300]].concat(i === 2 ? [[5, '@deploy', 0, 300]] : [])); sc.fade('pg' + i, 0, [[5, '@deploy', 1, 400]]); });
  sc.play('b1', {}, [[1, '@developer', { s: 1.03 }, 240], [1, '@wants', { s: 1 }, 260], [4, '@stranger', { o: 0 }, 160]]); sc.play('b2', { o: 0 }, [[4, '@stranger', { o: 1 }, 260, -120], [5, '@deploy', { o: 0 }, 160]]); sc.play('b3', { o: 0 }, [[5, '@deploy', { o: 1 }, 260, -120]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Deploy'], ['Put an app on a server', 'for other people'], { on: 5, wait: '@has+800' }, '@deploy', 104) + t.promise(92, 400, [['Pack an app', '@pack'], ['Keep the keys out', '@keys'], ['Test the public link', '@test']], 6) };
  };
})();

/* Step 1, the opening in three parts: a customer in her chair at the window, the phone with the market, and behind the scene a round chart of points, the offers, with the question in the middle: near means alike. A hand goes round and reads all points, and other questions wait below. Then a short way in three jumps finds a good ladder, but the best ladder stays unseen.
   At the title the search looks at a few more points near the question, and one more jump finds the best one. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NO = { o: 0 }, sc, GOOD = [16, 110], BEST = [62, -26], WAY = [[-112, -150], [-152, -52], [-70, 56], GOOD, BEST], NS = 12, NEW = [[-30, -172], [104, -128], [168, -44], [150, 82], [-172, 46], [-96, 148], [-52, -104], [122, 146]];
  var panel = function (B, T) {
    var d = T.d, cx = B.x + B.w / 2, r = 225, cy = B.y + 92 + r, s, i, lay = function (i, s) { return '<div class="a" id="' + T.id(i) + '" style="inset:0">' + s + '</div>'; }, at = function (q) { return [cx + q[0], cy + q[1]]; };
    var ladder = function (q, fill, c) { var a = at(q); return T.box(a[0] - 18, a[1] - 18, 36, 36, 8, fill, 2, c) + d.line('M' + (a[0] - 6) + ' ' + (a[1] - 12) + 'v24m12-24v24' + [-7, 0, 7].map(function (v) { return 'M' + (a[0] - 6) + ' ' + (a[1] + v) + 'h12'; }).join(''), c, 2.2); };
    var sign = function (q, dx, up, s, w, fill, c) { var a = at(q), y = a[1] + (up ? -84 : 48), x = a[0] - w / 2 + dx; return T.svg(d.line('M' + a[0] + ' ' + (a[1] + (up ? -18 : 18)) + 'V' + (up ? y + 34 : y), c, 1.8) + T.box(x, y, w, 36, 18, fill, 1.5, c)) + T.row(x, y, 36, s, 21, { b: 1, c: c, w: w, al: 'center' }); };
    // the points of the chart, in twelve parts: a hand goes round and reads one part after the other
    var P = d.field(cx, cy, r - 18, 430, 11, WAY.slice(0, 3).map(at).concat(NEW.map(at)).concat([at(GOOD).concat(27), at(BEST).concat(27), [cx, cy, 30]])).match(/<circle[^>]*>/g), part = [], near = ''; for (i = 0; i < NS; i++) part.push('');
    P.forEach(function (q) { var m = q.match(/cx="([^"]+)" cy="([^"]+)" r="([^"]+)"/), g = Math.atan2(m[1] - cx, cy - m[2]) / 6.28318; if (Math.hypot(m[1] - cx, m[2] - cy) < 86) near += d.disc(+m[1], +m[2], +m[3] + 1.1, d.c.deep, 0); part[Math.floor(((g + 1) % 1) * NS)] += d.disc(+m[1], +m[2], +m[3] + .9, d.c.deep, 0); });
    s = T.top('h1', '300,000', 'offers') + T.top('h2', '3', 'more people wait', T.CLAY) + T.top('h3', '', 'A short way') + T.top('h4', '', 'The best one is missed') + T.top('h5', '', 'A few steps, and found', '#2F7D55')
      + T.svg(d.disc(cx, cy, r, '#fff', 1.8) + d.dial(cx, cy, r, 120, 5) + d.disc(cx, cy, r - 14, d.c.pale, 1.2) + [52, 104, 156].map(function (v) { return d.disc(cx, cy, v, 'none', 1.1, '#B5C8E9'); }).join(''))
      + T.g('hn', T.svg(d.wedge(cx, cy, r - 15, 1 - 1 / NS, 1, '#D3E1F8') + d.line('M' + cx + ' ' + cy + 'V' + (cy - r + 15), d.c.deep, 2.4)), cx, cy) + T.svg(P.join('').replace(/#6E8FCB/g, '#9DB5DE')) + part.map(function (q, i) { return lay('r' + i, T.svg(q)); }).join('') + lay('pn_', T.svg(d.disc(cx, cy, 90, 'none', 2, T.BLUE) + near))
      + NEW.map(function (q, i) { var a = at(q); return T.g('t' + i, T.svg(d.disc(a[0], a[1], 5, '#fff', 2.4, d.c.deep)), a[0], a[1]); }).join('');
    s += WAY.slice(1).map(function (q, i) { var a = at(WAY[i]), b = at(q); return lay('w' + i, T.svg(d.line('M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1], T.BLUE, 3.2))); }).join('') + WAY.slice(0, 3).map(function (q, i) { var a = at(q); return lay('p' + i, T.svg(d.disc(a[0], a[1], 7, '#fff', 3, T.BLUE))); }).join('');
    s += T.g('go', T.svg(d.disc(at(WAY[0])[0], at(WAY[0])[1], 8, T.BLUE, 0)));
    s += T.svg(ladder(GOOD, '#fff', T.INK) + ladder(BEST, '#fff', T.INK)) + lay('gn', T.svg(ladder(GOOD, '#CFE8DF', '#2F7D55')) + sign(GOOD, 0, 0, 'A good ladder', 160, '#CFE8DF', '#1F5B3E')) + lay('bx', T.svg(ladder(BEST, '#F6D5CB', T.CLAY)) + sign(BEST, 0, 1, 'The best one', 146, '#F6D5CB', T.CLAY)) + lay('bn', T.svg(ladder(BEST, '#CFE8DF', '#2F7D55')) + sign(BEST, 0, 1, 'The best one', 146, '#CFE8DF', '#1F5B3E'));
    var ask = function (i, X, V, R, c, f, z) { return T.g(i, T.svg(d.disc(X, V, R, c, 1.3)) + T.row(X - R, V - R, 2 * R, '?', z, { b: 2, c: f, w: 2 * R, al: 'center' }), X, V); }, qy = B.y + 602;
    return s + ask('q', cx, cy, 20, T.BLUE, '#fff', 26) + T.g('wt', T.row(B.x + 2, qy - 22, 44, 'The line gets longer', 22, { b: 1, c: T.CLAY })) + [0, 1, 2].map(function (i) { return ask('l' + i, B.x + B.w - 120 + i * 49, qy, 21, '#DCE5F2', T.INK, 26); }).join('');
  };
  // the page of the market: a search field, the number of offers, a ring that turns over grey rows, and then the list. The best ladder is not in it
  var RT = [['Wooden ladder', '3 m'], ['Steel ladder', '4 m'], ['Garden chair', 'Wood']], barn = function (x, y) { return '<path d="M' + (x - 9) + ' ' + (y - 1) + 'l9-7.500 9 7.500v9h-18z" fill="#fff" stroke="#24345A" stroke-width="1.4" stroke-linejoin="round"/><path d="M' + (x - 3) + ' ' + (y + 8) + 'v-6h6v6" fill="#DCE7F8" stroke="#24345A" stroke-width="1.3"/>'; };
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y - 8, r = y + 196;
    return T.t(x, y, 'Find an offer', 30, { b: 2 }) + T.input('se', x, y + 48, w, ['light wooden', 'ladder']) + T.g('nr', T.t(x, y + 152, '300,000 offers', 24, { b: 2 })) + T.g('rw', T.ring('ri', x + w - 15, y + 168, 12))
      + T.g('ct', ['Tractors', 'Farm tools', 'Garden', 'Animals'].map(function (q, i) { return T.line('c' + i, x, r - 40 + i * 74, w, q, '', { h: 64, z: 22 }); }).join(''))
      + T.g('gr', T.svg([0, 1, 2, 3].map(function (i) { var v = r + i * 74; return T.box(x, v, w, 64, 11, '#EEF2F9', 0) + T.box(x + 16, v + 15, 130, 13, 6, '#D5DEED', 0) + T.box(x + 16, v + 38, 70, 12, 6, '#D5DEED', 0); }).join('')))
      + T.g('li', RT.map(function (q, i) { var v = r + i * 74; return T.svg(T.box(x, v, w, 64, 11, '#F3F6FB', 1.3, '#A9B9D6')) + T.t(x + 16, v + 7, q[0], 22, { b: 1 }) + T.t(x + 16, v + 34, q[1], 20.5, { c: T.MUT }); }).join('')) + T.g('mi', T.svg(T.dash(x, r + 222, w, 64, 11, '#CF8F7C')) + T.row(x + 16, r + 222, 64, 'The best one: missing', 20.5, { c: T.CLAY, b: 1 }));
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu5-window', clean: 1, tag: 'Customer', app: 'Farm market', icon: barn, sad: [4, '@miss'], three: [2, '@for'], off: [5, '@vector'], cue: { want: ['The best ladder', [1, '@light']], got: ['The best one: missing', [4, '@miss']] }, panel: panel, field: false, ray: [1, '@customer'], big: { x: 0 }, body: body });
  sc.type('se', [[1, '@light'], [1, '@wooden'], [1, '@ladder']]); sc.play('nr', { in: 1 }, [[1, '@three', {}, 300]]); sc.play('ct', {}, [[1, '@light', { o: 0 }, 180, 100]]); sc.play('gr', { in: 1 }, [[1, '@ladder', {}, 300, -350], [4, '@fast', { o: 0 }, 160, 200]]);
  sc.play('rw', { o: 0 }, [[1, '@three', { o: 1 }, 300], [4, '@fast', { o: 0 }, 160, 200]]); sc.turn('ri', [[1, '@three', 2], [2, '@for', 5], [3, '@many', 6], [4, '@an', 3]]); sc.play('li', { in: 1 }, [[4, '@fast', {}, 300]]); sc.play('mi', { in: 1 }, [[4, '@miss', {}, 300]]);
  // all offers, one part after the other
  var STEP = 195, i, hand = [[2, '@reads', { o: 1 }, 160, -90]]; for (i = 0; i < NS; i++) { hand.push([2, '@reads', { rz: 360 * (i + 1) / NS }, 130, -250 - i * STEP]); sc.fade('r' + i, 0, [[2, '@reads', 1, 130, -290 - i * STEP], [4, '@index', 0, 260, 200]]); }
  hand.push([2, '@reads', { o: 0 }, 240, -400 - NS * STEP]); sc.play('hn', { o: 0 }, hand); sc.play('q', { s: .5, o: 0 }, [[2, '@question', { s: 1, o: 1 }, 300, 100]]);
  // the short way: three jumps; at the title one more
  var HOP = [[4, '@skips', 200, 380], [4, '@skips', -340, 420], [4, '@offers', 60, 460], [5, '@finds', -420, 520]], step = function (i) { return { x: WAY[i][0] - WAY[0][0], y: WAY[i][1] - WAY[0][1] }; };
  sc.play('go', { s: .4, o: 0 }, [[4, '@index', { s: 1, o: 1 }, 260, 60]].concat(HOP.map(function (q, i) { return [q[0], q[1], step(i + 1), q[3], q[2]]; })));
  HOP.forEach(function (q, i) { sc.fade('w' + i, 0, [[q[0], q[1], 1, q[3], q[2] - 80]]); if (i < 3) sc.fade('p' + i, 0, [i ? [HOP[i - 1][0], HOP[i - 1][1], 1, 160, HOP[i - 1][2] - HOP[i - 1][3]] : [4, '@index', 1, 200, 0]]); });
  NEW.forEach(function (q, i) { sc.play('t' + i, { s: .3, o: 0 }, [[3, '@new', { s: 1, o: 1 }, 260, 200 - i * 110]]); });
  [0, 1, 2].forEach(function (i) { sc.play('l' + i, { x: -30, o: 0 }, [[3, '@people', { x: 0, o: 1 }, 340, 200 - i * 420], [4, '@index', NO, 240, 200]]); }); sc.play('wt', NO, [[3, '@longer', { o: 1 }, 300, 100], [4, '@index', NO, 240, 200]]);
  sc.fade('gn', 0, [[4, '@offers', 1, 260, -420]]); sc.fade('pn_', 0, [[5, '@finds', 1, 320, 60]]); sc.fade('bn', 0, [[5, '@finds', 1, 260, -920]]); sc.fade('bx', 0, [[4, '@miss', 1, 320], [5, '@finds', 0, 100, -1180]]);
  sc.play('h1', {}, [[3, '@wait', NO, 200, 100]]); sc.play('h2', NO, [[3, '@wait', { o: 1 }, 300, -150], [4, '@index', NO, 200, 200]]); sc.play('h3', NO, [[4, '@short', { o: 1 }, 300, 200], [4, '@miss', NO, 200, 100]]); sc.play('h4', NO, [[4, '@miss', { o: 1 }, 300, -150], [5, '@finds', NO, 200, 0]]); sc.play('h5', NO, [[5, '@finds', { o: 1 }, 300, -260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Vector', 'database'], ['It stores meaning as numbers,', 'and it finds what is close'], { on: 5, wait: '@vector+650' }, '@stores', 104) + t.promise(92, 452, [['Make a slow search fast', '@fast'], ['Prove that it is fast', '@prove'], ['Count what it misses', '@count']], 6) };
  };
})();

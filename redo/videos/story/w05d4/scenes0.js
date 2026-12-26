/* Step 1, the opening in three parts: a customer in her chair at the window, the phone with the market, and behind the scene a board with many small tiles, the offers. The question goes over all tiles, row by row, and other questions wait. Then it takes a short way in two jumps and finds a good ladder, but the best ladder stays unseen.
   At the title one more jump finds the best one too. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NO = { o: 0 }, sc, NC = 8, NR = 9, CW = 49, CH = 48, TW = 43, TH = 42, GOOD = [5, 5], BEST = [7, 3], WAY = [[1, 0], [3, 3], [4, 5], [6, 3]], id = function (c, r) { return c + '_' + r; }, is = function (a, c, r) { return a[0] === c && a[1] === r; };
  var panel = function (B, T) {
    var x = B.x + 30, w = B.w - 60, y = B.y + 122, Y = y + 58, lay = function (i, s) { return '<div class="a" id="' + T.id(i) + '" style="inset:0">' + s + '</div>'; }, r, c, s, mid = function (q) { return [x + q[0] * CW + TW / 2, Y + q[1] * CH + TH / 2]; };
    var ladder = function (q) { var a = mid(q); return T.svg('<path d="M' + (a[0] - 8) + ' ' + (a[1] - 15) + 'v30m16-30v30' + [-9, 0, 9].map(function (v) { return 'M' + (a[0] - 8) + ' ' + (a[1] + v) + 'h16'; }).join('') + '" fill="none" stroke="' + T.INK + '" stroke-width="3" stroke-linecap="round"/>'); };
    var ask = function (i, X, V, c, f) { return T.g(i, T.svg('<circle cx="' + X + '" cy="' + V + '" r="20" fill="' + c + '" stroke="' + T.INK + '" stroke-width="1.3"/>') + T.row(X - 20, V - 20, 40, '?', 26, { b: 2, c: f, w: 40, al: 'center' })); };
    s = T.top('h1', '300,000', 'offers') + T.top('h2', '3', 'more people wait', T.CLAY) + T.top('h3', '', 'A short way') + T.top('h4', '', 'The best one is missed', T.CLAY) + T.top('h5', '', 'Now it finds the best one');
    for (r = 0; r < NR; r++) for (c = 0; c < NC; c++) { var b = function (f) { return T.svg(T.box(x + c * CW, Y + r * CH, TW, TH, 8, f, 1.2)); }, best = is(BEST, c, r); s += T.g('t' + id(c, r), b('#FFFFFF') + (r < NR - 1 ? lay('r' + id(c, r), b('#C6D9F6')) : '') + (is(GOOD, c, r) || best ? lay(best ? 'bn' : 'gn', b('#CFE8DF')) + (best ? lay('bx', b('#F6D5CB')) : '') + ladder([c, r]) : '')); }
    s += WAY.slice(1).map(function (q, i) { var a = mid(WAY[i]), b = mid(q); return lay('w' + i, T.svg('<path d="M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1] + '" stroke="' + T.BLUE + '" stroke-width="5" stroke-linecap="round"/>')); }).join('');
    s += T.g('fl', T.row(x, y, 44, 'A good ladder', 24, { b: 1, c: '#2F7D55' })) + T.g('f2', T.row(x, y, 44, 'A good one and the best one', 24, { b: 1, c: '#2F7D55' })) + T.g('wt', T.row(x, y, 44, 'The line gets longer', 22, { b: 1, c: T.CLAY }));
    return s + [0, 1, 2].map(function (i) { return ask('l' + i, x + w - 116 + i * 48, y + 22, '#DCE5F2', T.INK); }).join('') + ask('q', x + TW / 2, Y + TH / 2, T.BLUE, '#fff');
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
  sc = k.scr({ id: 'c1', pair: 'cu5-window', clean: 1, tag: 'Customer', app: 'Farm market', icon: barn, sad: [4, '@miss'], three: [2, '@for'], off: [5, '@vector'], panel: panel, field: false, ray: [1, '@customer'], big: { x: 0 }, body: body });
  sc.type('se', [[1, '@light'], [1, '@wooden'], [1, '@ladder']]); sc.play('nr', { in: 1 }, [[1, '@three', {}, 300]]); sc.play('ct', {}, [[1, '@light', { o: 0 }, 180, 100]]); sc.play('gr', { in: 1 }, [[1, '@ladder', {}, 300, -350], [4, '@fast', { o: 0 }, 160, 200]]);
  sc.play('rw', { o: 0 }, [[1, '@three', { o: 1 }, 300], [4, '@fast', { o: 0 }, 160, 200]]); sc.turn('ri', [[1, '@three', 2], [2, '@for', 5], [3, '@many', 6], [4, '@an', 3]]); sc.play('li', { in: 1 }, [[4, '@fast', {}, 300]]); sc.play('mi', { in: 1 }, [[4, '@miss', {}, 300]]);
  var at = function (q, m) { return Object.assign({ x: q[0] * CW, y: q[1] * CH }, m); }, ROW = 235, HOP = 55, r, c, key = [[2, '@question', { y: 0, o: 1 }, 380, 100]];
  // all rows, one after the other
  for (r = 0; r < NR - 1; r++) { key.push([2, '@reads', { x: (NC - 1) * CW, y: r * CH }, ROW, 250]); if (r < NR - 2) key.push([2, '@reads', { x: 0, y: (r + 1) * CH }, HOP]); for (c = 0; c < NC; c++) sc.fade('r' + id(c, r), 0, [[2, '@reads', 1, 90, 250 - r * (ROW + HOP) - c * ROW / 7], [4, '@index', 0, 260, 200]]); }
  // the short way: two jumps; at the title one more
  key.push([4, '@index', at(WAY[0]), 420, 200], [4, '@skips', at(WAY[1]), 520, 100], [4, '@offers', at(WAY[2]), 520, 100], [6, '@count', at(WAY[3]), 640, 100]);
  sc.play('q', { x: 0, y: -52, o: 0 }, key);
  for (c = 0; c < NC; c++) sc.play('t' + id(c, NR - 1), { y: -14, o: 0 }, [[3, '@new', { y: 0, o: 1 }, 260, 200 - c * 90]]);
  [0, 1, 2].forEach(function (i) { sc.play('l' + i, { x: -30, o: 0 }, [[3, '@people', { x: 0, o: 1 }, 340, 200 - i * 420], [4, '@index', NO, 240, 200]]); }); sc.play('wt', NO, [[3, '@longer', { o: 1 }, 300, 100], [4, '@index', NO, 240, 200]]); sc.play('fl', { in: 1 }, [[4, '@fast', {}, 300], [6, '@count', NO, 200, 100]]); sc.play('f2', NO, [[6, '@count', { o: 1 }, 300, -500]]);
  [[4, '@skips', 60], [4, '@offers', 60], [6, '@count', 60]].forEach(function (q, i) { sc.fade('w' + i, 0, [[q[0], q[1], 1, 420, q[2]]]); });
  sc.fade('gn', 0, [[4, '@offers', 1, 260, -420]]); sc.fade('bn', 0, [[6, '@count', 1, 260, -540]]); sc.fade('bx', 0, [[4, '@miss', 1, 320], [6, '@count', 0, 260, -540]]);
  sc.play('h1', {}, [[3, '@wait', NO, 200, 100]]); sc.play('h2', NO, [[3, '@wait', { o: 1 }, 300, -150], [4, '@index', NO, 200, 200]]); sc.play('h3', NO, [[4, '@short', { o: 1 }, 300, 200], [4, '@miss', NO, 200, 100]]); sc.play('h4', NO, [[4, '@miss', { o: 1 }, 300, -150], [6, '@count', NO, 200, 100]]); sc.play('h5', NO, [[6, '@count', { o: 1 }, 300, -150]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Vector', 'database'], ['It stores meaning as numbers,', 'and it finds what is close'], { on: 5, wait: '@vector+650' }, '@stores', 104) + t.promise(92, 452, [['Make a slow search fast', '@fast'], ['Prove that it is fast', '@prove'], ['Count what it misses', '@count']], 6) };
  };
})();

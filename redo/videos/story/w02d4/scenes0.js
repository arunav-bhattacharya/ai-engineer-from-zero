/* Step 1, the opening in three parts: a customer on the street, the card app on the phone (she opens its help page and types into the search field, and at the end the list stays empty), and behind the scene the search as a map sheet, in which the six help pages stand as pins. The word "rejected" goes from pin to pin. No page has this word, so it goes past the right page, "Payment declined", too.
   At the title the question gets a pin of its own right beside the right page, both get their numbers, and an arrow finds the page. The numbers are the ones of steps 13 and 14. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NAMES = ['Change your address', 'Pay your bill', 'Read your statement', 'Payment declined', 'Order a new card', 'Reset your password'], KEY = 3, INKB = '#24345A', sc;
  // a help page with a search field, on the phone. In k.scr: field: false, body: function (b, T) { return helpPage(T, 'hp', b, { ask: ['my card got', 'rejected'], rows: 2, y: 84 }); }
  // o: title ('Help'), ask = the typed words in 1 or 2 lines, found ('0 results'), kind 'bad' = that line in clay, list = the titles that it finds, or rows = so many empty places. y = its place below the top of b, H = the height of a row (52)
  // ids: hp = all, hpe = the grey word Search, hpt1, hpt2 ... = the field after each typed word, hpr = the result line, hpl = the list. helpType(sc, 'hp', [[2, '@my'], [2, '@my', -440], ...], [[2, '@rejected', {}, 300, -500]]) = the times of the words, and the keys of the result line (the list comes with the first key; '@word' takes the first such word of the sentence, so a word that comes two times gets a lead)
  var helpPage = function (T, id, b, o) {
    var x = b.x, w = b.w, y = b.y + (o.y || 0), n = o.ask.length, fh = n * 34 + 22, H = o.H || 52, ry = y + 50 + fh + 18, words = [], ln = function (ls) { return ls.map(function (q, i) { return T.row(x + 52, y + 61 + i * 34, 34, q, 27, { b: 1 }); }).join(''); }, st = '';
    o.ask.forEach(function (q, i) { q.split(' ').forEach(function (v) { words.push([i, v]); }); });
    words.forEach(function (_, j) { var ls = []; words.slice(0, j + 1).forEach(function (q) { ls[q[0]] = (ls[q[0]] ? ls[q[0]] + ' ' : '') + q[1]; }); st += T.g(id + 't' + (j + 1), ln(ls)); });
    return T.g(id, T.t(x, y, o.title || 'Help', 30, { b: 2 }) + T.svg(T.box(x, y + 50, w, fh, 18, '#FFFFFF', 2, T.BLUE) + '<circle cx="' + (x + 25) + '" cy="' + (y + 76) + '" r="8.5" fill="none" stroke="' + T.BLUE + '" stroke-width="2.6"/><path d="m' + (x + 31.5) + ' ' + (y + 82.5) + ' 6.500 6.500" stroke="' + T.BLUE + '" stroke-width="2.8" stroke-linecap="round"/>')
      + T.g(id + 'e', T.row(x + 52, y + 61, 34, 'Search', 27, { c: T.MUT })) + st + T.g(id + 'r', T.t(x, ry, o.found || '0 results', 32, { b: 2, c: o.kind === 'bad' ? T.CLAY : '' }), x, ry + 20)
      + T.g(id + 'l', (o.list || Array(o.rows || 0).fill('')).map(function (q, i) { var v = ry + 54 + i * (H + 10); return q ? T.bar(id + 'l' + i, x, v, w, H, q, { z: 24 }) : T.svg(T.dash(x, v, w, H, 11, '#B4C2DA')); }).join('')));
  };
  var helpType = function (sc, id, at, res) {
    sc.play(id + 'e', {}, [[at[0][0], at[0][1], { o: 0 }, 60, 40]]);
    at.forEach(function (q, i) { var z = at[i + 1]; sc.play(id + 't' + (i + 1), { o: 0 }, [[q[0], q[1], { o: 1 }, 40, q[2] || 0]].concat(z ? [[z[0], z[1], { o: 0 }, 40, z[2] || 0]] : [])); });
    if (res) { sc.play(id + 'r', { in: 1 }, res); sc.play(id + 'l', { in: 1 }, res.slice(0, 1)); }
  };
  var cardIcon = function (x, y) { return '<rect x="' + (x - 10) + '" y="' + (y - 7) + '" width="20" height="14" rx="3" fill="#fff" stroke="#24345A" stroke-width="1.3"/><path d="M' + (x - 10) + ' ' + (y - 2) + 'h20" stroke="#24345A" stroke-width="2.6"/>'; };
  // the first page of the app: the card, and four rows. The row Help is pressed, and the help page takes the place of the rows
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y - 10, two = function (id, a, q, fill, c) { return T.g(id, T.svg(T.box(x, y, w, 80, 15, fill, 1.3)) + T.t(x + 18, y + 9, a, 22, { c: T.MUT }) + T.t(x + 18, y + 38, q, 27, { b: 2, c: c })); };
    return two('c0', 'Your card', 'Ready to pay', '#DCE5F2') + two('c1', 'In a shop', 'Card refused', '#F6D5CB', T.CLAY)
      + T.g('menu', ['Payments', 'Statements', 'Settings', 'Help'].map(function (q, i) { var v = y + 98 + i * 72; return T.bar('r' + i, x, v, w, 62, q, { z: 25 }) + (i === 3 ? T.g('r4', T.bar('r5', x, v, w, 62, q, { z: 25, fill: T.BLUE, c: '#fff' })) : ''); }).join(''))
      + helpPage(T, 'hp', b, { ask: ['my card got', 'rejected'], kind: 'bad', rows: 3, y: 86 });
  };
  // the panel has the shape of its topic: a map sheet with folds, a scale on its edge and a grid. The six help pages stand in it as pins. The place of a page = its numbers: bill and statement are near each other, as in step 13, and the question is nearest to Payment declined, then to Order a new card, as in step 14
  var AT0 = [[114, 80], [112, 250], [112, 344], [302, 130], [302, 416], [112, 464]], QP = [302, 270], PIN = function (T, x, y, fill) { return T.d.shape('M' + x + ' ' + y + 'L' + (x - 12.6) + ' ' + (y - 20) + 'A15 15 0 1 1 ' + (x + 12.6) + ' ' + (y - 20) + 'Z', fill, 1.5); };
  var panel = function (B, T) {
    var d = T.d, C = d.c, X = B.x + 18, Y = B.y + 108, W = 416, H1 = 506, g = 46.2, NX = 9, NY = 11, wd = function (q, z) { return Math.round(k.tw2(q, z, 600)) + 22; };
    var card = function (x, y, q, fill, c) { var w = wd(q, 20.5); return (fill ? T.svg(d.sheet(x - w / 2, y + 4, w, 36, fill, 10)) : '') + (c === 0 ? '' : T.row(x - w / 2, y + 4, 36, q, 20.5, { w: w - 4, al: 'center', b: 1, c: c })); }, num = function (id, x, y, q, blue) { return T.g(id, T.svg(T.box(x - 76, y + 46, 152, 30, 4, '#fff', 1.3, T.BLUE)) + T.row(x - 76, y + 46, 30, q, 20.5, { w: 152, al: 'center', b: 1, c: T.BLUE })); };
    var P = AT0.map(function (q) { return [X + q[0], Y + q[1]]; }), q0 = [X + QP[0], Y + QP[1]], K = P[KEY];
    return T.top('h1', '6', 'help pages to search') + T.top('h2', '0', 'pages found', T.CLAY) + T.top('h3', '', 'Numbers for the meaning')
      + T.svg(T.box(X - 18, Y - 18, W + 36, H1 + 36, 3, '#fff', 1.8) + d.many(4, function (i) { return T.box(X + i * W / 4, Y, W / 4, H1, 0, i % 2 ? '#E6EDF9' : C.pale, 0); })
        + d.many(NX, function (i) { return i % 2 ? '' : T.box(X + i * g, Y - 9, g, 9, 0, INKB, 0) + T.box(X + i * g, Y + H1, g, 9, 0, INKB, 0); }) + d.many(NY, function (i) { return i % 2 ? '' : T.box(X - 9, Y + i * 46, 9, 46, 0, INKB, 0) + T.box(X + W, Y + i * 46, 9, 46, 0, INKB, 0); }) + T.box(X - 9, Y - 9, W + 18, H1 + 18, 0, 'none', 1.2)
        + d.many(NX - 1, function (i) { return d.line('M' + (X + (i + 1) * g) + ' ' + Y + 'v' + H1, '#C6D4EC', 1); }) + d.many(NY - 1, function (i) { return d.line('M' + X + ' ' + (Y + (i + 1) * 46) + 'h' + W, '#C6D4EC', 1); }) + d.many(3, function (i) { return d.line('M' + (X + (i + 1) * W / 4) + ' ' + Y + 'v' + H1, '#8EA3C6', 1.3); }) + T.box(X, Y, W, H1, 0, 'none', 1.5))
      + NAMES.map(function (q, i) { var x = P[i][0], y = P[i][1], kk = i === KEY;
        return T.g('p' + i, T.svg(PIN(T, x, y, C.mid) + d.disc(x, y - 28, 5, '#fff', 1.2)) + card(x, y, q, '#fff', kk ? 0 : '') + (kk ? T.g('bad', T.svg(PIN(T, x, y, C.clay) + d.disc(x, y - 28, 5, '#fff', 1.2)) + card(x, y, q, C.clay, 0)) + T.g('good', T.svg(PIN(T, x, y, C.green)) + T.svg(T.tick(x, y - 28, 11)) + card(x, y, q, C.green, 0)) + card(x, y, q, 0) : '') + T.g('x' + i, T.svg(T.cross(x, y - 28, 12)), x, y - 28), x, y); }).join('')
      + T.g('same', T.svg(T.box(K[0] - 74, K[1] - 80, 148, 31, 5, C.red, 0)) + T.row(K[0] - 74, K[1] - 80, 31, 'Same meaning', 20.5, { w: 148, al: 'center', c: '#fff', b: 1 }), K[0], K[1] - 64) + num('kn', K[0], K[1], '0.047 0.083 …')
      + T.g('q2', T.svg(PIN(T, q0[0], q0[1], T.BLUE) + d.disc(q0[0], q0[1] - 28, 5, '#fff', 0)) + card(q0[0], q0[1], 'My card got rejected', T.BLUE, '#fff'), q0[0], q0[1]) + num('qn', q0[0], q0[1], '−0.010 0.023 …') + T.g('go', T.svg(d.arrow(K[0], q0[1] - 41, K[0], K[1] + 82)), K[0], K[1] + 82)
      + T.g('w', T.svg(T.box(P[0][0] - 53, P[0][1] - 78, 106, 31, 5, T.BLUE, 0)) + T.row(P[0][0] - 53, P[0][1] - 78, 31, 'rejected', 21, { w: 106, al: 'center', c: '#fff', b: 1 }), P[0][0], P[0][1] - 64);
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'customer-street', clean: 1, tag: 'Customer', app: 'Card app', sad: [5, '@no'], three: [3, '@search'], off: [6, '@embedding'], cue: { want: ['The right help page', [4, '@page']], got: ['No results', [5, '@no']] }, body: body, panel: panel, icon: cardIcon, field: false, ray: [1, '@pays'] });
  sc.play('c0', {}, [[1, '@no', { o: 0 }, 160]]); sc.play('c1', { o: 0 }, [[1, '@no', { o: 1 }, 260, -120]]); sc.play('r4', { o: 0 }, [[2, '@opens', { o: 1 }, 160]]); sc.play('menu', {}, [[2, '@help', { o: 0 }, 180]]); sc.play('hp', { in: 1 }, [[2, '@help', {}, 300, -160]]);
  helpType(sc, 'hp', [[2, '@my'], [2, '@my', -440], [2, '@got'], [2, '@rejected']], [[5, '@no', {}, 300, -200]]);
  sc.play('h1', {}, [[5, '@no', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@no', { o: 1 }, 300, -200], [6, '@embedding', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@embedding', { o: 1 }, 300, -200]]);
  // the word goes from page to page. Each page that does not have it gets a cross
  var AT = [['@words', -100], ['@on', -350], ['@help', -450], ['@past', 100], ['@right', -200], ['@one', -300]];
  sc.play('w', { y: 14, o: 0 }, AT.map(function (q, i) { return [3, q[0], { x: AT0[i][0] - AT0[0][0], y: AT0[i][1] - AT0[0][1], o: 1 }, 360, q[1]]; }).concat([[4, '@page', { o: 0 }, 200]]));
  NAMES.forEach(function (q, i) { sc.play('x' + i, { s: .5, o: 0 }, [[3, AT[i][0], { s: 1, o: 1 }, 200, AT[i][1] - 380], i === KEY ? [4, '@means', { o: 0 }, 160] : [6, '@embedding', { o: 0 }, 200]]); });
  sc.fade('bad', 0, [[4, '@page', 1], [6, '@meaning', 0]]); sc.fade('good', 0, [[6, '@meaning', 1]]); sc.play('p' + KEY, {}, [[4, '@page', { y: -7 }, 220, 100], [4, '@declined', { y: 0 }, 260]]);
  sc.play('same', { s: .8, o: 0 }, [[4, '@same', { s: 1, o: 1 }], [6, '@embedding', { o: 0 }, 200]]);
  sc.play('q2', { y: -30, o: 0 }, [[6, '@embedding', { y: 0, o: 1 }, 360, -220]]); sc.play('qn', { y: -12, o: 0 }, [[6, '@list', { y: 0, o: 1 }, 320]]); sc.play('kn', { y: -12, o: 0 }, [[6, '@numbers', { y: 0, o: 1 }, 320]]); sc.play('go', { y: 14, o: 0 }, [[7, '@search', { y: 0, o: 1 }, 400]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Embeddings'], ['A list of numbers that stands', 'for the meaning of a text'], { on: 6, wait: '@embedding+300' }, '@list', 104) + t.promise(92, 400, [['Text becomes numbers', '@becomes'], ['A search uses them', '@search'], ['See when it is wrong', '@wrong']], 7) };
  };
})();

/* Step 1, the opening in three parts: a customer on the street, the card app on the phone (she opens its help page and types into the search field, and the list stays empty), and behind the scene the search. It takes the word "rejected" and goes from help page to help page. No page has this word, so it goes past the right page, "Payment declined", too.
   At the title the question and the page get a list of numbers, and the right page goes to the top. The numbers are the ones of steps 7 and 8. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NAMES = ['Pay your bill', 'Order a new card', 'Read your statement', 'Payment declined', 'Reset your password', 'Change your address'], KEY = 3, H = 70, RH = 58, sc;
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
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 128, r = y + 74, num = function (id, v, s, c) { return T.g(id, T.row(x + w - 178, v, RH, s, 20.5, { w: 160, al: 'right', c: c, b: 1 })); };
    return T.top('h1', '6', 'help pages to search') + T.top('h2', '0', 'pages found', T.CLAY) + T.top('h3', '', 'Numbers for the meaning')
      + T.bar('q', x, y, w, RH, '', { fill: T.BLUE }) + T.g('q1', T.row(x + 18, y, RH, 'rejected', 24, { c: '#fff', b: 1 })) + T.g('q2', T.row(x + 18, y, RH, 'My card got rejected', 21.5, { c: '#fff', b: 1 })) + num('qn', y, '−0.010 0.023 …', '#fff')
      + NAMES.map(function (q, i) {
        var v = r + i * H; return T.g('p' + i, T.bar('a' + i, x, v, w, RH, '', { fill: '#F3F6FB' }) + (i === KEY ? T.bar('bad', x, v, w, RH, '', { fill: '#F6D5CB' }) + T.bar('good', x, v, w, RH, '', { fill: '#CFE8DF' }) : '') + T.row(x + 18, v, RH, q, 23)
          + T.g('x' + i, T.svg(T.cross(x + w - 32, v + RH / 2, 12))) + (i === KEY ? num('same', v, 'Same meaning', T.CLAY) + num('kn', v, '0.047 0.083 …', '#17233F') : ''));
      }).join('') + T.bar('w', x + w - 134, r + 8, 122, RH - 16, 'rejected', { fill: T.BLUE, c: '#fff', b: 1, mid: 1, z: 21 });
  };
  sc = k.scr({ id: 'c1', pair: 'customer-street', clean: 1, tag: 'Customer', app: 'Card app', sad: [5, '@no'], three: [3, '@search'], off: [6, '@embedding'], body: body, panel: panel, icon: cardIcon, field: false, ray: [1, '@pays'] });
  sc.play('c0', {}, [[1, '@no', { o: 0 }, 160]]); sc.play('c1', { o: 0 }, [[1, '@no', { o: 1 }, 260, -120]]); sc.play('r4', { o: 0 }, [[2, '@opens', { o: 1 }, 160]]); sc.play('menu', {}, [[2, '@help', { o: 0 }, 180]]); sc.play('hp', { in: 1 }, [[2, '@help', {}, 300, -160]]);
  helpType(sc, 'hp', [[2, '@my'], [2, '@my', -440], [2, '@got'], [2, '@rejected']], [[2, '@rejected', {}, 300, -620], [5, '@no', { s: 1.14 }, 220], [5, '@results', { s: 1 }, 260, -200]]);
  sc.play('h1', {}, [[5, '@no', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@no', { o: 1 }, 300, -200], [6, '@embedding', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@embedding', { o: 1 }, 300, -200]]);
  // the word goes from page to page. Each page that does not have it gets a cross
  var AT = [['@words', -100], ['@on', -350], ['@help', -450], ['@past', 100], ['@right', -200], ['@one', -300]];
  sc.play('w', { y: -74, o: 0 }, AT.map(function (q, i) { return [3, q[0], { y: i * H, o: 1 }, 360, q[1]]; }).concat([[4, '@page', { o: 0 }, 200]]));
  NAMES.forEach(function (q, i) { sc.play('x' + i, { o: 0 }, [[3, AT[i][0], { o: 1 }, 200, AT[i][1] - 380], i === KEY ? [4, '@means', { o: 0 }, 160] : [6, '@embedding', { o: 0 }, 200]]); if (i !== KEY) sc.play('p' + i, {}, i < KEY ? [[7, '@search', { y: H }, 700]] : []); });
  sc.fade('bad', 0, [[4, '@page', 1], [6, '@meaning', 0]]); sc.fade('good', 0, [[6, '@meaning', 1]]);
  sc.play('same', { o: 0 }, [[4, '@same', { o: 1 }], [6, '@embedding', { o: 0 }, 200]]); sc.play('p' + KEY, {}, [[4, '@page', { x: -12 }, 260, 100], [4, '@declined', { x: 0 }, 300], [7, '@search', { y: -KEY * H }, 700]]);
  sc.play('q1', {}, [[6, '@embedding', { o: 0 }, 200]]); sc.play('q2', { o: 0 }, [[6, '@embedding', { o: 1 }, 260, -220]]); sc.play('qn', { x: 20, o: 0 }, [[6, '@list', { x: 0, o: 1 }, 400]]); sc.play('kn', { x: 20, o: 0 }, [[6, '@numbers', { x: 0, o: 1 }, 400]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Embeddings'], ['A list of numbers that stands', 'for the meaning of a text'], { on: 6, wait: '@embedding+300' }, '@list', 104) + t.promise(92, 400, [['Text becomes numbers', '@becomes'], ['A search uses them', '@search'], ['See when it is wrong', '@wrong']], 7) };
  };
})();

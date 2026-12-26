/* Step 1, the opening in three parts: a customer in her kitchen at night, the phone with the question about the code R03, and behind the scene a river, the search by meaning, that carries six texts to a weir with four openings. A help page explains the code. But R03 is number six, so it stays in front of the wall, and the page lies on the dry land.
   At the title a second river, the search for words, comes in on that land and brings the code. Both run together into one list, and R03 is one of the four that go through. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, MEAN = ['R08', 'R23', 'R11', 'R06', 'R05', 'R03'], WORDS = ['R06', 'R03'], ONE = ['R06', 'R08', 'R03', 'R23', 'R05', 'R11'], TW = 56, TH = 54;
  // places from the corner of the field: g = the river of meaning (two rows of three), l = in front of the weir, b = behind it, w = the river of words
  var g = function (i) { return [240 + (i % 3) * 69, 162 + (i > 2 ? 62 : 0)]; }, l = function (i) { return [22 + i * 69, 392]; }, b = function (i) { return [22 + i * 69, 508]; }, w0 = function (i) { return [26 + i * 69, 162]; }, D = function (a, z, o) { return { x: a[0] - z[0], y: a[1] - z[1], o: o }; };
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y, at = '<g transform="translate(' + x + ' ' + y + ')">', G = function (s) { return T.svg(at + s + '</g>'); }, flow = function (s) { return d.line(s, '#9DB8E6', 1.6); };
    var tile = function (id, p, s, f) { return T.bar(id, x + p[0], y + p[1], TW, TH, s, { fill: f || '#fff', z: 22.5, b: 1, mid: 1, r: 6 }); };
    var page = function (id, fill, s) { return T.g(id, T.svg(d.sheet(x, y + 94, 194, 152, fill, 24)) + T.t(x + 13, y + 105, 'Help page R03', 21.5, { b: 2 }) + s, x + 97, y + 170); };
    return T.top('h0', '', 'One help page explains it') + T.top('h1', '4', 'texts for the bot') + T.top('h2', '', 'The right page is outside', T.CLAY) + T.top('h3', '', 'One list from both')
      + T.g('qs', T.svg(T.box(x + 46, y + 100, 360, 136, 13, '#F3F6FB', 1.3)) + T.t(x + 64, y + 114, 'The question', 22, { c: T.MUT }) + T.t(x + 64, y + 148, 'My payment came back<br>with the code R03. Why?', 25, { b: 1, lh: 1.3 })) + T.g('ln', T.svg('<path d="M' + (x + 226) + ' ' + (y + 250) + 'V' + (y + 372) + '" stroke="' + T.BLUE + '" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round"/>'))
      // the river of meaning, wide in front of the weir and behind it
      + T.g('m', G(d.shape('M222 92V238C222 318 4 288 4 372V622a8 8 0 0 0 8 8H440a8 8 0 0 0 8-8V92', d.c.blue, 1.8)) + T.g('mf', G(flow('M250 296C250 336 128 330 84 344M322 296C322 330 252 330 214 344M394 296C394 322 368 332 352 344'))))
      + T.g('w', G('<path d="M5 92H182V240a20 20 0 0 0 40 0L236 300 60 350 5 392Z" fill="' + d.c.blue + '"/>' + d.line('M4 392V92M182 92V240a20 20 0 0 0 40 0', 0, 1.8) + flow('M36 288V340M94 288C94 314 96 326 102 340M152 288C152 314 160 326 170 340M250 296C250 316 246 328 238 340M322 296C322 316 318 328 310 340M394 296V340')) + T.t(x + 26, y + 98, 'Search<br>for words', 22, { b: 1, lh: 1.26 }) + '') + T.g('wf', T.t(x + 26, y + 226, 'It finds the<br>exact code', 20.5, { c: T.MUT, lh: 1.24 }))
      + T.g('ml', T.t(x + 240, y + 98, 'Search by<br>meaning', 22, { b: 1, lh: 1.26 })) + T.g('sm', T.t(x + 240, y + 166, 'They look alike', 23, { c: T.CLAY, b: 1 }))
      // the weir: four openings, then a wall
      + T.g('bx', G(d.many(4, function (i) { return d.box(9 + i * 69, 462, 8, 30, 1, d.c.mid, 1.4); }) + d.box(285, 462, 163, 30, 1, d.c.mid, 1.4) + d.line('M285 477H448M326 462v15M407 462v15M367 477v15', 0, 1.1)) + T.row(x + 22, y + 576, 34, 'The bot reads', 23, { b: 1 }))
      + T.g('out', T.t(x + 306, y + 510, 'Place 6:<br>outside', 23, { b: 1, c: T.CLAY, lh: 1.3 }))
      // the help page that explains the code
      + page('pg', d.c.green, T.t(x + 13, y + 141, 'The bank found<br>no account with<br>this number.', 20.5, { lh: 1.4 })) + page('pr', d.c.clay, T.svg(T.cross(x + 26, y + 172, 12)) + T.t(x + 48, y + 157, 'Nobody<br>reads it', 22, { b: 1, c: T.CLAY, lh: 1.3 }))
      + MEAN.map(function (q, i) { return T.g('c' + i, tile('ca' + i, g(i), q) + (i === 5 ? T.deco(tile('mr', g(i), q, d.c.clay)) : '')); }).join('') + T.g('ms', MEAN.map(function (q, i) { return tile('mt' + i, g(i), q); }).join('')) + T.g('ws', WORDS.map(function (q, i) { return tile('wt' + i, w0(i), q, i ? d.c.green : ''); }).join(''))
      + T.g('o', T.row(x + 22, y + 350, 34, 'One list', 23, { b: 1 })) + ONE.map(function (q, i) { return tile('o' + i, l(i), q, q === 'R03' ? d.c.green : ''); }).join('');
  };
  sc = k.scr({ id: 'h1', open: 1, pair: 'cu12-night', clean: 1, tag: 'Customer', app: 'Support bot', sad: [2, '@know'], three: [3, '@but'], off: [7, '@hybrid'], cue: { want: ['What R03 means', [1, '@why']], got: ['I do not know', [2, '@not']] }, panel: panel,
    chat: [{ me: ['My payment came', 'back with the', 'code R03. Why?'], on: [1, '@payment'] }, { from: 'Support bot', it: ['I do not know', 'this code.'], think: [1, '@why'], on: [2, '@know'] }, { bad: 'No help', on: [2, '@code'] }] });
  sc.play('pg', { x: 129, y: 290, o: 0 }, [[3, '@pages', { o: 1 }, 340], [4, '@pages', { x: 0, y: 0 }, 620, 400], [5, '@outside', { o: 0 }, 160, 100]]); sc.play('pr', { o: 0 }, [[5, '@outside', { o: 1 }, 260, 0], [7, '@hybrid', { o: 0 }, 180, 300]]);
  sc.play('qs', {}, [[4, '@pages', { o: 0 }, 160, 500]]); sc.play('ln', { in: 1 }, [[3, '@explains', {}, 300], [4, '@pages', { o: 0 }, 160, 500]]); sc.play('sm', { in: 1 }, [[6, '@meaning', {}, 300], [7, '@hybrid', { o: 0 }, 180]]);
  sc.play('m', { o: 0 }, [[4, '@pages', { o: 1 }, 340, 0]]); sc.play('ml', { o: 0 }, [[4, '@pages', { o: 1 }, 340, 0]]); sc.play('mr', { o: 0 }, [[5, '@six', { o: 1 }, 280]]);
  sc.play('bx', { in: 1 }, [[4, '@search', {}, 320, -200]]);
  // the texts go down the river: four through the openings, the last two stop at the wall
  MEAN.forEach(function (q, i) { var z = i < 4 ? b(i) : l(i), to = { x: z[0] - g(i)[0], y: z[1] - g(i)[1] }; sc.play('c' + i, { o: 0 }, [[4, '@pages', { o: 1 }, 260, -100 - i * 60], [4, '@four', { x: 0, y: 306 - g(i)[1] }, 300, 300 - i * 150], [4, '@four', to, 440], [7, '@hybrid', { o: 0 }, 180]]); });
  sc.play('out', { in: 1 }, [[5, '@six', {}, 300], [7, '@hybrid', { o: 0 }, 180]]);
  sc.play('ms', { o: 0 }, [[7, '@hybrid', { o: 1 }, 300, -200]]); sc.play('w', { o: 0 }, [[7, '@words', { o: 1 }, 400]]); sc.play('wf', { o: 0 }, [[7, '@both', { o: 1 }, 260, -300]]); sc.play('mf', {}, [[7, '@words', { o: 0 }, 300]]); sc.play('ws', { y: -40, o: 0 }, [[7, '@words', { y: 0, o: 1 }, 400, -200]]); sc.play('o', { in: 1 }, [[7, '@makes', {}, 320, 0]]);
  ONE.forEach(function (q, i) { var w = WORDS.indexOf(q), m = MEAN.indexOf(q); sc.play('o' + i, D(w >= 0 ? w0(w) : g(m), l(i), 0), [[7, '@makes', { o: 1 }, 60, -i * 110], [7, '@makes', { x: (w >= 0 ? w0(w) : g(m))[0] - l(i)[0], y: -86 }, 260, -60 - i * 110], [7, '@makes', { x: 0, y: 0 }, 380]].concat(i < 4 ? [[7, '@both', { y: 116 }, 500, -500 - i * 110]] : [])); });
  sc.play('h0', {}, [[4, '@four', { o: 0 }, 160, 200]]); sc.play('h1', { o: 0 }, [[4, '@four', { o: 1 }, 250], [5, '@outside', { o: 0 }, 160, 200]]); sc.play('h2', { o: 0 }, [[5, '@outside', { o: 1 }, 250], [7, '@hybrid', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[7, '@makes', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Hybrid', 'search'], ['Search for words and for meaning,', 'then make one list'], { on: 7, wait: '@hybrid+300' }, '@searches', 104) + t.promise(92, 462, [['Where each search is blind', '@blind'], ['How to merge two lists', '@merge'], ['How to do it in Postgres', '@database']], 8) };
  };
})();

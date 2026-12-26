/* Step 1, the opening in three parts: a customer in a supermarket, the phone with the chat, and behind the scene a notice board with two pinned help pages, the new one (6 pm) and the old one (8 pm), and below it the AI model with a slot for one page. A magnifying glass is the search: it goes past the new page and brings the old one to the AI model.
   At the end the old page is gone from the board, and the new one goes to the model. */
(function () {
  var k = KIT, S = k.S, t = k.studio, W = 182, H = 200, D = 250, sc;
  // the board on the wall: a frame with screws, two pages with pins. Below it stands the AI model with a slot: the page that the search brings goes in there
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 92, X = [x + 32, x + w - 32 - W], Y = y + 34, sx = x + (w - W) / 2, sy = Y + D, my = B.y + 562;
    var pin = function (px, py) { return d.disc(px + W / 2, py + 13, 7.5, d.c.deep, 1.3) + d.disc(px + W / 2 - 2, py + 11, 2, '#fff', 0); };
    var page = function (px, py, name, hour, fill, c, up) { return T.svg((up ? T.box(px, py, W, H, 0, fill, 1.4) : d.sheet(px, py, W, H, fill, 0)) + d.text(px + 28, py + (up ? 154 : 164), W - 56, up ? 2 : 3, 11, name.length + hour.charCodeAt(0), c ? (c === T.CLAY ? '#DDA594' : '#8DBFA9') : 0) + (up ? '' : pin(px, py))) + T.row(px, py + 23, 28, name, 22, { w: W, al: 'center', c: c }) + T.row(px, py + (up ? 70 : 86), 56, hour, up ? 43 : 38, { w: W, al: 'center', b: 2, c: c }); };
    var cx = X[0] + W / 2, cy = Y + 114, r = 55, lens = function (c, z) { return '<path d="M' + (cx + 43) + ' ' + (cy + 43) + 'l36 36" stroke="' + c + '" stroke-width="' + (z + 6) + '" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="' + z + '"/>'; };
    var bh = H + 68, cork = d.many(26, function (i) { return d.many(15, function (j) { return d.disc(x + 26 + i * 16, y + 24 + j * (bh - 48) / 14, 1.3, '#B9CBE9', 0); }); });
    return T.top('h1', '2', 'help pages') + T.top('h2', '', 'Paid at 7 pm: too late', T.CLAY) + T.top('h3', '', 'The same for the next one', T.CLAY) + T.top('h5', '', 'Search, then AI model') + T.top('h4', '', 'The right page', '#2F7D55')
      + T.svg(T.box(x, y, w, bh, 4, d.c.mid, 1.8) + T.box(x + 14, y + 14, w - 28, bh - 28, 0, d.c.blue, 1.3) + d.line('M' + x + ' ' + y + 'l14 14M' + (x + w) + ' ' + y + 'l-14 14M' + x + ' ' + (y + bh) + 'l14-14M' + (x + w) + ' ' + (y + bh) + 'l-14-14', 0, 1.2) + cork)
      + page(X[0], Y, 'New page', '6 pm', '#fff') + T.g('s1', page(X[1], Y, 'Old page', '8 pm', '#fff'))
      + T.g('c1', page(sx, sy, 'Old page', '8 pm', '#F6D5CB', T.CLAY, 1)) + T.g('c0', page(sx, sy, 'New page', '6 pm', '#CFE8DF', '#1F5B3E', 1))
      + T.g('m', T.svg(T.box(x + 40, my + 58, 40, 12, 0, d.c.mid, 1.3) + T.box(x + w - 80, my + 58, 40, 12, 0, d.c.mid, 1.3) + T.box(x + 14, my, w - 28, 60, 8, '#C6D9F6', 1.6) + T.box(sx - 14, my - 5, W + 28, 10, 5, T.INK, 0) + d.many(5, function (i) { return d.line('M' + (x + 38 + i * 9) + ' ' + (my + 22) + 'v18', '#6E8FCB', 2); }) + d.disc(x + w - 44, my + 31, 6, d.c.deep, 1.2)) + T.row(x, my + 2, 58, 'AI model', 27, { w: w, al: 'center', b: 1 }))
      + T.g('g', T.svg(lens('#24345A', 13) + lens(T.BLUE, 10) + T.box(cx - 48, cy + r - 12, 96, 32, 16, T.BLUE, 1.2)) + T.row(cx - 48, cy + r - 12, 32, 'Search', 21, { w: 96, al: 'center', c: '#fff', b: 1 }));
  };
  // the ways, in units of the page: from the new page to the old one, and from the board down to the model
  var R = 452 - 64 - W, M = R / 2;
  sc = k.scr({ id: 'h1', open: 1, pair: 'cu3-market', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Support bot', sad: [4, '@late'], three: [2, '@but'], off: [6, '@rag'], cue: { want: ['Until 6 pm', [3, '@six']], got: ['Until 8 pm', [4, '@eight']] }, panel: panel,
    chat: [{ me: ['Until when', 'can I pay today?'], on: [1, '@until'] }, { from: 'Support bot', it: ['You can pay', 'until 8 pm.'], think: [2, '@answers'], on: [4, '@says'] }] });
  var OFF = { o: 0 }, ON = { o: 1 };
  sc.play('h1', {}, [[4, '@late', OFF, 200, 200]]); sc.play('h2', OFF, [[4, '@late', ON, 300], [5, '@next', OFF, 200, 200]]); sc.play('h3', OFF, [[5, '@next', ON, 300], [6, '@rag', OFF, 200]]); sc.play('h5', OFF, [[6, '@rag', ON, 300, 100], [8, '@repair', OFF, 200, 200]]); sc.play('h4', OFF, [[8, '@repair', ON, 300]]);
  sc.play('g', { x: M, y: D }, [[2, '@looks', { x: 0, y: 0 }, 800, 100], [3, '@goes', { x: R }, 900, 100], [3, '@brings', { x: M, y: D }, 900, 100], [3, '@one', { x: R, y: 0 }, 800, -500], [8, '@repair', { x: 0 }, 700, 600], [8, '@repair', { x: M, y: D }, 800], [8, '@test', { x: 0, y: 0 }, 700, -300]]);
  sc.play('c1', { x: M, y: -D, o: 0 }, [[3, '@brings', ON, 40, 140], [3, '@brings', { x: 0, y: 0 }, 900, 100], [8, '@place', OFF, 300]]);
  sc.play('c0', { x: -M, y: -D, o: 0 }, [[8, '@repair', ON, 40, -80], [8, '@repair', { x: 0, y: 0 }, 800]]);
  sc.play('s1', {}, [[8, '@place', OFF, 300]]);
  sc.play('m', {}, [[4, '@bot', { y: -8 }, 200], [4, '@says', { y: 0 }, 260], [7, '@model', { y: -8 }, 200], [7, '@did', { y: 0 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Where', 'RAG breaks'], ['A search finds the text,', 'a model writes the answer'], { on: 6, wait: '@rag+300' }, '@search', 104) + t.promise(92, 462, [['Find the place', '@find'], ['Repair it', '@repair'], ['Test it', '@test']], 8) };
  };
})();

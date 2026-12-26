/* Step 1, the opening in three parts: a customer in a supermarket, the phone with the chat, and behind the scene two help pages on a shelf: the new one (6 pm) and the old one (8 pm). A magnifying glass is the search: it goes past the new page and brings the old one to the AI model.
   At the end the old page is gone from the shelf, and the new one goes to the model. */
(function () {
  var k = KIT, S = k.S, t = k.studio, W = 198, H = 186, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, X = [x, x + w - W], sx = x + (w - W) / 2, sy = y + H + 20, my = sy + H + 14;
    var page = function (px, py, name, hour, fill, c) { return T.svg(T.box(px, py, W, H, 14, fill, 1.3)) + T.row(px, py + 12, 30, name, 22, { w: W, al: 'center', c: c }) + T.row(px, py + 82, 56, hour, 44, { w: W, al: 'center', b: 2, c: c }); };
    var gap = function (px, py) { return T.svg('<rect x="' + px + '" y="' + py + '" width="' + W + '" height="' + H + '" rx="14" fill="#FBFCFE" stroke="#8496B8" stroke-width="1.6" stroke-dasharray="7 7"/>'); };
    var cx = X[0] + W / 2, cy = y + 110, r = 58, lens = function (c, z) { return '<path d="M' + (cx + 44) + ' ' + (cy + 44) + 'l38 38" stroke="' + c + '" stroke-width="' + (z + 6) + '" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="' + z + '"/>'; };
    return T.top('h1', '2', 'help pages') + T.top('h2', '', 'Paid at 7 pm: too late', T.CLAY) + T.top('h3', '', 'The same for the next one', T.CLAY) + T.top('h4', '', 'The right page', '#2F7D55')
      + gap(X[1], y) + gap(sx, sy) + T.g('e', T.row(sx, sy, H, 'No page yet', 21, { w: W, al: 'center', c: T.MUT }))
      + page(X[0], y, 'New page', '6 pm', '#F3F6FB') + T.g('s1', page(X[1], y, 'Old page', '8 pm', '#F3F6FB'))
      + T.bar('m', x, my, w, 74, 'AI model', { fill: '#C6D9F6', mid: 1, z: 27, b: 1 })
      + T.g('c1', page(sx, sy, 'Old page', '8 pm', '#F6D5CB', T.CLAY)) + T.g('c0', page(sx, sy, 'New page', '6 pm', '#CFE8DF'))
      + T.g('g', T.svg(lens('#24345A', 13) + lens(T.BLUE, 10) + T.box(cx - 48, cy + r - 12, 96, 32, 16, T.BLUE, 1.2)) + T.row(cx - 48, cy + r - 12, 32, 'Search', 21, { w: 96, al: 'center', c: '#fff', b: 1 }));
  };
  // the ways, in units of the page: from the new page to the old one, and from the shelf down to the model
  var R = 452 - 40 - W, M = R / 2, D = H + 20;
  sc = k.scr({ id: 'h1', pair: 'cu3-market', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Support bot', sad: [4, '@late'], three: [2, '@but'], off: [6, '@rag'], panel: panel,
    chat: [{ me: ['Until when', 'can I pay today?'], on: [1, '@until'] }, { from: 'Support bot', it: ['You can pay', 'until 8 pm.'], think: [2, '@model'], on: [2, '@answers'] }] });
  var OFF = { o: 0 }, ON = { o: 1 };
  sc.play('h1', {}, [[4, '@late', OFF, 200, 200]]); sc.play('h2', OFF, [[4, '@late', ON, 300], [5, '@next', OFF, 200, 200]]); sc.play('h3', OFF, [[5, '@next', ON, 300], [8, '@repair', OFF, 200, 200]]); sc.play('h4', OFF, [[8, '@repair', ON, 300]]);
  sc.play('g', { x: M, y: D }, [[2, '@looks', { x: 0, y: 0 }, 800, 100], [3, '@goes', { x: R }, 900, 100], [3, '@brings', { x: M, y: D }, 900, 100], [3, '@one', { x: R, y: 0 }, 800, -500], [8, '@repair', { x: 0 }, 700, 600], [8, '@repair', { x: M, y: D }, 800], [8, '@test', { x: 0, y: 0 }, 700, -300]]);
  sc.play('c1', { x: M, y: -D, o: 0 }, [[3, '@brings', ON, 40, 140], [3, '@brings', { x: 0, y: 0 }, 900, 100], [8, '@place', OFF, 300]]);
  sc.play('c0', { x: -M, y: -D, o: 0 }, [[8, '@repair', ON, 40, -80], [8, '@repair', { x: 0, y: 0 }, 800]]);
  sc.play('e', {}, [[3, '@brings', OFF, 200, -500]]); sc.play('s1', {}, [[8, '@place', OFF, 300]]);
  sc.play('m', {}, [[4, '@bot', { y: -8 }, 200], [4, '@says', { y: 0 }, 260], [7, '@model', { y: -8 }, 200], [7, '@did', { y: 0 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Where', 'RAG breaks'], ['A search finds the text,', 'a model writes the answer'], { on: 6, wait: '@rag+300' }, '@search', 104) + t.promise(92, 462, [['Find the place', '@find'], ['Repair it', '@repair'], ['Test it', '@test']], 8) };
  };
})();

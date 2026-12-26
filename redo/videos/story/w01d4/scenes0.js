/* Step 1, the opening in three parts: a customer on the train, the phone with the chat, and behind the scene a card catalogue. The bot promises the first two drawers, and no card is in them. The right page comes up from the third one. With RAG the model gets this page first. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the panel is a card catalogue, as in a library: three open drawers with a bay above each, where the card comes up, and rows of small closed drawers below
  var DOOR = ['Our team', 'Support tab', 'Documents'], CW = 134, G = 12, UP = 176;
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 88, X = function (i) { return x + 13 + i * (CW + G); }, by = y + 26, dy = y + 192, sy = y + 286, sw = (w - 26 - 5 * 8) / 6, ay = y + 432;
    var pull = function (cx, v) { return d.shape('M' + (cx - 13) + ' ' + v + 'h26v3a13 13 0 0 1 -26 0z', d.c.mid, 1.3); };
    var card = function (fill, st) { return T.svg(T.box(X(2) + 10, by + 12, CW - 20, 172, 4, fill, 1.5) + d.line('M' + (X(2) + 22) + ' ' + (by + 38) + 'h' + (CW - 44), st, 1.6) + d.text(X(2) + 22, by + 50, CW - 44, 3, 12, 5, st)); }, words = T.t(X(2) + 10, by + 82, 'Refund', 22, { w: CW - 20, al: 'center' }) + T.t(X(2) + 10, by + 110, '5 business<br>days', 20.5, { w: CW - 20, al: 'center', b: 2 });
    return T.top('h1', '', 'The answer of the bot') + T.top('h2', '', 'All made up', T.CLAY) + T.top('h3', '', 'The real page')
      + T.svg(T.box(x + 22, y + 402, 44, 14, 0, d.c.mid, 1.4) + T.box(x + w - 66, y + 402, 44, 14, 0, d.c.mid, 1.4) + T.box(x + 4, y + 12, w - 8, 392, 3, d.c.blue, 1.6) + T.box(x, y, w, 14, 3, d.c.mid, 1.6) + DOOR.map(function (q, i) { return T.box(X(i), by, CW, 180, 2, d.c.pale, 1.3); }).join(''))
      + ['Nobody', 'No tab'].map(function (q, i) { return '<div class="a" style="inset:0;clip-path:inset(' + by + 'px 0 ' + (720 - dy) + 'px 0)">' + T.g('e' + i, T.svg('<path d="M' + (X(i) + 10) + ' ' + (dy + 20) + 'V' + (by + 12) + 'h' + (CW - 20) + 'V' + (dy + 20) + '" fill="#FBEFEA" stroke="#B24A31" stroke-width="2" stroke-dasharray="8 7"/>') + T.row(X(i) + 10, by + 60, 60, q, 25, { w: CW - 20, al: 'center', c: T.CLAY, b: 1 })) + '</div>'; }).join('')
      + '<div class="a" style="inset:0;clip-path:inset(' + by + 'px 0 ' + (720 - dy) + 'px 0)">' + T.g('page', card('#fff', '#9FB2D3') + T.g('pgr', card(d.c.green, '#7FB59B')) + words) + '</div>'
      + DOOR.map(function (q, i) { return T.svg(T.box(X(i), dy, CW, 82, 3, '#fff', 1.6) + pull(X(i) + CW / 2, dy + 53)) + T.row(X(i), dy + 11, 34, q, 20.5, { w: CW, al: 'center', b: 1 }); }).join('')
      + T.svg(d.many(12, function (i) { var u = x + 13 + (i % 6) * (sw + 8), v = sy + Math.floor(i / 6) * 56; return T.box(u, v, sw, 48, 2, d.c.pale, 1.2) + T.box(u + 12, v + 8, sw - 24, 12, 1, '#fff', 1) + d.disc(u + sw / 2, v + 33, 4, d.c.mid, 1.1); }))
      + T.svg(T.box(x, ay, w, 112, 12, d.c.mid, 1.5)) + T.row(x + 18, ay + 6, 40, 'The AI model reads', 23, { b: 1 }) + T.bar('n0', x + 14, ay + 48, w - 28, 50, 'Only the question', { fill: '#FFFFFF', z: 23, r: 6 }) + T.bar('n1', x + 14, ay + 48, w - 28, 50, 'Refund: 5 business days', { fill: d.c.green, z: 23, b: 1, r: 6 })
      + T.g('go', card(d.c.green, '#7FB59B') + words, X(2) + CW / 2, by + 98);
  };
  sc = k.scr({ id: 'a1', open: 1, pair: 'cu3-train', clean: 1, tag: 'Customer', app: 'Support bot', sad: [4, '@made'], three: [2, '@look'], off: [6, '@rag'], cue: { want: ['5 business days', [5, '@refund']], got: ['A made-up answer', [4, '@made']] }, panel: panel,
    chat: [{ me: ['Charged twice.', 'When do I get', 'my money back?'], on: [1, '@charged'] }, { from: 'Support bot', it: ['Our team works', 'on it. Look in', 'the support tab.'], think: [2, '@model'], on: [2, '@our'] }] });
  sc.play('h1', {}, [[4, '@made', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@made', { o: 1 }, 300, -200], [5, '@refund', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[5, '@refund', { o: 1 }, 300, -200]]);
  sc.play('e0', { y: UP }, [[3, '@no', { y: 0 }, 420]]); sc.play('e1', { y: UP }, [[3, '@no#2', { y: 0 }, 420, 100]]);
  sc.play('page', { y: UP }, [[5, '@documents', { y: 0 }, 520, 100], [6, '@gives', { o: 0 }, 60]]); sc.fade('pgr', 0, [[6, '@finds', 1]]);
  sc.play('go', { o: 0 }, [[6, '@gives', { o: 1 }, 40, 40], [6, '@gives', { y: 372, x: -146, s: .5 }, 620, -20], [6, '@gives', { o: 0 }, 140, -640]]);
  sc.play('n0', {}, [[6, '@gives', { o: 0 }, 160, -500]]); sc.play('n1', { o: 0 }, [[6, '@gives', { o: 1 }, 260, -640]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['RAG'], ['Code finds the right page,', 'and the model reads it first'], { on: 6, wait: '@rag+300' }, '@code', 104) + t.promise(92, 400, [['How code finds a page', '@finds'], ['How the model uses it', '@uses'], ['Why a search fails', '@fails']], 7) };
  };
})();

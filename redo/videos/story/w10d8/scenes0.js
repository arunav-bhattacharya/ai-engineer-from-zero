/* Step 1, the opening in three parts: a customer in his workshop, the phone with the wrong answer and the pay page that does not take the gift card, and behind the scene the question, the help page and the chat page, one below the other.
   A copy of the line of the help page goes down to the answer and turns around on its way. At the title the line itself goes below the answer, as its source: now each person can see the mistake. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the card of the pay page below the chat: no bubble, because nobody says it
  var body = function (b, T) { return T.g('pay', T.svg(T.box(b.x, b.y + 300, b.w, 108, 14, '#F6D5CB', 1.2) + T.cross(b.x + 28, b.y + 372, 13)) + T.t(b.x + 16, b.y + 312, 'Pay page', 20.5, { c: T.MUT }) + T.t(b.x + 52, b.y + 342, 'Gift card:', 22, { b: 1, c: T.CLAY }) + T.t(b.x + 52, b.y + 369, 'not accepted', 22, { b: 2, c: T.CLAY }), b.x + b.w / 2, b.y + 354); };
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, X = x + 16, W = w - 32, a = 164, b = 278, c = 456;
    var card = function (y, h, fill, s) { return T.svg(T.box(x, y, w, h, 14, fill, 1.3)) + T.t(X, y + 11, s, 21, { c: T.MUT }); }, join = function (y) { return '<path d="M' + (x + w / 2) + ' ' + y + 'v16" stroke="' + T.BLUE + '" stroke-width="5"/>'; };
    return T.top('h1', '', 'The bot has the right page') + T.top('h2', '', 'Turned around', T.CLAY) + T.top('h3', '', 'The page shows no source', T.CLAY) + T.top('h4', '', 'The page shows the source')
      + T.svg(join(a + 98) + join(b + 162)) + card(a, 98, '#C6D9F6', 'The customer asks') + T.t(X, a + 47, 'How do I add a crypto wallet?', 26, { b: 2 })
      + T.g('w2', T.svg(T.dash(x, b, w, 162, 14)) + T.t(X, b + 11, 'The bot finds', 21, { c: T.MUT })) + T.g('p2', card(b, 162, '#DCE5F2', 'The bot finds') + T.t(X, b + 43, 'Help page: payment methods', 25, { b: 2 }))
      + card(c, 202, '#F3F6FB', 'The chat page shows') + T.svg(T.dash(X, c + 45, W, 54, 11)) + T.g('ns0', T.svg(T.dash(X, c + 109, W, 80, 11))) + T.g('ns', T.svg(T.dash(X, c + 109, W, 80, 11, T.CLAY)) + T.row(X + 18, c + 109, 80, 'No source', 24, { b: 1, c: T.CLAY }))
      + T.bar('bad', X, c + 45, W, 54, 'A gift card is fine.', { fill: '#F6D5CB', z: 25, b: 2, c: T.CLAY })
      + T.bar('cp', X, b + 86, W, 60, 'You cannot pay with a gift card.', { fill: '#FFFFFF', z: 23, b: 1 }) + T.bar('q', X, b + 86, W, 60, 'You cannot pay with a gift card.', { fill: '#FFFFFF', z: 23, b: 1 }) + T.g('g', T.svg(T.box(X, c + 109, W, 80, 11, '#CFE8DF', 1.2)) + T.t(X + 18, c + 118, 'Source', 21, { c: '#23614A' }) + T.t(X + 18, c + 148, 'You cannot pay with a gift card.', 23, { b: 1, c: '#23614A' }));
  };
  sc = k.scr({ id: 'c1', pair: 'cu4-workshop', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Help chat', sad: [3, '@not'], three: [4, '@bot'], off: [6, '@chat'], body: body, panel: panel,
    chat: [{ it: ['How can I help?'], on: [1, 0] }, { me: ['How do I add a', 'crypto wallet?'], on: [1, '@how'] }, { it: ['Not possible. But a', 'gift card is fine.'], think: [2, '@bot'], on: [2, '@not'] }] });
  sc.play('pay', { in: 1 }, [[3, '@app', {}, 320, 0]]);
  sc.play('h1', {}, [[5, '@turned', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[5, '@turned', { o: 1 }, 260, -100], [5, '@no', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[5, '@no', { o: 1 }, 260, -100], [6, '@people', { o: 0 }, 180]]); sc.play('h4', { o: 0 }, [[6, '@people', { o: 1 }, 260, -200]]);
  // the help page comes, then its line
  sc.play('w2', {}, [[4, '@help', { o: 0 }, 160]]); sc.play('p2', { in: 1 }, [[4, '@help', {}, 320, -120]]); sc.play('q', { in: 1 }, [[4, '@cannot', {}, 320]]);
  // a copy of the line goes down to the answer and says the opposite there; the place of the source stays empty
  sc.play('cp', { o: 0 }, [[5, '@model', { o: 1 }, 20], [5, '@model', { y: 134 }, 700], [5, '@around', { o: 0 }, 120, -120]]); sc.play('bad', { o: 0 }, [[5, '@around', { o: 1 }, 260, -200]]);
  sc.play('ns', { o: 0 }, [[5, '@no', { o: 1 }], [6, '@people', { o: 0 }, 200, -500]]); sc.play('ns0', {}, [[5, '@no', { o: 0 }, 200]]);
  // at the title the line of the help page goes below the answer, as its source
  sc.play('g', { y: -188, o: 0 }, [[6, '@people', { o: 1 }, 40], [6, '@people', { y: 0 }, 760, -60]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['The chat UI'], ['The part of your bot', 'that people see'], { on: 6, wait: '@chat+750' }, '@only', 104) + t.promise(92, 400, [['Show the sources', '@sources'], ['Stream an answer', '@stream'], ['Find a wrong answer', '@find']], 7) };
  };
})();

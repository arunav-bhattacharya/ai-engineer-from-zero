/* Step 1, the opening in three parts: a customer in his workshop, the phone with the wrong answer and the pay page that does not take the gift card, and behind the scene a board with turning flaps, as in a station: the question, the help page and its line, the answer and its source.
   A copy of the line of the help page goes down to the answer and turns around there, and the flap of the source stays empty. At the title the line itself goes to the place of the source: now each person can see the mistake. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the card of the pay page below the chat: no bubble, because nobody says it
  var body = function (b, T) { return T.g('pay', T.svg(T.box(b.x, b.y + 300, b.w, 108, 14, '#F6D5CB', 1.2) + T.cross(b.x + 28, b.y + 372, 13)) + T.t(b.x + 16, b.y + 312, 'Pay page', 20.5, { c: T.MUT }) + T.t(b.x + 52, b.y + 342, 'Gift card:', 22, { b: 1, c: T.CLAY }) + T.t(b.x + 52, b.y + 369, 'not accepted', 22, { b: 2, c: T.CLAY }), b.x + b.w / 2, b.y + 354); };
  // the panel is a board with turning flaps, as in a station: the line of the help page comes down to the answer and turns around there; the flap of the source stays empty
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, w = B.w, y = B.y, X = x + 22, W = w - 44, H = 62, P = 102, R = function (i) { return y + 136 + i * P; }, cx = x + w / 2;
    var notch = function (v, c) { var m = v + H / 2; return d.line('M' + (X + 1) + ' ' + m + 'h12M' + (X + W - 1) + ' ' + m + 'h-12', c, 1.6); };
    var flap = function (id, i, s, fill, c) { return T.g(id, T.svg(d.box(X, R(i), W, H, 5, fill, 1.4) + notch(R(i), c === '#fff' ? '#8EA3C6' : T.INK)) + T.row(X + 24, R(i), H, s, 24, { b: 1, c: c }), cx, R(i) + H / 2); };
    return T.top('h1', '', 'The bot has the right page') + T.top('h2', '', 'Turned around', T.CLAY) + T.top('h3', '', 'The page shows no source', T.CLAY) + T.top('h5', '', 'The page shows no source') + T.top('h4', '', 'The page shows the source')
      + T.svg(d.box(x, y + 94, w, 538, 12, C.mid, 1.8) + [[x + 11, y + 105], [x + w - 11, y + 105], [x + 11, y + 621], [x + w - 11, y + 621]].map(function (q) { return d.disc(q[0], q[1], 4, '#fff', 1.2) + d.line('M' + (q[0] - 2.4) + ' ' + q[1] + 'h4.8', 0, 1.2); }).join('')
        + d.many(5, function (i) { return d.box(X - 5, R(i) - 4, W + 10, H + 8, 7, '#fff', 1.3) + d.box(X, R(i), W, H, 5, T.INK, 0) + notch(R(i), '#8EA3C6') + d.box(x + 6, R(i) + 18, 11, 24, 2, C.blue, 1.3) + d.box(x + w - 17, R(i) + 18, 11, 24, 2, C.blue, 1.3); }))
      + ['The customer asks', 'The bot finds', 'This page says', 'The chat page shows', 'Source'].map(function (s, i) { return T.row(X, R(i) - 33, 26, s, 20.5, { b: 1 }); }).join('')
      + flap('q0', 0, 'How do I add a crypto wallet?', T.INK, '#fff') + flap('p2', 1, 'Help page: payment methods', T.INK, '#fff') + flap('q', 2, 'You cannot pay with a gift card.', T.INK, '#fff') + flap('bad', 3, 'A gift card is fine.', C.clay, T.CLAY) + flap('ns', 4, 'No source', C.clay, T.CLAY)
      + flap('cp', 2, 'You cannot pay with a gift card.', T.INK, '#fff') + flap('g', 4, 'You cannot pay with a gift card.', C.green, '#23614A');
  };
  sc = k.scr({ open: 1, id: 'c1', pair: 'cu4-workshop', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Help chat', sad: [3, '@not'], three: [4, '@bot'], off: [6, '@chat'], cue: { want: ['No gift cards', [4, '@cannot']], got: ['A gift card is fine', [3, '@not']] }, body: body, panel: panel,
    chat: [{ it: ['How can I help?'], on: [1, 0] }, { me: ['How do I add a', 'crypto wallet?'], on: [1, '@how'] }, { it: ['Not possible. But a', 'gift card is fine.'], think: [2, '@bot'], on: [2, '@not'] }] });
  sc.play('pay', { in: 1 }, [[3, '@app', {}, 320, 0]]);
  sc.play('h1', {}, [[5, '@turned', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[5, '@turned', { o: 1 }, 260, -100], [5, '@no', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[5, '@no', { o: 1 }, 260, -100], [6, 0, { o: 0 }, 200]]); sc.play('h5', { o: 0 }, [[6, 0, { o: 1 }, 200], [6, '@people', { o: 0 }, 180]]); sc.play('h4', { o: 0 }, [[6, '@people', { o: 1 }, 260, -200]]);
  // the help page comes, then its line
  sc.play('p2', { rx: -90, o: 0 }, [[4, '@help', { rx: -90, o: 1 }, 20], [4, '@help', { rx: 0 }, 260]]); sc.play('q', { rx: -90, o: 0 }, [[4, '@cannot', { rx: -90, o: 1 }, 20], [4, '@cannot', { rx: 0 }, 260]]);
  // a copy of the line goes down to the answer and says the opposite there; the place of the source stays empty
  sc.play('cp', { o: 0 }, [[5, '@model', { o: 1 }, 20], [5, '@model', { y: 102 }, 700], [5, '@around', { y: 102, rx: 90 }, 200, 100], [5, '@around', { o: 0 }, 20]]); sc.play('bad', { rx: -90, o: 0 }, [[5, '@around', { rx: -90, o: 1 }, 20, -110], [5, '@around', { rx: 0 }, 240, -130]]);
  sc.play('ns', { rx: -90, o: 0 }, [[5, '@no', { rx: -90, o: 1 }, 20], [5, '@no', { rx: 0 }, 260], [6, '@people', { o: 0 }, 160, -200]]);
  // at the title the line of the help page goes below the answer, as its source
  sc.play('g', { y: -204, o: 0 }, [[6, '@people', { o: 1 }, 40], [6, '@people', { y: 0 }, 760, -60]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['The chat UI'], ['The part of your bot', 'that people see'], { on: 6, wait: '@chat+750' }, '@only', 104) + t.promise(92, 400, [['Show the sources', '@sources'], ['Stream an answer', '@stream'], ['Find a wrong answer', '@find']], 7) };
  };
})();

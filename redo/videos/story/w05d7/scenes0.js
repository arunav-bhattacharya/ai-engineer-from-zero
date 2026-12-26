/* Step 1, the opening in three parts: a customer on a garden bench, the phone with the chat, and behind the scene the two halves of the help bot: a large plug, the search, and a socket, the AI model. The right page comes out of the plug, but the plug is not in the socket, so the page stops at the closed top of the model. The model answers from its memory: yes, and that is wrong. On the last day, the app refuses the card, a bank account takes two days, and the payment is late.
   At the title the plug goes into the socket and takes the page with it, and the answer is no, with its source. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NO = { o: 0 }, sc;
  // heights in the panel, from the top of its field: the plug, its pins, the page between them, the socket. DOWN = the way of the plug into the socket
  var GY = 132, GH = 110, PIN = 68, PY = 252, PH = 88, MY = 368, DOWN = MY - GY - GH;
  // the notices of the app on the last day: no bubbles, because nobody says them
  var body = function (b, T) { return T.note('n1', b.x, b.y + 236, b.w, ['Due today:', 'card refused'], 'bad') + T.note('n2', b.x, b.y + 320, b.w, ['Bank account: 2 days']) + T.note('n3', b.x, b.y + 377, b.w, ['Paid too late'], 'bad'); };
  var panel = function (B, T) {
    var d = T.d, x = B.x + 16, w = B.w - 32, y = B.y, cx = x + w / 2, MH = 632 - MY, m = y + MY, OFF = 112, lay = function (id, q) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + q + '</div>'; }, page = function (f) { return T.svg(d.sheet(cx - 88, y + PY, 176, PH, f, 20)); };
    var line = function (id, q, bad, f, more) { return T.g(id, T.svg(T.box(x + 20, m + 100, w - 40, 142, 8, f, 1.4) + (bad ? T.cross : T.tick)(x + 58, m + 146, 17)) + T.row(x + 90, m + 118, 56, q, 38, { b: 2 }) + T.row(x + 42, m + 184, 40, more, 24, { c: T.MUT })); };
    return T.top('h1', '', 'The two halves of the bot') + T.top('h2', '', 'The page never arrives', T.CLAY) + T.top('h4', '', 'So the answer is wrong', T.CLAY) + T.top('h3', '', 'Now they are connected')
      + T.g('pa', page('#fff') + lay('pab', page('#CFE8DF')) + lay('par', page('#F6D5CB')) + T.row(cx - 77, y + PY + 12, 32, 'Help page', 21, { c: T.MUT }) + T.row(cx - 77, y + PY + 44, 34, 'No credit card', 23, { b: 2 }), cx, y + PY + PH / 2)
      // the socket, open at two places for the pins
      + T.svg(T.box(x, m, w, MH, 12, d.c.mid, 1.8) + [-1, 1].map(function (q) { var X = cx + q * OFF; return d.shape('M' + (X - 19) + ' ' + m + 'v78h38v-78', '#fff', 1.5) + d.line('M' + (X - 13) + ' ' + (m + 8) + 'v62M' + (X + 13) + ' ' + (m + 8) + 'v62', d.c.grey, 2.4); }).join('') + [x + 20, x + w - 20].map(function (X) { return d.disc(X, m + 22, 7, d.c.pale, 1.3) + d.line('M' + (X - 4) + ' ' + (m + 22) + 'h8', 0, 1.3); }).join('')) + T.row(cx - 90, m + 20, 48, 'AI model', 29, { b: 1, w: 180, al: 'center' })
      + T.g('em', T.svg(T.box(x + 20, m + 100, w - 40, 142, 8, '#fff', 1.4)) + T.row(x + 20, m + 100, 142, 'Waits for a page', 25, { c: T.MUT, w: w - 40, al: 'center' })) + line('m', 'Yes', 1, '#F6D5CB', 'From its memory') + line('a', 'No', 0, '#CFE8DF', 'Source: Payment methods')
      // the plug on its cable. The cable comes out of the holder at the top
      + '<div class="a" style="inset:0;clip-path:inset(' + (y + 92) + 'px 0 0 0)">' + T.g('c', T.svg(T.box(cx - 10, y - 60, 20, GY + 60, 0, d.c.mid, 1.5) + [-1, 1].map(function (q) { var X = cx + q * OFF; return d.shape('M' + (X - 11) + ' ' + (y + GY + GH - 4) + 'v' + (PIN - 2) + 'l5 6h12l5-6v' + -(PIN - 2) + 'z', '#fff', 1.6) + d.line('M' + X + ' ' + (y + GY + GH + 12) + 'v' + (PIN - 26), d.c.grey, 1.4); }).join('') + d.many(3, function (q) { return T.box(cx - 24 - q * 5, y + GY - 22 + q * 8, 48 + q * 10, 8, 2, d.c.blue, 1.3); }) + T.box(cx - 152, y + GY, 304, GH, 14, T.BLUE, 1.8) + d.line('M' + (cx - 151) + ' ' + (y + GY + GH - 16) + 'h302', '#9DB8E6', 1.4)
        + [-1, 1].map(function (q) { return d.many(4, function (n) { return d.line('M' + (cx + q * (104 + n * 10)) + ' ' + (y + GY + 26) + 'v44', '#9DB8E6', 2); }); }).join('')) + T.row(cx - 96, y + GY, GH - 16, 'Search', 34, { b: 1, w: 192, al: 'center', c: '#fff' })) + '</div>'
      + T.svg(T.box(cx - 34, y + 86, 68, 14, 3, T.INK, 0));
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu2-garden', clean: 1, tag: 'Customer', app: 'Bill app', small: .8, gap: 44, sad: [5, '@refuses'], three: [2, '@the'], off: [7, '@grounded'], cue: { want: ['No credit cards', [2, '@no']], got: ['Yes, Visa is fine', [4, '@yes']] }, body: body, panel: panel,
    chat: [{ me: ['Can I pay with', 'a credit card?'], on: [1, '@asks'] }, { it: ['Yes, with a Visa', 'or a Mastercard.'], think: [1, '@card'], on: [4, '@yes'] }] });
  sc.play('n1', { in: 1 }, [[5, '@refuses']]); sc.play('n2', { in: 1 }, [[6, '@bank']]); sc.play('n3', { in: 1 }, [[6, '@late']]);
  sc.play('h1', {}, [[3, '@never', NO, 200, 100]]); sc.play('h2', NO, [[3, '@never', { o: 1 }, 300, -150], [5, '@wrong', NO, 200, 100]]); sc.play('h4', NO, [[5, '@wrong', { o: 1 }, 300, -150], [7, '@grounded', NO, 200, 100]]); sc.play('h3', NO, [[7, '@grounded', { o: 1 }, 300, -150]]);
  // the page: out of the plug, down to the closed top of the socket; at the end it goes in together with the plug
  sc.play('pa', { y: -112 }, [[2, '@finds', { y: 0 }, 560], [3, '@page', { y: MY - PY - PH }, 420, 150], [3, '@never', { y: 8 }, 160], [3, '@never', { y: MY - PY - PH }, 200, -160], [7, '@cure', { y: 0 }, 420, -100], [7, '@grounded', { y: DOWN }, 520, -200], [7, '@model', NO, 60]]);
  sc.fade('pab', 0, [[2, '@no', 1, 320], [3, '@reaches', 0, 300, -100], [7, '@cure', 1, 300]]); sc.fade('par', 0, [[3, '@never', 1, 320, -100], [7, '@cure', 0, 300]]);
  sc.play('c', {}, [[7, '@grounded', { y: DOWN }, 520, -200]]);
  sc.play('em', {}, [[4, '@model', NO, 220], [5, '@it', NO, 10]]); sc.play('m', { in: 1 }, [[4, '@memory', {}, 320, 200], [7, '@cure', NO, 260]]); sc.play('a', { in: 1 }, [[7, '@pages', {}, 340, 50]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Grounded', 'answer'], ['The model writes only from', 'the pages that you give it'], { on: 7, wait: '@grounded+350' }, '@writes', 104) + t.promise(92, 452, [['Connect search and model', '@connect'], ['Let the bot refuse', '@refuse'], ['Show its real sources', '@sources']], 8) };
  };
})();

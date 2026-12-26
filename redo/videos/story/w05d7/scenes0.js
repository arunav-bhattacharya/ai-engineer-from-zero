/* Step 1, the opening in three parts: a customer on a garden bench, the phone with the chat, and behind the scene the two halves of the help bot: the search with a cable and a plug, and the AI model with an empty socket. The right page goes down the cable, but the plug is not in the socket, so the page falls down beside it and never gets in. The model answers from its memory: yes, and that is wrong. On the last day, the app refuses the card, a bank account takes two days, and the payment is late.
   At the title the plug goes into the socket, the page goes into the model, and the answer is no, with its source. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NO = { o: 0 }, sc;
  // heights in the panel: the search, the page below it, the plug, the model
  var SH = 74, PY = 92, PH = 92, GY = 208, GH = 44, MY = 300, MH = 184, DOWN = 32, END = GY - PY - PH + 6;
  // the notices of the app on the last day: no bubbles, because nobody says them
  var body = function (b, T) { return T.note('n1', b.x, b.y + 236, b.w, ['Due today:', 'card refused'], 'bad') + T.note('n2', b.x, b.y + 320, b.w, ['Bank account: 2 days']) + T.note('n3', b.x, b.y + 377, b.w, ['Paid too late'], 'bad'); };
  var panel = function (B, T) {
    var x = B.x + 30, w = B.w - 60, y = B.y + 126, cx = x + w / 2, lay = function (id, s) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + s + '</div>'; }, box = function (X, v, W, h, r, c, q, st) { return T.box(X, y + v, W, h, r, c, q === undefined ? 1.4 : q, st); };
    // the page is there two times: "pa" goes behind the front of the model, "pb" falls in front of it
    var page = function (id) { return T.g(id, T.svg(box(cx - 86, PY, 172, PH, 13, '#F3F6FB')) + lay(id + 'b', T.svg(box(cx - 86, PY, 172, PH, 13, '#CFE8DF'))) + lay(id + 'r', T.svg(box(cx - 86, PY, 172, PH, 13, '#F6D5CB'))) + T.row(cx - 70, y + PY + 12, 32, 'Credit card', 25.6, { c: T.MUT }) + T.row(cx - 68, y + PY + 44, 38, 'No', 32, { b: 2 }), cx, y + PY + PH / 2); };
    var line = function (id, s, c, f, more) { return T.g(id, T.svg(box(x + 18, MY + 66, w - 36, 100, 12, f, 1.2) + (c ? T.cross(x + 46, y + MY + 97, 13) : T.tick(x + 46, y + MY + 97, 13))) + T.row(x + 72, y + MY + 76, 42, s, 28, { b: 2 }) + T.row(x + 72, y + MY + 118, 34, more, 22, { c: T.MUT })); };
    return T.top('h1', '', 'The two halves of the bot') + T.top('h2', '', 'The page never arrives', T.CLAY) + T.top('h4', '', 'So the answer is wrong', T.CLAY) + T.top('h3', '', 'Now they are connected')
      + T.g('c', T.svg('<path d="M' + cx + ' ' + (y + 20) + 'V' + (y + GY + 4) + '" stroke="' + T.INK + '" stroke-width="15"/><path d="M' + cx + ' ' + (y + 20) + 'V' + (y + GY + 4) + '" stroke="#C6D9F6" stroke-width="12"/>' + box(cx - 20, GY + GH - 4, 9, 28, 3, '#FFFFFF', 1.3) + box(cx + 11, GY + GH - 4, 9, 28, 3, '#FFFFFF', 1.3) + box(cx - 40, GY, 80, GH, 11, T.BLUE)))
      + T.svg(box(x, 0, w, SH, 14, '#C6D9F6')) + T.row(x, y, SH, 'Search', 31, { b: 1, w: w, al: 'center' })
      + T.svg(box(cx - 56, MY - 12, 112, 20, 7, T.INK, 0)) + page('pa') + T.svg(box(x, MY, w, MH, 16, '#C6D9F6')) + T.row(x + 22, y + MY + 10, 48, 'AI model', 29, { b: 1 })
      + T.g('em', T.svg(box(x + 18, MY + 66, w - 36, 100, 12, '#F3F6FB', 1.2)) + T.row(x + 36, y + MY + 66, 100, 'Waits for a page', 24, { c: T.MUT })) + line('m', 'Yes', 1, '#F6D5CB', 'From its memory') + line('a', 'No', 0, '#CFE8DF', 'Source: Credit cards') + page('pb');
  };
  sc = k.scr({ id: 'c1', pair: 'cu2-garden', clean: 1, tag: 'Customer', app: 'Bill app', small: .8, gap: 44, sad: [5, '@refuses'], three: [2, '@the'], off: [7, '@grounded'], body: body, panel: panel,
    chat: [{ me: ['Can I pay with', 'a credit card?'], on: [1, '@asks'] }, { it: ['Yes, with a Visa', 'or a Mastercard.'], think: [1, '@card'], on: [4, '@yes'] }] });
  sc.play('n1', { in: 1 }, [[5, '@refuses']]); sc.play('n2', { in: 1 }, [[6, '@bank']]); sc.play('n3', { in: 1 }, [[6, '@late']]);
  sc.play('h1', {}, [[3, '@never', NO, 200, 100]]); sc.play('h2', NO, [[3, '@never', { o: 1 }, 300, -150], [5, '@wrong', NO, 200, 100]]); sc.play('h4', NO, [[5, '@wrong', { o: 1 }, 300, -150], [7, '@grounded', NO, 200, 100]]); sc.play('h3', NO, [[7, '@grounded', { o: 1 }, 300, -150]]);
  // the page: out of the search, down to the end of the cable, and to the floor
  sc.play('pb', { y: -70, o: 0 }, [[2, '@finds', { y: 0, o: 1 }, 520], [3, '@page', { y: END }, 520, 150], [3, '@never', { x: 86, y: END + 6, s: .9, rz: 10 }, 320], [3, '@never', { x: 124, y: MY - PY - PH / 2 - PH * .4 - 1, s: .8, rz: 0 }, 380], [7, '@cure', { x: 0, y: 0, s: 1 }, 760, -100], [7, '@model', { x: 0, y: 0, o: 0 }, 60, 100]]);
  sc.fade('pbb', 0, [[2, '@no', 1, 320], [3, '@reaches', 0, 300, -100], [7, '@grounded', 1, 300]]); sc.fade('pbr', 0, [[3, '@never', 1, 320, -500], [7, '@grounded', 0, 300]]); sc.fade('pab', 1, []); sc.fade('par', 0, []);
  sc.play('pa', NO, [[7, '@model', { o: 1 }, 60, 130], [7, '@writes', { y: MY - PY + 50 }, 900, 100], [7, '@pages', NO, 80]]);
  sc.play('c', {}, [[7, '@grounded', { y: DOWN }, 420, -500]]);
  sc.play('em', {}, [[4, '@model', NO, 220], [5, '@it', NO, 10]]); sc.play('m', { in: 1 }, [[4, '@memory', {}, 320, 200], [7, '@cure', NO, 260]]); sc.play('a', { in: 1 }, [[7, '@pages', {}, 340, 50]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Grounded', 'answer'], ['The model writes only from', 'the pages that you give it'], { on: 7, wait: '@grounded+350' }, '@writes', 104) + t.promise(92, 452, [['Connect search and model', '@connect'], ['Let the bot refuse', '@refuse'], ['Show its real sources', '@sources']], 8) };
  };
})();

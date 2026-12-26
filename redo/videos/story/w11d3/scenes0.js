/* Step 1, the opening in three parts: a customer in a book shop, the phone with an invented fee, and behind the scene the two mistakes of the bot below hundreds of examples. The training repairs the labels, and the fee stays wrong. At the title the fee comes from a document. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NC = 24, NR = 8, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 122, st = w / NC, c1 = y + 186, c2 = y + 346, H = 146, c, r, bg = '', cols = '';
    for (c = 0; c < NC; c++) { var one = ''; for (r = 0; r < NR; r++) { bg += T.box(x + c * st + 1, y + 38 + r * 16.5, st - 3, 13, 3, '#EEF3FB', .8, '#A9B9D6'); one += T.box(x + c * st + 1, y + 38 + r * 16.5, st - 3, 13, 3, T.BLUE, 0); } cols += '<div class="a" id="' + T.id('k' + c) + '" style="inset:0">' + T.svg(one) + '</div>'; }
    var card = function (id, v, col, a, b, sign, ink) { return T.g(id, T.svg(T.box(x, v, w, H, 16, col, 1.4) + T[sign](x + w - 48, v + H / 2, 25)) + T.t(x + 22, v + 28, a, 32, { b: 2, c: ink }) + T.t(x + 22, v + 82, b, 24, { c: ink }), x + w / 2, v + H / 2); };
    return T.top('h1', '2', 'mistakes of the bot') + T.top('h2', '2', 'weeks of training') + T.top('h3', '1', 'mistake is left', T.CLAY) + T.top('h4', '', 'Two jobs, two tools')
      + T.g('e0', T.t(x + 2, y + 2, 'Examples for the training', 22, { c: T.MUT })) + T.g('e1', T.t(x + 2, y + 2, 'Hundreds of examples', 22, { b: 1 })) + T.svg(bg) + cols
      + card('a0', c1, '#F6D5CB', 'Labels', 'The bot picks wrong ones', 'cross', T.CLAY) + card('a1', c1, '#CFE8DF', 'Labels', 'Right after the training', 'tick', '#23614A')
      + card('b0', c2, '#F6D5CB', 'Late fee', 'The bot invents it', 'cross', T.CLAY) + card('b1', c2, '#F6D5CB', 'Late fee', 'Invented again', 'cross', T.CLAY) + card('b2', c2, '#CFE8DF', 'Late fee', 'Read it in a document', 'tick', '#23614A');
  };
  sc = k.scr({ id: 'y1', pair: 'cu12-books', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Support bot', sad: [4, '@invents'], three: [2, '@team'], off: [6, '@fine'], panel: panel,
    chat: [{ me: ['How much is', 'the late fee?'], on: [1, '@support'] }, { it: ['$25'], on: [1, '@mistakes'] }, { bad: 'Invented', on: [1, '@invents'] }, { me: ['How much is it?'], on: [4, '@how'] }, { it: ['$40'], on: [4, '@invents'] }, { bad: 'Invented again', on: [4, '@number'] }] });
  for (var c = 0; c < NC; c++) sc.fade('k' + c, 0, [[2, '@hundreds', 1, 160, -c * 120]]);
  sc.play('e0', {}, [[2, '@hundreds', { o: 0 }, 160]]); sc.play('e1', { o: 0 }, [[2, '@hundreds', { o: 1 }, 260, -160]]);
  sc.play('a0', {}, [[3, '@right', { o: 0 }, 180]]); sc.play('a1', { o: 0 }, [[3, '@right', { o: 1 }, 260, -60]]);
  sc.play('b0', {}, [[4, '@invents', { o: 0 }, 160, -160]]); sc.play('b1', { o: 0 }, [[4, '@invents', { o: 1 }, 120], [4, '@again', { s: 1.03 }, 200], [4, '@again', { s: 1 }, 260], [7, '@not', { o: 0 }, 180]]); sc.play('b2', { o: 0 }, [[7, '@not', { o: 1 }, 280, -100]]);
  sc.play('h1', {}, [[2, '@two', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[2, '@two', { o: 1 }, 260, -160], [4, '@invents', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[4, '@invents', { o: 1 }, 260, -160], [7, '@not', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[7, '@not', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Fine-tuning'], ['Train a ready model a little more,', 'with your own examples'], { on: 6, wait: '@fine+300' }, '@train', 92) + t.promise(92, 400, [['What it repairs', '@what'], ['What it does not repair', '@does'], ['When it is worth the work', '@when']], 7) };
  };
})();

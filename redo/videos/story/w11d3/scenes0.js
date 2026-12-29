/* Step 1, the opening in three parts: a customer in a book shop, the phone with an invented fee, and behind the scene a workbench: the two mistakes of the bot are two pieces of work, and the training is a tool on the wall. It repairs the labels in fourteen days, and it is the wrong tool for the late fee. At the title the second tool comes, a document. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NC = 24, sc;
  // the panel has the shape of its topic: a workbench with two pieces of work, the wall with the tools above it, the strip with the fourteen days, and the box with the examples below
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, y = B.y, w = 452, g = w / 14, by = y + 432, TX = [x + 107, x + 345], PX = [x + 4, x + 236], c, cards = '';
    var span = function (X, Y, fill) { var z = Y + 72; return d.shape('M' + (X - 8) + ' ' + (z - 16) + 'V' + (Y + 24.7) + 'A26 26 0 0 1 ' + (X - 12) + ' ' + (Y - 23) + 'V' + (Y - 3) + 'L' + (X - 6) + ' ' + (Y + 4) + 'H' + (X + 6) + 'L' + (X + 12) + ' ' + (Y - 3) + 'V' + (Y - 23) + 'A26 26 0 0 1 ' + (X + 8) + ' ' + (Y + 24.7) + 'V' + (z - 16) + 'A18 18 0 1 1 ' + (X - 8) + ' ' + (z - 16) + 'Z', fill, 1.6) + d.disc(X, z, 8.5, '#fff', 1.5); };
    var hook = function (X) { return d.line('M' + (X - 9) + ' ' + (y + 157) + 'h18', 0, 4); };
    var piece = function (id, i, fill, a, q, sign, ink) { var X = PX[i]; return T.g(id, T.svg(T.box(X, by - 92, 212, 92, 5, fill, 1.6) + T[sign](X + 183, by - 62, 15)) + T.t(X + 16, by - 80, a, 27, { b: 2, c: ink }) + T.t(X + 16, by - 40, q, 21.5, { c: ink }), X + 106, by - 46); };
    for (c = 0; c < NC; c++) cards += '<div class="a" id="' + T.id('k' + c) + '" style="inset:0">' + T.svg(T.box(x + 88 + c * 11.6, y + 502 + (c * 5) % 3 * 5, 8.4, 60, 1.5, T.BLUE, 1)) + '</div>';
    return T.top('h1', '2', 'mistakes of the bot') + T.top('h2', '2', 'weeks of training') + T.top('h3', '1', 'mistake is left', T.CLAY) + T.top('h4', '', 'Two jobs, two tools')
      // fourteen days
      + T.g('dw', T.svg(d.many(14, function (i) { return T.box(x + i * g, y + 94, g, 38, 0, '#fff', 1.2); })) + T.g('dy', d.many(14, function (i) { return T.g('d' + i, T.svg(T.box(x + i * g, y + 94, g, 38, 0, '#C6D9F6', 1.2))); })) + d.many(14, function (i) { return T.row(x + i * g, y + 94, 38, i + 1, 20.5, { w: g, al: 'center' }); }))
      // the wall with its holes, two hooks
      + T.svg(T.box(x, y + 148, w, 172, 5, C.blue, 1.6) + d.many(18 * 6, function (i) { return d.disc(x + 14 + (i % 18) * 24.94, y + 162 + Math.floor(i / 18) * 24, 2, '#9DB2D6', 0); }) + hook(TX[0]) + hook(TX[1]))
      + T.g('t2', T.svg(d.sheet(TX[1] - 40, y + 164, 80, 102, '#fff', 16) + T.box(TX[1] - 17, y + 158, 34, 14, 3, C.mid, 1.4) + d.text(TX[1] - 28, y + 192, 56, 5, 13, 4, '#7F9FD3') + T.box(TX[1] - 62, y + 279, 124, 32, 4, '#fff', 1.3)) + T.row(TX[1] - 62, y + 279, 32, 'Document', 22, { b: 1, w: 124, al: 'center' }), TX[1], y + 164)
      + T.g('t1', T.svg(span(TX[0], y + 187, '#fff')) + T.g('tb', T.svg(span(TX[0], y + 187, T.BLUE))) + T.svg(T.box(TX[0] - 54, y + 279, 108, 32, 4, '#fff', 1.3)) + T.row(TX[0] - 54, y + 279, 32, 'Training', 22, { b: 1, w: 108, al: 'center' }), TX[0], y + 160) + T.g('tx', T.svg(T.cross(TX[1] + 52, y + 214, 17)), TX[1] + 52, y + 214)
      // the bench, and the box with the examples on its lower board
      + cards + T.svg([x + 16, x + w - 44].map(function (q) { return T.box(q, by + 18, 28, 182, 0, C.mid, 1.6); }).join('') + T.box(x + 16, y + 610, w - 32, 11, 0, C.mid, 1.6) + T.box(x, by, w, 20, 3, C.mid, 1.8) + T.box(x + 76, y + 540, 300, 70, 4, C.pale, 1.7) + T.box(x + 96, y + 553, 260, 40, 3, '#fff', 1.2))
      + T.g('e1', T.row(x + 96, y + 553, 40, 'Hundreds of examples', 21.5, { b: 1, w: 260, al: 'center' }))
      + piece('a0', 0, C.clay, 'Labels', 'Wrong ones', 'cross', T.CLAY) + piece('a1', 0, C.green, 'Labels', 'Right', 'tick', '#23614A') + piece('b0', 1, C.clay, 'Late fee', 'Invented', 'cross', T.CLAY) + piece('b1', 1, C.clay, 'Late fee', 'Invented again', 'cross', T.CLAY) + T.g('b3', T.svg(T.box(PX[1], by - 92, 212, 92, 5, '#fff', 1.6)) + T.t(PX[1] + 16, by - 80, 'Late fee', 27, { b: 2 }) + T.t(PX[1] + 16, by - 40, 'Still open', 21.5, {}), PX[1] + 106, by - 46) + piece('b2', 1, C.green, 'Late fee', 'Read, not invented', 'tick', '#23614A');
  };
  sc = k.scr({ id: 'y1', open: 1, pair: 'cu12-books', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Support bot', sad: [4, '@invents'], three: [1, '@picks'], off: [6, '@fine'], cue: { want: ['The real late fee', [4, '@late']], got: ['An invented number', [4, '@invents']] }, panel: panel,
    chat: [{ me: ['How much is', 'the late fee?'], on: [1, '@support'] }, { it: ['$25'], on: [1, '@mistakes'] }, { bad: 'Invented', on: [1, '@invents'] }, { me: ['How much is it?'], on: [4, '@how'] }, { it: ['$40'], on: [4, '@bot'] }, { bad: 'Invented again', on: [4, '@invents'] }] });
  for (var c = 0; c < NC; c++) sc.fade('k' + c, 0, [[2, '@hundreds', 1, 160, -c * 120]]);
  sc.play('dw', { o: 0 }, [[2, '@team', { o: 1 }, 260]]); sc.play('e1', { o: 0 }, [[2, '@hundreds', { o: 1 }, 260, -160]]);
  sc.play('a0', { in: 1 }, [[1, '@labels', {}, 300, 100], [3, '@right', { o: 0 }, 180]]); sc.play('a1', { o: 0 }, [[3, '@right', { o: 1 }, 260, -60]]);
  sc.play('b0', { in: 1 }, [[1, '@invents', {}, 300], [4, '@invents', { o: 0 }, 160, -160]]); sc.play('b1', { o: 0 }, [[4, '@invents', { o: 1 }, 120], [4, '@number', { s: 1.03 }, 200], [4, '@number', { s: 1 }, 260, -240], [6, '@fine', { o: 0 }, 180]]); sc.play('b3', { o: 0 }, [[6, '@fine', { o: 1 }, 220, -100], [7, '@not', { o: 0 }, 180]]); sc.play('b2', { o: 0 }, [[7, '@not', { o: 1 }, 280, -100]]);
  // the training works on the labels for fourteen days. Then the same tool goes to the late fee: it is the wrong one there
  for (var i = 0; i < 14; i++) sc.play('d' + i, { o: 0 }, [[2, '@two', { o: 1 }, 120, -i * 70]]);
  sc.fade('tb', 0, [[2, '@trains', 1, 260]]); sc.play('t1', { o: 0 }, [[2, '@team', { o: 1 }, 260], [2, '@trains', { y: 10 }, 260], [2, '@trains', { y: 0 }, 300, -300], [5, '@wrong', { x: 238 }, 600, 200], [6, '@train', { x: 0 }, 500]]);
  sc.play('tx', { s: .4, o: 0 }, [[5, '@wrong', { s: 1, o: 1 }, 260, -420], [6, '@train', { o: 0 }, 160, 60]]); sc.play('t2', { y: -14, o: 0 }, [[7, '@not', { y: 0, o: 1 }, 300, 100]]);
  sc.play('h1', {}, [[2, '@two', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[2, '@two', { o: 1 }, 260, -160], [4, '@invents', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[4, '@invents', { o: 1 }, 260, -160], [6, '@fine', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[6, '@fine', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Fine-tuning'], ['Train a ready model a little more,', 'with your own examples'], { on: 6, wait: '@fine+300' }, '@train', 92) + t.promise(92, 400, [['What it repairs', '@what'], ['What it does not repair', '@does'], ['When it is worth the work', '@when']], 7) };
  };
})();

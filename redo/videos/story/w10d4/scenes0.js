/* Step 1, the opening in three parts: a customer in a greenhouse, the chat with the card number, and behind the scene the support screen, which hides the number, and behind it eight sheets that show it in full.
   At the title the sheets go away, one blue strip, the mask, comes down, and only then the copies come up behind it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var R = [['Prompt', [3, '@prompt', 0]], ['Log 1', [3, '@log', 0]], ['Log 2', [3, '@log', -250]], ['Trace 1', [3, '@trace', 0]], ['Trace 2', [3, '@trace', -160]], ['Trace 3', [3, '@trace', -320]], ['Trace 4', [3, '@trace', -480]], ['Answer', [4, '@message', 0]]];
  var panel = function (B, T) {
    var d = T.d, cx = B.x + B.w / 2, top = B.y + 90, ST = 48, sy = top + 8 * ST, nx = cx + 168, W = function (i) { return B.w - (8 - i) * 9; }, clip = function (a, b, q) { return '<div class="a" style="inset:0;clip-path:inset(' + a + 'px 0 ' + (720 - b) + 'px 0)">' + q + '</div>'; };
    var sheet = function (i, f) { var w = W(i), X = cx - w / 2, Y = top + i * ST; return T.svg(d.shape('M' + X + ' ' + (sy + 80) + 'V' + (Y + 8) + 'a8 8 0 0 1 8-8H' + (X + w - 8) + 'a8 8 0 0 1 8 8V' + (sy + 80) + 'Z', f, 1.5)); };
    var no = function (i, o) { var Y = top + i * ST; return T.g('f' + i + (o ? 'w' : ''), T.row(nx - 256, Y, ST, '4111 1111 1111', 21, Object.assign({ w: 202, al: 'right' }, o))) + T.row(nx - 50, Y, ST, '1111', 21, Object.assign({ w: 50, al: 'right' }, o)); };
    return T.top('h1', '', 'The screen looks safe') + T.top('h2', '8', 'full copies of the number', T.CLAY) + T.top('h3a', '', 'First, the mask') + T.top('h3', '', 'One mask, 8 safe copies')
      // the sheets come up from behind the screen
      + clip(top - 2, sy + 40, R.map(function (q, i) {
        var X = cx - W(i) / 2 + 18, Y = top + i * ST, name = function (s2, o) { return T.row(X, Y, ST, s2, 21.5, Object.assign({ b: 1 }, o)); };
        return T.g('c' + i, sheet(i, '#FFFFFF') + T.g('r' + i, sheet(i, '#F6D5CB')) + T.g('g' + i, sheet(i, '#CFE8DF')) + T.g('u' + i, name(q[0]) + no(i)) + (i === 1 ? T.g('l1', sheet(1, d.c.red) + name('Log 1: lost', { c: '#fff', b: 2 }) + no(1, { c: '#fff', b: 1 })) : ''));
      }).join(''))
      // the mask: one strip over the first twelve digits of all sheets
      + clip(top - 2, sy + 4, T.g('mk', T.svg(T.box(nx - 214, top - 1, 160, 8 * ST + 12, 0, T.BLUE, 1.6) + [12, 148].map(function (q) { return d.line('M' + (nx - 214 + q) + ' ' + top + 'V' + sy, '#9DB8E6', 1.3); }).join('')) + T.row(nx - 214, top + 4 * ST - 30, 60, 'PII mask', 27, { b: 2, c: '#fff', w: 160, al: 'center' })))
      + T.svg(d.screen(B.x, sy, B.w, 132)) + T.t(B.x + 34, sy + 22, 'Support screen', 21.5, { c: T.MUT }) + T.row(B.x + 34, sy + 56, 50, '•••• •••• •••• 1111', 30, { b: 2 }) + T.g('ok', T.svg(T.tick(B.x + B.w - 54, sy + 66, 20)), B.x + B.w - 54, sy + 66);
  };
  sc = k.scr({ id: 'p1', open: 1, pair: 'cu11-greenhouse', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Your app', sad: [5, '@stranger'], three: [2, '@support'], off: [6, '@pii'], cue: { want: ['No full copy', [2, '@hides']], got: ['8 full copies', [4, '@eight']] }, panel: panel,
    chat: [{ me: ['My card 4111 1111', '1111 1111 was', 'charged twice.'], on: [1, '@full'] }, { from: 'Your app', it: ['We check card', '4111 1111', '1111 1111 now.'], on: [1, '@app'] }] });
  sc.play('h1', {}, [[4, '@eight', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@eight', { o: 1 }, 300, -200], [6, '@pii', { o: 0 }, 200]]); sc.play('h3a', { o: 0 }, [[6, '@pii', { o: 1 }, 300, -200], [6, '@before', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@before', { o: 1 }, 300, -160]]);
  sc.play('ok', { s: .5, o: 0 }, [[2, '@safe', { s: 1, o: 1 }]]);
  // at the title the full copies go away, the mask comes, and only then the app makes its copies: before the first copy
  sc.play('mk', { y: -400 }, [[6, '@pii', { y: 0 }, 700, -300]]);
  R.forEach(function (q, i) {
    var m = q[1]; sc.play('c' + i, { y: (8 - i) * 48 + 10 }, [[m[0], m[1], { y: 0 }, 460, m[2]], [6, '@pii', { y: (8 - i) * 48 + 10 }, 420, 100], [6, '@before', { y: 0 }, 460, 100 - i * 110]]); sc.play('u' + i, {}, []);
    sc.fade('r' + i, 0, [[4, '@full', 1, 260, -i * 80]]); sc.fade('g' + i, 0, [[6, '@hides', 1, 60]]); sc.play('f' + i, {}, [[6, '@hides', { o: 0 }, 160]]);
  });
  sc.fade('l1', 0, [[5, '@lost', 1], [6, '@hides', 0, 60]]); sc.play('f1w', {}, [[6, '@hides', { o: 0 }, 160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['PII mask'], ['PII is personal data.', 'Hide it before the first copy'], { on: 6, wait: '@pii+300' }, '@hides', 104) + t.promise(92, 400, [['Find all the copies', '@find'], ['Hide the right numbers', '@hide'], ['Close the ways back', '@close']], 7) };
  };
})();

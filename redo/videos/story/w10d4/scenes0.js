/* Step 1, the opening in three parts: a customer in a greenhouse, the chat with the card number, and behind the scene the places that keep this number. Only the screen hides it; eight rows below show it in full.
   At the title the mask stands on top, before the first copy, and row after row the number is hidden. */
(function () {
  var k = KIT, S = k.S, t = k.studio, P = 52, RH = 44, CARD = '4111 1111 1111 1111', sc;
  var R = [['Prompt', [3, '@prompt', 0]], ['Log 1', [3, '@log', 0]], ['Log 2', [3, '@log', -250]], ['Trace 1', [3, '@trace', 0]], ['Trace 2', [3, '@trace', -160]], ['Trace 3', [3, '@trace', -320]], ['Trace 4', [3, '@trace', -480]], ['Answer', [4, '@message', 0]]];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124;
    return T.top('h1', '', 'The screen looks safe') + T.top('h2', '8', 'full copies of the number', T.CLAY) + T.top('h3', '', 'One mask, 8 safe copies')
      + T.g('sc', T.bar('sb', x, y, w, 62, 'Support screen', { fill: '#CFE8DF', b: 1, z: 23, right: '•••• 1111', rw: 190, rc: '#17233F', rz: 22 }) + T.g('ok', T.svg(T.tick(x + w - 152, y + 31, 14)), x + w - 152, y + 31))
      + T.bar('mk', x, y, w, 62, 'PII mask', { fill: T.BLUE, c: '#fff', b: 2, z: 25, right: 'before the first copy', rw: 240, rc: '#fff', rb: 0, rz: 21 })
      + R.map(function (q, i) {
        var v = y + 80 + i * P, b = function (f) { return T.svg(T.box(x, v, w, RH, 11, f, 1.2)); }, n = function (s, o) { return T.row(x + w - 268, v, RH, s, 22, Object.assign({ w: 250, al: 'right' }, o)); };
        return b('#FFFFFF') + T.g('c' + i, b('#DCE5F2') + T.g('r' + i, b('#F6D5CB')) + (i === 1 ? T.g('l' + i, b('#B24A31')) : '') + T.g('g' + i, b('#CFE8DF')) + (i === 1 ? T.g('u1', T.row(x + 18, v, RH, q[0], 22, { b: 1 })) + T.g('u2', T.row(x + 18, v, RH, 'Log 1: lost', 22, { b: 2, c: '#fff' }) + n(CARD, { c: '#fff', b: 1 })) : T.row(x + 18, v, RH, q[0], 22, { b: 1 })) + T.g('f' + i, n(CARD)) + T.g('s' + i, n('Card 1111', { b: 1 })));
      }).join('');
  };
  sc = k.scr({ id: 'p1', pair: 'cu11-greenhouse', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Your app', sad: [5, '@stranger'], three: [2, '@support'], off: [6, '@pii'], panel: panel,
    chat: [{ me: ['My card number:', '4111 1111', '1111 1111'], on: [1, '@full'] }, { from: 'Your app', it: ['Thank you. We', 'look at it now.'], on: [1, '@app'] }] });
  sc.play('h1', {}, [[4, '@eight', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@eight', { o: 1 }, 300, -200], [6, '@pii', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@pii', { o: 1 }, 300, -200]]);
  sc.play('ok', { s: .5, o: 0 }, [[2, '@safe', { s: 1, o: 1 }]]);
  sc.play('sc', {}, [[6, '@pii', { o: 0 }, 200]]); sc.play('mk', { y: -30, o: 0 }, [[6, '@pii', { y: 0, o: 1 }, 420, -200]]);
  R.forEach(function (q, i) {
    var m = q[1], d = -i * 130; sc.play('c' + i, { y: -26, o: 0 }, [[m[0], m[1], { y: 0, o: 1 }, 340, m[2]]]);
    sc.fade('r' + i, 0, [[4, '@full', 1, 260, -i * 80]]); sc.fade('g' + i, 0, [[6, '@hides', 1, 260, d]]);
    sc.play('f' + i, {}, (i === 1 ? [[5, '@lost', { o: 0 }, 160]] : []).concat([[6, '@hides', { o: 0 }, 160, d]])); sc.play('s' + i, { o: 0 }, [[6, '@hides', { o: 1 }, 220, d - 140]]);
  });
  sc.fade('l1', 0, [[5, '@lost', 1]]); sc.play('u1', {}, [[5, '@lost', { o: 0 }, 160], [6, '@hides', { o: 1 }, 220, -270]]); sc.play('u2', { o: 0 }, [[5, '@lost', { o: 1 }, 220, -140], [6, '@hides', { o: 0 }, 160, -130]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['PII mask'], ['PII is personal data.', 'Hide it before the first copy'], { on: 6, wait: '@pii+300' }, '@hides', 104) + t.promise(92, 400, [['Find all the copies', '@find'], ['Hide the right numbers', '@hide'], ['Close the ways back', '@close']], 7) };
  };
})();

/* Step 1, the opening in three parts: a mother, the chat of the choir app, and behind the scene two models with their bill: 20 blocks for the large one, 1 for the small one. The small one gives a wrong answer.
   At the title the two questions change places: the hard one goes to the large model, the easy one to the small model. */
(function () {
  var k = KIT, S = k.S, t = k.studio, LH = 238, GAP = 16, D = LH + GAP, sc, I = []; for (var i = 0; i < 20; i++) I.push(i);
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, u = x + 16, v = w - 32, p = (v + 4) / 20;
    var lane = function (n, name, bill, at) { return T.svg(T.box(x, at, w, LH, 16, '#EAF1FC', 1.3)) + T.row(u + 2, at + 8, 40, name, 24, { b: 2 }) + bill + T.svg(I.map(function (i) { return T.box(u + i * p, at + 54, p - 4, 22, 4, '#CBDAF2', 0); }).join('')) + I.map(function (i) { return T.g(n + i, T.svg(T.box(u + i * p, at + 54, p - 4, 22, 4, T.BLUE, 0))); }).join(''); };
    var bill = function (id, s, at, c) { return T.g(id, T.row(u + v - 202, at + 8, 40, s, 23, { b: 1, c: c, w: 200, al: 'right' })); };
    var slot = function (v0, s) { return T.svg('<path d="M' + (u + 11) + ' ' + v0 + 'H' + (u + v - 11) + 'a11 11 0 0 1 11 11v112a11 11 0 0 1-11 11H' + (u + 11) + 'a11 11 0 0 1-11-11v-112a11 11 0 0 1 11-11Z" fill="#fff" stroke="#8496B8" stroke-width="1.5" stroke-dasharray="6 6"/>') + T.row(u, v0, 134, s, 21, { c: T.MUT, w: v, al: 'center' }); };
    return T.top('h1', '', 'The bill of the month') + T.top('h2', '', 'Cheap, but wrong', T.CLAY) + T.top('h3', '$135', 'a month, two models')
      + lane('a', 'Large model', bill('t1', '$273', y) + bill('t2', 'hard questions', y, T.BLUE), y) + lane('b', 'Small model', bill('t4', '$14', y + D, '#2F7D55') + bill('t5', 'easy questions', y + D, T.BLUE), y + D)
      + T.g('sl', slot(y + D + 90, 'The next question'))
      + T.g('ez', T.bar('e1', u, y + 90, v, 62, 'When is the rehearsal?', { fill: '#fff' }) + T.bar('e2', u, y + 162, v, 62, 'On Tuesday at 7', { fill: '#CFE8DF' }) + T.svg(T.tick(u + v - 32, y + 193, 14)))
      + T.g('hd', T.bar('d1', u, y + D + 90, v, 62, 'She is 14. What does she pay?', { fill: '#fff' }) + T.bar('d2', u, y + D + 162, v, 62, '', { fill: '#F6D5CB' }) + T.bar('d3', u, y + D + 162, v, 62, '', { fill: '#C6D9F6' })
        + T.g('w1', T.row(u + 18, y + D + 162, 62, 'She pays nothing', 22, { b: 1, c: T.CLAY })) + T.g('w2', T.row(u + v - 178, y + D + 162, 62, 'Page: $9', 23, { b: 2, c: T.CLAY, w: 160, al: 'right' })) + T.g('w3', T.row(u + 18, y + D + 162, 62, 'A test checks the answer', 22, { b: 1 })));
  };
  sc = k.scr({ id: 'c1', pair: 'cu9-break', clean: 1, big: { x: 0 }, tag: 'Mother of a singer', app: 'Choir app', sad: [4, '@page'], three: [1, '@model'], off: [6, '@model'], panel: panel,
    chat: [{ me: ['When is the', 'rehearsal?'], on: [1, '@app'] }, { from: 'Choir app', it: ['On Tuesday at 7.'], on: [1, '@answers'] }, { me: ['My daughter is 14.', 'What does she pay?'], on: [3, '@daughter'] }, { from: 'Choir app', it: ['She pays nothing.'], think: [3, '@concert'], on: [4, '@she'] }] });
  sc.play('h1', {}, [[4, '@nine', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@nine', { o: 1 }, 300, -200], [6, '@model', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@model', { o: 1 }, 300, -200]]);
  // the bill: one block = one part of twenty
  I.forEach(function (i) { sc.play('b' + i, { o: 0 }, [[2, '@small', { o: 1 }, 160, 200 - i * 20]].concat(i ? [[2, '@falls', { o: 0 }, 160, -(19 - i) * 130]] : [])); sc.play('a' + i, { o: 0 }, [[1, '@bill', { o: 1 }, 160, -i * 25]].concat(i > 8 ? [[6, '@easy', { o: 0 }, 160, -(19 - i) * 60]] : [])); });
  sc.play('t1', { o: 0 }, [[1, '@bill', { o: 1 }], [6, '@hard', { o: 0 }, 160]]); sc.play('t2', { o: 0 }, [[6, '@hard', { o: 1 }, 260, -160]]);
  sc.play('t4', { o: 0 }, [[2, '@fourteen', { o: 1 }, 260, -160], [6, '@easy', { o: 0 }, 160]]); sc.play('t5', { o: 0 }, [[6, '@easy', { o: 1 }, 260, -160]]);
  sc.play('sl', {}, [[3, '@daughter', { o: 0 }, 160, 160]]); sc.play('hd', { in: 1 }, [[3, '@daughter', {}], [6, '@hard', { y: -D }, 1000, 200]]); sc.play('ez', {}, [[6, '@hard', { y: D }, 1000, 200]]);
  sc.play('d2', { o: 0 }, [[4, '@she', { o: 1 }]]); sc.play('w1', { o: 0 }, [[4, '@she', { o: 1 }], [6, '@hard', { o: 0 }, 160, 400]]); sc.play('w2', { o: 0 }, [[4, '@page', { o: 1 }, 320, -900], [6, '@hard', { o: 0 }, 160, 400]]);
  sc.play('d3', { o: 0 }, [[6, '@hard', { o: 1 }, 260, 400]]); sc.play('w3', { o: 0 }, [[6, '@hard', { o: 1 }, 260, 200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Model', 'routing'], ['Easy questions to the small model,', 'hard ones to the large one'], { on: 6, wait: '@model+300' }, '@easy', 104) + t.promise(92, 462, [['Build a router', '@build'], ['Test it', '@test'], ['Pay less', '@less']], 7) };
  };
})();

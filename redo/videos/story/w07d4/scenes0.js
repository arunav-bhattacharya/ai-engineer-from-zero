/* Step 1, the opening in three parts: a customer on a park bench, the phone with the help bot, and behind the scene a shaft: the answers of the bot fall down to the customers, and nobody reads them. The wrong one brings a late fee.
   At the title, one rule closes the shaft as a bar: the next wrong answer stops on it, and the right answer comes out below. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, H = 66, P = 78, FL = 656, PLACE = function (i) { return FL - H - i * P; }, SRC = 160, GATE = 408, ROW = ['Your bill is $84.50', 'Autopay is on', 'It is due on May 3', 'The fee is $30', 'Yes, today', 'In 5 days'];
  var panel = function (B, T) {
    var x = B.x + 36, w = B.w - 72, one = function (id, s, f, c) { return T.bar(id, x, SRC, w, H, s, { fill: f || '#C6D9F6', z: 24, c: c, r: 12 }); };
    return T.top('h1', '', 'Each answer goes out') + T.top('h2', '100s', 'of answers a day') + T.top('h3', '', 'One rule reads them all')
      + T.svg(T.box(B.x + 20, 152 + 6, 8, FL - 152, 3, '#A9BFE0', 1.2) + T.box(B.x + B.w - 28, 152 + 6, 8, FL - 152, 3, '#A9BFE0', 1.2) + T.box(B.x + 20, FL + 4, B.w - 40, 8, 3, '#A9BFE0', 1.2))
      + ROW.map(function (q, i) { return one('a' + i, q); }).join('')
      + T.g('x', one('x0', '') + T.g('xc', T.svg(T.box(x, SRC, w, H, 12, '#F6D5CB', 1.2))) + T.row(x + 18, SRC, H, 'Not late', 24), x + w / 2, SRC + H / 2) + one('f', 'The result: a late fee', '#F6D5CB', T.CLAY)
      + T.g('n', one('n0', '') + T.g('nc', T.svg(T.box(x, SRC, w, H, 12, '#F6D5CB', 1.2) + T.cross(x + w - 34, SRC + H / 2, 16))) + T.row(x + 18, SRC, H, 'Not late', 24), x + w / 2, SRC + H / 2)
      + T.g('ok', T.svg(T.box(x, PLACE(0), w, H, 12, '#CFE8DF', 1.2) + T.tick(x + w - 34, PLACE(0) + H / 2, 16)) + T.row(x + 18, PLACE(0), H, 'It is late', 24), x + w / 2, PLACE(0) + H / 2)
      + T.g('ok2', T.svg(T.box(x, PLACE(1), w, H, 12, '#CFE8DF', 1.2) + T.tick(x + w - 34, PLACE(1) + H / 2, 16)) + T.row(x + 18, PLACE(1), H, 'It is due on May 3', 24), x + w / 2, PLACE(1) + H / 2)
      + T.g('g', T.svg(T.box(B.x + 12, GATE, B.w - 24, 72, 14, T.BLUE, 1.5)) + T.row(x + 18, GATE, 72, 'Rule: after 8 p.m. is late', 25, { c: '#fff', b: 1 }));
  };
  sc = k.scr({ id: 'a1', pair: 'cu7-park', clean: 1, tag: 'Customer', app: 'Help bot', sad: [3, '@late'], three: [3, '@after'], off: [5, '@code'], panel: panel,
    chat: [{ me: ['I paid at 9 p.m.', 'Is that late?'], on: [1, '@paid'] }, { from: 'Help bot', it: ['No, your payment', 'is not late.'], think: [2, '@bot'], on: [2, '@no'] }, { bad: 'Wrong: it is late', on: [3, '@late'] }] });
  sc.play('h1', {}, [[4, '@hundreds', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@hundreds', { o: 1 }, 300, -200], [5, '@code', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[5, '@code', { o: 1 }, 300, -200]]);
  var down = function (b, w, lead, y) { return [[b, w, { o: 1 }, 90, lead], [b, w, { y: y - SRC }, 420, lead - 60], [b, w, { y: y - SRC - 8 }, 80, lead - 490], [b, w, { y: y - SRC }, 80, lead - 580]]; };
  sc.play('x', { o: 0 }, down(3, '@after', -1100, PLACE(0)).concat([[4, '@bot', { o: 0 }, 200]])); sc.fade('xc', 0, [[3, '@customer', 1]]);
  sc.play('f', { o: 0 }, down(3, '@pays', 0, PLACE(1)).concat([[4, '@bot', { o: 0 }, 200]]));
  ROW.forEach(function (q, i) { sc.play('a' + i, { o: 0 }, down(4, '@bot', -260 - i * 430, PLACE(i)).concat([[5, '@code', { o: 0 }, 240, 100]])); });
  sc.play('g', { x: 60, o: 0 }, [[5, '@few', { x: 0, o: 1 }, 420]]); sc.play('n', { o: 0 }, down(5, '@test', 0, GATE - 10 - H)); sc.fade('nc', 0, [[5, '@rule', 1]]);
  sc.play('ok', { y: -110, o: 0 }, [[6, '@test', { o: 1 }, 90], [6, '@test', { y: 0 }, 420, -60]]);
  sc.play('ok2', { y: -30, o: 0 }, [[6, '@learn', { o: 1 }, 90], [6, '@learn', { y: 0 }, 300, -60]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Code check'], ['A few lines of plain code', 'that test one rule'], { on: 5, wait: '@code+650' }, '@few+300', 104) + t.promise(92, 400, [['Write a check', '@write'], ['Test it', '@test'], ['The faults it cannot see', '@faults']], 6) };
  };
})();

/* Step 1, the opening in three parts: a customer on a park bench, the phone with the help bot, and behind the scene a roller way: the answers come out of the help bot as slips with a bar code and run down to the customers, and nobody reads them. The wrong one brings a late fee.
   At the title, a gate with a reader stands over the way, the rule: the next wrong answer stops at it, and the right answers come out below. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, H = 62, P = 74, FL = 658, PLACE = function (i) { return FL - H - i * P; }, SRC = 140, GATE = 404, GH = 76, ROW = ['Your bill is $84.50', 'Autopay is on', 'It is due on May 3', 'The fee is $30', 'Yes, today', 'In 5 days'];
  var panel = function (B, T) {
    var d = T.d, x = B.x + 34, w = B.w - 68, lay = function (id, s) { return T.g(id, T.svg(s), x + w / 2, SRC + H / 2); };
    // a slip with its bar code. mark: 1 = a tick, 2 = a cross
    var slip = function (y, fill, mark) { return T.box(x, y, w, H, 3, fill, 1.4) + d.code(x + w - 82, y + 15, 66, H - 30) + (mark ? (mark === 1 ? T.tick : T.cross)(x + w - 110, y + H / 2, 14) : ''); }, say = function (y, s) { return T.row(x + 18, y, H, s, 24); }, one = function (id, y, s, fill, mark) { return T.g(id, T.svg(slip(y, fill || '#fff', mark)) + say(y, s), x + w / 2, y + H / 2); };
    var rail = function (X) { return T.box(X, 190, 16, FL + 14 - 190, 2, d.c.mid, 1.5) + d.many(9, function (i) { return d.disc(X + 8, 226 + i * 53, 2.6, '#fff', 1.1); }); }, foot = function (X) { return T.box(X, GATE - 18, 30, GH + 36, 4, d.c.mid, 1.6) + d.disc(X + 15, GATE - 6, 3, '#fff', 1.1) + d.disc(X + 15, GATE + GH + 6, 3, '#fff', 1.1); };
    return T.top('h1', '', 'Each answer goes out') + T.top('h2', 'Hundreds', 'of answers') + T.top('h3', '', 'One rule reads them all')
      + T.svg(d.many(11, function (i) { var y = 216 + i * 41; return T.box(B.x + 20, y + 9, B.w - 40, 8, 0, d.c.mid, 1.1) + T.box(x, y, w, 26, 5, '#F4F7FC', 1.2, '#6F86B0') + d.line('M' + (x + 14) + ' ' + (y + 7) + 'H' + (x + w - 14), '#DCE6F6', 3) + d.line('M' + (x + 8) + ' ' + y + 'v26M' + (x + w - 8) + ' ' + y + 'v26', '#6F86B0', 1.1); }) + rail(B.x + 8) + rail(B.x + B.w - 24) + T.box(B.x + 8, FL + 4, B.w - 16, 12, 2, d.c.mid, 1.5))
      + ROW.map(function (q, i) { return one('a' + i, SRC, q); }).join('')
      + T.g('x', T.svg(slip(SRC, '#fff')) + lay('xc', slip(SRC, '#F6D5CB')) + say(SRC, 'Not late'), x + w / 2, SRC + H / 2)
      + T.g('f', T.svg(d.line('M' + (x + 40) + ' ' + (PLACE(1) + 46) + 'V' + PLACE(0), T.CLAY, 2) + T.box(x + 18, PLACE(1), 250, 46, 23, '#F6D5CB', 1.5, T.CLAY)) + T.row(x + 18, PLACE(1), 46, 'The result: a late fee', 22, { c: T.CLAY, b: 1, w: 250, al: 'center' }))
      + T.g('n', T.svg(slip(SRC, '#fff')) + lay('nc', slip(SRC, '#F6D5CB', 2)) + say(SRC, 'Not late'), x + w / 2, SRC + H / 2)
      + one('ok', PLACE(0), 'It is late', '#CFE8DF', 1) + one('ok2', PLACE(1), 'It is due on May 3', '#CFE8DF', 1)
      + T.svg(T.box(B.x, 134, B.w, 70, 8, d.c.blue, 1.8) + T.box(x - 6, 196, w + 12, 8, 4, T.INK, 0) + d.many(4, function (i) { return d.disc(B.x + B.w - 90 + i * 18, 166, 4.5, i ? '#fff' : d.c.deep, 1.2); })) + T.row(B.x + 24, 134, 62, 'Help bot', 25, { b: 1 })
      + T.g('g', T.svg(foot(B.x) + foot(B.x + B.w - 30) + T.box(B.x + 14, GATE, B.w - 28, GH, 6, T.BLUE, 1.6) + T.box(x + w - 86, GATE + 16, 74, GH - 32, 4, '#fff', 1.3) + d.code(x + w - 78, GATE + 24, 60, GH - 48)) + T.row(x + 8, GATE, GH, 'Rule: after 8 p.m. is late', 23, { c: '#fff', b: 1 }));
  };
  sc = k.scr({ id: 'a1', open: 1, pair: 'cu7-park', clean: 1, tag: 'Customer', app: 'Help bot', sad: [3, '@late'], three: [3, '@after'], off: [5, '@code'], cue: { want: ['Late: after 8 p.m.', [3, '@eight']], got: ['Not late', [3, '@but']] }, panel: panel,
    chat: [{ me: ['I paid at 9 p.m.', 'Is that late?'], on: [1, '@paid'] }, { from: 'Help bot', it: ['No, your payment', 'is not late.'], think: [2, '@bot'], on: [2, '@no'] }, { bad: 'Wrong: it is late', on: [3, '@late'] }] });
  sc.play('h1', {}, [[4, '@hundreds', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@hundreds', { o: 1 }, 300, -200], [5, '@code', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[5, '@code', { o: 1 }, 300, -200]]);
  var down = function (b, w, lead, y) { return [[b, w, { o: 1 }, 90, lead], [b, w, { y: y - SRC }, 420, lead - 60], [b, w, { y: y - SRC - 8 }, 80, lead - 490], [b, w, { y: y - SRC }, 80, lead - 580]]; };
  sc.play('x', { o: 0 }, down(3, '@after', -1100, PLACE(0)).concat([[4, '@bot', { o: 0 }, 200]])); sc.fade('xc', 0, [[3, '@customer', 1]]);
  sc.play('f', { in: 1 }, [[3, '@pays', {}, 320], [4, '@bot', { o: 0 }, 200]]);
  ROW.forEach(function (q, i) { sc.play('a' + i, { o: 0 }, down(4, '@bot', -260 - i * 430, PLACE(i)).concat([[5, '@code', { o: 0 }, 240, 100]])); });
  sc.play('g', { y: -24, o: 0 }, [[5, '@few', { y: 0, o: 1 }, 420]]); sc.play('n', { o: 0 }, down(5, '@test', 0, GATE - 12 - H)); sc.fade('nc', 0, [[5, '@rule', 1]]);
  [['ok', '@test', 0], ['ok2', '@learn', 1]].forEach(function (q) { sc.play(q[0], { y: GATE + 7 - PLACE(q[2]), o: 0 }, [[6, q[1], { o: 1 }, 60], [6, q[1], { y: 0 }, 460, -60]]); });      // they come out from under the gate
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Code check'], ['A few lines of plain code', 'that test one rule'], { on: 5, wait: '@code+650' }, '@few+300', 104) + t.promise(92, 400, [['Write a check', '@write'], ['Test it', '@test'], ['The faults it cannot see', '@faults']], 6) };
  };
})();

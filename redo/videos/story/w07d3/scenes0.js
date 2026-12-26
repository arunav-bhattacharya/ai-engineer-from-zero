/* Step 1, the opening in three parts: a student on the steps of a university, the phone with the study bot, and behind the scene the test as an exam sheet: twenty boxes get a tick, and a stamp says passed. The new question is a strip of paper below the sheet, and it is wrong.
   At the title, the strip becomes a part of the sheet, and the last four questions are covered: they stay secret. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, ALL = [], q; for (q = 0; q < 20; q++) ALL.push(q);
  // the panel has the shape of its topic: an exam sheet with twenty questions, a stamp, and a strip of paper with the question that was not in the test
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y + 92, h = 426, ry = y + 90, RS = 32.6, cw = 192, X = [x + 20, x + w - 20 - cw], by = y + h + 22, BH = 88, cx = x + w - 54, U = function (i) { return X[i > 9 ? 1 : 0]; }, V = function (i) { return ry + (i % 10) * RS; };
    var strip = function (fill) { return T.svg(T.box(x, by, w, BH, 0, fill, 1.6) + T.box(cx - 19, by + BH / 2 - 19, 38, 38, 4, '#fff', 1.6)); };
    return T.top('h1', '20 of 20', 'answers are right') + T.top('h2', '', 'A better test set')
      + T.svg(d.sheet(x, y, w, h, '#fff', 0) + d.line('M' + x + ' ' + (y + 76) + 'H' + (x + w), 0, 1.4) + d.line('M' + (x + w / 2) + ' ' + (y + 90) + 'V' + (y + h - 14), '#BFD0EE', 1.4) + ALL.map(function (i) { return d.box(U(i) + 42, V(i) + 11, 62 + (i * 37) % 44, 5, 2.5, '#C3D1E8', 0) + d.box(U(i) + cw - 25, V(i) + 1, 25, 25, 3, '#fff', 1.4); }).join(''))
      + T.t(x + 20, y + 12, 'Test', 24, { b: 2 }) + T.t(x + 20, y + 42, 'Study bot', 21, { c: T.MUT })
      + ALL.map(function (i) { var u = U(i) + cw - 12.5, v = V(i) + 13.5; return T.row(U(i), V(i), 27, String(i + 1), 20.5, { c: T.MUT, w: 26, al: 'right' }) + T.g('t' + i, T.svg(T.box(u - 12.5, v - 12.5, 25, 25, 3, '#CFE8DF', 1.4) + d.line('M' + (u - 6.5) + ' ' + (v + .5) + 'l4.6 5L' + (u + 7) + ' ' + (v - 6), d.c.ok, 3.2)), u, v); }).join('')
      + T.g('st', T.svg(T.box(x + w - 176, y + 12, 156, 52, 6, '#fff', 3, d.c.ok) + T.box(x + w - 170, y + 18, 144, 40, 3, '#fff', 1.4, d.c.ok)) + T.row(x + w - 176, y + 12, 52, 'PASSED', 25, { b: 2, c: d.c.ok, w: 156, al: 'center' }), x + w - 98, y + 38)
      + T.g('se', T.svg(T.box(X[1] - 6, V(16), cw + 12, 4 * RS - 1, 4, T.BLUE, 1.5) + d.line('M' + (X[1] + 29) + ' ' + (V(18) - 4) + 'v-9a11 11 0 0 1 22 0v9', '#fff', 3.6) + d.box(X[1] + 22, V(18) - 5, 36, 27, 5, '#fff', 0) + d.disc(X[1] + 40, V(18) + 8, 3.6, T.BLUE, 0)) + T.row(X[1] + 74, V(16), 4 * RS - 1, 'Secret', 25, { b: 2, c: '#fff' }), X[1] + cw / 2, V(18))
      + T.g('n', strip('#F6D5CB') + T.g('ng', strip('#CFE8DF')) + T.t(x + 20, by + 11, 'New question', 21, { c: T.MUT }) + T.g('n45', T.t(x + 20, by + 40, '45 points: wrong', 28, { b: 2, c: T.CLAY }) + T.svg(d.line('M' + (cx - 9) + ' ' + (by + BH / 2 - 9) + 'l18 18m0 -18l-18 18', d.c.red, 4.2))) + T.g('n65', T.t(x + 20, by + 40, '65 points', 28, { b: 2 }) + T.svg(d.line('M' + (cx - 10) + ' ' + (by + BH / 2 + 1) + 'l7 7L' + (cx + 11) + ' ' + (by + BH / 2 - 9), d.c.ok, 4.6))), x + w / 2, by + BH / 2);
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu8-campus', clean: 1, tag: 'Student', app: 'Study bot', sad: [4, '@sixty'], three: [5, '@you'], off: [6, '@test'], cue: { want: ['65 points', [4, '@sixty']], got: ['45 points', [4, '@forty']] }, panel: panel,
    chat: [{ me: ['When is the lab?'], on: [1, '@bot'] }, { it: ['At 2 p.m.'], think: [1, '@model'], on: [1, '@answers'] }, { ok: 'Right', on: [2, '@right'] }, { me: ['My report is late.', 'How many points?'], on: [3, '@my'] }, { it: ['45 points'], think: [4, '@bot'], on: [4, '@forty'] }, { bad: 'Wrong: it is 65', on: [4, '@sixty'] }] });
  sc.play('h1', {}, [[6, '@test', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[6, '@test', { o: 1 }, 300, -200]]);
  ALL.forEach(function (i) { sc.play('t' + i, { s: .4, o: 0 }, [[5, '@changed', { s: 1, o: 1 }, 260, -500 - i * 70]]); });
  sc.play('st', { s: 1.7, o: 0 }, [[5, '@right', { s: 1, o: 1 }, 240, -120], [6, '@test', { o: 0 }, 200]]);
  sc.play('n', { y: 26, o: 0 }, [[5, '@perfect', { y: 0, o: 1 }, 420], [6, '@right', { y: -22 }, 480, -380]]);
  sc.fade('ng', 0, [[6, '@right', 1]]); sc.fade('n45', 1, [[6, '@right', 0, 160]]); sc.fade('n65', 0, [[6, '@right', 1, 260, -160]]);
  sc.play('se', { x: 40, o: 0 }, [[7, '@secret', { x: 0, o: 1 }, 420, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Test set'], ['The questions, with right answers,', 'that you check your bot with'], { on: 6, wait: '@test+650' }, '@questions', 104) + t.promise(92, 400, [['Build one', '@build'], ['Keep some questions secret', '@secret'], ['See when a score is luck', '@luck']], 7) };
  };
})();

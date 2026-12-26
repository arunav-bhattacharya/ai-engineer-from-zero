/* Step 1, the opening in three parts: a student on the steps of a university, the phone with the study bot, and behind the scene the test: twenty round places, each with a tick. A new question fits in none of them and falls down.
   At the title, the new question becomes a part of the test set, and the last column of questions stays secret. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, ALL = [], q; for (q = 0; q < 20; q++) ALL.push(q);
  var SECRET = [4, 9, 14, 19], PX = 82, PY = 90, D = 66;
  var panel = function (B, T) {
    var x = B.x + 29, y = B.y + 126, w = B.w - 40, by = y + 4 * PY + 14, bar = function (fill) { return T.svg(T.box(B.x + 20, by, w, 104, 16, fill, 1.4)); };
    return T.top('h1', '20 of 20', 'answers are right') + T.top('h2', '', 'A better test set')
      + ALL.map(function (i) {
        var u = x + (i % 5) * PX, v = y + Math.floor(i / 5) * PY, a = T.box(u, v, D, D, D / 2, '#CFE8DF', 1.3) + T.tick(u + D / 2, v + D / 2, 17);
        return T.svg(T.box(u, v, D, D, D / 2, '#F3F6FB', 1.2)) + T.g('t' + i, T.svg(a), u + D / 2, v + D / 2) + (SECRET.indexOf(i) > -1 ? T.g('s' + i, T.svg(T.box(u, v, D, D, D / 2, T.BLUE, 1.3)) + T.row(u, v, D, '?', 34, { c: '#fff', b: 2, w: D, al: 'center' }), u + D / 2, v + D / 2) : '');
      }).join('')
      + T.g('n', bar('#F6D5CB') + T.g('ng', bar('#CFE8DF')) + T.t(B.x + 42, by + 16, 'New question', 21, { c: T.MUT }) + T.g('n45', T.t(B.x + 42, by + 48, '45 points: wrong', 28, { b: 2, c: T.CLAY })) + T.g('n65', T.t(B.x + 42, by + 48, '65 points', 28, { b: 2 }) + T.svg(T.tick(B.x + B.w - 56, by + 52, 17))), B.x + B.w / 2, by + 52);
  };
  sc = k.scr({ id: 'c1', pair: 'cu8-campus', clean: 1, tag: 'Student', app: 'Study bot', sad: [4, '@sixty'], three: [5, '@you'], off: [6, '@test'], panel: panel,
    chat: [{ me: ['When is the lab?'], on: [1, '@bot'] }, { it: ['At 2 p.m.'], think: [1, '@model'], on: [1, '@answers'] }, { ok: 'Right', on: [2, '@right'] }, { me: ['My report is late.', 'How many points?'], on: [3, '@my'] }, { it: ['45 points'], think: [4, '@bot'], on: [4, '@forty'] }, { bad: 'Wrong: it is 65', on: [4, '@sixty'] }] });
  sc.play('h1', {}, [[6, '@test', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[6, '@test', { o: 1 }, 300, -200]]);
  ALL.forEach(function (i) { sc.play('t' + i, { s: .4, o: 0 }, [[5, '@changed', { s: 1, o: 1 }, 260, -500 - i * 70]]); });
  sc.play('n', { x: -380, y: -200, o: 0 }, [[5, '@perfect', { o: 1 }, 160], [5, '@perfect', { x: 0 }, 600, -170], [5, '@perfect', { y: -186 }, 140, -780], [5, '@perfect', { y: -200 }, 140, -920], [5, '@little', { y: 0 }, 420, 200], [5, '@little', { y: -9 }, 90, -220], [5, '@little', { y: 0 }, 90, -310]]);
  sc.fade('ng', 0, [[6, '@right', 1]]); sc.fade('n45', 1, [[6, '@right', 0, 160]]); sc.fade('n65', 0, [[6, '@right', 1, 260, -160]]);
  SECRET.forEach(function (i, j) { sc.fade('s' + i, 0, [[7, '@secret', 1, 260, 300 - j * 110]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Test set'], ['The questions, with right answers,', 'that you check your bot with'], { on: 6, wait: '@test+650' }, '@questions', 104) + t.promise(92, 400, [['Build one', '@build'], ['Keep some questions secret', '@secret'], ['See when a score is luck', '@luck']], 7) };
  };
})();

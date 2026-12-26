/* Step 1, the opening in three parts: a student at his desk in the night, the phone with the chat bot, and behind the scene a ladder: each rung is one question. Two rungs hold. On the third one the ball falls through: nobody tried it before.
   At the title, an eval tries all the rungs and counts the good ones. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, NAMES = ['Late fee', 'Autopay', 'Students', 'Refund', 'Typos'], BAD = [2, 4], H = 64, P = 97, Y = function (i) { return 556 - i * P; }, GAP = 56, D = 30, FLOOR = 664;
  var panel = function (B, T) {
    var x = B.x + 34, w = B.w - 68, cx = x + w / 2, hw = (w - GAP) / 2, post = function (u) { return T.box(u, 126 + 26, 16, FLOOR - 152, 3, '#C6D9F6', 1.3); };
    return T.top('h1', '2 of 5', 'questions tried') + T.top('h2', '', 'Try all the questions') + T.top('h3', '3 of 5', 'answers are right') + T.top('h4', '', 'Stop: not live yet')
      + T.svg(post(B.x + 22) + post(B.x + B.w - 38) + T.box(B.x + 22, FLOOR - 1, B.w - 44, 4, 1, T.INK, 0))
      + NAMES.map(function (q, i) {
        var y = Y(i), b = BAD.indexOf(i) > -1, half = function (u) { return T.svg(T.box(u, y, hw, H, 12, '#F6D5CB', 1.4)); };
        return (b ? T.g('b' + i, half(x) + half(x + hw + GAP) + T.row(x + 20, y, H, q, 25, { b: 1 }) + T.row(x + hw + GAP + 20, y, H, 'Wrong', 24, { c: T.CLAY, b: 1 })) : '')
          + T.g('w' + i, T.bar('v' + i, x, y, w, H, q, { z: 25, r: 12 })) + (b ? '' : T.g('g' + i, T.svg(T.box(x, y, w, H, 12, '#CFE8DF', 1.4) + T.tick(x + w - 36, y + H / 2, 16)) + T.row(x + 18, y, H, q, 25, { b: 1 })));
      }).join('') + T.g('ball', T.svg(T.box(cx - D / 2, Y(1) - D - 1, D, D, D / 2, T.BLUE, 1.6)), cx, Y(1) - D / 2);
  };
  sc = k.scr({ id: 'd1', pair: 'cu8-room', clean: 1, tag: 'Student', app: 'Chat bot', sad: [4, '@made'], three: [5, '@your'], off: [6, '@eval'], panel: panel,
    chat: [{ me: ['What is the fee?'], on: [1, '@chat'] }, { it: ['$25'], think: [1, '@you'], on: [2, '@two'] }, { ok: 'Right', on: [2, '@right'] }, { me: ['Do students pay', 'a lower fee?'], on: [3, '@do'] }, { it: ['No.'], think: [4, '@bot'], on: [4, '@no'] }, { bad: 'Made up', on: [4, '@made'] }] });
  sc.play('h1', {}, [[6, '@eval', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[6, '@eval', { o: 1 }, 300, -200], [6, '@counts', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@counts', { o: 1 }, 300, -200], [7, '@stops', { o: 0 }, 200]]); sc.play('h4', { o: 0 }, [[7, '@stops', { o: 1 }, 300, -200]]);
  // the ball: on rung i it stands at -(i - 1) * P. A step up is an arc, a fall goes through the gap to the floor
  var on = function (i) { return -(i - 1) * P; }, LOW = FLOOR - Y(1) + 1, step = function (b, w, lead, i) { return [[b, w, { y: on(i) - 26 }, 260, lead], [b, w, { y: on(i) }, 150, lead - 260]]; }, fall = function (b, w, lead) { return [[b, w, { y: LOW }, 460, lead], [b, w, { y: LOW - 14 }, 100, lead - 460], [b, w, { y: LOW }, 100, lead - 560]]; };
  sc.play('ball', {}, step(5, '@user', 300, 2).concat(fall(5, '@fault', 0), step(6, '@asks', 0, 3), step(6, '@many', -100, 4), fall(6, '@questions', -250)));
  BAD.forEach(function (i, j) { var q = [[5, '@fault', 60], [6, '@questions', -190]][j]; sc.play('w' + i, {}, [[q[0], q[1], { o: 0 }, 60, q[2]]]); sc.play('b' + i, { o: 0 }, [[q[0], q[1], { o: 1 }, 60, q[2]]]); });
  [0, 1].forEach(function (i) { sc.fade('w' + i, 0, []); }); sc.fade('g3', 0, [[6, '@asks', 1, 220, -420]]); sc.fade('w3', 1, [[6, '@asks', 0, 160, -480]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Evals'], ['A test with many questions', 'that counts the right answers'], { on: 6, wait: '@eval+650' }, '@test', 104) + t.promise(92, 400, [['Build one', '@build'], ['Read its score', '@score'], ['Stop a bad change', '@stops']], 7) };
  };
})();

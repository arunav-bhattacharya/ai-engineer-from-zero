/* Step 1, the opening in three parts: a customer in a hotel room, the phone with the support bot, and behind the scene the two halves of the bot: the search and the AI model. Two developers blame two different halves. Then a door closes over both:
   there is only one score for the final answer. At the title, the door opens, and each half has its own score. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, A = 172, M = 352, H = 150, R = 536, RH = 118;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, cx = x + w / 2, half = function (y, f) { return T.svg(T.box(x, y, w, H, 14, f, 1.4)); }, name = function (y, a, s) { return T.t(x + 22, y + 20, a, 29, { b: 2 }) + T.t(x + 22, y + 60, s, 22, { c: T.MUT }); };
    var tag = function (id, y, s, f, c) { return T.g(id, T.svg(T.box(x + 14, y + 98, w - 28, 40, 10, f, 1.2)) + T.row(x + 30, y + 98, 40, s, 22, { b: 1, c: c })); };
    return T.top('h1', '', 'The bot has two halves') + T.top('h2', '', 'One score for the bot') + T.top('h3', '', 'One score for each half')
      + T.svg('<path d="M' + cx + ' ' + (A + H + 3) + 'v14" stroke="' + T.BLUE + '" stroke-width="5"/><path d="M' + (cx - 9) + ' ' + (A + H + 15) + 'h18l-9 12z" fill="' + T.BLUE + '"/>')
      + T.g('s', half(A, '#C6D9F6') + T.g('sr', half(A, '#F6D5CB')) + name(A, 'Search', 'Finds the help pages') + tag('s1', A, 'Developer 2: wrong here', '#FFFFFF', T.CLAY) + tag('s2', A, 'Score: 1 of 2', '#FFFFFF', T.CLAY), cx, A + H / 2)
      + T.g('m', half(M, '#C6D9F6') + T.g('mg', half(M, '#CFE8DF')) + name(M, 'AI model', 'Writes the answer') + tag('m1', M, 'Developer 1: wrong here', '#FFFFFF', T.CLAY) + tag('m2', M, 'Score: 2 of 2', '#FFFFFF', '#2F7D55'), cx, M + H / 2)
      + T.g('d', T.svg(T.box(x - 6, A - 8, w + 12, M + H - A + 16, 16, T.BLUE, 1.6) + T.box(x + w - 24, A + 130, 12, 70, 6, '#fff', 0)) + T.t(x + 20, A + 122, 'The bot is closed', 31, { c: '#fff', b: 1, w: w - 40, al: 'center' }) + T.t(x + 20, A + 168, 'Which half is wrong?', 24, { c: '#fff', w: w - 40, al: 'center' }), x - 6, A + 165)
      + T.g('f', T.svg(T.box(x, R, w, RH, 14, '#F6D5CB', 1.4) + T.cross(x + w - 44, R + RH / 2, 21)) + T.t(x + 22, R + 18, 'The final answer', 23, { c: T.MUT }) + T.t(x + 22, R + 50, '0 of 1', 36, { b: 2, c: T.CLAY }))
      + T.g('fx', T.svg(T.box(x, R, w, RH, 14, T.BLUE, 1.4)) + T.t(x + 22, R + 18, 'Repair first', 23, { c: '#fff' }) + T.t(x + 22, R + 50, 'The search', 34, { b: 2, c: '#fff' }));
  };
  sc = k.scr({ id: 'e1', pair: 'cu10-hotel', clean: 1, tag: 'Customer', app: 'Support bot', sad: [2, '@page'], three: [3, '@this'], off: [6, '@rag'], panel: panel,
    chat: [{ me: ['How much can', 'I pay at once?'], on: [1, '@how'] }, { from: 'Support bot', it: ['You can pay', '$5,000.'], think: [2, '@bot'], on: [2, '@five'] }, { bad: 'Wrong: $10,000', on: [2, '@ten'] }] });
  sc.play('h1', {}, [[5, '@score', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@score', { o: 1 }, 300, -200], [6, '@opens', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@opens', { o: 1 }, 300, -200]]);
  sc.play('s', { in: 1 }, [[3, '@searches', {}, 320, 300]]); sc.play('m', { in: 1 }, [[3, '@model', {}, 320, 300]]);
  sc.fade('m1', 0, [[4, '@model', 1], [5, '@final', 0, 200, -700]]); sc.fade('s1', 0, [[4, '@search', 1], [5, '@final', 0, 200, -700]]);
  sc.play('f', { in: 1 }, [[5, '@final', {}, 320, 200], [7, '@half', { o: 0 }, 200]]); sc.play('d', { ry: -89.5, o: 0 }, [[5, '@final', { o: 1 }, 20, -300], [5, '@final', { ry: 0 }, 520, -320], [6, '@opens', { ry: -89.5 }, 560], [6, '@opens', { o: 0 }, 20, -560]]);
  sc.fade('sr', 0, [[6, '@half', 1]]); sc.fade('s2', 0, [[6, '@half', 1]]); sc.fade('mg', 0, [[6, '@own', 1, 320, -100]]); sc.fade('m2', 0, [[6, '@own', 1, 320, -100]]);
  sc.play('fx', { in: 1 }, [[7, '@half', {}, 320, -150]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['RAG', 'evaluation'], ['A score for the search,', 'and a score for the answer'], { on: 6, wait: '@evaluation' }, '@gives', 104) + t.promise(92, 462, [['Measure the search', '@measure'], ['Measure the answer', '@halves'], ['Know what to repair first', '@know']], 8) };
  };
})();

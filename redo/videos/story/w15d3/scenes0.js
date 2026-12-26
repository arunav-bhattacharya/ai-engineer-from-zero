/* Step 1, the opening in three parts: a customer in her armchair with her phone, the phone with the wrong day, and behind the scene the way of the plan: it goes through the checker and comes out at the customer. The checker says yes to the wrong day.
   At the title the checker is tested: the wrong plan stays above it, and the repaired plan goes through. */
(function () {
  var k = KIT, S = k.S, t = k.studio, PH = 92, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, g = y + PH + 44, gh = 148, d = g + gh + 44, cx = x + w / 2;
    var plan = function (id, v, day, f, c) { return T.g(id, T.svg(T.box(x + 16, v, w - 32, PH, 13, f, 1.5)) + T.g(id + 't', T.row(x + 38, v, PH, 'Payment plan', 24, { c: c }) + T.row(x + w - 214, v, PH, day, 36, { b: 2, c: c, w: 176, al: 'right' })), cx, v + PH / 2); }, ver = function (id, s, f, c) { return T.bar(id, x + w - 132, g + 30, 112, 88, s, { fill: f, z: 34, b: 2, c: c, mid: 1 }); };
    return T.top('h1', '', 'A checker reads the plan') + T.top('h2', '', 'The checker is wrong too', T.CLAY) + T.top('h3', '', 'A checker with a test')
      + T.svg(T.dash(x + 16, y, w - 32, PH, 13) + '<path d="M' + cx + ' ' + (y + PH) + 'V' + g + 'M' + cx + ' ' + (g + gh) + 'V' + d + '" stroke="' + T.BLUE + '" stroke-width="4"/>' + T.box(x, d, w, 152, 16, '#F3F6FB', 1.4) + T.dash(x + 16, d + 44, w - 32, PH, 13)) + T.t(x + 20, d + 9, 'To the customer', 22, { c: T.MUT })
      + plan('p0', y, 'the 5th', '#FFFFFF') + plan('p1', d + 44, 'the 5th', '#F6D5CB', T.CLAY) + plan('p2', d + 44, 'the 12th', '#CFE8DF') + plan('p3', y, 'the 5th', '#F6D5CB', T.CLAY)
      + T.bar('ck', x, g, w, gh, '', { fill: T.BLUE, r: 16 }) + T.t(x + 24, g + 38, 'Checker', 31, { b: 1, c: '#fff' }) + T.g('c0', T.t(x + 24, g + 84, 'Compares each number', 22, { c: '#fff' })) + T.g('c1', T.t(x + 24, g + 84, 'Nobody tested it', 22, { c: '#fff', b: 1 })) + T.g('c2', T.t(x + 24, g + 84, 'Tested', 22, { c: '#fff', b: 1 }))
      + ver('v0', '...', '#DCE5F2') + ver('v1', 'Yes', '#CFE8DF') + ver('v2', 'Yes', '#F6D5CB', T.CLAY) + ver('v3', 'No', '#F6D5CB', T.CLAY) + ver('v4', 'Yes', '#CFE8DF');
  };
  var DN = PH + 44 + 148 + 44 + 44, HID = PH + 72;
  sc = k.scr({ id: 'c1', pair: 'cu5-window', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [2, '@fail'], three: [3, '@checker'], off: [6, '@test'], panel: panel,
    chat: [{ from: 'Bill app', it: ['Your payment', 'came back.'], on: [1, '@bank'] }, { me: ['Please not before', 'the 12th.'], on: [1, '@my'] }, { from: 'AI helper', it: ['Your new payment:', 'on the 5th.'], think: [2, '@ai'], on: [2, '@plans'] }, { bad: 'It can fail again', on: [2, '@fail'] }] });
  var NO = { o: 0 }, ON = { o: 1 };
  // the plan goes behind the checker and comes out below it. Its words are not there while it is behind
  sc.play('p0', {}, [[3, '@says', { y: HID }, 480], [3, '@says', NO, 10]]); sc.fade('p0t', 1, [[3, '@says', 0, 160, -160]]);
  sc.play('p1', { y: HID - DN, o: 0 }, [[4, '@so', ON, 10], [4, '@so', { y: 0 }, 640], [6, '@test', NO, 200, -100]]); sc.fade('p1t', 0, [[4, '@so', 1, 200, -330]]);
  sc.play('v0', {}, [[3, '@yes', NO, 140]]); sc.play('v1', NO, [[3, '@yes', ON, 260, -160], [5, '@wrong', NO, 140]]); sc.play('v2', NO, [[5, '@wrong', ON, 260, -160], [6, '@test', NO, 140]]);
  sc.play('c0', {}, [[5, '@nobody', NO, 140]]); sc.play('c1', NO, [[5, '@nobody', ON, 260, -160], [6, '@checker', NO, 140]]); sc.play('c2', NO, [[6, '@checker', ON, 260, -160]]);
  sc.play('p3', NO, [[6, '@test', ON, 320, -200]]); sc.play('v3', NO, [[6, '@checker', ON, 260, -160], [7, '@use', NO, 140]]); sc.play('v4', NO, [[7, '@use', ON, 260, -160]]);
  sc.play('p2', { y: HID - DN, o: 0 }, [[7, '@use', ON, 10, -300], [7, '@use', { y: 0 }, 640, -310]]); sc.fade('p2t', 0, [[7, '@use', 1, 200, -640]]);
  sc.play('h1', {}, [[5, '@checker', NO, 140]]); sc.play('h2', NO, [[5, '@checker', ON, 280, -160], [6, '@checker', NO, 140]]); sc.play('h3', NO, [[6, '@checker', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Test the', 'checker'], ['Only then let it', 'repair the work'], { on: 6, wait: '@test+800' }, '@checker', 104) + t.promise(92, 462, [['Write a checker', '@write'], ['Count its mistakes', '@count'], ['Use it for repairs', '@use']], 7) };
  };
})();

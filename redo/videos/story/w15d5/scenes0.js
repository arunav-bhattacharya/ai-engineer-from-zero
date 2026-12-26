/* Step 1, the opening in three parts: a customer in a hotel room, the phone with the chat, and behind the scene the app with the three services that it needs, each on a switch. The switch of the bank is off, and the app says a false thing.
   In the tests all switches are on. At the title you turn one switch off on purpose, and now the app says the truth. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, N = ['Bank', 'Rules', 'AI model'], Y = 124, H = 100, GAP = 14, SAY = Y + 3 * (H + GAP) + 26;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y, sw = x + w - 100, one = function (id, s) { return T.top(id, '', s); };
    // the switch: a blue one for on, a clay one for off, and the round knob that goes from side to side
    var card = function (q, i) {
      var v = y + Y + i * (H + GAP), m = v + H / 2;
      return T.bar('a' + i, x, v, w, H, '', { r: 14, fill: '#DCE5F2' }) + T.bar('g' + i, x, v, w, H, '', { r: 14, fill: '#CFE8DF' }) + (i ? '' : T.bar('b0', x, v, w, H, '', { r: 14, fill: '#F6D5CB' }))
        + T.t(x + 20, v + 16, q, 27, { b: 2 }) + T.g('n' + i, T.t(x + 20, v + 58, 'Answers', 22.5)) + (i ? '' : T.g('f0', T.t(x + 20, v + 58, 'Slow, no answer', 22.5, { c: T.CLAY, b: 1 })) + T.g('p0', T.t(x + 20, v + 58, 'Off, on purpose', 22.5, { c: T.CLAY, b: 1 })))
        + T.svg(T.box(sw, m - 21, 82, 42, 21, T.BLUE, 1.4)) + (i ? '' : T.g('o0', T.svg(T.box(sw, m - 21, 82, 42, 21, '#B24A31', 1.4)))) + T.g('k' + i, T.svg('<circle cx="' + (sw + 61) + '" cy="' + m + '" r="16" fill="#fff" stroke="' + T.INK + '" stroke-width="1.3"/>'));
    };
    var says = function (id, fill, s, c) { return T.g(id, T.svg(T.box(x, y + SAY, w, 118, 14, fill, 1.4)) + T.t(x + 20, y + SAY + 13, 'The app says', 20.5, { c: T.MUT }) + T.t(x + 20, y + SAY + 42, s, 25, { b: 1, c: c, lh: 1.24 })); };
    return one('h1', 'The bank was only slow') + one('h2', 'In a test: all of them on') + one('h3', 'One switch off, on purpose')
      + T.svg('<path d="M' + (x + w / 2) + ' ' + (y + Y + 20) + 'V' + (y + SAY + 6) + '" stroke="' + T.BLUE + '" stroke-width="5"/>') + N.map(card).join('')
      + T.svg(T.dash(x + 2, y + SAY + 2, w - 4, 114, 13)) + says('s1', '#F6D5CB', 'This payment<br>does not exist.', T.CLAY) + says('s2', '#CFE8DF', 'This is your payment,<br>and this is your next step.') + says('s3', '#CFE8DF', 'The bank gives no answer.<br>I do not guess.');
  };
  sc = k.scr({ id: 'v1', pair: 'cu10-hotel', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@not'], three: [3, '@but'], off: [5, '@fault'], panel: panel,
    chat: [{ me: ['My payment', 'failed. What must', 'I do now?'], on: [1, '@asks'] }, { from: 'Bill app', it: ['This payment', 'does not exist.'], think: [1, '@now'], on: [2, '@says'] }, { bad: 'Not true', on: [2, '@exist'] }] });
  var OFF = { x: -40 }, ON = { x: 0 };
  sc.play('k0', {}, [[3, '@slow', OFF, 360, 200], [4, '@tests', ON, 360], [5, '@break', OFF, 380]]); sc.play('o0', { o: 0 }, [[3, '@slow', { o: 1 }, 260, 100], [4, '@tests', { o: 0 }, 260], [5, '@break', { o: 1 }, 260, -100]]);
  sc.fade('b0', 0, [[3, '@slow', 1, 260, 100], [4, '@tests', 0, 260], [5, '@break', 1, 260, -100]]);
  sc.play('n0', {}, [[3, '@slow', { o: 0 }, 140, 200], [4, '@tests', { o: 1 }, 200, -160], [5, '@break', { o: 0 }, 140]]); sc.play('f0', { o: 0 }, [[3, '@slow', { o: 1 }, 220, 40], [4, '@tests', { o: 0 }, 140]]); sc.play('p0', { o: 0 }, [[5, '@break', { o: 1 }, 220, -160]]);
  N.forEach(function (q, i) { sc.fade('g' + i, 0, [[4, '@each', 1, 260, 200 - i * 260]]); });
  sc.play('s1', { in: 1 }, [[3, '@gave', {}], [4, '@tests', { o: 0 }, 160]]); sc.play('s2', { o: 0 }, [[4, '@answers', { o: 1 }, 260, 200], [5, '@break', { o: 0 }, 160]]); sc.play('s3', { o: 0 }, [[5, '@purpose', { o: 1 }, 300, 0]]);
  sc.play('h1', {}, [[4, '@tests', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[4, '@tests', { o: 1 }, 240, -180], [5, '@break', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[5, '@break', { o: 1 }, 240, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Fault', 'injection'], ['Break one thing on purpose,', 'before it breaks by itself'], { on: 5, wait: '@fault+650' }, '@break', 104) + t.promise(92, 462, [['Four breaks', '@four'], ['What a good app does', '@good'], ['What a solved case costs', '@costs']], 6) };
  };
})();

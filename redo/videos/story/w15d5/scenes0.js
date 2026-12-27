/* Step 1, the opening in three parts: a customer in a hotel room, the phone with the chat, and behind the scene a fuse box with three switches, one for each service that the app needs. The switch of the bank is off, and the app says a false thing.
   In the tests all switches are on. At the title you turn one switch off on purpose, and now the app says the truth. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, N = ['Bank', 'Policy', 'AI model'], SAY = 508;
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y, top = y + 90, by = top + 34, bh = 196, cw = 126, X = function (i) { return x + 22 + i * (cw + 15); }, one = function (id, s) { return T.top(id, '', s); };
    // one circuit breaker: a screw above and below, and the lever in its window. Up = on, down = off
    var part = function (q, i) {
      var u = X(i), m = u + cw / 2, mid = { w: cw, al: 'center' }, body = function (c) { return T.svg(T.box(u, by, cw, bh, 5, c, 1.6) + d.line('M' + u + ' ' + (by + 42) + 'h' + cw + 'M' + u + ' ' + (by + bh - 42) + 'h' + cw, 0, 1.2) + [by + 21, by + bh - 21].map(function (v) { return d.disc(m, v, 11, '#fff', 1.4) + d.line('M' + (m - 6) + ' ' + v + 'h12M' + m + ' ' + (v - 6) + 'v12', 0, 1.6); }).join('')); };
      var win = function (c) { return T.svg(T.box(m - 25, by + 52, 50, 92, 5, c, 1.4)); }, low = function (id, s, c) { return T.g(id, T.t(u - 6, by + bh + 50, s, 21, { w: cw + 12, al: 'center', c: c, b: c ? 1 : 0 })); };
      return body('#fff') + T.g('g' + i, body(d.c.green)) + (i ? '' : T.g('b0', body(d.c.clay))) + win(T.BLUE) + (i ? '' : T.g('o0', win(d.c.red))) + T.g('k' + i, T.svg(T.box(m - 21, by + 56, 42, 42, 4, '#fff', 1.4) + d.many(3, function (n) { return d.line('M' + (m - 12) + ' ' + (by + 69 + n * 8) + 'h24', 0, 1.3); })))
        + T.t(u, by + bh + 16, q, 25, Object.assign({ b: 2 }, mid)) + low('n' + i, 'Answers') + (i ? '' : low('f0', 'Slow,<br>no answer', T.CLAY) + low('p0', 'Off,<br>on purpose', T.CLAY));
    };
    var says = function (id, fill, s, c) { return T.g(id, T.svg(T.box(x, y + SAY, w, 124, 12, fill, 1.5)) + T.t(x + 20, y + SAY + 14, 'The app says', 20.5, { c: T.MUT }) + T.t(x + 20, y + SAY + 44, s, 25, { b: 1, c: c, lh: 1.24 })); };
    return one('h0', 'The app uses three services') + one('h1', 'The bank was only slow') + one('h2', 'In a test: all of them on') + one('h3', 'One switch off, on purpose')
      + T.svg(T.box(x + w / 2 - 6, top + 374, 12, SAY - 464, 0, T.BLUE, 1.4) + T.box(x + w / 2 - 17, top + 374, 34, 12, 3, d.c.mid, 1.4)
        + T.box(x, top, w, 374, 10, d.c.mid, 1.8) + T.box(x + 11, top + 11, w - 22, 352, 5, d.c.blue, 1.3) + T.box(x + 11, by + 80, w - 22, 36, 0, '#fff', 1.3) + d.line('M' + (x + 11) + ' ' + (by + 88) + 'h' + (w - 22) + 'M' + (x + 11) + ' ' + (by + 108) + 'h' + (w - 22), '#8EA3C6', 1.1))
      + N.map(part).join('')
      + T.svg(T.dash(x + 2, y + SAY + 2, w - 4, 120, 12)) + says('s1', d.c.clay, 'This payment<br>does not exist.', T.CLAY) + says('s2', d.c.green, 'This is your payment,<br>and this is your next step.') + says('s3', d.c.green, 'The bank gives no answer.<br>I do not guess.');
  };
  sc = k.scr({ id: 'v1', open: 1, pair: 'cu10-hotel', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@not'], three: [3, '@but'], off: [5, '@fault'], cue: { want: ['The bank did not reply', [3, '@slow']], got: ['No such payment', [3, '@but']] }, panel: panel,
    chat: [{ me: ['My payment', 'failed. What must', 'I do now?'], on: [1, '@asks'] }, { from: 'Bill app', it: ['This payment', 'does not exist.'], think: [1, '@now'], on: [2, '@says'] }, { bad: 'Not true', on: [2, '@exist'] }] });
  var OFF = { y: 42 }, ON = { y: 0 };
  sc.play('k0', {}, [[3, '@slow', OFF, 360, 200], [4, '@tests', ON, 360], [5, '@break', OFF, 380]]); sc.play('o0', { o: 0 }, [[3, '@slow', { o: 1 }, 260, 100], [4, '@tests', { o: 0 }, 260], [5, '@break', { o: 1 }, 260, -100]]);
  sc.fade('b0', 0, [[3, '@slow', 1, 260, 100], [4, '@tests', 0, 260], [5, '@break', 1, 260, -100]]);
  sc.play('n0', {}, [[3, '@slow', { o: 0 }, 140, 200], [4, '@tests', { o: 1 }, 200, -160], [5, '@break', { o: 0 }, 140]]); sc.play('f0', { o: 0 }, [[3, '@slow', { o: 1 }, 220, 40], [4, '@tests', { o: 0 }, 140]]); sc.play('p0', { o: 0 }, [[5, '@break', { o: 1 }, 220, -160]]);
  N.forEach(function (q, i) { sc.fade('g' + i, 0, [[4, '@each', 1, 260, 200 - i * 260]]); });
  sc.play('s1', { in: 1 }, [[3, '@gave', {}], [4, '@tests', { o: 0 }, 160]]); sc.play('s2', { o: 0 }, [[4, '@answers', { o: 1 }, 260, 200], [5, '@break', { o: 0 }, 160]]); sc.play('s3', { o: 0 }, [[5, '@purpose', { o: 1 }, 300, 0]]);
  sc.play('h0', {}, [[3, '@slow', { o: 0 }, 160, 100]]); sc.play('h1', { o: 0 }, [[3, '@slow', { o: 1 }, 240, -80], [4, '@tests', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[4, '@tests', { o: 1 }, 240, -180], [5, '@break', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[5, '@break', { o: 1 }, 240, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Fault', 'injection'], ['Break one thing on purpose,', 'before it breaks by itself'], { on: 5, wait: '@fault+650' }, '@break', 104) + t.promise(92, 462, [['Four breaks', '@four'], ['What a good app does', '@good'], ['What a solved case costs', '@costs']], 6) };
  };
})();

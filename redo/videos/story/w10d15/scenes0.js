/* Step 1, the opening in three parts: Olivia at her desk, the terminal with the price of the two models and her two test calls of the small one, and behind the scene a sum: the tries above the line, the right answers below it.
   Two tries are wrong, and each one is paid, so below the line nothing stands. At the title the third try is right, and the sum has a result. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = 62, ST = 72, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y;
    return T.t(x, y, 'Price of each answer', 22, { b: 2, c: '#fff' }) + T.t(x, y + 36, 'Large model', 21, { c: T.dark.dim }) + T.svg(T.box(x, y + 66, w, 24, 6, '#C6D9F6', 0))
      + T.g('c1', T.t(x, y + 100, 'Small model', 21, { c: T.dark.dim }) + T.svg(T.box(x, y + 130, 14, 24, 6, '#8FD6A6', 0)) + T.row(x + 28, y + 126, 32, '20 times less', 22, { b: 2, c: T.dark.ok }))
      + T.cmd('a0', x, y + 190, '$ python3 ask.py small') + T.you('a1', x, y + 230, w, ['Did my water payment', 'go through?']) + T.did('a2', x, y + 312, 'Yes, it went through.') + T.did('a3', x, y + 348, 'Check: status = failed', { bad: 1 })
      + T.cmd('a4', x, y + 398, '$ python3 ask.py small') + T.did('a5', x, y + 434, 'Yes, it went through.') + T.did('a6', x, y + 470, 'Check: status = failed', { bad: 1 });
  };
  var panel = function (B, T) {
    // a text in the middle keeps 14 units to both ends of its bar, so it stays inside the limits of the page
    var T0 = T; T = Object.assign({}, T0, { bar: function (id, x, y, w, h, s, o) { return o && o.mid ? T0.g(id, T0.bar(id + 'm', x, y, w, h, '', { fill: o.fill, sw: o.sw, r: o.r }) + T0.row(x + 14, y + h / 2 - 19, 38, s, o.z || 22, { b: o.b, c: o.c, w: w - 28, al: 'center' }), x + w / 2, y + h / 2) : T0.bar(id, x, y, w, h, s, o); } });
    var x = B.x + 16, w = B.w - 32, y = B.y + 124, l = y + 3 * ST + 6, r = l + 20, c = r + H + 18, h = 656 - c;
    var tr = function (i) { var v = y + i * ST; return T.svg(T.dash(x, v, w, H, 11)) + T.g('d' + i, T.row(x + 14, v, H, 'Try ' + (i + 1), 23, { c: T.MUT, w: w - 28, al: 'center' })) + T.g('t' + i, T.bar('b' + i, x, v, w, H, '', { fill: '#C6D9F6' }) + T.bar('x' + i, x, v, w, H, '', { fill: i < 2 ? '#F6D5CB' : '#CFE8DF' }) + T.svg('<circle cx="' + (x + 32) + '" cy="' + (v + H / 2) + '" r="18" fill="' + T.BLUE + '"/>') + T.row(x + 14, v, H, '$', 23, { b: 2, c: '#fff', w: 36, al: 'center' }) + T.row(x + 64, v, H, 'Try ' + (i + 1), 24, { b: 1 }) + T.g('w' + i, T.row(x + w - 118, v, H, i < 2 ? 'Wrong' : 'Right', 24, { b: 1, w: 100, al: 'right', c: i < 2 ? T.CLAY : '#23614A' }))); };
    return T.top('h1', '', 'What you pay for') + T.top('h2', '2', 'tries, 0 right', T.CLAY) + T.top('h3', '3', 'tries, 1 right')
      + [0, 1, 2].map(tr).join('') + T.svg(T.box(x - 4, l, w + 8, 6, 3, T.INK, 0))
      + T.svg(T.dash(x, r, w, H, 11)) + T.g('r0', T.row(x + 14, r, H, 'No right answer', 23, { c: T.MUT, w: w - 28, al: 'center' })) + T.bar('r1', x, r, w, H, '1 right answer', { fill: '#CFE8DF', z: 24, b: 1, mid: 1 })
      + T.bar('k0', x, c, w, h, '', { fill: '#F3F6FB' }) + T.bar('k1', x, c, w, h, '', { fill: '#F6D5CB' }) + T.bar('k2', x, c, w, h, '', { fill: '#CFE8DF' }) + T.t(x + 14, c + 28, 'One right answer costs', 22, { w: w - 28, al: 'center' }) + T.g('q', T.t(x + 14, c + 60, '?', 62, { b: 2, w: w - 28, al: 'center', lh: 1.1 }), x + w / 2, c + 94) + T.g('q3', T.t(x + 14, c + 66, '3 tries', 48, { b: 2, w: w - 28, al: 'center', lh: 1.15, c: '#23614A' }), x + w / 2, c + 94);
  };
  sc = k.scr({ id: 'f1', pair: 'olivia-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Olivia, developer', sad: [3, '@failed'], three: [0], off: [6, '@cost'], ray: [1, '@app'], x: 394, wide: 316, panelWidth: 322, shift: { x: 96 }, big: { x: 0 }, body: body, panel: panel });
  var NO = { o: 0 }, ON = { o: 1 }, drop = function (i, n, w, d) { sc.play('t' + i, { y: -26, o: 0 }, [[n, w, { y: 0, o: 1 }, 380, d]]); sc.play('d' + i, {}, [[n, w, NO, 140, d + 100]]); };
  [['c1', 1, '@finds'], ['a0', 2, '@asks'], ['a1', 2, '@did'], ['a2', 3, '@yes'], ['a3', 3, '@failed'], ['a4', 4, '@asks'], ['a5', 4, '@answer'], ['a6', 4, '@wrong']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  drop(0, 3, '@model', 0); drop(1, 4, '@asks', -300); drop(2, 6, '@count', 0);
  sc.fade('x0', 0, [[3, '@failed', 1]]); sc.play('w0', NO, [[3, '@failed', ON]]); sc.fade('x1', 0, [[4, '@wrong', 1]]); sc.play('w1', NO, [[4, '@wrong', ON]]); sc.fade('x2', 0, [[6, '@tries', 1]]); sc.play('w2', NO, [[6, '@tries', ON]]);
  sc.play('r1', { y: -74, o: 0 }, [[6, '@divide', { o: 1 }, 40], [6, '@divide', { y: 0 }, 560]]); sc.play('r0', {}, [[6, '@divide', NO, 140, 100]]);
  sc.fade('k1', 0, [[5, '@much', 1], [6, '@right', 0]]); sc.fade('k2', 0, [[6, '@right', 1]]); sc.play('q', {}, [[5, '@much', { s: 1.25 }, 240], [5, '@much', { s: 1 }, 300], [6, '@right', NO, 140]]); sc.play('q3', NO, [[6, '@right', ON, 280, -160]]);
  sc.play('h1', {}, [[4, '@wrong', NO, 140]]); sc.play('h2', NO, [[4, '@wrong', ON, 280, -160], [6, '@divide', NO, 140]]); sc.play('h3', NO, [[6, '@divide', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Cost per', 'successful', 'task'], ['All tries,', 'divided by the right ones'], { on: 6, wait: '@cost+800' }, '@count', 92) + t.promise(92, 510, [['Measure it', '@measure'], ['Two numbers that mislead', '@two'], ['Choose the model', '@choose']], 7) };
  };
})();

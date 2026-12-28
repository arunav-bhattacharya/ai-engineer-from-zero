/* Step 1, the opening in three parts: Olivia at her desk, the terminal with the price of the two models and her two test calls of the small one, and behind the scene a coin machine: each try costs a coin, and the right answers come out into its tray.
   Two tries are wrong, and each one is paid, so the tray is empty. At the title the third try is right, and the display shows what one right answer costs. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y;
    return T.t(x, y, 'Price of each answer', 22, { b: 2, c: '#fff' }) + T.t(x, y + 36, 'Large model', 21, { c: T.dark.dim }) + T.svg(T.box(x, y + 66, w, 24, 6, '#C6D9F6', 0))
      + T.g('c1', T.t(x, y + 100, 'Small model', 21, { c: T.dark.dim }) + T.svg(T.box(x, y + 130, 14, 24, 6, '#8FD6A6', 0)) + T.row(x + 28, y + 126, 32, '20 times less', 22, { b: 2, c: T.dark.ok }))
      + T.cmd('a0', x, y + 190, '$ python3 ask.py small') + T.g('sm', T.svg(T.box(x + 206, y + 188, 68, 36, 8, 'none', 3.2, '#76A7F0'))) + T.you('a1', x, y + 230, w, ['Did my water payment', 'go through?']) + T.did('a2', x, y + 312, 'Yes, it went through.') + T.did('a3', x, y + 348, 'Check: status = failed', { bad: 1 })
      + T.cmd('a4', x, y + 398, '$ python3 ask.py small') + T.did('a5', x, y + 434, 'Yes, it went through.') + T.did('a6', x, y + 470, 'Check: status = failed', { bad: 1 });
  };
  // the panel has the shape of its topic: a coin machine. Each try costs a coin, also the wrong one. The coins stand in the glass tube, the right answers come out into the tray
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, y = B.y, w = B.w, rx = x + 82, rw = w - 98, RY = function (i) { return y + 112 + i * 62; }, tx = x + 43, CY = function (i) { return y + 268 - i * 48; }, dy = y + 310, ty = y + 456, tw = w - 114, kx = x + w - 48, ky = y + 520;
    var tr = function (i) { var v = RY(i), ok = i > 1; return T.svg(T.box(rx, v, rw, 54, 4, '#fff', 1.3)) + T.g('d' + i, T.row(rx + 14, v, 54, 'Try ' + (i + 1), 23, { c: T.MUT })) + T.g('t' + i, T.svg(T.box(rx, v, rw, 54, 4, '#C6D9F6', 1.3))) + T.g('x' + i, T.svg(T.box(rx, v, rw, 54, 4, ok ? C.green : C.clay, 1.3))) + T.g('n' + i, T.row(rx + 14, v, 54, 'Try ' + (i + 1), 23, { b: 1 }))
      + T.g('w' + i, T.row(rx + rw - 124, v, 54, ok ? 'Right' : 'Wrong', 23, { b: 1, w: 110, al: 'right', c: ok ? '#23614A' : T.CLAY })) + T.g('co' + i, T.svg(d.disc(tx, CY(i), 22, T.BLUE, 1.6) + d.disc(tx, CY(i), 17, 'none', 1.2, '#fff')) + T.row(tx - 22, CY(i) - 22, 44, '$', 24, { b: 2, c: '#fff', w: 44, al: 'center' }), tx, CY(i)); };
    return T.top('h1', '', 'What you pay for') + T.top('h2', '2', 'tries, 0 right', T.CLAY) + T.top('h3', '3', 'tries, 1 right')
      + T.svg([x + 22, x + w - 72].map(function (q) { return T.box(q, y + 618, 50, 14, 3, C.mid, 1.4); }).join('') + T.box(x, y + 94, w, 526, 14, C.blue, 1.8)
        // the tube for the coins, with its slot
        + T.box(x + 16, y + 112, 54, 178, 4, '#fff', 1.5) + T.box(x + 22, y + 118, 42, 6, 3, C.ink, 0) + T.box(x + 16, dy, w - 32, 126, 6, C.ink, 0))
      + [0, 1, 2].map(tr).join('')
      + T.t(x + 16, dy + 16, 'One right answer costs', 21, { w: w - 32, al: 'center', c: '#D9E1F0' }) + T.g('q', T.t(x + 16, dy + 44, '?', 58, { b: 2, w: w - 32, al: 'center', lh: 1.15, c: '#fff' }), x + w / 2, dy + 78) + T.g('q1', T.t(x + 16, dy + 44, '?', 58, { b: 2, w: w - 32, al: 'center', lh: 1.15, c: '#F4B3A3' }), x + w / 2, dy + 78) + T.g('q3', T.t(x + 16, dy + 52, '3 tries', 46, { b: 2, w: w - 32, al: 'center', lh: 1.15, c: '#A9E0BC' }), x + w / 2, dy + 78)
      // the tray and the handle
      + T.svg(T.box(x + 16, ty, tw, 146, 5, C.mid, 1.6) + T.box(x + 26, ty + 10, tw - 20, 90, 3, '#fff', 1.4) + T.box(x + 26, ty + 10, tw - 20, 9, 2, C.ink, 0)) + T.row(x + 16, ty + 104, 38, 'Right answers', 21, { b: 1, w: tw, al: 'center' }) + T.g('r0', T.row(x + 26, ty + 32, 54, '0', 30, { c: T.MUT, w: tw - 20, al: 'center' }))
      + T.g('r1', T.svg(T.box(x + 38, ty + 30, tw - 44, 58, 3, C.green, 1.5) + T.tick(x + 62, ty + 59, 13)) + T.row(x + 86, ty + 30, 58, '1 right', 24, { b: 2, c: '#23614A' }), x + 16 + tw / 2, ty + 59)
      + T.svg(d.disc(kx, ky, 33, '#fff', 1.7) + d.many(12, function (n) { var u = n * Math.PI / 6; return d.disc(kx + 26.5 * Math.sin(u), ky - 26.5 * Math.cos(u), 1.6, C.ink, 0); })) + T.g('kn', T.svg(T.box(kx - 6, ky - 20, 12, 40, 6, C.ink, 0)), kx, ky);
  };
  k.dir = '';      // the window is narrow: only the arrow of the prompt
  sc = k.scr({ id: 'f1', open: 1, pair: 'olivia-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Olivia, developer', sad: [4, '@failed'], three: [0], off: [7, '@cost'], cue: { want: ['No, it failed', [4, '@failed']], got: ['Yes, it went through', [4, '@but']] }, ray: [1, '@app'], x: 394, wide: 316, panelWidth: 322, shift: { x: 96 }, big: { x: 0 }, body: body, panel: panel });
  var NO = { o: 0 }, ON = { o: 1 }, drop = function (i, n, w, d) { sc.play('co' + i, { y: -150 + i * 48, o: 0 }, [[n, w, { o: 1 }, 80, d], [n, w, { y: 0 }, 380, d - 80]]); sc.play('t' + i, NO, [[n, w, ON, 240, d - 300]]); sc.play('n' + i, NO, [[n, w, ON, 240, d - 300]]); sc.play('d' + i, {}, [[n, w, NO, 140, d - 300]]); };
  [['c1', 1, '@finds'], ['a0', 2, '@tests'], ['sm', 2, '@small'], ['a1', 3, '@did'], ['a2', 4, '@yes'], ['a3', 4, '@failed'], ['a4', 5, '@asks'], ['a5', 5, '@answer'], ['a6', 5, '@wrong']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  drop(0, 4, '@model', 0); drop(1, 5, '@asks', -300); drop(2, 7, '@count', 0);
  sc.fade('x0', 0, [[4, '@failed', 1]]); sc.play('w0', NO, [[4, '@failed', ON]]); sc.fade('x1', 0, [[5, '@wrong', 1]]); sc.play('w1', NO, [[5, '@wrong', ON]]); sc.fade('x2', 0, [[7, '@tries', 1]]); sc.play('w2', NO, [[7, '@tries', ON]]);
  sc.play('kn', {}, [[4, '@model', { rz: 90 }, 400], [5, '@asks', { rz: 180 }, 400, -300], [7, '@count', { rz: 270 }, 400]]); sc.play('r1', { y: -16, o: 0 }, [[7, '@divide', { y: 0, o: 1 }, 320]]); sc.play('r0', {}, [[7, '@divide', NO, 140, 100]]);
  sc.play('q', {}, [[6, '@much', NO, 140]]); sc.play('q1', NO, [[6, '@much', { s: 1.25, o: 1 }, 240], [6, '@much', { s: 1 }, 300, -240], [7, '@right', NO, 140]]); sc.play('q3', NO, [[7, '@right', ON, 280, -160]]);
  sc.play('h1', {}, [[5, '@wrong', NO, 140]]); sc.play('h2', NO, [[5, '@wrong', ON, 280, -160], [7, '@cost', NO, 140]]); sc.play('h3', NO, [[7, '@tries', ON, 280, 0]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Cost per', 'successful', 'task'], ['All tries,', 'divided by the right ones'], { on: 7, wait: '@cost+800' }, '@count', 92) + t.promise(92, 510, [['Measure it', '@measure'], ['Two numbers that mislead', '@two'], ['Choose the model', '@choose']], 8) };
  };
})();

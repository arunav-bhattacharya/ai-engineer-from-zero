/* Step 1, the opening in three parts: a customer on the steps of a university, the phone with the chat, and behind the scene the tool as a push button on its box. The assistant pushes it, and the payment falls into the tray of the payments, because no stop is over the button.
   At the title a hood of glass is the stop: the push waits for a yes, it goes through one time, and the same push again stays on the hood. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // a push button on its box, seen from the side: the assistant is the plunger above it, and each push sends a payment down into the tray. The stop is a hood of glass over the button
  var REST = 30, PUSH = 100, panel = function (B, T) {
    var d = T.d, x = B.x + 4, W = 256, cx = x + W / 2, lx = B.x + 284, y = B.y, pt = y + 94, bt = y + 280, bx = y + 326, by = bx + 118, ay = y + 536, sw = 188, sy = y + 556;
    var slip = function (id, over, c) { return T.g(id, T.svg(d.box(cx - sw / 2, sy, sw, 60, 6, over, 1.4)) + T.row(cx - sw / 2, sy, 60, '$84.20', 27, { b: 2, c: c, w: sw, al: 'center' })); };
    var two = function (v, a, b) { return T.t(lx, y + v, a, 23, { b: 2 }) + b.map(function (q) { return T.g(q[0], T.t(lx, y + v + 32, q[1], 21, { c: q[2], b: 1 })); }).join(''); };
    var hood = function (f, st, dash) { var u = 'M' + (cx - 96) + ' ' + bx + 'V' + (bt - 26) + 'H' + (cx + 96) + 'V' + bx; return dash ? d.line(u, st, 2.2, dash) : d.shape(u + 'Z', f, 1.6); };
    return T.top('h1', '', 'No stop on the way') + T.top('h3', '', 'A tool that moves money') + T.top('h2', '', 'A stop in front of it')
      // the button goes down into its collar; the box with its screws and the slot
      + T.g('bt', T.svg(d.box(cx - 24, bt + 26, 48, 34, 0, '#8E3A26', 1.4) + d.shape('M' + (cx - 66) + ' ' + (bt + 28) + 'V' + (bt + 20) + 'q0-20 22-20H' + (cx + 44) + 'q22 0 22 20V' + (bt + 28) + 'Z', d.c.red, 1.6)))
      + T.svg(d.box(cx - 42, bx - 9, 84, 12, 2, d.c.mid, 1.4) + d.box(x, bx, W, 118, 8, d.c.blue, 1.7) + [[x + 15, bx + 15], [x + W - 15, bx + 15], [x + 15, by - 15], [x + W - 15, by - 15]].map(function (q) { return d.disc(q[0], q[1], 5, '#fff', 1.2) + d.line('M' + (q[0] - 3) + ' ' + q[1] + 'h6', 0, 1.2); }).join('') + d.box(cx - 106, by - 12, 212, 8, 4, T.INK, 0))
      + T.g('ve', T.svg(d.many(5, function (q) { return d.line('M' + (cx - 56) + ' ' + (bx + 28 + q * 12) + 'h112', 0, 1.6); }))) + T.g('wt', T.row(x, bx + 14, 40, 'Write tool', 25, { b: 2, w: W, al: 'center' })) + T.g('wm', T.row(x, bx + 52, 34, 'moves money', 21, { c: T.MUT, w: W, al: 'center' }))
      // the tray of the payments
      + T.svg(d.shape('M' + x + ' ' + ay + 'h16v84h' + (W - 32) + 'v-84h16v96h' + -W + 'Z', d.c.mid, 1.6))
      + '<div class="a" style="inset:0;clip-path:inset(' + (by - 2) + 'px 0 0 0)">' + slip('a', d.c.clay, T.CLAY) + slip('b', d.c.green, '#1F5F40') + '</div>'
      + T.g('open', T.svg(hood('', d.c.red, '9 8')))
      + T.g('stop', T.svg(hood('rgba(191,208,238,.38)') + d.line('M' + (cx - 84) + ' ' + (bt + 22) + 'V' + (bx - 14), '#fff', 4) + d.box(cx - 104, bt - 50, 208, 38, 5, T.INK, 0)) + T.row(cx - 104, bt - 50, 38, 'Stop', 24, { b: 2, c: '#fff', w: 208, al: 'center' }))
      + T.g('pl', T.svg(d.box(cx - 13, pt + 40, 26, 54, 0, d.c.mid, 1.4) + d.box(cx - 40, pt + 86, 80, 14, 4, T.BLUE, 1.4) + d.box(cx - 100, pt, 200, 56, 8, T.BLUE, 1.4)) + T.row(cx - 100, pt, 56, 'Pay $84.20', 25, { b: 2, c: '#fff', w: 200, al: 'center' }))
      + two(94, 'The assistant', [['l0', 'Guesses: pay', T.CLAY], ['l1', 'Asks to pay', T.BLUE], ['l2', 'Asks again', T.BLUE]]) + two(230, 'Your code', [['m0', 'No stop here', T.CLAY], ['m1', 'Waits for a yes', T.BLUE], ['m2', 'Paid already', T.BLUE]]) + two(554, 'The payments', [['n0', '$84.20 is gone', T.CLAY], ['n1', 'Paid one time', '#2F7D55']]);
  };
  sc = k.scr({ id: 'd1', open: 1, pair: 'cu8-campus', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [3, 0], three: [3, '@leave'], off: [5, '@write'], cue: { want: ['Ask, then pay', [2, '@amount']], got: ['It pays at once', [2, '@pays']] }, panel: panel,
    chat: [{ me: ['What do I owe?', 'Please take', 'care of it.'], on: [1, '@asks'] }, { from: 'Assistant', it: ['I paid it:', '$84.20.'], think: [1, '@care'], on: [2, '@pays'] }, { bad: 'I did not say yes', on: [3, 0] }] });
  // the first push goes through at once, the second one waits on the hood for the yes, the third one stays on the hood
  sc.play('h1', {}, [[5, '@write', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[5, '@write', { o: 1 }, 300, -200], [6, '@stop', { o: 0 }, 160, 200]]); sc.play('h2', { o: 0 }, [[6, '@stop', { o: 1 }, 300]]);
  var UP = { y: -180 }, DN = { y: 0 };
  sc.play('pl', {}, [[3, '@nobody', { y: PUSH }, 260, 250], [3, '@nobody', { y: 0 }, 320, -120], [6, '@stop', { y: REST }, 420, -350], [6, '@once', { y: PUSH }, 260, 300], [6, '@once', { y: 0 }, 320, -80], [6, '@prove', { y: REST }, 420, 100]]);
  sc.play('ve', {}, [[5, '@write', { o: 0 }, 160]]); sc.play('wt', { o: 0 }, [[5, '@write', { o: 1 }, 260, -180]]); sc.play('wm', { o: 0 }, [[5, '@money', { o: 1 }, 260]]);
  sc.play('bt', {}, [[3, '@nobody', { y: 14 }, 60, 40], [3, '@nobody', { y: 0 }, 160, -120], [6, '@once', { y: 14 }, 60, 90], [6, '@once', { y: 0 }, 160, -80]]);
  sc.play('a', UP, [[3, '@nobody', DN, 460, -60], [5, '@write', { o: 0 }, 300]]); sc.play('b', { y: -180, o: 0 }, [[6, '@once', { o: 1 }, 20], [6, '@once', DN, 460, -20]]);
  sc.play('open', {}, [[6, '@stop', { o: 0 }, 200]]); sc.play('stop', { y: -16, o: 0 }, [[6, '@stop', { y: 0, o: 1 }, 320, 150], [6, '@once', { o: 0 }, 160, 460], [6, '@once', { o: 1 }, 200, -430]]);
  sc.play('l0', { o: 0 }, [[4, '@guessed', { o: 1 }], [5, '@write', { o: 0 }, 200]]); sc.play('l1', { o: 0 }, [[5, '@function', { o: 1 }], [6, '@prove', { o: 0 }, 160, 350]]); sc.play('l2', { o: 0 }, [[6, '@prove', { o: 1 }, 260, 180]]);
  sc.play('m0', { o: 0 }, [[4, '@line', { o: 1 }], [6, '@stop', { o: 0 }, 160, 100]]); sc.play('m1', { o: 0 }, [[6, '@stop', { o: 1 }, 260, -80], [6, '@prove', { o: 0 }, 160, 0]]); sc.play('m2', { o: 0 }, [[6, '@prove', { o: 1 }, 260, -180]]);
  sc.play('n0', { o: 0 }, [[3, '@nobody', { o: 1 }, 260, -520], [5, '@write', { o: 0 }, 200]]); sc.play('n1', { o: 0 }, [[6, '@once', { o: 1 }, 260, -300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['A write', 'tool'], ['A function that changes something.', 'Here, it moves money'], { on: 5, wait: '@write+300' }, '@changes', 104) + t.promise(92, 480, [['Put a stop in front of it', '@stop'], ['Let it pay only once', '@once'], ['Prove both', '@prove']], 6) };
  };
})();

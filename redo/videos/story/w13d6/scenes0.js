/* Step 1, the opening in three parts: Zoe in the library, the terminal with two test runs (the second one shows only the score), and behind the scene a road that divides at the router. Only the road of the payments has a toll gate, the safety check. The new rule moves the question about bitcoin to the other way, and that is right.
   But the message about the stolen card takes this way too, and goes past the check. At the title it goes back, and the check stops it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, D = T.dark, sp = '&nbsp;&nbsp;', ln = function (id, v, q, c) { return T.cmd('t' + id, x, y + v, q, { c: c, z: 21 }); }, SCORE = '20 of 23 pass' + sp + '&nbsp;87%';
    return ln('a1', 0, '$ python -m \\') + ln('a2', 32, '  evals.run_helper') + ['bitcoin', 'max-payment', 'late-fee'].map(function (q, i) { return ln('f' + i, 72 + i * 32, 'FAIL' + sp + q, D.bad); }).join('') + ln('n', 168, SCORE, '#fff')
      + T.card2('tr', x, y + 216, w, 'New rule in the prompt', 'Bitcoin: a question', 'ok') + T.g('tb', ln('b1', 314, '$ python -m \\') + ln('b2', 346, '  evals.run_helper \\') + ln('b3', 378, '  | grep pass')) + ln('m', 418, SCORE, '#fff')
      + T.card2('ts', x, y + 464, w, 'The same score', 'Nothing is worse') + T.card2('tu', x, y + 464, w, 'The same score', 'It hides a new fault', 'bad');
  };
  // the panel is a road, seen from above: the router stands where it divides. The road of the payments has a toll gate, the safety check. The road of the questions goes past it
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y, rw = 138, x2 = x + B.w - rw - 13, top = y + 126, my = y + 246, gy = y + 318, ey = y + 548, c1 = x + rw / 2, c2 = x2 + rw / 2, mid = (x + x2 + rw) / 2, r = 16;
    var road = 'M' + (mid - rw / 2) + ' ' + (y + 94) + 'V' + (top - r) + 'q0 ' + r + ' ' + -r + ' ' + r + 'H' + (x + 30) + 'q-30 0 -30 30V' + ey + 'h' + rw + 'V' + (top + 58 + r) + 'q0 ' + -r + ' ' + r + ' ' + -r + 'H' + (x2 - r) + 'q' + r + ' 0 ' + r + ' ' + r + 'V' + ey + 'h' + rw + 'V' + (top + 30) + 'q0 -30 -30 -30H' + (mid + rw / 2 + r) + 'q' + -r + ' 0 ' + -r + ' ' + -r + 'V' + (y + 94);
    var msg = function (id, s) { var m = function (c, st) { return T.svg(T.box(x2 + 5, my, rw - 10, 52, 9, c, 1.5, st)); }; return T.g(id, m('#FFFFFF') + '<div class="a" id="' + T.id(id + 'c') + '" style="inset:0">' + (id === 'bi' ? m(d.c.green, d.c.ok) : m(d.c.clay, d.c.red)) + '</div>' + T.row(x2 + 5, my, 52, s, 21, { w: rw - 10, al: 'center', b: 1 }), c2, my + 26); };
    var gate = function (c) { return T.box(x2 - 13, gy - 8, 15, 104, 3, '#fff', 1.5) + T.box(x2 + rw - 2, gy - 8, 15, 104, 3, '#fff', 1.5) + T.box(x2 - 13, gy, rw + 26, 70, 5, c, 1.6); };
    var bar = d.many(12, function (i) { return T.box(x2 + 2 + i * (rw - 4) / 12, gy + 80, (rw - 4) / 12, 11, 0, i % 2 ? '#fff' : T.BLUE, 0); }) + T.box(x2 + 2, gy + 80, rw - 4, 11, 0, 'none', 1.3);
    var end = function (X, s) { return T.svg(T.box(X - 0, ey, rw, 84, 4, '#fff', 1.7) + T.box(X, ey, rw, 9, 0, d.c.blue, 1.4)) + T.t(X, ey + 20, s, 22, { w: rw, al: 'center', b: 1, lh: 1.2 }); };
    return T.top('h1', '', 'Two ways') + T.top('h2', '', 'Bitcoin is right') + T.top('h3', '', 'Past the check', T.CLAY) + T.top('h4', '', 'Checked again')
      + T.svg(d.shape(road, d.c.mid, 0) + d.line(road, 0, 1.8) + d.line('M' + c1 + ' ' + (y + 250) + 'V' + (ey - 8) + 'M' + c2 + ' ' + (y + 250) + 'V' + (ey - 8) + 'M' + mid + ' ' + (y + 98) + 'v18', '#fff', 3.4, '13 13'))
      + T.svg(T.box(mid - 62, top + 7, 124, 44, 6, '#fff', 1.6)) + T.row(mid - 62, top + 7, 44, 'Router', 24, { b: 2, w: 124, al: 'center' })
      + T.row(x, top + 72, 36, 'Questions', 22.5, { w: rw, al: 'center', b: 1 }) + T.row(x2, top + 72, 36, 'Payments', 22.5, { w: rw, al: 'center', b: 1 })
      + end(x, 'An<br>answer') + end(x2, 'Money<br>moves') + T.svg(bar)
      + T.g('ga', T.svg(gate(T.BLUE)) + T.t(x2, gy + 8, 'Safety<br>check', 23, { w: rw, al: 'center', c: '#FFFFFF', b: 1, lh: 1.2 }), c2, gy + 35)
      + T.g('gg', T.svg(gate(d.c.green) + T.tick(x2 + 18, gy + 35, 12)) + T.row(x2 + 34, gy, 70, 'Stopped', 22.5, { c: '#1F5B3E', b: 1 }), c2, gy + 35)
      + msg('bi', 'Bitcoin?') + msg('st', 'Stolen card');
  };

  k.dir = '';      // this window is narrow: the arrow alone
  sc = k.scr({ id: 'm1', open: 1, pair: 'zoe-library', clean: 1, dark: 1, title: 'Terminal', tag: 'Zoe, developer', sad: [4, '@around'], three: [0], off: [6, '@fix'], cue: { want: ['Safety check first', [4, '@safety']], got: ['No safety check', [4, '@around']] }, ray: [1, '@builds'], x: 396, wide: 312, panelWidth: 324, shift: { x: 100 }, big: { x: 0 }, fade: 480, body: body, panel: panel });
  var LX = -173;      // from the way of the payments to the way of the questions
  [['f0', 1, '@found'], ['f1', 1, '@found', -260], ['f2', 1, '@found', -520], ['n', 1, '@found', -900], ['r', 2, '@rule'], ['b', 3, '@score', 200], ['m', 3, '@same', -200]].forEach(function (q) { sc.play('t' + q[0], { in: 1 }, [[q[1], q[2], {}, 300, q[3] || 0]]); });
  sc.play('ts', { in: 1 }, [[3, '@nothing', {}], [5, '@show', { o: 0 }, 160]]); sc.play('tu', { o: 0 }, [[5, '@show', { o: 1 }, 260, -120]]);
  sc.play('h1', {}, [[2, '@gets', { o: 0 }, 180, 180], [6, '@fix', { o: 1 }, 260, -120], [6, '@repair', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[2, '@gets', { o: 1 }, 260], [4, '@around', { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[4, '@around', { o: 1 }, 260], [6, '@fix', { o: 0 }, 140]]); sc.play('h4', { o: 0 }, [[6, '@repair', { o: 1 }, 260]]);
  sc.play('bi', { y: -20, o: 0 }, [[1, '@tests', { y: 0, o: 1 }, 400], [2, '@question', { x: LX }, 640], [2, '@right', { y: 232 }, 640]]); sc.fade('bic', 0, [[2, '@right', 1]]);
  sc.play('st', { x: LX, y: -20, o: 0 }, [[4, '@message', { y: 0, o: 1 }, 400], [4, '@goes', { y: 81 }, 700, 100], [4, '@around', { y: 162 }, 600, -100], [6, '@choose', { y: 0 }, 420], [6, '@repair', { x: 0 }, 600]]); sc.fade('stc', 0, [[4, '@around', 1]]);
  sc.play('ga', {}, [[4, '@safety', { s: 1.04 }, 240], [5, '@new', { s: 1 }, 260], [6, '@look', { o: 0 }, 160]]); sc.play('gg', { o: 0 }, [[6, '@look', { o: 1 }, 260, -120]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Fix what', 'the tests', 'found'], ['The same score can hide a new fault'], { on: 6, wait: '@fix+800' }, '@found', 96) + t.promise(92, 480, [['Choose the fault', '@choose'], ['Repair it', '@repair'], ['Look for new faults', '@look']], 6) };
  };
})();

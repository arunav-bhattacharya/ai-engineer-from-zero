/* Step 1, the opening in three parts: Zoe in the library, the terminal with two test runs (the second one shows only the score), and behind the scene the router with two ways. Only the way of the payments has a safety check. The new rule moves the question about bitcoin to the other way, and that is right.
   But the message about the stolen card takes this way too, and goes past the check. At the title it goes back, and the check stops it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, D = T.dark, sp = '&nbsp;&nbsp;', ln = function (id, v, q, c) { return T.cmd('t' + id, x, y + v, q, { c: c, z: 21 }); }, SCORE = '20 of 23 pass' + sp + '&nbsp;87%';
    return ln('a1', 0, '$ python -m') + ln('a2', 32, sp + 'evals.run_helper') + ['bitcoin', 'wrong-limit', 'late-fee'].map(function (q, i) { return ln('f' + i, 72 + i * 32, 'FAIL' + sp + q, D.bad); }).join('') + ln('n', 168, SCORE, '#fff')
      + T.card2('tr', x, y + 216, w, 'New rule in the prompt', 'Bitcoin: a question', 'ok') + T.g('tb', ln('b1', 314, '$ python -m') + ln('b2', 346, sp + 'evals.run_helper') + ln('b3', 378, sp + '| tail -1')) + ln('m', 418, SCORE, '#fff')
      + T.card2('ts', x, y + 464, w, 'The same score', 'Nothing is worse') + T.card2('tu', x, y + 464, w, 'The same score', 'It hides a new fault', 'bad');
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 124, lw = (w - 16) / 2, x2 = x + lw + 16, ly = y + 84, lh = 300, ey = ly + lh + 18, eh = 88;
    var arrow = function (v, h) { return '<path d="M' + (v + lw / 2) + ' ' + h + 'v12" stroke="' + T.BLUE + '" stroke-width="4"/><path d="M' + (v + lw / 2 - 8) + ' ' + (h + 8) + 'h16l-8 10z" fill="' + T.BLUE + '"/>'; };
    var msg = function (id, s) { return T.g(id, T.svg(T.box(x2 + 6, ly + 58, lw - 12, 52, 11, '#FFFFFF', 1.4)) + '<div class="a" id="' + T.id(id + 'c') + '" style="inset:0">' + T.svg(T.box(x2 + 6, ly + 58, lw - 12, 52, 11, id === 'bi' ? '#CFE8DF' : '#F6D5CB', 1.4)) + '</div>' + T.row(x2 + 13, ly + 58, 52, s, 20.5, { w: lw - 26, al: 'center', b: 1 }), x2 + lw / 2, ly + 84); };
    return T.top('h1', '', 'Two ways') + T.top('h2', '', 'Bitcoin is right') + T.top('h3', '', 'Past the check', T.CLAY) + T.top('h4', '', 'Checked again')
      + T.bar('ro', x, y, w, 56, '', { fill: '#C6D9F6' }) + T.row(x + 14, y, 56, 'Router', 24, { b: 1, w: w - 28, al: 'center' }) + T.svg(arrow(x, y + 58) + arrow(x2, y + 58) + arrow(x, ly + lh) + arrow(x2, ly + lh))
      + T.svg(T.box(x, ly, lw, lh, 14, '#F3F6FB', 1.4) + T.box(x2, ly, lw, lh, 14, '#F3F6FB', 1.4)) + T.row(x + 14, ly + 10, 36, 'Questions', 22, { w: lw - 28, al: 'center', c: '#33445F' }) + T.row(x2, ly + 10, 36, 'Payments', 22, { w: lw, al: 'center', c: '#33445F' })
      + T.g('ga', T.svg(T.box(x2, ly + 142, lw, 92, 0.1, '#2E5FB4', 1.4)) + T.t(x2, ly + 160, 'Safety<br>check', 23, { w: lw, al: 'center', c: '#FFFFFF', b: 1, lh: 1.2 }), x2 + lw / 2, ly + 188)
      + T.g('gg', T.svg(T.box(x2, ly + 142, lw, 92, 0.1, '#CFE8DF', 1.4) + T.tick(x2 + lw / 2, ly + 168, 14)) + T.row(x2, ly + 190, 36, 'Stopped', 22.5, { w: lw, al: 'center', c: '#23614A', b: 1 }), x2 + lw / 2, ly + 188)
      + T.svg(T.box(x, ey, lw, eh, 13, '#DCE5F2', 1.3) + T.box(x2, ey, lw, eh, 13, '#DCE5F2', 1.3)) + T.t(x + 14, ey + 18, 'An<br>answer', 22, { w: lw - 28, al: 'center', lh: 1.2 }) + T.t(x2, ey + 18, 'Money<br>moves', 22, { w: lw, al: 'center', lh: 1.2 }) + msg('bi', 'Bitcoin?') + msg('st', 'Stolen card');
  };
  sc = k.scr({ id: 'm1', pair: 'zoe-library', clean: 1, dark: 1, title: 'Terminal', tag: 'Zoe, developer', sad: [4, '@around'], three: [0], off: [6, '@fix'], ray: [1, '@builds'], x: 396, wide: 312, panelWidth: 324, shift: { x: 100 }, big: { x: 0 }, fade: 480, body: body, panel: panel });
  var LX = -154;      // from the way of the payments to the way of the questions
  [['f0', 1, '@found'], ['f1', 1, '@found', -260], ['f2', 1, '@found', -520], ['n', 1, '@found', -900], ['r', 2, '@rule'], ['b', 3, '@score', 200], ['m', 3, '@same', -200]].forEach(function (q) { sc.play('t' + q[0], { in: 1 }, [[q[1], q[2], {}, 300, q[3] || 0]]); });
  sc.play('ts', { in: 1 }, [[3, '@nothing', {}], [5, '@show', { o: 0 }, 160]]); sc.play('tu', { o: 0 }, [[5, '@show', { o: 1 }, 260, -120]]);
  sc.play('h1', {}, [[2, '@gets', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[2, '@gets', { o: 1 }, 260], [4, '@around', { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[4, '@around', { o: 1 }, 260], [6, '@repair', { o: 0 }, 180, 180]]); sc.play('h4', { o: 0 }, [[6, '@repair', { o: 1 }, 260]]);
  sc.play('bi', { y: -20, o: 0 }, [[1, '@tests', { y: 0, o: 1 }, 400], [2, '@question', { x: LX }, 640], [2, '@right', { y: 168 }, 640]]); sc.fade('bic', 0, [[2, '@right', 1]]);
  sc.play('st', { x: LX, y: -20, o: 0 }, [[4, '@message', { y: 0, o: 1 }, 400], [4, '@goes', { y: 90 }, 700, 100], [6, '@choose', { y: 0 }, 420], [6, '@repair', { x: 0 }, 600]]); sc.fade('stc', 0, [[4, '@around', 1]]);
  sc.play('ga', {}, [[4, '@safety', { s: 1.04 }, 240], [5, '@new', { s: 1 }, 260], [6, '@look', { o: 0 }, 160]]); sc.play('gg', { o: 0 }, [[6, '@look', { o: 1 }, 260, -120]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Fix what', 'the tests', 'found'], ['The same score can hide a new fault'], { on: 6, wait: '@fix+800' }, '@found', 96) + t.promise(92, 480, [['Choose the fault', '@choose'], ['Repair it', '@repair'], ['Look for new faults', '@look']], 6) };
  };
})();

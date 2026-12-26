/* Step 1, the opening in three parts: Zoe in the train, the window of a job interview, and behind the scene her design: AI agent, machine, customer. The machine falls out one second after the payment, only its place stays. A new machine comes and pays again.
   At the title the design gets a history, and the customer pays one time. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, Y = [170, 268, 384], MH = 80;
  var panel = function (B, T) {
    var x = B.x + 29, w = B.w - 46, cx = x + w / 2, cw = w - 28, chip = function (id, v, c) { return T.bar(id, x + 14, v, cw, 56, 'Paid $84.50', { fill: c, b: 1, z: 25, mid: 1 }); }, V1 = Y[2] + 46, V2 = Y[2] + 110;
    return T.top('h0', '', 'Your design') + T.top('h1', '', 'Paid two times', T.CLAY) + T.top('h2', '', 'It knows what is done')
      + T.svg('<path d="M' + cx + ' ' + (Y[0] + 70) + 'V' + Y[1] + 'M' + cx + ' ' + (Y[1] + MH) + 'V' + Y[2] + '" stroke="' + T.BLUE + '" stroke-width="5"/>')
      + T.bar('a', x, Y[0], w, 70, 'AI agent', { fill: '#C6D9F6', b: 1, z: 26, mid: 1 })
      + T.g('d', '<svg style="position:absolute;left:0;top:0;overflow:visible" width="1280" height="720"><rect x="' + x + '" y="' + Y[1] + '" width="' + w + '" height="' + MH + '" rx="11" fill="#FFFFFF" stroke="#A03E28" stroke-width="2.4" stroke-dasharray="9 7"/></svg>' + T.row(x, Y[1], MH, 'Stopped', 25, { b: 1, c: T.CLAY, w: w, al: 'center' }))
      + T.svg(T.box(x, Y[2], w, 180, 13, '#F3F6FB', 1.3)) + T.row(x + 16, Y[2] + 6, 36, 'Customer', 23, { b: 1 }) + chip('p1', V1, '#CFE8DF') + chip('p2', V2, '#F6D5CB')
      + T.bar('m', x, Y[1], w, MH, 'Machine', { fill: T.BLUE, c: '#fff', b: 1, z: 28, mid: 1 }) + T.bar('n', x, Y[1], w, MH, 'New machine', { fill: T.BLUE, c: '#fff', b: 1, z: 28, mid: 1 })
      + T.bar('no', x, 580, w, 76, 'No answer to this', { fill: '#F6D5CB', c: T.CLAY, b: 1, z: 25, mid: 1 }) + T.bar('hi', x, 580, w, 76, 'History: paid', { fill: '#CFE8DF', b: 1, z: 26, mid: 1 });
  };
  sc = k.scr({ id: 'p1', pair: 'zoe-train', clean: 1, title: 'Job interview', tag: 'Zoe, developer', sad: [4, '@again'], three: [0], off: [6, '@platform'], x: 424, wide: 332, panelWidth: 350, shift: { x: 96 }, big: { x: 0 }, fade: 600, panel: panel,
    chat: [{ from: 'Interviewer', it: ['Draw a platform', 'for AI agents', 'that can pay bills.'], on: [0, ''] }, { me: ['This is my design.'], on: [2, '@design'] }, { from: 'Interviewer', it: ['This machine stopped,', 'one second after', 'the payment.', 'What now?'], think: [2, '@wait'], on: [3, '@this'] }] });
  sc.play('p1', { y: -150, s: .5, o: 0 }, [[3, '@takes', { y: 0, s: 1, o: 1 }, 600, 700]]); sc.play('p2', { y: -210, s: .5, o: 0 }, [[4, '@pays', { y: 0, s: 1, o: 1 }, 650, 200], [6, '@keeps', { o: 0 }, 300, -400]]);
  sc.play('m', { in: 1 }, [[1, '@platform', {}, 320], [3, '@stopped', { y: 60, r: 7 }, 260, 100], [3, '@stopped', { y: 330, r: 16, o: 0 }, 420, 0]]); sc.fade('d', 0, [[3, '@stopped', 1, 200, 0], [4, '@starts', 0, 200, 0]]);
  sc.play('n', { y: -70, o: 0 }, [[4, '@new', { y: 0, o: 1 }, 480]]); sc.play('no', { in: 1 }, [[5, '@no', {}, 320], [6, '@keeps', { o: 0 }, 200, 200]]); sc.play('hi', { in: 1 }, [[6, '@keeps', {}, 360]]);
  sc.play('h0', {}, [[5, '@paid', { o: 0 }, 160, 200]]); sc.play('h1', { o: 0 }, [[5, '@paid', { o: 1 }, 250], [6, '@platform', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[6, '@keeps', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Agent', 'platform'], ['It keeps the work,', 'the secrets and the limits'], { on: 6, wait: '@platform+300' }, '@keeps', 104) + t.promise(92, 462, [['Survive a crash', '@survives'], ['Guard the secrets', '@guards'], ['Stop a run in time', '@stops']], 7) };
  };
})();

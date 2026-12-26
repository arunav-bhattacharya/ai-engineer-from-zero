/* Step 1, the opening in three parts: a customer on the steps of a university, the phone with the chat, and behind the scene one pipe from the assistant to the account. The payment falls through, because the place for a stop is open.
   At the title the stop closes: the payment waits for a yes, it goes through one time, and the same payment again stays above the stop. */
(function () {
  var k = KIT, S = k.S, t = k.studio, PW = 214, TH = 62, TOP = 14, GATE = 214, GH = 48, HOLD = GATE - TH - 8, END = 402, H = 480, CB = '#F6D5CB', GB = '#CFE8DF', sc;
  var panel = function (B, T) {
    var x = B.x + 22, y = B.y + 130, lx = x + PW + 24, tk = function (id, s, over) { return T.g(id, T.bar(id + 'a', x + 14, y, PW - 28, TH, '', { fill: T.BLUE }) + (over ? T.bar(id + 'o', x + 14, y, PW - 28, TH, '', { fill: over }) : '') + T.row(x + 14, y, TH, s, 24, { b: 2, c: '#fff', w: PW - 28, al: 'center', id: id + 't' }) + (over ? T.row(x + 14, y, TH, s, 24, { b: 2, c: over === CB ? T.CLAY : '#1F5F40', w: PW - 28, al: 'center', id: id + 'u' }) : '')); };
    var two = function (v, id, a, b) { return T.t(lx, y + v, a, 23, { b: 2 }) + b.map(function (q, i) { return T.g(id + i, T.t(lx, y + v + 31, q[0], 21, { c: q[1], b: 1 })); }).join(''); };
    return T.top('h1', '', 'No stop on the way') + T.top('h3', '', 'A tool that moves money') + T.top('h2', '', 'A stop in front of it')
      + T.svg(T.box(x, y, PW, H, 16, '#F3F6FB', 1.5) + '<path d="M' + (x + 1) + ' ' + (y + END - 16) + 'H' + (x + PW - 1) + 'V' + (y + H - 16) + 'a15 15 0 0 1 -15 15H' + (x + 16) + 'a15 15 0 0 1 -15 -15Z" fill="#DCE5F2"/><path d="M' + x + ' ' + (y + END - 16) + 'H' + (x + PW) + '" stroke="' + T.INK + '" stroke-width="1.3"/>')
      + T.g('open', T.svg('<path d="M' + (x + 12) + ' ' + (y + GATE) + 'H' + (x + PW - 12) + 'M' + (x + 12) + ' ' + (y + GATE + GH) + 'H' + (x + PW - 12) + '" stroke="' + T.CLAY + '" stroke-width="2.4" stroke-dasharray="9 8"/>' + T.box(x - 7, y + GATE - 4, 14, GH + 8, 5, T.INK, 0) + T.box(x + PW - 7, y + GATE - 4, 14, GH + 8, 5, T.INK, 0)))
      + tk('a', '$84.20', CB) + tk('b', '$84.20', GB) + tk('c', '$84.20')
      + T.g('stop', T.svg(T.box(x - 7, y + GATE, PW + 14, GH, 10, T.INK, 0)) + T.row(x, y + GATE, GH, 'Stop', 24, { b: 2, c: '#fff', w: PW, al: 'center' }))
      + two(TOP + 1, 'l', 'The assistant', [['Guesses: pay', T.CLAY], ['Asks to pay', T.BLUE], ['Asks again', T.BLUE]]) + two(GATE - 5, 'm', 'Your code', [['No stop here', T.CLAY], ['Waits for a yes', T.BLUE], ['Paid already', T.BLUE]]) + two(END + 1, 'n', 'The account', [['$84.20 is gone', T.CLAY], ['Paid one time', '#2F7D55']]);
  };
  sc = k.scr({ id: 'd1', pair: 'cu8-campus', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [3, 0], three: [3, '@leave'], off: [5, '@write'], panel: panel,
    chat: [{ me: ['What do I owe?', 'Please take', 'care of it.'], on: [1, '@what'] }, { from: 'Assistant', it: ['I paid it:', '$84.20.'], think: [2, '@assistant'], on: [2, '@pays'] }, { bad: 'I did not say yes', on: [3, 0] }] });
  // the first payment falls through, the second one waits for the yes, the third one stays above the stop
  sc.play('h1', {}, [[5, '@write', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[5, '@write', { o: 1 }, 300, -200], [6, '@stop', { o: 0 }, 160, 200]]); sc.play('h2', { o: 0 }, [[6, '@stop', { o: 1 }, 300]]);
  sc.play('a', { y: TOP }, [[3, '@nobody', { y: END }, 800, 250], [5, '@write', { o: 0 }, 300]]);
  ['ao', 'au'].forEach(function (q) { sc.play(q, { o: 0 }, [[3, '@nobody', { o: 1 }, 260, -480]]); }); sc.play('at', {}, [[3, '@nobody', { o: 0 }, 200, -480]]);
  sc.play('b', { y: TOP, o: 0 }, [[5, '@function', { o: 1 }], [6, '@stop', { y: HOLD }, 520, -350], [6, '@once', { y: END }, 620, 300]]);
  ['bo', 'bu'].forEach(function (q) { sc.play(q, { o: 0 }, [[6, '@once', { o: 1 }, 260, -280]]); }); sc.play('bt', {}, [[6, '@once', { o: 0 }, 200, -280]]);
  sc.play('c', { y: TOP, o: 0 }, [[6, '@prove', { o: 1 }, 240, 350], [6, '@prove', { y: HOLD }, 420, 100]]);
  sc.play('open', {}, [[6, '@stop', { o: 0 }, 200]]); sc.play('stop', { x: -30, o: 0 }, [[6, '@stop', { x: 0, o: 1 }, 320, 150], [6, '@once', { o: 0 }, 160, 460], [6, '@once', { o: 1 }, 200, -330]]);
  sc.play('l0', { o: 0 }, [[4, '@guessed', { o: 1 }], [5, '@write', { o: 0 }, 200]]); sc.play('l1', { o: 0 }, [[5, '@function', { o: 1 }], [6, '@prove', { o: 0 }, 160, 350]]); sc.play('l2', { o: 0 }, [[6, '@prove', { o: 1 }, 260, 180]]);
  sc.play('m0', { o: 0 }, [[4, '@line', { o: 1 }], [6, '@stop', { o: 0 }, 160, 100]]); sc.play('m1', { o: 0 }, [[6, '@stop', { o: 1 }, 260, -80], [6, '@prove', { o: 0 }, 160, 0]]); sc.play('m2', { o: 0 }, [[6, '@prove', { o: 1 }, 260, -180]]);
  sc.play('n0', { o: 0 }, [[3, '@nobody', { o: 1 }, 260, -520], [5, '@write', { o: 0 }, 200]]); sc.play('n1', { o: 0 }, [[6, '@once', { o: 1 }, 260, -300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['A write', 'tool'], ['A function that changes something.', 'Here, it moves money'], { on: 5, wait: '@write+300' }, '@changes', 104) + t.promise(92, 480, [['Put a stop in front of it', '@stop'], ['Let it pay only once', '@once'], ['Prove both', '@prove']], 6) };
  };
})();

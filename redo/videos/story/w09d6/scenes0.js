/* Step 1, the opening in three parts: a customer in the library, the phone where the same message comes two times, and behind the scene a ladder: its rungs are the steps of the app, and the lines of the code stand between them. Step 1 has three lines, step 2 pays.
   A blue pointer waits at the second line. After the yes, the framework puts it back on the rung below, so the message goes out again. Beside the title the wait line gets its own rung, and the message goes out one time. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, RH = 54;
  var ROWS = ['Send the message', 'Wait for the yes', 'Go on after the yes', 'Pay the bill'], AT = [450, 374, 298, 142], MOVE = { 1: -46, 2: -34 };      // from the lower end of the ladder up; MOVE: these two lines go up a little for the new rung
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y, L1 = x + 60, L2 = x + w - 22, foot = y + 572, X = L1 + 28, W = L2 - L1 - 40, rung = function (id, v, s) { return T.g(id, T.svg(T.box(L1 + 18, y + v, L2 - L1 - 18, 36, 0, d.c.mid, 1.5) + d.disc(L1 + 9, y + v + 18, 4.5, '#fff', 1.3) + d.disc(L2 + 9, y + v + 18, 4.5, '#fff', 1.3)) + T.row(X + 18, y + v, 36, s, 23, { b: 1 })); };
    var count = function (id, s, c) { return T.g(id, T.row(X + W - 118, y + AT[0], RH, s, 23, { w: 100, al: 'right', c: c, b: 2 })); }, sign = function (id, s, f, c) { return T.g(id, T.bar(id + 'b', x, foot + 14, w, 46, s, { fill: f, c: c, b: 1, z: 24, mid: 1, r: 4 })); };
    // one side of the ladder, with its cap and its foot
    var rail = function (a) { return T.box(a, y + 92, 18, foot - y - 104, 0, d.c.blue, 1.6) + T.box(a - 4, foot - 12, 26, 12, 2, T.INK, 0) + T.box(a - 2, y + 88, 22, 7, 2, T.INK, 0); };
    return T.top('h1', '1', 'line sends the message') + T.top('h2', '2', 'messages go out', T.CLAY) + T.top('h4', '', 'Step 1 starts again') + T.top('h3', '', 'One step for each action')
      + T.svg(d.line('M' + x + ' ' + foot + 'h' + w, 0, 1.6) + rail(L1) + rail(L2))
      + rung('e1', 520, 'Step 1') + rung('f2', 212, 'Step 2') + rung('e2', 398, 'Step 2') + rung('e3', 212, 'Step 3')
      + sign('s0', 'After the yes, the next line runs', d.c.pale) + sign('s1', 'Framework: start step 1 again', d.c.clay, T.CLAY) + sign('s2', 'A choice that you do not see', T.BLUE, '#fff')
      + ROWS.map(function (q, i) { var v = y + AT[i]; return T.g('p' + i, (i === 0 ? T.bar('b1', X, v, W, RH, '', { fill: '#C6D9F6', r: 4 }) + T.bar('r1', X, v, W, RH, '', { fill: '#F6D5CB', r: 4 }) + T.bar('g1', X, v, W, RH, '', { fill: '#CFE8DF', r: 4 }) : '') + T.row(X + 18, v, RH, q, 24)); }).join('')
      + count('n1', '1 time', '#22498C') + count('n2', '2 times', T.CLAY) + count('n3', '1 time', '#22684A')
      + T.g('ptr', T.svg('<circle cx="' + (x + 24) + '" cy="' + (y + AT[0] + RH / 2) + '" r="22" fill="' + T.BLUE + '"/><path d="M' + (x + 17) + ' ' + (y + AT[0] + RH / 2 - 11) + 'l18 11-18 11z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'));
  };
  sc = k.scr({ id: 'd1', open: 1, pair: 'cu7-library', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [2, '@again'], three: [3, '@calls'], off: [5, '@framework'], cue: { want: ['One question', [1, '@message']], got: ['The same one again', [2, '@same']] }, panel: panel,
    chat: [{ it: ['Pay $84.20 to', 'City Power?'], think: [1, '@sends'], on: [1, '@pay'] }, { me: ['Yes.'], on: [2, '@yes'] }, { it: ['Pay $84.20 to', 'City Power?'], think: [2, '@then'], on: [2, '@same'] }, { me: ['Did the', 'payment work?'], on: [3, '@payment'] }] });
  sc.play('h1', {}, [[4, '@again', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[4, '@again', { o: 1 }, 300], [5, '@framework', { o: 0 }, 180, -200]]); sc.play('h4', { o: 0 }, [[5, '@framework', { o: 1 }, 300], [6, '@see', { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[6, '@see', { o: 1 }]]);
  // the pointer: at the wait line, back to the first line, down again, and at the end in the new step
  sc.play('ptr', { y: AT[1] - AT[0] }, [[4, '@starts', { y: 0 }, 620], [5, '@framework', { y: AT[1] - AT[0] }, 420, -500], [5, '@agent', { y: AT[2] - AT[0] }, 420, -300], [6, '@see', { y: AT[2] + MOVE[2] - AT[0] }, 600]]);
  sc.fade('b1', 0, [[4, '@line', 1], [6, '@see', 0]]); sc.fade('r1', 0, [[4, '@again', 1, 300, -200], [6, '@see', 0]]); sc.fade('g1', 0, [[6, '@do', 1]]);
  sc.play('n1', { o: 0 }, [[4, '@one', { o: 1 }], [4, '@again', { o: 0 }, 160, 0]]); sc.play('n2', { o: 0 }, [[4, '@again', { o: 1 }, 300, -200], [6, '@see', { o: 0 }, 200]]); sc.play('n3', { o: 0 }, [[6, '@do', { o: 1 }]]);
  sc.play('s1', { in: 1 }, [[4, '@framework', {}], [5, '@choices', { o: 0 }, 200]]); sc.play('s2', { o: 0 }, [[5, '@choices', { o: 1 }], [6, '@see', { o: 0 }, 200, 100]]);
  sc.play('f2', {}, [[6, '@see', { o: 0 }, 300, -150]]); ['e2', 'e3'].forEach(function (q) { sc.play(q, { o: 0 }, [[6, '@see', { o: 1 }, 300, -400]]); });
  sc.play('p1', {}, [[6, '@see', { y: MOVE[1] }, 600]]); sc.play('p2', {}, [[6, '@see', { y: MOVE[2] }, 600]]); sc.play('s0', {}, [[4, '@framework', { o: 0 }, 200, 100]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Agent', 'frameworks'], ['An agent in a few lines,', 'with choices that you do not see'], { on: 5, wait: '@framework+500' }, '@few', 104) + t.promise(92, 474, [['What they do', '@do'], ['What they hide', '@hide'], ['When you need none', '@none']], 6) };
  };
})();

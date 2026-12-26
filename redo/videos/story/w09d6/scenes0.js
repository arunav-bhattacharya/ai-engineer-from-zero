/* Step 1, the opening in three parts: a customer in the library, the phone where the same message comes two times, and behind the scene the code of the app: step 1 with three lines, and step 2 that pays.
   A blue pointer waits at the second line. After the yes, the framework puts it back to the first line, so the message goes out again. Beside the title the wait line gets its own step, and the message goes out one time. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, RH = 64;
  var ROWS = ['Send the message', 'Wait for the yes', 'Go on after the yes', 'Pay the bill'], AT = [44, 120, 196, 408], MOVE = 68;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 122, step = function (id, v, h, s) { return T.g(id, T.svg(T.box(x, y + v, w, h, 14, '#DCE5F2', 1.3)) + T.row(x + 18, y + v + 4, 38, s, 23, { b: 1 })); };
    var head = function (id, n, s, c) { return T.top(id, n, s, c); }, count = function (id, s, c) { return T.g(id, T.row(x + w - 130, y + AT[0], RH, s, 23, { w: 100, al: 'right', c: c, b: 2 })); };
    return head('h1', '1', 'line sends the message') + head('h2', '2', 'messages go out', T.CLAY) + T.top('h3', '', 'One step for each action')
      + step('f1', 0, 274, 'Step 1') + step('f2', 364, 126, 'Step 2') + step('e1', 0, 122, 'Step 1') + step('e2', 144, 198, 'Step 2') + step('e3', 364, 126, 'Step 3')
      + T.g('s0', T.bar('sa', x, y + 288, w, 62, 'After the yes, the line below runs', { fill: '#F3F6FB', z: 22.5, mid: 1 })) + T.g('s1', T.bar('sb', x, y + 288, w, 62, 'Framework: start step 1 again', { fill: '#F6D5CB', c: T.CLAY, b: 1, z: 23, mid: 1 })) + T.g('s2', T.bar('sc', x, y + 288, w, 62, 'A choice that you do not see', { fill: T.BLUE, c: '#fff', b: 1, z: 24, mid: 1 }))
      + ROWS.map(function (q, i) { var v = y + AT[i], X = x + 62, W = w - 76; return T.g('p' + i, T.bar('a' + i, X, v, W, RH, '', { fill: '#fff' }) + (i === 0 ? T.bar('b1', X, v, W, RH, '', { fill: '#C6D9F6' }) + T.bar('r1', X, v, W, RH, '', { fill: '#F6D5CB' }) + T.bar('g1', X, v, W, RH, '', { fill: '#CFE8DF' }) : '') + T.row(X + 18, v, RH, q, 24)); }).join('')
      + count('n1', '1 time', '#22498C') + count('n2', '2 times', T.CLAY) + count('n3', '1 time', '#22684A')
      + T.g('ptr', T.svg('<circle cx="' + (x + 32) + '" cy="' + (y + AT[0] + RH / 2) + '" r="20" fill="' + T.BLUE + '"/><path d="M' + (x + 26) + ' ' + (y + AT[0] + RH / 2 - 10) + 'l16 10-16 10z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'));
  };
  sc = k.scr({ id: 'd1', pair: 'cu7-library', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [2, '@again'], three: [3, '@calls'], off: [5, '@framework'], panel: panel,
    chat: [{ it: ['Pay $84.20 to', 'City Power?'], think: [1, '@sends'], on: [1, '@pay'] }, { me: ['Yes.'], on: [2, '@yes'] }, { it: ['Pay $84.20 to', 'City Power?'], think: [2, '@then'], on: [2, '@same'] }, { me: ['Did the', 'payment work?'], on: [3, '@payment'] }] });
  sc.play('h1', {}, [[4, '@again', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[4, '@again', { o: 1 }, 300], [6, '@see', { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[6, '@see', { o: 1 }]]);
  // the pointer: at the wait line, back to the first line, down again, and at the end in the new step
  sc.play('ptr', { y: AT[1] - AT[0] }, [[4, '@starts', { y: 0 }, 620], [5, '@framework', { y: AT[1] - AT[0] }, 420, -500], [5, '@agent', { y: AT[2] - AT[0] }, 420, -300], [6, '@see', { y: AT[2] + MOVE - AT[0] }, 600]]);
  sc.fade('b1', 0, [[4, '@line', 1], [6, '@see', 0]]); sc.fade('r1', 0, [[4, '@again', 1, 300, -200], [6, '@see', 0]]); sc.fade('g1', 0, [[6, '@do', 1]]);
  sc.play('n1', { o: 0 }, [[4, '@one', { o: 1 }], [4, '@again', { o: 0 }, 160, 0]]); sc.play('n2', { o: 0 }, [[4, '@again', { o: 1 }, 300, -200], [6, '@see', { o: 0 }, 200]]); sc.play('n3', { o: 0 }, [[6, '@do', { o: 1 }]]);
  sc.play('s1', { in: 1 }, [[4, '@framework', {}], [5, '@choices', { o: 0 }, 200]]); sc.play('s2', { o: 0 }, [[5, '@choices', { o: 1 }], [6, '@see', { o: 0 }, 200, 100]]);
  sc.play('f1', {}, [[6, '@see', { o: 0 }, 300, -150]]); sc.play('f2', {}, [[6, '@see', { o: 0 }, 300, -150]]); ['e1', 'e2', 'e3'].forEach(function (q) { sc.play(q, { o: 0 }, [[6, '@see', { o: 1 }, 300, -100]]); });
  sc.play('p1', {}, [[6, '@see', { y: MOVE }, 600]]); sc.play('p2', {}, [[6, '@see', { y: MOVE }, 600]]); sc.play('s0', {}, [[4, '@framework', { o: 0 }, 200, 100]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Agent', 'frameworks'], ['An agent in a few lines,', 'with choices that you do not see'], { on: 5, wait: '@framework+500' }, '@few', 104) + t.promise(92, 474, [['What they do', '@do'], ['What they hide', '@hide'], ['When you need none', '@none']], 6) };
  };
})();

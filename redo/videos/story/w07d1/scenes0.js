/* Step 1, the opening in three parts: Olivia at the white board, on her screen first the pull request with the one new line, then the chat of a customer with the help bot, and behind the scene an egg carton with six eggs, the answers that were right yesterday. One new line in the prompt, everybody likes it, and some eggs get a crack with no error. At the end the eval counts: 3 of 6 right. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, Q = ['Where is<br>my refund?', 'How do<br>I log in?', 'Change<br>my card?', 'When is my<br>bill due?', 'I paid at<br>9 pm. Late?', 'When are<br>you open?'], BAD = [[1, 3, '@wrong', 100], [3, 3, '@wrong', -800], [4, 5, '@wrong', 0]];
  // the panel is an egg carton from above, with six places. Each egg is one question with its answer; a broken answer is an egg with a crack
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 90, cw = 170, ch = 164, X = function (i) { return x + 14 + (i % 2) * (cw + 12); }, Y = function (i) { return y + 14 + Math.floor(i / 2) * (ch + 10); };
    var egg = function (i, c, st) { var u = X(i) + cw / 2, v = Y(i) + 94; return d.shape('M' + (u - 67) + ' ' + v + 'A67 87 0 0 1 ' + (u + 67) + ' ' + v + 'A67 62 0 0 1 ' + (u - 67) + ' ' + v + 'Z', c, 1.6); };
    var crack = function (i) { var u = X(i) + cw / 2, v = Y(i) + 40; return d.line('M' + (u - 51) + ' ' + (v - 3) + 'l14 8 11 -10 17 13 9 -11 15 6 13 -13 11 9 12 -4M' + (u - 9) + ' ' + (v + 8) + 'l6 -15 -7 -9M' + (u + 28) + ' ' + (v - 10) + 'l-4 -9', d.c.red, 2.4); };
    return T.top('h1', '', 'Answers of yesterday') + T.top('h2', '', 'Some broke, no error', T.CLAY) + T.top('h3', '', 'Ask each one again') + T.top('h4', '3', 'of 6 answers are right')
      + T.svg(d.shape('M' + x + ' ' + (y + 270) + 'V' + (y + 24) + 'a24 24 0 0 1 24 -24H' + (x + w - 24) + 'a24 24 0 0 1 24 24V' + (y + 270), d.c.mid, 1.8) + d.shape('M' + x + ' ' + (y + 270) + 'V' + (y + 516) + 'a24 24 0 0 0 24 24H' + (x + w - 24) + 'a24 24 0 0 0 24 -24V' + (y + 270), d.c.mid, 1.8) + Q.map(function (q, i) { return T.box(X(i), Y(i), cw, ch, 62, d.c.blue, 1.5) + T.box(X(i) + 6, Y(i) + 6, cw - 12, ch - 12, 56, d.c.pale, 1, '#8EA3C6'); }).join('') + [1, 2].map(function (n) { return d.disc(x + w / 2, Y(n * 2) - 5, 13, '#fff', 1.4) + d.disc(x + w / 2, Y(n * 2) - 5, 6, d.c.blue, 1.1); }).join(''))
      + Q.map(function (q, i) { var bad = BAD.some(function (b) { return b[0] === i; }), u = X(i) + cw / 2, v = Y(i) + 129; return T.g('r' + i, T.g('b' + i, T.svg(egg(i, d.c.green))) + (bad ? T.g('c' + i, T.svg(egg(i, d.c.clay) + crack(i))) : '') + T.t(X(i), Y(i) + 54, q, 21, { w: cw, al: 'center', lh: 1.26, b: 1 }) + T.g('t' + i, T.svg(T.tick(u, v, 13))) + (bad ? T.g('x' + i, T.svg(T.cross(u, v, 13))) : ''), u, Y(i) + 82); }).join('');
  };
  // two pages in one window: the pull request on GitHub, and from "customer" on the chat with the help bot and the bill
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, g = T.ttl('ta', b, 'Pull request'), c = T.ttl('tb', b, 'Help bot');
    g += T.gh(b, 'bill-app / help-bot', ['Make the help bot friendly'], '#41', 104) + T.pill('po', x, y + 86, 'Open', 'open') + T.pill('pm', x, y + 86, 'Merged', 'merged')
      + T.file(x, y + 132, w, 152, 'prompt.txt') + T.diff('d0', x, y + 169, w, ['You are the help bot ...'], 0) + T.diff('d1', x, y + 209, w, ['You are the friendly', 'help bot ...'], 1)
      + T.g('ts', T.svg(T.tick(x + 14, y + 313, 12)) + T.row(x + 38, y + 297, 32, 'All tests pass', 22, { c: '#2F7D55', b: 2 }))
      + T.cmt('k1', x, y + 342, w, 'Sam', 'I like it.') + T.cmt('k2', x, y + 422, w, 'Zoe', 'So friendly!') + T.g('ne', T.svg(T.tick(x + 14, y + 519, 12)) + T.row(x + 38, y + 503, 32, 'No error message', 22, { c: '#2F7D55', b: 2 }));
    c += T.t(x, y, 'Customer', 20.5, { c: T.MUT, w: w, al: 'right' }) + T.bub('q1', b, y + 30, ['I paid at 9 pm on', 'my last day.', 'Is that late?'], 1) + T.g('bn', T.t(x, y + 164, 'Help bot', 20.5, { c: T.MUT })) + T.bub('q2', b, y + 194, ['No, that is', 'not late.'])
      + T.g('ru', T.svg(T.box(x, y + 306, w, 88, 13, '#F3F6FB', 1.2)) + T.t(x + 18, y + 318, 'Your help page', 20.5, { c: T.MUT }) + T.t(x + 18, y + 348, 'After 8 pm: next day', 24, { b: 1 })) + T.sum('fe', x, y + 416, w, 'The bill: late fee', '$30', { bad: 1 });
    return T.g('pg', g) + T.g('pc', c);
  };
  sc = k.scr({ id: 'e1', open: 1, pair: 'olivia-board', clean: 1, screen: 'window', tag: 'Olivia, developer', title: ' ', sad: [5, '@wrong'], three: [0], off: [6, '@eval'], cue: { want: ['Late: after 8 pm', [5, '@eight']], got: ['Not late', [5, '@no']] }, x: 440, wide: 376, panelWidth: 380, body: body, panel: panel });
  sc.play('pg', {}, [[4, '@customer', { x: -30, o: 0 }, 260]]); sc.play('pc', { x: 30, o: 0 }, [[4, '@customer', { x: 0, o: 1 }, 320, -240]]);
  sc.play('d1', { in: 1 }, [[1, '@change', {}, 320]]); sc.play('ts', { in: 1 }, [[1, '@prompt', {}, 300]]); sc.play('po', {}, [[2, '@now', { o: 0 }, 160]]); sc.play('pm', { o: 0 }, [[2, '@now', { o: 1 }, 260, -120]]);
  sc.play('k1', { in: 1 }, [[2, '@whole', {}, 300]]); sc.play('k2', { in: 1 }, [[2, '@likes', {}, 300]]); sc.play('ne', { in: 1 }, [[3, '@error', {}, 300]]);
  sc.play('q1', { in: 1 }, [[4, '@paid', {}, 300]]); sc.play('bn', { in: 1 }, [[5, '@model', {}, 300]]); sc.play('q2', { in: 1 }, [[5, '@no', {}, 300]]); sc.play('ru', { in: 1 }, [[5, '@eight', {}, 300]]); sc.play('fe', { in: 1 }, [[5, '@fee', {}, 300]]);
  [['h1', 0, 0, 3, '@error'], ['h2', 3, '@error', 6, '@fixed'], ['h3', 6, '@fixed', 7, '@score'], ['h4', 7, '@score']].forEach(function (q) { sc.play(q[0], q[1] ? { o: 0 } : {}, (q[1] ? [[q[1], q[2], { o: 1 }, 240, -60]] : []).concat(q[3] ? [[q[3], q[4], { o: 0 }, 160, 120]] : [])); });
  Q.forEach(function (q, i) {
    var b = BAD.filter(function (c) { return c[0] === i; })[0], K = [[2, '@warm', { y: -4 }, 200, 200 - i * 90], [2, '@warm', { y: 0 }, 260]];
    if (i === 4) K.push([4, '@nine', { x: 5 }, 240, 100], [4, '@nine', { x: 0 }, 300]); if (b) K.push([b[1], b[2], { y: 5 }, 220, b[3]], [b[1], b[2], { y: 0 }, 300]);
    K.push([6, '@questions', { x: 5 }, 220, 100 - i * 330], [6, '@questions', { x: 0 }, 260]); if (b) K.push([7, '@broken', { x: 5 }, 220, 100 - i * 80], [7, '@broken', { x: 0 }, 260]);
    sc.play('r' + i, {}, K); sc.play('t' + i, {}, b ? [[b[1], b[2], { o: 0 }, 160, b[3]]] : []); if (b) { sc.fade('c' + i, 0, [[b[1], b[2], 1, 320, b[3]]]); sc.play('x' + i, { o: 0 }, [[b[1], b[2], { o: 1 }, 260, b[3] - 140]]); }
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Eval'], ['Fixed questions with known answers,', 'again after each change'], { on: 6, wait: '@eval+300' }, '@fixed', 104) + t.promise(92, 400, [['Build your first eval', '@build'], ['Read its score', '@score'], ['Find broken answers', '@broken']], 7) };
  };
})();

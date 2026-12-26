/* Step 1, the opening in three parts: Olivia at the white board, on her screen first the pull request with the one new line, then the chat of a customer with the help bot, and behind the scene six answers that were right yesterday. One new line in the prompt, everybody likes it, and some answers break with no error. At the end the eval counts: 3 of 6 right. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, Q = ['Where is my refund?', 'How do I log in?', 'Can I change my card?', 'When is my bill due?', 'I paid at 9 pm. Late?', 'When are you open?'], BAD = [[1, 3, '@wrong', 100], [3, 3, '@wrong', -800], [4, 5, '@wrong', 0]], H = 70, PITCH = 80;
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 128;
    return T.top('h1', '', 'Answers of yesterday') + T.top('h2', '', 'Some broke, no error', T.CLAY) + T.top('h3', '', 'Ask each one again') + T.top('h4', '3', 'of 6 answers are right')
      + Q.map(function (q, i) { var v = y + i * PITCH, bad = BAD.some(function (b) { return b[0] === i; }); return T.g('r' + i, T.bar('b' + i, x, v, w, H, '', { fill: '#CFE8DF', r: 13 }) + (bad ? T.bar('c' + i, x, v, w, H, '', { fill: '#F6D5CB', r: 13 }) : '') + T.row(x + 18, v, H, q, 23) + T.g('t' + i, T.svg(T.tick(x + w - 32, v + H / 2, 15))) + (bad ? T.g('x' + i, T.svg(T.cross(x + w - 32, v + H / 2, 15))) : '')); }).join('');
  };
  // two pages in one window: the pull request on GitHub, and from "customer" on the chat with the help bot and the bill
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, g = T.ttl('ta', b, 'Pull request'), c = T.ttl('tb', b, 'Help bot');
    g += T.gh(b, 'bill-app / help-bot', ['Make the help bot friendly'], '#41', 104) + T.pill('po', x, y + 86, 'Open', 'open') + T.pill('pm', x, y + 86, 'Merged', 'merged')
      + T.file(x, y + 132, w, 152, 'prompt.txt') + T.diff('d0', x, y + 169, w, ['You are the help bot ...'], 0) + T.diff('d1', x, y + 209, w, ['You are the friendly', 'help bot ...'], 1)
      + T.g('ts', T.svg(T.tick(x + 14, y + 313, 12)) + T.row(x + 38, y + 297, 32, 'All tests pass', 22, { c: '#2F7D55', b: 2 }))
      + T.cmt('k1', x, y + 342, w, 'Sam', 'I like it.') + T.cmt('k2', x, y + 422, w, 'Zoe', 'So friendly!') + T.g('ne', T.svg(T.tick(x + 14, y + 519, 12)) + T.row(x + 38, y + 503, 32, 'No error message', 22, { c: '#2F7D55', b: 2 }));
    c += T.t(x, y, 'Customer', 20.5, { c: T.MUT, w: w, al: 'right' }) + T.bub('q1', b, y + 30, ['I paid at 9 pm on', 'my last day.', 'Is that late?'], 1) + T.g('bn', T.t(x, y + 164, 'Help bot', 20.5, { c: T.MUT })) + T.bub('q2', b, y + 194, ['No, that is', 'not late.'])
      + T.g('ru', T.svg(T.box(x, y + 306, w, 88, 13, '#F3F6FB', 1.2)) + T.t(x + 18, y + 318, 'Your help page', 20.5, { c: T.MUT }) + T.t(x + 18, y + 348, 'After 8 pm is late', 24, { b: 1 })) + T.sum('fe', x, y + 416, w, 'The bill: late fee', '$30', { bad: 1 });
    return T.g('pg', g) + T.g('pc', c);
  };
  sc = k.scr({ id: 'e1', pair: 'olivia-board', clean: 1, screen: 'window', tag: 'Olivia, developer', title: ' ', sad: [5, '@wrong'], three: [0], off: [6, '@eval'], x: 440, wide: 376, panelWidth: 380, body: body, panel: panel });
  sc.play('pg', {}, [[4, '@customer', { x: -30, o: 0 }, 260]]); sc.play('pc', { x: 30, o: 0 }, [[4, '@customer', { x: 0, o: 1 }, 320, -240]]);
  sc.play('d1', { in: 1 }, [[1, '@change', {}, 320]]); sc.play('ts', { in: 1 }, [[1, '@prompt', {}, 300]]); sc.play('po', {}, [[2, '@now', { o: 0 }, 160]]); sc.play('pm', { o: 0 }, [[2, '@now', { o: 1 }, 260, -120]]);
  sc.play('k1', { in: 1 }, [[2, '@whole', {}, 300]]); sc.play('k2', { in: 1 }, [[2, '@likes', {}, 300]]); sc.play('ne', { in: 1 }, [[3, '@error', {}, 300]]);
  sc.play('q1', { in: 1 }, [[4, '@paid', {}, 300]]); sc.play('bn', { in: 1 }, [[5, '@model', {}, 300]]); sc.play('q2', { in: 1 }, [[5, '@no', {}, 300]]); sc.play('ru', { in: 1 }, [[5, '@eight', {}, 300]]); sc.play('fe', { in: 1 }, [[5, '@fee', {}, 300]]);
  [['h1', 0, 0, 3, '@error'], ['h2', 3, '@error', 6, '@fixed'], ['h3', 6, '@fixed', 7, '@score'], ['h4', 7, '@score']].forEach(function (q) { sc.play(q[0], q[1] ? { o: 0 } : {}, (q[1] ? [[q[1], q[2], { o: 1 }, 240, -60]] : []).concat(q[3] ? [[q[3], q[4], { o: 0 }, 160, 120]] : [])); });
  Q.forEach(function (q, i) {
    var b = BAD.filter(function (c) { return c[0] === i; })[0], K = [[2, '@warm', { x: 8 }, 200, 200 - i * 90], [2, '@warm', { x: 0 }, 260]];
    if (i === 4) K.push([4, '@nine', { x: 10 }, 240, 100], [4, '@nine', { x: 0 }, 300]); if (b) K.push([b[1], b[2], { y: 10 }, 220, b[3]], [b[1], b[2], { y: 0 }, 300]);
    K.push([6, '@questions', { x: 10 }, 220, 100 - i * 330], [6, '@questions', { x: 0 }, 260]); if (b) K.push([7, '@broken', { x: 10 }, 220, 100 - i * 80], [7, '@broken', { x: 0 }, 260]);
    sc.play('r' + i, {}, K); sc.play('t' + i, {}, b ? [[b[1], b[2], { o: 0 }, 160, b[3]]] : []); if (b) { sc.fade('c' + i, 0, [[b[1], b[2], 1, 320, b[3]]]); sc.play('x' + i, { o: 0 }, [[b[1], b[2], { o: 1 }, 260, b[3] - 140]]); }
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Eval'], ['Fixed questions with known answers,', 'again after each change'], { on: 6, wait: '@eval+300' }, '@fixed', 104) + t.promise(92, 400, [['Build your first eval', '@build'], ['Read its score', '@score'], ['Find broken answers', '@broken']], 7) };
  };
})();

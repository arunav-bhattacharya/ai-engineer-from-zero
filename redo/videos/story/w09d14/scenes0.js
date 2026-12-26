/* Step 1, the opening in three parts: a customer in his room, the phone with his request, and behind the scene the plan with six steps. The app runs it row by row: row 3 has no way back, row 4 has no number, and there it stops.
   Beside the title a check reads all rows first, before one step runs, and the cancel step moves behind the payment. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, H = 84, BH = 73;
  // the name of the step, the line below it, and its place in the safe order
  var ROWS = [['Find the bill', 'Power, $84.20', 0], ['Find the old payment', 'It is in the app', 1], ['Cancel the old payment', 'One call to the bank', 4], ['Read the new account', 'With its number', 2], ['Pay the bill', 'From the new account', 3], ['Write the receipt', 'For the customer', 5]];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 122, sub = function (id, i, s, c) { return T.g(id, T.row(x + 84, y + i * H + 37, 28, s, 20.5, { c: c, b: c === T.MUT ? 0 : 1 })); };
    return T.top('h1', '6', 'steps, started at once') + T.top('h2', '', 'Stopped in the middle') + T.top('h3', '0', 'steps run before the check') + T.top('h4', '', 'A safe order')
      + ROWS.map(function (q, i) { var v = y + i * H; return T.g('p' + i, T.bar('a' + i, x, v, w, BH, '', { fill: '#F3F6FB' }) + T.bar('b' + i, x, v, w, BH, '', { fill: '#C6D9F6' }) + (i > 1 && i < 5 ? T.bar('r' + i, x, v, w, BH, '', { fill: '#F6D5CB' }) : '') + T.bar('g' + i, x, v, w, BH, '', { fill: '#CFE8DF' })
          + T.svg('<circle cx="' + (x + 42) + '" cy="' + (v + BH / 2) + '" r="22" fill="#fff" stroke="' + T.INK + '" stroke-width="1.2"/>') + T.row(x + 20, v, BH, i + 1, 23, { w: 44, al: 'center', b: 1 }) + T.row(x + 84, v + 8, 30, q[0], 24, { b: 1 }) + sub('s' + i, i, q[1], T.MUT)
          + (i === 2 ? sub('x2', i, 'Done, with no way back', T.CLAY) + sub('z2', i, 'This step has no way back', T.CLAY) + sub('y2', i, 'Only after the new payment', '#22684A') : i === 3 ? sub('x3', i, 'The number is not there', T.CLAY) + sub('y3', i, 'The customer gives the number', '#22684A') : i === 4 ? sub('x4', i, 'Not paid', T.CLAY) : '')
          + T.g('k' + i, T.svg((i === 3 ? T.cross : T.tick)(x + w - 30, v + BH / 2, 14)))); }).join('')
      + T.g('scan', T.svg(T.box(x - 6, y - 5, w + 12, BH + 10, 15, 'none', 4, T.BLUE)));
  };
  sc = k.scr({ id: 'd1', pair: 'cu8-room', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [4, '@nobody'], three: [2, '@plan'], off: [6, '@plan'], panel: panel,
    chat: [{ me: ['Cancel my old', 'payment.'], on: [1, '@cancel'] }, { me: ['Pay this bill from', 'my new account.'], on: [1, '@pay'] }, { from: 'Bill app', it: ['OK, I do it now.'], think: [1, '@account'], on: [2, '@an'] }] });
  sc.play('h1', {}, [[5, '@stops', { o: 0 }, 200, 200]]); sc.play('h2', { o: 0 }, [[5, '@stops', { o: 1 }, 300], [6, '@plan', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@plan', { o: 1 }, 300, -300], [7, '@safe', { o: 0 }, 200]]); sc.play('h4', { o: 0 }, [[7, '@safe', { o: 1 }, 300, -200]]);
  var RUN = { 0: [2, '@starts'], 1: [2, '@once'], 2: [3, '@cancels'] };
  ROWS.forEach(function (q, i) {
    var way = q[2] === i ? [] : i === 2 ? [[7, '@safe', { x: 12 }, 200, 200], [7, '@safe', { y: 2 * H }, 750], [7, '@order', { x: 0 }, 200, -200]] : [[7, '@safe', { y: -H }, 750]];
    sc.play('p' + i, { in: 1 }, [[2, '@plan', {}, 300, -560 - i * 120]].concat(way));
    sc.play('k' + i, { o: 0 }, RUN[i] ? [RUN[i].concat([{ o: 1 }, 260, -120]), [i === 2 ? 3 : 6, i === 2 ? '@back' : '@plan', { o: 0 }, 200]] : i === 3 ? [[4, '@nobody', { o: 1 }], [7, '@find', { o: 0 }, 200]] : []);
    sc.fade('b' + i, 0, RUN[i] ? [RUN[i].concat([1]), [i === 2 ? 3 : 6, i === 2 ? '@back' : '@plan', 0]] : []);
    if (i !== 2) sc.fade('g' + i, 0, [[7, '@order', 1, 300, -i * 70]]); else sc.fade('g2', 0, [[7, '@order', 1, 300, -300]]);
  });
  sc.fade('r2', 0, [[3, '@back', 1, 260, 200], [6, '@plan', 0]]); sc.fade('r3', 0, [[4, '@number', 1], [7, '@find', 0]]); sc.fade('r4', 0, [[5, '@bill', 1], [6, '@plan', 0]]);
  sc.play('s2', {}, [[3, '@way', { o: 0 }, 160, 160]]); sc.play('x2', { o: 0 }, [[3, '@way', { o: 1 }], [6, '@plan', { o: 0 }, 160, 160]]); sc.play('z2', { o: 0 }, [[6, '@plan', { o: 1 }], [7, '@safe', { o: 0 }, 160, 160]]); sc.play('y2', { o: 0 }, [[7, '@safe', { o: 1 }]]);
  sc.play('s3', {}, [[4, '@number', { o: 0 }, 160, 160]]); sc.play('x3', { o: 0 }, [[4, '@number', { o: 1 }], [7, '@find', { o: 0 }, 160, 160]]); sc.play('y3', { o: 0 }, [[7, '@find', { o: 1 }]]);
  sc.play('s4', {}, [[5, '@bill', { o: 0 }, 160, 160], [6, '@plan', { o: 1 }, 200, -200]]); sc.play('x4', { o: 0 }, [[5, '@bill', { o: 1 }], [6, '@plan', { o: 0 }, 160]]);
  sc.play('scan', { o: 0 }, [[6, '@code', { o: 1 }, 260]].concat([1, 2, 3, 4, 5].map(function (n) { return [6, '@reads', { y: n * H }, 260, -(n - 1) * 380]; }), [[7, '@build', { o: 0 }, 260]]));
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Plan check'], ['Code reads the full plan', 'before the first step runs'], { on: 6, wait: '@plan+300' }, '@reads', 104) + t.promise(92, 400, [['Build this check', '@build'], ['Find a safe order', '@safe'], ['What it cannot find', '@cannot']], 7) };
  };
})();

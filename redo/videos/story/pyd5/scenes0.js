/* Step 1, the opening in three parts: a customer in her kitchen at night, the phone with her call to the support team, and behind the scene the support screen with a place for each payment. The second answer is an error, the script stops, and all rows fall out of the screen.
   At the title the rows stand there again, the error gets a second try, and all three answers are there. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, P = 128, H = 114, ROW = [['Payment 1', 'Settled'], ['Payment 2', 'Pending'], ['Payment 3', 'Settled']];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, by = y + 3 * P + 8, bh = 84;
    var foot = function (id, c, s, col, m) { return T.g(id, T.svg(T.box(x, by, w, bh, 14, c, 1.4) + (m ? m(x + 34, by + bh / 2, 15) : '')) + T.row(x + 64, by, bh, s, 25, { b: 1, c: col })); };
    return T.top('h0', '', 'The support screen') + T.top('h1', '', 'The script stopped', T.CLAY) + T.top('h3', '', 'Catch the error') + T.top('h2', '3', 'answers together')
      + T.g('em', T.svg(T.dash(x, y, w, 2 * P + H, 15, '#A03E28')) + T.t(x + 20, y + 134, 'Empty', 72, { b: 2, c: T.CLAY, w: w - 40, al: 'center' }))
      + ROW.map(function (q, i) {
        var v = y + i * P, st = function (id, s, c) { return T.g(id + i, T.row(x + 24, v + 58, 40, s, 28, { b: 2, c: c })); }, bg = function (id, c) { return T.bar(id + i, x, v, w, H, '', { fill: c, r: 15 }); };
        return T.g('r' + i, bg('w', '#F3F6FB') + bg('g', '#CFE8DF') + (i === 1 ? bg('e', '#F6D5CB') : '') + T.row(x + 24, v + 14, 36, q[0], 23, { c: T.MUT })
          + T.g('n' + i, T.row(x + 24, v + 58, 40, 'No answer yet', 25, { c: T.MUT })) + T.g('a' + i, T.row(x + 24, v + 58, 40, 'We ask the partner', 25, { c: T.BLUE, b: 1 })) + st('o', q[1], '#23614A') + T.g('ot' + i, T.svg(T.tick(x + w - 42, v + H / 2, 20))) + (i === 1 ? st('x', '503: busy', T.CLAY) + T.g('xt', T.svg(T.cross(x + w - 42, v + H / 2, 20))) : ''));
      }).join('')
      + foot('f2', '#DCE5F2', 'One call after the other', '', function (X, Y) { return '<path d="M' + (X - 12) + ' ' + Y + 'h24m-9 -9l9 9l-9 9" fill="none" stroke="' + T.BLUE + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'; }) + foot('f0', '#F6D5CB', 'Answer 1 is lost too', T.CLAY, T.cross) + foot('f1', T.BLUE, 'A limit, and a second try', '#fff', function (X, Y) { return '<path d="M' + (X + 11) + ' ' + (Y - 7) + 'a13 13 0 1 0 2 9" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><path d="M' + (X + 13) + ' ' + (Y - 16) + 'v11h-11" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>'; });
  };
  // a phone call: spoken words, no chat
  var body = function (b, T) {
    return T.call(b, 'Support', '00:05', { end: [5, '@later+450'] }) + T.wave(b.x, b.y + 2, b.w, [[1, '@asks', 1100, 1], [1, '@payments+350', 800], [5, '@please', 1300]])
      + T.says('s1', b.x, b.y + 64, b.w, 'Customer', ['Where are my', 'three payments?'], { me: 1 }) + T.says('s2', b.x, b.y + 180, b.w, 'Support', ['One moment,', 'please.']) + T.says('s3', b.x, b.y + 296, b.w, 'Support', ['Please call', 'again later.']);
  };
  sc = k.scr({ id: 'c1', pair: 'cu12-night', clean: 1, tag: 'Customer', field: false, body: body, ray: [1, '@calls'], sad: [3, '@error'], three: [2, '@support'], off: [6, '@errors'], panel: panel });
  sc.play('s1', { in: 1 }, [[1, '@asks', {}, 300]]); sc.play('s2', { in: 1 }, [[1, '@payments+350', {}, 300]]); sc.play('s3', { in: 1 }, [[5, '@please', {}, 300]]);
  // the life of each row: asked, answered, lost, there again
  ROW.forEach(function (q, i) {
    sc.play('r' + i, {}, [[4, '@stops', { y: 70, o: 0 }, 420, -(2 - i) * 160], [6, '@errors', { y: 0 }, 20, -500], [6, '@errors', { o: 1 }, 300, -560 - i * 120]]);
  });
  sc.play('n0', {}, [[2, '@asks', { o: 0 }, 140]]); sc.play('a0', { o: 0 }, [[2, '@asks', { o: 1 }, 240, -150], [2, '@answer', { o: 0 }, 140]]); sc.play('o0', { o: 0 }, [[2, '@answer', { o: 1 }, 260, -150], [4, '@stays', { o: 0 }, 20], [6, '@async', { o: 1 }, 260, -150]]); sc.play('ot0', { o: 0 }, [[2, '@answer', { o: 1 }, 260, -150], [4, '@stays', { o: 0 }, 20], [6, '@async', { o: 1 }, 260, -150]]);
  sc.fade('g0', 0, [[2, '@answer', 1, 300], [4, '@stays', 0, 20], [6, '@async', 1, 300]]);
  sc.play('n1', {}, [[3, '@asks', { o: 0 }, 140]]); sc.play('a1', { o: 0 }, [[3, '@asks', { o: 1 }, 240, -150], [3, '@busy', { o: 0 }, 140], [6, '@errors', { o: 1 }, 20, -300], [6, '@async', { o: 0 }, 140, -150]]);
  ['x1', 'xt'].forEach(function (id) { sc.play(id, { o: 0 }, [[3, '@busy', { o: 1 }, 260, -150], [4, '@stays', { o: 0 }, 20], [6, '@async', { o: 1 }, 260, -300], [7, '@again', { o: 0 }, 140]]); });
  sc.fade('e1', 0, [[3, '@busy', 1, 300], [4, '@stays', 0, 20], [6, '@async', 1, 300, -150], [7, '@again', 0, 200]]);
  ['o1', 'ot1'].forEach(function (id) { sc.play(id, { o: 0 }, [[7, '@again', { o: 1 }, 260, -150]]); }); sc.fade('g1', 0, [[7, '@again', 1, 300]]);
  sc.play('n2', {}, [[4, '@stays', { o: 0 }, 20]]); sc.play('a2', { o: 0 }, [[6, '@errors', { o: 1 }, 20, -300], [6, '@async', { o: 0 }, 140, -300]]); ['o2', 'ot2'].forEach(function (id) { sc.play(id, { o: 0 }, [[6, '@async', { o: 1 }, 260, -450]]); }); sc.fade('g2', 0, [[6, '@async', 1, 300, -300]]);
  sc.play('em', { o: 0 }, [[4, '@screen', { o: 1 }, 300], [6, '@errors', { o: 0 }, 200, -200]]);
  sc.play('f2', {}, [[4, '@stops', { o: 0 }, 200]]); sc.play('f0', { in: 1 }, [[5, '@first', {}, 320], [6, '@errors', { o: 0 }, 200, -200]]); sc.play('f1', { in: 1 }, [[7, '@limit', {}, 320]]);
  sc.play('h0', {}, [[4, '@stops', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[4, '@stops', { o: 1 }, 260, -170], [6, '@errors', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@errors', { o: 1 }, 260, -170], [7, '@again', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[7, '@again', { o: 1 }, 260, -170]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Errors, web', 'calls, async'], ['Python code that', 'does not give up'], { on: 6, wait: '@errors+300' }, '@python', 92) + t.promise(92, 462, [['Catch each error by its name', '@catch'], ['Set a limit, and try again', '@limit'], ['Let three calls wait together', '@wait']], 7) };
  };
})();

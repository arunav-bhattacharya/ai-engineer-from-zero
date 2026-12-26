/* Step 1, the opening in three parts: a customer in the train, the chat with the bill agent, and behind the scene the way of a payment as a pipe with five parts. At each problem the wall of one part breaks, and the payment is lost there.
   At the title, one payment goes down the pipe again, and at each part a question is answered and a clamp closes the hole. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = 106, sc;
  // the hole: two lines, its moment; the question of the review: two lines
  var R = [['Tools', 'Any account number', [5, '@holes'], 'Who calls the tools?', 'The login decides'], ['Approval', 'No name, no yes', [4, '@who'], 'Who says yes?', 'The customer, each time'], ['Payment', 'Lost after the restart', [3, '@lost'], 'What survives a crash?', 'Each saved step'], ['Log', 'Says only: done', [4, '@done'], 'Who can read it later?', 'One full story'], ['Test', 'One good demo', [5, '@demo'], 'How do you know?', 'Tests, many times']];
  // the panel has the shape of its topic: a pipe from top to bottom, with flanges between its five parts. A hole is a broken wall with drops, a repair is a clamp with two screws
  var panel = function (B, T) {
    var d = T.d, y = B.y + 92, cx = B.x + 62, W = 46, lx = B.x + 164, mid = function (i) { return y + i * H + 60; };
    var hole = function (v) { var X = cx + W; return d.shape('M' + (X + 1.6) + ' ' + (v - 25) + 'l-10 7 -4 9 5 7 -7 8 8 7 -2 8 10 6Z', '#fff', 0) + d.line('M' + X + ' ' + (v - 25) + 'l-9 7 -4 9 5 7 -7 8 8 7 -2 8 9 6', d.c.red, 2.6) + [[14, -12, 4.5], [29, -4, 5.5], [16, 6, 5], [32, 15, 4.5], [19, 24, 5.5]].map(function (q) { return d.disc(X + q[0], v + q[1], q[2], d.c.red, 0); }).join(''); };
    var clamp = function (v) { return d.box(cx - W - 7, v - 36, 2 * W + 14, 72, 4, '#CFE8DF', 1.6, d.c.ok) + [-26, 26].map(function (q) { return d.line('M' + (cx - W - 7) + ' ' + (v + q) + 'h' + (2 * W + 14), d.c.ok, 1.3) + d.disc(cx - W + 4, v + q + (q < 0 ? -5 : 5), 2.6, d.c.ok, 0) + d.disc(cx + W - 4, v + q + (q < 0 ? -5 : 5), 2.6, d.c.ok, 0); }).join(''); };
    return T.top('h1', '', 'The way of one payment') + T.top('h2', '', 'Five holes', T.CLAY) + T.top('h3', '', 'Five questions')
      + T.svg(d.box(cx - W, y, 2 * W, 5 * H + 10, 0, d.c.blue, 1.8) + d.line('M' + (cx - W + 13) + ' ' + (y + 24) + 'V' + (y + 5 * H - 10), '#fff', 5))
      + R.map(function (q, i) {
        var v = mid(i), two = function (a, b, col) { return T.row(lx, v - 35, 36, a, 25, { b: 2 }) + T.row(lx, v + 1, 32, b, 22, { c: col, b: 1 }); };
        return T.g('o' + i, T.svg(hole(v))) + T.g('g' + i, T.svg(clamp(v) + T.tick(cx, v, 17)))
          + T.g('n' + i, T.row(lx, v - 35, 70, q[0], 25, { b: 2 })) + T.g('a' + i, two(q[0], q[1], T.CLAY)) + T.g('b' + i, two(q[3], q[4], '#24345A'));
      }).join('')
      + T.svg(d.many(6, function (q) { return d.box(cx - W - 14, y + q * H, 2 * W + 28, 15, 2, d.c.mid, 1.6) + d.disc(cx - W - 5, y + q * H + 7.5, 2.4, d.c.ink, 0) + d.disc(cx + W + 5, y + q * H + 7.5, 2.4, d.c.ink, 0); }))
      + T.g('p', T.svg(T.box(cx - 32, mid(0) - 21, 64, 42, 5, T.BLUE, 1.5)) + T.row(cx - 32, mid(0) - 21, 42, '$40', 23, { c: '#fff', b: 2, w: 64, al: 'center' }));
  };
  sc = k.scr({ id: 'b1', open: 1, pair: 'cu3-train', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill agent', sad: [2, '@took'], three: [3, '@server'], off: [6, '@production'], cue: { want: ['One payment', [1, '@pays']], got: ['Money taken two times', [2, '@two']] }, panel: panel,
    chat: [{ me: ['Pay my water', 'bill, please.'], on: [1, '@pays'] }, { from: 'Bill agent', it: ['Done. You paid', '$40.'], think: [1, '@demo'], on: [1, '@perfect'] }, { me: ['You took my', 'money two times!'], on: [2, '@you'] }] });
  sc.play('h1', {}, [[5, '@holes', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@holes', { o: 1 }, 300, -200], [6, '@production', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@five', { o: 1 }, 300, -200]]);
  // the payment stops at place 3; at the title it goes the way again, one place after the other
  sc.play('p', {}, [[3, '@server', { y: H }, 700, -700], [3, '@another', { y: 2 * H }, 700], [3, '@lost', { x: 62, o: 0 }, 420, -160], [6, '@production', { x: 0, y: 0 }, 10], [6, '@five', { o: 1 }, 200], [6, '@about', { y: H }, 420], [6, '@agent', { y: 2 * H }, 420], [6, '@before', { y: 3 * H }, 420], [6, '@customers', { y: 4 * H }, 420]]);
  R.forEach(function (q, i) {
    var at = ['@five', '@about', '@agent', '@before', '@customers'][i], m = q[2];
    sc.fade('o' + i, 0, [[m[0], m[1], 1], [6, at, 0, 320, -300]]); sc.play('n' + i, {}, [[m[0], m[1], { o: 0 }, 160]]); sc.play('a' + i, { o: 0 }, [[m[0], m[1], { o: 1 }, 260, -160], [6, at, { o: 0 }, 160, -200]]);
    sc.fade('g' + i, 0, [[6, at, 1, 320, -300]]); sc.play('b' + i, { o: 0 }, [[6, at, { o: 1 }, 260, -380]]);
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Production', 'review'], ['Five questions about an agent,', 'before real customers use it'], { on: 6, wait: '@production+750' }, '@questions', 104) + t.promise(92, 462, [['Follow one payment', '@follow'], ['Find a proof for each answer', '@proof'], ['Close the holes', '@close']], 7) };
  };
})();

/* Step 1, the opening in three parts: a customer in the train, the chat with the bill agent, and behind the scene the way of a payment through five places. At each problem a hole shows in one of the places.
   At the title, one payment goes down the way again, and at each place a question is answered. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = 100, RH = 88, sc;
  // the hole: two lines, its moment; the question of the review: two lines
  var R = [['Tools', 'Any account number', [5, '@holes'], 'Who calls the tools?', 'The login decides'], ['Approval', 'No name, no yes', [4, '@who'], 'Who says yes?', 'The customer, each time'], ['Payment', 'Lost after the restart', [3, '@lost'], 'What survives a crash?', 'Each saved step'], ['Log', 'Says only: done', [4, '@done'], 'Who can read it later?', 'One full story'], ['Test', 'One good demo', [5, '@demo'], 'How do you know?', 'Tests, many times']];
  var panel = function (B, T) {
    var x = B.x + 84, w = B.w - 104, y = B.y + 124, c = B.x + 48;
    return T.top('h1', '', 'The way of one payment') + T.top('h2', '', 'Five holes', T.CLAY) + T.top('h3', '', 'Five questions')
      + T.svg('<path d="M' + c + ' ' + (y + 20) + 'V' + (y + 4 * H + 68) + '" stroke="#A9BFE0" stroke-width="6" stroke-linecap="round"/>') + R.map(function (q, i) { return T.svg('<circle cx="' + c + '" cy="' + (y + i * H + 44) + '" r="11" fill="#fff" stroke="' + T.BLUE + '" stroke-width="3"/>'); }).join('')
      + R.map(function (q, i) {
        var v = y + i * H, two = function (a, b, col) { return T.row(x + 18, v + 10, 36, a, 24, { b: 2 }) + T.row(x + 18, v + 46, 32, b, 21, { c: col }); };
        return T.svg(T.box(x, v, w, RH, 13, '#F3F6FB', 1.2)) + T.g('o' + i, T.svg(T.box(x, v, w, RH, 13, '#F6D5CB', 1.3) + T.cross(x + w - 32, v + 44, 14))) + T.g('g' + i, T.svg(T.box(x, v, w, RH, 13, '#CFE8DF', 1.3) + T.tick(x + w - 32, v + 44, 14)))
          + T.g('n' + i, T.row(x + 18, v, RH, q[0], 24, { b: 2 })) + T.g('a' + i, two(q[0], q[1], T.CLAY)) + T.g('b' + i, two(q[3], q[4], '#24345A'));
      }).join('')
      + T.g('p', T.svg(T.box(c - 30, y + 24, 60, 40, 10, T.BLUE, 1.3)) + T.row(c - 30, y + 24, 40, '$40', 21, { c: '#fff', b: 1, w: 60, al: 'center' }));
  };
  sc = k.scr({ id: 'b1', pair: 'cu3-train', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill agent', sad: [2, '@took'], three: [3, '@server'], off: [6, '@production'], panel: panel,
    chat: [{ me: ['Pay my water', 'bill, please.'], on: [1, '@pays'] }, { from: 'Bill agent', it: ['Done. You paid', '$40.'], think: [1, '@demo'], on: [1, '@perfect'] }, { me: ['You took my', 'money two times!'], on: [2, '@you'] }] });
  sc.play('h1', {}, [[5, '@holes', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@holes', { o: 1 }, 300, -200], [6, '@five', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@five', { o: 1 }, 300, -200]]);
  // the payment stops at place 3; at the title it goes the way again, one place after the other
  sc.play('p', {}, [[3, '@server', { y: H }, 700, -700], [3, '@another', { y: 2 * H }, 700], [3, '@lost', { o: 0 }, 300], [6, '@production', { y: 0 }, 10], [6, '@five', { o: 1 }, 200], [6, '@about', { y: H }, 420], [6, '@agent', { y: 2 * H }, 420], [6, '@before', { y: 3 * H }, 420], [6, '@customers', { y: 4 * H }, 420]]);
  R.forEach(function (q, i) {
    var at = ['@five', '@about', '@agent', '@before', '@customers'][i], m = q[2];
    sc.fade('o' + i, 0, [[m[0], m[1], 1], [6, at, 0, 320, -300]]); sc.play('n' + i, {}, [[m[0], m[1], { o: 0 }, 160]]); sc.play('a' + i, { o: 0 }, [[m[0], m[1], { o: 1 }, 260, -160], [6, at, { o: 0 }, 160, -200]]);
    sc.fade('g' + i, 0, [[6, at, 1, 320, -300]]); sc.play('b' + i, { o: 0 }, [[6, at, { o: 1 }, 260, -380]]);
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Production', 'review'], ['Five questions about an agent,', 'before real customers use it'], { on: 6, wait: '@production+300' }, '@questions', 104) + t.promise(92, 462, [['Follow one payment', '@follow'], ['Find a proof for each answer', '@proof'], ['Close the holes', '@close']], 7) };
  };
})();

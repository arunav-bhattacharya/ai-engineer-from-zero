/* Step 1, the opening in three parts: a customer in her armchair with her phone, the phone with the chat, and behind the scene a board with 100 answers. Only 8 have a vote, so the dashboard shows no problem.
   At the title the things that people do after an answer count too, and the wrong answers can be seen. */
(function () {
  var k = KIT, S = k.S, t = k.studio, N = 100, VOTE = [7, 18, 32, 44, 59, 65, 83, 96], BAD = [4, 13, 26, 29, 37, 41, 52, 60, 68, 74, 81, 95], NEXT = [41, 52, 60], sc;
  var UP = 'M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.310l.95-4.570.03-.32c0-.41-.17-.79-.44-1.060L14.170 1 7.590 7.590C7.220 7.950 7 8.450 7 9v10c0 1.100.9 2 2 2h9c.83 0 1.540-.5 1.840-1.220l3.020-7.050c.09-.23.14-.47.14-.73v-2z';
  // below the reply in the phone: two thumbs, and the payment that failed
  var body = function (b, T) {
    var y = b.y + 222, th = function (x, r) { return '<circle cx="' + x + '" cy="' + (y + 22) + '" r="21" fill="#FFFFFF" stroke="#8496B8" stroke-width="1.4"/><path transform="translate(' + (x - 11) + ' ' + (y + 11) + ') scale(.92)' + (r ? ' rotate(180 12 12)' : '') + '" d="' + UP + '" fill="none" stroke="' + T.INK + '" stroke-width="1.7" stroke-linejoin="round"/>'; };
    return T.g('th', T.svg(th(b.x + 23, 0) + th(b.x + 75, 1))) + T.g('nv', T.row(b.x + 110, y, 44, 'No vote', 22, { b: 1, c: T.MUT })) + T.g('pf', T.svg(T.box(b.x, y + 70, b.w, 82, 16, '#F6D5CB', 1.2)) + T.t(b.x + 18, y + 82, 'Your bank', 20.5, { c: T.MUT }) + T.t(b.x + 18, y + 110, 'Payment failed', 23, { b: 2, c: T.CLAY }));
  };
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, sx = w / 10, cw = sx - 6, dy = y + 390;
    var lay = function (id, i, c) { var X = x + (i % 10) * sx + 3, Y = y + Math.floor(i / 10) * 37; return '<div class="a" id="' + T.id(id + i) + '" style="inset:0">' + T.svg(T.box(X, Y, cw, 31, 8, c, 1.1)) + '</div>'; };
    var all = ''; for (var i = 0; i < N; i++) all += T.box(x + (i % 10) * sx + 3, y + Math.floor(i / 10) * 37, cw, 31, 8, '#EEF3FB', 1.1);
    var dash = function (id, c, s, n, col) { return T.g(id, T.svg(T.box(x + 3, dy, w - 6, 96, 14, c, 1.3) + T[n](x + w - 44, dy + 48, 20)) + T.t(x + 23, dy + 14, 'Your dashboard', 21, { c: T.MUT }) + T.t(x + 23, dy + 44, s, 28, { b: 2, c: col })); };
    return T.top('h1', '100', 'answers of your bot') + T.top('h2', '8', 'answers with a vote') + T.top('h3', '', 'What people do next')
      + T.svg(all) + VOTE.map(function (i) { return lay('v', i, T.BLUE); }).join('') + BAD.map(function (i) { return lay('b', i, '#F6D5CB') + lay('c', i, '#D9806A'); }).join('')
      + dash('s1', '#CFE8DF', 'No problems', 'tick', '#23614A') + dash('s2', '#C6D9F6', '12 wrong answers', 'tick');
  };
  sc = k.scr({ id: 'f1', pair: 'cu5-window', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Your bot', sad: [2, '@fails'], three: [4, '@dashboard'], off: [6, '@cure'], body: body, panel: panel,
    chat: [{ me: ['When does autopay', 'take the money?'], on: [1, '@asks'] }, { from: 'Your bot', it: ['On the 15th.'], think: [2, '@the'], on: [2, '@wrong'] }] });
  sc.play('th', { in: 1 }, [[3, '@two', {}]]); sc.play('nv', { in: 1 }, [[3, '@touch', {}]]); sc.play('pf', { in: 1 }, [[2, '@payment', {}]]);
  sc.play('s1', { in: 1 }, [[4, '@shows', {}], [6, '@people', { o: 0 }, 160, -760]]); sc.play('s2', { o: 0 }, [[6, '@people', { o: 1 }, 260, -900]]);
  sc.play('h1', {}, [[5, '@eight', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@eight', { o: 1 }, 260, -160], [6, '@things', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@things', { o: 1 }, 260, -160]]);
  VOTE.forEach(function (i, n) { sc.fade('v' + i, 0, [[5, '@eight', 1, 220, -n * 110]]); });
  // the next customers get the same wrong date: three pale tiles. With the second kind of feedback all wrong answers stand out, from left to right
  BAD.forEach(function (i) { var n = NEXT.indexOf(i); sc.fade('b' + i, 0, n > -1 ? [[4, '@next', 1, 260, -n * 420]] : []); sc.fade('c' + i, 0, [[6, '@people', 1, 260, -(i % 10) * 110]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['User', 'feedback'], ['Votes, and all the things', 'that people do'], { on: 6, wait: '@cure+700' }, '@things', 104) + t.promise(92, 462, [['Read the signals', '@read'], ['Learn why votes mislead', '@why'], ['Turn a signal into a test', '@turn']], 7) };
  };
})();

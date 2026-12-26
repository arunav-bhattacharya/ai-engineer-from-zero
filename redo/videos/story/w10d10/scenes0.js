/* Step 1, the opening in three parts: a customer in her armchair with her phone, the phone with the chat, and behind the scene 100 answers as slips over a ballot box. Only 8 have a vote and fall into the box, so the dashboard on its front shows no problem.
   At the title the things that people do after an answer count too, and the answers with a bad signal go into the box. A signal is only a hint (step 7), so the plate does not say that they are wrong. */
(function () {
  var k = KIT, S = k.S, t = k.studio, N = 100, VOTE = [7, 18, 32, 44, 59, 65, 83, 96], BAD = [4, 13, 26, 29, 37, 41, 52, 60, 68, 74, 81, 95], NEXT = [41, 52, 60], sc;
  var UP = 'M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.310l.95-4.570.03-.32c0-.41-.17-.79-.44-1.060L14.170 1 7.590 7.590C7.220 7.950 7 8.450 7 9v10c0 1.100.9 2 2 2h9c.83 0 1.540-.5 1.840-1.220l3.020-7.050c.09-.23.14-.47.14-.73v-2z';
  // below the reply in the phone: two thumbs, and the payment that failed
  var body = function (b, T) {
    var y = b.y + 222, th = function (x, r) { return '<circle cx="' + x + '" cy="' + (y + 22) + '" r="21" fill="#FFFFFF" stroke="#8496B8" stroke-width="1.4"/><path transform="translate(' + (x - 11) + ' ' + (y + 11) + ') scale(.92)' + (r ? ' rotate(180 12 12)' : '') + '" d="' + UP + '" fill="none" stroke="' + T.INK + '" stroke-width="1.7" stroke-linejoin="round"/>'; };
    return T.g('th', T.svg(th(b.x + 23, 0) + th(b.x + 75, 1))) + T.g('nv', T.row(b.x + 110, y, 44, 'No vote', 22, { b: 1, c: T.MUT })) + T.g('pf', T.svg(T.box(b.x, y + 70, b.w, 82, 16, '#F6D5CB', 1.2)) + T.t(b.x + 18, y + 82, 'Your bank', 20.5, { c: T.MUT }) + T.t(b.x + 18, y + 110, 'Payment failed', 23, { b: 2, c: T.CLAY }));
  };
  // 100 answers as slips, and below them a ballot box with walls of glass. Its front plate is the dashboard: it knows only what lies in the box
  var PX = 45.2, PY = 22, SLW = 37, SLH = 17, G0 = 96, LID = 342, at = function (i) { return [(i % 10) * PX + 4, G0 + Math.floor(i / 10) * PY]; }, MIDX = 226 - SLW / 2, seat = function (n) { return [42 + (n % 8) * 47.2, 497 - Math.floor(n / 8) * 24]; };      // all of them from the corner of the panel
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y, w = B.w, ly = y + LID, py = y + 526, lay = function (id, i, c, st) { var q = at(i); return '<div class="a" id="' + T.id(id + i) + '" style="inset:0">' + T.svg(slip(x + q[0], y + q[1], c, st)) + '</div>'; };
    var slip = function (X, Y, c, st) { return d.box(X, Y, SLW, SLH, 2, c, 1.1) + d.line('M' + (X + 7) + ' ' + (Y + SLH / 2) + 'h' + (SLW - 14), st, 2.2); };
    var all = '', go = VOTE.concat(BAD); for (var i = 0; i < N; i++) { var q = at(i); all += go.indexOf(i) > -1 ? d.box(x + q[0], y + q[1], SLW, SLH, 2, '#fff', 1, '#B9C7E0') : slip(x + q[0], y + q[1], '#E8EFFA', '#A9BFE4'); }
    var dash = function (id, c, s, col) { return T.g(id, T.svg(d.box(x + 16, py, w - 32, 90, 5, c, 1.4) + (id === 's1' ? T.tick(x + w - 54, py + 45, 19) : '')) + T.t(x + 38, py + 12, 'Your dashboard', 21, { c: T.MUT }) + T.t(x + 38, py + 41, s, 28, { b: 2, c: col })); };
    return T.top('h1', '100', 'answers of your bot') + T.top('h2', '8', 'answers with a vote') + T.top('h3', '', 'What people do next')
      + T.svg(all + d.box(x + 4, ly + 20, w - 8, 268, 5, d.c.blue, 1.7) + d.box(x + 26, ly + 34, w - 52, 142, 3, '#fff', 1.4) + d.line('M' + (x + 38) + ' ' + (ly + 74) + 'V' + (ly + 48) + 'H' + (x + 64), '#C3D1E8', 2.4))
      + go.map(function (i, n) { return T.g('m' + i, lay('p', i, '#E8EFFA', '#A9BFE4') + (n < 8 ? lay('v', i, T.BLUE, '#fff') : lay('b', i, d.c.clay, '#CF8F7C') + lay('c', i, '#D9806A', '#fff'))); }).join('')
      + T.svg(d.box(x - 2, ly, w + 4, 24, 5, d.c.mid, 1.7) + d.box(x + w / 2 - 42, ly - 3, 84, 9, 4.5, T.INK, 0) + d.many(2, function (q) { return d.box(x + 60 + q * (w - 152), ly + 18, 32, 17, 3, T.INK, 0) + d.disc(x + 76 + q * (w - 152), ly + 26, 3, '#fff', 0); }))
      + T.svg(d.box(x + 16, py, w - 32, 90, 5, '#fff', 1.4)) + dash('s1', d.c.green, 'No problems', '#23614A') + dash('s2', '#C6D9F6', '12 bad signals');
  };
  sc = k.scr({ id: 'f1', open: 1, pair: 'cu5-window', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Your bot', sad: [2, '@fails'], three: [4, '@dashboard'], off: [6, '@cure'], cue: { want: ['The true payment day', [1, '@money']], got: ['A wrong date', [2, '@wrong']] }, body: body, panel: panel,
    chat: [{ me: ['When does autopay', 'take the money?'], on: [1, '@asks'] }, { from: 'Your bot', it: ['On the 15th.'], think: [2, '@the'], on: [2, '@wrong'] }] });
  sc.play('th', { in: 1 }, [[3, '@two', {}]]); sc.play('nv', { in: 1 }, [[3, '@touch', {}]]); sc.play('pf', { in: 1 }, [[2, '@payment', {}]]);
  sc.play('s1', { in: 1 }, [[4, '@shows', {}], [6, '@people', { o: 0 }, 160, -1300]]); sc.play('s2', { o: 0 }, [[6, '@people', { o: 1 }, 260, -1440]]);
  sc.play('h1', {}, [[5, '@eight', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@eight', { o: 1 }, 260, -160], [6, '@things', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@things', { o: 1 }, 260, -160]]);
  // a slip goes over the slot of the box and then down to its place
  var drop = function (i, n, b, w, lead) { var q = at(i), e = seat(n), up = { x: MIDX - q[0], y: LID - 24 - q[1] }; sc.play('m' + i, {}, [[b, w, up, 260, lead], [b, w, { x: MIDX - q[0], y: LID + 34 - q[1] }, 110, lead - 260], [b, w, { x: e[0] - q[0], y: e[1] - q[1] }, 220, lead - 370]]); };
  VOTE.forEach(function (i, n) { sc.fade('v' + i, 0, [[5, '@eight', 1, 160, 120 - n * 150]]); drop(i, n, 5, '@eight', -n * 150); });
  // the next customers get the same wrong date: three pale slips. With the second kind of feedback all wrong answers go into the box too
  BAD.forEach(function (i, m) { var n = NEXT.indexOf(i); sc.fade('b' + i, 0, n > -1 ? [[4, '@next', 1, 260, -n * 420]] : []); sc.fade('c' + i, 0, [[6, '@people', 1, 160, 300 - m * 40]]); drop(i, 8 + m, 6, '@people', -160 - m * 110); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['User', 'feedback'], ['Votes, and all the things', 'that people do'], { on: 6, wait: '@cure+700' }, '@things', 104) + t.promise(92, 462, [['Read the signals', '@read'], ['Learn why votes mislead', '@why'], ['Turn a signal into a test', '@turn']], 7) };
  };
})();

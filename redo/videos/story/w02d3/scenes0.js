/* Step 1, the opening in three parts: a customer at a cafe table, the phone with the chat, and behind the scene a real window: its pane is the space that the model can read. The message with the date stands at the top. A long chat fills the space below it,
   each message one line. When it is full, one more message pushes all the others up: the oldest one, with the date, goes out over the top of the window and falls down, and the answer is wrong. At the end the date gets a place that stays. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = 51, NH = 44, NW = 222, FALL = 579, N = 19, P = 16.9, sc;
  // the long chat as lines: at the left a reply of the app, at the right a message of the customer. 19 rows = 38 messages; with the date and with the message that pushes it out, the chat has 40
  var LW = [208, 156, 190, 132, 214, 170], RW = [122, 150, 96, 142, 110];
  // the panel is a real window, seen from the front: frame with a scale, pane, the bar with its latch, and the sill. What does not fit goes out over the top and falls down
  var panel = function (B, T) {
    var d = T.d, x0 = B.x + 38, x1 = B.x + 442, y0 = B.y + 108, y1 = B.y + 524, px = x0 + 16, pw = x1 - x0 - 32, top = y0 + 24, low = y1 - 24 - NH, bar = y0 + 208, s = '', c0 = x1 - 26 - NW;
    var note = function (id, fill, st) { return T.g(id, T.svg(T.box(c0, top, NW, NH, 9, fill, 1.4, st))); };
    for (var i = 0; i < N; i++) s += T.g('r' + i, T.svg(T.box(px + 12, top + H + i * P, LW[i % 6] * .92, 7, 3.5, '#C9D6EC', 0) + T.box(px + pw - 12 - RW[i % 5], top + H + i * P + 4, RW[i % 5], 7, 3.5, '#8FB0E6', 0)));
    return ['1', '5', '13', '40'].map(function (q, i) { return T.top('c' + i, q, i ? 'messages' : 'message'); }).join('') + T.top('h2', '', 'The space is full', T.CLAY) + T.top('h3', '0', 'errors in the log') + T.top('h1', '', 'The context window') + T.top('h4', '', 'The date stays in')
      + T.svg(T.box(x0, y0, x1 - x0, y1 - y0, 8, d.c.mid, 1.8) + T.box(px, y0 + 16, pw, y1 - y0 - 32, 2, '#fff', 1.4) + d.ruler(x0 + 1.5, y0 + 18, y1 - y0 - 36, { up: 1, gap: 9.5, long: 10 })) + s
      + T.bar('one', px + 10, low, 196, NH, 'Which address?', { fill: '#F4F7FC', z: 22, r: 9 }) + T.bar('ask', px + pw - 10 - 332, low, 332, NH, 'When does my refund come?', { fill: T.BLUE, c: '#fff', z: 22, r: 9, sw: 0 })
      + T.svg(T.box(px - 6, bar, pw + 12, 13, 0, d.c.mid, 1.4) + T.box((x0 + x1) / 2 - 22, bar - 6, 44, 7, 2, '#fff', 1.3) + d.disc((x0 + x1) / 2, bar - 2.5, 6, '#fff', 1.3))
      + T.svg(T.box(x0 - 14, y1, x1 - x0 + 24, 36, 3, d.c.blue, 1.5) + T.box(x0 - 6, y1 + 36, x1 - x0 + 8, 7, 2, d.c.mid, 1.4)) + T.row(x0 - 14, y1, 36, 'What the model can read', 21, { w: x1 - x0 + 24, al: 'center', b: 1 })
      + T.g('way', T.svg(d.line('M' + (x0 + 40) + ' ' + (y0 - 7) + 'C' + (x0 + 30) + ' ' + (y0 - 24) + ' ' + (B.x + 13) + ' ' + (y0 - 24) + ' ' + (B.x + 13) + ' ' + (y0 + 20) + 'V' + (y1 + 44), d.c.red, 2.4, '1 7') + d.line('M' + (B.x + 6) + ' ' + (y1 + 38) + 'l7 9 7 -9', d.c.red, 2.4)) + T.row(B.x + NW + 18, FALL + B.y, NH, 'fell out', 22, { c: T.CLAY, b: 1 }))
      + T.g('m0', note('a0', '#C6D9F6') + note('bad', d.c.clay, T.CLAY) + note('good', d.c.green, d.c.ok) + T.row(c0 + 16, top, NH, 'Refund by June 12', 22, { b: 1 }));
  };

  // the grey line in the phone, between the first message and the question
  var body = function (b, T) { var v = b.y + 104, m = b.x + b.w / 2; return T.g('more', T.svg('<path d="M' + b.x + ' ' + (v + 14) + 'h26M' + (b.x + b.w - 26) + ' ' + (v + 14) + 'h26" stroke="#AEBBD2" stroke-width="1.4"/>') + T.row(m - 90, v, 28, '39 more messages', 20.5, { c: T.MUT, w: 180, al: 'center' })); };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu1-cafe', clean: 1, tag: 'Customer', app: 'Support app', sad: [5, '@wrong'], three: [2, '@writes'], off: [6, '@context'], cue: { want: ['By June 12', [5, '@wrong']], got: ['7 to 10 business days', [5, '@seven']] }, panel: panel, body: body,
    chat: [{ me: ['An agent promised', 'a refund by June 12.'], on: [1, '@promised'] }, { me: ['When does', 'my refund come?'], from: '&nbsp;', on: [4, '@when'] }, { from: 'Support app', it: ['7 to 10', 'business days.'], think: [4, '@come'], on: [5, '@seven'] }, { bad: 'Wrong', on: [5, '@wrong'] }] });
  sc.play('more', { o: 0 }, [[3, '@long', { o: 1 }, 320]]);
  // the head: the number of messages in the chat, then what happens
  sc.play('c0', {}, [[2, '@takes', { o: 0 }, 10]]); sc.play('c1', { o: 0 }, [[2, '@takes', { o: 1 }, 10], [2, '@space', { o: 0 }, 10, -200]]); sc.play('c2', { o: 0 }, [[2, '@space', { o: 1 }, 10, -200], [3, '@long', { o: 0 }, 10, -100]]); sc.play('c3', { o: 0 }, [[3, '@long', { o: 1 }, 10, -100], [3, '@full', { o: 0 }, 180, 100]]);
  sc.play('h2', { o: 0 }, [[3, '@full', { o: 1 }, 260, -100], [5, '@no', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[5, '@no', { o: 1 }, 260, -100], [6, '@window', { o: 0 }, 180, 200]]); sc.play('h1', { o: 0 }, [[6, '@window', { o: 1 }], [7, '@keep', { o: 0 }, 180]]); sc.play('h4', { o: 0 }, [[7, '@keep', { o: 1 }, 260, -200]]);
  // the rows: six one by one, the others fast. Each new message at the bottom pushes them one place up; the rows that leave the space go
  for (var i = 0; i < N; i++) sc.play('r' + i, { y: 8, o: 0 }, [i < 6 ? [2, i < 2 ? '@each' : '@takes', { y: 0, o: 1 }, 260, i < 2 ? -i * 380 : -(i - 2) * 320] : [3, '@after', { y: 0, o: 1 }, 200, -(i - 6) * 65], [3, '@falls', { y: -H }, 480], [4, '@refund', i < 3 ? { y: -H - 8, o: 0 } : { y: -2 * H }, i < 3 ? 160 : 480]].concat(i > 2 && i < 6 ? [[7, '@keep', { o: 0 }, 300, 100]] : []));
  sc.play('one', { y: 24, o: 0 }, [[3, '@falls', { y: 0, o: 1 }, 420, -100], [4, '@refund', { y: -H }, 480]]); sc.play('ask', { y: 24, o: 0 }, [[4, '@refund', { y: 0, o: 1 }, 420, -160]]);
  // the date: out at the top, down below the space, and at the end back in its place
  sc.play('m0', {}, [[3, '@falls', { y: -40 }, 340], [3, '@out', { x: -194, y: -40 }, 320, 40], [3, '@out', { x: -194, y: FALL - 132 }, 620, -290], [7, '@keep', { x: 0, y: 0 }, 700, 250]]);
  sc.fade('bad', 0, [[3, '@oldest', 1], [7, '@keep', 0, 400, -500]]); sc.fade('good', 0, [[7, '@facts', 1, 300, 250]]);
  sc.fade('way', 0, [[3, '@out', 1, 300, -900], [7, '@keep', 0, 200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Context', 'window'], ['All the text that a model', 'can read for one answer'], { on: 6, wait: '@context+650' }, '@all', 104) + t.promise(92, 462, [['What fills it', '@fills'], ['What falls out', '@falls'], ['How the facts stay in', '@keep']], 7) };
  };
})();

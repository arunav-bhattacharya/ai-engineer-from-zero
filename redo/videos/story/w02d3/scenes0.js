/* Step 1, the opening in three parts: a customer at a cafe table, the phone with the chat, and behind the scene the space that the model can read. The message with the date stands at the top. A long chat fills the space below it,
   each message one line. When it is full, one more message pushes all the others up: the oldest one, with the date, is pushed out and falls down, and the answer is wrong. At the end the date gets a place that stays. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = 59, N = 19, P = (4 * H - 7) / N, sc;
  // the long chat as lines: at the left a reply of the app, at the right a message of the customer. 19 rows = 38 messages; with the date and with the message that pushes it out, the chat has 40
  var LW = [208, 156, 190, 132, 214, 170], RW = [122, 150, 96, 142, 110];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 178, bar = function (id, v, q, o) { return T.bar(id, x + 8, v, w - 16, H - 7, q, Object.assign({ z: 23 }, o)); }, top = y + 8, low = y + 4 * H + 8, s = '';
    for (var i = 0; i < N; i++) s += T.g('r' + i, T.svg(T.box(x + 14, top + H + i * P, LW[i % 6], 8, 4, '#C6D9F6', 0) + T.box(x + w - 14 - RW[i % 5], top + H + i * P, RW[i % 5], 8, 4, '#8EA3C6', 0)));
    return ['1', '5', '13', '40'].map(function (q, i) { return T.top('c' + i, q, i ? 'messages' : 'message'); }).join('') + T.top('h2', '', 'The space is full', T.CLAY) + T.top('h3', '0', 'errors in the log') + T.top('h1', '', 'The context window') + T.top('h4', '', 'The date stays in')
      + T.g('lab', T.t(x + 8, B.y + 132, 'What the model can read', 22, { c: T.MUT }))
      + T.svg(T.box(x, y, w, 5 * H + 9, 16, '#F3F6FB', 2.2, T.BLUE)) + s + bar('one', low, 'Which address?', { fill: '#FFFFFF' }) + bar('ask', low, 'When does my refund come?', { fill: '#C6D9F6' })
      + T.g('m0', bar('a0', top, '', { fill: '#C6D9F6' }) + bar('bad', top, '', { fill: '#F6D5CB' }) + bar('good', top, '', { fill: '#CFE8DF' }) + T.row(x + 28, top, H - 7, 'Refund by June 12', 23, { b: 1 }) + T.g('fo', T.row(x + w - 160, top, H - 7, 'fell out', 20.5, { c: T.CLAY, b: 1, w: 132, al: 'right' })))
      + T.bar('an', x + 8, B.y + 562, w - 16, 52, 'Answer: 7 to 10 business days', { fill: '#F6D5CB', z: 22.5 }) + T.bar('ok', x + 8, B.y + 507, w - 16, 52, 'Answer: by June 12', { fill: '#CFE8DF', z: 22.5 });
  };
  // the grey line in the phone, between the first message and the question
  var body = function (b, T) { var v = b.y + 104, m = b.x + b.w / 2; return T.g('more', T.svg('<path d="M' + b.x + ' ' + (v + 14) + 'h26M' + (b.x + b.w - 26) + ' ' + (v + 14) + 'h26" stroke="#AEBBD2" stroke-width="1.4"/>') + T.row(m - 90, v, 28, '39 more messages', 20.5, { c: T.MUT, w: 180, al: 'center' })); };
  sc = k.scr({ id: 'c1', pair: 'cu1-cafe', clean: 1, tag: 'Customer', app: 'Support app', sad: [5, '@wrong'], three: [2, '@writes'], off: [6, '@context'], panel: panel, body: body,
    chat: [{ me: ['An agent promised', 'a refund by June 12.'], on: [1, '@promised'] }, { me: ['When does', 'my refund come?'], from: '&nbsp;', on: [4, '@when'] }, { from: 'Support app', it: ['7 to 10', 'business days.'], think: [4, '@come'], on: [5, '@seven'] }, { bad: 'Wrong', on: [5, '@wrong'] }] });
  sc.play('more', { o: 0 }, [[3, '@long', { o: 1 }, 320]]);
  // the head: the number of messages in the chat, then what happens
  sc.play('c0', {}, [[2, '@takes', { o: 0 }, 10]]); sc.play('c1', { o: 0 }, [[2, '@takes', { o: 1 }, 10], [2, '@space', { o: 0 }, 10, -200]]); sc.play('c2', { o: 0 }, [[2, '@space', { o: 1 }, 10, -200], [3, '@long', { o: 0 }, 10, -100]]); sc.play('c3', { o: 0 }, [[3, '@long', { o: 1 }, 10, -100], [3, '@full', { o: 0 }, 180, 100]]);
  sc.play('h2', { o: 0 }, [[3, '@full', { o: 1 }, 260, -100], [5, '@no', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[5, '@no', { o: 1 }, 260, -100], [6, '@window', { o: 0 }, 180, 200]]); sc.play('h1', { o: 0 }, [[6, '@window', { o: 1 }], [7, '@keep', { o: 0 }, 180]]); sc.play('h4', { o: 0 }, [[7, '@keep', { o: 1 }, 260, -200]]);
  sc.play('lab', {}, [[3, '@oldest', { o: 0 }, 200], [4, '@now', { o: 1 }, 300]]);
  // the rows: six one by one, the others fast. Each new message at the bottom pushes them one place up; the rows that leave the space go
  for (var i = 0; i < N; i++) sc.play('r' + i, { y: 8, o: 0 }, [i < 6 ? [2, i < 2 ? '@each' : '@takes', { y: 0, o: 1 }, 260, i < 2 ? -i * 380 : -(i - 2) * 320] : [3, '@after', { y: 0, o: 1 }, 200, -(i - 6) * 65], [3, '@falls', { y: -H }, 480], [4, '@refund', i < 5 ? { y: -H - 8, o: 0 } : { y: -2 * H }, i < 5 ? 160 : 480]].concat(i > 4 && i < 10 ? [[7, '@keep', { o: 0 }, 300, 100]] : []));
  sc.play('one', { y: 24, o: 0 }, [[3, '@falls', { y: 0, o: 1 }, 420, -100], [4, '@refund', { y: -H }, 480]]); sc.play('ask', { y: 24, o: 0 }, [[4, '@refund', { y: 0, o: 1 }, 420, -160]]);
  // the date: out at the top, down below the space, and at the end back in its place
  sc.play('m0', {}, [[3, '@falls', { y: -H - 15 }, 400], [3, '@out', { y: 4 * H + 78 }, 700, -260], [7, '@keep', { y: 0 }, 900]]);
  sc.fade('bad', 0, [[3, '@oldest', 1], [7, '@keep', 0, 400, -500]]); sc.fade('good', 0, [[7, '@facts', 1, 400, 200]]);
  sc.fade('fo', 0, [[3, '@out', 1, 300, -900], [7, '@keep', 0, 200]]); sc.play('ok', { in: 1 }, [[7, '@facts', {}, 320, -500]]);
  sc.play('an', { in: 1 }, [[5, '@seven', {}], [7, '@keep', { o: 0 }]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Context', 'window'], ['All the text that a model', 'can read for one answer'], { on: 6, wait: '@context+650' }, '@all', 104) + t.promise(92, 462, [['What fills it', '@fills'], ['What falls out', '@falls'], ['How the facts stay in', '@keep']], 7) };
  };
})();

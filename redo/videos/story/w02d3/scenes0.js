/* Step 1, the opening in three parts: a customer at a cafe table, the phone with the chat, and behind the scene the space that the model can read. Each new message takes a place at the bottom and pushes the others up.
   The oldest one, with the date, is pushed out and falls down: the answer is wrong. At the end the date gets a place that stays. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = 59, sc;
  // the messages in their order, and the moment at which each one comes in at the bottom
  var MSG = ['Refund by June 12', 'Thanks, I see it', 'Is my card safe?', 'Yes, it is safe', 'My address is new', 'Which address?', 'When does my refund come?'];
  var AT = [null, [2, '@each'], [2, '@takes'], [2, '@space', -150], [2, '@read'], [3, '@space'], [4, '@refund']];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 178;
    return T.top('h1', '', 'What the model can read') + T.top('h2', '', 'The space is full') + T.top('h3', '0', 'errors in the log') + T.top('h4', '', 'The date stays in')
      + T.svg(T.box(x, y, w, 5 * H + 9, 16, '#F3F6FB', 2.2, T.BLUE))
      + [1, 2, 3, 4, 5, 6, 0].map(function (i) { var q = MSG[i]; return T.g('m' + i, T.bar('a' + i, x + 8, y + 4 * H + 8, w - 16, H - 7, '', { fill: i ? i === 6 ? '#C6D9F6' : '#FFFFFF' : '#C6D9F6' }) + (i ? '' : T.bar('bad', x + 8, y + 4 * H + 8, w - 16, H - 7, '', { fill: '#F6D5CB' }) + T.bar('good', x + 8, y + 4 * H + 8, w - 16, H - 7, '', { fill: '#CFE8DF' })) + T.row(x + 28, y + 4 * H + 8, H - 7, q, 23, { b: i ? 0 : 1 }) + (i ? '' : T.g('fo', T.row(x + w - 160, y + 4 * H + 8, H - 7, 'fell out', 20.5, { c: T.CLAY, b: 1, w: 132, al: 'right' })))); }).join('')
      + T.bar('an', x + 8, B.y + 562, w - 16, 52, 'Answer: 7 to 10 business days', { fill: '#F6D5CB', z: 22.5 }) + T.bar('ok', x + 8, B.y + 507, w - 16, 52, 'Answer: by June 12', { fill: '#CFE8DF', z: 22.5 });
  };
  sc = k.scr({ id: 'c1', pair: 'cu1-cafe', clean: 1, tag: 'Customer', app: 'Support app', sad: [5, '@wrong'], three: [2, '@writes'], off: [6, '@context'], panel: panel,
    chat: [{ me: ['An agent promised', 'my refund by', 'June 12.'], on: [1, '@promised'] }, { me: ['When does', 'my refund come?'], on: [4, '@when'] }, { from: 'Support app', it: ['7 to 10', 'business days.'], think: [4, '@come'], on: [5, '@seven'] }, { bad: 'Wrong', on: [5, '@wrong'] }] });
  // the place of message i after its own moment: one place up for each later message
  MSG.forEach(function (q, i) {
    var keys = i ? [[AT[i][0], AT[i][1], { y: 0, o: 1 }, 420, (AT[i][2] || 0) - 160]] : [], up = 0;
    for (var j = i + 1; j < MSG.length; j++) { up++; if (!i && j === 6) break; keys.push([AT[j][0], AT[j][1], { y: -up * H - (up === 5 ? 9 : 0) }, 480, AT[j][2] || 0]); }
    if (i === 1) keys[keys.length - 1][2].o = 0;
    if (!i) keys.push([3, '@falls', { y: -5 * H - 15 }, 180, 60], [3, '@out', { y: 78, x: 0 }, 700, 120], [7, '@keep', { x: 0, y: -4 * H }, 900, 0]);
    if (i === 2) keys.push([7, '@keep', { o: 0 }, 300, 100]);
    sc.play('m' + i, i ? { y: 24, o: 0 } : {}, keys);
  });
  sc.fade('bad', 0, [[3, '@oldest', 1], [7, '@keep', 0, 400, -500]]); sc.fade('good', 0, [[7, '@facts', 1, 400, 200]]);
  sc.fade('fo', 0, [[3, '@out', 1, 300, -500], [7, '@keep', 0, 200]]); sc.play('ok', { in: 1 }, [[7, '@facts', {}, 320, -500]]);
  sc.play('an', { in: 1 }, [[5, '@seven', {}], [7, '@keep', { o: 0 }]]);
  sc.play('h1', {}, [[3, '@full', { o: 0 }, 180, 100], [6, '@window', { o: 1 }], [7, '@keep', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[3, '@full', { o: 1 }, 260, -100], [5, '@no', { o: 0 }, 180, 100]]);
  sc.play('h3', { o: 0 }, [[5, '@no', { o: 1 }, 260, -100], [6, '@window', { o: 0 }, 180, 200]]); sc.play('h4', { o: 0 }, [[7, '@keep', { o: 1 }, 260, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Context', 'window'], ['All the text that a model', 'can read for one answer'], { on: 6, wait: '@context+650' }, '@all', 104) + t.promise(92, 462, [['What fills it', '@fills'], ['What falls out', '@falls'], ['How the facts stay in', '@keep']], 7) };
  };
})();

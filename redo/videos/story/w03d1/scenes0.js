/* Step 1, the opening in three parts: a customer in his armchair, the phone with an empty reminder, and behind the scene the space of the reply. The model fills it with notes to itself, line after line, up to the limit.
   The answer comes last and does not fit. At the end the notes are short, and the answer has its place. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = 62, sc, NOTES = ['What is the task?', 'A short reminder', 'Which bill? Water', 'Which day? March 17', 'How friendly?', 'Let me check ...'];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 128;
    return T.top('h1', '', 'What the model writes') + T.top('h2', '', 'Notes to itself') + T.top('h3', '', 'Room for the answer')
      + T.svg(T.box(x, y, w, 6 * H + 6, 16, '#FFFFFF', 1.6)) + NOTES.map(function (q, i) { return T.bar('n' + i, x + 8, y + 7 + i * H, w - 16, H - 8, q, { fill: '#DCE5F2', z: 23, right: 'note', rc: T.MUT, rb: 0 }); }).join('')
      + ['Stop reason: finished', 'Tokens: what it costs', 'Model: who wrote it'].map(function (q, i) { return T.bar('r' + i, x + 8, y + 7 + (3 + i) * H, w - 16, H - 8, q, { fill: '#C6D9F6', z: 23 }); }).join('') + T.bar('ok', x + 8, y + 6 * H + 58, w - 16, H - 8, 'The reminder has its text', { fill: '#CFE8DF', z: 23 })
      + T.g('li', T.svg(T.box(x, y + 6 * H + 14, w, 34, 9, T.BLUE, 0)) + T.row(x + 26, y + 6 * H + 14, 34, 'Limit: the model stops here', 21, { c: '#fff', b: 1 }))
      + T.g('an', T.bar('a0', x + 8, y + 6 * H + 58, w - 16, H - 8, '', { fill: '#C6D9F6' }) + T.bar('a1', x + 8, y + 6 * H + 58, w - 16, H - 8, '', { fill: '#F6D5CB' }) + T.bar('a2', x + 8, y + 6 * H + 58, w - 16, H - 8, '', { fill: '#CFE8DF' }) + T.row(x + 26, y + 6 * H + 58, H - 8, 'Pay $58 by March 17', 23, { b: 1 }) + '<div class="a" id="' + T.id('ns') + '" style="inset:0">' + T.row(x + w - 146, y + 6 * H + 58, H - 8, 'not sent', 20.5, { c: T.CLAY, b: 1, w: 120, al: 'right' }) + '</div>');
  };
  sc = k.scr({ id: 'a1', pair: 'cu2-lamp', clean: 1, tag: 'Customer', app: 'Bill app', sad: [3, '@empty'], three: [3, '@app'], off: [5, '@call'], panel: panel,
    chat: [{ from: 'Bill app', it: ['Your water bill', 'is here.'], on: [1, '@app'] }, { from: 'Reminder', it: ['<span style="display:inline-block;width:120px">&nbsp;</span>'], think: [1, '@reminder'], on: [3, '@opens'] }, { bad: 'Empty', on: [3, '@empty'] }] });
  // four notes stand there when the panel comes, two more fill the space
  NOTES.forEach(function (q, i) { sc.play('n' + i, i < 4 ? {} : { in: 1 }, (i < 4 ? [] : [[4, i < 5 ? '@space' : '@notes', {}]]).concat(i > 1 ? [[6, '@repair', { x: 0, o: 0 }, 260, (i - 5) * 90]] : [])); });
  sc.play('li', { o: 0 }, [[4, '@limit', { o: 1 }, 320, 120]]);
  sc.play('an', { in: 1 }, [[4, '@stopped', {}, 320, -200], [6, '@empty', { y: -4 * H - 51 }, 800, 100]]);
  sc.fade('a1', 0, [[4, '@before', 1], [6, '@empty', 0, 300]]); sc.fade('ns', 0, [[4, '@before', 1, 300, -150], [6, '@empty', 0, 200, 100]]); sc.fade('a2', 0, [[6, '@answer', 1]]);
  sc.play('r0', { in: 1 }, [[6, '@answer', {}, 320, -250]]); sc.play('r1', { in: 1 }, [[6, '@answer', {}, 320, -430]]); sc.play('r2', { in: 1 }, [[6, '@answer', {}, 320, -610]]); sc.play('ok', { in: 1 }, [[6, '@answer', {}, 320, -100]]);
  sc.play('h1', {}, [[4, '@notes', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@notes', { o: 1 }, 260, -100], [6, '@repair', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[6, '@repair', { o: 1 }, 260, -100]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['API call'], ['One request from your code,', 'one reply from the model'], { on: 5, wait: '@call+650' }, '@one', 104) + t.promise(92, 400, [['Send one call', '@send'], ['Read each part of the reply', '@read'], ['Repair an empty answer', '@repair']], 6) };
  };
})();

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
  // the bill in the app. Then the notification comes from the top, a tap opens it, and the page of the reminder has a title and no text
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, nt = b.y - 83;
    return T.g('p1', T.sum('bs', x, y, w, 'Water bill', '$58.00') + T.line('b1', x, y + 110, w, 'Due', 'March 17') + T.line('b2', x, y + 166, w, 'Reminder', '') + T.g('on', T.row(x + w - 114, y + 166, 46, 'On', 21, { b: 2, w: 100, al: 'right' })) + T.btn('bp', x, y + 230, w, 'Pay $58.00') + T.g('cm', T.row(x + 2, y + 304, 32, 'Your reminder is coming', 21, { c: T.MUT }) + T.load('ld', x, y + 342, w, 0)))
      + T.g('p2', T.t(x + 2, y, 'Reminder', 28, { b: 2 }) + T.t(x + 2, y + 38, 'Water bill', 21, { c: T.MUT }) + T.svg(T.box(x, y + 78, w, 250, 14, '#F3F6FB', 1.3, '#A9B9D6'))) + T.g('em', T.svg(T.cross(x + 14, y + 358, 13)) + T.row(x + 38, y + 344, 28, 'Empty', 22.5, { c: T.CLAY, b: 2 }))
      + T.g('nt', T.svg(T.box(x - 10, nt, w + 20, 80, 20, '#FFFFFF', 1.6, '#7F93B8') + '<circle cx="' + (x + 20) + '" cy="' + (nt + 40) + '" r="19" fill="#DCE7F8" stroke="' + T.INK + '" stroke-width="1.3"/><path d="M' + (x + 12) + ' ' + (nt + 30) + 'h16v20l-4-3-4 3-4-3-4 3zM' + (x + 16) + ' ' + (nt + 37) + 'h8M' + (x + 16) + ' ' + (nt + 42) + 'h8" fill="#fff" stroke="' + T.INK + '" stroke-width="1.3" stroke-linejoin="round"/>') + T.t(x + 52, nt + 11, 'Bill app', 20.5, { c: T.MUT }) + T.t(x + 52, nt + 39, 'Reminder', 22, { b: 2 })) + T.tap('tp', x + w - 26, nt + 42) + T.tap('t0', x + w - 60, y + 189);
  };
  sc = k.scr({ id: 'a1', pair: 'cu2-lamp', clean: 1, tag: 'Customer', app: 'Bill app', sad: [3, '@empty'], three: [3, '@app'], off: [5, '@call'], panel: panel, field: false, ray: [1, '@app'], big: { x: 0 }, body: body });
  sc.play('on', { x: 10, o: 0 }, [[1, '@reminder', { x: 0, o: 1 }, 260, -160]]); sc.play('t0', { s: 1.6, o: 0 }, [[1, '@reminder', { s: 1, o: 1 }, 200, 180], [1, '@reminder', { s: 1.5, o: 0 }, 240, -120]]);
  sc.play('cm', { in: 1 }, [[2, '@model', {}, 320, 100]]); sc.play('ldb', {}, [[2, '@works', { x: 226 }, 3400, 0]]);
  sc.play('nt', { y: -26, o: 0 }, [[3, '@your', { y: -26, o: 1 }, 40, 200], [3, '@your', { y: 0 }, 340, 160], [3, '@reminder', { o: 0 }, 40, 100]]); sc.play('tp', { s: 1.6, o: 0 }, [[3, '@opens', { s: 1, o: 1 }, 220, 160], [3, '@opens', { s: 1.5, o: 0 }, 260, -240]]);
  sc.play('p1', {}, [[3, '@reminder', { o: 0 }, 180, 100]]); sc.play('p2', { o: 0 }, [[3, '@reminder', { o: 1 }, 260, -80]]); sc.play('em', { in: 1 }, [[3, '@empty', {}, 300]]);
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

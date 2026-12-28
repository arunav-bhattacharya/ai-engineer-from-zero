/* Step 1, the opening in three parts: a customer in his armchair, the phone with an empty reminder, and behind the scene a measuring jug, the space of the reply. The model fills it with notes to itself, layer after layer, up to the mark of the limit.
   The answer comes last and does not fit in. At the end the notes are off (the repair of step 12), and the answer has its place. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = 62, sc, NOTES = ['What is the task?', 'A short reminder', 'Which bill? Water', 'Which day? March 17', 'How friendly?', 'Let me check ...'];
  // the panel is a measuring jug: the notes lie in it as layers up to the mark of the limit, and the answer hangs above it, with no room left
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, y = B.y, a = x + 28, z = x + 376, w = z - a, bot = y + 616, top = y + 174, lim = bot - 6 * H - 5;
    var layer = function (id, v, fill) { return T.g(id, T.svg(d.box(a, v, w, H, 0, fill, 0) + d.line('M' + a + ' ' + v + 'H' + z, 0, 1.2))); }, Y = function (i) { return bot - (i + 1) * H; }, ay = y + 90;
    var jug = d.line('M' + (a - 20) + ' ' + top + 'C' + (a - 6) + ' ' + (top + 4) + ' ' + a + ' ' + (top + 14) + ' ' + a + ' ' + (top + 34) + 'V' + bot + 'H' + z + 'V' + top + 'H' + (a - 20), 0, 2.2) + d.box(a - 5, bot, w + 10, 14, 4, C.mid, 1.8);
    var hand = d.shape('M' + z + ' ' + (top + 44) + 'h34a36 36 0 0 1 36 36V' + (top + 280) + 'a36 36 0 0 1 -36 36h-34v-24h28a18 18 0 0 0 18 -18V' + (top + 86) + 'a18 18 0 0 0 -18 -18h-28Z', C.blue, 1.8);
    return T.top('h1', '', 'What the model writes') + T.top('h2', '', 'Notes to itself') + T.top('h3', '', 'Room for the answer')
      + T.svg(d.shape('M' + (a - 20) + ' ' + top + 'C' + (a - 6) + ' ' + (top + 4) + ' ' + a + ' ' + (top + 14) + ' ' + a + ' ' + (top + 34) + 'V' + bot + 'H' + z + 'V' + top + 'Z', '#fff', 0))
      + NOTES.map(function (q, i) { return T.g('n' + i, layer('nl' + i, Y(i), i % 2 ? C.blue : '#C6D9F6') + T.row(a + 28, Y(i), H, q, 23)); }).join('')
      + T.g('ok', T.svg(T.tick(a + 14, ay + H / 2, 13)) + T.row(a + 40, ay, H, 'The reminder has its text', 23, { b: 1, c: '#23614A' }))
      + T.g('an', layer('a0', ay, '#C6D9F6') + layer('a1', ay, C.clay) + layer('a2', ay, C.green) + T.g('ab', T.svg(d.line('M' + a + ' ' + ay + 'V' + (ay + H) + 'H' + z + 'V' + ay, 0, 1.2))) + T.row(a + 28, ay, H, 'Pay $58 by March 17', 23, { b: 1 }) + '<div class="a" id="' + T.id('ns') + '" style="inset:0">' + T.row(z - 107, ay, H, 'no room', 20.5, { c: T.CLAY, b: 1, w: 100, al: 'right' }) + '</div>')
      + T.g('li', T.svg(d.line('M' + a + ' ' + lim + 'H' + z, T.BLUE, 4)) + T.row(a + 28, lim - 36, 34, 'Limit: the model stops here', 21, { c: T.BLUE, b: 1 }))
      + T.g('lab', T.svg(d.box(a + 28, lim + 28, w - 56, 126, 6, '#fff', 1.3)))
      + ['Stop reason: finished', 'Tokens: what it costs', 'Model: who wrote it'].map(function (q, i) { return T.g('r' + i, T.row(a + 48, lim + 37 + i * 36, 36, q, 21.5)); }).join('')
      + T.svg(d.ruler(a, lim + 5, bot - lim - 5, { up: 1, gap: H / 5 }) + jug + hand);
  };
  // the bill in the app. Then the notification comes from the top, a tap opens it, and the page of the reminder has a title and no text
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, nt = b.y - 83;
    return T.g('p1', T.sum('bs', x, y, w, 'Water bill', '$58.00') + T.line('b1', x, y + 110, w, 'Due', 'March 17') + T.line('b2', x, y + 166, w, 'Reminder', '') + T.g('on', T.row(x + w - 114, y + 166, 46, 'On', 21, { b: 2, w: 100, al: 'right' })) + T.btn('bp', x, y + 230, w, 'Pay $58.00') + T.g('cm', T.row(x + 2, y + 304, 32, 'Your reminder is coming', 21, { c: T.MUT }) + T.load('ld', x, y + 342, w, 0)))
      + T.g('p2', T.t(x + 2, y, 'Reminder', 28, { b: 2 }) + T.t(x + 2, y + 38, 'Water bill', 21, { c: T.MUT }) + T.svg(T.box(x, y + 78, w, 250, 14, '#F3F6FB', 1.3, '#A9B9D6'))) + T.g('em', T.svg(T.cross(x + 14, y + 358, 13)) + T.row(x + 38, y + 344, 28, 'Empty', 22.5, { c: T.CLAY, b: 2 })) + T.g('ne', T.row(x + 38, y + 378, 28, 'No error message', 21, { c: T.MUT }))
      + T.g('nt', T.svg(T.box(x - 10, nt, w + 20, 80, 20, '#FFFFFF', 1.6, '#7F93B8') + '<circle cx="' + (x + 20) + '" cy="' + (nt + 40) + '" r="19" fill="#DCE7F8" stroke="' + T.INK + '" stroke-width="1.3"/><path d="M' + (x + 12) + ' ' + (nt + 30) + 'h16v20l-4-3-4 3-4-3-4 3zM' + (x + 16) + ' ' + (nt + 37) + 'h8M' + (x + 16) + ' ' + (nt + 42) + 'h8" fill="#fff" stroke="' + T.INK + '" stroke-width="1.3" stroke-linejoin="round"/>') + T.t(x + 52, nt + 11, 'Bill app', 20.5, { c: T.MUT }) + T.t(x + 52, nt + 39, 'Reminder', 22, { b: 2 })) + T.tap('tp', x + w - 26, nt + 42) + T.tap('t0', x + w - 60, y + 189);
  };
  sc = k.scr({ open: 1, id: 'a1', pair: 'cu2-lamp', clean: 1, tag: 'Customer', app: 'Bill app', sad: [3, '@empty'], three: [2, '@model'], off: [5, '@call'], cue: { want: ['A short reminder', [1, '@reminder']], got: ['An empty page', [3, '@empty']] }, panel: panel, field: false, ray: [1, '@app'], big: { x: 0 }, body: body });
  sc.play('on', { x: 10, o: 0 }, [[1, '@reminder', { x: 0, o: 1 }, 260, -160]]); sc.play('t0', { s: 1.6, o: 0 }, [[1, '@reminder', { s: 1, o: 1 }, 200, 180], [1, '@reminder', { s: 1.5, o: 0 }, 240, -120]]);
  sc.play('cm', { in: 1 }, [[2, '@model', {}, 320, 100]]); sc.play('ldb', {}, [[2, '@works', { x: 226 }, 3400, 0]]);
  sc.play('nt', { y: -26, o: 0 }, [[3, '@your', { y: -26, o: 1 }, 40, 200], [3, '@your', { y: 0 }, 340, 160], [3, '@reminder', { o: 0 }, 40, 100]]); sc.play('tp', { s: 1.6, o: 0 }, [[3, '@opens', { s: 1, o: 1 }, 220, 160], [3, '@opens', { s: 1.5, o: 0 }, 260, -240]]);
  sc.play('p1', {}, [[3, '@reminder', { o: 0 }, 180, 100]]); sc.play('p2', { o: 0 }, [[3, '@reminder', { o: 1 }, 260, -80]]); sc.play('em', { in: 1 }, [[3, '@empty', {}, 300]]); sc.play('ne', { in: 1 }, [[3, '@no', {}, 300, 680]]);
  // four notes come while the model writes, two more fill the space. The repair turns all notes off, as in step 12
  NOTES.forEach(function (q, i) { sc.play('n' + i, { in: 1 }, [i < 4 ? [2, '@writes', {}, 320, (3 - i) * 330 - 60] : [4, i < 5 ? '@space' : '@notes', {}], [6, '@repair', { x: 0, o: 0 }, 260, (i - 5) * 90]]); });
  sc.play('li', { o: 0 }, [[4, '@limit', { o: 1 }, 320, 120]]);
  sc.play('an', { in: 1 }, [[4, '@stopped', {}, 320, -200], [6, '@empty', { y: 526 - H }, 800, 100]]);
  sc.fade('a1', 0, [[4, '@before', 1], [5, '@call', 0, 300]]); sc.fade('ns', 0, [[4, '@before', 1, 300, -150], [5, '@call', 0, 200]]); sc.fade('a2', 0, [[6, '@answer', 1]]);
  sc.play('lab', { o: 0 }, [[6, '@answer', { o: 1 }, 260, -200]]); sc.play('r0', { in: 1 }, [[6, '@answer', {}, 320, -250]]); sc.play('r1', { in: 1 }, [[6, '@answer', {}, 320, -430]]); sc.play('r2', { in: 1 }, [[6, '@answer', {}, 320, -610]]); sc.play('ok', { in: 1 }, [[6, '@answer', {}, 320, -100]]);
  sc.play('h1', {}, [[4, '@notes', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@notes', { o: 1 }, 260, -100], [6, '@repair', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[6, '@repair', { o: 1 }, 260, -100]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['API call'], ['One request from your code,', 'one reply from the model'], { on: 5, wait: '@call+650' }, '@one', 104) + t.promise(92, 400, [['Send one call', '@send'], ['Read each part of the reply', '@read'], ['Repair an empty answer', '@repair']], 6) };
  };
})();

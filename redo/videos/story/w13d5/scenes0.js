/* Step 1, the opening in three parts: a manager in a hotel room, the video call on the phone with the shared app of the developer, and behind the scene a stage with a closed curtain: the demo. Three scenes stand behind it. The first scene does not start, the two minutes go, and the curtain stays closed.
   At the title the curtain opens, each scene gets its moment, and a strip of film, the recording, lies ready below the stage. */
(function () {
  var k = KIT, S = k.S, t = k.studio, SC = [['One good run', 'At 10 seconds'], ['A safe no', 'At 1 minute'], ['The numbers', 'The last 20 seconds']], sc;
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 90, w = B.w, ox = x + 22, ow = w - 44, oy = y + 22, fl = y + 392, half = ow / 2, rw = 312, rx = x + (w - rw) / 2, STEP = 98, H = 84, ry = function (i) { return y + 84 + i * STEP; }, py = B.y + 520, ph = 112;
    // one half of the curtain with its folds, and the short one on top
    var cur = function (id, X, o) { return T.g(id, T.svg(T.box(X, oy, half, fl - oy, 0, '#A9C1EA', 1.6) + d.many(8, function (q) { return d.line('M' + (X + (q + 1) * half / 9) + ' ' + oy + 'V' + (fl - (q % 2 ? 0 : 9)), q % 2 ? '#7F9FD3' : '#5F83C2', 1.5); })), o, oy); };
    var n = 8, sw = ow / n, val = 'M' + ox + ' ' + oy + 'V' + (oy + 32) + d.many(n, function () { return 'a' + sw / 2 + ' 15 0 0 0 ' + sw + ' 0'; }) + 'V' + oy + 'Z';
    var num = function (i, f, c) { return T.svg(d.disc(rx + 38, ry(i) + H / 2, 21, f, 1.3)) + T.row(rx + 15, ry(i) + H / 2 - 23, 46, i + 1, 24, { w: 46, al: 'center', b: 2, c: c }); };
    var card = function (id, i, f, more, sign) { return T.g(id, T.svg(T.box(rx, ry(i), rw, H, 3, f, 1.5) + (sign ? T[sign](rx + rw - 32, ry(i) + (more ? 27 : H / 2), 15) : '')) + num(i, '#fff') + (more ? T.t(rx + 76, ry(i) + 11, SC[i][0], 26, { b: 2 }) + T.t(rx + 76, ry(i) + 45, more, 22, { c: '#23614A' }) : T.row(rx + 76, ry(i), H, SC[i][0], 26, { b: 2 })), rx + rw / 2, ry(i) + H / 2); };
    var holes = function (Y) { return d.many(20, function (q) { return T.box(x + 13 + q * 21.8, Y, 11, 9, 2, '#fff', 1); }); };
    return T.top('h0', '', 'Three scenes to show') + ['1', '2'].map(function (n) { return T.top('n' + n, n, n === '1' ? 'minute is gone' : 'minutes are gone', T.CLAY); }).join('') + T.top('h1', '0', 'scenes seen', T.CLAY) + T.top('h2', '', 'A plan for the demo')
      + T.svg(T.box(x, y, w, 414, 8, d.c.blue, 1.8) + T.box(ox, oy, ow, fl - oy, 0, d.c.pale, 1.5)) + SC.map(function (q, i) { return card('c' + i, i, '#FFFFFF') + card('g' + i, i, '#CFE8DF', q[1], 'tick'); }).join('')
      + cur('cl', ox, ox) + cur('cr', ox + half, ox + ow) + SC.map(function (q, i) { return card('a' + i, i, '#FFFFFF') + card('b' + i, i, '#F6D5CB', '', 'cross'); }).join('')
      // the short curtain, and the front of the stage with its lamps
      + T.svg(d.shape(val, T.BLUE, 1.6) + d.many(n - 1, function (q) { return d.line('M' + (ox + (q + 1) * sw) + ' ' + (oy + 1) + 'V' + (oy + 30), '#9DB8E6', 1.4); }) + T.box(x - 4, fl - 2, w + 8, 24, 3, d.c.mid, 1.8) + d.many(9, function (q) { return d.disc(x + 34 + q * (w - 68) / 8, fl + 10, 5.5, '#fff', 1.3); }))
      + T.g('p0', T.svg(T.dash(x, py, w, ph, 4)) + T.row(x + 14, py, ph, 'No second plan', 24, { w: w - 28, al: 'center', c: T.MUT }))
      + T.g('p1', T.svg(T.box(x, py, w, ph, 4, d.c.mid, 1.8) + holes(py + 6) + holes(py + ph - 15) + T.box(x + 12, py + 22, w - 24, ph - 44, 2, '#fff', 1.3) + d.disc(x + 58, py + ph / 2, 23, T.BLUE, 0) + '<path d="M' + (x + 51) + ' ' + (py + ph / 2 - 12) + 'l18 12l-18 12z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>') + T.t(x + 100, py + 25, 'If it breaks', 24, { b: 2 }) + T.t(x + 100, py + 56, 'Play the recording', 22, { c: T.MUT }), x + w / 2, py + ph / 2);
  };
  // the call: the two people, and the shared window of the app. The ring turns and turns, and no answer comes
  var body = function (b, T) {
    var x = b.x - 4, w = b.w + 8, y = b.y + 122, h = b.y + b.h - y, cx = x + w / 2, ry = y + 176, st = function (id, s, c) { return T.g(id, T.t(x, y + 230, s, 23, { b: 1, c: c, w: w, al: 'center' })); };
    return T.call(b, 'Live demo', '00:10', { at: ['00:10', '01:00', '02:00'] }) + T.video({ x: x, y: b.y + 6, w: w }, ['Zoe', 'Kate'], ['Developer', 'Manager'], { talk: 1 })
      + T.win('sh', x, y, w, h, 'Bill helper', {}, T.g('hi', T.t(x + 16, y + 60, 'Hello.', 26, { b: 2 }) + T.t(x + 16, y + 98, 'Ask me about', 23) + T.t(x + 16, y + 128, 'your bill.', 23)) + T.g('qu', T.svg(T.box(x + 12, y + 50, w - 24, 78, 12, '#C6D9F6', 1.2)) + T.t(x + 28, y + 59, 'How much is', 23, { b: 1 }) + T.t(x + 28, y + 89, 'the late fee?', 23, { b: 1 }))
        + T.g('ri', T.svg('<circle cx="' + cx + '" cy="' + ry + '" r="28" fill="none" stroke="#DCE5F2" stroke-width="8"/>') + T.g('ra', T.svg('<path d="M' + cx + ' ' + (ry - 28) + 'a28 28 0 0 1 28 28" fill="none" stroke="' + T.BLUE + '" stroke-width="8" stroke-linecap="round"/>'), cx, ry)) + st('s0', 'It thinks ...', T.MUT) + st('s1', 'No answer yet', T.CLAY) + st('s2', 'It starts again', T.MUT) + st('s3', 'Still no answer', T.CLAY))
      + T.g('en', T.svg(T.box(x, y, w, h, 13, '#DCE5F2', 1.4) + T.cross(cx, y + 110, 28)) + T.t(x, y + 158, 'The call is over', 25, { b: 1, w: w, al: 'center' }) + T.t(x, y + 196, 'You saw nothing', 22, { c: T.CLAY, b: 1, w: w, al: 'center' }), cx, y + h / 2);
  };
  sc = k.scr({ id: 'd1', open: 1, pair: 'kate-phone', clean: 1, tag: 'Kate, manager', field: false, sad: [2, '@no'], three: [3, '@start'], off: [6, '@demo'], cue: { want: ['The app answers', [2, '@question']], got: ['No answer, live', [2, '@no']] }, ray: [1, '@manager'], body: body, panel: panel });
  [['ct0', null, [3, '@search']], ['ct1', [3, '@search'], [3, '@minutes']], ['ct2', [3, '@minutes'], [4, '@next']], ['ckx', [4, '@next'], null]].forEach(function (q) { sc.play(q[0], q[1] ? { o: 0 } : {}, (q[1] ? [[q[1][0], q[1][1], { o: 1 }, 10]] : []).concat(q[2] ? [[q[2][0], q[2][1], { o: 0 }, 10]] : [])); });
  sc.play('talk1', { o: 0 }, [[1, '@manager', { o: 1 }, 200], [2, '@laptop', { o: 0 }, 200]]); sc.play('talk0', { o: 0 }, [[2, '@laptop', { o: 1 }, 200], [4, '@manager', { o: 0 }, 200]]);
  sc.play('hi', {}, [[2, '@ask', { o: 0 }, 160]]); sc.play('qu', { in: 1 }, [[2, '@ask', {}, 300, -140]]); sc.play('ri', { o: 0 }, [[2, '@question', { o: 1 }, 220]]);
  // the ring: x: 0 keeps it at its place and gives the turn a soft start and a soft end
  sc.play('ra', { x: 0, rz: 0 }, [[2, '@question', { x: 0, rz: 720 }, 2100], [3, '@you', { x: 0, rz: 2160 }, 4200], [4, '@then', { x: 0, rz: 2880 }, 1700]]);
  [['s0', [2, '@question'], [2, '@no']], ['s1', [2, '@no'], [3, '@start']], ['s2', [3, '@start'], [3, '@minutes']], ['s3', [3, '@minutes'], [4, '@next']]].forEach(function (q) { sc.play(q[0], { o: 0 }, [[q[1][0], q[1][1], { o: 1 }, 200, -120], [q[2][0], q[2][1], { o: 0 }, 120]]); });
  sc.play('sh', {}, [[4, '@next', { o: 0 }, 160]]); sc.play('en', { s: .94, o: 0 }, [[4, '@next', { s: 1, o: 1 }, 300, -100]]);
  sc.play('h0', {}, [[3, '@search', { o: 0 }, 10]]); sc.play('n1', { o: 0 }, [[3, '@search', { o: 1 }, 10], [3, '@minutes', { o: 0 }, 10]]); sc.play('n2', { o: 0 }, [[3, '@minutes', { o: 1 }, 10], [4, '@nothing', { o: 0 }, 180, 180]]);
  sc.play('h1', { o: 0 }, [[4, '@nothing', { o: 1 }, 260], [6, '@demo', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[6, '@demo', { o: 1 }, 260]]);
  SC.forEach(function (q, i) {
    var bad = i ? [4, '@next', 160, i * 420] : [3, '@fault', 160, 0], ok = [6, ['@show', '@say', '@do'][i]];
    sc.play('a' + i, {}, [[bad[0], bad[1], { o: 0 }, 160, -bad[3]]]); sc.play('b' + i, { o: 0 }, [[bad[0], bad[1], { o: 1 }, 260, 120 - bad[3]], [6, '@demo', { o: 0 }, 160]]); sc.play('g' + i, { o: 0 }, [[ok[0], ok[1], { o: 1 }, 260, -120]]); sc.play('c' + i, { o: 0 }, [[6, '@demo', { o: 1 }, 10, 100], [ok[0], ok[1], { o: 0 }, 140, 40]]);
  });
  ['cl', 'cr'].forEach(function (q) { sc.play(q, { ry: 0 }, [[6, '@demo', { ry: 84 }, 900, -120]]); });      // the two halves of the curtain go to the sides
  sc.play('p0', { o: 0 }, [[5, '@live', { o: 1 }, 300], [6, '@when', { o: 0 }, 160]]); sc.play('p1', { y: 14, o: 0 }, [[6, '@when', { y: 0, o: 1 }, 320, -160], [7, '@second', { s: 1.04 }, 240], [7, '@plan', { s: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Demo', 'notes'], ['What you show, what you say,', 'and what you do when it breaks'], { on: 6, wait: '@demo+800' }, '@show', 104) + t.promise(92, 474, [['Choose the scenes', '@choose'], ['Record them with a script', '@record'], ['Prepare a second plan', '@prepare']], 7) };
  };
})();

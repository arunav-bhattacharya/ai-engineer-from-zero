/* Step 1, the opening in three parts: Sam at his kitchen table, the phone with the chat, and behind the scene a writing pad with rings, the text that the model has. After each answer the used page is torn off and falls down.
   Then the app has a pad of its own with the list and sends a full page each time, each message with its role. */
(function () {
  var k = KIT, S = k.S, t = k.studio, MSG = [['I am Sam. Bill: the 20th', 'Sam'], ['Thank you!', 'Bot'], ['What is my name?', 'Sam']], sc;
  // a writing pad with rings: the used page is torn off after each answer and falls down. Later the app has a pad of its own with all lines, and a full page goes up each time
  var LH = 44, PH = 150, UP = 156, FALL = 214, LOW = 290, panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, sx = x + 10, sw = w - 20, zig = function (y) { var n = 41, g = sw / n, o = 'M' + sx + ' ' + y; for (var q = 0; q < n; q++) o += 'l' + g.toFixed(3) + ' ' + (q % 2 ? 6 : -6); return o; };
    // one page: its torn upper edge is behind the head of the pad as long as it hangs there. L = [line, number of the message]
    var page = function (v, c) { return T.svg(d.shape(zig(v - 8) + 'V' + (v + PH) + 'H' + sx + 'Z', c || '#fff', 1.4) + [1, 2, 3].map(function (q) { return d.line('M' + (sx + 16) + ' ' + (v + 6 + q * LH) + 'H' + (sx + sw - 16), c ? 'rgba(36,52,90,.28)' : '#C3D1E8', 1.1); }).join('')); };
    var words = function (v, L) { return L.map(function (i, q) { return T.row(sx + 20, v + 6 + q * LH, LH, MSG[i][0], 24); }).join(''); };
    var tint = function (id, v, c) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + page(v, c) + '</div>'; };
    var base = function (v, h) { return T.svg(d.box(x + 6, v + 12, w - 12, h, 5, '#fff', 1.1) + d.box(x + 3, v + 6, w - 6, h, 5, '#fff', 1.1) + d.box(x, v, w, h, 5, d.c.blue, 1.7)) + page(v + 48); };
    var head = function (v, c) { return T.svg(d.box(x, v, w, 48, 5, c, 1.7) + d.many(19, function (q) { var u = x + 20 + q * (w - 40) / 18; return d.disc(u, v + 12, 3.8, '#fff', 1.2) + d.line('M' + u + ' ' + (v + 12) + 'V' + (v - 8) + 'q0-5 4.500-5t4.500 5V' + (v - 1), 0, 2); })); };
    var A = B.y + UP - 48, C = A + LOW, title = function (id, v, s, c) { return T.g(id, T.row(x + 30, v + 18, 30, s, 22, { b: 1, c: c })); };
    return T.top('h1', '', 'What the model has') + T.top('h2', '', 'It keeps nothing', T.CLAY) + T.top('h3', '', 'The full list, each time')
      + T.g('own', base(C, 48 + PH + 8) + tint('og', C + 48, '#CFE8DF') + words(C + 48, [0, 1, 2]) + head(C, d.c.mid) + title('zc', C, 'Your app keeps the list'))
      + title('zb', A + 48 + PH + 2, 'Forgotten', T.CLAY) + base(A, 48 + PH + 8)
      + T.g('p1', page(A + 48) + tint('r1', A + 48, '#F6D5CB') + words(A + 48, [0, 1])) + T.g('p2', page(A + 48) + tint('r2', A + 48, '#F6D5CB') + words(A + 48, [2]))
      + T.g('full', tint('fb', A + 48, '#C6D9F6') + words(A + 48, [0, 1, 2]) + MSG.map(function (q, i) { return T.g('w' + i, T.row(sx + sw - 110, A + 54 + i * LH, LH, q[1], 23, { b: 2, c: T.BLUE, w: 90, al: 'right' })); }).join(''))
      + head(A, d.c.mid) + title('za', A, 'The model reads');
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'sam-kitchen', clean: 1, tag: 'Sam, customer', app: 'Bill app', sad: [4, '@alex'], three: [4, '@it'], off: [6, '@list'], cue: { want: ['Hello, Sam', [3, '@name']], got: ['Hello, Alex', [4, '@alex']] }, panel: panel,
    chat: [{ me: ['My name is Sam.', 'My bill is due', 'on the 20th.'], on: [1, '@name'] }, { from: 'Chat bot', it: ['Thank you!'], think: [2, '@ai'], on: [2, '@thank'] }, { me: ['What is my name?'], on: [3, '@what'] }, { it: ['Hello, Alex!'], think: [4, '@the'], on: [4, '@hello'] }, { bad: 'Wrong', on: [4, '@alex'] }] });
  sc.play('h1', {}, [[5, '@keeps', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[5, '@keeps', { o: 1 }, 260, -180], [5, '@your', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@your', { o: 1 }, 260, -180]]);
  sc.play('zb', { o: 0 }, [[4, '@no', { o: 1 }, 260, -500], [5, '@your', { o: 0 }, 180]]);
  // the used page is torn off two times: after the first answer and after the second one. Each time a clean page is there
  sc.play('p1', {}, [[4, '@no', { y: 8 }, 120, 0], [4, '@no', { y: FALL }, 460, -120], [5, '@your', { o: 0 }, 180]]); sc.fade('r1', 0, [[4, '@no', 1, 260, -340]]);
  sc.play('p2', { o: 0 }, [[5, '@a', { o: 1 }, 260], [5, '@keeps', { y: 8 }, 120, 0], [5, '@keeps', { x: 10, y: FALL + 106 }, 460, -120], [5, '@your', { x: 10, y: FALL + 106, o: 0 }, 180]]); sc.fade('r2', 0, [[5, '@keeps', 1, 260, -340]]);
  sc.play('own', { o: 0 }, [[5, '@your', { o: 1 }, 300, -180]]); sc.fade('og', 1, []); sc.fade('fb', 1, []); sc.play('full', { y: LOW, o: 0 }, [[5, '@send', { y: LOW, o: 1 }, 120, 100], [5, '@send', { y: 0 }, 600, 0]]);
  MSG.forEach(function (q, i) { sc.play('w' + i, { o: 0 }, [[6, i === 1 ? '@bot' : '@person', { o: 1 }, 260]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Messages', 'and roles'], ['The list of all that was said,', 'and who said it'], { on: 6, wait: '@list+300' }, '@role', 104) + t.promise(92, 462, [['Build the list', '@build'], ['Save it', '@save'], ['Rules for each answer', '@rules']], 7) };
  };
})();

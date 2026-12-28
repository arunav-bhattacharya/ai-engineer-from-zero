/* Step 1, the opening: Victor with his laptop in a café, and beside him the full desktop: a dark editor, the Python course, the team chat, and a search page. A teammate asks for one small function. He opens an empty file, and line 1 stays empty while the minutes in the bar go up.
   No panel "Behind the scene": all of this is on his own screen. At the title the same editor stands beside it: the four lines write themselves, and the test is green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, MIN = [['0 minutes', 3, '@open'], ['3 minutes', 4, '@search'], ['7 minutes', 4, '@second'], ['10 minutes, no line', 4, '@ten']];
  var c = function (T, q, s) { return '<span style="color:' + T.kw[q] + '">' + s + '</span>'; }, IN = '&nbsp;&nbsp;', I4 = IN + IN;
  // the four lines of the function
  var mask = function (T) { return [c(T, 'key', 'def') + ' ' + c(T, 'fn', 'mask') + '(card):', I4 + 'stars = ' + c(T, 'str', '"*"') + ' * ' + c(T, 'num', '12'), I4 + 'last = card[' + c(T, 'num', '-4') + ':]', I4 + c(T, 'key', 'return') + ' stars + last']; };
  // the example that he can read: the line of step 2, on four lines
  var bills = function (T) { return ['open_bills = ' + c(T, 'fn', 'len') + '([', IN + 'b ' + c(T, 'key', 'for') + ' b ' + c(T, 'key', 'in') + ' bills', IN + c(T, 'key', 'if') + ' b[' + c(T, 'str', '"status"') + '] == ' + c(T, 'str', '"due"'), '])']; };
  var free = function (b, T) {
    var EX = b.x + 12, EW = 386, RX = EX + EW + 12, RW = b.w - EW - 36, ex = EX + 18, ew = EW - 36, rx = RX + 14, rw = RW - 28, y = b.y + 56, H = 564, Y = [y, y + 162, y + 354], tab = y + 52, code = y + 120, i;
    var s = T.desk(b, 'Laptop of Victor') + MIN.map(function (q, n) { return T.g('m' + n, T.svg(T.box(RX, b.y + 5, RW, 34, 17, n > 2 ? '#F6D5CB' : '#DCE7F8', 0)) + T.row(RX + 14, b.y + 5, 34, q[0], 22.5, { b: 2, c: n > 2 ? T.CLAY : T.BLUE, w: RW - 28, al: 'center' })); }).join('');
    // the editor: two tabs, the example, and the empty file
    s += T.win('ed', EX, y, EW, H, 'Editor', { dark: 1 }, T.svg('<path d="M' + (EX + 1) + ' ' + (tab + 42) + 'H' + (EX + EW - 1) + '" stroke="#3A465E" stroke-width="1.4"/>') + T.g('t0', T.svg(T.box(ex, tab, 104, 34, 8, '#26344F', 0))) + T.row(ex, tab, 34, 'bills.py', 21, { c: '#E9E9E7', w: 104, al: 'center' }) + T.g('t1', T.svg(T.box(ex + 114, tab, 112, 34, 8, '#26344F', 0)) + T.row(ex + 114, tab, 34, 'mask.py', 21, { c: '#E9E9E7', w: 112, al: 'center' }))
      + T.g('ex', bills(T).map(function (q, n) { return T.ed('e' + n, ex, code + n * 52, n + 1, q); }).join('')) + T.g('mt', [1, 2, 3, 4].map(function (n) { return T.row(ex, code + (n - 1) * 52, 32, T.mono(n), 20.5, { c: '#6B7486' }); }).join('')) + T.g('cu', T.svg(T.box(ex + 40, code + 1, 4, 30, 2, '#8FB4F5', 0)))
      + T.card2('rd', ex, y + H - 98, (ew - 12) / 2, 'Read', 'Yes', 'ok') + T.card2('wr', ex + (ew + 12) / 2, y + H - 98, (ew - 12) / 2, 'Write', 'Not yet', 'bad'));
    // the course, the team chat, the search page
    s += T.win('co', RX, Y[0], RW, 150, 'Python course', {}, T.row(rx, Y[0] + 48, 36, 'Lessons', 22, { b: 1 }) + T.g('l5', T.row(rx + rw - 110, Y[0] + 48, 36, '5 of 5', 22, { b: 2, c: '#2F7D55', w: 110, al: 'right' })) + [0, 1, 2, 3, 4].map(function (n) { var X = rx + n * (rw - 44) / 4; return T.svg(T.box(X, Y[0] + 94, 44, 40, 9, '#F3F6FB', 1.2)) + T.g('l' + n, T.svg(T.box(X, Y[0] + 94, 44, 40, 9, '#CFE8DF', 1.2) + T.tick(X + 22, Y[0] + 114, 10)), X + 22, Y[0] + 114); }).join(''))
      + T.win('ch', RX, Y[1], RW, 180, 'Team chat', {}, T.face('fa', rx + 22, Y[1] + 92, .52, 'Kate') + T.row(rx + 54, Y[1] + 54, 32, 'Kate', 22, { b: 2 }) + T.t(rx, Y[1] + 108, 'Please write a function:<br>hide the card number.', 21.5, { lh: 1.32 }))
      + T.win('se', RX, Y[2], RW, 210, 'Search', {}, T.input('q0', rx, Y[2] + 50, rw, 'How do I write line 1?', { z: 21 }) + T.input('q1', rx, Y[2] + 114, rw, 'How do I write line 2?', { z: 21 }) + T.g('no', T.row(rx, Y[2] + 173, 32, 'Two searches, no line', 21, { c: T.CLAY, b: 1 })));
    return s;
  };
  // beside the title: the same editor, larger, and the drill in the terminal (the words of step 6)
  var fin = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 16, v = y + 384;
    return T.win('fe', x, y, w, 370, 'mask.py', { dark: 1 }, mask(T).map(function (q, n) { return T.g('n' + n, T.row(x + 24, y + 62 + n * 74, 44, T.mono(n + 1), 24, { c: '#6B7486' })) + T.g('c' + n, T.row(x + 66, y + 62 + n * 74, 44, T.mono(q), 24, { c: '#D5D9E2' })); }).join(''))
      + T.win('ft', x, v, w, 216, 'Terminal', { dark: 1 }, T.cmd('f0', x + 24, v + 52, '$ uv run python \\', { z: 25 }) + T.cmd('f3', x + 24, v + 88, '    drill.py 4', { z: 25 }) + T.g('fc', T.svg(T.d.disc(x + w - 104, v + 105, 13, '#fff', 0) + T.d.line('M' + (x + w - 104) + ' ' + (v + 97) + 'v8l6 4', '#14213D', 2.4)) + T.row(x + w - 80, v + 83, 44, T.mono('0:42'), 23, { b: 1, c: '#fff' })) + T.cmd('f1', x + 24, v + 128, '************1234', { z: 26, b: 1, c: '#fff' }) + T.g('f2', T.svg(T.tick(x + 38, v + 184, 14)) + T.row(x + 66, v + 162, 44, 'The test is green', 27, { b: 2, c: T.dark.ok })));
  };
  k.dir = '';
  sc = k.scr({ id: 'd1', pair: 'victor-cafe', clean: 1, tag: 'Victor, developer', sad: [3, '@fingers'], three: [0], off: [6, '@drills'], cue: { want: ['A small function', [2, '@function']], got: ['An empty file', [3, '@empty']] }, ray: [0], x: 506, wide: 722, panelWidth: 452, shift: { x: -90 }, big: { x: -90, y: 0, s: 1 }, fade: 560, end: { x: -10, y: 16, s: .95 }, free: free, fin: fin });
  // the minutes in the bar: the old number goes out when the new one comes
  MIN.forEach(function (q, i) { var n = MIN[i + 1]; sc.play('m' + i, { o: 0 }, [[q[1], q[2], { o: 1 }, 10]].concat(n ? [[n[1], n[2], { o: 0 }, 10]] : [])); });
  [0, 1, 2, 3, 4].forEach(function (i) { sc.play('l' + i, { s: .5, o: 0 }, [[1, '@five', { s: 1, o: 1 }, 240, -i * 200]]); });
  sc.play('l5', { o: 0 }, [[1, '@five', { o: 1 }, 240, -900]]);
  sc.play('ch', { in: 1 }, [[2, '@teammate', {}, 340]]); sc.fade('t0', 1, [[3, '@open', 0, 200]]); sc.play('t1', { in: 1 }, [[3, '@open', {}, 260]]); sc.play('ex', {}, [[3, '@open', { o: 0 }, 160]]); sc.play('mt', { o: 0 }, [[3, '@open', { o: 1 }, 220, -180]]);
  sc.play('cu', { o: 0 }, [[3, '@open', { o: 1 }, 60, -200], [3, '@fingers', { o: 0 }, 60], [3, '@fingers', { o: 1 }, 60, -400], [3, '@fingers', { o: 0 }, 60, -800], [3, '@fingers', { o: 1 }, 60, -1200], [4, '@first', { o: 0 }, 60], [4, '@first', { o: 1 }, 60, -400], [4, '@gone', { o: 0 }, 60], [4, '@gone', { o: 1 }, 60, -400]]);
  sc.play('se', { in: 1 }, [[4, '@search', {}, 320]]); sc.play('q1', { in: 1 }, [[4, '@then', {}, 300]]);
  ['@search', '@second'].forEach(function (q, n) { sc.type('q' + n, [0, 1, 2, 3, 4, 5].map(function (i) { return [4, q, (n ? 200 : -260) - i * 130]; })); }); sc.play('no', { in: 1 }, [[4, '@ten', {}, 300]]);
  sc.play('rd', { in: 1 }, [[5, '@read', {}, 320]]); sc.play('wr', { in: 1 }, [[5, '@cannot', {}, 320]]);
  [0, 1, 2, 3].forEach(function (i) { sc.play('c' + i, { x: -18, o: 0 }, [[6, '@small', { x: 0, o: 1 }, 360, -i * 420]]); });
  sc.play('f0', { in: 1 }, [[6, '@clock', {}, 300, 300]]); sc.play('f3', { in: 1 }, [[6, '@clock', {}, 300, 200]]); sc.play('fc', { o: 0 }, [[6, '@clock', { o: 1 }, 260]]); sc.play('f1', { in: 1 }, [[6, '@test', {}, 300]]); sc.play('f2', { in: 1 }, [[6, '@test', {}, 340, -360]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Drills day'], ['Small functions from memory,', 'with a clock and a test'], { on: 6, wait: '@drills+300' }, '@small', 104) + t.promise(92, 400, [['Do one drill', '@drill'], ['See which ones to repeat', '@repeat'], ['Use one at work', '@work']], 7) };
  };
})();

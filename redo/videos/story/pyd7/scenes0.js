/* Step 1, the opening in three parts: Victor at his desk, the terminal with his script, and behind the scene the way from the file of the day to the finance team. One row is bad and nobody sees it. The first report arrives, but the answer gets lost, so he starts the script again, and two wrong reports lie there.
   At the title a command-line tool stands in this place: it marks the bad row, and one right report is there. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the terminal: the script, the first run with no answer from the network, and the second run
  var CODE = ['rows = read(file)', 'total = add(rows)', 'send(total)'];
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, D = T.dark, run = '$ python3 quick.py', sum = 'Total: $1,765.45';
    return T.cmd('k', x, y, '$ cat quick.py') + CODE.map(function (q, i) { return T.ed('k' + i, x, y + 34 + i * 33, i + 1, q); }).join('')
      + T.cmd('a0', x, y + 152, run) + T.cmd('a1', x, y + 186, sum, { c: D.ok }) + T.cmd('a2', x, y + 220, 'Sending the report ...') + T.cmd('a3', x, y + 254, '0 warnings', { c: D.dim }) + T.card2('b1', x, y + 302, w, 'Network failed', 'No answer', 'bad')
      + T.cmd('b0', x, y + 400, run) + T.cmd('b2', x, y + 434, sum, { c: D.ok }) + T.did('b3', x, y + 472, 'Report sent', { ok: 1 });
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 122, G = '#23614A', py = y + 168, fy = y + 264, PH = 50, RH = 84, ROW = ['Rows 1 to 8', 'Row 9', 'Row 10'], AMT = ['Good', '−$12', 'Not paid'], GAP = fy - py - PH, ux = x + 176;
    // the way of the report (down) and the way of the answer (up)
    var way = function (X, down, c) { var a = py + PH + 1, z = fy - 1, e = down ? z : a, d = down ? -12 : 12; return '<path d="M' + X + ' ' + (down ? a : z) + 'V' + (e + d) + '" stroke="' + c + '" stroke-width="5"/><path d="M' + (X - 9) + ' ' + (e + d) + 'H' + (X + 9) + 'L' + X + ' ' + e + 'Z" fill="' + c + '"/>'; };
    var row = function (i) { var v = y + 8 + i * 49, r = function (s, c, z) { return T.row(x + w - 146, v, 44, s, z || 22, { c: c, b: 1, w: 120, al: 'right' }); }; return T.bar('w' + i, x + 10, v, w - 20, 44, '', { fill: '#FFFFFF' }) + (i === 1 ? T.bar('bad', x + 10, v, w - 20, 44, '', { fill: '#F6D5CB' }) : '') + T.row(x + 28, v, 44, ROW[i], 23) + (i === 1 ? T.g('am', r(AMT[1])) + T.g('ab', r(AMT[1], T.CLAY)) + T.g('ar', r('Reported', T.CLAY)) : r(AMT[i], T.MUT)); };
    var rep = function (id, v, c, s, n, col) { return T.g(id, T.svg(T.box(x + 10, v, w - 20, RH, 12, c, 1.3)) + T.row(x + 28, v + 6, 32, s, 21, { c: col || T.MUT }) + T.row(x + 28, v + 37, 42, n, 31, { b: 2, c: col })); };
    return T.top('h0', '', 'From file to finance') + T.top('h1', '', 'One row is bad', T.CLAY) + T.top('h2', '2', 'reports, both wrong', T.CLAY) + T.top('h3', '1', 'report, and it is right')
      + T.svg(T.box(x, y, w, 158, 15, '#DCE5F2', 1.4) + '<path d="M' + (x + w / 2) + ' ' + (y + 158) + 'V' + py + '" stroke="' + T.BLUE + '" stroke-width="5"/>' + T.box(x, fy, w, 228, 15, '#DCE5F2', 1.4)) + row(0) + row(1) + row(2)
      + T.svg(way(x + 40, 1, T.BLUE)) + T.row(x + 56, py + PH, GAP, 'report', 21.5, { c: T.BLUE, b: 1 }) + T.g('up', T.svg(way(ux, 0, '#8EA3C6')) + T.row(ux + 16, py + PH, GAP, 'answer', 21.5, { c: T.MUT })) + T.g('cut', T.svg('<path d="M' + ux + ' ' + (fy - 1) + 'v-13M' + ux + ' ' + (py + PH + 14) + 'v-13" stroke="#B24A31" stroke-width="5"/>' + T.cross(ux, py + PH + GAP / 2, 10)) + T.row(ux + 16, py + PH, GAP, 'no answer', 21.5, { c: T.CLAY, b: 1 })) + T.g('back', T.svg(way(ux, 0, '#2F7D55')) + T.row(ux + 16, py + PH, GAP, 'answer', 21.5, { c: G, b: 1 }))
      + T.row(x + 28, fy + 4, 36, 'Finance team', 22, { b: 1 })
      + rep('r0', fy + 40, '#C6D9F6', 'Report', '$1,765.45') + rep('r1', fy + 40, '#F6D5CB', '$12 too low', '$1,765.45', T.CLAY) + rep('r2', fy + 132, '#F6D5CB', 'The same report again', '$1,765.45', T.CLAY) + rep('r3', fy + 40, '#CFE8DF', 'The right total', '$1,777.45', G)
      + T.g('one', T.svg(T.box(x + 10, fy + 132, w - 20, RH, 12, '#CFE8DF', 1.3) + T.tick(x + 40, fy + 132 + RH / 2, 14)) + T.row(x + 66, fy + 132, RH, 'Sent one time', 24, { b: 1, c: G }))
      + T.g('sc', T.svg(T.box(x + 10, py, w - 20, PH, 13, '#C6D9F6', 1.5)) + T.row(x + 22, py, PH, 'Your script', 26, { b: 1, w: w - 44, al: 'center' }), x + w / 2, py + PH / 2) + T.g('cl', T.svg(T.box(x + 10, py, w - 20, PH, 13, T.BLUE, 1.5)) + T.row(x + 22, py, PH, 'Command-line tool', 27, { b: 1, c: '#fff', w: w - 44, al: 'center' }));
  };
  sc = k.scr({ id: 'g1', pair: 'victor-office', clean: 1, title: 'Terminal', dark: 1, tag: 'Victor, developer', sad: [3, '@low'], three: [0], off: [6, '@command'], ray: [1, '@write'], x: 406, wide: 318, panelWidth: 334, shift: { x: 130 }, big: { x: 0 }, fade: 600, body: body, panel: panel });
  [['a0', 2, '@runs', 100], ['a1', 2, '@total', 0], ['a2', 2, '@sends', 0], ['a3', 3, '@nobody', 0], ['b1', 4, '@network', 0], ['b0', 4, '@start', 0], ['b2', 4, '@again', -200], ['b3', 4, '@finance', 0]].forEach(function (q) { sc.play(q[0], { o: 0 }, [[q[1], q[2], { o: 1 }, 160, q[3]]]); });
  sc.play('k1', { in: 1 }, [[1, '@adds', {}, 260, 200]]); sc.play('k2', { in: 1 }, [[1, '@day', {}, 260, 200]]);
  // the answer of the finance team gets lost, so he does not know that the report is there. The second run gets its answer
  sc.play('up', {}, [[4, '@fails', { o: 0 }, 160, 200]]); sc.play('cut', { o: 0 }, [[4, '@fails', { o: 1 }, 260], [4, '@finance', { o: 0 }, 160, -760]]); sc.play('back', { o: 0 }, [[4, '@finance', { o: 1 }, 260, -930]]);
  // a report comes out of the script and lies down in the box of the finance team
  sc.play('r0', { y: -136, o: 0 }, [[2, '@sends', { o: 1 }, 160, 0], [2, '@sends', { y: 0 }, 700, -60], [3, '@low', { o: 0 }, 20, -300]]); sc.play('r1', { o: 0 }, [[3, '@low', { o: 1 }, 300], [6, '@checks', { o: 0 }, 160]]);
  sc.play('r2', { y: -228, o: 0 }, [[4, '@finance', { o: 1 }, 160, 0], [4, '@finance', { y: 0 }, 800, -60], [6, '@checks', { o: 0 }, 160]]);
  sc.fade('bad', 0, [[3, '@row', 1, 300]]); sc.play('am', {}, [[3, '@row', { o: 0 }, 20]]); sc.play('ab', { o: 0 }, [[3, '@row', { o: 1 }, 20], [6, '@reports', { o: 0 }, 140]]); sc.play('ar', { o: 0 }, [[6, '@reports', { o: 1 }, 260, -150]]);
  sc.play('sc', {}, [[2, '@runs', { s: 1.05 }, 180], [2, '@runs', { s: 1 }, 260, -200], [4, '@start', { s: 1.05 }, 180], [4, '@start', { s: 1 }, 260, -200], [6, '@tool', { o: 0 }, 160]]); sc.play('cl', { o: 0 }, [[6, '@tool', { o: 1 }, 300, -100]]);
  sc.play('r3', { y: -136, o: 0 }, [[6, '@reports', { o: 1 }, 160, -300], [6, '@reports', { y: 0 }, 640, -360]]); sc.play('one', { in: 1 }, [[6, '@safely', {}, 340]]);
  sc.play('h0', {}, [[3, '@row', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[3, '@row', { o: 1 }, 260, -170], [4, '@two', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[4, '@two', { o: 1 }, 260, -170], [6, '@reports', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@reports', { o: 1 }, 260, -170]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Command-', 'line tool'], ['It checks, it reports,', 'and it repeats safely'], { on: 6, wait: '@command+800' }, '@checks', 104) + t.promise(92, 462, [['Split it into four files', '@split'], ['Test it with no server', '@test'], ['Send one report, not two', '@send']], 7) };
  };
})();

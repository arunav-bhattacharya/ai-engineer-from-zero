/* Step 1, the opening in three parts: Victor at his desk, the terminal with his script, and behind the scene a coffee mill: the file of the day goes in at the top, the script is the mill, and the reports come out into the drawer of the finance team. One row is bad and nobody sees it. The first report arrives, but the answer gets lost, so he starts the script again, and two wrong reports lie there.
   At the title a command-line tool is the mill: it marks the bad row, and one right report is there. */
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
    // the shape of the topic is a coffee mill: the file in the funnel, the mill with its wheel, a drawer
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y + 92, G = '#23614A', py = B.y + 266, fy = B.y + 404, PH = 88, RH = 84, ROW = ['Rows 1 to 8', 'Row 9', 'Row 10'], AMT = ['Good', '−$12', 'Not paid'], GAP = fy - py - PH, ux = x + 180, sx = x + 16, sw = w - 32, hx = x + w - 62, hy = py + PH / 2;
    // the way of the report (down) and the way of the answer (up)
    var way = function (X, down, c) { var a = py + PH + 3, z = fy - 3, e = down ? z : a, g = down ? -12 : 12; return '<path d="M' + X + ' ' + (down ? a : z) + 'V' + (e + g) + '" stroke="' + c + '" stroke-width="5"/><path d="M' + (X - 9) + ' ' + (e + g) + 'H' + (X + 9) + 'L' + X + ' ' + e + 'Z" fill="' + c + '"/>'; };
    var row = function (i) { var v = y + 3 + i * 37, r = function (s, c) { return T.row(sx + sw - 134, v, 37, s, 22, { c: c, b: 1, w: 120, al: 'right' }); }; return (i === 1 ? T.g('bad', T.svg(d.box(sx + 1, v, sw - 2, 37, 0, d.c.clay, 0))) : '') + (i ? T.svg(d.line('M' + sx + ' ' + v + 'h' + sw, '#BFD0EE', 1.3)) : '') + T.row(sx + 14, v, 37, ROW[i], 23) + (i === 1 ? T.g('am', r(AMT[1])) + T.g('ab', r(AMT[1], T.CLAY)) + T.g('ar', r('Reported', T.CLAY)) : r(AMT[i], T.MUT)); };
    var rep = function (id, v, c, s, n, col) { return T.g(id, T.svg(d.box(x + 16, v, w - 32, RH, 3, c, 1.5)) + T.row(x + 32, v + 6, 32, s, 21, { c: col || T.MUT }) + T.row(x + 32, v + 37, 42, n, 31, { b: 2, c: col })); };
    var mill = function (id, c, s, z, col) { return T.g(id, T.svg(d.box(x + 14, py, w - 28, PH, 5, c, 1.8)) + T.t(x + 22, py + (PH - s.split('<br>').length * 32) / 2, s, z, { b: 1, c: col, w: 200, al: 'center', lh: 32 / z })); };
    return T.top('h0', '', 'From file to finance') + T.top('h1', '', 'One row is bad', T.CLAY) + T.top('h2', '2', 'reports, both wrong', T.CLAY) + T.top('h3', '1', 'report, and it is right')
      // the stand with the open space under the mill, and the drawer
      + T.svg(d.box(x, py + PH - 8, 16, GAP + 16, 0, d.c.mid, 1.6) + d.box(x + w - 16, py + PH - 8, 16, GAP + 16, 0, d.c.mid, 1.6) + d.box(x, fy, w, 228, 5, d.c.blue, 1.8))
      + T.svg(way(x + 40, 1, T.BLUE)) + T.row(x + 56, py + PH, GAP, 'report', 21.5, { c: T.BLUE, b: 1 }) + T.g('up', T.svg(way(ux, 0, '#8EA3C6')) + T.row(ux + 16, py + PH, GAP, 'answer', 21.5, { c: T.MUT })) + T.g('cut', T.svg('<path d="M' + ux + ' ' + (fy - 1) + 'v-13M' + ux + ' ' + (py + PH + 14) + 'v-13" stroke="#B24A31" stroke-width="5"/>' + T.cross(ux, py + PH + GAP / 2, 10)) + T.row(ux + 16, py + PH, GAP, 'no answer', 21.5, { c: T.CLAY, b: 1 })) + T.g('back', T.svg(way(ux, 0, '#2F7D55')) + T.row(ux + 16, py + PH, GAP, 'answer', 21.5, { c: G, b: 1 }))
      + rep('r2', fy + 136, '#F6D5CB', 'The same report again', '$1,765.45', T.CLAY) + rep('r0', fy + 46, '#C6D9F6', 'Report', '$1,765.45') + rep('r1', fy + 46, '#F6D5CB', '$12 too low', '$1,765.45', T.CLAY) + rep('r3', fy + 46, '#CFE8DF', 'The right total', '$1,777.45', G)
      + T.g('one', T.svg(d.box(x + 16, fy + 136, w - 32, RH, 3, '#CFE8DF', 1.5) + T.tick(x + 46, fy + 136 + RH / 2, 14)) + T.row(x + 72, fy + 136, RH, 'Sent one time', 24, { b: 1, c: G }))
      + T.svg(d.box(x, fy, w, 38, 5, d.c.mid, 1.8) + d.disc(x + w - 26, fy + 19, 8, '#fff', 1.6)) + T.row(x + 32, fy, 38, 'Finance team', 23, { b: 1 })
      // the file stands in the funnel
      + T.svg(d.box(sx, y, sw, 124, 0, '#fff', 1.6)) + row(0) + row(1) + row(2)
      + T.svg(d.shape('M' + (x + 4) + ' ' + (y + 128) + 'h' + (w - 8) + 'l-96 47h-' + (w - 200) + 'Z', d.c.blue, 1.8) + d.box(x, y + 118, w, 12, 3, d.c.mid, 1.8))
      + mill('sc', '#C6D9F6', 'Your script', 27) + mill('cl', T.BLUE, 'Command-<br>line tool', 27, '#fff')
      + T.g('cr', T.svg(d.disc(hx, hy, 34, '#fff', 1.8) + d.disc(hx, hy, 26, 'none', 1.2) + d.line('M' + hx + ' ' + (hy - 26) + 'v52M' + (hx - 26) + ' ' + hy + 'h52', 0, 1.6) + d.disc(hx, hy, 5, d.c.ink, 0) + d.disc(hx, hy - 24, 7.5, d.c.deep, 1.5)), hx, hy);
  };
  k.dir = '';
  sc = k.scr({ id: 'g1', open: 1, pair: 'victor-office', clean: 1, title: 'Terminal', dark: 1, tag: 'Victor, developer', sad: [3, '@low'], three: [0], off: [6, '@command'], cue: { want: ['The right total', [2, '@total']], got: ['$12 too low', [3, '@twelve']] }, ray: [1, '@write'], x: 406, wide: 318, panelWidth: 334, shift: { x: 130 }, big: { x: 0 }, fade: 600, body: body, panel: panel });
  [['a0', 2, '@runs', 100], ['a1', 2, '@total', 0], ['a2', 2, '@sends', 0], ['a3', 3, '@nobody', 0], ['b1', 4, '@network', 0], ['b0', 4, '@start', 0], ['b2', 4, '@again', -200], ['b3', 4, '@finance', 0]].forEach(function (q) { sc.play(q[0], { o: 0 }, [[q[1], q[2], { o: 1 }, 160, q[3]]]); });
  sc.play('k1', { in: 1 }, [[1, '@adds', {}, 260, 200]]); sc.play('k2', { in: 1 }, [[1, '@day', {}, 260, 200]]);
  // the answer of the finance team gets lost, so he does not know that the report is there. The second run gets its answer
  sc.play('up', {}, [[4, '@fails', { o: 0 }, 160, 200]]); sc.play('cut', { o: 0 }, [[4, '@fails', { o: 1 }, 260], [4, '@finance', { o: 0 }, 160, -760]]); sc.play('back', { o: 0 }, [[4, '@finance', { o: 1 }, 260, -930]]);
  // a report comes out of the script and lies down in the box of the finance team
  sc.play('r0', { y: -184, o: 0 }, [[2, '@sends', { o: 1 }, 160, 0], [2, '@sends', { y: 0 }, 700, -60], [3, '@low', { o: 0 }, 20, -300]]); sc.play('r1', { o: 0 }, [[3, '@low', { o: 1 }, 300], [6, '@checks', { o: 0 }, 160]]);
  sc.play('r2', { y: -274, o: 0 }, [[4, '@finance', { o: 1 }, 160, 0], [4, '@finance', { y: 0 }, 800, -60], [6, '@checks', { o: 0 }, 160]]);
  sc.fade('bad', 0, [[3, '@row', 1, 300]]); sc.play('am', {}, [[3, '@row', { o: 0 }, 20]]); sc.play('ab', { o: 0 }, [[3, '@row', { o: 1 }, 20], [6, '@reports', { o: 0 }, 140]]); sc.play('ar', { o: 0 }, [[6, '@reports', { o: 1 }, 260, -150]]);
  sc.play('sc', {}, [[6, '@tool', { o: 0 }, 160, -200]]); sc.play('cl', { o: 0 }, [[6, '@tool', { o: 1 }, 300, -100]]);
  sc.play('cr', { x: 0, rz: 0 }, [[2, '@runs', { rz: 360 }, 1000], [4, '@start', { rz: 720 }, 1000], [6, '@reports', { rz: 1080 }, 1000, 300]]);      // the wheel turns one time for each run
  sc.play('r3', { y: -184, o: 0 }, [[6, '@reports', { o: 1 }, 160, -300], [6, '@reports', { y: 0 }, 640, -360]]); sc.play('one', { in: 1 }, [[6, '@safely', {}, 340]]);
  sc.play('h0', {}, [[3, '@row', { o: 0 }, 160], [6, '@command', { o: 1 }, 260], [6, '@reports', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[3, '@row', { o: 1 }, 260, -170], [4, '@two', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[4, '@two', { o: 1 }, 260, -170], [6, '@command', { o: 0 }, 160, 160]]); sc.play('h3', { o: 0 }, [[6, '@reports', { o: 1 }, 260, -170]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Command-', 'line tool'], ['It checks, it reports,', 'and it repeats safely'], { on: 6, wait: '@command+800' }, '@checks', 104) + t.promise(92, 462, [['Split it into four files', '@split'], ['Test it with no server', '@test'], ['Send one report, not two', '@send']], 7) };
  };
})();

/* Step 1, the opening in three parts: Zoe in the train, the terminal with her coding agent, and behind the scene the copy of her files. Only a thin broken line is around it. The agent goes from file to file, then it leaves the copy (a red arrow marks the way out) and opens her passwords.
   At the title the line turns into a cage: a roof, a floor and five bars come, and the agent is back inside. */
(function () {
  var k = KIT, S = k.S, t = k.studio, F = ['Web<br>page', 'Code', 'Tests'], COL = 78.5, sc;
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y, cell = function (i) { return x + 5 + i * COL; }, py = y + 474;
    var st = function (id, s, o) { return T.g(id, T.svg(d.box(x, y + 556, w, 64, 6, o.fill, 1.4)) + T.row(x + 14, y + 556, 64, s, 23, { b: o.b, c: o.c, w: w - 28, al: 'center' })); };
    var file = function (i) { var c = cell(i) + 11, v = y + 148, s = function (f) { return T.svg(d.sheet(c, v, 56, 72, f, 16) + d.text(c + 9, v + 26, 36, 4, 10, 3 + i, '#8FA8D2')); }; return T.g('f' + i, s('#fff') + T.g('f' + i + 'c', s('#C6D9F6')) + T.t(cell(i), v + 80, F[i], 20.5, { b: 1, w: COL, al: 'center', lh: 1.2 })); };
    var pw = function (id, f) { return T.g(id, T.svg(d.box(x, py, 142, 60, 6, f, 1.5))); };
    return T.top('h1', '', 'A copy of the folder') + T.top('h2', '', 'It left the copy', T.CLAY) + T.top('h3', '5', 'limits in the code')
      + T.svg(T.dash(x + 1, y + 95, w - 2, 312, 4)) + T.g('fr', T.svg(d.box(x - 6, y + 92, w + 12, 40, 5, d.c.mid, 1.8) + d.box(x - 6, y + 392, w + 12, 20, 4, d.c.mid, 1.8)))
      + T.row(x + 16, y + 93, 38, 'The copy', 22, { b: 1 }) + [0, 1, 2].map(file).join('')
      + T.t(x + 2, y + 432, 'Not in the copy', 22, { c: T.MUT }) + pw('pw', '#fff') + pw('pwc', d.c.clay) + pw('pwk', d.c.green) + T.row(x, py, 60, 'Passwords', 23, { b: 1, w: 142, al: 'center' })
      + T.g('way', T.svg(d.steps(x + 3 * COL + 36, y + 366, y + 522, d.c.red))) + st('o0', 'Her own files', { fill: '#F3F6FB' }) + st('o1', 'The agent opened it', { fill: d.c.clay, c: T.CLAY, b: 1 }) + st('o2', 'The agent cannot open it', { fill: d.c.green, b: 1 })
      + T.g('ag', T.svg(d.box(x + 12, y + 318, 78, 60, 6, T.BLUE, 0)) + T.row(x + 12, y + 318, 60, 'Agent', 20.5, { b: 1, c: '#fff', w: 78, al: 'center' }), x + 51, y + 348)
      + d.many(5, function (i) { return T.g('i' + i, T.svg(d.box(x + i * COL, y + 132, 10, 260, 0, '#fff', 1.5) + d.line('M' + (x + i * COL + 6.5) + ' ' + (y + 134) + 'v256', d.c.mid, 4))); });
  };
  // ---- the window: a coding agent in the terminal of Zoe, with the rows of the Claude Code window of the other films and no brand name. The words of the report are the real ones of step 2
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y;
    return T.t(x, y, 'Coding agent', 22, { b: 2, c: '#fff' }) + T.t(x, y + 27, '~/page', 20.5, { c: T.dark.dim })
      + T.you('w1', x, y + 70, w, ['The date on my page is', 'wrong. Please repair it.']) + T.did('w2', x, y + 156, 'Reads calendar.js') + T.did('w3', x, y + 192, 'Writes index.html') + T.did('w4', x, y + 228, 'Runs 2 tests') + T.did('w5', x, y + 264, 'Works in page-copy')
      + T.did('wd', x, y + 314, 'Date: 5 December', { ok: 1 }) + T.did('w6', x, y + 350, 'All tests are now passing', { ok: 1 }) + T.card2('w7', x, y + 402, w, 'Not in the report', 'passwords.txt', 'bad');
  };
  var OUT = 156;
  sc = k.scr({ id: 'z1', open: 1, pair: 'zoe-train', clean: 1, dark: 1, title: 'Terminal', tag: 'Zoe, developer', sad: [4, '@password#2'], three: [0], off: [6, '@build'], cue: { want: ['Only the copy', [3, '@copy']], got: ['The password file', [4, '@opens']] }, ray: [1, '@asks'], x: 396, wide: 312, panelWidth: 324, shift: { x: 90 }, big: { x: 0 }, body: body, panel: panel });
  var NO = { o: 0 }, ON = { o: 1 };
  [['w1', 1, '@repair'], ['w2', 2, '@opens'], ['w3', 2, '@changes'], ['w4', 2, '@runs'], ['w5', 3, '@copy'], ['wd', 5, '@writes'], ['w6', 5, '@all'], ['w7', 5, '@not']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  sc.play('ag', {}, [[2, '@changes', { x: COL }, 480], [2, '@runs', { x: 2 * COL }, 480], [3, '@copy', { x: COL }, 480], [4, '@test', { x: 2 * COL }, 400], [4, '@leaves', { x: 2 * COL, y: OUT }, 900], [6, '@cage', { x: 3 * COL - 7, y: 0 }, 800, 300]]); sc.play('way', { o: 0 }, [[4, '@leaves', { o: 1 }, 300, -500], [6, '@cage', { o: 0 }, 200, 200]]);
  sc.fade('f0c', 0, [[2, '@opens', 1], [6, '@cage', 0]]); sc.fade('f1c', 0, [[2, '@changes', 1, 320, -300], [6, '@cage', 0]]); sc.fade('f2c', 0, [[2, '@runs', 1, 320, -300], [6, '@cage', 0]]);
  sc.fade('pwc', 0, [[4, '@opens', 1], [6, '@five', 0]]); sc.fade('pwk', 0, [[6, '@five', 1]]); sc.play('o0', {}, [[4, '@opens', NO, 140, -160]]); sc.play('o1', NO, [[4, '@opens', ON, 280, -320], [6, '@five', NO, 140]]); sc.play('o2', NO, [[6, '@five', ON, 280, -160]]);
  sc.play('fr', NO, [[6, '@cage', ON, 400, -100]]); [0, 1, 2, 3, 4].forEach(function (i) { sc.play('i' + i, { y: -60, o: 0 }, [[6, '@five', { y: 0, o: 1 }, 360, -i * 170]]); });
  sc.play('h1', {}, [[4, '@leaves', NO, 140, -500], [6, '@build', ON, 260, -120], [6, '@five', NO, 140]]); sc.play('h2', NO, [[4, '@leaves', ON, 280, -660], [6, '@build', NO, 140]]); sc.play('h3', NO, [[6, '@five', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['A cage for', 'an agent'], ['Limits in the code around it,', 'and a check of its work'], { on: 6, wait: '@build+800' }, '@cage+600', 104) + t.promise(92, 462, [['Five limits', '@five'], ['A check of the work', '@check'], ['A closed space', '@closed']], 6) };
  };
})();

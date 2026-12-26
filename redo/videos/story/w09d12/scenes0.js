/* Step 1, the opening in three parts: Zoe in the train, the terminal with her coding agent, and behind the scene her files. A copy with a thin broken line holds the agent. It opens the files of the copy, then it leaves the copy and opens her passwords.
   At the title the line gets solid, five bars come down, and the agent is back inside. */
(function () {
  var k = KIT, S = k.S, t = k.studio, F = ['Web page', 'Code', 'Tests'], H = 58, ST = 74, sc;
  var panel = function (B, T) {
    // a text in the middle keeps 14 units to both ends of its bar, so it stays inside the limits of the page
    var T0 = T; T = Object.assign({}, T0, { bar: function (id, x, y, w, h, s, o) { return o && o.mid ? T0.g(id, T0.bar(id + 'm', x, y, w, h, '', { fill: o.fill, sw: o.sw, r: o.r }) + T0.row(x + 14, y + h / 2 - 19, 38, s, o.z || 22, { b: o.b, c: o.c, w: w - 28, al: 'center' }), x + w / 2, y + h / 2) : T0.bar(id, x, y, w, h, s, o); } });
    var x = B.x + 16, w = B.w - 32, y = B.y + 120, bh = 280, fx = x + 16, fw = 144, ax = x + w - 16 - 104, py = y + bh + 54, i, bars = '';
    var file = function (id, v, s, on, r) { return T.bar(id, fx, v, fw, H, '', { fill: '#FFFFFF' }) + T.bar(id + 'c', fx, v, fw, H, '', { fill: on }) + (r ? T.bar(id + 'k', fx, v, fw, H, '', { fill: '#CFE8DF' }) : '') + T.row(fx, v, H, s, 23, { b: 1, w: fw, al: 'center' }); };
    for (i = 0; i < 5; i++) bars += T.g('i' + i, T.svg(T.box(x + 6 + i * (w - 24) / 4, y + 4, 12, bh - 8, 6, '#5F7FB8', 0)));
    return T.top('h1', '', 'A copy of the folder') + T.top('h2', '', 'It left the copy', T.CLAY) + T.top('h3', '5', 'limits in the code')
      + T.svg(T.dash(x, y, w, bh, 16)) + bars + T.g('fr', T.svg(T.box(x, y, w, bh, 16, 'none', 5, T.INK)))
      + T.bar('cl', x + w / 2 - 66, y + 10, 132, 38, 'The copy', { fill: '#F3F6FB', z: 22, mid: 1, sw: 0 })
      + F.map(function (q, n) { return file('f' + n, y + 58 + n * ST, q, '#C6D9F6'); }).join('')
      + T.t(x + 16, y + bh + 16, 'Not in the copy', 22, { c: T.MUT }) + file('pw', py, 'Passwords', '#F6D5CB', 1) + T.bar('o0', x, py + 74, w, 62, 'Her own files', { fill: '#F3F6FB', z: 23, mid: 1 }) + T.bar('o1', x, py + 74, w, 62, 'The agent opened it', { fill: '#F6D5CB', c: T.CLAY, z: 23, b: 1, mid: 1 }) + T.bar('o2', x, py + 74, w, 62, 'The agent cannot open it', { fill: '#CFE8DF', z: 23, b: 1, mid: 1 })
      + T.bar('ag', ax, y + 58, 104, H, 'Agent', { fill: T.BLUE, c: '#fff', b: 1, z: 25, mid: 1 });
  };
  // ---- the window: a coding agent in the terminal of Zoe, with the rows of the Claude Code window of the other films and no brand name. The words of the report are the real ones of step 2
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y;
    return T.t(x, y, 'Coding agent', 22, { b: 2, c: '#fff' }) + T.t(x, y + 27, '~/page', 20.5, { c: T.dark.dim })
      + T.you('w1', x, y + 70, w, ['The date on my page is', 'wrong. Please repair it.']) + T.did('w2', x, y + 156, 'Reads calendar.js') + T.did('w3', x, y + 192, 'Writes index.html') + T.did('w4', x, y + 228, 'Runs 2 tests') + T.did('w5', x, y + 264, 'Works in page-copy')
      + T.did('wd', x, y + 314, 'Date: 5 December', { ok: 1 }) + T.did('w6', x, y + 350, 'All tests are now passing', { ok: 1 }) + T.card2('w7', x, y + 402, w, 'Not in the report', 'passwords.txt', 'bad');
  };
  var OUT = 280 + 54 - 58;
  sc = k.scr({ id: 'z1', pair: 'zoe-train', clean: 1, dark: 1, title: 'Terminal', tag: 'Zoe, developer', sad: [4, '@password#2'], three: [0], off: [6, '@build'], ray: [1, '@asks'], x: 396, wide: 312, panelWidth: 324, shift: { x: 90 }, big: { x: 0 }, body: body, panel: panel });
  var NO = { o: 0 }, ON = { o: 1 };
  [['w1', 1, '@repair'], ['w2', 2, '@opens'], ['w3', 2, '@changes'], ['w4', 2, '@runs'], ['w5', 3, '@copy'], ['wd', 5, '@writes'], ['w6', 5, '@all'], ['w7', 5, '@not']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  sc.play('ag', {}, [[2, '@changes', { y: ST }, 480], [2, '@runs', { y: 2 * ST }, 480], [3, '@copy', { y: ST }, 480], [4, '@test', { y: 2 * ST }, 400], [4, '@leaves', { y: OUT }, 900], [6, '@cage', { y: 0 }, 800, 300]]);
  sc.fade('f0c', 0, [[2, '@opens', 1], [6, '@cage', 0]]); sc.fade('f1c', 0, [[2, '@changes', 1, 320, -300], [6, '@cage', 0]]); sc.fade('f2c', 0, [[2, '@runs', 1, 320, -300], [6, '@cage', 0]]);
  sc.fade('pwc', 0, [[4, '@opens', 1], [6, '@five', 0]]); sc.fade('pwk', 0, [[6, '@five', 1]]); sc.play('o0', {}, [[4, '@opens', NO, 140, -160]]); sc.play('o1', NO, [[4, '@opens', ON, 280, -320], [6, '@five', NO, 140]]); sc.play('o2', NO, [[6, '@five', ON, 280, -160]]);
  sc.play('fr', NO, [[6, '@cage', ON, 400, -100]]); [0, 1, 2, 3, 4].forEach(function (i) { sc.play('i' + i, { y: -60, o: 0 }, [[6, '@five', { y: 0, o: 1 }, 360, -i * 170]]); });
  sc.play('h1', {}, [[4, '@leaves', NO, 140, -500]]); sc.play('h2', NO, [[4, '@leaves', ON, 280, -660], [6, '@five', NO, 140]]); sc.play('h3', NO, [[6, '@five', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['A cage for', 'an agent'], ['Limits in the code around it,', 'and a check of its work'], { on: 6, wait: '@build+800' }, '@cage+600', 104) + t.promise(92, 462, [['Five limits', '@five'], ['A check of the work', '@check'], ['A closed space', '@closed']], 6) };
  };
})();

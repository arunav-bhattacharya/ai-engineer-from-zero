/* Step 1, the opening in three parts: Victor in a cafe, the window with the chat of the teams, and behind the scene the four possible tests as four equal flower pots, with three stems for three tries. Only the last pot has a result: both files together. The file that everybody copies was never tested alone.
   At the title each pot gets its three tests, and one can see which file helps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, ROW = ['No file', 'House rules', 'Skill', 'Both files'], WON = [[0, 1, 0], [1, 0, 0], [1, 0, 1], [1, 1, 1]], sc;      // WON: near the real rates of step 10 and 12: the skill helps, the house rules change nothing, and one try is luck
  // the panel: four equal flower pots on two shelves, one for each test. A pot has three stems, one for each try, and the result stands on top of the stem
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, cw = 166, X = function (i) { return x + (i % 2) * (w - cw); }, Y = function (i) { return B.y + 100 + Math.floor(i / 2) * 272; };
    var dot = function (i, j) { return [X(i) + cw / 2 + (j - 1) * 50, Y(i) + 30]; }, sub = function (id, i, s, c) { return T.g(id, T.t(X(i) - 6, Y(i) + 224, s, 21, { c: c || T.MUT, w: cw + 12, al: 'center', b: c ? 1 : 0 })); };
    var pot = function (i, c, c2) { var u = X(i), v = Y(i) + 114; return T.svg(d.shape('M' + (u + 6) + ' ' + (v + 24) + 'H' + (u + cw - 6) + 'L' + (u + cw - 15) + ' ' + (v + 90) + 'H' + (u + 15) + 'Z', c, 1.6) + T.box(u + 1, v, cw - 2, 24, 3, c2, 1.6)); };
    var stem = function (i, j) { var p = dot(i, j), a = p[0], b = p[1] + 58; return d.line('M' + a + ' ' + (p[1] + 19) + 'V' + (Y(i) + 114), 0, 1.8) + d.shape('M' + a + ' ' + b + 'c-5 -12 -12 -14 -20 -14c1 9 8 15 20 14zM' + a + ' ' + (b + 8) + 'c5 -12 12 -14 20 -14c-1 9 -8 15 -20 14z', d.c.mid, 1.2); };
    return T.top('h1', '', 'Which file helped?') + T.top('h2', '', 'Not tested one by one', T.CLAY) + T.top('h3', '', 'A fair test')
      + T.svg([0, 2].map(function (i) { return T.box(x - 8, Y(i) + 204, w + 16, 9, 2, d.c.mid, 1.4); }).join(''))
      + ROW.map(function (q, i) { return T.svg([0, 1, 2].map(function (j) { return stem(i, j); }).join('')) + T.g('a' + i, pot(i, '#fff', d.c.blue)) + T.g('u' + i, pot(i, '#C6D9F6', '#A9C4EE')) + T.g('x' + i, pot(i, d.c.clay, '#EDBFB0')) + T.g('g' + i, pot(i, d.c.green, '#AFD6C8')) + T.row(X(i), Y(i) + 140, 50, q, 22, { b: 1, w: cw, al: 'center' })
        + [0, 1, 2].map(function (j) { var p = dot(i, j); return T.svg('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="18" fill="#fff" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="6 5"/>') + T.g('d' + i + j, T.svg((WON[i][j] ? T.tick : T.cross)(p[0], p[1], 19)), p[0], p[1]); }).join(''); }).join('')
      + sub('s0', 0, 'Not tested', T.CLAY) + sub('s1', 1, 'Not tested', T.CLAY) + sub('s2', 2, 'Not tested', T.CLAY) + ['No change', 'One file', 'One file', 'Two files'].map(function (q, i) { return sub('o' + i, i, q); }).join('') + ['1 of 3 solved', '1 of 3 solved', '2 of 3 solved', '3 of 3 solved'].map(function (q, i) { return sub('e' + i, i, q); }).join('') + sub('c1', 1, 'It was this!') + sub('n1', 1, 'It did nothing', T.CLAY) + sub('c2', 2, 'No, this one!');
  };
  sc = k.scr({ id: 'v1', open: 1, pair: 'victor-cafe', clean: 1, title: 'Team chat', tag: 'Victor, developer', size: 22.5, sad: [4, '@nothing'], three: [0], off: [6, '@need'], cue: { want: ['10 better projects', [3, '@ten']], got: ['Nothing is better', [4, '@nothing']] }, ray: [1, '@gives'], x: 500, wide: 338, panelWidth: 350, shift: { x: -96 }, fade: 540, end: { x: -60, y: 0, s: 1 }, panel: panel,
    chat: [{ me: ['I gave my agent', 'two new files.'], on: [0, ''] }, { me: ['Every task is solved!'], on: [1, '@solves'] }, { me: ['The house rules did it.'], on: [2, '@house'] }, { from: 'Ten teams', it: ['Thanks! We copy them.'], think: [3, '@ten'], on: [3, '@copy'] }, { from: 'Ten teams', it: ['Nothing is better here.'], think: [3, '@projects'], on: [4, '@nothing'] }] });
  var NO = { o: 0 }, ON = { o: 1 };
  // row 4 is known from the first day. The other rows get their tests at the title
  var W = { 0: '@no', 1: '@alone', 2: '@alone', 3: '@both' };
  [0, 1, 2].forEach(function (j) { sc.play('d3' + j, { s: .4, o: 0 }, [[1, '@solves', { s: 1, o: 1 }, 260, -j * 200]]); [0, 1, 2].forEach(function (i) { sc.play('d' + i + j, { s: .4, o: 0 }, [[6, W[i], { s: 1, o: 1 }, 260, -j * 160 - (i === 2 ? 520 : 0)]]); }); });
  sc.fade('g3', 0, [[1, '@every', 1]]); sc.play('o3', {}, [[1, '@every', NO, 140]]); sc.play('e3', NO, [[1, '@every', ON, 260, -160]]); sc.fade('g0', 0, []); sc.fade('g1', 0, []); sc.fade('u0', 0, []); sc.fade('u3', 0, []); sc.fade('x2', 0, []); sc.fade('x3', 0, []);
  sc.fade('u1', 0, [[2, '@house', 1], [4, '@nothing', 0]]); sc.play('o1', {}, [[2, '@house', NO, 140]]); sc.play('c1', NO, [[2, '@house', ON, 260, -160], [4, '@nothing', NO, 140]]); sc.play('n1', NO, [[4, '@nothing', ON, 260, -160], [5, '@nobody', NO, 140, -180]]); sc.play('o0', {}, [[5, '@nobody', NO, 140]]); sc.play('o2', {}, [[4, '@other', NO, 140]]); sc.fade('x1', 0, [[4, '@nothing', 1], [5, '@nobody', 0]]);
  sc.fade('u2', 0, [[4, '@other', 1], [6, '@alone', 0]]); sc.play('c2', NO, [[4, '@other', ON, 260, -160], [5, '@nobody', NO, 140, -360]]);
  [0, 1, 2].forEach(function (i) { sc.play('s' + i, NO, [[5, '@nobody', ON, 260, -160 - i * 180], [6, W[i], NO, 140, i === 2 ? -520 : 0]]); sc.play('e' + i, NO, [[6, W[i], ON, 260, i === 2 ? -680 : -160]]); });
  sc.fade('x0', 0, []); sc.fade('g2', 0, [[6, '@alone', 1, 300, -900]]);
  sc.play('h1', {}, [[5, '@nobody', NO, 140]]); sc.play('h2', NO, [[5, '@nobody', ON, 280, -160], [6, '@fair', NO, 140]]); sc.play('h3', NO, [[6, '@fair', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['A fair', 'test'], ['Which file helps', 'your coding agent?'], { on: 6, wait: '@fair+300' }, '@each', 104) + t.promise(92, 462, [['Build the test', '@build'], ['Run it', '@run'], ['Read the result', '@read']], 7) };
  };
})();

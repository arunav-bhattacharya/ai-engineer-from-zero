/* Step 1, the opening in three parts: Victor in a cafe, the window with the chat of the teams, and behind the scene the four possible tests. Only the last row has a result: both files together. The file that everybody copies was never tested alone.
   At the title each row gets its three tests, and one can see which file helps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, ROW = ['No file', 'House rules', 'Skill', 'Both files'], H = 112, ST = 124, sc;
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 124;
    var dot = function (i, j) { return [x + w - 126 + j * 49, y + i * ST + H / 2]; }, sub = function (id, i, s, c) { return T.g(id, T.t(x + 16, y + i * ST + 62, s, 21, { c: c || T.MUT })); };
    return T.top('h1', '', 'Which file helped?') + T.top('h2', '', 'Not tested one by one', T.CLAY) + T.top('h3', '', 'A fair test')
      + ROW.map(function (q, i) { var v = y + i * ST, lay = function (c, f) { return T.bar(c + i, x, v, w, H, '', { fill: f }); }; return lay('a', '#F3F6FB') + lay('u', '#C6D9F6') + lay('x', '#F6D5CB') + lay('g', '#CFE8DF') + T.t(x + 16, v + 24, q, 26, { b: 1 })
        + [0, 1, 2].map(function (j) { var p = dot(i, j); return T.svg('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="18" fill="#fff" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="6 5"/>') + T.g('d' + i + j, T.svg((i > 1 ? T.tick : T.cross)(p[0], p[1], 19)), p[0], p[1]); }).join(''); }).join('')
      + sub('s0', 0, 'Not tested', T.CLAY) + sub('s1', 1, 'Not tested', T.CLAY) + sub('s2', 2, 'Not tested', T.CLAY) + ['No change', 'One file', 'One file', 'Two files'].map(function (q, i) { return sub('o' + i, i, q); }).join('') + ['Not solved', 'Not solved', 'Solved', 'Solved'].map(function (q, i) { return sub('e' + i, i, q); }).join('') + sub('c1', 1, 'It was this!') + sub('n1', 1, 'It did nothing', T.CLAY) + sub('c2', 2, 'No, this one!');
  };
  sc = k.scr({ id: 'v1', pair: 'victor-cafe', clean: 1, title: 'Team chat', tag: 'Victor, developer', size: 22.5, sad: [4, '@nothing'], three: [0], off: [6, '@need'], ray: [1, '@gives'], x: 500, wide: 338, panelWidth: 350, shift: { x: -96 }, fade: 540, end: { x: -60, y: 0, s: 1 }, panel: panel,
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

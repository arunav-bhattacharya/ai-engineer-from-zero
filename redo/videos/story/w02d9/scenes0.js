/* Step 1, the opening in three parts: Jack at his desk, the window with his test, and behind the scene his block of a language model. Three rows go in from above, one for each word. Three rows come out below: the size is right, but each row has the pieces of two words. At the end the pieces go to their right places. */
(function () {
  var k = KIT, S = k.S, t = k.studio, WORD = ['dog', 'bites', 'man'], FILL = ['#2E5FB4', '#C6D9F6', '#F3F6FB'], R = 60, RH = 50, ALL = [0, 1, 2, 3, 4, 5], IN = 122, OUT = 434, sc;
  // piece i: word i >> 1, half i % 2. The wrong cut gives the first three pieces to the left column and the others to the right one
  var goal = function (i) { return [i > 2 ? 1 : 0, i % 3]; }, half = 0;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, ok = function (id, v, s) { return T.g(id, T.svg(T.tick(x + 33, v + 15, 14)) + T.row(x + 60, v, 30, s, 24, { b: 1 })); };
    return T.svg(T.box(x, y, w, 118, 14, '#F3F6FB', 1.2)) + T.t(x + 18, y + 14, 'His test: three words', 21, { c: T.MUT }) + T.t(x + 18, y + 56, 'dog bites man', 28, { b: 2 })
      + T.svg(T.box(x, y + 136, w, 124, 14, '#F3F6FB', 1.2)) + T.g('w', T.row(x + 18, y + 136, 124, 'No result yet', 24, { c: T.MUT })) + ok('k1', y + 156, 'Right size') + ok('k2', y + 208, 'No error')
      + T.svg(T.box(x, y + 278, w, 266, 14, '#F3F6FB', 1.2) + '<path d="M' + (x + 24) + ' ' + (y + 334) + 'V' + (y + 480) + 'H' + (x + w - 22) + '" fill="none" stroke="#8496B8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>') + T.t(x + 18, y + 292, 'Mistakes in training', 21, { c: T.MUT })
      + T.g('ln', T.svg('<path d="M' + (x + 30) + ' ' + (y + 372) + 'l28-6 26 9 30-7 26 8 30-8 26 7 28-5 26 5" fill="none" stroke="#B24A31" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')) + T.g('ln2', T.svg(T.cross(x + 33, y + 514, 13)) + T.row(x + 58, y + 498, 32, 'It learns nothing', 23, { b: 2, c: T.CLAY }));
  };
  var panel = function (B, T) {
    var x = B.x + 18, w = B.w - 36, y = B.y, c = half = (w - 6) / 2, name = function (id, s) { return T.g(id, T.row(x, y + 318, 90, s, 28, { w: w, al: 'center', b: 1 })); };
    var tile = function (id, i, col, row, base) { return T.bar(id, x + col * (c + 6), y + base + row * R, c, RH, WORD[i >> 1], { fill: FILL[i >> 1], c: i < 2 ? '#fff' : '#17233F', mid: 1, z: 23, b: 1, r: 9 }); };
    var empty = function (base, s) { return T.svg('<rect x="' + x + '" y="' + (y + base) + '" width="' + w + '" height="' + (3 * R - 10) + '" rx="12" fill="#FBFCFE" stroke="#8496B8" stroke-width="1.6" stroke-dasharray="7 7"/>') + T.row(x, y + base, 3 * R - 10, s, 22, { w: w, al: 'center', c: T.MUT }); };
    return T.top('h1', '', 'One block') + T.top('h2', '', 'Two words in a row', T.CLAY) + T.top('h3', '', 'One word in a row', '#2F7D55')
      + T.g('e1', empty(IN, '3 rows go in')) + T.g('e2', empty(OUT, '3 rows come out'))
      + ALL.map(function (i) { return tile('i' + i, i, i % 2, i >> 1, IN); }).join('') + ALL.map(function (i) { var g = goal(i); return tile('o' + i, i, g[0], g[1], OUT); }).join('')
      + T.g('b', T.svg(T.box(x, y + 306, w, 114, 16, '#A9C4EE', 1.6))) + name('n1', 'The code of Jack') + name('n2', 'Decoder block')
      + T.g('bad', T.svg('<rect x="' + (x - 7) + '" y="' + (y + OUT - 7) + '" width="' + (w + 14) + '" height="' + (3 * R + 4) + '" rx="14" fill="none" stroke="#B24A31" stroke-width="3" stroke-dasharray="9 7"/>'));
  };
  sc = k.scr({ id: 'h1', pair: 'jack-office', clean: 1, title: 'Test of the block', tag: 'Jack, developer', sad: [4, '@two'], three: [0], off: [6, '@decoder'], ray: [1, '@builds'], x: 500, wide: 338, panelWidth: 350, shift: { x: -88 }, fade: 540, end: { x: -60, y: 0, s: 1 }, body: body, panel: panel });
  var OFF = { o: 0 }, ON = { o: 1 }, C = (350 - 36 - 6) / 2 + 6;
  sc.play('e1', {}, [[2, '@three', OFF, 200]]); sc.play('e2', {}, [[3, '@new', OFF, 200, 200]]);
  sc.play('b', {}, [[1, '@one', { y: -8 }, 240, 100], [1, '@one', { y: 0 }, 300]]); sc.play('n1', {}, [[6, '@block', OFF, 160, 100]]); sc.play('n2', OFF, [[6, '@block', ON, 260, -80]]);
  ALL.forEach(function (i) {
    var g = goal(i), col = i % 2, row = i >> 1, dx = (col - g[0]) * C, to = { x: dx, y: IN - OUT + (row - g[1]) * R }, mid = { x: dx, y: 338 - OUT - g[1] * R };
    sc.play('i' + i, { in: 1 }, [[2, '@' + WORD[row], {}, 300, 100 - col * 80]]);
    // down behind the block, there to the other column, and out below
    sc.play('o' + i, Object.assign({ o: 0 }, to), [[3, '@new', { o: 1 }, 20, 300 - (2 - row) * 160], [3, '@new', mid, 460], [3, '@new', { x: 0 }, 160], [3, '@new', { y: 0 }, 460], [4, '@each', { y: -7 }, 180, 0 - g[1] * 200], [4, '@each', { y: 0 }, 220], [7, '@test', { x: dx, y: (row - g[1]) * R }, 700, 300]]);
  });
  sc.play('bad', OFF, [[4, '@two', ON], [7, '@test', OFF, 200, 400]]); sc.play('w', {}, [[3, '@right', OFF, 160, 160]]); sc.play('k1', OFF, [[3, '@size', ON, 300, 200]]); sc.play('k2', OFF, [[3, '@error', ON, 300, 200]]);
  sc.play('ln', OFF, [[5, '@trains', ON, 500]]); sc.play('ln2', OFF, [[5, '@nothing', ON, 300, 100]]);
  sc.play('h1', {}, [[4, '@two', OFF, 160, 160]]); sc.play('h2', OFF, [[4, '@two', ON], [7, '@test', OFF, 160, 200]]); sc.play('h3', OFF, [[7, '@test', ON, 300, 0]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Decoder', 'block'], ['A text goes through many', 'of them in a language model'], { on: 6, wait: '@decoder+300' }, '@sends', 104) + t.promise(92, 462, [['Build one', '@build'], ['Find the silent fault', '@find'], ['Write the test for it', '@test']], 7) };
  };
})();

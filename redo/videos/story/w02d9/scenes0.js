/* Step 1, the opening in three parts: Jack at his desk, the terminal with block.py and train.py (the same runs as in step 2), and behind the scene his block of a language model as a real concrete block with a key and a slot. Three rows go in from above, one for each word. Three rows come out below: the size is right, but each row has the pieces of two words. At the title more blocks stand above and below it, and at the end the pieces go to their right places. */
(function () {
  var k = KIT, S = k.S, t = k.studio, WORD = ['dog', 'bites', 'man'], FILL = ['#2E5FB4', '#C6D9F6', '#F3F6FB'], R = 46, RH = 40, ALL = [0, 1, 2, 3, 4, 5], IN = 92, OUT = 500, BK = 326, BH = 80, sc;
  // piece i: word i >> 1, half i % 2. The wrong cut gives the first three pieces to the left column and the others to the right one
  var goal = function (i) { return [i > 2 ? 1 : 0, i % 3]; };
  k.dir = '';
  // the terminal: one run of the block, then the training. The loss must fall, but it stays
  var body = function (b, T) {
    var x = b.x, y = b.y, D = T.dark, ln = function (id, v, q, c) { return T.cmd('t' + id, x, y + v, q[0] === '$' ? q : q.replace(/ /g, '&nbsp;'), { c: c, z: 21 }); };
    return ln('a', 0, '$ uv run python block.py') + ln('b', 50, 'text:      Dog bites man', '#fff') + ln('c', 84, 'shape in:  (3, 8)', '#fff') + ln('d', 134, 'shape out: (3, 8)', '#fff') + T.did('te', x, y + 168, 'No error', { ok: 1 })
      + ln('f', 238, '$ uv run python train.py') + ln('g', 288, 'step  100   loss 2.31', '#fff') + ln('h', 322, 'step  500   loss 2.30', '#fff') + ln('i', 356, 'step 2000   loss 2.31', '#fff') + T.card2('tj', x, y + 420, b.w, 'The loss must fall', 'It learns nothing', 'bad');
  };
  // the panel has the shape of its topic: a concrete block seen from the front. Its key fits into the groove of the next one
  var panel = function (B, T) {
    var d = T.d, x = B.x + 8, w = B.w - 16, y = B.y, c = (w - 6) / 2, mid = x + w / 2, name = function (id, s) { return T.g(id, T.row(x, y + BK, BH, s, 27, { w: w, al: 'center', b: 1 })); };
    var tile = function (id, i, col, row, base) { return T.bar(id, x + col * (c + 6), y + base + row * R, c, RH, i < 2 ? 'Dog' : WORD[i >> 1], { fill: FILL[i >> 1], c: i < 2 ? '#fff' : '#17233F', mid: 1, z: 22.5, b: 1, r: 4 }); };
    var empty = function (base, s) { return T.svg('<rect x="' + x + '" y="' + (y + base) + '" width="' + w + '" height="' + (3 * R - 6) + '" rx="4" fill="#FBFCFE" stroke="#8496B8" stroke-width="1.6" stroke-dasharray="7 7"/>') + T.row(x, y + base, 3 * R - 6, s, 22, { w: w, al: 'center', c: T.MUT }); };
    var block = function (v, seed, fill) { var r = d.rnd(seed), k1 = 'l8 -9h104l8 9', top = y + v, bot = top + BH;
      return d.shape('M' + (x + 5) + ' ' + top + 'H' + (mid - 60) + k1 + 'H' + (x + w - 5) + 'l5 5V' + (bot - 5) + 'l-5 5H' + (mid + 60) + 'l-8 -9h-104l-8 9H' + (x + 5) + 'l-5 -5V' + (top + 5) + 'Z', fill, 1.7)
        + d.many(90, function (q) { var a = r(), b = r(), z = r(), X = x + 10 + (q % 18 + .15 + a * .7) * (w - 20) / 18, Y = top + 11 + (Math.floor(q / 18) + .1 + b * .8) * (BH - 22) / 5; return Math.abs(X - mid) < (seed === 7 ? 116 : 52) && (seed === 7 || Math.abs(Y - top - BH / 2) > 22) ? '' : d.disc(X, Y, .9 + z * 1.7, q % 4 ? '#8AA5D6' : '#fff', 0); }) + d.box(mid - 44, top - 6, 88, 6, 3, d.c.ink, 0) + d.box(mid - 44, bot - 8, 88, 6, 3, d.c.ink, 0); };
    var way = function (a, z) { return T.svg(d.arrow(mid, y + a, mid, y + z, '#8EA3C6', 4)); };
    return T.top('h1', '', 'One block') + T.top('h2', '', 'Two words in a row', T.CLAY) + T.top('h2b', '', 'Two words in a row') + T.top('h3', '', 'One word in a row', '#2F7D55')
      + T.g('e1', empty(IN, '3 rows go in')) + T.g('e2', empty(OUT, '3 rows come out')) + T.g('ar', way(IN + 3 * R + 12, BK - 24) + way(BK + BH + 14, OUT - 20))
      + ALL.map(function (i) { return tile('i' + i, i, i % 2, i >> 1, IN); }).join('') + ALL.map(function (i) { var g = goal(i); return tile('o' + i, i, g[0], g[1], OUT); }).join('')
      + T.g('b3', T.svg(block(BK + BH, 31, '#E4ECF9'))) + T.g('b', T.svg(block(BK, 7, '#BFD0EE'))) + T.g('b1', T.svg(block(BK - BH, 53, '#E4ECF9'))) + name('n1', 'The code of Jack') + name('n2', 'Decoder block')
      + T.g('bad', T.svg('<rect x="' + (x - 7) + '" y="' + (y + OUT - 7) + '" width="' + (w + 14) + '" height="' + (3 * R + 8) + '" rx="8" fill="none" stroke="#B24A31" stroke-width="3" stroke-dasharray="9 7"/>'));
  };  sc = k.scr({ id: 'h1', pair: 'jack-office', clean: 1, dark: 1, title: 'Terminal', open: 1, tag: 'Jack, developer', sad: [4, '@two'], three: [0], off: [6, '@decoder'], cue: { want: ['One word each row', [2, '@row']], got: ['Two words each row', [4, '@two']] }, ray: [1, '@builds'], x: 500, wide: 354, panelWidth: 350, shift: { x: -88 }, fade: 540, end: { x: -60, y: 0, s: 1 }, body: body, panel: panel });
  var OFF = { o: 0 }, ON = { o: 1 }, C = (350 - 16 - 6) / 2 + 6;
  sc.play('e1', {}, [[2, '@three', OFF, 200]]); sc.play('e2', {}, [[3, '@new', OFF, 200, 200]]);
  sc.play('b', {}, [[1, '@one', { y: -8 }, 240, 100], [1, '@one', { y: 0 }, 300]]); sc.play('n1', {}, [[6, '@block', OFF, 160, 100]]); sc.play('n2', OFF, [[6, '@block', ON, 260, -80]]);
  sc.play('ar', {}, [[6, '@many', OFF, 200, 200]]); sc.play('b1', { y: -16, o: 0 }, [[6, '@many', { y: 0, o: 1 }, 420]]); sc.play('b3', { y: 16, o: 0 }, [[6, '@many', { y: 0, o: 1 }, 420, -180]]);
  ALL.forEach(function (i) {
    var g = goal(i), col = i % 2, row = i >> 1, dx = (col - g[0]) * C, to = { x: dx, y: IN - OUT + (row - g[1]) * R }, mid = { x: dx, y: BK + (BH - RH) / 2 - OUT - g[1] * R };
    sc.play('i' + i, { in: 1 }, [[2, '@' + WORD[row], {}, 300, 100 - col * 80]]);
    // down behind the block, there to the other column, and out below
    sc.play('o' + i, Object.assign({ o: 0 }, to), [[3, '@new', { o: 1 }, 20, 300 - (2 - row) * 160], [3, '@new', mid, 460], [3, '@new', { x: 0 }, 160], [3, '@new', { y: 0 }, 460], [4, '@each', { y: -7 }, 180, 0 - g[1] * 200], [4, '@each', { y: 0 }, 220], [7, '@test', { x: dx, y: (row - g[1]) * R }, 700, 300]]);
  });
  sc.play('bad', OFF, [[4, '@two', ON], [7, '@test', OFF, 200, 400]]);
  [['b', 2, '@three'], ['c', 2, '@one'], ['d', 3, '@size'], ['e', 3, '@error'], ['f', 5, '@so'], ['g', 5, '@trains', -100], ['h', 5, '@hours', 250], ['i', 5, '@hours', -350], ['j', 5, '@nothing']].forEach(function (q) { sc.play('t' + q[0], { in: 1 }, [[q[1], q[2], {}, 300, q[3] || 0]]); });
  sc.play('h1', {}, [[4, '@two', OFF, 160, 160]]); sc.play('h2', OFF, [[4, '@two', ON], [6, '@decoder', OFF, 200]]); sc.play('h2b', OFF, [[6, '@decoder', ON, 200], [7, '@test', OFF, 160, 200]]); sc.play('h3', OFF, [[7, '@test', ON, 300, 0]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Decoder', 'block'], ['A text goes through many', 'of them in a language model'], { on: 6, wait: '@decoder+300' }, '@sends', 104) + t.promise(92, 462, [['Build one', '@build'], ['Find the silent fault', '@find'], ['Write the test for it', '@test']], 7) };
  };
})();

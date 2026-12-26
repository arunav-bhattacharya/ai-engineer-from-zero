/* Step 1, the opening in three parts: a customer at her kitchen table, the phone with one small question that waits, and behind the scene the AI model. Helper after helper comes out of it, until fifty blocks fill the panel, and all of them cost money.
   Then all helpers go away: one call was enough. At the title the five patterns stand below this one call, each with its calls. k.help3 is for step 12. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, N = 50, i, CNT = [1, 2, 3, 10, 20, 30, 40, 50], PAT = [['Chain', 4], ['Routing', 2], ['Parallel calls', 3], ['Lead with workers', 5], ['Writer and judge', 2]];
  k.help3 = function (id, kind) { return t.solid(id, '', 46, 38, kind || 'sky', { d: 30, r: 10 }); };
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, R = x + w, cw = (w - 32) / 5, s = T.top('h0', '', 'One question');
    s += CNT.map(function (n, j) { return T.top('k' + j, n, j ? 'AI helpers' : 'AI helper'); }).join('') + T.top('kx', '50', 'AI helpers to pay', T.CLAY) + T.top('k1c', '1', 'call was enough') + T.top('h5', '5', 'patterns and their calls');
    // fifty empty places, so the panel is never half empty
    var pl = ''; for (i = 0; i < N; i++) pl += T.box(x + i % 5 * (cw + 8), 240 + Math.floor(i / 5) * 42.4, cw, 35, 8, '#FAFBFE', 1.2, '#D3DDEE'); s += T.g('pl', T.svg(pl));
    // a helper: a block with a lens, because it looks for the date
    for (i = 0; i < N; i++) { var cx = x + i % 5 * (cw + 8), cy = 240 + Math.floor(i / 5) * 42.4, lens = '<circle cx="' + (cx + cw / 2 - 2) + '" cy="' + (cy + 15.5) + '" r="6.5" fill="#fff" stroke="' + T.INK + '" stroke-width="1.8"/><path d="m' + (cx + cw / 2 + 3) + ' ' + (cy + 20.5) + ' 6 6" stroke="' + T.INK + '" stroke-width="2.4" stroke-linecap="round"/>';
      s += T.g('a' + i, T.svg(T.box(cx, cy, cw, 35, 8, '#DCE7F8', 1.2)) + T.g('b' + i, T.svg(T.box(cx, cy, cw, 35, 8, '#F6D5CB', 1.2))) + T.svg(lens), cx + cw / 2, cy + 17); }
    s += T.bar('m', x, 164, w, 62, '', { fill: T.BLUE }) + T.g('mt', T.row(x + 18, 164, 62, 'AI model', 25, { c: '#fff', b: 1 })) + T.g('mr', T.row(R - 178, 164, 62, 'a real case', 21, { c: '#fff', w: 160, al: 'right' }));
    s += T.bar('one', x, 164, w, 62, '', { fill: '#CFE8DF' }) + T.g('ot', T.row(x + 18, 164, 62, 'One call: due on May 15', 24, { b: 1 })) + T.g('ok', T.svg(T.tick(R - 32, 195, 14)));
    return s + PAT.map(function (q, j) { var y = 240 + j * 85, c = ''; for (i = 0; i < q[1]; i++) c += T.g('c' + j + i, T.svg(T.box(R - 176 + i * 33, y + 24, 25, 28, 6, T.BLUE, 1))); return T.g('p' + j, T.svg(T.box(x, y, w, 76, 11, '#DCE7F8', 1.2)) + T.row(x + 18, y, 76, q[0], 23) + c); }).join('');
  };
  sc = k.scr({ id: 'o1', pair: 'cu7-kitchen', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [3, '@waits'], three: [2, '@takes'], off: [5, '@calls'], panel: panel,
    chat: [{ me: ['When is my', 'water bill due?'], on: [1, '@when'] }, { from: 'Bill app', it: ['...'], think: [1, '@due'], on: [99, 0] }] });
  // the helpers: three at their words, the others in one flow until the word "date"; when each one comes: [sentence, word, ms after it]
  var IN = function (n) { return n === 0 ? [2, '@helper', 0] : n === 1 ? [2, '@more', 0] : n === 2 ? [2, '@more#2', 0] : [3, '@soon', (n - 3) * 52]; };
  sc.play('h0', {}, [[2, '@helper', { o: 0 }, 10]]);
  CNT.forEach(function (n, j) { var a = IN(n - 1), z = j < 7 ? IN(CNT[j + 1] - 1) : [3, '@pay', 0]; sc.play('k' + j, { o: 0 }, [[a[0], a[1], { o: 1 }, 10, -a[2]], [z[0], z[1], { o: 0 }, 10, -z[2]]]); });
  sc.play('kx', { o: 0 }, [[3, '@pay', { o: 1 }, 10], [5, '@one', { o: 0 }, 160]]); sc.play('k1c', { o: 0 }, [[5, '@one', { o: 1 }, 260, -180], [6, '@five', { o: 0 }, 160]]); sc.play('h5', { o: 0 }, [[6, '@five', { o: 1 }, 260, -180]]);
  for (i = 0; i < N; i++) { var q = IN(i); sc.play('a' + i, { y: -26, o: 0 }, [[q[0], q[1], { y: 0, o: 1 }, 260, -q[2]], [5, '@one', { y: -26, o: 0 }, 220, -(N - 1 - i) * 13]]); sc.fade('b' + i, 0, [[3, '@pay', 1, 260, -i * 8]]); }
  sc.play('pl', {}, [[5, '@connect', { o: 0 }, 300, 100]]);
  sc.play('mr', { o: 0 }, [[4, '@really', { o: 1 }], [5, '@one', { o: 0 }, 160]]); sc.play('mt', {}, [[5, '@call', { o: 0 }, 160, -500]]); sc.fade('one', 0, [[5, '@call', 1, 320, -500]]); sc.play('ot', { o: 0 }, [[5, '@call', { o: 1 }, 260, -700]]); sc.play('ok', { o: 0 }, [[5, '@enough', { o: 1 }, 260, -300]]);
  PAT.forEach(function (q, j) { sc.play('p' + j, { in: 1 }, [[5, '@connect', {}, 300, 100 - j * 260]]); for (i = 0; i < q[1]; i++) sc.play('c' + j + i, { o: 0 }, [[6, '@price', { o: 1 }, 200, 200 - j * 90 - i * 60]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Agent', 'patterns'], ['The way you connect', 'calls to a model'], { on: 5, wait: '@is' }, '@pattern', 104) + t.promise(92, 474, [['Five patterns', '@five'], ['What each one costs', '@price'], ['The smallest that works', '@smallest']], 6) };
  };
})();

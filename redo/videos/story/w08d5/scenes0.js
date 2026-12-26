/* Step 1, the opening in three parts: a customer at her kitchen table, the phone with one small question that waits, and behind the scene a tree: below the AI model grow five branches with fifty small ends. Each end is a helper that looks for the one date, and all of them cost money.
   Then the tree goes away: one line to one call was enough. At the title the five patterns stand below this one call, each as its own small tree with its calls. k.help3 is for step 12. */(function () {
  var k = KIT, S = k.S, t = k.studio, sc, N = 50, i, CNT = [1, 2, 3, 10, 20, 30, 40, 50], PAT = [['Chain', 4], ['Routing', 2], ['Parallel calls', 3], ['Lead with workers', 5], ['Writer and judge', 2]];
  k.help3 = function (id, kind) { return t.solid(id, '', 46, 38, kind || 'sky', { d: 30, r: 10 }); };
  var panel = function (B, T) {
    var d = T.d, R = B.x + B.w, cx = B.x + B.w / 2, ry = B.y + 92, bus = ry + 66, s = T.top('h0', '', 'One question'), LN = T.INK, c, j;
    s += CNT.map(function (n, j) { return T.top('k' + j, n, j ? 'AI helpers' : 'AI helper'); }).join('') + T.top('kx', '50', 'AI helpers to pay', T.CLAY) + T.top('k1c', '1', 'call was enough') + T.top('h5', '5', 'patterns and their calls');
    // the tree: end i stands in row r on branch b, left or right of its stem. It brings its own piece of the branch with it
    for (i = 0; i < N; i++) { var r = Math.floor(i / 10), b = Math.floor(i % 10 / 2), X = B.x + 45 + b * 90.5, Y = ry + 88 + r * 91, ex = i % 2 ? X + 8 : X - 38, my = Y + 30;
      var way = (i % 2 ? '' : r ? 'M' + X + ' ' + (my - 91) + 'V' + my : 'M' + cx + ' ' + (ry + 50) + 'V' + bus + 'H' + X + 'V' + my) + 'M' + X + ' ' + my + 'H' + (i % 2 ? ex : ex + 30);
      var card = function (f) { return T.box(ex, Y, 30, 60, 3, f, 1.3) + d.disc(ex + 13.5, Y + 18, 6, '#fff', 1.7) + d.line('M' + (ex + 18) + ' ' + (Y + 22.5) + 'l5 5', 0, 2.2) + d.line('M' + (ex + 7) + ' ' + (Y + 39) + 'h16m-16 8h10', '#7D93BD', 1.8); };
      s += T.g('a' + i, T.svg(d.line(way, LN, 1.8) + card('#DCE7F8')) + T.g('b' + i, T.svg(card('#F6D5CB')))); }
    s += T.g('one', T.svg(d.line('M' + cx + ' ' + (ry + 50) + 'V' + (ry + 78), d.c.ok, 3) + T.box(cx - 170, ry + 76, 340, 52, 4, d.c.green, 1.5)) + T.row(cx - 152, ry + 76, 52, 'One call: due on May 15', 24, { b: 1 }) + T.g('ok', T.svg(T.tick(cx + 144, ry + 102, 13))));
    s += T.svg(T.box(cx - 100, ry, 200, 50, 4, T.BLUE, 1.5)) + T.row(cx - 100, ry, 50, 'AI model', 25, { c: '#fff', b: 1, w: 200, al: 'center' }) + T.g('mr', T.row(R - 116, ry, 50, 'a real case', 21, { c: T.MUT, w: 116, al: 'right' }));
    // the five patterns, each a small tree: n = its places (x, y), use = the places that are a call, w = its lines
    var gx = R - 100, up = function (a) { return 'M0 -10V0' + a.map(function (q) { return 'M0 0H' + q + 'V10'; }).join(''); };
    var SH = [{ n: [[-75, 0], [-25, 0], [25, 0], [75, 0]], w: 'M-75 0H75' }, { n: [[0, -18], [-50, 18], [0, 18], [50, 18]], use: [0, 3], w: up([-50, 0, 50]) }, { n: [[-50, 0], [0, 0], [50, 0]], w: 'M0 -28V-20M-50 0V-20H50V0M0 -20V20M-50 0V20H50V0M0 20V28' }, { n: [[0, -18], [-75, 18], [-25, 18], [25, 18], [75, 18]], w: up([-75, -25, 25, 75]) }, { n: [[-40, 0], [40, 0]], w: 'M-40 0V-24H40V-15M40 0V24H-40V15M36 -20l4 5 4 -5M-44 20l4 -5 4 5' }];
    return s + PAT.map(function (q, j) { var y = ry + 148 + j * 79, h = SH[j], cy = y + 39, sq = function (z, f) { return T.box(gx + z[0] - 11, cy + z[1] - 11, 22, 22, 3, f, 1.4); }, use = h.use || h.n.map(function (_, a) { return a; });
      return T.g('p' + j, T.svg(d.line('M' + B.x + ' ' + y + 'H' + R, '#BFD0EE', 1.3) + '<g transform="translate(' + gx + ' ' + cy + ')">' + d.line(h.w, T.INK, 1.8) + '</g>' + h.n.map(function (z) { return sq(z, '#fff'); }).join('')) + T.row(B.x + 2, y, 78, q[0], 24, { b: 1 }) + use.map(function (z, a) { return T.g('c' + j + a, T.svg(sq(h.n[z], T.BLUE))); }).join('')); }).join('');
  };
  sc = k.scr({ id: 'o1', open: 1,
 pair: 'cu7-kitchen', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [3, '@waits'], three: [2, '@takes'], off: [5, '@calls'], cue: { want: ['One quick answer', [1, '@small']], got: ['50 helpers, one date', [3, '@fifty']] }, panel: panel,
    chat: [{ me: ['When is my', 'water bill due?'], on: [1, '@when'] }, { from: 'Bill app', it: ['...'], think: [1, '@due'], on: [99, 0] }] });
  // the helpers: three at their words, the others in one flow until the word "date"; when each one comes: [sentence, word, ms after it]
  var IN = function (n) { return n === 0 ? [2, '@helper', 0] : n === 1 ? [2, '@more', 0] : n === 2 ? [2, '@more#2', 0] : [3, '@soon', (n - 3) * 52]; };
  sc.play('h0', {}, [[2, '@helper', { o: 0 }, 10]]);
  CNT.forEach(function (n, j) { var a = IN(n - 1), z = j < 7 ? IN(CNT[j + 1] - 1) : [3, '@pay', 0]; sc.play('k' + j, { o: 0 }, [[a[0], a[1], { o: 1 }, 10, -a[2]], [z[0], z[1], { o: 0 }, 10, -z[2]]]); });
  sc.play('kx', { o: 0 }, [[3, '@pay', { o: 1 }, 10], [5, '@one', { o: 0 }, 160]]); sc.play('k1c', { o: 0 }, [[5, '@one', { o: 1 }, 260, -180], [6, '@five', { o: 0 }, 160]]); sc.play('h5', { o: 0 }, [[6, '@five', { o: 1 }, 260, -180]]);
  for (i = 0; i < N; i++) { var q = IN(i); sc.play('a' + i, { y: -8, o: 0 }, [[q[0], q[1], { y: 0, o: 1 }, 260, -q[2]], [5, '@one', { y: 0, o: 0 }, 220, -(N - 1 - i) * 13]]);
 sc.fade('b' + i, 0, [[3, '@pay', 1, 260, -i * 8]]); }
  sc.play('mr', { o: 0 }, [[4, '@really', { o: 1 }], [5, '@one', { o: 0 }, 160]]); sc.play('one', { o: 0 }, [[5, '@call', { o: 1 }, 320, -700]]);
 sc.play('ok', { o: 0 }, [[5, '@enough', { o: 1 }, 260, -300]]);
  PAT.forEach(function (q, j) { sc.play('p' + j, { in: 1 }, [[5, '@connect', {}, 300, 100 - j * 260]]); for (i = 0; i < q[1]; i++) sc.play('c' + j + i, { o: 0 }, [[6, '@price', { o: 1 }, 200, 200 - j * 90 - i * 60]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Agent', 'patterns'], ['The way you connect', 'calls to a model'], { on: 5, wait: '@is+400' }, '@pattern', 104) + t.promise(92, 474, [['Five patterns', '@five'], ['What each one costs', '@price'], ['The smallest that works', '@smallest']], 6) };
  };
})();

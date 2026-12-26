/* Step 1, the opening in three parts: Kate at home in the evening, the window of her app, and behind the scene what the model reads. Each column is one question: the full column before it, and one new line. The first line is in each column, in red: twenty times read and paid.
   At the title, with a cache, the old lines are green and cheap, and only the new line of each column has the full price. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, HT = [1, 2, 3, 4, 5, 6, 8], NQ = ['1', '2', '3', '4', '5', '6', '20'], CW = 39, CP = 45, RP = 46, RH = 40, BASE = 552;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, ask = [['Where is my tea?', 'It comes on Friday.'], ['Can I change it?', 'Yes, until Thursday.'], ['And the price?', 'It stays the same.']];
    return ask.map(function (q, i) { var v = y + 4 + i * 126; return T.g('q' + i, T.svg(T.box(x + w - 208, v, 208, 48, 19, T.BLUE, 0)) + T.row(x + w - 208, v, 48, q[0], 22, { c: '#fff', w: 208, al: 'center' })) + T.g('a' + i, T.svg(T.box(x, v + 58, 226, 48, 19, '#E8EDF5', 0)) + T.row(x, v + 58, 48, q[1], 22, { w: 226, al: 'center' })); }).join('')
      + T.g('inv', T.svg(T.box(x, y + 4, w, 196, 13, '#F6D5CB', 1.3)) + T.t(x + 18, y + 18, 'Invoice of the month', 22, { c: T.MUT }) + T.t(x + 18, y + 46, '$400', 58, { b: 2, c: T.CLAY }) + T.row(x + 18, y + 128, 32, 'Your plan: $100', 23)) + T.g('four', T.row(x + 18, y + 160, 32, '4 times higher', 23, { b: 1, c: T.CLAY }))
      + T.g('wait', T.svg(T.box(x, y + 216, w, 140, 13, '#F3F6FB', 1.2)) + T.t(x + 18, y + 230, 'A customer', 22, { c: T.MUT }) + T.row(x + 18, y + 262, 34, 'I still wait for', 24) + T.row(x + 18, y + 296, 34, 'my answer …', 24));
  };
  var panel = function (B, T) {
    var x = B.x + 28, w = B.w - 46, s = '', X = function (j) { return x + j * CP - (j > 5 ? -4 : 0); };
    HT.forEach(function (n, j) {
      var col = '', i, V = function (i) { return BASE - i * RP; }, cell = function (i, c) { return T.box(X(j), V(i), CW, RH, 8, c, 1.2); }, all = function (c, a, b) { var q = ''; for (i = a; i < b; i++) q += cell(i, c); return T.svg(q); };
      col += T.g('o' + j, all(j ? '#C6D9F6' : T.BLUE, 0, n - (j ? 1 : 0)) + (j ? '' : T.row(X(0), V(0), RH, '1', 23, { b: 1, w: CW, al: 'center', c: '#fff' })) + T.g('r' + j, T.svg(cell(0, '#F6D5CB')) + (j ? '' : T.deco(T.row(X(0), V(0), RH, '1', 23, { b: 1, w: CW, al: 'center' })))) + (j ? T.g('k' + j, all('#CFE8DF', 0, n - 1)) : '') + (j ? T.row(X(j), V(0), RH, '1', 23, { b: 1, w: CW, al: 'center' }) : ''));
      if (j) col += T.g('t' + j, T.svg(cell(n - 1, T.BLUE)));
      s += col + T.g('n' + j, T.row(X(j), BASE + RH + 6, 30, NQ[j], 22, { w: CW, al: 'center' }));
    });
    return T.top('h0', '', 'The model reads') + T.top('h1', '20', 'times it read line 1', T.CLAY) + T.top('h2', '', 'Only the new line') + T.svg(T.box(x, 172, 26, 26, 7, T.BLUE, 1.2)) + T.row(x + 38, 170, 30, 'New line', 22) + T.svg(T.box(x, 210, 26, 26, 7, '#C6D9F6', 1.2)) + T.g('l0', T.row(x + 38, 208, 30, 'Read again', 22)) + T.g('l1', T.svg(T.box(x, 210, 26, 26, 7, '#CFE8DF', 1.2)) + T.row(x + 38, 208, 30, 'From the cache', 22)) + s + T.g('lab', T.row(x, BASE + RH + 32, 28, 'Questions of one chat', 21, { c: T.MUT }));
  };
  sc = k.scr({ id: 'k1', pair: 'kate-home', clean: 1, title: 'Chat of the tea shop', tag: 'Kate, developer', sad: [4, '@four'], three: [0], off: [6, '@cost'], ray: [1, '@chat'], x: 424, wide: 332, panelWidth: 350, shift: { x: 132 }, big: { x: 0 }, fade: 600, body: body, panel: panel });
  // the window: three questions with their answers; then the invoice and a customer who waits
  sc.play('q0', {}, [[4, '@month', { o: 0 }, 180, 300]]); sc.play('a0', { in: 1 }, [[1, '@answers', {}, 300], [4, '@month', { o: 0 }, 180, 300]]);
  [[2, '@new', '@question'], [2, '@first', '@line']].forEach(function (q, i) { sc.play('q' + (i + 1), { in: 1 }, [[q[0], q[1], {}, 280, 200], [4, '@month', { o: 0 }, 180, 300]]); sc.play('a' + (i + 1), { in: 1 }, [[q[0], q[2], {}, 280, -350], [4, '@month', { o: 0 }, 180, 300]]); });
  sc.play('inv', { in: 1 }, [[4, '@month', {}, 320]]); sc.play('four', { in: 1 }, [[4, '@four', {}, 300]]); sc.play('wait', { in: 1 }, [[5, '@customers', {}, 320]]);
  // the columns
  var G = [0, [2, '@new', 0], [2, '@model', 0], [2, '@first', 100], [3, '@twenty', 300], [3, '@twenty', -300], [3, '@twenty', -900]];
  HT.forEach(function (n, j) {
    var q = G[j]; if (j) { sc.play('o' + j, { x: -CP, o: 0 }, [[q[0], q[1], { o: 1 }, 30, q[2]], [q[0], q[1], { x: 0 }, 420, q[2]]]); sc.play('t' + j, { y: -50, o: 0 }, [[q[0], q[1], { y: 0, o: 1 }, 320, q[2] - 420], [7, '@pay', { y: -10 }, 180, -j * 90], [7, '@pay', { y: 0 }, 200]]); sc.play('n' + j, { o: 0 }, [[q[0], q[1], { o: 1 }, 200, q[2] - 300]]); sc.fade('k' + j, 0, [[6, '@caching', 1, 300, -j * 130]]); }
    sc.fade('r' + j, 0, [[3, '@first', 1, 240, -j * 150], [6, '@caching', 0, 300, -j * 130]]);
  });
  sc.play('l0', {}, [[6, '@caching', { o: 0 }, 160]]); sc.play('l1', { o: 0 }, [[6, '@caching', { o: 1 }, 250, -100]]);
  sc.play('h0', {}, [[3, '@first', { o: 0 }, 160, 200]]); sc.play('h1', { o: 0 }, [[3, '@first', { o: 1 }, 250], [6, '@cost', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[6, '@caching', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 60, ['Cost,', 'latency,', 'caching'], ['What you pay, how long you wait,', 'and how to keep finished work'], { on: 6, wait: '@cost+300' }, '@latency', 96) + t.promise(92, 500, [['What you pay for', '@pay'], ['How a cache cuts the price', '@cache'], ['What breaks it', '@breaks']], 7) };
  };
})();

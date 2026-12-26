/* Step 1, the opening in three parts: a customer in his armchair, the phone with the chat, and behind the scene a filing cabinet with three drawers, your database; the AI model stands outside. The real bill comes out of a drawer and goes back: a lock, the model cannot look in there,
   and it invents an amount. Then the model asks, your code opens the drawer, and the right amount goes up to the model. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the panel is a locked filing cabinet with three drawers. The model stands outside, on a board above it. An open drawer comes forward, and the bill rises out of it
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, my = B.y + 92, c = B.y + 290, H = 96, G = 104, X = x + 14, W = w - 28, mid = x + w / 2, bx = X + 34, bw = W - 68, by = c + 12;
    var drawer = function (id, i, s) {
      var v = by + i * G; return T.g(id, T.svg(T.box(X, v, W, H, 4, '#F4F7FC', 1.5) + T.box(X + 7, v + 7, W - 14, H - 14, 2, 'none', 1, '#A9B9D6') + T.box(mid - 84, v + 15, 168, 38, 3, '#BFD0EE', 1.3) + T.box(mid - 78, v + 20, 156, 28, 1, '#fff', .9) + d.disc(mid - 96, v + 34, 2.6, '#fff', 1.1) + d.disc(mid + 96, v + 34, 2.6, '#fff', 1.1)
        + d.shape('M' + (mid - 44) + ' ' + (v + 63) + 'h88v8a10 10 0 0 1 -10 10h-68a10 10 0 0 1 -10 -10z', '#BFD0EE', 1.4) + d.line('M' + (mid - 34) + ' ' + (v + 69) + 'h68', T.INK, 1.1)) + T.row(mid - 78, v + 20, 28, s, 22, { b: 1, w: 156, al: 'center' }), mid, v + H / 2);
    };
    var bill = function (id, fill) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + T.svg(T.box(bx, by, bw, H, 2, fill, 1.5)) + '</div>'; };
    var say = function (id, s, fill, col) { return T.g(id, T.svg(T.box(x + w - 186, my + 12, 172, 46, 4, fill, 1.3)) + T.row(x + w - 186, my + 12, 46, s, 27, { b: 2, c: col, w: 172, al: 'center' }), x + w - 100, my + 35); };
    return T.top('h1', '', 'Your database') + T.top('h2', '', 'The model cannot look in') + T.top('h3', '', 'Your code gets the bill')
      + T.svg(T.box(x + 8, my, w - 16, 70, 8, '#DCE6F6', 1.6) + T.box(x + w - 186, my + 12, 172, 46, 4, '#fff', 1.3) + T.box(x, my + 70, w, 9, 1, '#BFD0EE', 1.3)) + T.row(x + 28, my, 70, 'AI model', 25, { b: 1 })
      + T.svg(T.box(x + 22, B.y + 616, 44, 15, 1, '#BFD0EE', 1.3) + T.box(x + w - 66, B.y + 616, 44, 15, 1, '#BFD0EE', 1.3) + T.box(x, c, w, 328, 5, '#BFD0EE', 1.8) + d.many(3, function (i) { return T.box(X, by + i * G, W, H, 3, '#24345A', 0); }))
      + T.g('bi', bill('b0', '#FFFFFF') + bill('b1', '#CFE8DF') + T.g('bt', T.t(bx + 18, by + 14, 'Power bill', 24) + T.t(bx + 18, by + 49, 'BILL-1001', 21, { c: T.MUT }) + T.row(bx + bw - 188, by + 2, 88, '$84.20', 40, { b: 2, w: 170, al: 'right' })), bx + bw / 2, by + H / 2)
      + drawer('d2', 1, 'Customers') + drawer('d3', 2, 'Payments') + drawer('d1', 0, 'Bills') + T.g('lk', T.svg(d.lock(X + W - 48, by + 47, 1.25, d.c.red)), X + W - 48, by + 47)
      + say('w1', '$54.32', '#F6D5CB', T.CLAY) + say('w2', '$84.20', '#CFE8DF')
      + T.bar('fe', x + 60, B.y + 208, w - 120, 50, 'Next month: a late fee', { fill: '#F6D5CB', z: 23, mid: 1, r: 3 }) + T.bar('rq', mid - 105, B.y + 192, 210, 48, 'Get the bill', { fill: T.BLUE, c: '#FFFFFF', mid: 1, z: 23, r: 3, b: 1 });
  };
  sc = k.scr({ id: 'b1', open: 1, pair: 'cu2-lamp', clean: 1, tag: 'Customer', app: 'Bill app', sad: [3, '@but', 0], three: [3, '@real'], off: [6, '@tool'], cue: { want: ['$84.20', [3, '@eighty']], got: ['$54.32', [3, '@but']] }, panel: panel,
    chat: [{ me: ['How much is', 'my power bill?'], on: [1, '@how'] }, { from: 'AI model', it: ['$54.32'], think: [1, '@bill'], on: [2, '@fifty'] }, { bad: 'Wrong', on: [3, '@but'] }] });
  // the drawer comes a little forward, and the bill rises out of it. When it is shut, a lock hangs on it
  sc.play('d1', {}, [[3, '@dollars', { s: 1.03 }, 300, 100], [4, '@cannot', { s: 1 }, 300, -300], [6, '@code', { s: 1.03 }, 260, 200]]);
  sc.play('bi', {}, [[3, '@dollars', { y: -94 }, 600, -100], [4, '@cannot', { y: 0 }, 500, 100], [6, '@code', { y: -94 }, 560, 60]]);
  sc.play('lk', { s: 1.3, o: 0 }, [[4, '@cannot', { s: 1, o: 1 }, 220, -620], [6, '@code', { o: 0 }, 160, 360]]);
  // words that lie behind a drawer are not there: the check would find two texts at one place
  sc.fade('bt', 0, [[3, '@dollars', 1, 60, 0], [4, '@cannot', 0, 60, -440], [6, '@code', 1, 60, 60]]);
  sc.fade('b1', 0, [[6, '@gets', 1]]);
  sc.play('w1', { o: 0 }, [[4, '@invents', { o: 1 }], [6, '@gets', { o: 0 }, 200, 100]]);
  sc.play('w2', { y: 129, o: 0 }, [[6, '@gets', { o: 1 }, 160, 100], [6, '@gets', { y: 0 }, 700, -60]]);
  sc.play('fe', { in: 1 }, [[5, '@late', {}], [6, '@way', { o: 0 }, 220]]);
  sc.play('rq', { o: 0 }, [[6, '@asks', { o: 1 }, 260, 100], [6, '@code', { y: 70, o: 0 }, 420, 480]]);
  sc.play('h1', {}, [[4, '@cannot', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@cannot', { o: 1 }, 260, -100], [6, '@code', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[6, '@code', { o: 1 }, 260, -100]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Tool', 'calling'], ['The model asks for a fact,', 'and your code gets it'], { on: 6, wait: '@tool+650' }, '@model', 104) + t.promise(92, 462, [['How the model asks', '@asks'], ['What your code checks', '@code'], ['When no call is necessary', '@necessary']], 7) };
  };
})();

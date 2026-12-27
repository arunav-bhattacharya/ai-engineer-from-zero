/* Step 1, the opening in three parts: Leo on a bench in the station, the phone with a busy server, and behind the scene the memory of this server as the front of a house by night. Twelve chats have a full floor each, and only one window of it is in use. At the title each chat takes only one window:
   forty chats fit, and Leo is one of them. The sizes are the real ones of steps 2 and 6: 1,500 of 8,000 tokens, 12 chats and 28 in the line. */
(function () {
  var k = KIT, S = k.S, t = k.studio, N = 12, COL = 5, H = 27, STEP = 35.5, LEO = 12, ALL = 40, sc;
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, top = B.y + 92, x0 = x + 32, w0 = w - 64, y = top + 26, cw = 60, gp = (w0 - COL * cw) / (COL - 1), X = function (i) { return x0 + (i % COL) * (cw + gp); }, Y = function (i) { return y + Math.floor(i / COL) * STEP; }, s = '', i, G = B.y + 632, by = y + N * STEP + 6, cx = x + w / 2;
    // a window with its sill; dark = nobody is in, lit = a chat is in it. The frames of the empty ones turn to clay
    var pane = function (a, b, f, st) { return T.box(a, b, cw, H, 0, f, 1.4, st) + T.box(a - 3, b + H, cw + 6, 4, 0, st, 0); }, dark = function (a, b, st) { return pane(a, b, '#1A2747', st) + d.line('M' + (a + cw / 2) + ' ' + b + 'v' + H, st, 1.4); }, foot = function (id, c, q, col) { return T.g(id, T.svg(T.box(x0, by, w0, 42, 2, c, 1.2)) + T.row(x0, by, 42, q, 24, { b: 1, c: col, w: w0, al: 'center' })); };
    PX = function (i) { return { x: X(i) - x0, y: Y(i) - (y + i * STEP) }; };
    for (i = 0; i < N; i++) (function (i) { s += T.g('r' + i, T.svg(d.many(COL, function (q) { return dark(X(q), y + i * STEP, '#7F92BC'); })) + T.g('e' + i, T.svg(d.many(COL - 1, function (q) { return dark(X(q + 1), y + i * STEP, '#E2937F'); })))); })(i);
    for (i = N; i < ALL; i++) s += T.g('c' + i, T.svg(pane(X(i), Y(i), i === LEO ? T.BLUE : d.c.green, '#fff')) + T.row(X(i), Y(i), H, i === LEO ? 'Leo' : i + 1, i === LEO ? 22 : 20.5, { c: i === LEO ? '#FFFFFF' : '', b: i === LEO ? 2 : 1, w: cw, al: 'center' }), X(i) + cw / 2, Y(i) + H / 2);
    for (i = 0; i < N; i++) s += T.g('c' + i, T.svg(pane(x0, y + i * STEP, '#C6D9F6', '#fff')) + T.row(x0, y + i * STEP, H, i + 1, 20.5, { w: cw, al: 'center', b: 1 }), x0 + cw / 2, y + i * STEP + H / 2);      // the words keep 80 from the edge of the page
    var house = T.box(x + 14, top + 10, w - 28, G - top - 16, 0, '#24345A', 1.5) + T.box(x + 6, top + 5, w - 12, 9, 0, d.c.mid, 1.4) + T.box(x, top - 4, w, 9, 0, d.c.mid, 1.4) + T.box(cx - 34, G - 34, 68, 28, 0, d.c.mid, 1.4) + d.line('M' + cx + ' ' + (G - 34) + 'v28', 0, 1.4) + d.disc(cx - 6, G - 19, 1.8, T.INK, 0) + d.disc(cx + 6, G - 19, 1.8, T.INK, 0) + T.box(x, G - 6, w, 7, 0, d.c.mid, 1.4);
    return T.top('h1', '12', 'chats have a place') + T.top('h2', '17%', 'in use, the rest is empty', T.CLAY) + T.top('h2n', '17%', 'in use, the rest is empty') + T.top('h3', '40', 'chats, the same memory') + T.svg(house) + s + foot('b1', d.c.pale, 'One floor = the longest text') + foot('b2', d.c.clay, 'No place for Leo', T.CLAY) + foot('b3', d.c.green, 'And more chats fit');
  }, PX;
  sc = k.scr({ id: 'k1', open: 1, pair: 'leo-phone', clean: 1, big: { x: 0 }, tag: 'Leo, customer', app: 'Bill app', sad: [2, '@wait'], three: [3, '@run'], off: [5, '@each'], cue: { want: ['Yes or no', [1, '@paid']], got: ['Busy, please wait', [2, '@busy']] }, panel: panel,
    chat: [{ me: ['Is my water', 'bill paid?'], on: [1, '@asks'] }, { from: 'AI model', it: ['Busy.', 'Please wait.'], think: [2, '@server'], on: [2, '@busy'] }, { bad: 'No answer', on: [4, '@nothing'] }] });
  sc.play('h1', {}, [[4, '@most', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@most', { o: 1 }, 260, -100], [5, '@each', { o: 0 }, 180]]); sc.play('h2n', { o: 0 }, [[5, '@each', { o: 1 }, 180], [5, '@many', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[5, '@many', { o: 1 }, 260, -100]]);
  sc.play('b1', { in: 1 }, [[3, '@longest', {}], [4, '@leo', { o: 0 }, 160, 100]]); sc.play('b2', { o: 0 }, [[4, '@leo', { o: 1 }, 260, -80], [5, '@only', { o: 0 }, 200]]); sc.play('b3', { o: 0 }, [[5, '@fit', { o: 1 }, 300, -500]]);
  var i; for (i = 0; i < ALL; i++) (function (i) {
    if (i < N) {
      sc.play('r' + i, { o: 0 }, [[3, '@place', { o: 1 }, 260, 100 - i * 60]]); sc.play('e' + i, { o: 0 }, [[4, '@empty', { o: 1 }, 220, 200 - i * 50], [5, '@only', { o: 0 }, 200]]);
      var p = PX(i); sc.play('c' + i, { in: 1 }, [[3, '@run', {}, 260, -650 - i * 60], [5, '@only', { x: p.x, y: p.y }, 700, -260 - i * 25]]);
    } else sc.play('c' + i, { s: .7, o: 0 }, [[5, '@many', { s: 1, o: 1 }, 240, -(i - N) * 45]]);
  })(i);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['KV cache', 'blocks'], ['Each chat takes only', 'the memory that it needs'], { on: 5, wait: '@each+800' }, '@takes+700', 104) + t.promise(92, 462, [['What fills the memory', '@fills'], ['How blocks help', '@blocks'], ['Which limit makes people wait', '@limit']], 6) };
  };
})();

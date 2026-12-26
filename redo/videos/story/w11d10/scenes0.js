/* Step 1, the opening in three parts: Leo on a bench in the station, the phone with a busy server, and behind the scene the memory of this server. Twelve chats have a full row each and fill only its first part. At the title each chat takes only what it needs:
   forty chats fit, and Leo is one of them. The sizes are the real ones of steps 2 and 6: 1,500 of 8,000 tokens, 12 chats and 28 in the line. */
(function () {
  var k = KIT, S = k.S, t = k.studio, N = 12, COL = 5, H = 32, STEP = 37, LEO = 12, ALL = 40, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 122, cw = (w - (COL - 1) * 8) / COL, X = function (i) { return x + (i % COL) * (cw + 8); }, Y = function (i) { return y + Math.floor(i / COL) * STEP; }, s = '', i, by = y + N * STEP + 5, foot = function (id, c, q, col) { return T.g(id, T.svg(T.box(x, by, w, 43, 11, c, 1.2)) + T.row(x + 12, by, 43, q, 23, { b: 1, c: col, w: w - 24, al: 'center' })); };
    PX = function (i) { return { x: X(i) - x, y: Y(i) - (y + i * STEP) }; };
    for (i = 0; i < N; i++) s += T.g('r' + i, T.svg(T.dash(x, y + i * STEP, w, H, 9)) + T.g('e' + i, T.row(x + w - 128, y + i * STEP, H, 'empty', 20.5, { c: T.CLAY, w: 112, al: 'right' })));
    for (i = N; i < N * COL; i++) s += T.g('f' + i, T.svg(T.dash(X(i), Y(i), cw, H, 9)));
    for (i = N; i < ALL; i++) s += T.g('c' + i, T.svg(T.box(X(i), Y(i), cw, H, 9, i === LEO ? T.BLUE : '#CFE8DF', 1.2)) + T.row(X(i) + 12, Y(i), H, i === LEO ? 'Leo' : i + 1, i === LEO ? 22 : 20.5, { c: i === LEO ? '#FFFFFF' : '', b: i === LEO ? 2 : 0, w: cw - 24, al: 'center' }), X(i) + cw / 2, Y(i) + H / 2);
    for (i = 0; i < N; i++) s += T.g('c' + i, T.svg(T.box(x, y + i * STEP, cw, H, 9, '#C6D9F6', 1.2)) + T.row(x + 12, y + i * STEP, H, i + 1, 20.5, { w: cw - 24, al: 'center' }), x + cw / 2, y + i * STEP + H / 2);      // the words keep 80 from the edge of the page
    return T.top('h1', '12', 'chats have a place') + T.top('h2', '17%', 'of the cache is in use', T.CLAY) + T.top('h3', '40', 'chats, the same memory') + s + foot('b1', '#F3F6FB', 'One row = the longest text') + foot('b2', '#F6D5CB', 'No place for Leo', T.CLAY) + foot('b3', '#CFE8DF', 'And more chats fit');
  }, PX;
  sc = k.scr({ id: 'k1', pair: 'leo-phone', clean: 1, big: { x: 0 }, tag: 'Leo, customer', app: 'Bill app', sad: [2, '@wait'], three: [3, '@run'], off: [5, '@each'], panel: panel,
    chat: [{ me: ['Is my water', 'bill paid?'], on: [1, '@asks'] }, { from: 'AI model', it: ['Busy.', 'Please wait.'], think: [2, '@server'], on: [2, '@busy'] }, { bad: 'No answer', on: [4, '@nothing'] }] });
  sc.play('h1', {}, [[4, '@most', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@most', { o: 1 }, 260, -100], [5, '@many', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[5, '@many', { o: 1 }, 260, -100]]);
  sc.play('b1', { in: 1 }, [[3, '@longest', {}], [4, '@leo', { o: 0 }, 160, 100]]); sc.play('b2', { o: 0 }, [[4, '@leo', { o: 1 }, 260, -80], [5, '@only', { o: 0 }, 200]]); sc.play('b3', { o: 0 }, [[5, '@fit', { o: 1 }, 300, -500]]);
  var i; for (i = 0; i < 60; i++) (function (i) {
    if (i < N) {
      sc.play('r' + i, { o: 0 }, [[3, '@place', { o: 1 }, 260, 100 - i * 60], [5, '@only', { o: 0 }, 260, -i * 25]]); sc.play('e' + i, { o: 0 }, [[4, '@empty', { o: 1 }, 220, 200 - i * 50]]);
      var p = PX(i); sc.play('c' + i, { in: 1 }, [[3, '@run', {}, 260, -650 - i * 60], [5, '@only', { x: p.x, y: p.y }, 700, -260 - i * 25]]);
    } else if (i < ALL) sc.play('c' + i, { s: .7, o: 0 }, [[5, '@many', { s: 1, o: 1 }, 240, -(i - N) * 45]]);
    if (i >= N) sc.play('f' + i, { o: 0 }, [[5, '@only', { o: 1 }, 300, -560 - Math.floor(i / COL) * 40]]);
  })(i);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['KV cache', 'blocks'], ['Each chat takes only', 'the memory that it needs'], { on: 5, wait: '@each+800' }, '@takes+700', 104) + t.promise(92, 462, [['What fills the memory', '@fills'], ['How blocks help', '@blocks'], ['Which limit makes people wait', '@limit']], 6) };
  };
})();

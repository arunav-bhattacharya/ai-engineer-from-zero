/* Step 1, the opening in three parts: a customer in the supermarket, the phone with the old fee and the payment of the app, and behind the scene a refrigerator: the help page hangs on its door, and at noon its fee changes. Inside stands the stored answer from the morning. The bot does not look at the page, and each customer gets the old number. At the title the bot compares first, and the store gets the new answer. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, WHO = ['This customer', 'Next customer', 'Next customer'];
  // the payment of the app below the chat: no bubble, because nobody says it
  var body = function (b, T) { var y = b.y + 328; return T.g('pay', T.svg(T.box(b.x, y, b.w, 84, 14, '#F6D5CB', 1.2)) + T.t(b.x + 16, y + 10, 'The app takes', 20.5, { c: T.MUT }) + T.t(b.x + 16, y + 38, '$30', 29, { b: 2 }), b.x + b.w / 2, y + 42) + T.g('not', T.svg(T.cross(b.x + 124, y + 57, 13)) + T.row(b.x + 146, y + 41, 32, 'Not $25', 22, { b: 2, c: T.CLAY })); };
  var panel = function (B, T) {
    var d = T.d, X = B.x + 20, W = 412, Y = B.y + 90, x = X + 26, w = W - 52, px = X + 48, pw = W - 72, SY = Y + 228, lay = function (id, s) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + T.svg(s) + '</div>'; };
    // a box with a lid that stands on a shelf; its lower edge is v
    var tub = function (v, h, c) { return T.box(x, v - h, w, h, 5, c, 1.4) + T.box(x - 5, v - h - 9, w + 10, 11, 3, c, 1.4); }, shelf = function (v) { return T.box(X + 11, v, W - 22, 7, 0, d.c.mid, 1.2); };
    var price = function (id, r, v, h, s, z) { return T.g(id, T.row(r - 180, v, h, s, z, { w: 160, al: 'right', b: 2 })); }, V = function (i) { return Y + 312 + 62 * (i + 1); };
    return T.top('h0', '', 'The help page changes') + T.top('h1', '', 'The page is right') + T.top('h2', '', 'An answer from the store', T.CLAY) + T.top('h3', '', 'First look at the page')
      // the refrigerator: the closed upper door with its handle and the page, the open part with four shelves, the feet
      + T.svg([X + 30, X + W - 74].map(function (q) { return T.box(q, Y + 522, 44, 18, 2, d.c.mid, 1.4); }).join('') + T.box(X, Y, W, 526, 18, d.c.blue, 1.8) + T.box(X + 10, Y + 10, W - 20, 180, 11, d.c.pale, 1.4) + T.box(X + 22, Y + 44, 13, 112, 6.5, d.c.mid, 1.4) + T.box(X + 10, Y + 200, W - 20, 314, 9, '#fff', 1.5) + shelf(Y + 312) + shelf(V(0)) + shelf(V(1)) + shelf(V(2)))
      + T.svg(d.sheet(px, Y + 28, pw, 104, '#fff', 0)) + lay('pg', d.sheet(px, Y + 28, pw, 104, d.c.green, 0)) + T.svg(d.disc(px + pw / 2, Y + 32, 8, T.BLUE, 1.4)) + T.t(px + 18, Y + 46, 'Help page', 25, { b: 1 }) + T.g('d1', T.t(px + 18, Y + 83, 'Late fee', 22)) + T.g('d2', T.t(px + 18, Y + 83, 'Late fee since noon', 22)) + price('e1', px + pw + 4, Y + 32, 104, '$25', 50) + price('e2', px + pw + 4, Y + 32, 104, '$30', 50)
      + T.g('no', T.svg(T.cross(px + 14, Y + 160, 13)) + T.row(px + 36, Y + 144, 32, 'The bot does not look here', 22.5, { b: 1, c: T.CLAY })) + T.g('yes', T.svg(T.tick(px + 14, Y + 160, 13)) + T.row(px + 36, Y + 144, 32, 'The bot compares them now', 22.5, { b: 1, c: '#2F7D55' }))
      + lay('s', tub(Y + 312, 84, '#C6D9F6')) + lay('s2', tub(Y + 312, 84, d.c.clay)) + lay('s3', tub(Y + 312, 84, d.c.green)) + T.g('sn', T.t(x + 16, SY + 10, 'Stored answer', 25, { b: 1 })) + T.g('t1', T.t(x + 16, SY + 46, 'From the morning', 22)) + T.g('t2', T.t(x + 16, SY + 46, 'New, from this page', 22)) + price('v1', x + w + 4, SY, 84, '$25', 50) + price('v2', x + w + 4, SY, 84, '$30', 50)
      + WHO.map(function (q, i) { var v = V(i); return T.g('c' + i, T.svg(tub(v, 38, d.c.clay)) + lay('g' + i, tub(v, 38, d.c.green)) + T.row(x + 16, v - 38, 38, q, 22) + price('o' + i, x + w + 4, v - 38, 38, '$25', 24) + price('n' + i, x + w + 4, v - 38, 38, '$30', 24)); }).join('');
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu3-market', clean: 1, tag: 'Customer', app: 'Support bot', sad: [3, '@takes'], three: [1, '@company'], off: [6, '@fresh'], cue: { want: ['$30', [1, '@thirty']], wantHead: 'Right', got: ['$25', [2, '@twenty']] }, ray: [1, '@company'], body: body, panel: panel,
    chat: [{ it: ['How can I help?'], on: [0] }, { me: ['Hi! A question.'], on: [2, '@customer'] }, { me: ['What is the late fee?'], on: [2, '@asks'] }, { it: ['It is $25.'], think: [2, '@bot'], on: [2, '@twenty'] }] });
  sc.play('pay', { in: 1 }, [[3, '@takes']]); sc.play('not', { o: 0 }, [[3, '@complaint', { o: 1 }]]);
  [['h0', 0, 0, 4, '@page'], ['h1', 4, '@page', 4, '@took'], ['h2', 4, '@took', 6, '@fresh'], ['h3', 6, '@fresh']].forEach(function (q) { sc.play(q[0], q[1] ? { o: 0 } : {}, (q[1] ? [[q[1], q[2], { o: 1 }, 240, -60]] : []).concat(q[3] ? [[q[3], q[4], { o: 0 }, 160, 120]] : [])); });
  sc.play('no', { in: 1 }, [[4, '@look', {}, 320, 100], [6, '@only', { o: 0 }, 200, 100]]); sc.play('yes', { o: 0 }, [[6, '@only', { o: 1 }, 260, -120]]);
  // sentence 1: the fee on the page changes. The stored answer comes only when the voice says it
  sc.fade('pg', 0, [[1, '@thirty', 1]]); [['d1', 'd2'], ['e1', 'e2']].forEach(function (q) { sc.play(q[0], {}, [[1, '@thirty', { o: 0 }, 180]]); sc.play(q[1], { o: 0 }, [[1, '@thirty', { o: 1 }, 260, -160]]); });
  sc.fade('s', 0, [[4, '@took', 1]]); sc.play('sn', { o: 0 }, [[4, '@took', { o: 1 }, 260]]);
  sc.fade('s2', 0, [[4, '@stored', 1]]); sc.fade('s3', 0, [[6, '@page', 1]]);
  [['t1', 't2'], ['v1', 'v2']].forEach(function (q) { sc.play(q[0], { o: 0 }, [[4, '@took', { o: 1 }, 260], [6, '@page', { o: 0 }, 180, 100]]); sc.play(q[1], { o: 0 }, [[6, '@page', { o: 1 }, 260, -80]]); });
  WHO.forEach(function (q, i) {
    sc.play('c' + i, { y: -34, o: 0 }, [i ? [5, '@each', { y: 0, o: 1 }, 420, 200 - i * 500] : [4, '@stored', { y: 0, o: 1 }, 420, -350]]);
    sc.fade('g' + i, 0, [[6, '@change', 1, 280, 100 - i * 200]]); sc.play('o' + i, {}, [[6, '@change', { o: 0 }, 160, 100 - i * 200]]); sc.play('n' + i, { o: 0 }, [[6, '@change', { o: 1 }, 220, -40 - i * 200]]);
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Fresh', 'answers'], ['A stored answer goes out', 'only if its page is the same'], { on: 6, wait: '@fresh+300' }, '@answers', 104) + t.promise(92, 452, [['How an answer gets old', '@how'], ['Three checks that stop it', '@three'], ['A test for your own bot', '@test']], 7) };
  };
})();

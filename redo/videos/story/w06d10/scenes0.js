/* Step 1, the opening in three parts: a customer in the supermarket, the phone with the old fee and the payment of the app, and behind the scene the help page with the new price and the store with the old answer. The bot does not look at the page, and each customer gets the old card. At the title the bot compares first, and the store gets the new answer. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, WHO = ['This customer', 'Next customer', 'Next customer'];
  // the payment of the app below the chat: no bubble, because nobody says it
  var body = function (b, T) { var y = b.y + 328; return T.g('pay', T.svg(T.box(b.x, y, b.w, 84, 14, '#F6D5CB', 1.2)) + T.t(b.x + 16, y + 10, 'The app takes', 20.5, { c: T.MUT }) + T.t(b.x + 16, y + 38, '$30', 29, { b: 2 }), b.x + b.w / 2, y + 42) + T.g('not', T.svg(T.cross(b.x + 124, y + 57, 13)) + T.row(b.x + 146, y + 41, 32, 'Not $25', 22, { b: 2, c: T.CLAY })); };
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 128, SY = y + 172, CY = SY + 128, RH = 52, PITCH = 62;
    var price = function (id, v, h, s, z) { return T.g(id, T.row(x + w - 180, v, h, s, z, { w: 160, al: 'right', b: 2 })); };
    return T.top('h1', '', 'The page is right') + T.top('h2', '', 'An answer from the store', T.CLAY) + T.top('h3', '', 'First look at the page')
      + T.bar('p', x, y, w, 112, '', { fill: '#CFE8DF', r: 14 }) + T.g('pt', T.t(x + 20, y + 20, 'Help page', 25, { b: 1 }) + T.t(x + 20, y + 58, 'Changed at noon', 22) + T.row(x + w - 180, y, 112, '$30', 56, { w: 160, al: 'right', b: 2 }))
      + T.g('no', T.svg(T.cross(x + 28, y + 142, 13)) + T.row(x + 52, y + 126, 32, 'The bot does not look here', 22.5, { b: 1, c: T.CLAY })) + T.g('yes', T.svg(T.tick(x + 28, y + 142, 13)) + T.row(x + 52, y + 126, 32, 'The bot compares them now', 22.5, { b: 1, c: '#2F7D55' }))
      + T.bar('s', x, SY, w, 112, '', { fill: '#C6D9F6', r: 14 }) + T.bar('s2', x, SY, w, 112, '', { fill: '#F6D5CB', r: 14 }) + T.bar('s3', x, SY, w, 112, '', { fill: '#CFE8DF', r: 14 }) + T.t(x + 20, SY + 20, 'Stored answer', 25, { b: 1 }) + T.g('t1', T.t(x + 20, SY + 58, 'From the morning', 22)) + T.g('t2', T.t(x + 20, SY + 58, 'New, from this page', 22)) + price('v1', SY, 112, '$25', 56) + price('v2', SY, 112, '$30', 56)
      + WHO.map(function (q, i) { var v = CY + i * PITCH; return T.g('c' + i, T.bar('b' + i, x, v, w, RH, '', { fill: '#F6D5CB' }) + T.bar('g' + i, x, v, w, RH, '', { fill: '#CFE8DF' }) + T.row(x + 20, v, RH, q, 23) + price('o' + i, v, RH, '$25', 24) + price('n' + i, v, RH, '$30', 24)); }).join('');
  };
  sc = k.scr({ id: 'c1', pair: 'cu3-market', clean: 1, tag: 'Customer', app: 'Support bot', sad: [3, '@takes'], three: [4, '@page'], off: [6, '@fresh'], ray: [1, '@company'], body: body, panel: panel,
    chat: [{ it: ['How can I help?'], on: [0] }, { me: ['Hi! A question.'], on: [1, '@late'] }, { me: ['What is the late fee?'], on: [2, '@asks'] }, { it: ['It is $25.'], think: [2, '@bot'], on: [2, '@twenty'] }] });
  sc.play('pay', { in: 1 }, [[3, '@takes']]); sc.play('not', { o: 0 }, [[3, '@complaint', { o: 1 }]]);
  [['h1', 0, 0, 4, '@took'], ['h2', 4, '@took', 6, '@only'], ['h3', 6, '@only']].forEach(function (q) { sc.play(q[0], q[1] ? { o: 0 } : {}, (q[1] ? [[q[1], q[2], { o: 1 }, 240, -60]] : []).concat(q[3] ? [[q[3], q[4], { o: 0 }, 160, 120]] : [])); });
  sc.play('no', { in: 1 }, [[4, '@look', {}, 320, 100], [6, '@only', { o: 0 }, 200, 100]]); sc.play('yes', { o: 0 }, [[6, '@only', { o: 1 }, 260, -120]]);
  sc.fade('s2', 0, [[4, '@stored', 1]]); sc.fade('s3', 0, [[6, '@page', 1]]);
  [['t1', 't2'], ['v1', 'v2']].forEach(function (q) { sc.play(q[0], {}, [[6, '@page', { o: 0 }, 180, 100]]); sc.play(q[1], { o: 0 }, [[6, '@page', { o: 1 }, 260, -80]]); });
  WHO.forEach(function (q, i) {
    sc.play('c' + i, { y: -34, o: 0 }, [i ? [5, '@each', { y: 0, o: 1 }, 420, 200 - i * 500] : [4, '@stored', { y: 0, o: 1 }, 420, -350]]);
    sc.fade('g' + i, 0, [[6, '@change', 1, 280, 100 - i * 200]]); sc.play('o' + i, {}, [[6, '@change', { o: 0 }, 160, 100 - i * 200]]); sc.play('n' + i, { o: 0 }, [[6, '@change', { o: 1 }, 220, -40 - i * 200]]);
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Fresh', 'answers'], ['A stored answer goes out', 'only if its page is the same'], { on: 6, wait: '@fresh+300' }, '@answers', 104) + t.promise(92, 452, [['How an answer gets old', '@how'], ['Three checks that stop it', '@three'], ['A test for your own bot', '@test']], 7) };
  };
})();

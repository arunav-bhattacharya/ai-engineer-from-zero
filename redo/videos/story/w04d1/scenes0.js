/* Step 1, the opening in three parts: Helen at her kitchen table, the window with her short request to the AI assistant, and behind the scene the bill app: three plates that hang from each other on cords.
   The first plate has the wrong date. The new code lands on another plate, a cord breaks, and Payments falls. With a full prompt, at the title, the date is right and all plates hang again. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, Y = [166, 296, 426], H = 94, DOWN = 566 - 426, RED = '#F6D5CB', PART = '#DCE5F2', GREEN = '#CFE8DF';
  // ---- the window: what the app shows, what the customer says, the request, the reply
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, two = function (v, a, s, o) { return T.t(x + 16, v + 12, a, 20.5, { c: T.MUT }) + T.t(x + 16, v + 40, s, 25, Object.assign({ b: 2 }, o)); }, bad = function (v, s) { return T.svg(T.cross(x + 14, v + 14, 13)) + T.row(x + 38, v, 28, s, 22, { c: T.CLAY, b: 2 }); };
    return T.svg(T.box(x, y, w, 86, 13, PART, 1.2)) + T.g('ac', T.svg(T.box(x, y, w, 86, 13, RED, 1.2))) + two(y, 'Your bill app', 'Pay by March 18')
      + T.g('li', [['Power', '$84.50'], ['Water', '$31.20'], ['Phone', '$45.00']].map(function (q, i) { return T.bar('li' + i, x, y + 98 + i * 98, w, 86, q[0], { z: 24, right: q[1], rz: 24, rc: T.INK }); }).join(''))
      + T.g('cu', T.svg(T.box(x, y + 98, w, 86, 13, '#F3F6FB', 1.2)) + two(y + 98, 'Customer', 'It is March 17.'))
      + T.g('me', T.svg(T.box(x + w - 214, y + 204, 214, 56, 20, T.BLUE, 0)) + T.row(x + w - 214, y + 204, 56, 'Fix the date bug.', 24, { c: '#fff', w: 214, al: 'center' }), x + w, y + 260)
      + T.g('re', T.t(x + 2, y + 276, 'AI assistant', 20.5, { c: T.MUT }) + T.svg(T.box(x, y + 306, 112, 54, 20, '#E8EDF5', 0)) + T.row(x + 20, y + 306, 54, 'Done.', 24))
      + T.g('b1', bad(y + 380, 'The date is still wrong')) + T.g('b2', bad(y + 416, 'The payments break')) + T.g('b3', T.svg(T.box(x, y + 456, w, 86, 13, RED, 1.2)) + two(y + 456, 'It did not ask', 'Which date?', { c: T.CLAY }));
  };
  // ---- the panel: the app
  var panel = function (B, T) {
    var x = B.x + 24, w = B.w - 48, cord = function (u, a, b) { return T.box(x + u - 3.5, a, 7, b - a, 2, '#A9BFE0', 1.2); }, cords = function (a, b) { return cord(44, a, b) + cord(w - 44, a, b); };
    var word = function (v, a, s, c) { return T.t(x + 20, v + 13, a, 25, { b: 2, c: c }) + T.t(x + 20, v + 49, s, 21, { c: c || T.MUT }); }, plate = function (v, f) { return T.svg(T.box(x, v, w, H, 13, f, 1.4)); };
    return T.top('h1', '', 'Your bill app') + T.top('h2', '', 'With a full prompt')
      + T.svg(cords(152, Y[0]) + cords(Y[0] + H, Y[1])) + T.g('l', T.svg(cord(44, Y[1] + H, Y[2]))) + T.g('r', T.svg(cord(w - 44, Y[1] + H, Y[2])))
      + plate(Y[0], PART) + T.g('dc', plate(Y[0], RED)) + T.g('dg', plate(Y[0], GREEN)) + T.t(x + 20, Y[0] + 13, 'Last day to pay', 21, { c: T.MUT }) + T.g('d18', T.t(x + 20, Y[0] + 42, 'March 18', 28, { b: 2 })) + T.g('d17', T.t(x + 20, Y[0] + 42, 'March 17', 28, { b: 2 }) + T.svg(T.tick(x + w - 38, Y[0] + H / 2, 16)))
      + plate(Y[1], PART) + T.g('bk', word(Y[1], 'Bank days', 'Monday to Friday'))
      + T.g('p', plate(Y[2], PART) + T.g('pc', plate(Y[2], RED)) + word(Y[2], 'Payments', 'Cards and banks'), x + w / 2, Y[2] + H / 2)
      + T.g('fp', T.svg(T.box(x, 562, w, H, 13, GREEN, 1.4)) + word(562, 'The full prompt', 'Task, facts, rules, check'))
      + T.g('n', plate(Y[1], T.BLUE) + word(Y[1], 'New code', 'From the assistant', '#fff'), x + w / 2, Y[1] + H / 2);
  };
  sc = k.scr({ id: 'o1', pair: 'helen-home', clean: 1, title: 'Your project', tag: 'Helen, developer', sad: [4, '@still'], three: [0], off: [6, '@prompt'], ray: [2, '@ask'],
    x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, end: { x: -100, y: 0, s: 1 }, body: body, panel: panel });
  sc.play('fp', { in: 1 }, [[7, '@four', {}, 320, -1000]]);
  sc.fade('ac', 0, [[1, '@wrong', 1]]); sc.play('li', {}, [[1, '@customer', { y: 98 }, 420, 300], [2, '@fix', { o: 0 }, 220, 380]]); sc.play('cu', { in: 1 }, [[1, '@customer', {}]]); sc.play('me', { s: .82, o: 0 }, [[2, '@fix', { s: 1, o: 1 }]]); sc.play('re', { in: 1 }, [[3, '@changes', {}]]);
  sc.play('b1', { in: 1 }, [[4, '@still', {}]]); sc.play('b2', { in: 1 }, [[4, '@payments', {}]]); sc.play('b3', { in: 1 }, [[5, '@which', {}]]);
  sc.play('h1', {}, [[7, '@four', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[7, '@four', { o: 1 }, 300, -200]]);
  sc.fade('dc', 0, [[1, '@wrong', 1], [7, '@four', 0, 320, -900]]); sc.fade('dg', 0, [[7, '@four', 1, 320, -700]]); sc.fade('d18', 1, [[7, '@four', 0, 200, -700]]); sc.fade('d17', 0, [[7, '@four', 1, 300, -900]]);
  sc.play('n', { x: -381, y: 179, s: .95, o: 0 }, [[3, '@changes', { o: 1 }, 260, -200], [3, '@takes', { x: 0, y: 0, s: 1 }, 700], [7, '@four', { o: 0 }, 300, -300]]); sc.fade('bk', 1, [[3, '@takes', 0, 160, -540], [7, '@four', 1, 300, -350]]);
  sc.play('r', {}, [[3, '@part', { o: 0 }, 120, -300], [7, '@four', { o: 1 }, 300, -1000]]); sc.play('l', {}, [[4, '@payments', { o: 0 }, 100], [7, '@four', { o: 1 }, 300, -1000]]);
  sc.play('p', {}, [[4, '@payments', { y: DOWN * .7, r: 5 }, 260], [4, '@payments', { y: DOWN, r: 0 }, 160, -260], [4, '@payments', { y: DOWN - 9 }, 90, -430], [4, '@payments', { y: DOWN }, 90, -530], [7, '@four', { y: 0 }, 600, -400]]);
  sc.fade('pc', 0, [[4, '@payments', 1, 260, -300], [7, '@four', 0, 300, -800]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Prompt'], ['The text that tells', 'an AI model what to do'], { on: 6, wait: '@prompt+650' }, '@text', 104) + t.promise(92, 400, [['Which gaps it leaves', '@gaps'], ['Four parts that close them', '@four'], ['How to test it', '@test']], 7) };
  };
})();

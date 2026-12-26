/* Step 1, the opening in three parts: a mother, the chat of the choir app, and behind the scene a shop scale with two pans that weighs the bill of two models: 20 blocks for the large one, 1 for the small one, whose pan goes up. The small one gives a wrong answer.
   At the title the two questions change places: the hard one goes to the large model, the easy one to the small model. */
(function () {
  var k = KIT, S = k.S, t = k.studio, D = 238, UP = 44, HALF = 22, sc, I = []; for (var i = 0; i < 20; i++) I.push(i);
  // the panel has the shape of its topic: a shop scale from the front. The pans stay straight and go up and down: the groups pa and pb
  var panel = function (B, T) {
    var d = T.d, pw = 214, X = [B.x, B.x + D], P = 520, MH = 142, CH = 74, q0 = P - MH - 2 * CH - 12, a0 = q0 + CH + 6, m0 = P - MH, base = 606, mid = B.x + B.w / 2, p = (pw - 28 + 4) / 10;
    var card = function (id, x, v, f, st) { return T.g(id, T.svg(d.box(x, v, pw, CH, 6, f, 1.3, st))); }, two = function (x, v, s, o) { return T.t(x + 15, v + 9, s, 22, Object.assign({ lh: 1.27 }, o)); };
    var cell = function (x, i, f) { return d.box(x + 14 + i % 10 * p, m0 + 92 + Math.floor(i / 10) * 20, p - 4, 15, 2, f, 0); };
    var bill = function (id, x, s, z, c) { return T.g(id, T.row(x + 15, m0 + 42, 42, s, z, { b: z > 30 ? 2 : 1, c: c })); };
    var pan = function (n, x, name, bills) { return T.svg(d.shape('M' + (x - 1) + ' ' + P + 'H' + (x + pw + 1) + 'l-20 16H' + (x + 19) + 'Z', d.c.deep, 1.5)
      + d.box(x, m0, pw, MH, 6, '#E4ECF9', 1.4) + I.map(function (i) { return cell(x, i, '#C3D3EE'); }).join('')) + T.row(x + 15, m0 + 10, 32, name, 24, { b: 1 }) + bills + I.map(function (i) { return T.g(n + i, T.svg(cell(x, i, T.BLUE))); }).join(''); };
    var foot = function (x) { return d.box(x, 664, 44, 12, 0, d.c.mid, 1.4); };
    return T.top('h1', '', 'The bill of the month') + T.top('h2', '', 'Cheap, but wrong', T.CLAY) + T.top('h2n', '0', 'errors, nobody sees it', T.CLAY) + T.top('h4', '2', 'models, one router') + T.top('h3', '$135', 'a month, two models')
      + '<div class="a" style="left:0;top:0;width:1280px;height:' + (base + 6) + 'px;overflow:hidden">' + X.map(function (x, i) { return T.g('st' + i, T.svg(d.box(x + pw / 2 - 9, P + 14, 18, 200, 0, '#fff', 1.4) + d.line('M' + (x + pw / 2 - 3) + ' ' + (P + 20) + 'V' + (P + 200), '#C6D9F6', 3))); }).join('') + '</div>'
      // on the pans: the question, its answer and the model with its bill. The two questions change their pans at the title
      + T.g('pa', pan('a', X[0], 'Large model', bill('t1', X[0], '$273', 34) + bill('t2', X[0], 'hard questions', 23, T.BLUE)) + T.g('ez', card('e1', X[0], q0, '#fff') + two(X[0], q0, 'When is<br>the rehearsal?') + card('e2', X[0], a0, '#CFE8DF', d.c.ok) + two(X[0], a0, 'On Tuesday<br>at 7', { b: 1 }) + T.svg(T.tick(X[0] + pw - 30, a0 + CH / 2, 14))))
      + T.g('pb', pan('b', X[1], 'Small model', bill('t4', X[1], '$14', 34, '#2F7D55') + bill('t5', X[1], 'easy questions', 23, T.BLUE)) + T.g('sl', T.svg(T.dash(X[1] + 2, q0, pw - 4, 2 * CH + 6, 6)) + T.g('sw', T.row(X[1], q0, 2 * CH + 6, 'The next question', 21, { c: T.MUT, w: pw, al: 'center' })))
        + T.g('hd', card('d1', X[1], q0, '#fff') + two(X[1], q0, 'She is 14. What<br>does she pay?') + card('d2', X[1], a0, '#F6D5CB', d.c.red) + card('d3', X[1], a0, '#C6D9F6') + T.g('w1', two(X[1], a0, 'She pays nothing', { b: 1, c: T.CLAY })) + T.g('w2', T.t(X[1] + 15, a0 + 37, 'Page: $9', 22, { b: 2, c: T.CLAY })) + T.g('w3', two(X[1], a0, 'A test checks<br>the answer', { b: 1 }))))
      // the housing with its scale and pointer
      + T.svg(foot(B.x + 40) + foot(B.x + B.w - 84) + X.map(function (x) { return d.box(x + pw / 2 - 19, base - 9, 38, 12, 2, d.c.mid, 1.4); }).join('') + d.box(B.x + 12, base, B.w - 24, 60, 10, d.c.blue, 1.8) + d.box(mid - 104, base + 10, 208, 40, 5, '#fff', 1.4) + d.ruler(mid - 90, base + 34, 180, { gap: 9, long: 5, above: 1 }).replace(/v-13/g, 'v-17')) + T.row(B.x + 32, base, 60, 'Price', 22, { b: 1 })
      + T.g('nd', T.svg(d.shape('M' + mid + ' ' + (base + 30) + 'l8 15h-16Z', d.c.deep, 1)));
  };  sc = k.scr({ id: 'c1', pair: 'cu9-break', clean: 1, big: { x: 0 }, tag: 'Mother of a singer', app: 'Choir app', open: 1, sad: [4, '@page'], three: [1, '@model'], off: [6, '@model'], cue: { want: ['She pays $9', [4, '@nine']], got: ['She pays nothing', [4, '@nothing']] }, panel: panel,
    chat: [{ me: ['When is the', 'rehearsal?'], on: [1, '@app'] }, { from: 'Choir app', it: ['On Tuesday at 7.'], on: [1, '@answers'] }, { me: ['My daughter is 14.', 'What does she pay?'], on: [3, '@daughter'] }, { from: 'Choir app', it: ['She pays nothing.'], think: [3, '@concert'], on: [4, '@she'] }] });
  sc.play('h1', {}, [[4, '@nine', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@nine', { o: 1 }, 300, -200], [5, '@error', { o: 0 }, 180]]); sc.play('h2n', { o: 0 }, [[5, '@error', { o: 1 }, 260, -180], [6, '@model', { o: 0 }, 200]]);
  sc.play('h4', { o: 0 }, [[6, '@model', { o: 1 }, 300, -200], [7, '@pay', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[7, '@pay', { o: 1 }, 300, -180]]);
  // the pans: the bill of the large model pulls its pan down. The small one costs as much at first (level), then its bill falls and its pan goes up. With two models the scale is nearer to the middle
  ['pa', 'st0'].forEach(function (id) { sc.play(id, {}, [[1, '@bill', { y: UP }, 600, 0], [2, '@small', { y: 0 }, 500, 100], [2, '@falls', { y: UP }, 1700, -400], [6, '@easy', { y: HALF }, 700, 0]]); }); ['pb', 'st1'].forEach(function (id) { sc.play(id, {}, [[1, '@bill', { y: -UP }, 600, 0], [2, '@small', { y: 0 }, 500, 100], [2, '@falls', { y: -UP }, 1700, -400], [6, '@easy', { y: -HALF }, 700, 0]]); });
  sc.play('nd', {}, [[1, '@bill', { x: -72 }, 600, 0], [2, '@small', { x: 0 }, 500, 100], [2, '@falls', { x: -72 }, 1700, -400], [6, '@easy', { x: -36 }, 700, 0]]);
  // the bill: one block = one part of twenty
  I.forEach(function (i) { sc.play('b' + i, { o: 0 }, [[2, '@small', { o: 1 }, 160, 200 - i * 20]].concat(i ? [[2, '@falls', { o: 0 }, 160, -(19 - i) * 130]] : [])); sc.play('a' + i, { o: 0 }, [[1, '@bill', { o: 1 }, 160, -i * 25]].concat(i > 8 ? [[6, '@easy', { o: 0 }, 160, -(19 - i) * 60]] : [])); });
  sc.play('t1', { o: 0 }, [[1, '@bill', { o: 1 }], [6, '@hard', { o: 0 }, 160]]); sc.play('t2', { o: 0 }, [[6, '@hard', { o: 1 }, 260, -160]]);
  sc.play('t4', { o: 0 }, [[2, '@fourteen', { o: 1 }, 260, -160], [6, '@easy', { o: 0 }, 160]]); sc.play('t5', { o: 0 }, [[6, '@easy', { o: 1 }, 260, -160]]);
  sc.play('sw', {}, [[3, '@daughter', { o: 0 }, 160, 160]]); sc.play('sl', {}, [[4, '@she', { o: 0 }, 160]]); sc.play('hd', { in: 1 }, [[3, '@daughter', {}], [6, '@hard', { x: -D, y: 2 * HALF }, 900, 200]]); sc.play('ez', {}, [[6, '@hard', { x: D, y: -2 * HALF }, 900, 200]]);
  sc.play('d2', { o: 0 }, [[4, '@she', { o: 1 }]]); sc.play('w1', { o: 0 }, [[4, '@she', { o: 1 }], [6, '@hard', { o: 0 }, 160, 400]]); sc.play('w2', { o: 0 }, [[4, '@page', { o: 1 }, 320, -900], [6, '@hard', { o: 0 }, 160, 400]]);
  sc.play('d3', { o: 0 }, [[6, '@hard', { o: 1 }, 260, 400]]); sc.play('w3', { o: 0 }, [[6, '@hard', { o: 1 }, 260, 200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Model', 'routing'], ['Easy questions to the small model,', 'hard ones to the large one'], { on: 6, wait: '@model+480' }, '@easy', 104) + t.promise(92, 462, [['Build a router', '@build'], ['Test it', '@test'], ['Pay less', '@less']], 7) };
  };
})();

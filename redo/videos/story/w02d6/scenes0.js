/* Step 1, the opening in three parts: Leo at his desk, the window with the test of his bot, and beside it a vending machine: six models from small to largest, each with its price. The frame jumps from place to place: a guess. What Leo takes lies in the tray. "Small" sends a message to the wrong team, "Largest" finds the right team, but it costs forty times as much.
   At the end the frame stands at the cheapest model that is good enough. */
(function () {
  var k = KIT, S = k.S, t = k.studio, LIST = [['Small', '1×'], ['Compact', '3×'], ['Medium', '8×'], ['Large', '16×'], ['Extra large', '25×'], ['Largest', '40×']], CW = 159, CH = 132, COL = { 0: '#F6D5CB', 2: '#CFE8DF', 5: '#F6D5CB' }, SAY = { 0: 'Wrong team', 2: 'Good enough', 5: 'Far too much' }, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, card = function (v, h, name) { return T.svg(T.box(x, v, w, h, 14, '#F3F6FB', 1.2)) + T.t(x + 18, v + 14, name, 21, { c: T.MUT }); }, big = function (id, v, s, c, z) { return T.g(id, T.t(x + 18, v + 44, s, z || 30, { b: 2, c: c })); };
    return card(y, 104, 'Model of the bot') + big('a0', y, 'No choice yet', T.MUT, 26) + big('a1', y, 'Small') + big('a2', y, 'Largest')
      + card(y + 122, 250, 'Test with a message') + T.g('b0', T.t(x + 18, y + 170, 'No message yet', 26, { c: T.MUT, b: 1 })) + T.g('b1', T.t(x + 18, y + 170, '“I cannot log in”', 26, { b: 1 }))
      + T.g('b2', T.t(x + 18, y + 226, 'The bot sends it to', 21, { c: T.MUT })) + (T.bar('b2r', x + 18, y + 256, w - 36, 48, 'Billing team', { fill: '#FFFFFF', z: 24, b: 1 })) + T.g('b3', T.svg(T.cross(x + 32, y + 338, 13)) + T.row(x + 56, y + 322, 32, 'Wrong team', 23, { b: 2, c: T.CLAY }))
      + T.bar('b4', x + 18, y + 256, w - 36, 48, 'Login team', { fill: '#FFFFFF', z: 24, b: 1 }) + T.g('b5', T.svg(T.tick(x + 32, y + 338, 13)) + T.row(x + 56, y + 322, 32, 'Right team', 23, { b: 2, c: '#2F7D55' }))
      + card(y + 390, 154, 'The bill') + T.g('c0', T.t(x + 18, y + 430, '0×', 46, { b: 2, c: T.MUT })) + T.g('c1', T.t(x + 18, y + 430, '1×', 46, { b: 2 })) + T.g('c2', T.t(x + 18, y + 430, '40×', 46, { b: 2, c: T.CLAY }) + T.svg(T.cross(x + 32, y + 514, 13)) + T.row(x + 56, y + 498, 32, 'Far too much', 23, { b: 2, c: T.CLAY }));
  };
  // the panel is a vending machine from the front: six places with one package each, larger from place to place, with its price on it. What Leo takes lies in the tray below
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y + 90, h = 526, gx = x + 14, gy = y + 14, gw = w - 28, gh = 3 * CH, ty = gy + gh + 20, tw = 216, X = function (i) { return gx + (i % 2) * CW; }, Y = function (i) { return gy + Math.floor(i / 2) * CH; };
    var pack = function (cx, foot, i, s) { var pw = 62 + i * 7, ph = 40 + i * 4; return T.svg(T.box(cx - pw / 2, foot - ph, pw, ph, 2, '#fff', 1.4) + d.line('M' + (cx - pw / 2) + ' ' + (foot - ph + 9) + 'h' + pw, T.INK, 1)) + T.row(cx - pw / 2, foot - ph + 9, ph - 9, s, 22, { b: 2, w: pw, al: 'center' }); };
    var cell = function (i, fill) { return T.svg(T.box(X(i) + 1, Y(i) + 1, CW - 2, CH - 34, 0, fill, 0)); };
    return T.top('h1', '6', 'models, 6 prices') + T.top('h2', '', 'Two guesses', T.CLAY) + T.top('h3', '', 'Cheap and good', '#2F7D55')
      + T.svg(T.box(x + 22, y + h, 46, 15, 1, '#BFD0EE', 1.3) + T.box(x + w - 68, y + h, 46, 15, 1, '#BFD0EE', 1.3) + T.box(x, y, w, h, 12, '#DCE6F6', 1.8) + T.box(gx, gy, gw, gh, 4, '#F4F7FC', 1.6))
      + LIST.map(function (q, i) { return COL[i] ? '<div class="a" id="' + T.id('k' + i) + '" style="inset:0">' + cell(i, COL[i]) + '</div>' : ''; }).join('')
      + T.svg(d.many(3, function (r) { return T.box(gx, gy + (r + 1) * CH - 33, gw, 33, 0, '#BFD0EE', 1.2); }) + d.line('M' + (gx + CW) + ' ' + gy + 'v' + gh, T.INK, 1.2))
      + LIST.map(function (q, i) { return pack(X(i) + CW / 2, Y(i) + CH - 34, i, q[1]) + T.row(X(i), Y(i) + CH - 33, 33, q[0], 22, { b: 1, w: CW, al: 'center' }) + (COL[i] ? T.g('s' + i, T.row(X(i), Y(i) + 5, 28, SAY[i], 20.5, { c: i === 2 ? '#23614A' : T.CLAY, b: 2, w: CW, al: 'center' })) : ''); }).join('')
      + T.svg(T.box(gx, ty, tw, 82, 5, '#24345A', 1.4) + T.box(x + w - 14 - 74, ty, 74, 82, 5, '#F4F7FC', 1.4) + T.box(x + w - 14 - 41, ty + 10, 8, 26, 3, T.INK, 0) + d.many(6, function (q) { return d.disc(x + w - 14 - 55 + (q % 3) * 18, ty + 51 + Math.floor(q / 3) * 17, 5, '#BFD0EE', 1.1); }))
      + [0, 5, 2].map(function (i) { return T.g('o' + i, T.svg(T.box(gx + 18, ty + 20, tw - 36, 54, 2, i === 2 ? '#CFE8DF' : '#fff', 1.3)) + T.row(gx + 34, ty + 20, 54, LIST[i][0], 24, { b: 1 }) + T.row(gx + tw - 98, ty + 20, 54, LIST[i][1], 24, { b: 2, w: 64, al: 'right' })); }).join('')
      + T.g('f', T.svg(T.box(gx, gy, CW, CH, 4, 'none', 5, T.BLUE)));
  };
  sc = k.scr({ id: 'h1', open: 1, pair: 'leo-office', clean: 1, title: 'Bot test', head: 'The list of models', panelFont: 'text', tag: 'Leo, developer', sad: [3, '@wrong'], three: [0], off: [6, '@pick'], cue: { want: ['Right and cheap', [5, '@both']], got: ['Wrong team, or 40×', [5, '@wrong']] }, ray: [1, '@bot'], x: 506, wide: 332, panelWidth: 350, shift: { x: -100 }, fade: 580, end: { x: -60, y: 0, s: 1 }, body: body, panel: panel });
  var OFF = { o: 0 }, ON = { o: 1 }, at = function (i) { return { x: (i % 2) * CW, y: Math.floor(i / 2) * CH }; };
  sc.play('f', at(3), [[1, '@needs', at(1), 500], [1, '@last', at(4), 560], [1, '@name', at(2), 460], [1, '@long', at(5), 560], [2, '@took', at(0), 700, 200], [4, '@took', at(5), 800, 200], [6, '@cheapest', at(2), 700, 300]]);
  sc.play('a0', {}, [[2, '@small', OFF, 160, 160]]); sc.play('a1', OFF, [[2, '@small', ON], [4, '@largest', OFF, 160, 160]]); sc.play('a2', OFF, [[4, '@largest', ON]]);
  sc.play('c0', {}, [[2, '@costs', OFF, 160, 160]]); sc.play('c1', OFF, [[2, '@costs', ON], [4, '@forty', OFF, 160, 160]]); sc.play('c2', OFF, [[4, '@forty', ON]]);
  sc.play('b0', {}, [[3, '@customer', OFF, 160, 160]]); sc.play('b1', OFF, [[3, '@customer', ON]]); sc.play('b2', OFF, [[3, '@sent', ON]]); sc.play('b2r', OFF, [[3, '@sent', ON], [4, '@largest', OFF, 160, 160]]); sc.play('b3', OFF, [[3, '@wrong', ON], [4, '@largest', OFF, 160, 160]]); sc.play('b4', OFF, [[4, '@largest', ON, 320, -500]]); sc.play('b5', OFF, [[4, '@largest', ON, 320, -760]]);
  sc.play('h1', {}, [[5, '@guess', OFF, 160, 160]]); sc.play('h2', OFF, [[5, '@guess', ON], [6, '@pick', OFF, 160]]); sc.play('h3', OFF, [[6, '@cheapest', ON, 320, -200]]);
  sc.fade('k0', 0, [[3, '@wrong', 1]]); sc.fade('k5', 0, [[4, '@forty', 1]]); sc.fade('k2', 0, [[6, '@well', 1]]);
  sc.play('o0', { y: -16, o: 0 }, [[2, '@took', { y: 0, o: 1 }, 300, -560], [4, '@took', { y: 0, o: 0 }, 160, 100]]); sc.play('o5', { y: -16, o: 0 }, [[4, '@took', { y: 0, o: 1 }, 300, -660], [6, '@cheapest', { y: 0, o: 0 }, 160, 200]]); sc.play('o2', { y: -16, o: 0 }, [[6, '@cheapest', { y: 0, o: 1 }, 300, -460]]);
  // a place that got its result says it above its package
  [[0, 3, '@wrong'], [5, 4, '@forty'], [2, 6, '@well']].forEach(function (q) { sc.play('s' + q[0], OFF, [[q[1], q[2], ON, 240, -150]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Pick a', 'model'], ['The cheapest one that does', 'your task well enough'], { on: 6, wait: '@pick+300' }, '@cheapest', 104) + t.promise(92, 462, [['Which ones to remove first', '@remove'], ['How to test the others', '@test'], ['What they cost', '@cost']], 7) };
  };
})();

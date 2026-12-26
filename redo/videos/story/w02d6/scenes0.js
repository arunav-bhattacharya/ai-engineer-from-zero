/* Step 1, the opening in three parts: Leo at his desk, the window with the test of his bot, and beside it the list of models from small to largest, each with its price. The frame jumps through the list: a guess. "Small" sends a message to the wrong team, "Largest" finds the right team, but it costs forty times as much.
   At the end the frame stands at the cheapest model that is good enough. */
(function () {
  var k = KIT, S = k.S, t = k.studio, LIST = [['Small', '1×'], ['Compact', '3×'], ['Medium', '8×'], ['Large', '16×'], ['Extra large', '25×'], ['Largest', '40×']], H = 84, COL = { 0: '#F6D5CB', 2: '#CFE8DF', 5: '#F6D5CB' }, SAY = { 0: 'Wrong team', 2: 'Good enough', 5: 'Right, but expensive' }, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, card = function (v, h, name) { return T.svg(T.box(x, v, w, h, 14, '#F3F6FB', 1.2)) + T.t(x + 18, v + 14, name, 21, { c: T.MUT }); }, big = function (id, v, s, c, z) { return T.g(id, T.t(x + 18, v + 44, s, z || 30, { b: 2, c: c })); };
    return card(y, 104, 'Model of the bot') + big('a0', y, 'No choice yet', T.MUT, 26) + big('a1', y, 'Small') + big('a2', y, 'Largest')
      + card(y + 122, 250, 'Test with a message') + T.g('b0', T.t(x + 18, y + 170, 'No message yet', 26, { c: T.MUT, b: 1 })) + T.g('b1', T.t(x + 18, y + 170, '“I cannot log in”', 26, { b: 1 }))
      + T.g('b2', T.t(x + 18, y + 226, 'The bot sends it to', 21, { c: T.MUT })) + (T.bar('b2r', x + 18, y + 256, w - 36, 48, 'Billing team', { fill: '#FFFFFF', z: 24, b: 1 })) + T.g('b3', T.svg(T.cross(x + 32, y + 338, 13)) + T.row(x + 56, y + 322, 32, 'Wrong team', 23, { b: 2, c: T.CLAY }))
      + T.bar('b4', x + 18, y + 256, w - 36, 48, 'Login team', { fill: '#FFFFFF', z: 24, b: 1 }) + T.g('b5', T.svg(T.tick(x + 32, y + 338, 13)) + T.row(x + 56, y + 322, 32, 'Right team', 23, { b: 2, c: '#2F7D55' }))
      + card(y + 390, 154, 'The bill') + T.g('c0', T.t(x + 18, y + 430, '0×', 46, { b: 2, c: T.MUT })) + T.g('c1', T.t(x + 18, y + 430, '1×', 46, { b: 2 })) + T.g('c2', T.t(x + 18, y + 430, '40×', 46, { b: 2, c: T.CLAY }) + T.svg(T.cross(x + 32, y + 514, 13)) + T.row(x + 56, y + 498, 32, 'Far too much', 23, { b: 2, c: T.CLAY }));
  };
  var panel = function (B, T) {
    var x = B.x + 18, w = B.w - 36, y = B.y + 122;
    return T.top('h1', '6', 'models, 6 prices') + T.top('h2', '', 'Two guesses', T.CLAY) + T.top('h3', '', 'Cheap and good', '#2F7D55')
      + LIST.map(function (q, i) { return T.bar('p' + i, x, y + i * H, w, H - 14, '', {}) + (COL[i] ? T.bar('k' + i, x, y + i * H, w, H - 14, '', { fill: COL[i] }) : '') + T.g('n' + i, T.row(x + 18, y + i * H, H - 14, q[0], 25, { b: 1 })) + (COL[i] ? T.g('s' + i, T.t(x + 18, y + i * H + 7, q[0], 25, { b: 1 }) + T.t(x + 18, y + i * H + 38, SAY[i], 20.5, { c: i === 2 ? '#23614A' : T.CLAY, b: 1 })) : '') + T.row(x + w - 78, y + i * H, H - 14, q[1], 25, { b: 1, w: 60, al: 'right' }); }).join('')
      + T.g('f', T.svg(T.box(x - 5, y - 5, w + 10, H - 4, 15, 'none', 5, T.BLUE)));
  };
  sc = k.scr({ id: 'h1', pair: 'leo-office', clean: 1, title: 'Bot test', head: 'The list of models', panelFont: 'text', tag: 'Leo, developer', sad: [3, '@wrong'], three: [0], off: [6, '@pick'], ray: [1, '@bot'], x: 506, wide: 332, panelWidth: 350, shift: { x: -100 }, fade: 580, end: { x: -60, y: 0, s: 1 }, body: body, panel: panel });
  var OFF = { o: 0 }, ON = { o: 1 }, at = function (i) { return { y: i * H }; };
  sc.play('f', at(3), [[1, '@needs', at(1), 500], [1, '@last', at(4), 560], [1, '@name', at(2), 460], [1, '@long', at(5), 560], [2, '@took', at(0), 700, 200], [4, '@took', at(5), 800, 200], [6, '@cheapest', at(2), 700, 300]]);
  sc.play('a0', {}, [[2, '@small', OFF, 160, 160]]); sc.play('a1', OFF, [[2, '@small', ON], [4, '@largest', OFF, 160, 160]]); sc.play('a2', OFF, [[4, '@largest', ON]]);
  sc.play('c0', {}, [[2, '@costs', OFF, 160, 160]]); sc.play('c1', OFF, [[2, '@costs', ON], [4, '@forty', OFF, 160, 160]]); sc.play('c2', OFF, [[4, '@forty', ON]]);
  sc.play('b0', {}, [[3, '@customer', OFF, 160, 160]]); sc.play('b1', OFF, [[3, '@customer', ON]]); sc.play('b2', OFF, [[3, '@sent', ON]]); sc.play('b2r', OFF, [[3, '@sent', ON], [4, '@largest', OFF, 160, 160]]); sc.play('b3', OFF, [[3, '@wrong', ON], [4, '@largest', OFF, 160, 160]]); sc.play('b4', OFF, [[4, '@largest', ON, 320, -500]]); sc.play('b5', OFF, [[4, '@largest', ON, 320, -760]]);
  sc.play('h1', {}, [[5, '@guess', OFF, 160, 160]]); sc.play('h2', OFF, [[5, '@guess', ON], [6, '@cheapest', OFF, 160, 160]]); sc.play('h3', OFF, [[6, '@cheapest', ON, 320, -200]]);
  sc.fade('k0', 0, [[3, '@wrong', 1]]); sc.fade('k5', 0, [[4, '@forty', 1]]); sc.fade('k2', 0, [[6, '@well', 1]]); LIST.forEach(function (q, i) { sc.play('p' + i, {}, []); });
  // a row that got its result says it below its name
  [[0, 3, '@wrong'], [5, 4, '@forty'], [2, 6, '@well']].forEach(function (q) { sc.play('n' + q[0], {}, [[q[1], q[2], OFF, 140, 0]]); sc.play('s' + q[0], OFF, [[q[1], q[2], ON, 240, -150]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Pick a', 'model'], ['The cheapest one that does', 'your task well enough'], { on: 6, wait: '@pick+300' }, '@cheapest', 104) + t.promise(92, 462, [['Which ones to remove first', '@remove'], ['How to test the others', '@test'], ['What they cost', '@cost']], 7) };
  };
})();

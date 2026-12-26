/* Step 1, the opening in three parts: Jack, the terminal with his script (the same command as in step 2), and behind the scene the server. Its space is small: the last seven pages fit, the first ones do not, and page one has the answer. At the end the space is large enough. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var PG = [['Page 1', 'Late fee: $25'], ['Page 2'], ['Page 3'], ['Pages 4 to 23'], ['Pages 24 to 28'], ['Page 29'], ['Page 30']], RH = 54, Y = function (i) { return i * 62 + (i > 3 ? 18 : 0); };
  var panel = function (B, T) {
    var x = B.x + 24, w = B.w - 48, y = B.y + 122, fr = function (id, v, h, c) { return T.g(id, T.svg(T.box(x - 10, y + v, w + 20, h, 16, c, 2.6, T.BLUE))); };
    return T.top('h0', '', 'The server') + T.top('h1', '30', 'pages sent') + T.top('h2', '7', 'pages read', T.CLAY) + T.top('h3', '30', 'pages read')
      + fr('small', 248, 208, '#E9F0FB') + fr('large', -9, 465, '#E9F0FB') + T.t(x, y + 466, 'The space of the server', 22, { c: T.BLUE, b: 1, w: w, al: 'center' })
      + PG.map(function (q, i) { return T.g('p' + i, T.bar('a' + i, x, y + Y(i), w, RH, '', { fill: '#FFFFFF' }) + (i < 4 ? T.bar('c' + i, x, y + Y(i), w, RH, '', { fill: '#F6D5CB' }) : '') + (i ? '' : T.bar('g0', x, y + Y(i), w, RH, '', { fill: '#CFE8DF' })) + T.row(x + 18, y + Y(i), RH, q[0], 23, { b: i ? 0 : 1 }) + (q[1] ? T.row(x + w - 178, y + Y(i), RH, q[1], 22, { w: 160, al: 'right', b: 1 }) : i < 4 ? T.g('o' + i, T.row(x + w - 118, y + Y(i), RH, 'Cut off', 21, { w: 100, al: 'right', c: T.CLAY, b: 1 })) : ''), x + w / 2, y + Y(i) + 27); }).join('');
  };
  // the terminal: the command, what the script sends, and the answer. A row is 32 high
  var body = function (b, T) {
    var x = b.x, y = b.y, D = T.dark, sp = '&nbsp;&nbsp;', ln = function (id, v, a, c) { return T.g('t' + id, a.map(function (q, i) { return T.cmd('t' + id + i, x, y + v + i * 32, q, { c: c, z: 22 }); }).join('')); };
    return ln('c', 0, ['$ uv run python', sp + 'w01/ask_fees.py', sp + 'fees.txt']) + ln('q', 116, ['question:', sp + 'What does a late', sp + 'payment cost?'], '#fff') + ln('n', 232, ['sends: 30 pages'], '#fff')
      + ln('w', 284, ['answer:'], D.dim) + ln('r', 316, [sp + 'The provided text', sp + 'does not contain any', sp + 'information …'], D.bad) + T.card2('tbad', x, y + 434, b.w, 'Exit code 0, no error', 'The answer is wrong', 'bad');
  };
  sc = k.scr({ id: 'a1', pair: 'jack-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Jack, developer', sad: [5, '@wrong'], three: [0], off: [6, '@call'], ray: [1, '@asks'], big: { x: 0 }, fade: 470, panel: panel, body: body });
  [['q', 1, '@asks'], ['n', 2, '@thirty'], ['w', 5, '@model'], ['r', 5, '@text'], ['bad', 5, '@wrong']].forEach(function (q) { sc.play('t' + q[0], { in: 1 }, [[q[1], q[2]]]); });
  sc.play('h0', {}, [[2, '@thirty', { o: 0 }, 200]]); sc.play('h1', { o: 0 }, [[2, '@thirty', { o: 1 }, 300, -200], [3, '@cuts', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[3, '@cuts', { o: 1 }, 300, -200], [7, '@stop', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[7, '@stop', { o: 1 }, 300, -200]]);
  sc.play('small', {}, [[3, '@part', { s: 1 }, 200], [7, '@stop', { o: 0 }, 300]]); sc.play('large', { o: 0 }, [[7, '@stop', { o: 1 }, 300]]);
  PG.forEach(function (q, i) {
    var d = -(6 - i) * 230;      // the last page goes in first
    sc.play('p' + i, { y: -26, o: 0 }, [[2, '@sends', { y: 0, o: 1 }, 380, i ? d : d - 300]].concat(i < 4 ? [[3, '@cuts', { x: -14 }, 200, -i * 90], [3, '@cuts', { x: 0 }, 300, -i * 90 - 220]] : [], i ? [] : [[4, '@one', { s: 1.04 }, 200], [4, '@one', { s: 1 }, 300, -240], [6, '@arrives', { s: 1.04 }, 200], [6, '@arrives', { s: 1 }, 300, -240]]));
    if (i < 4) { sc.fade('c' + i, 0, [[3, '@cuts', 1, 300, -i * 90], [7, '@stop', 0, 300]]); if (i) sc.play('o' + i, { o: 0 }, [[3, '@cuts', { o: 1 }, 300, -i * 90], [7, '@stop', { o: 0 }, 200]]); }
  });
  sc.fade('g0', 0, [[7, '@stop', 1, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Model call'], ['The model knows only', 'what arrives in the request'], { on: 6, wait: '@call+300' }, '@arrives', 104) + t.promise(92, 400, [['Make a call', '@make'], ['See what the model read', '@see'], ['Stop a silent cut', '@stop']], 7) };
  };
})();

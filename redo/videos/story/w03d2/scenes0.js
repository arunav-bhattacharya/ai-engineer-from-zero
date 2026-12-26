/* Step 1, the opening in three parts: Sam at his kitchen table, the phone with the chat, and behind the scene what the model has. After each answer the floor opens and the messages fall out.
   Then the app keeps the list and sends all of it each time, each message with its role. */
(function () {
  var k = KIT, S = k.S, t = k.studio, MSG = [['I am Sam. Bill: the 20th', 'Sam'], ['Thank you!', 'Bot'], ['What is my name?', 'Sam']], H = 52, STEP = 61, DY = 250, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 122, bar = function (id, i, v, c, o) { return T.bar(id, x + 12, v + 40 + i * STEP, w - 24, H, MSG[i][0], Object.assign({ fill: c, z: 23 }, o)); };
    var zone = function (v, c) { return T.svg(T.box(x, v, w, 232, 14, c, 1.2)); }, name = function (id, v, s, c) { return T.g(id, T.row(x + 18, v + 6, 30, s, 21, { b: 1, c: c })); };
    return T.top('h1', '', 'What the model has') + T.top('h2', '', 'It keeps nothing', T.CLAY) + T.top('h3', '', 'The full list, each time')
      + zone(y, '#F3F6FB') + zone(y + DY, '#FFFFFF') + name('za', y, 'The model reads', T.BLUE) + name('zb', y + DY, 'Forgotten', T.CLAY) + name('zc', y + DY, 'Your app keeps the list', '#23614A')
      + '<div class="a" style="inset:0;clip-path:inset(0 ' + (1280 - x - w) + 'px 0 ' + x + 'px)">' + T.g('f0', T.svg(T.box(x, y + 235, w / 2, 12, 5, T.BLUE, 0))) + T.g('f1', T.svg(T.box(x + w / 2, y + 235, w / 2, 12, 5, T.BLUE, 0))) + '</div>'
      + MSG.map(function (q, i) { var v = y + 40 + i * STEP; return T.g('m' + i, T.svg(T.box(x + 12, v, w - 24, H, 11, '#DCE5F2', 1.2)) + '<div class="a" id="' + T.id('r' + i) + '" style="inset:0">' + T.svg(T.box(x + 12, v, w - 24, H, 11, '#F6D5CB', 1.2)) + '</div><div class="a" id="' + T.id('g' + i) + '" style="inset:0">' + T.svg(T.box(x + 12, v, w - 24, H, 11, '#CFE8DF', 1.2)) + '</div>' + T.row(x + 30, v, H, q[0], 23)); }).join('')
      + MSG.map(function (q, i) { return bar('c' + i, i, y, '#C6D9F6') + T.g('w' + i, T.row(x + w - 100, y + 40 + i * STEP, H, q[1], 22, { b: 2, c: T.BLUE, w: 70, al: 'right' })); }).join('');
  };
  sc = k.scr({ id: 'c1', pair: 'sam-kitchen', clean: 1, tag: 'Sam, customer', app: 'Bill app', sad: [4, '@alex'], three: [4, '@it'], off: [6, '@list'], panel: panel,
    chat: [{ me: ['My name is Sam.', 'My bill is due', 'on the 20th.'], on: [1, '@name'] }, { from: 'Chat bot', it: ['Thank you!'], think: [2, '@ai'], on: [2, '@thank'] }, { me: ['What is my name?'], on: [3, '@what'] }, { it: ['Hello, Alex!'], think: [4, '@the'], on: [4, '@hello'] }, { bad: 'Wrong', on: [4, '@alex'] }] });
  sc.play('h1', {}, [[5, '@keeps', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[5, '@keeps', { o: 1 }, 260, -180], [5, '@your', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@your', { o: 1 }, 260, -180]]);
  sc.play('zb', {}, [[5, '@your', { o: 0 }, 180]]); sc.play('zc', { o: 0 }, [[5, '@your', { o: 1 }, 260, -180]]);
  // the floor opens two times: after the first answer and after the second one
  var W = 206; [-1, 1].forEach(function (d, i) { sc.play('f' + i, {}, [[4, '@no', { x: d * W }, 220, 100], [4, '@comes', { x: 0 }, 260, -300], [5, '@keeps', { x: d * W }, 220, 100], [5, '@requests', { x: 0 }, 260, 0]]); });
  [0, 1].forEach(function (i) { sc.play('m' + i, {}, [[4, '@no', { y: DY }, 420, -100 - (1 - i) * 90]]); sc.fade('r' + i, 0, [[4, '@no', 1, 260, -340]]); });
  sc.play('m2', { y: -20, o: 0 }, [[5, '@a', { y: 0, o: 1 }, 260], [5, '@keeps', { y: DY }, 420, -100]]); sc.fade('r2', 0, [[5, '@keeps', 1, 260, -340]]);
  MSG.forEach(function (q, i) { sc.fade('g' + i, 0, [[5, '@your', 1, 300, -i * 80]]); sc.play('c' + i, { y: DY, o: 0 }, [[5, '@send', { o: 1 }, 120, 100 - i * 160], [5, '@send', { y: 0 }, 560, 0]]); sc.play('w' + i, { o: 0 }, [[6, i === 1 ? '@bot' : '@person', { o: 1 }, 260]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Messages', 'and roles'], ['The list of all that was said,', 'and who said it'], { on: 6, wait: '@list+300' }, '@role', 104) + t.promise(92, 462, [['Build the list', '@build'], ['Save it', '@save'], ['Rules for each answer', '@rules']], 7) };
  };
})();

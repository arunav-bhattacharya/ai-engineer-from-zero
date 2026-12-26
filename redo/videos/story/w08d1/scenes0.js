/* Step 1, the opening in three parts: a customer in his armchair, the phone with the chat, and behind the scene the AI model above a cabinet, your database. The real bill lies in a drawer. The drawer shuts: the model cannot look in there,
   and it invents an amount. Then the model asks, your code opens the drawer, and the right amount goes up to the model. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 128, c = y + 126, D = 116;      // y: the model, c: the cabinet
    var drawer = function (id, v, h, s) { return T.g(id, T.svg(T.box(x + 12, v, w - 24, h, 10, '#DCE5F2', 1.4) + T.box(x + w / 2 - 36, v + h - 30, 72, 11, 5.5, T.BLUE, 0)) + T.g(id + 't', T.row(x + 34, v + 8, h - 38, s, 23, { b: 1 }))); };
    var bill = function (id, fill) { return T.bar(id, x + 24, c + 18, w - 48, 88, '', { fill: fill }); };
    return T.top('h1', '', 'The bill is in a drawer') + T.top('h2', '', 'The model cannot look in') + T.top('h3', '', 'Your code gets the bill')
      + T.bar('md', x, y, w, 62, 'AI model', { fill: '#C6D9F6', z: 24, b: 1 })
      + T.g('w1', T.bar('w1b', x + w - 176, y + 10, 164, 42, '$54.32', { fill: '#F6D5CB', mid: 1, z: 25, b: 1, c: T.CLAY })) + T.g('w2', T.bar('w2b', x + w - 176, y + 10, 164, 42, '$84.20', { fill: '#CFE8DF', mid: 1, z: 25, b: 1 }))
      + T.svg(T.box(x, c, w, 366, 16, '#C6D9F6', 1.8) + T.box(x + 12, c + 12, w - 24, D - 8, 10, '#24345A', 1.2))
      + T.g('bi', bill('b0', '#FFFFFF') + bill('b1', '#CFE8DF') + T.g('bt', T.row(x + 44, c + 18, 88, 'Power bill', 24) + T.row(x + w - 210, c + 18, 88, '$84.20', 38, { b: 2, w: 166, al: 'right' })))
      + drawer('d2', c + 128, 110, 'Customers') + drawer('d3', c + 244, 110, 'Payments') + drawer('d1', c + 12, D - 8, 'Bills')
      + T.bar('fe', x, y + 72, w, 44, 'Next month: a late fee', { fill: '#F6D5CB', z: 22.5 }) + T.bar('rq', x + w / 2 - 100, y + 72, 200, 44, 'Get the bill', { fill: T.BLUE, c: '#FFFFFF', mid: 1, z: 22 });
  };
  sc = k.scr({ id: 'b1', pair: 'cu2-lamp', clean: 1, tag: 'Customer', app: 'Bill app', sad: [3, '@but', 0], three: [3, '@real'], off: [6, '@tool'], panel: panel,
    chat: [{ me: ['How much is', 'my power bill?'], on: [1, '@how'] }, { from: 'AI model', it: ['$54.32'], think: [1, '@bill'], on: [2, '@fifty'] }, { bad: 'Wrong', on: [3, '@but'] }] });
  // the front of the drawer goes down over the one below, and the bill can be seen
  sc.play('d1', {}, [[3, '@dollars', { y: 116 }, 700, 100], [4, '@cannot', { y: 0 }, 600], [6, '@code', { y: 116 }, 600, 200]]);
  // words that lie behind a drawer are not there: the check would find two texts at one place
  sc.fade('d2t', 1, [[3, '@dollars', 0, 200, -120], [4, '@cannot', 1, 200, -260], [6, '@code', 0, 200, -60]]); sc.fade('bt', 0, [[3, '@dollars', 1, 60, 60], [4, '@cannot', 0, 100, -420], [6, '@code', 1, 60, 160]]);
  sc.fade('b1', 0, [[6, '@gets', 1]]);
  sc.play('w1', { o: 0 }, [[4, '@invents', { o: 1 }], [6, '@gets', { o: 0 }, 200, 100]]);
  sc.play('w2', { y: 150, o: 0 }, [[6, '@gets', { o: 1 }, 160, 100], [6, '@gets', { y: 0 }, 700, -60]]);
  sc.play('fe', { in: 1 }, [[5, '@late', {}], [6, '@way', { o: 0 }, 220]]);
  sc.play('rq', { o: 0 }, [[6, '@asks', { o: 1 }, 260, 100], [6, '@code', { y: 60, o: 0 }, 420, 420]]);
  sc.play('h1', {}, [[4, '@cannot', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@cannot', { o: 1 }, 260, -100], [6, '@code', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[6, '@code', { o: 1 }, 260, -100]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Tool', 'calling'], ['The model asks for a fact,', 'and your code gets it'], { on: 6, wait: '@tool+650' }, '@model', 104) + t.promise(92, 462, [['How the model asks', '@asks'], ['What your code checks', '@code'], ['When no call is necessary', '@necessary']], 7) };
  };
})();

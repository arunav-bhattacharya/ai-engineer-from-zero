/* Step 1, the opening in three parts: a customer at a river, the phone with the help bot, and behind the scene the search. The block "Model A" holds an arrow, the question. It points to the right page, Late fees. Then a teammate puts "Model B" in its place, but only for the questions:
   the arrow swings to the page Debit card, and the answer is wrong. At the title model A comes back, and the arrow points to the right page again. */
(function () {
  var k = KIT, S = k.S, t = k.studio, PAGES = [['Late fees', 'Skip one a year'], ['AutoPay', 'It pays each bill'], ['Debit card', '$3 a payment']], RH = 122, G = 14, UP = -41, DOWN = 41, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, h = 3 * RH + 2 * G, cx = x + 68, cy = y + h / 2, px = x + 222, z = y + h + G;
    var arrow = function (c) { return T.svg('<path d="M' + cx + ' ' + (cy - 13) + 'h108v-19l40 32l-40 32v-19h-108z" fill="' + c + '" stroke="' + T.INK + '" stroke-width="1.4" stroke-linejoin="round"/>'); }, hub = function (id, s, fill, c) { return T.bar(id, cx - 58, cy - 32, 116, 64, s, { fill: fill, c: c, mid: 1, z: 24, b: 1 }); };
    return T.top('h1', '', 'The question is an arrow') + T.top('h2', '', 'A new model', T.CLAY) + T.top('h3', '', 'The same model again')
      + T.svg(T.box(x, y, 136, h, 14, '#F3F6FB', 1.2)) + T.t(x, y + 18, 'Model for<br>questions', 22, { w: 136, al: 'center' })
      + PAGES.map(function (q, i) { var v = y + i * (RH + G); return T.bar('p' + i, px, v, w - 222, RH, '', { fill: '#F3F6FB', r: 13 }) + (i === 0 ? T.bar('good', px, v, w - 222, RH, '', { fill: '#CFE8DF', r: 13 }) : i === 2 ? T.bar('bad', px, v, w - 222, RH, '', { fill: '#F6D5CB', r: 13 }) : '') + T.t(px + 14, v + 26, q[0], 25, { b: 2 }) + T.t(px + 14, v + 66, q[1], 20.5); }).join('')
      + T.g('arr', arrow(T.BLUE) + T.g('red', arrow('#B24A31')), cx, cy) + hub('ma', 'Model A', T.BLUE, '#fff') + hub('mb', 'Model B', '#C6D9F6')
      + T.bar('z0', x, z, w, 66, '', { fill: '#F3F6FB' }) + T.bar('z1', x, z, w, 66, '', { fill: '#F6D5CB' }) + T.bar('z2', x, z, w, 66, '', { fill: '#CFE8DF' }) + T.row(x + 18, z, 66, 'Answer', 22, { c: T.MUT }) + T.g('a1', T.row(x + 104, z, 66, 'You pay $3 with a card', 24, { b: 1, c: T.CLAY })) + T.g('a2', T.row(x + 104, z, 66, 'Yes, one time each year', 24, { b: 1 }));
  };
  sc = k.scr({ id: 'c1', pair: 'cu12-bank', clean: 1, tag: 'Customer', app: 'Help bot', sad: [5, '@wrong#2'], three: [2, '@small'], off: [6, '@embedding'], panel: panel,
    chat: [{ me: ['Can I skip', 'the late fee?'], on: [1, '@can'] }, { from: 'Help bot', it: ['You pay $3', 'with a card.'], think: [1, '@fee'], on: [5, '@gives'] }, { bad: 'Wrong', on: [5, '@answer'] }] });
  sc.play('h1', {}, [[3, '@changes', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[3, '@changes', { o: 1 }, 300, -200], [7, '@keep', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[7, '@keep', { o: 1 }, 300, -200]]);
  sc.play('arr', { rz: UP, s: .05, o: 0 }, [[2, '@question', { s: .8, o: 1 }, 500], [2, '@points', { s: 1 }, 400], [4, '@arrow', { rz: DOWN }, 1100], [7, '@same', { rz: UP }, 900, 200]]);
  sc.fade('red', 0, [[4, '@arrow', 1, 400, -500], [7, '@same', 0, 400, -200]]); sc.fade('good', 0, [[2, '@points', 1, 300, -300], [4, '@arrow', 0], [7, '@same', 1, 300, -500]]); sc.fade('bad', 0, [[4, '@points', 1, 300, 200], [7, '@same', 0]]);
  sc.play('ma', {}, [[3, '@changes', { y: 150, rz: 14, o: 0 }, 480, 100], [7, '@keep', { y: -130, rz: 0 }, 20, -300], [7, '@keep', { y: 0, o: 1 }, 460, -420]]);
  sc.play('mb', { y: -130, o: 0 }, [[3, '@changes', { y: 0, o: 1 }, 460, -480], [7, '@keep', { y: 150, rz: 14, o: 0 }, 480, 100]]);
  sc.fade('z1', 0, [[5, '@gives', 1], [7, '@same', 0, 300, -500]]); sc.fade('a1', 0, [[5, '@gives', 1], [7, '@same', 0, 160, -400]]); sc.fade('z2', 0, [[7, '@same', 1, 300, -500]]); sc.fade('a2', 0, [[7, '@same', 1, 300, -600]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Embedding', 'models'], ['They turn a text into numbers', 'that stand for its meaning'], { on: 6, wait: '@embedding+300' }, '@numbers', 104) + t.promise(92, 462, [['Choose one', '@choose'], ['Call it in the right way', '@call'], ['Keep both sides the same', '@keep']], 7) };
  };
})();

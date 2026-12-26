/* Step 1, the opening in three parts: a customer on the street, the phone with the card app, and behind the scene the search. It takes the word "rejected" and goes from help page to help page. No page has this word, so it goes past the right page, "Payment declined", too.
   At the title the question and the page get a list of numbers, and the right page goes to the top. The numbers are the ones of steps 7 and 8. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NAMES = ['Pay your bill', 'Order a new card', 'Read your statement', 'Payment declined', 'Reset your password', 'Change your address'], KEY = 3, H = 70, RH = 58, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 128, r = y + 74, num = function (id, v, s, c) { return T.g(id, T.row(x + w - 178, v, RH, s, 20.5, { w: 160, al: 'right', c: c, b: 1 })); };
    return T.top('h1', '6', 'help pages to search') + T.top('h2', '0', 'pages found', T.CLAY) + T.top('h3', '', 'Numbers for the meaning')
      + T.bar('q', x, y, w, RH, '', { fill: T.BLUE }) + T.g('q1', T.row(x + 18, y, RH, 'rejected', 24, { c: '#fff', b: 1 })) + T.g('q2', T.row(x + 18, y, RH, 'My card got rejected', 21.5, { c: '#fff', b: 1 })) + num('qn', y, '−0.010 0.023 …', '#fff')
      + NAMES.map(function (q, i) {
        var v = r + i * H; return T.g('p' + i, T.bar('a' + i, x, v, w, RH, '', { fill: '#F3F6FB' }) + (i === KEY ? T.bar('bad', x, v, w, RH, '', { fill: '#F6D5CB' }) + T.bar('good', x, v, w, RH, '', { fill: '#CFE8DF' }) : '') + T.row(x + 18, v, RH, q, 23)
          + T.g('x' + i, T.svg(T.cross(x + w - 32, v + RH / 2, 12))) + (i === KEY ? num('same', v, 'Same meaning', T.CLAY) + num('kn', v, '0.047 0.083 …', '#17233F') : ''));
      }).join('') + T.bar('w', x + w - 134, r + 8, 122, RH - 16, 'rejected', { fill: T.BLUE, c: '#fff', b: 1, mid: 1, z: 21 });
  };
  sc = k.scr({ id: 'c1', pair: 'customer-street', clean: 1, tag: 'Customer', app: 'Card app', sad: [5, '@no'], three: [3, '@search'], off: [6, '@embedding'], panel: panel, ray: [1, '@no'],
    chat: [{ from: 'Card app', it: ['In a shop:', 'card refused'], on: [1, '@no'] }, { me: ['My card got', 'rejected'], on: [2, '@my'] }, { from: 'Card app', it: ['0 results'], on: [2, '@rejected+500'] }] });
  sc.play('h1', {}, [[5, '@no', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@no', { o: 1 }, 300, -200], [6, '@embedding', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@embedding', { o: 1 }, 300, -200]]);
  // the word goes from page to page. Each page that does not have it gets a cross
  var AT = [['@words', -100], ['@on', -350], ['@help', -450], ['@past', 100], ['@right', -200], ['@one', -300]];
  sc.play('w', { y: -74, o: 0 }, AT.map(function (q, i) { return [3, q[0], { y: i * H, o: 1 }, 360, q[1]]; }).concat([[4, '@page', { o: 0 }, 200]]));
  NAMES.forEach(function (q, i) { sc.play('x' + i, { o: 0 }, [[3, AT[i][0], { o: 1 }, 200, AT[i][1] - 380], i === KEY ? [4, '@means', { o: 0 }, 160] : [6, '@embedding', { o: 0 }, 200]]); if (i !== KEY) sc.play('p' + i, {}, i < KEY ? [[7, '@search', { y: H }, 700]] : []); });
  sc.fade('bad', 0, [[4, '@page', 1], [6, '@meaning', 0]]); sc.fade('good', 0, [[6, '@meaning', 1]]);
  sc.play('same', { o: 0 }, [[4, '@same', { o: 1 }], [6, '@embedding', { o: 0 }, 200]]); sc.play('p' + KEY, {}, [[4, '@page', { x: -12 }, 260, 100], [4, '@declined', { x: 0 }, 300], [7, '@search', { y: -KEY * H }, 700]]);
  sc.play('q1', {}, [[6, '@embedding', { o: 0 }, 200]]); sc.play('q2', { o: 0 }, [[6, '@embedding', { o: 1 }, 260, -220]]); sc.play('qn', { x: 20, o: 0 }, [[6, '@list', { x: 0, o: 1 }, 400]]); sc.play('kn', { x: 20, o: 0 }, [[6, '@numbers', { x: 0, o: 1 }, 400]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Embeddings'], ['A list of numbers that stands', 'for the meaning of a text'], { on: 6, wait: '@embedding+300' }, '@list', 104) + t.promise(92, 400, [['Text becomes numbers', '@becomes'], ['A search uses them', '@search'], ['See when it is wrong', '@wrong']], 7) };
  };
})();

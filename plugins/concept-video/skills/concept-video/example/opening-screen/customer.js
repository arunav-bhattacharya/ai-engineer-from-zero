/* Step 1, the opening in three parts: a customer on the sofa, the phone with the chat, and behind the scene the list of the help pages. The page in place 1 sounds right and is wrong; the right one stands in place 6. Reranking brings it to the top. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NAMES = ['Permission taken back', 'Funds not ready', 'Wrong payment type', 'Payment refused', 'Insufficient funds', 'Payment does not match'], H = 74, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 130;
    return T.top('h1', '6', 'help pages found') + T.top('h2', '', 'A better order')
      + NAMES.map(function (q, i) { return T.g('n' + i, T.svg(T.box(x, y + i * H + 5, 50, 50, 25, '#DCE7F8', 1.2)) + T.row(x, y + i * H + 5, 50, i + 1, 23, { w: 50, al: 'center', b: 1 })); }).join('')
      + NAMES.map(function (q, i) { return T.g('p' + i, T.bar('a' + i, x + 66, y + i * H, w - 66, H - 14, '', { fill: '#F3F6FB' }) + (i === 0 || i === 5 ? T.bar('c' + i, x + 66, y + i * H, w - 66, H - 14, '', { fill: i ? '#CFE8DF' : '#F6D5CB' }) : '') + T.row(x + 86, y + i * H, H - 14, q, 23)); }).join('');
  };
  sc = k.scr({ id: 'd1', pair: 'cu1-sofa', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Support bot', sad: [3, '@wrong'], three: [4, '@page'], off: [6, '@reranking'], panel: panel,
    chat: [{ me: ['I agreed to $40.', 'Why did you', 'take $60?'], on: [1, '@agreed'] }, { from: 'Support bot', it: ['You took back', 'your permission.'], think: [2, '@bot'], on: [3, '@you'] }, { bad: 'Wrong', on: [3, '@wrong'] }] });
  sc.play('h1', {}, [[6, '@reranking', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[6, '@reranking', { o: 1 }, 300, -200]]);
  NAMES.forEach(function (q, i) {
    sc.play('n' + i, { in: 1 }, [[4, '@page', {}, 300, -600 - i * 110]]);
    sc.play('p' + i, { in: 1 }, [[4, '@page', {}, 300, -600 - i * 110]].concat(i === 5 ? [[6, '@better', { x: 14 }, 220, 300], [6, '@better', { y: -5 * H }, 700, 60], [6, '@order', { x: 0 }, 220]] : [[6, '@better', { y: H }, 700, 60]]));
  });
  sc.fade('c0', 0, [[4, '@page', 1, 300, -1500]]); sc.fade('c5', 0, [[4, '@reason', 1]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Reranking'], ['A second step reads the pages', 'and finds a better order'], { on: 6, wait: '@reranking+300' }, '@reads', 104) + t.promise(92, 400, [['Add the second step', '@add'], ['Test it', '@test'], ['When it cannot help', '@cannot']], 7) };
  };
})();

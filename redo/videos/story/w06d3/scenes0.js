/* Step 1, the opening in three parts: a customer at her desk with letters, the window with the chat, and behind the scene the search. It gets only four words. "it" says nothing, so it finds the late fee. With the full question it finds the debit card. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var TXT = [['Late fee', '$30'], ['Returned payment', '$25'], ['Limits', '$1 to $10,000'], ['Debit card', '$3']], RH = 54, ST = 62;
  var panel = function (B, T) {
    var x = B.x + 28, w = B.w - 48, y = B.y + 122, fy = y + 236, ry = y + 112;
    return T.top('h1', '4', 'words') + T.top('h2', '', 'The full question')
      + T.t(x, y, 'The search gets', 22, { c: T.MUT }) + T.bar('q', x, y + 34, w, 70, 'How much is', { fill: '#C6D9F6', z: 30, b: 1 })
      + T.svg('<path d="M' + (x + 13) + ' ' + ry + 'h' + (w - 26) + 'a12 12 0 0 1 12 12v46a12 12 0 0 1-12 12h-' + (w - 26) + 'a12 12 0 0 1-12-12v-46a12 12 0 0 1 12-12z" fill="#FBEFEA" stroke="#B24A31" stroke-width="2.2" stroke-dasharray="8 7"/>') + T.g('no', T.row(x + 18, ry, 70, 'it?', 30, { b: 1, c: T.CLAY })) + T.bar('it', x, ry, w, 70, 'it?', { fill: '#C6D9F6', z: 30, b: 1 }) + T.bar('dc', x, ry, w, 70, 'a debit card?', { fill: '#CFE8DF', z: 30, b: 1 })
      + T.t(x, y + 200, 'It finds', 22, { c: T.MUT })
      + TXT.map(function (q, i) { var v = fy + i * ST; return T.bar('a' + i, x, v, w, RH, '', { fill: '#F3F6FB' }) + (i % 3 ? '' : T.bar('c' + i, x, v, w, RH, '', { fill: i ? '#CFE8DF' : '#F6D5CB' })) + T.g('t' + i, T.row(x + 18, v, RH, q[0], 23) + T.row(x + w - (i === 2 ? 168 : 88), v, RH, q[1], 22, { w: i === 2 ? 150 : 70, al: 'right', b: 1 }), x + w / 2, v + 27); }).join('');
  };
  sc = k.scr({ id: 'a1', pair: 'cu5-letters', screen: 'window', clean: 1, tag: 'Customer', title: 'Help bot', sad: [3, '@but'], three: [3, '@payment'], off: [5, '@query'], panel: panel,
    chat: [{ me: ['Can I pay with', 'a debit card?'], on: [1, '@can'] }, { from: 'Help bot', it: ['Yes.'], think: [1, '@card'], on: [1, '@yes'] }, { me: ['How much is it?'], on: [2, '@how'] }, { from: 'Help bot', it: ['The late fee', 'is $30.'], on: [3, '@late'] }, { bad: 'Wrong', on: [3, '@but'] }] });
  sc.play('h1', {}, [[5, '@full', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@full', { o: 1 }, 300, -200]]);
  sc.play('q', {}, [[4, '@these', { x: 12 }, 200], [4, '@these', { x: 0 }, 300, -210]]); sc.play('it', {}, [[4, '@these', { x: 12 }, 200, -150], [4, '@these', { x: 0 }, 300, -360], [4, '@debit', { y: -14, o: 0 }, 260]]); sc.play('no', { o: 0 }, [[4, '@debit', { o: 1 }, 240, -240], [5, '@full', { o: 0 }, 160]]);
  sc.play('dc', { y: -40, o: 0 }, [[5, '@full', { y: 0, o: 1 }, 420, -100]]);
  sc.fade('c0', 1, [[5, '@full', 0, 300, -520]]); sc.fade('c3', 0, [[5, '@full', 1, 300, -700]]); sc.play('t3', {}, [[4, '@card', { x: 12 }, 200], [4, '@card', { x: 0 }, 300, -210], [5, '@full', { s: 1.04 }, 200, -700], [5, '@full', { s: 1 }, 260, -920]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Query', 'rewriting'], ['A model writes the full question', 'before the search'], { on: 5, wait: '@query+300' }, '@full', 104) + t.promise(92, 442, [['Build this step', '@build'], ['Where it fails', '@fails'], ['What to measure', '@measure']], 6) };
  };
})();

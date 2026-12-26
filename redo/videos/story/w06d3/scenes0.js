/* Step 1, the opening in three parts: a customer in her armchair with her phone, the phone with the chat, and behind the scene a rack with word tiles, and the list that the search finds: the same four texts as in the log of step 2, with no debit card. The search gets only four words. "it" says nothing, so the bot takes the late fee. With the full question of step 6, the debit card is the first text. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var TXT = [['AutoPay', ''], ['Limits', '$1 to $10,000'], ['Late fee', '$30'], ['Returned payment', '$25']];
  // the panel is a rack with word tiles, two shelves. On the upper one stand the four words, the lower one stays empty, with two open places for the words that are missing. Then the tiles say the full question. Below them the list that the search finds
  var W1 = [['How', 72], ['much', 86], ['is', 48], ['it?', 58]], WF = [['How', 72], ['much', 86], ['does', 78], ['it', 44], ['cost', 74]], W2 = [['to', 48], ['use', 64], ['a', 40], ['debit', 82], ['card?', 86]];
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, V = [B.y + 131, B.y + 239], TH = 74, ly = B.y + 392, LH = 59;
    var tile = function (id, X, v, tw, s, c, col) { return T.g(id, T.svg(T.box(X, v, tw, TH, 6, d.c.mid, 1.5) + T.box(X, v, tw, TH - 6, 6, c, 1.5)) + T.row(X, v, TH - 6, s, 26, { b: 2, w: tw, al: 'center', c: col }), X + tw / 2, v + TH / 2); };
    var shelf = function (v) { return T.box(x + 8, v + TH, w - 16, 10, 0, '#fff', 1.4) + T.box(x, v + TH + 7, w, 17, 3, d.c.mid, 1.6) + T.box(x, v + TH - 8, 14, 32, 3, d.c.mid, 1.6) + T.box(x + w - 14, v + TH - 8, 14, 32, 3, d.c.mid, 1.6); };
    var put = function (L) { var X = x + 26; return L.map(function (q) { var r = X; X += q[1] + 9; return r; }); }, X1 = put(W1), XF = put(WF), X2 = put(W2);
    return T.top('h1', '4', 'words') + T.top('h2', '', 'The full question')
      + T.t(x + 2, B.y + 90, 'The search gets', 22, { c: T.MUT }) + T.svg(shelf(V[0]) + shelf(V[1]))
      + W1.map(function (q, i) { return tile('q' + i, X1[i], V[0], q[1], q[0], '#fff'); }).join('') + T.g('no', T.deco(tile('nt', X1[3], V[0], W1[3][1], 'it?', d.c.clay, T.CLAY)))
      + T.g('ga', T.svg(W2.map(function (q, i) { return i < 3 ? '' : '<rect x="' + (X2[i] + 1) + '" y="' + (V[1] + 3) + '" width="' + (q[1] - 2) + '" height="' + (TH - 6) + '" rx="6" fill="#FBEFEA" stroke="#B24A31" stroke-width="2" stroke-dasharray="7 6"/>'; }).join('')))
      + W2.map(function (q, i) { return tile('d' + i, X2[i], V[1], q[1], q[0], d.c.green); }).join('') + WF.map(function (q, i) { return i < 2 ? '' : tile('f' + i, XF[i], V[0], q[1], q[0], d.c.green); }).join('')
      + T.t(x + 2, B.y + 357, 'It finds', 22, { c: T.MUT }) + T.svg(T.box(x, ly, w, 4 * LH + 2, 2, '#fff', 1.6))
      + T.g('c0', T.svg(T.box(x + 1, ly + 1 + 2 * LH, w - 2, LH - 1, 0, d.c.clay, 0))) + T.g('c3', T.svg(T.box(x + 1, ly + 1, w - 2, LH - 1, 0, d.c.green, 0))) + T.svg(d.many(3, function (i) { return d.line('M' + (x + 1) + ' ' + (ly + 1 + (i + 1) * LH) + 'h' + (w - 2), '#BFD0EE', 1.3); }))
      + T.g('t0', TXT.map(function (q, i) { var v = ly + 1 + i * LH; return T.row(x + 22, v, LH, q[0], 24) + (q[1] ? T.row(x + w - 192, v, LH, q[1], 24, { w: 170, al: 'right', b: 1 }) : ''); }).join(''))
      // with the full question: the debit card is the first text, the others do not matter
      + T.g('t3', T.row(x + 22, ly + 1, LH, 'Debit card', 24, { b: 1 }) + T.row(x + w - 192, ly + 1, LH, '$3', 24, { w: 170, al: 'right', b: 2 }) + T.svg(d.many(3, function (i) { var v = ly + 1 + (i + 1) * LH + LH / 2 - 4; return T.box(x + 22, v, [150, 188, 126][i], 8, 4, '#D5DFF0', 0); })));
  };

  sc = k.scr({ id: 'a1', open: 1, pair: 'cu5-window', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Help bot', sad: [3, '@but'], three: [3, '@payment'], off: [5, '@query'], cue: { want: ['$3 with a debit card', [3, '@three']], got: ['$30 late fee', [3, '@thirty']] }, panel: panel,
    chat: [{ me: ['Can I pay with', 'a debit card?'], on: [1, '@can'] }, { from: 'Help bot', it: ['Yes.'], think: [1, '@card'], on: [1, '@yes'] }, { me: ['How much is it?'], on: [2, '@how'] }, { it: ['The late fee', 'is $30.'], on: [3, '@late'] }, { bad: 'Wrong', on: [3, '@but'] }] });
  sc.play('h1', {}, [[5, '@full', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@full', { o: 1 }, 300, -200]]);
  W1.forEach(function (q, i) { sc.play('q' + i, {}, [[4, '@these', { y: -7 }, 160, 60 - i * 130], [4, '@these', { y: 0 }, 220, -110 - i * 130]].concat(i === 3 ? [[4, '@debit', { o: 0 }, 200]] : i === 2 ? [[5, '@full', { o: 0 }, 160, 100]] : [])); }); ['no', 'ga'].forEach(function (id) { sc.play(id, { o: 0 }, [[4, '@debit', { o: 1 }, 240], [5, '@full', { o: 0 }, 200]]); });
  [2, 3, 4].forEach(function (i) { sc.play('f' + i, { y: -40, o: 0 }, [[5, '@full', { y: 0, o: 1 }, 320, -100 - (i - 2) * 90]]); }); W2.forEach(function (q, i) { sc.play('d' + i, { y: -40, o: 0 }, [[5, '@full', { y: 0, o: 1 }, 320, -370 - i * 90]]); });
  sc.fade('c0', 1, [[5, '@search', 0, 200, 100]]); sc.play('t0', {}, [[5, '@search', { o: 0 }, 200, 100]]); sc.fade('c3', 0, [[5, '@search', 1, 300, -120]]); sc.play('t3', { o: 0 }, [[5, '@search', { o: 1 }, 300, -120]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Query', 'rewriting'], ['A model writes the full question', 'before the search'], { on: 5, wait: '@query+600' }, '@full', 104) + t.promise(92, 442, [['Build this step', '@build'], ['Where it fails', '@fails'], ['What to measure', '@measure']], 6) };
  };
})();

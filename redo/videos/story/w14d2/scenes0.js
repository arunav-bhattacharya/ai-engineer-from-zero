/* Step 1, the opening in three parts: a customer in a post office, the phone with the chat, and behind the scene the texts that the bot found. It takes the three at the top, and two of them belong to another customer. In the tests there was only one customer.
   At the title a filter goes into the list: the texts of this customer stand above it, the others stay below. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, D = [['Runs on the 3rd', 1], ['Runs on the 9th', 0], ['Runs on the 21st', 0], ['How AutoPay works', 1], ['Runs on the 14th', 0], ['Change the date', 1]], H = 75, RH = 66, FH = 56, NEW = [0, 3, 4, 1, 5, 2];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 122, one = function (id, s, c) { return T.top(id, '', s, c); };
    return one('h1', 'The bot takes the best 3') + one('h2', '2 are of another customer', T.CLAY) + one('h3', 'In your tests: 1 customer') + one('h5', 'All 3 go into the answer', T.CLAY) + one('h4', 'First the filter, then 3')
      + T.svg(D.map(function (q, i) { return T.dash(x + 2, y + i * H + 2, w - 4, RH - 4, 10); }).join('')).replace('<svg', '<svg id="' + T.id('em') + '"')
      + D.map(function (q, i) { var v = y + i * H, lw = q[1] ? 90 : 180, al = { w: lw, al: 'right', b: 1 }; return T.g('r' + i, T.bar('a' + i, x, v, w, RH, '', { fill: '#F3F6FB' }) + (i < 3 ? T.bar('b' + i, x, v, w, RH, '', { fill: '#C6D9F6' }) : '') + (q[1] ? T.bar('g' + i, x, v, w, RH, '', { fill: '#CFE8DF' }) : T.bar('x' + i, x, v, w, RH, '', { fill: '#F6D5CB' }))
        + T.row(x + 18, v, RH, q[0], 23, { b: 1 }) + T.g('l' + i, T.row(x + w - 18 - lw, v, RH, q[1] ? 'Yours' : 'Other customer', 20.5, Object.assign({ c: q[1] ? '#2F6E50' : T.CLAY }, al)))); }).join('')
      + T.bar('f', x, y + 3 * H, w, FH - 10, 'Filter: only your texts', { fill: T.BLUE, c: '#fff', b: 1, z: 24, mid: 1 }) + T.g('fr', T.svg(T.box(x - 8, y - 7, w + 16, 3 * H + 5, 17, 'none', 3.5, T.BLUE)));
  };
  sc = k.scr({ id: 'c1', pair: 'cu11-post', clean: 1, tag: 'Customer', app: 'Support bot', sad: [2, '@texts'], three: [2, '@takes'], off: [6, '@system'], panel: panel,
    chat: [{ me: ['When does my', 'automatic', 'payment run?'], on: [1, '@asks'] }, { from: 'Support bot', it: ['On the 3rd,', 'the 9th and', 'the 21st.'], think: [1, '@payment'], on: [2, 0] }, { bad: 'Only one is right', on: [2, '@texts'] }] });
  D.forEach(function (q, i) {
    if (i < 3) sc.fade('b' + i, 0, [[2, '@best', 1, 220, 200 - i * 200]].concat(q[1] ? [] : [[6, '@million', 0, 400]]));
    sc.play('l' + i, { o: 0 }, [[3, i < 3 ? (q[1] ? '@another' : '@two') : '@customer', { o: 1 }, 260, i < 3 ? 100 - i * 160 : -i * 60]]);
    if (q[1]) { sc.fade('g' + i, 0, [[3, i ? '@customer' : '@another', 1, 260, i ? -i * 60 : 0]]); sc.play('r' + i, {}, [[6, '@searches', { y: (NEW[i] - i) * H }, 760, -300]]); }
    else { sc.fade('x' + i, 0, [[3, i < 3 ? '@two' : '@customer', 1, 260, i < 3 ? 100 - i * 160 : -i * 60], [6, '@million', 0, 400]]); sc.play('r' + i, {}, [[5, '@only', { o: 0 }, 240, 100 - i * 60], [6, '@lesson', { o: 1 }, 240], [6, '@searches', { y: (NEW[i] - 1 - i + (NEW[i] > 2 ? 1 : 0)) * H + (NEW[i] > 2 ? FH : 0) }, 760, -300]]); }
  });
  sc.play('em', {}, [[6, '@searches', { o: 0 }, 200]]);
  sc.play('f', { x: -60, o: 0 }, [[6, '@for', { x: 0, o: 1 }, 420, -500]]);
  sc.play('h1', {}, [[3, '@two', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@two', { o: 1 }, 240, -180], [4, '@go', { o: 0 }, 160]]); sc.play('h5', { o: 0 }, [[4, '@go', { o: 1 }, 240, -180], [5, '@only', { o: 0 }, 160]]); sc.play('fr', { o: 0 }, [[4, '@reads', { o: 1 }, 320], [5, '@only', { o: 0 }, 200], [6, '@million', { o: 1 }, 320]]); sc.play('h3', { o: 0 }, [[5, '@only', { o: 1 }, 240, -180], [6, '@lesson', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[6, '@lesson', { o: 1 }, 260, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['RAG', 'at scale'], ['System design for a', 'chatbot that searches'], { on: 6, wait: '@system+500' }, '@chatbot', 104) + t.promise(92, 462, [['Say the numbers out loud', '@numbers'], ['Put the filter in its place', '@filter'], ['Plan for failures', '@failures']], 7) };
  };
})();

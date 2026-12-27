/* Step 1, the opening in three parts: a customer in a post office, the phone with the chat, and behind the scene a letter box with the texts that the bot found. The three letters in the upper compartment go into the answer, and two of them belong to another customer. In the tests there was only one customer.
   At the title a filter goes between the compartments: the texts of this customer lie above it, the others stay below. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, D = [['Runs on the 3rd', 1], ['Runs on the 9th', 0], ['Runs on the 21st', 0], ['How AutoPay works', 1], ['Runs on the 14th', 0], ['Change the date', 1]], H = 67, RH = 61, FH = 58, NEW = [0, 3, 4, 1, 5, 2];
  // the panel is a letter box with two compartments: above the three letters that the bot takes, below the other ones. PL = the place of a letter; the bar with the lock, later the filter, is between the compartments
  var PL = function (n) { return n * H + (n > 2 ? FH : 0); };
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, top = B.y + 96, y = top + 66, lx = x + 14, lw = w - 28, one = function (id, s, c) { return T.top(id, '', s, c); };
    var let1 = function (id, v, c) { var c1 = function (a, b, p, q) { return 'M' + a + ' ' + b + 'l' + p + ' ' + q; }; return T.g(id, T.svg(d.box(lx, v, lw, RH, 3, c, 1.4) + d.line(c1(lx + 2, v + 2, 10, 8) + c1(lx + lw - 2, v + 2, -10, 8) + c1(lx + 2, v + RH - 2, 10, -8) + c1(lx + lw - 2, v + RH - 2, -10, -8), 0, 1.1))); }, room = function (v) { return d.box(x + 8, v - 6, w - 16, 3 * H + 6, 2, '#fff', 1.3); }, lv = y + 3 * H;
    return one('h1', 'The bot takes the best 3') + one('h2', '2 are of another customer', T.CLAY) + one('h3', 'In your tests: 1 customer') + one('h5', 'All 3 go into the answer', T.CLAY) + one('h4', 'First the filter, then 3')
      + T.svg(d.box(x + 30, y + PL(5) + H + 6, 46, 12, 0, d.c.mid, 1.4) + d.box(x + w - 76, y + PL(5) + H + 6, 46, 12, 0, d.c.mid, 1.4) + d.shape('M' + x + ' ' + (y + PL(5) + H + 8) + 'V' + (top + 34) + 'a34 34 0 0 1 34-34H' + (x + w - 34) + 'a34 34 0 0 1 34 34V' + (y + PL(5) + H + 8) + 'Z', d.c.mid, 1.8)
        + d.box(x + 76, top + 13, w - 152, 34, 4, d.c.blue, 1.5) + d.box(x + 90, top + 36, w - 180, 6, 1, d.c.ink, 0) + d.line('M' + (x + 76) + ' ' + (top + 20) + 'H' + (x + w - 76), 0, 1.1) + d.disc(x + 48, top + 30, 5, '#fff', 1.2) + d.disc(x + w - 48, top + 30, 5, '#fff', 1.2) + room(y) + room(y + PL(3))
        + d.disc(x + w / 2, lv + FH / 2 - 3, 11, '#fff', 1.4) + d.line('M' + (x + w / 2) + ' ' + (lv + FH / 2 - 8) + 'v10', 0, 2.6))
      + T.g('em', T.svg(D.map(function (q, i) { return T.dash(lx + 2, y + PL(i) + 2, lw - 4, RH - 4, 4); }).join('')))
      + D.map(function (q, i) { var v = y + PL(i), rw = q[1] ? 90 : 180, al = { w: rw, al: 'right', b: 1 }; return T.g('r' + i, let1('a' + i, v, '#fff') + (i < 3 ? let1('b' + i, v, '#C6D9F6') : '') + (q[1] ? let1('g' + i, v, d.c.green) : let1('x' + i, v, d.c.clay))
        + T.row(lx + 20, v, RH, q[0], 22.5, { b: 1 }) + T.g('l' + i, T.row(lx + lw - 20 - rw, v, RH, q[1] ? 'Yours' : 'Other customer', 20.5, Object.assign({ c: q[1] ? '#2F6E50' : T.CLAY }, al)))); }).join('')
      + T.g('f', T.svg(d.box(x + 8, lv + 3, w - 16, FH - 12, 3, T.BLUE, 1.4) + [x + 24, x + w - 24].map(function (u) { return d.disc(u, lv + FH / 2 - 3, 4, '#fff', 1); }).join('')) + T.row(x, lv + 3, FH - 12, 'Filter: only your texts', 24, { c: '#fff', b: 1, w: w, al: 'center' }))
      + T.g('fr', T.svg(d.box(x + 8, y - 6, w - 16, 3 * H + 6, 2, 'none', 4, T.BLUE)));
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu11-post', clean: 1, tag: 'Customer', app: 'Support bot', sad: [4, '@stranger'], three: [2, '@takes'], off: [6, '@system'], cue: { want: ['Only your own date', [1, '@automatic']], got: ['Dates of a stranger', [4, '@stranger']] }, panel: panel,
    chat: [{ me: ['When does my', 'automatic', 'payment run?'], on: [1, '@asks'] }, { from: 'Support bot', it: ['On the 3rd,', 'the 9th and', 'the 21st.'], think: [1, '@payment'], on: [4, '@go'] }, { bad: 'Only one is right', on: [4, '@stranger'] }] });
  D.forEach(function (q, i) {
    if (i < 3) sc.fade('b' + i, 0, [[2, '@best', 1, 220, 200 - i * 200]].concat(q[1] ? [] : [[6, '@searches', 0, 10]]));
    sc.play('l' + i, { o: 0 }, [[3, i < 3 ? (q[1] ? '@another' : '@two') : '@customer', { o: 1 }, 260, i < 3 ? 100 - i * 160 : -i * 60]]);
    if (q[1]) { sc.fade('g' + i, 0, [[3, i ? '@customer' : '@another', 1, 260, i ? -i * 60 : 0]]); sc.play('r' + i, {}, [[6, '@searches', { y: PL(NEW[i]) - PL(i) }, 760, -300]]); }
    else { sc.fade('x' + i, 0, [[3, i < 3 ? '@two' : '@customer', 1, 260, i < 3 ? 100 - i * 160 : -i * 60], [6, '@searches', 0, 10]]); sc.play('r' + i, {}, [[5, '@only', { o: 0 }, 240, 100 - i * 60], [6, '@searches', { y: PL(NEW[i]) - PL(i) }, 10], [6, '@for', { o: 1 }, 320, -200 - i * 60]]); }
  });
  sc.play('em', {}, [[6, '@for', { o: 0 }, 200, -100]]);
  sc.play('f', { x: -60, o: 0 }, [[6, '@for', { x: 0, o: 1 }, 420, -500]]);
  sc.play('h1', {}, [[3, '@two', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@two', { o: 1 }, 240, -180], [4, '@go', { o: 0 }, 160]]); sc.play('h5', { o: 0 }, [[4, '@go', { o: 1 }, 240, -180], [5, '@only', { o: 0 }, 160]]); sc.play('fr', { o: 0 }, [[4, '@reads', { o: 1 }, 320], [5, '@only', { o: 0 }, 200], [6, '@million', { o: 1 }, 320]]); sc.play('h3', { o: 0 }, [[5, '@only', { o: 1 }, 240, -180], [6, '@searches', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[6, '@searches', { o: 1 }, 260, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['RAG', 'at scale'], ['System design for a', 'chatbot that searches'], { on: 6, wait: '@system+500' }, '@chatbot', 104) + t.promise(92, 462, [['Say the numbers out loud', '@numbers'], ['Put the filter in its place', '@filter'], ['Plan for failures', '@failures']], 7) };
  };
})();

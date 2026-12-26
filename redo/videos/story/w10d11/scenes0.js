/* Step 1, the opening in three parts: a customer on a path in the park, the phone with the answer of the bill app, and behind the scene where the number came from: the page, the quote, the answer, one below the other.
   The company changes its page, so the quote has no page any more and turns red with the answer. At the title the quote is checked against the page of today, and all three agree. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, Y = [168, 346, 518], H = [138, 132, 132];
  var panel = function (B, T) {
    var x = B.x + 22, w = B.w - 44, cx = B.x + B.w / 2;
    // one block: a small line, one large line, a mark at the right side
    var blk = function (id, i, fill, a, n, o) { o = o || {}; return T.g(id, T.svg(T.box(x, Y[i], w, H[i], 14, fill, 1.4) + (o.mark ? T[o.mark](x + w - 34, Y[i] + 34, 15) : '')) + T.t(x + 22, Y[i] + 16, a, 22, { c: o.c || T.MUT, b: 0 }) + T.t(x + 22, Y[i] + 50, n, 40, { b: 2, c: o.c, lh: 1.15 }) + (o.sub ? T.t(x + 22, Y[i] + 100, o.sub, 21, { c: o.c || T.MUT }) : ''), cx, Y[i] + H[i] / 2); };
    var link = function (id, i, c, cut) { var a = Y[i] + H[i], b = Y[i + 1], m = (a + b) / 2; return T.g(id, T.svg('<path d="M' + cx + ' ' + a + 'V' + b + '" stroke="' + c + '" stroke-width="5"' + (cut ? ' stroke-dasharray="6 6"' : '') + '/>' + (cut ? T.cross(cx, m, 13) : ''))); };
    return T.top('h0', '', 'An AI research agent') + T.top('h1', '', 'The page changed', T.CLAY) + T.top('h2', '', 'Check each quote')
      + link('l0', 0, T.BLUE) + link('l1', 1, T.BLUE) + link('x0', 0, '#A03E28', 1) + link('g0', 0, '#2F7D55')
      + blk('p0', 0, '#DCE5F2', 'Page of City Power', '1.5%', { sub: 'Late payment' }) + blk('p1', 0, '#C6D9F6', 'Page of City Power, new', '2%', { sub: 'Late payment' })
      + blk('q0', 1, '#DCE5F2', 'The quote in the report', '“1.5%”') + blk('q1', 1, '#F6D5CB', 'An old quote', '“1.5%”', { c: T.CLAY, mark: 'cross' }) + blk('q2', 1, '#CFE8DF', 'The quote, checked', '“2%”', { mark: 'tick' })
      + blk('a0', 2, '#DCE5F2', 'The answer of the app', '1.5%') + blk('a1', 2, '#F6D5CB', 'The answer of the app', '1.5%', { c: T.CLAY, mark: 'cross' }) + blk('a2', 2, '#CFE8DF', 'The answer of the app', '2%', { mark: 'tick' });
  };
  sc = k.scr({ id: 'c1', pair: 'kate-phone', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@but'], three: [3, '@number'], off: [6, '@evidence'], panel: panel,
    chat: [{ me: ['What is the fee', 'of City Power for', 'a late payment?'], on: [1, '@customer'] }, { from: 'Bill app', it: ['The fee', 'is 1.5%.'], think: [1, '@late'], on: [2, '@one'] }, { me: ['My bill says 2%.'], on: [2, '@but'] }, { bad: 'Wrong', on: [2, '@two'] }] });
  sc.play('p0', { in: 1 }, [[3, '@agent', {}, 320], [4, '@changed', { x: -50, o: 0 }, 380]]); sc.play('p1', { x: 60, o: 0 }, [[4, '@changed', { x: 0, o: 1 }, 480, -260]]);
  sc.play('l0', { o: 0 }, [[3, '@writes', { o: 1 }, 200, 200], [4, '@changed', { o: 0 }, 200, -300]]); sc.play('q0', { in: 1 }, [[3, '@writes', {}, 320], [4, '@quote#2', { o: 0 }, 260]]);
  sc.play('l1', { o: 0 }, [[3, '@report', { o: 1 }, 200, 100]]); sc.play('a0', { in: 1 }, [[3, '@report', {}, 320], [5, '@answer', { o: 0 }, 260]]);
  sc.play('x0', { o: 0 }, [[5, '@not', { o: 1 }, 260], [6, '@row', { o: 0 }, 200]]); sc.play('g0', { o: 0 }, [[6, '@row', { o: 1 }, 260, -200]]);
  sc.play('q1', { o: 0 }, [[4, '@quote#2', { o: 1 }, 260], [6, '@row', { o: 0 }, 160]]); sc.play('q2', { o: 0 }, [[6, '@row', { o: 1 }, 300, -160]]);
  sc.play('a1', { o: 0 }, [[5, '@answer', { o: 1 }, 260], [6, '@checks', { o: 0 }, 160]]); sc.play('a2', { o: 0 }, [[6, '@checks', { o: 1 }, 300, -160]]);
  sc.play('h0', {}, [[4, '@changed', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[4, '@changed', { o: 1 }, 260, -180], [6, '@evidence', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@evidence', { o: 1 }, 300, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['The evidence', 'ledger'], ['Each quote gets a row,', 'and each row gets a check'], { on: 6, wait: '@evidence+300' }, '@ledger', 92) + t.promise(92, 440, [['One row for each quote', '@row'], ['Four checks', '@checks'], ['Three verdicts', '@verdicts']], 6) };
  };
})();

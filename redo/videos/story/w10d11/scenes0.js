/* Step 1, the opening in three parts: a customer on a path in the park, the phone with the answer of the bill app, and behind the scene where the number came from: the page of the company, and below it an open ledger with the quote at the right and the answer at the left.
   The company changes its page, so the quote has no page any more and turns red with the answer. At the title the quote is checked against the page of today, and all three agree. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the panel has the shape of its topic: an open ledger with two columns. At the left the claim, at the right the quote that proves it. The page of the company stands above the book, with a line down to its quote
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, c = x + w / 2, y = B.y + 90, by = y + 158, bh = 384, py = by + 14, ph = bh - 34, X = [x + 16, c + 6], PW = w / 2 - 22, ry = py + 56, RH = 122, lx = x + w - 44, ln = py + 56 + RH;
    var web = function (id, fill, a, n) { return T.g(id, T.svg(T.box(x + 16, y, w - 32, 122, 8, fill, 1.5) + d.line('M' + (x + 16) + ' ' + (y + 26) + 'h' + (w - 32), 0, 1.2) + d.many(3, function (q) { return d.disc(x + 32 + q * 15, y + 13, 4, '#fff', 1.1); }) + T.box(x + 84, y + 7, w - 116, 12, 6, '#fff', 1)) + T.t(x + 34, y + 40, a, 22, { b: 1 }) + T.t(x + 34, y + 72, 'Late payment', 21, { c: T.MUT }) + T.t(x + w - 164, y + 52, n, 44, { b: 2, w: 114, al: 'right', lh: 1.15 })); };
    var cell = function (id, i, fill, s, n, o) { o = o || {}; return T.g(id, T.svg(T.box(X[i], ry, PW, RH, 0, fill, 1.2, '#9DB3D8') + (o.mark ? T[o.mark](X[i] + (i ? 180 : 146), ry + 77, 13) : '')) + T.t(X[i] + 14 + i * 12, ry + 14, s, 21, { c: o.c || T.MUT, b: o.mark ? 1 : 0 }) + T.t(X[i] + 14 + i * 12, ry + 53, n, 36, { b: 2, c: o.c, lh: 1.2 })); };
    var link = function (id, col, cut) { return T.g(id, T.svg(d.line('M' + lx + ' ' + (y + 122) + 'V' + ry, col, 4, cut ? '1 9' : '') + (cut ? T.cross(lx, y + 140, 13) : d.disc(lx, y + 122, 5, col, 0) + d.disc(lx, ry, 5, col, 0)))); };
    var arrow = function (id) { return T.g(id, T.svg(d.disc(c, ry + 78, 17, '#fff', 1.4) + d.arrow(c + 9, ry + 78, c - 9, ry + 78, T.BLUE, 2.8))); };
    return T.top('h0', '', 'An AI research agent') + T.top('h1', '', 'The page changed', T.CLAY) + T.top('h2', '', 'Check each quote')
      // the book: its cover, the edges of the pages below, two pages, the fold, the ruled lines
      + T.svg(T.box(x, by, w, bh, 10, d.c.deep, 1.8) + [0, 1, 2].map(function (q) { return T.box(X[0] - 8 + q * 2, py + 8 - q * 2 + 2, w - 16 - q * 4, ph, 3, '#fff', 1.1); }).join('') + T.box(X[0], py, w / 2 - 16, ph, 3, '#fff', 1.4) + T.box(c, py, w / 2 - 16, ph, 3, '#fff', 1.4) + d.line('M' + (c - 7) + ' ' + (py + 1) + 'v' + (ph - 2) + 'M' + (c + 7) + ' ' + (py + 1) + 'v' + (ph - 2), '#C3CFE3', 1.2)
        + [0, 1].map(function (i) { var a = i ? c + 8 : X[0] + 1, z = a + w / 2 - 26; return d.line('M' + a + ' ' + ry + 'H' + z, T.BLUE, 2) + d.many(4, function (q) { return d.line('M' + a + ' ' + (ln + 34 + q * 34) + 'H' + z, '#C3CFE3', 1.2); }) + d.line('M' + (a + 118) + ' ' + ln + 'V' + (py + ph - 2), '#E7B7AA', 1.2); }).join(''))
      + T.row(X[0] + 14, py + 8, 42, 'The answer', 24, { b: 2 }) + T.row(X[1] + 26, py + 8, 42, 'The quote', 24, { b: 2 })
      + web('p0', d.c.blue, 'Page of City Power', '1.5%') + web('p1', '#C6D9F6', 'Page today', '2%')
      + cell('q0', 1, d.c.pale, 'In the report', '“1.5%”') + cell('q1', 1, d.c.clay, 'Old', '“1.5%”', { c: T.CLAY, mark: 'cross' }) + cell('q2', 1, d.c.green, 'Checked', '“2%”', { c: '#23614A', mark: 'tick' })
      + cell('a0', 0, d.c.pale, 'Of the app', '1.5%') + cell('a1', 0, d.c.clay, 'Of the app', '1.5%', { c: T.CLAY, mark: 'cross' }) + cell('a2', 0, d.c.green, 'Of the app', '2%', { c: '#23614A', mark: 'tick' })
      + link('l0', T.BLUE) + link('x0', '#B24A31', 1) + link('g0', d.c.ok) + arrow('l1');
  };
  sc = k.scr({ id: 'c1', pair: 'kate-phone', clean: 1, open: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@but'], three: [3, '@number'], off: [6, '@evidence'], cue: { want: ['2%', [2, '@two']], got: ['1.5%', [2, '@but']] }, panel: panel,
    chat: [{ me: ['What is the fee', 'of City Power for', 'a late payment?'], on: [1, '@customer'] }, { from: 'Bill app', it: ['The fee', 'is 1.5%.'], think: [1, '@late'], on: [2, '@one'] }, { me: ['My bill says 2%.'], on: [2, '@but'] }, { bad: 'Wrong', on: [2, '@two'] }] });
  sc.play('p0', { in: 1 }, [[3, '@agent', {}, 320], [4, '@changed', { x: -50, o: 0 }, 380]]); sc.play('p1', { x: 60, o: 0 }, [[4, '@changed', { x: 0, o: 1 }, 480, -260]]);
  sc.play('l0', { o: 0 }, [[3, '@writes', { o: 1 }, 200, 200], [4, '@changed', { o: 0 }, 200, -300]]); sc.play('q0', { o: 0 }, [[3, '@writes', { o: 1 }, 320], [4, '@quote#2', { o: 0 }, 260]]);
  sc.play('l1', { o: 0 }, [[3, '@report', { o: 1 }, 200, 100]]); sc.play('a0', { o: 0 }, [[3, '@report', { o: 1 }, 320], [5, '@answer', { o: 0 }, 260]]);
  sc.play('x0', { o: 0 }, [[5, '@not', { o: 1 }, 260], [6, '@row', { o: 0 }, 200]]); sc.play('g0', { o: 0 }, [[6, '@row', { o: 1 }, 260, -200]]);
  sc.play('q1', { o: 0 }, [[4, '@quote#2', { o: 1 }, 260], [6, '@row', { o: 0 }, 160]]); sc.play('q2', { o: 0 }, [[6, '@row', { o: 1 }, 300, -160]]);
  sc.play('a1', { o: 0 }, [[5, '@answer', { o: 1 }, 260], [6, '@checks', { o: 0 }, 160]]); sc.play('a2', { o: 0 }, [[6, '@checks', { o: 1 }, 300, -160]]);
  sc.play('h0', {}, [[4, '@changed', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[4, '@changed', { o: 1 }, 260, -180], [6, '@evidence', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@evidence', { o: 1 }, 300, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['The evidence', 'ledger'], ['Each quote gets a row,', 'and each row gets a check'], { on: 6, wait: '@evidence+300' }, '@ledger', 92) + t.promise(92, 440, [['One row for each quote', '@row'], ['Four checks', '@checks'], ['Three verdicts', '@verdicts']], 6) };
  };
})();

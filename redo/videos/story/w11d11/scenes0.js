/* Step 1, the opening in three parts: a customer in the market, the phone with a wrong answer, and behind the scene the contract as one long unfolded leaflet of twelve pages. Page two has the rule. A reading frame lies only on the last four pages, so page two is lost. At the title a test asks for page two, and the frame lies on the full contract. */
(function () {
  var k = KIT, S = k.S, t = k.studio, PH = 167, sc;
  // the panel is one long leaflet, unfolded: twelve pages with the folds between them. A reading frame lies on the last four pages; at the title it lies on all of them
  var panel = function (B, T) {
    var d = T.d, x = B.x + 12, w = B.w - 24, y = B.y + 108, pw = w / 4, X = function (i) { return x + (i % 4) * pw; }, Y = function (i) { return y + Math.floor(i / 4) * PH; }, s = '', i;
    var lay = function (id, i, c) { return T.g(id + i, T.svg(d.box(X(i), Y(i), pw, PH, 0, c, 0))); }, lines = function (i, n) { return d.many(n, function (j) { return d.box(X(i) + 16, Y(i) + 56 + j * 17, j % 3 === 2 ? pw - 54 : pw - 32, 5, 2.5, '#A9B9D3', 0); }); };
    var ring = function (v, h) { return T.box(x - 12, v - 12, w + 24, h + 24, 10, '').match(/d="([^"]+)"/)[1] + 'M' + x + ' ' + v + 'V' + (v + h) + 'H' + (x + w) + 'V' + v + 'Z'; };
    var frame = function (id, v, h) { return T.g(id, T.svg(d.shape(ring(v, h), T.BLUE, 1.5) + [[x - 6, v - 6], [x + w + 6, v - 6], [x - 6, v + h + 6], [x + w + 6, v + h + 6]].map(function (q) { return d.disc(q[0], q[1], 2.6, '#fff', 0); }).join(''))); };
    for (i = 0; i < 12; i++) s += lay('b', i, '#C6D9F6') + (i === 1 ? lay('r', i, d.c.clay) + lay('g', i, d.c.green) : '') + lay('w', i, '#C6D9F6')
      + T.g('p' + i, T.row(X(i) + 16, Y(i) + 12, 34, i + 1, 25, { b: 1 }) + T.svg(lines(i, i === 1 ? 2 : 5)) + (i === 1 ? T.g('nd', T.row(X(i), Y(i) + 102, 34, 'No dogs', 22.5, { b: 2, w: pw, al: 'center' }), X(i) + pw / 2, Y(i) + 119) : ''));
    return T.top('h1', '', 'The rule is on page 2') + T.top('h2', '12', 'pages went in') + T.top('h3', '4', 'pages are read', T.CLAY) + T.top('h5', '12', 'pages go in') + T.top('h4', '', 'A test asks for page 2')
      + T.svg(d.box(x, y, w, 3 * PH, 2, '#fff', 0) + d.many(12, function (i) { return i % 2 ? d.box(X(i), Y(i), pw, PH, 0, '#EDF2FB', 0) : ''; })) + s
      + T.svg([1, 2, 3].map(function (q) { return d.line('M' + (x + q * pw) + ' ' + y + 'v' + 3 * PH, '#7C90B8', 1.3, '7 6'); }).join('') + [1, 2].map(function (q) { return d.line('M' + x + ' ' + (y + q * PH) + 'h' + w, '#7C90B8', 1.3, '7 6'); }).join('') + d.box(x, y, w, 3 * PH, 2, 'none', 1.7))
      + frame('f1', y + 2 * PH, PH) + frame('f2', y, 3 * PH);
  };
  sc = k.scr({ id: 'p1', open: 1, pair: 'cu3-market', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Contract app', sad: [3, '@but', 0], three: [3, '@page'], off: [6, '@long'], cue: { want: ['The rule: no dogs', [3, '@no']], got: ['No word about dogs', [3, '@but']] }, panel: panel,
    chat: [{ me: ['Can I keep', 'a dog in', 'this flat?'], on: [1, '@can'] }, { from: 'AI model', it: ['The contract', 'does not', 'mention dogs.'], think: [2, '@app'], on: [2, '@contract'] }, { bad: 'Wrong', on: [3, '@but'] }] });
  sc.play('h1', {}, [[4, '@full', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@full', { o: 1 }, 260, -100], [5, '@last', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[5, '@last', { o: 1 }, 260, -100], [6, '@long', { o: 0 }, 180, 100]]); sc.play('h5', { o: 0 }, [[6, '@long', { o: 1 }, 260, -100], [7, '@how', { o: 0 }, 180, 100]]); sc.play('h4', { o: 0 }, [[7, '@how', { o: 1 }, 260, -100]]);
  for (var i = 0; i < 12; i++) {
    sc.play('p' + i, { in: 1 }, [[3, '@page', {}, 280, -560 - i * 50]]);
    sc.play('w' + i, { o: 0 }, [[4, '@went', { o: 1 }, 200, 300 - i * 70], [4, '@went', { o: 0 }, 260, 100 - i * 70], [6, '@very', { o: 1 }, 200, -i * 60], [6, '@very', { o: 0 }, 260, -200 - i * 60]]);      // a wave over the pages: they all go in
    sc.fade('b' + i, 0, i > 7 ? [[5, '@last', 1, 300, -(i - 8) * 110]] : i === 1 ? [] : [[7, '@how', 1, 260, -400 - i * 90]]);
  }
  sc.play('nd', {}, [[6, '@finds', { s: 1.16 }, 200], [6, '@finds', { s: 1 }, 260, -200]]);
  sc.fade('r1', 0, [[3, '@rule', 1, 300]]); sc.fade('g1', 0, [[7, '@how', 1, 300, -1100]]);
  sc.play('f1', { y: 24, o: 0 }, [[5, '@last', { y: 0, o: 1 }, 420, 100], [7, '@how', { o: 0 }, 200]]); sc.play('f2', { o: 0 }, [[7, '@how', { o: 1 }, 300, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Long', 'context'], ['What goes in,', 'and what the model finds'], { on: 6, wait: '@long+300' }, '@goes', 104) + t.promise(92, 462, [['What a long text costs', '@costs'], ['What a model skips', '@skips'], ['How to test yours', '@test']], 7) };
  };
})();

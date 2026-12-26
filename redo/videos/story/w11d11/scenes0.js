/* Step 1, the opening in three parts: a customer in the market, the phone with a wrong answer, and behind the scene the twelve pages of the contract. Page two has the rule. The model reads only the last row, so page two is lost. At the title a test asks for page two, and the full contract is read. */
(function () {
  var k = KIT, S = k.S, t = k.studio, PH = 152, STEP = 165, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, pw = (w - 36) / 4, X = function (i) { return x + (i % 4) * (pw + 12); }, Y = function (i) { return y + Math.floor(i / 4) * STEP; }, lines = function (i, c, n) { var s = '', j; for (j = 0; j < n; j++) s += T.box(X(i) + 13, Y(i) + 52 + j * 18, j % 3 === 2 ? pw - 48 : pw - 26, 7, 3.5, c, 0); return s; };
    var lay = function (id, i, c) { return '<div class="a" id="' + T.id(id + i) + '" style="inset:0">' + T.svg(T.box(X(i), Y(i), pw, PH, 11, c, 1.3)) + '</div>'; }, frame = function (id, v, h) { return T.g(id, T.svg('<path d="' + T.box(x - 7, v - 7, w + 14, h + 14, 16, '').match(/d="([^"]+)"/)[1] + '" fill="none" stroke="' + T.BLUE + '" stroke-width="5"/>')); }, s = '', i;
    for (i = 0; i < 12; i++) s += T.g('p' + i, T.svg(T.box(X(i), Y(i), pw, PH, 11, '#F3F6FB', 1.3)) + lay('b', i, '#C6D9F6') + (i === 1 ? lay('r', i, '#F6D5CB') + lay('g', i, '#CFE8DF') : '') + T.row(X(i) + 13, Y(i) + 10, 32, i + 1, 24, { b: 1 }) + T.svg(lines(i, '#A9B9D3', i === 1 ? 2 : 5)) + (i === 1 ? T.row(X(i), Y(i) + 98, 34, 'No dogs', 22, { b: 2, w: pw, al: 'center' }) : ''), X(i) + pw / 2, Y(i) + PH / 2);
    return T.top('h1', '', 'The rule is on page 2') + T.top('h2', '12', 'pages went in') + T.top('h3', '4', 'pages are read', T.CLAY) + T.top('h4', '', 'A test asks for page 2') + s + frame('f1', y + 2 * STEP, PH) + frame('f2', y, 2 * STEP + PH);
  };
  sc = k.scr({ id: 'p1', pair: 'cu3-market', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Contract app', sad: [3, '@but', 0], three: [3, '@page'], off: [6, '@long'], panel: panel,
    chat: [{ me: ['Can I keep', 'a dog in', 'this flat?'], on: [1, '@can'] }, { from: 'AI model', it: ['The contract', 'does not', 'mention dogs.'], think: [2, '@app'], on: [2, '@contract'] }, { bad: 'Wrong', on: [3, '@but'] }] });
  sc.play('h1', {}, [[4, '@full', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@full', { o: 1 }, 260, -100], [5, '@last', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[5, '@last', { o: 1 }, 260, -100], [7, '@how', { o: 0 }, 180, 100]]); sc.play('h4', { o: 0 }, [[7, '@how', { o: 1 }, 260, -100]]);
  for (var i = 0; i < 12; i++) {
    sc.play('p' + i, { in: 1 }, [[3, '@page', {}, 280, -560 - i * 50], [4, '@went', { y: -8 }, 200, 300 - i * 70], [4, '@went', { y: 0 }, 240, 300 - i * 70], [6, '@very', { y: -8 }, 200, -i * 60], [6, '@very', { y: 0 }, 240, -i * 60]].concat(i === 1 ? [[6, '@finds', { x: 7 }, 140], [6, '@finds', { x: -7 }, 160], [6, '@finds', { x: 0 }, 160]] : []));
    sc.fade('b' + i, 0, i > 7 ? [[5, '@last', 1, 300, -(i - 8) * 110]] : i === 1 ? [] : [[7, '@how', 1, 260, -400 - i * 90]]);
  }
  sc.fade('r1', 0, [[3, '@rule', 1, 300]]); sc.fade('g1', 0, [[7, '@how', 1, 300, -1100]]);
  sc.play('f1', { y: 24, o: 0 }, [[5, '@last', { y: 0, o: 1 }, 420, 100], [7, '@how', { o: 0 }, 200]]); sc.play('f2', { o: 0 }, [[7, '@how', { o: 1 }, 300, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Long', 'context'], ['What goes in,', 'and what the model finds'], { on: 6, wait: '@long+300' }, '@goes', 104) + t.promise(92, 462, [['What a long text costs', '@costs'], ['What a model skips', '@skips'], ['How to test yours', '@test']], 7) };
  };
})();

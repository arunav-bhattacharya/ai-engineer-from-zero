/* Step 1, the opening in three parts: Olivia at her desk, the terminal with the small tests and the comparison of the two bots (the same command as in step 9), and behind the scene the bot as a mixing desk with six sliders, one for each new piece. All are up, and nobody knows which one makes it worse. At the title one after the other goes up, and the bad one is found and goes down again.
   The two numbers are the real result of step 9. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NAME = ['Rewriter', 'Filter', 'New search', 'Sorter', 'Gate 1', 'Gate 2'], BAD = 2, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, D = T.dark, ln = function (id, v, q, c) { return T.cmd('t' + id, x, y + v, q, { c: c, z: 21 }); };
    return ln('a', 0, '$ uv run pytest') + ln('b', 32, '6 passed', D.ok) + T.g('tc', ln('c1', 86, '$ uv run python -m') + ln('c2', 118, '&nbsp;&nbsp;rag.compare')) + ln('d', 162, '10 customer questions', '#fff')
      + T.card2('te', x, y + 210, w, 'Old bot: the right text', '0.90, near the top') + T.card2('tf', x, y + 300, w, 'New bot: the right text', '0.80, lower down', 'bad') + T.did('tg', x, y + 390, 'Answers go wrong', { bad: 1 }) + T.card2('th', x, y + 440, w, '6 changes at one time', 'Which one is it?');
  };
  // the panel has the shape of its topic: a mixing desk with six sliders, one for each new piece. Up = on
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, y = B.y, w = B.w, cw = (w - 40) / 3, X = function (i) { return x + 14 + (i % 3) * (cw + 6); }, V = function (i) { return y + 108 + Math.floor(i / 3) * 260; };
    var state = function (id, i, bg, c) { return T.g(id + i, T.svg(T.box(X(i), V(i), cw, 244, 5, bg, 1.3) + d.disc(X(i) + cw / 2, V(i) + 19, 7, c, 1.3))); };
    return T.top('h1', '', 'Six new pieces') + T.top('h2', '', 'All at one time', T.CLAY) + T.top('h3', '', 'One at a time')
      + T.svg([x + 24, x + w - 74].map(function (q) { return T.box(q, y + 620, 50, 12, 3, C.ink, 0); }).join('') + T.box(x, y + 94, w, 528, 10, C.mid, 1.8))
      + NAME.map(function (q, i) {
        var m = X(i) + cw / 2, t0 = V(i) + 52, two = q.indexOf(' s') > 0;
        return T.svg(T.box(X(i), V(i), cw, 244, 5, '#fff', 1.3) + d.disc(m, V(i) + 19, 7, C.blue, 1.3)) + state('b', i, C.blue, T.BLUE) + state('r', i, C.clay, C.red) + state('g', i, C.green, C.ok) + (i === BAD ? state('z', i, '#fff', C.blue) : '')
          + T.svg(d.many(11, function (n) { var l = n % 5 ? 6 : 12; return d.line('M' + (m - 34) + ' ' + (t0 + n * 12) + 'h' + l + 'M' + (m + 34) + ' ' + (t0 + n * 12) + 'h' + -l, 0, 1.1); }) + T.box(m - 4, t0 - 8, 8, 136, 4, C.ink, 0))
          + T.g('k' + i, T.svg(T.box(m - 19, t0 + 101, 38, 26, 4, '#fff', 1.6) + d.many(2, function (n) { return d.line('M' + (m - 13) + ' ' + (t0 + 107 + n * 14) + 'h26', '#8EA3C6', 1.2); }) + d.line('M' + (m - 19) + ' ' + (t0 + 114) + 'h38', T.BLUE, 3)))
          + T.t(X(i), V(i) + (two ? 188 : 200), two ? 'New<br>search' : q, 22, { b: 1, w: cw, al: 'center', lh: 1.15 });
      }).join('');
  };
  sc = k.scr({ id: 'd1', open: 1, pair: 'olivia-office', clean: 1, dark: 1, title: 'Terminal', head: 'The new bot', panelFont: 'text', tag: 'Olivia, developer', sad: [3, '@lower'], three: [0], off: [5, '@one'], cue: { want: ['The new bot wins', [3, '@win']], got: ['Lower in the list', [3, '@lower']] }, ray: [1, '@olivia'], x: 394, wide: 316, panelWidth: 322, shift: { x: 96 }, big: { x: 0 }, body: body, panel: panel });
  [['b', 1, '@passed'], ['c', 2, '@together'], ['d', 2, '@same'], ['e', 3, '@bot'], ['f', 3, '@lower', 120], ['g', 3, '@answers'], ['h', 4, '@nobody']].forEach(function (q) { sc.play('t' + q[0], { in: 1 }, [[q[1], q[2], {}, 300, q[3] || 0]]); });
  sc.play('h1', {}, [[4, '@same', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[4, '@same', { o: 1 }, 260, -180], [5, '@one', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@one', { o: 1 }, 260, -180]]);
  NAME.forEach(function (q, i) {
    var ON = { y: -108 }, OFF = { y: 0 }, tryAt = [[5, '@same'], [5, '@before'], [6, '@find']][i];      // the first three are tried again, one after the other
    sc.play('k' + i, {}, [[1, '@six', ON, 260, -i * 330], [5, '@way', OFF, 260, -i * 40]].concat(tryAt ? [[tryAt[0], tryAt[1], ON, 260]] : []).concat(i === BAD ? [[6, '@read', OFF, 260]] : []));
    sc.fade('b' + i, 0, [[1, '@six', 1, 200, -i * 330 - 80], [4, '@nobody', 0, 240, -i * 90]]);
    sc.fade('r' + i, 0, [[4, '@nobody', 1, 240, -i * 90], [5, '@way', 0, 220, -i * 40]].concat(i === BAD ? [[6, '@find', 1, 260, -120]] : []));
    sc.fade('g' + i, 0, tryAt && i !== BAD ? [[tryAt[0], tryAt[1], 1, 260, -120]] : []);
  });
  sc.play('z' + BAD, { o: 0 }, [[6, '@read', { o: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['One change', 'at a time'], ['The same questions', 'before and after it'], { on: 5, wait: '@one+800' }, '@same', 104) + t.promise(92, 462, [['Compare two bots', '@compare'], ['Find the bad change', '@find'], ['Read a log', '@read']], 6) };
  };
})();

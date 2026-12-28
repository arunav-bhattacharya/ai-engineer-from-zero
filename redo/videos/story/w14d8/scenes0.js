/* Step 1, the opening: an engineer at his desk, and beside him his desktop with two windows side by side: the résumé of Zoe and a dark terminal. He starts the program behind one line, and it prints another number. So the résumé goes, and the next one comes.
   No panel "Behind the scene": he sees all of it himself. Then one window shows what stands behind each line: nothing. Beside the title each line gets its command, and all lines are green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, LINE = ['AI helper for bills', 'Search: 40% better', 'Team of 12', 'Research agent'], NEW = [0, 'Search: 8 of 8 right', 'Release gate', 0], CV = [['AI helper for bills', '10 of 10 cases'], ['Search', '40% better'], ['Team of 12', 'Led AI adoption'], ['Research agent', '5 claims supported']], RUN = ['helper.protected_check', 'rag.keyword_vs_hybrid', 'research.attack', 'research.ledger'];
  // the place for the command of a line: empty, or with its command (green), or with nothing behind it (clay)
  var slot = function (T, p, i, x, y, w, h) { return T.g(p + 'e' + i, T.svg(T.dash(x, y, w, h, 11)) + T.row(x + 18, y, h, 'Command?', 22, { c: T.MUT })); };
  var none = function (T, p, x, y, w, h) { return T.g(p + 'n', T.svg(T.box(x, y, w, h, 11, '#fff', 1.2) + T.cross(x + w - 28, y + h / 2, 13)) + T.row(x + 18, y, h, 'No file prints the 40%', 22, { b: 1, c: T.CLAY })); };
  var free = function (b, T) {
    var x = b.x + 12, y = b.y + 56, H = 564, W = 268, TX = x + W + 12, TW = b.w - W - 36, rx = x + 14, rw = W - 28, tx = TX + 16, tw = TW - 32, D = T.dark, i;
    var s = T.desk(b, 'Laptop of the engineer'), row = function (n) { return y + 134 + n * 106; }, RH = 92;
    // the résumé of Zoe, and the next one
    s += T.win('cv', x, y, W, H, 'Résumé', {}, T.g('z', T.face('zf', rx + 34, y + 116, .78, 'Zoe') + T.row(rx + 82, y + 52, 34, 'Zoe', 25, { b: 2 }) + T.row(rx + 82, y + 84, 30, 'AI engineer', 21, { c: T.MUT })
        + CV.map(function (q, n) { var v = row(n), lay = function (id, c) { return T.g(id, T.svg(T.box(rx, v, rw, RH, 11, c, 1.2))); }; return T.g('b' + n, lay('ba' + n, '#F3F6FB') + (n === 1 ? T.g('bb', T.svg(T.box(rx, v, rw, RH, 11, '#C6D9F6', 3, T.BLUE))) + lay('bc', '#F6D5CB') : '') + T.t(rx + 16, v + 14, q[0], 21, { c: T.MUT }) + T.t(rx + 16, v + 46, q[1], 23.5, { b: 2 })); }).join(''))
      + T.g('nx', T.svg('<circle cx="' + (rx + 34) + '" cy="' + (y + 83) + '" r="32" fill="#DCE5F2" stroke="#8EA3C6" stroke-width="1.3"/>') + T.row(rx + 82, y + 68, 34, 'The next one', 23.5, { b: 2 }) + CV.map(function (q, n) { var v = row(n); return T.svg(T.box(rx, v, rw, RH, 11, '#F3F6FB', 1.2) + T.box(rx + 16, v + 22, 110, 14, 7, '#DCE5F2', 0) + T.box(rx + 16, v + 54, [170, 140, 190, 120][n], 16, 8, '#C9D6EB', 0)); }).join('')));
    // the terminal
    s += T.win('te', TX, y, TW, H, 'Terminal', { dark: 1 }, T.cmd('cp', tx, y + 56, '<span style="color:#3FD36B;font-weight:700">➜</span>&nbsp; <span style="color:#E9EBEE">▌</span>') + T.cmd('c0', tx, y + 56, '$ git clone …/zoe/search') + T.cmd('c1', tx, y + 90, "Cloning into 'search' ...", { c: D.dim }) + T.cmd('c2', tx, y + 146, '$ python -m rag.keyword_vs_hybrid') + T.cmd('c3', tx, y + 180, 'hybrid&nbsp; recall@2 8/8')
      + T.card2('c4', tx, y + 232, tw, 'Right text found', '8 of 8 questions', 'ok') + T.card2('c5', tx, y + 326, tw, 'Search: 40% better', 'Not in the output', 'bad') + T.card2('c6', tx, y + 420, tw, 'Is it wrong, or only old?', 'He does not know', '')).replace(/#141A24/g, '#15171A').replace(/#273043/g, '#2F3238');
    // what stands behind each line
    var v0 = y + 92, sx = x + 344, sw = b.w - 24 - 344 - 28;
    s += T.win('bl', x, y, b.w - 24, H, 'Behind each line', {}, T.row(x + 34, y + 50, 36, 'The résumé of Zoe', 22, { c: T.MUT }) + T.row(sx, y + 50, 36, 'The command that prints it', 22, { c: T.MUT }) + LINE.map(function (q, n) { var v = v0 + n * 116; return T.bar('r' + n, x + 14, v, b.w - 52, 104, '', { r: 14 }) + (n === 1 ? T.bar('rc', x + 14, v, b.w - 52, 104, '', { r: 14, fill: '#F6D5CB' }) : '') + T.row(x + 34, v, 104, q, 25, { b: 1 }) + slot(T, 'f', n, sx, v + 22, sw, 60) + (n === 1 ? none(T, 'f', sx, v + 22, sw, 60) : ''); }).join(''));
    return s;
  };
  // beside the title: the same four lines, one below the other, and each one gets its command
  var fin = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y0 = B.y + 86, P = 134, RH = 122;
    return T.g('h0', T.row(x + 8, B.y + 24, 44, 'Behind each line', 30, { b: 2 })) + LINE.map(function (q, i) {
      var y = y0 + i * P, lay = function (id, c) { return T.g(id + i, T.svg(T.box(x, y, w, RH, 14, c, 1.4))); };
      return lay('w', '#F3F6FB') + (i === 1 ? lay('k', '#F6D5CB') : '') + lay('g', '#CFE8DF') + T.g('q' + i, T.row(x + 20, y + 10, 40, q, 26, { b: 1 })) + (NEW[i] ? T.g('m' + i, T.row(x + 20, y + 10, 40, NEW[i], 26, { b: 1 })) : '')
        + slot(T, 'b', i, x + 14, y + 56, w - 28, 52) + (i === 1 ? none(T, 'b', x + 14, y + 56, w - 28, 52) : '')
        + T.g('o' + i, T.svg(T.box(x + 14, y + 56, w - 28, 52, 11, '#141A24', 0) + T.tick(x + w - 42, y + 82, 13)) + T.row(x + 30, y + 56, 52, T.mono(RUN[i]), 25, { c: '#E9E9E7' }));
    }).join('');
  };
  k.dir = '';      // this window is narrow: the arrow alone
  sc = k.scr({ id: 'f1', pair: 'jack-office', clean: 1, tag: 'Engineer', sad: [3, '@not'], three: [0], off: [6, '@cure'], cue: { want: ['Proof of 40% better', [1, '@forty']], got: ['No 40% in the output', [3, '@not']] }, ray: [0], x: 492, wide: 736, panelWidth: 452, shift: { x: -90 }, big: { x: -90, y: 0, s: 1 }, fade: 540, end: { x: -10, y: 16, s: .95 }, free: free, fin: fin });
  // the résumé: the line about the search, then the next person
  sc.fade('bb', 0, [[1, '@search', 1, 260], [3, '@not', 0, 260]]); sc.fade('bc', 0, [[3, '@not', 1, 260]]);
  sc.play('z', {}, [[4, '@next', { x: -30, o: 0 }, 300, 100]]); sc.play('nx', { x: 30, o: 0 }, [[4, '@next', { x: 0, o: 1 }, 420, -200]]);
  sc.play('cp', {}, [[2, '@public', { o: 0 }, 60]]);
  [['c0', 2, '@public'], ['c1', 2, '@public', -500], ['c2', 2, '@starts'], ['c3', 3, '@prints'], ['c4', 3, '@right'], ['c5', 3, '@not'], ['c6', 4, '@wrong']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2], {}, 320, q[3] || 0]]); });
  sc.play('cv', {}, [[5, '@memory', { o: 0 }, 240, 120]]); sc.play('te', {}, [[5, '@memory', { o: 0 }, 240, 120]]); sc.play('bl', { in: 1 }, [[5, '@memory', {}, 380, -60]]);
  sc.fade('rc', 0, [[5, '@no', 1, 260]]); sc.fade('fe1', 1, [[5, '@no', 0, 160]]); sc.play('fn', { o: 0 }, [[5, '@no', { o: 1 }, 260, -170]]);
  // the board: line after line turns green at "behind"
  sc.fade('be1', 0, []);
  LINE.forEach(function (_, i) {
    var a = -i * 280, w = '@behind'; if (i !== 1) sc.fade('be' + i, 1, [[6, w, 0, 180, a]]); else sc.play('bn', {}, [[6, w, { o: 0 }, 180, a]]);
    sc.fade('g' + i, 0, [[6, w, 1, 300, a]]); sc.play('o' + i, { o: 0 }, [[6, w, { o: 1 }, 300, a - 170]]);
    if (NEW[i]) { sc.play('q' + i, {}, [[6, w, { o: 0 }, 160, a]]); sc.play('m' + i, { o: 0 }, [[6, w, { o: 1 }, 260, a - 170]]); }
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Evidence', 'check'], ['Behind each line,', 'a command that prints it'], { on: 6, wait: '@cure+300' }, '@behind', 104) + t.promise(92, 462, [['Check each line', '@check'], ['Find the missing skills', '@skills']], 7) };
  };
})();

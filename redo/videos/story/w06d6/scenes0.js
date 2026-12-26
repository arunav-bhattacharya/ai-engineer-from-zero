/* Step 1, the opening in three parts: Olivia at her desk, the terminal with the small tests and the comparison of the two bots (the same command as in step 9), and behind the scene the bot with six switches, one for each new piece. All are on, and nobody knows which one makes it worse. At the title one after the other goes on, and the bad one is found.
   The two numbers are the real result of step 9. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NAME = ['Rewriter', 'Filter', 'New search', 'Sorter', 'Gate 1', 'Gate 2'], H = 72, STEP = 83, BAD = 2, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, D = T.dark, ln = function (id, v, q, c) { return T.cmd('t' + id, x, y + v, q, { c: c, z: 21 }); };
    return ln('a', 0, '$ uv run pytest') + ln('b', 32, '6 passed', D.ok) + T.g('tc', ln('c1', 86, '$ uv run python -m') + ln('c2', 118, '&nbsp;&nbsp;rag.compare')) + ln('d', 162, '10 customer questions', '#fff')
      + T.card2('te', x, y + 210, w, 'Old bot: the right text', '0.90, near the top') + T.card2('tf', x, y + 300, w, 'New bot: the right text', '0.80, lower down', 'bad') + T.did('tg', x, y + 390, 'Answers go wrong', { bad: 1 }) + T.card2('th', x, y + 440, w, '6 changes at one time', 'Which one is it?');
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 122, kx = x + w - 82, tr = function (v, c) { return T.svg(T.box(kx, v + 17, 68, 38, 19, c, 1.3)); }, layer = function (id, v, row, c) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + T.svg(T.box(x, v, w, H, 12, row, 1.2)) + tr(v, c) + '</div>'; };
    return T.top('h1', '', 'Six new pieces') + T.top('h2', '', 'All at one time', T.CLAY) + T.top('h3', '', 'One at a time')
      + NAME.map(function (q, i) { var v = y + i * STEP; return T.svg(T.box(x, v, w, H, 12, '#F3F6FB', 1.2)) + tr(v, '#DCE5F2') + layer('b' + i, v, '#DCE5F2', T.BLUE) + layer('r' + i, v, '#F6D5CB', '#B24A31') + layer('g' + i, v, '#CFE8DF', '#2F7D55') + T.row(x + 18, v, H, q, 24, { b: 1 }) + T.g('k' + i, T.svg('<circle cx="' + (kx + 19) + '" cy="' + (v + 36) + '" r="15" fill="#fff" stroke="' + T.INK + '" stroke-width="1.3"/>')); }).join('');
  };
  sc = k.scr({ id: 'd1', pair: 'olivia-office', clean: 1, dark: 1, title: 'Terminal', head: 'The new bot', panelFont: 'text', tag: 'Olivia, developer', sad: [3, '@lower'], three: [0], off: [5, '@one'], ray: [1, '@olivia'], x: 394, wide: 316, panelWidth: 322, shift: { x: 96 }, big: { x: 0 }, body: body, panel: panel });
  [['b', 1, '@passed'], ['c', 2, '@together'], ['d', 2, '@same'], ['e', 3, '@bot'], ['f', 3, '@lower', 120], ['g', 3, '@answers'], ['h', 4, '@nobody']].forEach(function (q) { sc.play('t' + q[0], { in: 1 }, [[q[1], q[2], {}, 300, q[3] || 0]]); });
  sc.play('h1', {}, [[4, '@same', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[4, '@same', { o: 1 }, 260, -180], [5, '@one', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@one', { o: 1 }, 260, -180]]);
  NAME.forEach(function (q, i) {
    var ON = { x: 30 }, OFF = { x: 0 }, tryAt = [[5, '@same'], [5, '@before'], [6, '@find']][i];      // the first three are tried again, one after the other
    sc.play('k' + i, {}, [[1, '@six', ON, 260, -i * 330], [5, '@way', OFF, 260, -i * 40]].concat(tryAt ? [[tryAt[0], tryAt[1], ON, 260]] : []));
    sc.fade('b' + i, 0, [[1, '@six', 1, 200, -i * 330 - 80], [4, '@nobody', 0, 240, -i * 90]]);
    sc.fade('r' + i, 0, [[4, '@nobody', 1, 240, -i * 90], [5, '@way', 0, 220, -i * 40]].concat(i === BAD ? [[6, '@find', 1, 260, -120]] : []));
    sc.fade('g' + i, 0, tryAt && i !== BAD ? [[tryAt[0], tryAt[1], 1, 260, -120]] : []);
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['One change', 'at a time'], ['The same questions', 'before and after it'], { on: 5, wait: '@one+800' }, '@same', 104) + t.promise(92, 462, [['Compare two bots', '@compare'], ['Find the bad change', '@find'], ['Read a log', '@read']], 6) };
  };
})();

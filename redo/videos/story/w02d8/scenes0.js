/* Step 1, the opening in three parts: Victor in a cafe, his editor with energy.py (the same line as in step 2) and the terminal below it, and behind the scene a book: the AI model. Old pages are written into it, then its cover and its clasp close. The page with the new name comes later, comes against the book and stays outside. So the assistant writes the old name again.
   At the end the new page lies on the book: you show it to the model. */
(function () {
  var k = KIT, S = k.S, t = k.studio, OLD = ['Books', 'Web pages', 'Old code', 'Old docs'], sc;
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 90, w = 332, h = 392, sp = 34, px = x + sp + 4, pw = w - sp - 14, RH = 84, r0 = y + 24, ny = B.y + 526, my = y + h / 2;
    return T.top('h1', '', 'The AI model') + T.top('h2', '', 'Closed: no new page') + T.top('h3', '', 'Show it the page', '#2F7D55')
      // the back cover, the pages, the page on top with its lines
      + T.svg(T.box(x, y, w, h, 7, T.BLUE, 1.8) + [8, 4, 0].map(function (q) { return d.box(px, y + 10 + q, pw + q - 6, h - 26, 2, '#fff', 1.1); }).join('') + d.line('M' + (px + 14) + ' ' + (y + 11) + 'V' + (y + h - 17), '#BFD0EE', 1.3) + OLD.map(function (q, i) { return d.line('M' + (px + 28) + ' ' + (r0 + (i + 1) * RH - 8) + 'h' + (pw - 52), '#C3D1E8', 1.4); }).join(''))
      + OLD.map(function (q, i) { return T.g('o' + i, T.row(px + 28, r0 + i * RH + 12, RH - 20, q, 24, { b: 1 }) + T.row(px + pw - 124, r0 + i * RH + 12, RH - 20, 'trapz', 23, { w: 100, al: 'right', c: T.MUT })); }).join('')
      // the cover turns on the spine
      + T.g('lid', T.svg(T.box(x + sp, y, w - sp, h, 7, T.BLUE, 1.8) + d.line('M' + (x + sp + 14) + ' ' + (y + 1) + 'V' + (y + h - 1), '#9DB8E6', 1.4) + T.box(x + sp + 28, y + 18, w - sp - 46, h - 36, 4, 'none', 1.4, '#9DB8E6') + T.box(x + sp + 48, y + 46, w - sp - 86, 112, 4, '#fff', 1.4)) + T.row(x + sp + 48, y + 54, 48, 'AI model', 27, { w: w - sp - 86, al: 'center', b: 2 }) + T.row(x + sp + 48, y + 100, 44, 'knows: trapz', 23, { w: w - sp - 86, al: 'center', c: T.MUT }), x + sp, my)
      + T.svg(T.box(x, y, sp, h, 7, d.c.mid, 1.8) + [40, 48, h - 48, h - 40].map(function (q) { return d.line('M' + (x + 1) + ' ' + (y + q) + 'h' + (sp - 2), 0, 1.2); }).join(''))
      + T.g('cla', T.svg(T.box(x + w - 78, my + 20, 96, 44, 6, d.c.blue, 1.8) + T.box(x + w - 60, my + 29, 42, 26, 4, '#fff', 1.5) + d.disc(x + w - 39, my + 42, 5, T.INK, 0) + [0, 1].map(function (q) { return d.line('M' + (x + w + 2 + q * 6) + ' ' + (my + 27) + 'v30', 0, 1.1); }).join('')), x + w + 18, my + 42)
      + T.g('new', T.svg(d.sheet(x + 16, ny, 300, 104, '#CFE8DF', 24) + d.text(x + 36, ny + 74, 250, 2, 12, 5, '#9CCBB6')) + T.row(x + 36, ny + 16, 46, 'New docs', 24, { b: 1 }) + T.row(x + 156, ny + 16, 46, 'trapezoid', 24, { w: 130, al: 'right', c: '#1F5F40', b: 1 }), x + 166, ny + 52);
  };
  // the editor: energy.py on top, the terminal below it. The assistant writes lines 4 and 5, two times the same. A row is 32 high
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, D = T.dark, C = T.kw, c = function (q, v) { return '<span style="color:' + q + '">' + v + '</span>'; }, TY = y + 236, sp = '&nbsp;&nbsp;&nbsp;&nbsp;', lit = function (id, v, n, f) { return T.g('e' + id, T.svg(T.box(x - 8, y + v, w + 16, n * 32, 7, f, 0))); };
    var ask = function (id, q) { return T.g('e' + id, T.svg(T.box(x, y + 172, w, 42, 9, '#2C3444', 0)) + T.row(x + 14, y + 172, 42, q, 21.5, { c: '#fff' })); };
    return T.svg('<path d="M' + (x - 19) + ' ' + TY + 'H' + (x + w + 19) + 'V' + (b.y + b.h) + 'a19 19 0 0 1 -19 19H' + x + 'a19 19 0 0 1 -19 -19Z" fill="#0D1118"/><path d="M' + (x - 19) + ' ' + TY + 'H' + (x + w + 19) + '" stroke="#3A465C" stroke-width="1.4"/>') + T.t(x, TY + 12, 'Terminal', 20.5, { c: '#D9E1F0' })
      + lit('hot', 96, 2, '#26344F') + lit('bad', 96, 1, '#5A2F2D')
      + T.ed('e1', x, y, 1, c(C.key, 'import') + ' numpy ' + c(C.key, 'as') + ' np') + T.ed('e2', x, y + 32, 2, '') + T.ed('e3', x, y + 64, 3, c(C.dim, '# energy of one server')) + T.g('enew', T.ed('e4', x, y + 96, 4, 'energy = np.' + c(C.fn, 'trapz') + '(') + T.ed('e5', x, y + 128, '', sp + 'load_kw, dx=' + c(C.num, '0.5') + ')'))
      + ask('s1', 'Assistant: 1 line added') + ask('s2', 'Assistant: now it works')
      + T.cmd('er1', x, TY + 48, '$ uv run pytest') + T.g('er2', ['AttributeError: module', "'numpy' has no attribute", "'trapz'"].map(function (q, i) { return T.cmd('er2' + i, x, TY + 80 + i * 32, q, { c: D.bad }); }).join('')) + T.cmd('er3', x, TY + 192, '$ uv run pytest') + T.cmd('er4', x, TY + 224, '1 failed: the same error', { c: D.bad });
  };
  k.dir = '';      // this window is narrow: the arrow alone
  sc = k.scr({ id: 'h1', open: 1, pair: 'victor-cafe', clean: 1, dark: 1, title: 'energy.py', tag: 'Victor, developer', sad: [2, '@stops'], three: [0], off: [6, '@how'], cue: { want: ['A name that exists', [2, '@new']], got: ['A removed name', [2, '@old']] }, ray: [1, '@coding'], x: 500, wide: 354, panelWidth: 350, shift: { x: -96 }, fade: 540, end: { x: -60, y: 0, s: 1 }, panel: panel, body: body });
  sc.play('enew', { o: 0 }, [[1, '@writes', { o: 1 }, 300], [5, '@assistant', { o: 0 }, 200], [5, '@old', { o: 1 }, 260]]); sc.play('ehot', { o: 0 }, [[1, '@writes', { o: 1 }, 300], [2, '@function', { o: 0 }, 300], [5, '@old', { o: 1 }, 260], [5, '@again', { o: 0 }, 260]]); sc.play('ebad', { o: 0 }, [[2, '@function', { o: 1 }, 300], [5, '@assistant', { o: 0 }, 200], [5, '@again', { o: 1 }, 260]]);
  sc.play('es1', { in: 1 }, [[1, '@line#2'], [5, '@assistant', { o: 0 }, 200]]); sc.play('es2', { in: 1 }, [[5, '@old', {}, 300, -300]]);
  [['er1', 2, '@program'], ['er2', 2, '@stops'], ['er3', 5, '@again', 100], ['er4', 5, '@sounds']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2], {}, 320, q[3] || 0]]); });
  var OFF = { o: 0 }, ON = { o: 1 };
  sc.play('o0', {}, []); sc.play('o1', {}, []);
  sc.play('o2', { y: -18, o: 0 }, [[3, '@learned', { y: 0, o: 1 }, 360, 0]]); sc.play('o3', { y: -18, o: 0 }, [[3, '@old', { y: 0, o: 1 }, 360, 0]]);
  sc.play('lid', { ry: 88, o: 0 }, [[3, '@one', ON, 40, 0], [3, '@one', { ry: 0 }, 700, -40]]); sc.play('cla', { x: 40, o: 0 }, [[3, '@read', { x: 0, o: 1 }, 360, -200]]);
  sc.play('new', { y: 24, o: 0 }, [[4, '@page', { y: 0, o: 1 }, 360], [4, '@never', { y: -44 }, 260, 100], [4, '@never', { y: 0 }, 300, -160], [7, '@add', { y: -104 }, 620, 200]]);
  sc.play('h1', {}, [[4, '@never', OFF, 160, 160]]); sc.play('h2', OFF, [[4, '@never', ON], [7, '@add', OFF, 160, 160]]); sc.play('h3', OFF, [[7, '@add', ON]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['How models', 'are trained'], ['A model learns from text,', 'long before you ask it'], { on: 6, wait: '@how+300' }, '@learns', 104) + t.promise(92, 462, [['What a model learns', '@learns'], ['Why it likes old names', '@likes'], ['How to add new pages', '@add']], 7) };
  };
})();

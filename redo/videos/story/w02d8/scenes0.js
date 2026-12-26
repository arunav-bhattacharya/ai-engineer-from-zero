/* Step 1, the opening in three parts: Victor in a cafe, his editor with energy.py (the same line as in step 2) and the terminal below it, and behind the scene a box: the AI model. Old pages lie in it, then a lid closes it. The page with the new name comes later, falls on the lid and stays outside. So the assistant writes the old name again. */
(function () {
  var k = KIT, S = k.S, t = k.studio, OLD = ['Books', 'Web pages', 'Old code', 'Old docs'], P = 78, sc;
  var panel = function (B, T) {
    var x = B.x + 18, w = B.w - 36, top = B.y + 246, bot = B.y + 612, bx = x + 16, bw = w - 32;
    return T.top('h1', '', 'The AI model') + T.top('h2', '', 'Closed: no new page', T.CLAY) + T.top('h3', '', 'Show it the page', '#2F7D55')
      + T.svg('<path d="M' + (x + 3) + ' ' + top + 'V' + (bot - 14) + 'a14 14 0 0 0 14 14H' + (x + w - 17) + 'a14 14 0 0 0 14-14V' + top + '" fill="#E4ECF9" stroke="' + T.INK + '" stroke-width="6" stroke-linecap="round"/>')
      + OLD.map(function (q, i) { return T.bar('o' + i, bx, bot - 18 - (i + 1) * P + 12, bw, P - 12, q, { fill: '#FFFFFF', z: 24, b: 1, right: 'trapz', rz: 23, rc: T.MUT }); }).join('')
      + T.g('lid', T.svg(T.box(x - 6, top - 26, w + 12, 28, 9, T.BLUE, 1.5)))
      + T.bar('new', bx, top - 26 - P + 11, bw, P - 12, 'New docs', { fill: '#CFE8DF', z: 24, b: 1, right: 'trapezoid', rz: 23, rc: '#1F5F40' });
  };
  // the editor: energy.py on top, the terminal below it. The assistant writes lines 4 and 5, two times the same. A row is 32 high
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, D = T.dark, C = T.kw, c = function (q, v) { return '<span style="color:' + q + '">' + v + '</span>'; }, TY = y + 236, sp = '&nbsp;&nbsp;&nbsp;&nbsp;', lit = function (id, v, n, f) { return T.g('e' + id, T.svg(T.box(x - 8, y + v, w + 16, n * 32, 7, f, 0))); };
    var ask = function (id, q) { return T.g('e' + id, T.svg(T.box(x, y + 172, w, 42, 9, '#2C3444', 0)) + T.row(x + 14, y + 172, 42, q, 21.5, { c: '#fff' })); };
    return T.svg('<path d="M' + (x - 19) + ' ' + TY + 'H' + (x + w + 19) + 'V' + (b.y + b.h) + 'a19 19 0 0 1 -19 19H' + x + 'a19 19 0 0 1 -19 -19Z" fill="#0D1118"/><path d="M' + (x - 19) + ' ' + TY + 'H' + (x + w + 19) + '" stroke="#3A465C" stroke-width="1.4"/>') + T.t(x, TY + 12, 'Terminal', 20.5, { c: '#D9E1F0' })
      + lit('hot', 96, 2, '#26344F') + lit('bad', 96, 1, '#5A2F2D')
      + T.ed('e1', x, y, 1, c(C.key, 'import') + ' numpy ' + c(C.key, 'as') + ' np') + T.ed('e2', x, y + 32, 2, '') + T.ed('e3', x, y + 64, 3, c(C.dim, '# energy of one server')) + T.g('enew', T.ed('e4', x, y + 96, 4, 'energy = np.' + c(C.fn, 'trapz') + '(') + T.ed('e5', x, y + 128, 5, sp + 'load_kw, dx=' + c(C.num, '0.5') + ')'))
      + ask('s1', 'Assistant: 1 line added') + ask('s2', 'Assistant: now it works')
      + T.cmd('er1', x, TY + 48, '$ uv run pytest') + T.g('er2', ['AttributeError: module', "'numpy' has no attribute", "'trapz'"].map(function (q, i) { return T.cmd('er2' + i, x, TY + 80 + i * 32, q, { c: D.bad }); }).join('')) + T.cmd('er3', x, TY + 192, '$ uv run pytest') + T.cmd('er4', x, TY + 224, '1 failed: the same error', { c: D.bad });
  };
  sc = k.scr({ id: 'h1', pair: 'victor-cafe', clean: 1, dark: 1, title: 'energy.py', tag: 'Victor, developer', sad: [2, '@stops'], three: [0], off: [6, '@how'], ray: [1, '@coding'], x: 500, wide: 354, panelWidth: 350, shift: { x: -96 }, fade: 540, end: { x: -60, y: 0, s: 1 }, panel: panel, body: body });
  sc.play('enew', { o: 0 }, [[1, '@writes', { o: 1 }, 300], [5, '@assistant', { o: 0 }, 200], [5, '@old', { o: 1 }, 260]]); sc.play('ehot', { o: 0 }, [[1, '@writes', { o: 1 }, 300], [2, '@function', { o: 0 }, 300], [5, '@old', { o: 1 }, 260], [5, '@again', { o: 0 }, 260]]); sc.play('ebad', { o: 0 }, [[2, '@function', { o: 1 }, 300], [5, '@assistant', { o: 0 }, 200], [5, '@again', { o: 1 }, 260]]);
  sc.play('es1', { in: 1 }, [[1, '@line#2'], [5, '@assistant', { o: 0 }, 200]]); sc.play('es2', { in: 1 }, [[5, '@old', {}, 300, -300]]);
  [['er1', 2, '@program'], ['er2', 2, '@stops'], ['er3', 5, '@again', 100], ['er4', 5, '@sounds']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2], {}, 320, q[3] || 0]]); });
  var OFF = { o: 0 }, ON = { o: 1 };
  sc.play('o0', {}, []); sc.play('o1', {}, []);
  sc.play('o2', { y: -330, o: 0 }, [[3, '@learned', ON, 200, 300], [3, '@learned', { y: 0 }, 620, 100]]); sc.play('o3', { y: -290, o: 0 }, [[3, '@old', ON, 200, 100], [3, '@old', { y: 0 }, 560, -100]]);
  sc.play('lid', { y: -90, o: 0 }, [[3, '@one', ON, 240], [3, '@read', { y: 0 }, 520, 0]]);
  sc.play('new', { y: -90, o: 0 }, [[4, '@page', { y: -40, o: 1 }, 360], [4, '@never', { y: 0 }, 260, 100], [4, '@never', { y: -16 }, 160], [4, '@never', { y: 0 }, 160], [7, '@add', { y: -10 }, 220], [7, '@add', { y: 0 }, 260]]);
  sc.play('h1', {}, [[4, '@never', OFF, 160, 160]]); sc.play('h2', OFF, [[4, '@never', ON], [7, '@add', OFF, 160, 160]]); sc.play('h3', OFF, [[7, '@add', ON]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['How models', 'are trained'], ['A model learns from text,', 'long before you ask it'], { on: 6, wait: '@how+300' }, '@learns', 104) + t.promise(92, 462, [['What a model learns', '@learns'], ['Why it likes old names', '@likes'], ['How to add new pages', '@add']], 7) };
  };
})();

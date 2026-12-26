/* Step 1, the opening in three parts: Zoe in the train, the terminal on her laptop, and behind the scene the four parts that her Mac needs. She sees only the next missing part, one after the other, until midnight. At the title all four stand there. */
(function () {
  var k = KIT, S = k.S, t = k.studio, PART = ['Tools', 'Code folder', 'Model', 'Database'], RUN = [['My first AI app', 'A tool is missing'], ['Start again', 'No code folder'], ['Start again', 'No AI model'], ['Start again', 'What is next?']], H = 113, STEP = 125, sc;
  var body = function (b, T) {
    return RUN.map(function (q, i) { var v = b.y + i * 102; return T.g('r' + i, T.row(b.x, v, 36, '<span style="color:#7FB79B">$</span>&nbsp; ' + q[0], 23, { c: '#E3EAF6' })) + T.g('e' + i, T.svg(T.box(b.x, v + 40, b.w, 44, 9, '#4A2B2B', 0)) + T.row(b.x + 14, v + 40, 44, q[1], 22.5, { c: '#F4B3A3', b: 1 })); }).join('')
      + T.g('zero', T.t(b.x, b.y + 430, '<span style="font-size:calc(var(--hk)*46px);font-weight:var(--h2)">0</span>&nbsp; lines of code', 24, { c: '#E3EAF6' }) + T.t(b.x, b.y + 492, 'after one evening', 21, { c: '#9FB0CC' }));
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 124, card = function (id, i, c, a, b, col, sign) { var v = y + i * STEP; return T.g(id, T.svg((c ? T.box(x, v, w, H, 13, c, 1.2) : '<path d="' + T.box(x, v, w, H, 13, '').match(/d="([^"]+)"/)[1] + '" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="9 8"/>') + (sign ? T[sign](x + w - 34, v + H / 2, 15) : '')) + T.t(x + 18, v + 22, a, 26, { b: 2, c: col }) + T.t(x + 18, v + 62, b, 21, { c: T.MUT })); };
    return T.top('h0', '7 PM', 'the start') + T.top('h1', '9 PM', 'one more') + T.top('h2', '11 PM', 'one more') + T.top('h3', '12', 'midnight', T.CLAY) + T.top('h4', '', 'Four parts first')
      + PART.map(function (q, i) { return card('q' + i, i, '', '?', 'Nobody told her') + (i < 3 ? card('b' + i, i, '#F6D5CB', q, 'Missing', T.CLAY, 'cross') + (i < 2 ? card('g' + i, i, '#CFE8DF', q, 'Ready', '', 'tick') : '') : '') + (i > 1 ? card('a' + i, i, '#CFE8DF', q, 'Ready', '', 'tick') : ''); }).join('');
  };
  sc = k.scr({ id: 'e1', pair: 'zoe-train', clean: 1, dark: 1, title: 'Terminal', tag: 'Zoe, developer', sad: [3, '@stops'], three: [0], off: [6, '@set'], ray: [1, '@run'], x: 396, wide: 312, panelWidth: 324, shift: { x: 90 }, big: { x: 0 }, body: body, panel: panel });
  var HD = [[[3, '@install']], [[3, '@install'], [4, '@shows']], [[4, '@shows'], [5, '@evening']], [[5, '@evening'], [6, '@set']], [[6, '@set']]];
  HD.forEach(function (q, i) { var a = i ? q[0] : null, z = i ? q[1] : q[0]; sc.play('h' + i, i ? { o: 0 } : {}, (a ? [[a[0], a[1], { o: 1 }, 260, -180]] : []).concat(z ? [[z[0], z[1], { o: 0 }, 180]] : [])); });
  [[0, [1, '@run'], [2, '@stops']], [1, [3, '@start'], [3, '@stops']], [2, [4, '@repair'], [4, '@shows']], [3, [4, '@never'], [4, '@wait']]].forEach(function (q) { sc.play('r' + q[0], { in: 1 }, [q[1]]); sc.play('e' + q[0], { in: 1 }, [q[2]]); });
  sc.play('zero', { in: 1 }, [[5, '@line']]);
  var out = function (i) { return [6, ['', '', '@model', '@database'][i], { o: 0 }, 160]; };
  PART.forEach(function (q, i) {
    var bad = [[2, '@missing'], [3, '@missing'], [4, '@error']][i], good = [[3, '@install'], [4, '@repair']][i];
    sc.play('q' + i, {}, [bad ? [bad[0], bad[1], { o: 0 }, 160] : out(i)]);
    if (bad) { sc.play('b' + i, { o: 0 }, [[bad[0], bad[1], { o: 1 }, 240, -100], good ? [good[0], good[1], { o: 0 }, 160] : out(i)]); if (good) sc.play('g' + i, { o: 0 }, [[good[0], good[1], { o: 1 }, 240, -100]]); }
    if (i > 1) sc.play('a' + i, { o: 0 }, [[6, ['', '', '@model', '@database'][i], { o: 1 }, 260, -120]]);
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Set up', 'your Mac'], ['Four parts, before', 'the first program'], { on: 6, wait: '@set+300' }, '@first', 104) + t.promise(92, 462, [['Set up all four', '@set'], ['One command checks them', '@check'], ['Find each fault fast', '@find']], 7) };
  };
})();

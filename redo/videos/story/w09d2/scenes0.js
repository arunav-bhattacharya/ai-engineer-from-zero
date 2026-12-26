/* Step 1, the opening in three parts: Mia on the office sofa, the chat app on her laptop, and behind the scene the bill app with three good tools. A closed wall stands below them: the request of the chat app hits it and falls back.
   Then each app gets a copy of its own, and one copy is wrong. At the title the wall is a door, the MCP server, and both apps are connected. */
(function () {
  var k = KIT, S = k.S, t = k.studio, TOOLS = ['Find a bill', 'Pay a bill', 'Payment status'], G = '#CFE8DF', C = '#F6D5CB', GT = '#1F5F40', CL = '#A03E28', TH = 68, WALL = 290, LANE = 358, LOW = 426, RH = 58, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, lay = function (id, u, v, a, h, c, q) { return T.g(id, T.svg(T.box(u, v, a, h, 11, c, 1.3)) + (q || '')); };
    var app = function (id, v, q) { return T.g(id, T.svg(T.box(x, y + v, w, RH, 12, '#DCE5F2', 1.3)) + lay(id + 'c', x, y + v, w, RH, C) + lay(id + 'g', x, y + v, w, RH, G) + T.row(x + 18, y + v, RH, q, 23, { b: 2 }) + [['1', 'own copy', '#3D4C6B'], ['2', 'wrong copy', CL], ['3', 'connected', GT]].map(function (r) { return T.g(id + r[0], T.row(x + w - 138, y + v, RH, r[1], 21, { w: 120, al: 'right', b: 1, c: r[2] })); }).join('')); };
    return T.top('h1', '', 'Three good tools') + T.top('h2', '', 'The same work again') + T.top('h3', '', 'One door for all apps')
      + T.svg('<path d="M' + (x + 60) + ' ' + (y + WALL + 50) + 'V' + (y + LOW) + 'M' + (x + w - 60) + ' ' + (y + WALL + 50) + 'V' + (y + LOW) + '" stroke="' + T.BLUE + '" stroke-width="5"/>').replace('<svg', '<svg id="' + T.id('line') + '"')
      + T.svg(T.box(x, y, w, WALL + 8, 16, '#F3F6FB', 1.5)) + T.row(x + 18, y + 4, 42, 'Bill app', 22, { b: 1, c: T.BLUE })
      + TOOLS.map(function (q, i) { var v = y + 46 + i * (TH + 11); return T.g('t' + i, T.svg(T.box(x + 12, v, w - 24, TH, 12, '#C6D9F6', 1.3)) + (i === 1 ? lay('tg', x + 12, v, w - 24, TH, G) : '') + T.row(x + 30, v, TH, q, 25, { b: 2 }) + (i === 1 ? T.g('tk', T.svg(T.tick(x + w - 42, v + TH / 2, 15)), x + w - 42, v + TH / 2) : ''), x + w / 2, v + TH / 2); }).join('')
      + T.g('wall', T.svg(T.box(x - 8, y + WALL - 8, w + 16, 52, 10, T.INK, 0)) + T.g('w0', T.row(x + 12, y + WALL - 8, 52, 'Closed', 23, { b: 2, c: '#fff', w: w - 24, al: 'center' })) + T.g('wt', T.row(x + 12, y + WALL - 8, 52, 'No way in', 23, { b: 2, c: '#fff', w: w - 24, al: 'center' }))) + T.g('door', T.svg(T.box(x - 8, y + WALL - 8, w + 16, 52, 10, T.BLUE, 1.3)) + T.row(x + 12, y + WALL - 8, 52, 'MCP server', 25, { b: 2, c: '#fff', w: w - 24, al: 'center' }))
      + app('a', LOW, 'Chat app') + app('b', LANE - 4, 'New app')
      + T.g('ask', T.svg(T.box(x, y + LOW, w, RH, 12, T.BLUE, 1.3)) + lay('askc', x, y + LOW, w, RH, '#B24A31') + T.row(x + 12, y + LOW, RH, 'Pay a bill?', 24, { b: 2, c: '#fff', w: w - 24, al: 'center' }));
  };
  sc = k.scr({ id: 'd1', pair: 'mia-office', clean: 1, title: 'Chat app', tag: 'Mia', sad: [2, '@cannot'], three: [0], off: [6, '@mcp'], ray: [0, 0], panel: panel,
    x: 412, wide: 330, panelWidth: 340, shift: { x: 70 }, big: { x: 0 }, fade: 600,
    chat: [{ me: ['Any rain today?'], on: [0, 0] }, { from: 'Assistant', it: ['No. It is sunny,', '24 degrees.'], on: [0, 0] }, { me: ['Please pay', 'my power bill.'], on: [1, '@please'] }, { from: 'Assistant', it: ['I cannot pay bills.'], think: [2, 0], on: [2, '@cannot'] }, { bad: 'Not paid', on: [3, 0] }] });
  var life = function (id, a, z) { sc.play(id, { o: 0 }, (a ? [[a[0], a[1], { o: 1 }, 280, a[2] || 0]] : []).concat(z ? [[z[0], z[1], { o: 0 }, 180, z[2] || 0]] : [])); }, UP = -LOW + WALL + 46;
  sc.play('h1', {}, [[5, '@same', { o: 0 }, 160, 150]]); life('h2', [5, '@same', 0], [6, '@mcp', 100]); life('h3', [6, '@mcp', -250]);
  life('tg', [3, '@tool']); sc.play('tk', { s: .4, o: 0 }, [[3, '@works', { s: 1, o: 1 }, 280]]);
  // the tool that she needs, and then all three
  TOOLS.forEach(function (q, i) { sc.play('t' + i, {}, (i === 1 ? [[3, '@tool', { s: 1.03 }, 220], [3, '@tool', { s: 1 }, 320, -240]] : []).concat([[4, '@three', { s: 1.03 }, 200, -i * 170], [4, '@three', { s: 1 }, 260, -200 - i * 170]])); });
  // the request goes up, hits the wall and falls back
  sc.play('ask', { o: 0 }, [[4, '@no', { o: 1 }, 180, 520], [4, '@other', { y: UP }, 420, 300], [4, '@other', { y: UP + 10 }, 140, -140], [4, '@reach', { y: LANE - 4 - LOW }, 420, 100], [5, '@new', { o: 0 }, 200]]); life('askc', [4, '@other', -120]);
  sc.play('b', { x: 24, o: 0 }, [[5, '@app', { x: 0, o: 1 }, 360, 0]]);
  life('a1', [5, '@writes', 0], [5, '@wrong', 200]); life('b1', [5, '@writes', -350], [6, '@door', 200]); life('a2', [5, '@wrong', 0], [6, '@door', 200]); life('ac', [5, '@wrong', 100], [6, '@door', 200]); sc.play('bc', { o: 0 }, []); sc.play('b2', { o: 0 }, []);
  ['a', 'b'].forEach(function (q, i) { if (!i) sc.play('a', {}, []); life(q + 'g', [6, '@many', 150 - i * 250]); life(q + '3', [6, '@many', 100 - i * 250]); });
  sc.play('wall', {}, [[6, '@server', { o: 0 }, 300]]); sc.play('w0', {}, [[4, '@no', { o: 0 }, 160, 200]]); life('wt', [4, '@no', 0], [6, '@mcp']); life('door', [6, '@mcp', -150]); life('line', [6, '@many', 300]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['MCP', 'server'], ['One door to your tools,', 'for many apps'], { on: 6, wait: '@mcp+750' }, '@door', 104) + t.promise(92, 480, [['Build it', '@build'], ['Test it', '@test'], ['Connect it to a chat app', '@connect']], 7) };
  };
})();

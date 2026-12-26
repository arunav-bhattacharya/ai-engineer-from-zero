/* Step 1, the opening in three parts: Mia on the office sofa, the chat app on her laptop, and behind the scene the bill app as a machine with three good tools. Its lower side is closed with a plate: the plug of the chat app hits it and falls back.
   Then each app gets a copy of its own, and one copy is wrong. At the title the plate is a power strip, the MCP server, and the plugs of both apps are in it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, TOOLS = ['Find a bill', 'Pay a bill', 'Payment status'], G = '#CFE8DF', C = '#F6D5CB', GT = '#1F5F40', CL = '#A03E28', TH = 68, sc;
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 92, SV = y + 290, SH = 72, PV = SV + SH, AV = B.y + 546, AH = 86, aw = (w - 16) / 2, lay = function (id, u, v, a, h, c, r) { return T.g(id, T.svg(T.box(u, v, a, h, r, c, 1.4))); };
    // an app: a small window. Its plug goes up from it, on a cable that is long enough to reach the strip (its end is behind the window)
    var app = function (id, i, q) { var u = x + i * (aw + 16); return T.g(id, T.svg(T.box(u, AV, aw, AH, 8, d.c.blue, 1.5)) + lay(id + 'c', u, AV, aw, AH, C, 8) + lay(id + 'g', u, AV, aw, AH, G, 8) + T.t(u + 16, AV + 13, q, 24, { b: 2 }) + [['1', 'Own copy', '#3D4C6B'], ['2', 'Wrong copy', CL], ['3', 'Connected', GT]].map(function (r) { return T.g(id + r[0], T.t(u + 16, AV + 46, r[1], 21.5, { b: 1, c: r[2] })); }).join('')); };
    var plug = function (id, i) { var a = x + 46 + i * (aw + 16); return T.g(id, T.svg(d.line('M' + a + ' ' + (PV + 72) + 'V' + (AV + 50), T.INK, 5) + T.box(a - 14, PV + 28, 5, 18, 1, '#fff', 1.4) + T.box(a + 9, PV + 28, 5, 18, 1, '#fff', 1.4) + d.shape('M' + (a - 24) + ' ' + (PV + 42) + 'h48v14l-10 12h-28l-10-12Z', T.BLUE, 1.5) + T.box(a - 6, PV + 68, 12, 10, 1, d.c.mid, 1.4))); };
    var screws = function (c) { return d.many(4, function (q) { var a = q % 2 ? x + w - 15 : x + 15, b = q > 1 ? PV - 15 : SV + 15; return d.disc(a, b, 5, c, 1.2, '#fff') + d.line('M' + (a - 3) + ' ' + b + 'h6', '#fff', 1.2); }); }, sock = function (i) { return T.box(x + 16 + i * (aw + 16), PV - 14, 60, 14, 0, '#fff', 1.4) + d.many(2, function (q) { return T.box(x + 30 + i * (aw + 16) + q * 23, PV - 9, 9, 9, 0, T.INK, 0); }); };
    return T.top('h1', '', 'Three good tools') + T.top('h2', '', 'The same work again') + T.top('h3', '', 'One door for all apps')
      + plug('pa', 0) + plug('pb', 1)
      + T.svg(T.box(x + 6, y, w - 12, 292, 6, d.c.pale, 1.7) + d.many(5, function (q) { return d.line('M' + (x + w - 82 + q * 13) + ' ' + (y + 14) + 'v16', '#7F9FD3', 3); })) + T.row(x + 22, y + 2, 42, 'Bill app', 24, { b: 1, c: T.BLUE })
      + TOOLS.map(function (q, i) { var v = y + 46 + i * (TH + 11); return T.g('t' + i, T.svg(T.box(x + 20, v, w - 40, TH, 4, '#C6D9F6', 1.4)) + (i === 1 ? lay('tg', x + 20, v, w - 40, TH, G, 4) : '') + T.row(x + 40, v, TH, q, 26, { b: 2 }) + (i === 1 ? T.g('tk', T.svg(T.tick(x + w - 50, v + TH / 2, 15)), x + w - 50, v + TH / 2) : ''), x + w / 2, v + TH / 2); }).join('')
      + T.g('wall', T.svg(T.box(x, SV, w, SH, 4, T.INK, 1.4) + screws(T.INK)) + T.g('w0', T.row(x, SV, SH, 'Closed', 27, { b: 2, c: '#fff', w: w, al: 'center' })) + T.g('wt', T.row(x, SV, SH, 'No way in', 27, { b: 2, c: '#fff', w: w, al: 'center' })))
      + T.g('door', T.svg(T.box(x, SV, w, SH, 8, T.BLUE, 1.5) + sock(0) + sock(1)) + T.row(x, SV + 3, 50, 'MCP server', 27, { b: 2, c: '#fff', w: w, al: 'center' }))
      + app('a', 0, 'Chat app') + app('b', 1, 'New app')
      + T.g('ask', T.svg(T.box(x + 86, PV + 36, 170, 46, 5, T.BLUE, 1.4)) + lay('askc', x + 86, PV + 36, 170, 46, '#B24A31', 5) + T.row(x + 86, PV + 36, 46, 'Pay a bill?', 24, { b: 2, c: '#fff', w: 170, al: 'center' }));
  };
  sc = k.scr({ id: 'd1', open: 1, pair: 'mia-office', clean: 1, title: 'Chat app', tag: 'Mia', sad: [2, '@cannot'], three: [0], off: [6, '@mcp'], cue: { want: ['The bill is paid', [1, '@pay']], got: ['I cannot pay bills', [2, '@cannot']] }, ray: [0, 0], panel: panel,
    x: 412, wide: 330, panelWidth: 340, shift: { x: 70 }, big: { x: 0 }, fade: 600,
    chat: [{ me: ['Any rain today?'], on: [0, 0] }, { from: 'Assistant', it: ['No. It is sunny,', '24 degrees.'], on: [0, 0] }, { me: ['Please pay', 'my power bill.'], on: [1, '@please'] }, { from: 'Assistant', it: ['I cannot pay bills.'], think: [2, 0], on: [2, '@cannot'] }, { bad: 'Not paid', on: [3, 0] }] });
  var life = function (id, a, z) { sc.play(id, { o: 0 }, (a ? [[a[0], a[1], { o: 1 }, 280, a[2] || 0]] : []).concat(z ? [[z[0], z[1], { o: 0 }, 180, z[2] || 0]] : [])); };
  sc.play('h1', {}, [[5, '@same', { o: 0 }, 160, 150]]); life('h2', [5, '@same', 0], [6, '@mcp', 100]); life('h3', [6, '@mcp', -250]);
  life('tg', [3, '@tool']); sc.play('tk', { s: .4, o: 0 }, [[3, '@works', { s: 1, o: 1 }, 280]]);
  // the tool that she needs, and then all three
  TOOLS.forEach(function (q, i) { sc.play('t' + i, {}, (i === 1 ? [[3, '@tool', { s: 1.03 }, 220], [3, '@tool', { s: 1 }, 320, -240]] : []).concat([[4, '@three', { s: 1.03 }, 200, -i * 170], [4, '@three', { s: 1 }, 260, -200 - i * 170]])); });
  // the plug with the request goes up, hits the plate and falls back
  sc.play('pa', {}, [[4, '@other', { y: -28 }, 420, 300], [4, '@other', { y: -20 }, 140, -140], [4, '@reach', { y: 0 }, 420, 100], [6, '@many', { y: -42 }, 420, 650]]);
  sc.play('ask', { o: 0 }, [[4, '@no', { o: 1 }, 180, 520], [4, '@other', { y: -28 }, 420, 300], [4, '@other', { y: -20 }, 140, -140], [4, '@reach', { y: 0 }, 420, 100], [5, '@new', { o: 0 }, 200]]); life('askc', [4, '@other', -120]);
  ['b', 'pb'].forEach(function (q) { sc.play(q, { x: 24, o: 0 }, [[5, '@app', { x: 0, o: 1 }, 360, 0]].concat(q === 'pb' ? [[6, '@many', { y: -42 }, 420, 400]] : [])); });
  life('a1', [5, '@writes', 0], [5, '@wrong', 200]); life('b1', [5, '@writes', -350], [6, '@door', 200]); life('a2', [5, '@wrong', 0], [6, '@door', 200]); life('ac', [5, '@wrong', 100], [6, '@door', 200]); sc.play('bc', { o: 0 }, []); sc.play('b2', { o: 0 }, []);
  ['a', 'b'].forEach(function (q, i) { if (!i) sc.play('a', {}, []); life(q + 'g', [6, '@many', 150 - i * 250]); life(q + '3', [6, '@many', 100 - i * 250]); });
  sc.play('wall', {}, [[6, '@server', { o: 0 }, 300]]); sc.play('w0', {}, [[4, '@no', { o: 0 }, 160, 200]]); life('wt', [4, '@no', 0], [6, '@mcp']); life('door', [6, '@mcp', -150]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['MCP', 'server'], ['One door to your tools,', 'for many apps'], { on: 6, wait: '@mcp+750' }, '@door', 104) + t.promise(92, 480, [['Build it', '@build'], ['Test it', '@test'], ['Connect it to a chat app', '@connect']], 7) };
  };
})();

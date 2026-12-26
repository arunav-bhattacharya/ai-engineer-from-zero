/* Step 1, the opening: Nina at her desk, and beside her the full desktop of her laptop: Claude Code in the terminal, and three real windows that it cannot reach (GitHub, the test database, the browser). The pointer of Nina goes to a window, selects a line, and carries the copy
   into the terminal. There it stands as "[Pasted text #1]". The number in the bar counts the copies. No panel "Behind the scene": all of this is on her own screen. At the title one line, MCP, goes from Claude Code to the three sources. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the places: TX, TW = the inner column of the terminal; SX = the lines in the windows, as wide as TW; WY = the windows, SEL = the line in each window that she copies; SLOT = the lines in the terminal
  var TX = 478, TW = 334, SX = 861, RX = 844, RW = 368, WY = [102, 293, 484], WH = 178, H = 42, SEL = [224, 419, 572], SLOT = [300, 352, 404, 494, 546, 598], NEED = ['message', 'payment', 'web page'], Z = 25, DZ = 23.5;
  var line = function (T, i, x, y, o) { return i === 1 ? T.row(x + 14, y, H, 'June', Z, o) + T.row(x + 118, y, H, '2', Z, o) + T.row(x + TW - 94, y, H, '$25', Z, Object.assign({ w: 80, al: 'right' }, o)) : i ? T.row(x + 14, y, H, 'Late fee', Z, o) + T.row(x + TW - 94, y, H, '$25', Z, Object.assign({ w: 80, al: 'right' }, o)) : T.row(x + 14, y, H, '2 days late, and a fee', Z, o); };
  var free = function (b, T) {
    var GREY = '#C6D1E4', s = T.desk(b, 'Laptop of Nina'), P = 736, did = function (id, y, q, o) { return T.did(id, TX, y, q, o).replace('*21.5px', '*' + DZ + 'px'); };
    [['1 copy by hand'], ['2 copies by hand'], ['3 copies by hand'], ['4 copies by hand'], ['5 copies by hand'], ['6 copies by hand'], ['47 copies a day (example)', 1]].forEach(function (q, i) { s += T.bar('n' + i, RX, 49, RW, 34, q[0], { r: 17, z: 23.5, b: 2, mid: 1, sw: 0, fill: q[1] ? '#F6D5CB' : '#DCE7F8', c: q[1] ? T.CLAY : T.BLUE }); });
    // the terminal
    s += T.win('w', 462, WY[0], 366, 560, 'Terminal', { dark: 1 }, T.cc({ x: TX, y: 150 }, 'bill-app') + T.svg(T.box(TX, 214, TW, H, 9, '#2C3444', 0)) + T.g('ask0', T.row(TX + 14, 214, H, '&gt;', DZ, { c: '#fff' })) + T.g('ask', T.row(TX + 14, 214, H, '&gt; why did it take this fee?', DZ, { c: '#fff' })) + did('need', 262, 'I need three things:'));
    SLOT.forEach(function (y, i) {
      if (i < 3) s += T.g('s' + i, T.svg(T.dash(TX, y, TW, H, 9, '#66748F').replace('#F3F6FB', '#1B2230')) + T.row(TX + 14, y, H, 'The ' + NEED[i], DZ, { c: T.dark.dim }));
      s += T.g('p' + i, T.svg(T.box(TX, y, TW, H, 9, '#2C3444', 0)) + T.row(TX + 14, y, H, '[Pasted text #' + (i + 1) + ']', DZ, { c: '#fff' }) + T.row(TX + TW - 114, y, H, NEED[i % 3], 20.5, { c: T.dark.dim, w: 100, al: 'right' })); });
    s += did('no', 454, 'I cannot open them', { bad: 1 }) + did('yes', 454, 'Reads all in 3 seconds', { ok: 1 });
    // the three windows
    s += T.win('g', RX, WY[0], RW, WH, 'GitHub', {}, T.svg(T.box(SX, 151, 72, 30, 15, '#2F7D55', 0) + T.box(SX, 188, TW, 82, 10, '#FFFFFF', 1.3, GREY) + '<path d="M862 222V198a9 9 0 0 1 9-9H1185a9 9 0 0 1 9 9V222Z" fill="#EEF2F8"/>') + T.row(SX, 151, 30, 'Open', 20.5, { c: '#fff', b: 1, w: 72, al: 'center' }) + T.row(946, 151, 30, 'Wrong late fee #42', 24, { b: 1 }) + T.row(SX + 14, 189, 33, 'customer', 20.5, { c: T.MUT }))
      + T.win('d', RX, WY[1], RW, WH, 'Test database', {}, T.svg('<path d="M845 332H1211V370H845Z" fill="#EEF2F8"/><path d="M845 370H1211M845 414H1211" stroke="' + GREY + '" stroke-width="1.3"/>') + ['Bill', 'Days late', 'Fee'].map(function (q, i) { return T.row(i > 1 ? SX + TW - 94 : SX + 14 + i * 104, 332, 38, q, 20.5, i > 1 ? { c: T.MUT, w: 80, al: 'right' } : { c: T.MUT }); }).join('') + T.row(SX + 14, 371, H, 'May', Z) + T.row(SX + 118, 371, H, '0', Z) + T.row(SX + TW - 94, 371, H, '$0', Z, { w: 80, al: 'right' }))
      + T.win('b', RX, WY[2], RW, WH, 'Browser', {}, T.svg(T.box(SX, 529, TW, 34, 17, '#EEF2F8', 0) + T.box(SX, 618, TW, 36, 9, T.BLUE, 0)) + T.row(SX + 14, 529, 34, 'bill-app.test/pay', 20.5, { c: T.MUT }) + T.row(SX, 618, 36, 'Pay now', 23, { c: '#fff', b: 1, w: TW, al: 'center' }));
    SEL.forEach(function (y, i) { s += T.g('l' + i, (i === 2 ? T.bar('fee', SX, y, TW, H, '', { fill: '#F6D5CB', sw: 0, r: 9 }) : '') + T.bar('m' + i, SX, y, TW, H, '', { fill: '#C6D9F6', sw: 0, r: 9 }) + line(T, i, SX, y, { b: 1 })); });
    WY.forEach(function (y, i) { s += T.g('x' + i, T.svg(T.cross(836, y + WH / 2, 14)), 836, y + WH / 2); });
    // the copies, and the pointer of Nina over all of it
    SLOT.forEach(function (y, i) { s += T.g('c' + i, T.svg(T.box(TX, y, TW, H, 9, '#C6D9F6', 1.3)) + line(T, i % 3, TX, y, { b: 1 })); });
    return s + T.g('pt', T.svg('<path d="M' + P + ' 0l0 32l8 -7l5.500 12.500l7 -3l-5.500 -12l10.500 -1.200Z" fill="#fff" stroke="' + T.INK + '" stroke-width="2.2" stroke-linejoin="round"/>' + T.box(P + 24, 8, 64, 32, 12, T.BLUE, 1.6, '#fff')) + T.row(P + 24, 8, 32, 'Nina', 21, { c: '#fff', b: 1, w: 64, al: 'center' }));
  };
  // beside the title: Claude Code, one line MCP, and the three sources
  var fin = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 20, bus = x + 24, cx = x + 54, cw = w - 54, CY = [y + 202, y + 336, y + 470], CH = 122;
    return T.svg(T.box(x, y, w, 90, 14, '#141A24', 0)) + T.g('md', T.svg(T.dash(x, y + 112, w, 68, 11))) + T.cc({ x: x + 20, y: y + 17 }, 'bill-app').replace('*20.5px', '*23px')
      + T.g('bus', T.svg('<path d="M' + bus + ' ' + (y + 88) + 'V' + (CY[2] + CH / 2) + CY.map(function (v) { return 'M' + bus + ' ' + (v + CH / 2) + 'H' + cx; }).join('') + '" stroke="' + T.BLUE + '" stroke-width="6" stroke-linecap="round" fill="none"/>')) + T.bar('mcp', x, y + 112, w, 68, 'MCP', { fill: T.BLUE, c: '#fff', b: 2, z: 36, mid: 1, sw: 0 })
      + [['GitHub', '2 days late, and a fee'], ['Test database', '2 days late'], ['Browser', 'Late fee: $25']].map(function (q, i) { var v = CY[i]; return T.svg(T.box(cx, v, cw, CH, 13, '#F3F6FB', 1.3)) + T.g('ok' + i, T.svg(T.box(cx, v, cw, CH, 13, '#CFE8DF', 1.3) + T.tick(cx + cw - 30, v + 32, 14))) + T.row(cx + 20, v + 16, 32, q[0], 23, { c: T.MUT }) + T.row(cx + 20, v + 58, 42, q[1], 27, { b: 1 }); }).join('');
  };
  sc = k.scr({ id: 'n1', pair: 'nina-office', clean: 1, tag: 'Nina, developer', sad: [5, '@nina'], three: [0], off: [6, '@mcp'], cue: { want: ['It finds the fault', [1, '@find']], got: ['Nina copies all day', [5, '@carries']] }, ray: [0], x: 446, wide: 782, shift: { x: -130 }, big: { x: -130 }, fade: 590, free: free, fin: fin });
  // the pointer (its picture starts at y = 0): in the window at line i, in the terminal at place i
  var there = function (i) { return { x: SX - TX, y: SEL[i % 3] + 30 }; }, here = function (i) { return { x: 0, y: SLOT[i] + 30 }; }, way = [], off = [6, '@mcp', { o: 0 }, 180, 200];
  sc.play('ask0', {}, [[1, '@asks', { o: 0 }, 120]]); sc.play('ask', { o: 0 }, [[1, '@asks', { o: 1 }, 160, -40]]); sc.play('need', { in: 1 }, [[2, '@needs', {}, 300]]); sc.play('no', { in: 1 }, [[2, '@cannot', {}, 300], [5, '@works', { o: 0 }, 160]]); sc.play('yes', { o: 0 }, [[5, '@works', { o: 1 }, 260, -180]]);
  [0, 1, 2].forEach(function (i) { sc.play('s' + i, { in: 1 }, [[2, '@needs', {}, 300, -250 - i * 220], [i ? 4 : 3, ['@goes', '@payment', '@she'][i], { o: 0 }, 60, i === 2 ? -560 : -660]]); sc.play('x' + i, { s: .5, o: 0 }, [[2, '@look', { s: 1, o: 1 }, 260, -i * 200]]); });
  sc.fade('fee', 0, [[1, '@wrong', 1, 300]]);
  // one way: she goes to the window (go), the line is blue (sel), the copy goes to the terminal (run), and there it is a pasted text
  var trip = function (i, n, l1, wait, l2, ms) {
    way.push([n, l1[0], there(i), ms, l1[1]], [n, l2[0], here(i), ms, l2[1]]);
    sc.play('c' + i, { x: SX - TX, y: SEL[i % 3] - SLOT[i], o: 0 }, [[n, l2[0], { o: 1 }, 60, l2[1] + 70], [n, l2[0], { x: 0, y: 0 }, ms, l2[1]], [n, l2[0], { o: 0 }, 200, l2[1] - ms - wait]]);
    sc.play('p' + i, { o: 0 }, [[n, l2[0], { o: 1 }, 60, l2[1] - ms - 20]]);
  };
  trip(0, 3, ['@nina', 0], 380, ['@goes', 0], 640); trip(1, 4, ['@then', 0], 380, ['@payment', 0], 640); trip(2, 4, ['@after', 0], 380, ['@she', 100], 640);
  [3, 4, 5].forEach(function (i) { var a = -(i - 3) * 900; trip(i, 5, ['@but', a + 300], 120, ['@but', a - 130], 380); });
  // the line in the window is blue from her click until the copy goes
  var m = [[[3, '@copies', 1, -330], [4, '@then', 0, 0]], [[4, '@record', 1, 0], [4, '@after', 0, 0]], [[4, '@web', 1, 0], [5, '@assistant', 0, 0]]];
  [0, 1, 2].forEach(function (i) { var a = -i * 900; sc.play('m' + i, { o: 0 }, m[i].concat([[5, '@but', 1, a + 60], [5, '@but', 0, a - 520]]).map(function (q) { return [q[0], q[1], { o: q[2] }, 140, q[3]]; })); });
  sc.play('pt', there(2), [[1, '@so', { x: 0, y: 214 + 30 }, 560, 100]].concat(way, [[5, '@day', there(0), 500, -60]]));
  [[3, '@goes', -660], [4, '@payment', -660], [4, '@she', -560], [5, '@but', -530], [5, '@but', -1430], [5, '@but', -2330], [5, '@day', 0]].forEach(function (q, i, A) { var n = A[i + 1]; sc.play('n' + i, { o: 0 }, [[q[0], q[1], { o: 1 }, 10, q[2]]].concat(n ? [[n[0], n[1], { o: 0 }, 10, n[2]]] : [])); });
  // the board beside the title
  sc.play('md', {}, [[6, '@one', { o: 0 }, 160, -200]]); sc.play('mcp', { in: 1 }, [[6, '@one', {}, 360]]); sc.fade('bus', 0, [[6, '@connect', 1, 400, 100]]); [0, 1, 2].forEach(function (i) { sc.fade('ok' + i, 0, [[6, '@connect', 1, 300, -350 - i * 220]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['MCP'], ['Model Context Protocol:', 'one common way to connect', 'an assistant to other tools'], { on: 6, wait: '@mcp+500' }, '@one', 150) + t.promise(92, 474, [['How it works', '@works'], ['When to use it', '@use'], ['How to connect a tool', '@connect']], 7) };
  };
})();

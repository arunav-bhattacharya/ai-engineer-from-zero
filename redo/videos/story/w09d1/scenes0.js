/* Step 1, the opening in three parts: Nina at her desk, the window of her AI assistant, and behind the scene the three other windows that it cannot reach. A pointer with her name carries one copy after the other, and the number in the head counts them.
   The copies go on and fill the window. At the title one common way, MCP, connects all three. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, WIN = [['Customer message', 'You took a fee'], ['Payment record', '2 days late'], ['Web page', 'Late fee: $25']], MORE = [['One more line', 1], ['One more fee', 0], ['One more page', 2]];
  // the places in the window (SY: the three places, HY: the copies after them) and in the panel (RY: the three windows)
  var SY = [302, 366, 430], HY = [490, 542, 594], RY = [282, 412, 542], RH = 116, HEAD = [['1', 'copied by hand'], ['2', 'copied by hand'], ['3', 'copied by hand'], ['47', 'a day (example)']];
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y;
    return T.svg(T.box(x, y, w, 78, 13, '#F6D5CB', 1.2) + T.cross(x + 27, y + 54, 9)) + T.t(x + 16, y + 9, 'Your bill app', 20.5, { c: T.MUT }) + T.row(x + 44, y + 38, 32, 'Took a wrong fee', 22, { b: 1, c: T.CLAY })
      + T.g('q', T.svg(T.box(x + w - 184, y + 92, 184, 50, 20, T.BLUE, 0)) + T.row(x + w - 184, y + 92, 50, 'Why this fee?', 24, { c: '#fff', w: 184, al: 'center' }), x + w, y + 142)
      + T.g('hi', T.svg(T.box(x, y + 94, w - 40, 88, 20, '#E8EDF5', 0)) + T.t(x + 18, y + 106, 'Hello, Nina.<br>What can I check?', 23, { lh: 1.35 }))
      + T.g('lk', T.svg(T.box(x, y + 156, w - 40, 50, 20, '#E8EDF5', 0)) + T.row(x + 18, y + 156, 50, 'I look for the cause.', 23))
      + T.g('need', T.row(x + 2, y + 154, 30, 'I need three things:', 22, { b: 1 }))
      + WIN.map(function (q, i) { return T.g('s' + i, '<svg style="position:absolute;left:0;top:0;overflow:visible" width="1280" height="720"><rect x="' + x + '" y="' + SY[i] + '" width="' + w + '" height="54" rx="11" fill="#F3F6FB" stroke="#7F93B8" stroke-width="1.6" stroke-dasharray="7 6"/></svg>' + T.g('st' + i, T.row(x + 18, SY[i], 54, q[0] + '?', 22, { c: T.MUT }))); }).join('');
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 126, bus = x + 22;
    return T.top('h0', '', 'Three other windows') + HEAD.map(function (q, i) { return T.top('n' + i, q[0], q[1], i > 2 ? T.CLAY : ''); }).join('') + T.top('h1', '', 'One common way')
      // the assistant cannot look in; at the title MCP takes this place, and its line goes to each window
      + T.bar('yes', x, y, w, 78, 'Only Nina can<br>open them', { fill: '#DCE5F2' }).replace(/line-height:78px/, 'line-height:28px;margin-top:11px')
      + T.bar('no', x, y, w, 78, 'The assistant cannot<br>look into them', { fill: '#F6D5CB' }).replace(/line-height:78px/, 'line-height:28px;margin-top:11px')
      + T.g('mcp', T.svg('<path d="M' + bus + ' ' + (y + 78) + 'V' + (RY[2] + RH / 2) + RY.map(function (v) { return 'M' + bus + ' ' + (v + RH / 2) + 'H' + (x + 46); }).join('') + '" stroke="' + T.BLUE + '" stroke-width="5" stroke-linecap="round" fill="none"/>'))
      + T.bar('m', x, y, w, 78, 'MCP', { fill: T.BLUE, c: '#fff', b: 2, z: 36, mid: 1 })
      + WIN.map(function (q, i) { return T.g('w' + i, T.svg(T.box(x + 46, RY[i], w - 46, RH, 13, '#F3F6FB', 1.3)) + T.g('wg' + i, T.svg(T.box(x + 46, RY[i], w - 46, RH, 13, '#CFE8DF', 1.3) + T.tick(x + w - 26, RY[i] + 28, 12))) + T.row(x + 64, RY[i] + 12, 32, q[0], 21, { c: T.MUT }) + T.row(x + 64, RY[i] + 54, 40, q[1], 27, { b: 1 })); }).join('')
      + WIN.map(function (q, i) { return T.bar('c' + i, sx, SY[i], sw, 54, q[1], { fill: '#C6D9F6', z: 23 }); }).join('') + MORE.map(function (q, i) { return T.bar('e' + i, sx, HY[i], sw, 46, q[0], { fill: '#F6D5CB', z: 23 }); }).join('')
      + T.g('pt', T.svg('<path d="M' + px + ' ' + py + 'l0 32l8 -7l5.500 12.500l7 -3l-5.500 -12l10.500 -1.200Z" fill="#fff" stroke="' + T.INK + '" stroke-width="2.2" stroke-linejoin="round"/>' + T.box(px + 24, py + 6, 62, 30, 12, T.INK, 0)) + T.row(px + 24, py + 6, 30, 'Nina', 21, { c: '#fff', b: 1, w: 62, al: 'center' }), px, py);
  };
  var sx = 526, sw = 292, px = sx + sw - 34, py = SY[0] + 24, PX = 1214 - 292 - 8;
  sc = k.scr({ id: 'n1', pair: 'nina-office', clean: 1, title: 'AI assistant', tag: 'Nina, developer', sad: [5, '@nina'], three: [0], off: [6, '@mcp'], ray: [1, '@asks'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, body: body, panel: panel });
  // the way of a copy: from its window to its place; and the place of the pointer at both ends
  var from = function (r, v) { return { x: PX + 8 - sx, y: RY[r] + 50 - v }; }, pw = function (r) { return { x: PX + 8 - sx, y: RY[r] + 50 - SY[0] }; }, pp = function (v) { return { x: 0, y: v - SY[0] }; };
  sc.play('hi', {}, [[1, '@asks', { o: 0 }, 180, 250]]); sc.play('lk', { in: 1 }, [[1, '@find', {}, 300], [2, '@needs', { o: 0 }, 180, 350]]); sc.play('yes', {}, [[2, '@cannot', { o: 0 }, 200, -200]]);
  sc.play('q', { s: .82, o: 0 }, [[1, '@asks', { s: 1, o: 1 }, 300]]); sc.play('need', { in: 1 }, [[2, '@needs', {}, 300, 100]]);
  WIN.forEach(function (_, i) { sc.play('s' + i, { in: 1 }, [[2, '@needs', {}, 300, -200 - i * 220]]); });
  sc.play('no', { in: 1 }, [[2, '@cannot', {}, 320], [6, '@one', { o: 0 }, 200]]); sc.play('m', { in: 1 }, [[6, '@one', {}, 360, -150]]);
  sc.fade('mcp', 0, [[6, '@connect', 1, 400]]); WIN.forEach(function (_, i) { sc.fade('wg' + i, 0, [[6, '@connect', 1, 300, -350 - i * 200]]); });
  var GONE = [6, '@mcp', { o: 0 }, 180, 200], P = [], TR = [[3, '@copies', '@goes', 0], [4, '@record', '@payment', 1], [4, '@web', '@she', 2]];
  TR.forEach(function (q, i) {
    var F = from(i, SY[i]); sc.play('c' + i, Object.assign({ o: 0 }, F), [[q[0], q[1], { o: 1 }, 160, 0], [q[0], q[2], { x: 0, y: 0 }, 700, 100], GONE]); sc.fade('st' + i, 1, [[q[0], q[2], 0, 200, -450]]);
    P.push(i ? [q[0], q[1], pw(i), 480, 560] : [3, '@nina', Object.assign({ o: 1 }, pw(0)), 300, 0], [q[0], q[2], pp(SY[i]), 700, 100]);
  });
  MORE.forEach(function (q, i) { var a = -i * 1180, F = from(q[1], HY[i]); sc.play('e' + i, Object.assign({ o: 0 }, F), [[5, '@but', { o: 1 }, 100, a - 420], [5, '@but', { x: 0, y: 0 }, 560, a - 560], GONE]); P.push([5, '@but', pw(q[1]), 400, a], [5, '@but', pp(HY[i]), 560, a - 560]); });
  sc.play('pt', Object.assign({ o: 0 }, pw(0), { y: pw(0).y + 60 }), P.concat([GONE]));
  sc.play('h0', {}, [[3, '@goes', { o: 0 }, 160, -450]]);
  [[3, '@goes', -650], [4, '@payment', -650], [4, '@she', -650], [5, '@but', -1000]].forEach(function (q, i, A) { var n = A[i + 1]; sc.play('n' + i, { o: 0 }, [[q[0], q[1], { o: 1 }, 200, q[2]], n ? [n[0], n[1], { o: 0 }, 160, n[2] + 180] : [6, '@mcp', { o: 0 }, 200]]); });
  sc.play('h1', { o: 0 }, [[6, '@one', { o: 1 }, 300, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['MCP'], ['Model Context Protocol:', 'one common way to connect', 'an assistant to other tools'], { on: 6, wait: '@mcp+500' }, '@one', 150) + t.promise(92, 474, [['How it works', '@works'], ['When to use it', '@use'], ['How to connect a tool', '@connect']], 7) };
  };
})();

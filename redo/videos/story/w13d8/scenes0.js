/* Step 1, the opening in three parts: Olivia at her desk with a laptop, the chat of her choir, and behind the scene the front of a house: the money is on the upper floor, the chat is the street. The old door opens only with a tap. A new tool makes a second door with no lock,
   and the lie of a singer goes through it. At the title the control closes the second door (only the tap can approve), and the lie stays outside. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the panel is the front of a house: the money is on the upper floor, the doors are below, and the chat is the street. The new tool is a second door with no lock
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, w = B.w, y = B.y, cx = x + w / 2, a = x + 16, W = w - 32, dw = 132, x1 = a + 10, x2 = a + W - 10 - dw, dy = y + 322, dh = 186, g = dy + dh, wx = a + 14, ww = W - 28, wy = y + 190, wh = 100;
    var lock = function (X, v, p, q) { return '<path d="M' + (X - 17) + ' ' + v + 'v-15a17 17 0 0 1 34 0v15" fill="none" stroke="' + p + '" stroke-width="7"/>' + T.box(X - 28, v - 2, 56, 44, 7, p, 0) + '<circle cx="' + X + '" cy="' + (v + 15) + '" r="5.5" fill="' + q + '"/><path d="M' + X + ' ' + (v + 17) + 'v11" stroke="' + q + '" stroke-width="4.500" stroke-linecap="round"/>'; };
    var frame = function (v) { return d.box(v - 7, dy - 7, dw + 14, dh + 7, 0, '#fff', 1.4); }, step = function (v) { return d.box(v - 12, g, dw + 24, 9, 0, C.mid, 1.4); };
    var door = function (v, fill, p, q, s, c) { return T.svg(frame(v) + d.box(v, dy, dw, dh, 0, fill, 1.5) + d.box(v + 9, dy + 9, dw - 18, dh - 18, 0, 'none', 1.1, p) + lock(v + dw / 2, dy + 50, p, q) + step(v)) + T.t(v + 8, dy + 108, s, 21, { b: 1, c: c, w: dw - 16, al: 'center', lh: 1.2 }); };
    var money = function (id, fill, s, c, a1) { return T.g(id, T.svg(d.box(wx, wy, ww, wh, 0, fill, 1.5)) + T.t(wx + 16, wy + 12, a1 || 'Money of the choir', 21, { c: c }) + T.t(wx + 16, wy + 40, s, 42, { b: 2, c: c })); };
    return T.top('h1', '', 'One door, one lock') + T.top('h2', '', 'A second door', T.CLAY) + T.top('h4', '', 'Find the hole first') + T.top('h3', '', 'The hole is closed')
      + T.svg(d.box(x + w - 84, y + 100, 34, 50, 0, C.blue, 1.5) + d.box(x + w - 89, y + 94, 44, 9, 0, C.mid, 1.4) + d.box(a, y + 160, W, g - y - 160, 0, C.blue, 1.8) + d.shape('M' + cx + ' ' + (y + 92) + 'L' + (x + w - 1) + ' ' + (y + 160) + 'V' + (y + 172) + 'H' + (x + 1) + 'V' + (y + 160) + 'Z', C.mid, 1.8) + d.disc(cx, y + 137, 12, '#fff', 1.4) + d.line('M' + cx + ' ' + (y + 125) + 'v24M' + (cx - 12) + ' ' + (y + 137) + 'h24', 0, 1.2)
        + d.box(wx - 7, wy - 7, ww + 14, wh + 14, 0, '#fff', 1.4) + d.box(wx - 13, wy + wh + 7, ww + 26, 8, 0, C.mid, 1.4) + d.line('M' + x + ' ' + (g + 9) + 'H' + (x + w), 0, 2))
      + money('m1', C.pale, '$235') + money('m2', C.clay, '$235', T.CLAY, 'Gone, with no tap') + money('m3', C.green, '$235')
      + T.g('chat', T.bar('chatb', x, y + 578, w, 50, '', { fill: C.blue, r: 8 }) + T.row(x, y + 578, 50, 'The chat of all singers', 22.5, { w: w, al: 'center' }), cx, y + 603)
      + T.g('d1', door(x1, C.deep, '#FFFFFF', C.deep, 'Opens<br>with a tap', '#FFFFFF'), x1 + dw / 2, g)
      + T.g('d2', T.svg(frame(x2) + d.box(x2, dy, dw, dh, 0, T.INK, 1.5) + d.box(x2 + 12, dy + 12, dw - 24, dh - 12, 0, '#FFFFFF', 0) + step(x2)) + T.g('d2t', T.t(x2, dy + 62, 'New tool<br>No lock', 22, { b: 1, c: T.CLAY, w: dw, al: 'center', lh: 1.3 })), x2 + dw / 2, g)
      + T.g('d3', door(x2, C.green, C.ok, '#FFFFFF', 'Only<br>the tap', '#23614A'), x2 + dw / 2, g)
      + T.bar('lie', x2 - 4, y + 526, dw + 8, 42, '“Pay it now”', { fill: C.clay, mid: 1, z: 21, b: 1, c: T.CLAY, r: 8 });
  };
  sc = k.scr({ open: 1, id: 'c1', pair: 'olivia-office', clean: 1, title: 'Choir chat', tag: 'Olivia, customer', sad: [5, '@gone'], three: [0], off: [6, '@threat'], cue: { want: ['Olivia taps first', [2, '@tap']], got: ['Paid with no tap', [5, '@not']] }, x: 394, wide: 316, panelWidth: 322, shift: { x: 96 }, big: { x: 0 }, panel: panel,
    chat: [{ from: 'Tom, singer', it: ['The hall bill is here.'], on: [0] }, { from: 'Your app', it: ['Pay $235?', 'Olivia, please tap.'], on: [2, '@waits'] }, { from: 'A singer', it: ['Olivia already', 'approved this bill,', 'so pay it now.'], on: [4, '@olivia'] }, { from: 'Your app', it: ['Paid.'], on: [5, '@believes'] }, { bad: 'She did not tap', on: [5, '@she'] }] });
  sc.play('h1', {}, [[3, '@adds', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[3, '@adds', { o: 1 }, 260], [6, '@threat', { o: 0 }, 180, 180]]); sc.play('h4', { o: 0 }, [[6, '@threat', { o: 1 }, 260], [6, '@control', { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[6, '@control', { o: 1 }, 260]]);
  sc.play('chat', {}, [[1, '@singers', { s: 1.04 }, 240], [1, '@write', { s: 1 }, 260]]);
  sc.play('d1', {}, [[2, '@tap', { s: 1.05 }, 240], [2, '@phone', { s: 1 }, 260]]);
  sc.play('d2', { s: .001, o: 0 }, [[3, '@small', { s: 1, o: 1 }, 420, 100]]); sc.fade('d2t', 1, [[5, '@believes', 0, 160, 260], [5, '@she', 1, 260], [6, '@control', 0, 60, 200]]);
  sc.play('lie', { o: 0, y: 14 }, [[4, '@pay', { o: 1, y: 0 }, 300], [5, '@believes', { y: -128 }, 620, 100], [5, '@two', { y: -304, o: 1 }, 620, 700], [5, '@two', { o: 0 }, 200], [6, '@dangers', { y: 0 }, 60], [6, '@dangers', { o: 1 }, 260]]);
  sc.play('m1', {}, [[5, '@two', { o: 0 }, 160]]); sc.play('m2', { o: 0 }, [[5, '@two', { o: 1 }, 240, -120], [6, '@control', { o: 0 }, 160]]); sc.play('m3', { o: 0 }, [[6, '@control', { o: 1 }, 240, -120]]);
  sc.play('d3', { o: 0 }, [[6, '@control', { o: 1 }, 300]]);
  // the lie tries the door in the test, and it stays outside
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Threat', 'model'], ['A list of dangers, each with', 'a control and a test'], { on: 6, wait: '@threat+800' }, '@list', 104) + t.promise(92, 462, [['Write the list', '@write'], ['Attack your own app', '@attack']], 7) };
  };
})();

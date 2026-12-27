/* Step 1, the opening in three parts: a customer on the platform, the phone with the chat, and behind the scene the helper as a closed pen recorder. The question goes in at the top, a bad reply comes out below, and the only log line tells nothing.
   At the title the shutter rolls up: a strip of paper with three steps, each with its line and its time, and the one that failed turns clay. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the steps: name, time, start and length of the bar (0 to 1 of the full turn)
  var STEP = [['Router', '0.074 s', 0, .08], ['Search', '0.010 s', .08, .02], ['Answer', '0.87 s', .1, .9]], ROW = 106, LEN = 252;
  // the panel is a pen recorder: a closed case, a slip goes in at the top, a slip comes out below. When the shutter is up, a strip of paper with holes at its edges shows: each step has its pen, its line and its length
  var panel = function (B, T) {
    var d = T.d, x = B.x + 14, w = B.w - 28, y = B.y + 90, by = y + 56, bh = 426, cx = x + w / 2, ix = x + 18, iw = w - 36, iy = by + 58, ih = 340, px = ix + 34, pw = iw - 68, clip = function (s) { return '<div class="a" style="inset:0;clip-path:inset(' + (iy - 1) + 'px ' + (1280 - ix - iw - 1) + 'px ' + (720 - iy - ih - 1) + 'px ' + (ix - 1) + 'px)">' + s + '</div>'; };
    var slip = function (id, v, f, s, c) { return T.g(id, T.svg(T.box(cx - 150, v, 300, 72, 0, f, 1.5)) + T.row(cx - 150, id === 'in' ? v + 2 : v + 18, 54, s, 23, { w: 300, al: 'center', b: 1, c: c }), cx, v + 36); };
    var row = function (q, i) { var v = iy + 22 + i * ROW, L = LEN, a = px + 12 + L * q[2], z = a + L * q[3];
      return T.g('s' + i, (i === 2 ? '<div class="a" id="' + T.id('bad') + '" style="inset:0">' + T.svg(T.box(px, v - 8, pw, ROW - 8, 0, '#F6D5CB', 0) + T.cross(px + 118, v + 23, 13)) + '</div>' : '') + T.row(px + 12, v + 4, 38, q[0], 24, { b: 1 }) + T.row(px + pw - 132, v + 4, 38, q[1], 21.5, { w: 120, al: 'right', c: T.MUT }))
        + T.g('b' + i, T.svg(T.box(a, v + 57, L * q[3], 7, 0, T.BLUE, 0)), a, v + 60.5) + T.g('p' + i, T.svg(d.shape('M' + z + ' ' + (v + 60) + 'l9 -7h19v15h-19z', '#fff', 1.4) + T.box(z + 28, v + 57, 14, 7, 0, T.INK, 0))); };
    return T.top('h1', '', 'One step failed') + T.top('h2', '1', 'line in the log') + T.top('h3', '', 'A closed box') + T.top('h4', '', 'Each step, with its time') + T.top('h5', '', 'Here is the fault')
      + slip('in', y, '#fff', 'The question goes in') + slip('out', by + bh - 14, '#F6D5CB', '“I do not know”', T.CLAY)
      + T.svg([[x - 13, by + 88], [x + w - 1, by + 88], [x - 13, by + 312], [x + w - 1, by + 312]].map(function (q) { return T.box(q[0], q[1], 14, 58, 3, '#BFD0EE', 1.4) + d.many(5, function (n) { return d.line('M' + (q[0] + 2) + ' ' + (q[1] + 10 + n * 9.5) + 'h10', T.INK, 1); }); }).join('')
        + T.box(x, by, w, bh, 10, '#DCE6F6', 1.8) + T.box(cx - 166, by + 7, 332, 7, 3, T.INK, 0) + T.box(cx - 166, by + bh - 14, 332, 7, 3, T.INK, 0) + d.disc(x + w - 58, by + 36, 6, '#fff', 1.3) + d.disc(x + w - 34, by + 36, 6, T.BLUE, 1.3)
        + T.box(ix, iy, iw, ih, 2, '#BFD0EE', 1.5) + T.box(ix + 6, iy, iw - 12, ih, 0, '#fff', 1.2) + d.many(17, function (q) { return d.disc(ix + 20, iy + 11 + q * 19.9, 4.2, '#BFD0EE', 1) + d.disc(ix + iw - 20, iy + 11 + q * 19.9, 4.2, '#BFD0EE', 1); }) + d.many(33, function (q) { return d.line('M' + (px + 12 + (q % 11) * LEN / 10).toFixed(1) + ' ' + (iy + 68 + Math.floor(q / 11) * ROW) + 'v29', q % 11 % 5 ? '#D3DEF0' : '#9DB8E6', 1.1); }) + d.many(3, function (q) { return d.line('M' + px + ' ' + (iy + 14 + q * ROW) + 'h' + pw, '#C3D1E8', 1.1); }))
      + T.row(x + 24, by + 17, 40, 'The helper', 25, { b: 2 }) + clip(STEP.map(row).join(''))
      // the shutter: it rolls up inside the frame of the case
      + clip(T.g('sh', T.svg(T.box(ix, iy, iw, ih, 2, '#2E5FB4', 1.4) + d.many(9, function (i) { return d.line('M' + (ix + 1) + ' ' + (iy + (i + 1) * ih / 10) + 'h' + (iw - 2), '#24468A', 1.8); }) + T.box(cx - 44, iy + ih - 23, 88, 11, 5.5, '#FFFFFF', 0))))
      + T.g('log', T.svg(T.box(ix + 26, iy + 135, iw - 52, 68, 2, '#fff', 1.4)) + T.row(ix + 26, iy + 135, 68, 'policy &nbsp; 1.0 s &nbsp; no answer', 23, { w: iw - 52, al: 'center' }), cx, iy + 170) + T.g('no', T.row(ix, iy + 136, 34, 'Nobody sees the steps', 24, { c: '#fff', b: 1, w: iw, al: 'center' }));
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu8-platform', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@not'], three: [3, '@step'], off: [5, '@tracing'], cue: { want: ['The payment rule', [2, '@rule']], got: ['I do not know', [2, '@not']] }, panel: panel,
    chat: [{ me: ['Can I schedule', 'a payment for', 'next year?'], on: [1, '@can'] }, { from: 'The helper', it: ['I do not know.'], think: [1, '@next'], on: [2, '@know'] }, { bad: 'The rule exists', on: [2, '@rule'] }] });
  sc.play('h1', {}, [[3, '@log', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[3, '@log', { o: 1 }, 260], [4, '@closed', { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[4, '@closed', { o: 1 }, 260], [5, '@opens', { o: 0 }, 180, 180]]);
  sc.play('h4', { o: 0 }, [[5, '@opens', { o: 1 }, 260], [6, '@failed', { o: 0 }, 180, 180]]); sc.play('h5', { o: 0 }, [[6, '@failed', { o: 1 }, 260]]);
  sc.play('in', { o: 0, y: -12 }, [[3, '@question', { o: 1, y: 0 }, 300], [4, '@goes', { s: 1.05 }, 220], [4, '@in', { s: 1 }, 260]]);
  sc.play('out', { o: 0, y: -12 }, [[3, '@answer', { o: 1, y: 0 }, 300], [4, '@comes', { s: 1.05 }, 220], [4, '@out', { s: 1 }, 260]]);
  sc.play('log', { in: 1 }, [[3, '@line', {}], [4, '@closed', { o: 0 }, 200]]);
  sc.play('no', { o: 0 }, [[4, '@nothing', { o: 1 }, 300], [5, '@opens', { o: 0 }, 120, 200]]);
  sc.play('sh', {}, [[5, '@opens', { y: -350 }, 900, 60]]);
  STEP.forEach(function (q, i) { sc.play('s' + i, { o: 0 }, [[5, '@opens', { o: 1 }, 60, -120]]); sc.play('b' + i, { s: .001, o: 0 }, [[5, '@time', { s: 1, o: 1 }, 420, 500 - i * 160]]); sc.play('p' + i, { x: -LEN * q[3], o: 0 }, [[5, '@time', { x: 0, o: 1 }, 420, 500 - i * 160]]); });
  sc.fade('bad', 0, [[6, '@failed', 1]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Tracing'], ['Your code writes down', 'each step, with its time'], { on: 5, wait: '@tracing+800' }, '@writes', 104) + t.promise(92, 400, [['Record the steps', '@record'], ['Leave the right things out', '@leave'], ['Find the one that failed', '@find']], 6) };
  };
})();

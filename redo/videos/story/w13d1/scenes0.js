/* Step 1, the opening in three parts: a customer on the platform, the phone with the chat, and behind the scene the helper as a closed box. The question goes in at the top, a bad reply comes out below, and the only log line tells nothing.
   At the title the shutter of the box rolls up: three steps, each with its time, and the one that failed turns clay. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the steps: name, time, start and length of the bar (0 to 1 of the full turn)
  var STEP = [['Router', '0.074 s', 0, .08], ['Search', '0.010 s', .08, .02], ['Answer', '0.87 s', .1, .9]], RH = 94, ROW = 102;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, by = y + 82, bh = 326, ix = x + 12, iw = w - 24, iy = by + 12, ih = bh - 24, cx = x + w / 2;
    var link = function (v) { return '<path d="M' + cx + ' ' + v + 'v14" stroke="' + T.BLUE + '" stroke-width="4"/><path d="M' + (cx - 9) + ' ' + (v + 11) + 'h18l-9 11z" fill="' + T.BLUE + '"/>'; };
    var row = function (q, i) { var v = iy + i * ROW, bw = iw - 36; return T.g('s' + i, T.svg(T.box(ix, v, iw, RH, 11, '#DCE5F2', 1.2)) + (i === 2 ? '<div class="a" id="' + T.id('bad') + '" style="inset:0">' + T.svg(T.box(ix, v, iw, RH, 11, '#F6D5CB', 1.2) + T.cross(ix + 132, v + 29, 13)) + '</div>' : '') + T.row(ix + 18, v + 10, 38, q[0], 24, { b: 1 }) + T.row(ix + iw - 138, v + 10, 38, q[1], 21, { w: 120, al: 'right', c: T.MUT }) + T.svg(T.box(ix + 18, v + 60, bw, 14, 7, '#FFFFFF', 0))) + T.g('b' + i, T.svg(T.box(ix + 18 + bw * q[2], v + 60, bw * q[3], 14, 7, T.BLUE, 0)), ix + 18 + bw * q[2], v + 67); };
    return T.top('h1', '', 'One step failed') + T.top('h2', '1', 'line in the log') + T.top('h3', '', 'A closed box') + T.top('h4', '', 'Each step, with its time') + T.top('h5', '', 'Here is the fault', T.CLAY)
      + T.svg(link(y + 58) + link(by + bh + 1)) + T.g('in', T.bar('in1', x, y, w, 56, '', { fill: '#DCE5F2' }) + T.row(x + 14, y, 56, 'The question goes in', 23, { w: w - 28, al: 'center' }), cx, y + 28) + T.g('out', T.bar('out1', x, by + bh + 25, w, 56, '', { fill: '#F6D5CB' }) + T.row(x + 14, by + bh + 25, 56, '“I do not know”', 23, { w: w - 28, al: 'center', c: T.CLAY, b: 1 }), cx, by + bh + 53)
      + T.svg(T.box(x, by, w, bh, 18, '#C6D9F6', 1.8)) + STEP.map(row).join('')
      // the shutter: it rolls up inside the frame of the box
      + '<div class="a" style="inset:0;clip-path:inset(' + (iy - 1) + 'px ' + (1280 - ix - iw - 1) + 'px ' + (720 - iy - ih - 1) + 'px ' + (ix - 1) + 'px)">' + T.g('sh', T.svg(T.box(ix, iy, iw, ih, 10, '#2E5FB4', 1.4) + [1, 2, 3, 4, 5, 6].map(function (i) { return '<path d="M' + (ix + 1) + ' ' + (iy + i * ih / 7) + 'h' + (iw - 2) + '" stroke="#24468A" stroke-width="2"/>'; }).join('') + T.box(cx - 44, iy + ih - 26, 88, 11, 5.5, '#FFFFFF', 0)) + T.g('sht', T.row(ix, iy + ih / 7 * 2, ih / 7, 'The helper', 30, { c: '#FFFFFF', b: 2, w: iw, al: 'center' }))) + '</div>'
      + T.bar('log', ix + 18, iy + ih / 7 * 3 + 12, iw - 36, 62, 'policy &nbsp; 1.0 s &nbsp; no answer', { fill: '#FFFFFF', mid: 1, z: 23 }) + T.g('no', T.row(ix, iy + ih / 7 * 3 + 12, 40, 'Nobody sees the steps', 23, { c: '#DCE7F8', w: iw, al: 'center' }));
  };
  sc = k.scr({ id: 'c1', pair: 'cu8-platform', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@not'], three: [3, '@step'], off: [5, '@tracing'], panel: panel,
    chat: [{ me: ['Can I schedule', 'a payment for', 'next year?'], on: [1, '@can'] }, { from: 'The helper', it: ['I do not know.'], think: [1, '@next'], on: [2, '@know'] }, { bad: 'The rule exists', on: [2, '@rule'] }] });
  sc.play('h1', {}, [[3, '@log', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[3, '@log', { o: 1 }, 260], [4, '@closed', { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[4, '@closed', { o: 1 }, 260], [5, '@opens', { o: 0 }, 180, 180]]);
  sc.play('h4', { o: 0 }, [[5, '@opens', { o: 1 }, 260], [6, '@failed', { o: 0 }, 180, 180]]); sc.play('h5', { o: 0 }, [[6, '@failed', { o: 1 }, 260]]);
  sc.play('in', { o: 0, y: -12 }, [[3, '@question', { o: 1, y: 0 }, 300], [4, '@goes', { s: 1.05 }, 220], [4, '@in', { s: 1 }, 260]]);
  sc.play('out', { o: 0, y: -12 }, [[3, '@answer', { o: 1, y: 0 }, 300], [4, '@comes', { s: 1.05 }, 220], [4, '@out', { s: 1 }, 260]]);
  sc.play('log', { in: 1 }, [[3, '@line', {}], [4, '@closed', { o: 0 }, 200]]);
  sc.play('no', { o: 0 }, [[4, '@nothing', { o: 1 }, 300], [5, '@opens', { o: 0 }, 120, 200]]);
  // what lies behind the shutter is not there: the check would find two texts at one place
  sc.play('sh', {}, [[5, '@opens', { y: -330 }, 900, 60]]); sc.fade('sht', 1, [[5, '@opens', 0, 160, 80]]);
  STEP.forEach(function (q, i) { sc.play('s' + i, { o: 0 }, [[5, '@opens', { o: 1 }, 60, -120]]); sc.play('b' + i, { s: .001, o: 0 }, [[5, '@time', { s: 1, o: 1 }, 420, 500 - i * 160]]); });
  sc.fade('bad', 0, [[6, '@failed', 1]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Tracing'], ['Your code writes down', 'each step, with its time'], { on: 5, wait: '@tracing+800' }, '@writes', 104) + t.promise(92, 400, [['Record the steps', '@record'], ['Leave the right things out', '@leave'], ['Find the one that failed', '@find']], 6) };
  };
})();

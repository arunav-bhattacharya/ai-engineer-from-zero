/* Step 1, the opening in three parts: a customer at her desk, the support chat on her laptop, and behind the scene the model as a large machine with many screws, and its answer: a long text, and no label. So no team gets the message. A full training must move all of them, and the memory is too small. At the title the screws stay as they are, and a small plate with four knobs clips on at the side. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NC = 7, NR = 5, sc;
  // the panel is a large machine: above, its many screws, the numbers of the model; below, the window with its answer. A full training turns all screws. With LoRA they stay sealed, and a small plate with four knobs clips on to its side
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y, tw = 262, my = y + 378, r, base = '', hot = '', knobs = '';
    var screw = function (c, r, on) { var X = x + 30 + c * 33.6, Y = y + 154 + r * 33.6; return d.disc(X, Y, 12, on ? '#E9A794' : '#F4F7FC', 1.3) + d.line(on ? 'M' + X.toFixed(1) + ' ' + (Y - 7).toFixed(1) + 'v14' : 'M' + (X - 7).toFixed(1) + ' ' + Y.toFixed(1) + 'h14', T.INK, 2.2); };
    for (r = 0; r < NR; r++) { base += d.many(NC, function (c) { return screw(c, r, 0); }); hot += '<div class="a" id="' + T.id('t' + r) + '" style="inset:0">' + T.svg(d.many(NC, function (c) { return screw(c, r, 1); })) + '</div>'; }
    knobs = d.many(4, function (q) { var Y = y + 156 + q * 42; return d.disc(x + tw + 40, Y, 15, '#fff', 1.4) + d.line('M' + (x + tw + 40) + ' ' + (Y - 3) + 'v-8', T.BLUE, 3); });
    var win = function (v, h, f) { return T.box(x + 14, v, w - 28, h, 3, f || '#fff', 1.4); }, cap = function (v, s) { return T.t(x + 16, v, s, 21, { c: T.MUT }); }, bar = function (id, v, h, s, f, c) { return T.bar(id, x + 14, v, w - 28, h, s, { fill: f, c: c, b: 1, z: 24, r: 3, sw: 1.4 }); };
    return T.top('h1', '', 'Your AI model') + T.top('h2', '32', 'GB for a training', T.CLAY) + T.top('h3', '', 'A small add-on')
      + T.svg(T.box(x + 24, y + 614, 46, 16, 1, '#BFD0EE', 1.3) + T.box(x + w - 70, y + 614, 46, 16, 1, '#BFD0EE', 1.3) + T.box(x, y + 92, tw, 256, 8, '#DCE6F6', 1.8) + T.box(x, y + 338, w, 276, 6, '#DCE6F6', 1.8) + d.line('M' + (x + 14) + ' ' + (y + 130) + 'h' + (tw - 28), '#8EA3C6', 1.2) + base) + hot
      + T.g('n1', T.row(x + 16, y + 94, 36, 'Numbers of the model', 21, { c: T.MUT })) + T.g('n2', T.row(x + 16, y + 94, 36, 'All numbers move', 21, { c: T.CLAY, b: 1 })) + T.g('n3', T.row(x + 16, y + 94, 36, 'No number moves', 21, { b: 1 }) + T.svg(d.lock(x + tw - 28, y + 109, .62)))
      + T.g('ds', T.t(x + tw + 6, y + 98, 'New', 21, { b: 1, c: T.BLUE, w: 68, al: 'center' })) + T.g('ad', T.svg(T.box(x + tw + 8, y + 130, 62, 178, 5, T.BLUE, 1.5) + [y + 146, y + 276].map(function (q) { return T.box(x + tw - 9, q, 26, 14, 2, '#24345A', 0); }).join('') + knobs), x + tw + 40, y + 219)
      // S1 to S3: the answer of the model for the program. The customer never sees this text
      + T.g('wa', cap(y + 348, 'Answer of the model') + T.svg(win(y + 378, 98))) + T.g('tx', T.svg(win(y + 378, 98, '#F6D5CB')) + ['Fees can have many', 'reasons. A bill has', 'parts, and each part ...'].map(function (q, n) { return T.t(x + 30, y + 386 + n * 28, q, 21.5); }).join(''))
      + bar('l0', y + 488, 48, 'One label?', '#fff') + bar('l1', y + 488, 48, 'One label? &nbsp;No', '#F6D5CB', T.CLAY) + T.g('l2', T.svg(win(y + 548, 48, '#F6D5CB') + T.cross(x + 40, y + 572, 13)) + T.row(x + 64, y + 548, 48, 'No team gets it', 23, { b: 1, c: T.CLAY }))
      // from S4 on: the memory, and the answer in one line
      + T.g('mm', cap(y + 348, 'Memory for the training') + T.svg(win(my, 76)) + cap(y + 474, 'Answer of the model')) + T.g('g1', T.svg(win(my, 76, '#F6D5CB')) + T.row(x + 30, my, 76, '32 GB do not fit', 26, { c: T.CLAY, b: 1 })) + T.g('g2', T.svg(T.box(x + 14, my, 58, 76, 3, '#CFE8DF', 1.4)), x + 14, my + 38) + T.g('g2t', T.row(x + 90, my, 76, 'It fits', 26, { b: 1, c: '#23614A' }))
      + bar('q1', y + 504, 80, 'A long text', '#F6D5CB', T.CLAY) + T.bar('q2', x + 14, y + 504, w - 28, 80, 'Label: late fee', { fill: '#CFE8DF', c: '#23614A', b: 2, z: 27, r: 3, sw: 1.4 });
  };
  // the customer waits: three days, then no reply
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y + 410, dw = (w - 20) / 3;
    return [0, 1, 2].map(function (i) { return T.g('dy' + i, T.svg(T.box(x + i * (dw + 10), y, dw, 38, 19, '#E8EDF5', 0)) + T.row(x + i * (dw + 10), y, 38, 'Day ' + (i + 1), 20.5, { w: dw, al: 'center', c: T.MUT })); }).join('') + T.g('nr', T.svg(T.cross(x + 15, y + 78, 14)) + T.row(x + 40, y + 60, 36, '3 days, no reply', 23.5, { b: 2, c: T.CLAY }));
  };
  sc = k.scr({ id: 'z1', open: 1, pair: 'cu3-desk', clean: 1, title: 'Support chat', tag: 'Customer', sad: [3, '@customer'], three: [0], off: [5, '@lora'], cue: { want: ['One label: late fee', [2, '@label']], got: ['A long text', [2, '@long']] }, ray: [1, '@writes'], x: 408, wide: 322, panelWidth: 336, shift: { x: 100 }, big: { x: 0 }, fade: 540, body: body, panel: panel,
    chat: [{ from: 'Support', it: ['How can I help?'], on: [0] }, { me: ['Why is there an', 'extra fee on my bill?'], on: [1, '@writes'] }, { from: 'Support', it: ['Thank you. The', 'right team writes', 'to you soon.'], on: [2, '@model'] }] });
  ['@customer', '@waits', '@days'].forEach(function (q, i) { sc.play('dy' + i, { in: 1 }, [[3, q, {}, 260]]); }); sc.play('nr', { in: 1 }, [[4, '@train', {}, 300]]);
  // the answer of the model: a long text where one label must stand
  sc.play('l0', {}, [[2, '@one', { s: 1.04 }, 200], [2, '@late', { s: 1 }, 240], [2, '@long', { o: 0 }, 160]]); sc.play('tx', { in: 1 }, [[2, '@writes', {}, 320], [4, '@full', { o: 0 }, 180]]); sc.play('l1', { o: 0 }, [[2, '@long', { o: 1 }, 260, -120], [4, '@full', { o: 0 }, 180]]); sc.play('l2', { in: 1 }, [[3, '@team', {}, 320], [4, '@full', { o: 0 }, 180]]);
  sc.play('wa', {}, [[4, '@full', { o: 0 }, 180]]); sc.play('mm', { o: 0 }, [[4, '@full', { o: 1 }, 280, -160]]);
  sc.play('q1', { o: 0 }, [[4, '@full', { o: 1 }, 280, -160], [6, '@works', { o: 0 }, 160]]); sc.play('q2', { o: 0 }, [[6, '@works', { o: 1 }, 260, -160]]);
  // a full training: row after row of the screws turns. With LoRA they go back, and the small plate clips on
  for (var r = 0; r < NR; r++) { sc.fade('t' + r, 0, [[4, '@full', 1, 200, -r * 170], [5, '@trains', 0, 260]]); }
  sc.play('ad', { x: 40, o: 0 }, [[5, '@small', { o: 1 }, 160, 60], [5, '@small', { x: 0 }, 420, -100]]);
  sc.play('ds', { o: 0 }, [[5, '@small', { o: 1 }, 260, -420]]);
  sc.play('n1', {}, [[4, '@full', { o: 0 }, 160]]); sc.play('n2', { o: 0 }, [[4, '@full', { o: 1 }, 260, -160], [5, '@trains', { o: 0 }, 160]]); sc.play('n3', { o: 0 }, [[5, '@trains', { o: 1 }, 260, -160]]);
  sc.play('g1', { o: 0 }, [[4, '@thirty', { o: 1 }], [5, '@trains', { o: 0 }, 160]]); sc.play('g2', { o: 0 }, [[5, '@small', { o: 1 }]]); sc.play('g2t', { o: 0 }, [[5, '@small', { o: 1 }]]);
  sc.play('h1', {}, [[4, '@thirty', { o: 0 }, 160], [5, '@lora', { o: 1 }, 260, -200], [5, '@small', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[4, '@thirty', { o: 1 }, 260, -160], [5, '@lora', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[5, '@small', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['LoRA'], ['It trains a small add-on,', 'and the model stays as it is'], { on: 5, wait: '@lora+300' }, '@trains', 104) + t.promise(92, 400, [['How LoRA works', '@works'], ['How to train it', '@train'], ['How to use it in your app', '@use']], 6) };
  };
})();

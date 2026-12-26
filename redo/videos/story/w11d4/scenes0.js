/* Step 1, the opening in three parts: a customer at her desk, the support chat on her laptop, and behind the scene the model as a field of numbers with its answer: a long text, and no label. So no team gets the message. A full training must move all of them, and the memory is too small. At the title the field stays as it is, and one narrow row of new numbers stands beside it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NC = 9, NR = 8, sc;
  var panel = function (B, T) {
    var x = B.x + 18, w = B.w - 36, y = B.y + 122, st = 28.5, sx = 29.5, gy = y + 34, ax = x + w - 30, my = y + 308, ay = y + 299, r, c, base = '', hot = '', add = '';
    for (r = 0; r < NR; r++) { var h = ''; for (c = 0; c < NC; c++) { base += T.box(x + c * sx, gy + r * st, 24.5, 23.5, 6, (r * 3 + c * 5) % 4 ? '#C6D9F6' : '#DCE5F2', 1); h += T.box(x + c * sx, gy + r * st, 24.5, 23.5, 6, '#E9A794', 1); }
      hot += '<div class="a" id="' + T.id('t' + r) + '" style="inset:0">' + T.svg(h) + '</div>'; add += T.g('a' + r, T.svg(T.box(ax, gy + r * st, 25, 23.5, 6, T.BLUE, 1))); }
    return T.top('h1', '', 'Your AI model') + T.top('h2', '32', 'GB for a training', T.CLAY) + T.top('h3', '', 'A small add-on')
      + T.g('n1', T.t(x + 10, y + 2, 'The numbers of the model', 21, { c: T.MUT })) + T.g('n2', T.t(x + 10, y + 2, 'All numbers move', 21, { c: T.CLAY, b: 1 })) + T.g('n3', T.t(x + 10, y + 2, 'No number moves', 21, { b: 1 }) + T.t(x + w - 80, y + 2, 'New', 21, { b: 1, c: T.BLUE, w: 80, al: 'right' }))
      + T.svg(base) + hot + T.g('ds', T.svg(T.dash(ax - 4, gy - 4, 33, NR * st + 3, 9))) + add
      // S1 to S3: the answer of the model for the program. The customer never sees this text
      + T.g('wa', T.t(x + 10, y + 272, 'Answer of the model', 21, { c: T.MUT }) + T.svg(T.dash(x, ay, w, 95, 12) + T.dash(x, y + 444, w, 38, 11))) + T.g('tx', T.svg(T.box(x, ay, w, 95, 12, '#F6D5CB', 1.3)) + ['Fees can have many', 'reasons. A bill has', 'parts, and each part ...'].map(function (q, n) { return T.t(x + 18, ay + 6 + n * 28, q, 21.5); }).join(''))
      + T.bar('l0', x, y + 400, w, 38, 'One label?', { z: 22 }) + T.bar('l1', x, y + 400, w, 38, 'One label?', { fill: '#F6D5CB', c: T.CLAY, b: 1, z: 22, right: 'No', rc: T.CLAY, rb: 2, rz: 22 }) + T.g('l2', T.bar('l3', x, y + 444, w, 38, '', { fill: '#F6D5CB' }) + T.svg(T.cross(x + 28, y + 463, 12)) + T.row(x + 52, y + 444, 38, 'No team gets it', 22, { b: 1, c: T.CLAY }))
      // from S4 on: the memory, and the answer in one line
      + T.g('mm', T.t(x + 10, y + 276, 'Memory for the training', 21, { c: T.MUT }) + T.svg(T.box(x, my, w, 62, 12, '#F3F6FB', 1.3)) + T.t(x + 10, y + 390, 'Answer of the model', 21, { c: T.MUT })) + T.g('g1', T.svg(T.box(x, my, w, 62, 12, '#F6D5CB', 1.2)) + T.row(x + 18, my, 62, '32 GB do not fit', 25, { c: T.CLAY, b: 1 })) + T.bar('g2', x, my, 64, 62, '', { fill: '#CFE8DF', r: 12 }) + T.g('g2t', T.row(x + 82, my, 62, 'It fits', 25, { b: 1, c: '#23614A' }))
      + T.bar('q1', x, y + 422, w, 68, 'A long text', { fill: '#F6D5CB', c: T.CLAY, b: 1, z: 25 }) + T.bar('q2', x, y + 422, w, 68, 'Label: late fee', { fill: '#CFE8DF', c: '#23614A', b: 2, z: 25 });
  };
  // the customer waits: three days, then no reply
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y + 410, dw = (w - 20) / 3;
    return [0, 1, 2].map(function (i) { return T.g('dy' + i, T.svg(T.box(x + i * (dw + 10), y, dw, 38, 19, '#E8EDF5', 0)) + T.row(x + i * (dw + 10), y, 38, 'Day ' + (i + 1), 20.5, { w: dw, al: 'center', c: T.MUT })); }).join('') + T.g('nr', T.svg(T.cross(x + 15, y + 78, 14)) + T.row(x + 40, y + 60, 36, '3 days, no reply', 23.5, { b: 2, c: T.CLAY }));
  };
  sc = k.scr({ id: 'z1', pair: 'cu3-desk', clean: 1, title: 'Support chat', tag: 'Customer', sad: [3, '@customer'], three: [0], off: [5, '@lora'], ray: [1, '@writes'], x: 408, wide: 322, panelWidth: 336, shift: { x: 100 }, big: { x: 0 }, fade: 540, body: body, panel: panel,
    chat: [{ from: 'Support', it: ['How can I help?'], on: [0] }, { me: ['Why is there an', 'extra fee on my bill?'], on: [1, '@writes'] }, { from: 'Support', it: ['Thank you. The', 'right team writes', 'to you soon.'], on: [2, '@model'] }] });
  ['@customer', '@waits', '@days'].forEach(function (q, i) { sc.play('dy' + i, { in: 1 }, [[3, q, {}, 260]]); }); sc.play('nr', { in: 1 }, [[4, '@train', {}, 300]]);
  // the answer of the model: a long text where one label must stand
  sc.play('l0', {}, [[2, '@one', { s: 1.04 }, 200], [2, '@late', { s: 1 }, 240], [2, '@long', { o: 0 }, 160]]); sc.play('tx', { in: 1 }, [[2, '@writes', {}, 320], [4, '@full', { o: 0 }, 180]]); sc.play('l1', { o: 0 }, [[2, '@long', { o: 1 }, 260, -120], [4, '@full', { o: 0 }, 180]]); sc.play('l2', { in: 1 }, [[3, '@team', {}, 320], [4, '@full', { o: 0 }, 180]]);
  sc.play('wa', {}, [[4, '@full', { o: 0 }, 180]]); sc.play('mm', { o: 0 }, [[4, '@full', { o: 1 }, 280, -160]]);
  sc.play('q1', { o: 0 }, [[4, '@full', { o: 1 }, 280, -160], [6, '@works', { o: 0 }, 160]]); sc.play('q2', { o: 0 }, [[6, '@works', { o: 1 }, 260, -160]]);
  // a full training: row after row turns. With LoRA the rows go back, and the new numbers come in from above
  for (var r = 0; r < NR; r++) { sc.fade('t' + r, 0, [[4, '@full', 1, 200, -r * 110], [5, '@trains', 0, 260]]); sc.play('a' + r, { y: -24, o: 0 }, [[5, '@small', { y: 0, o: 1 }, 300, -r * 90]]); }
  sc.play('ds', { o: 0 }, [[5, '@only', { o: 1 }, 260]]);
  sc.play('n1', {}, [[4, '@full', { o: 0 }, 160]]); sc.play('n2', { o: 0 }, [[4, '@full', { o: 1 }, 260, -160], [5, '@trains', { o: 0 }, 160]]); sc.play('n3', { o: 0 }, [[5, '@trains', { o: 1 }, 260, -160]]);
  sc.play('g1', { o: 0 }, [[4, '@thirty', { o: 1 }], [5, '@trains', { o: 0 }, 160]]); sc.play('g2', { o: 0 }, [[5, '@small', { o: 1 }]]); sc.play('g2t', { o: 0 }, [[5, '@small', { o: 1 }]]);
  sc.play('h1', {}, [[4, '@thirty', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[4, '@thirty', { o: 1 }, 260, -160], [5, '@small', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[5, '@small', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['LoRA'], ['It trains a small add-on,', 'and the model stays as it is'], { on: 5, wait: '@lora+300' }, '@trains', 104) + t.promise(92, 400, [['How LoRA works', '@works'], ['How to train it', '@train'], ['How to use it in your app', '@use']], 6) };
  };
})();

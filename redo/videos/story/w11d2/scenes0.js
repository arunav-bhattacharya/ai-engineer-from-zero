/* Step 1, the opening in three parts: a doctor in her practice, the private notes on her laptop, and behind the scene the memory of the laptop as a garage with a height limit. The block of the AI model is higher than the limit and stands out over the roof. The same model in a small file goes in, and it fits. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NOTE = [['Room 1, 9:10', 'Blood pressure is high'], ['Room 2, 9:40', 'Pain in the left knee'], ['Room 1, 10:20', 'New medicine helps']], G = 23.5, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, lock = function (X, Y, c) { return '<path d="M' + (X - 7) + ' ' + Y + 'v-6a7 7 0 0 1 14 0v6" fill="none" stroke="' + c + '" stroke-width="3"/>' + T.box(X - 11, Y - 1, 22, 17, 4, c, 0); };
    return T.t(x, y - 2, 'Notes of today', 21, { c: T.MUT }) + NOTE.map(function (q, i) { var v = y + 32 + i * 84; return T.svg(T.box(x, v, w, 76, 13, '#E8EFFA', 1.2)) + T.t(x + 16, v + 11, q[0], 20.5, { c: T.MUT }) + T.t(x + 16, v + 38, q[1], 22.5) + T.g('lk' + i, T.svg(lock(x + w - 26, v + 22, T.BLUE))); }).join('')
      + T.bar('pr', x, y + 290, w, 50, 'Private', { fill: '#C6D9F6', b: 1, mid: 1, z: 23 }) + T.bar('as', x, y + 352, w, 56, 'What changed today?', { fill: T.BLUE, c: '#FFFFFF', z: 23, sw: 0, r: 18 })
      + T.bar('c1', x, y + 424, w, 96, '', { fill: '#F6D5CB' }) + T.g('c1t', T.t(x + 16, y + 438, 'The model cannot run here', 21, { c: T.CLAY, b: 1 })) + T.g('c2t', T.t(x + 16, y + 474, 'Send them to a cloud?', 21, { c: T.CLAY }))
      + T.g('ok', T.svg(T.box(x, y + 424, w, 96, 13, '#CFE8DF', 1.2) + T.tick(x + 32, y + 472, 14)) + T.t(x + 60, y + 440, 'The model runs here', 22, { b: 1, c: '#23614A' }) + T.t(x + 60, y + 474, 'The notes stay', 22, { c: '#23614A' }));
  };
  // the panel has the shape of its topic: a garage from the front, with a bar on two chains that shows the height limit. One GB is G units high
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, top = B.y + 222, h = 16 * G, sys = 5 * G, bx = x + 40, bw = w - 80, fl = top + h - sys, gr = top + h, bar = function (c) { return d.box(x + 30, top - 14, w - 60, 14, 2, '#fff', 1.5) + d.many(8, function (q) { return d.box(x + 30 + q * (w - 60) / 8, top - 14, (w - 60) / 16, 14, 0, c, 0); }) + d.box(x + 30, top - 14, w - 60, 14, 2, 'none', 1.5); };
    var block = function (id, n, c, a, b, col) { var H = n * G - 14, u = n > 9 ? 40 : 0; return T.g(id, T.svg(d.box(bx, fl - H - 2, bw, H, 4, c, 1.8)) + T.t(bx, fl - H / 2 - 42 + u, a, 24, { w: bw, al: 'center', b: 1, c: col }) + T.t(bx, fl - H / 2 - 11 + u, b, 42, { w: bw, al: 'center', b: 2, c: col, lh: 1.1 }), bx + bw / 2, fl); };
    return T.top('h1', '16', 'GB of memory') + T.top('h2', '', 'It does not fit', T.CLAY) + T.top('h3', '', 'The same model fits')
      + T.svg(d.shape('M' + (x + 10) + ' ' + gr + 'V' + (top - 48) + 'h' + (w - 20) + 'V' + gr + 'h-20V' + (top - 30) + 'h-' + (w - 60) + 'V' + gr + 'Z', d.c.blue, 1.8) + d.box(x + 30, top - 30, w - 60, h + 30, 0, '#fff', 1.6) + d.box(x, top - 62, w, 14, 2, d.c.mid, 1.8)
        + [x + 70, x + w - 70].map(function (q) { return d.line('M' + q + ' ' + (top - 29) + 'v15', 0, 2.4, '3 4'); }).join('') + bar(d.c.deep)
        + d.box(bx, fl, bw, sys, 4, d.c.mid, 1.6) + d.line('M' + (x - 2) + ' ' + gr + 'H' + (x + w + 2), 0, 3))
      + T.row(bx, fl, sys, 'System and apps', 24, { w: bw, al: 'center', b: 1 }) + T.row(x, gr + 5, 32, 'Memory of the laptop', 22, { w: w, al: 'center', c: T.MUT })
      + T.g('fr', T.t(bx, top + 92, 'Free room', 24, { w: bw, al: 'center', c: T.MUT })) + T.g('fr2', T.t(bx, top + 48, 'Free room', 24, { w: bw, al: 'center', c: T.MUT }))
      + block('m1', 16, '#C6D9F6', 'AI model', '16 GB') + block('m2', 16, '#F6D5CB', 'AI model', '16 GB', T.CLAY) + block('m3', 5, '#CFE8DF', 'Same model', '5 GB', '#23614A')
      + T.g('lim', T.svg(bar(d.c.red)) + T.t(bx, top - 52, 'The memory ends here', 21, { w: bw, al: 'center', c: T.CLAY, b: 1 }));
  };
  sc = k.scr({ id: 'r1', open: 1, pair: 'cu13-practice', clean: 1, title: 'Patient notes', tag: 'Doctor', sad: [4, '@fit'], three: [0], off: [6, '@video'], cue: { want: ['AI runs on the laptop', [2, '@laptop']], got: ['16 GB do not fit', [4, '@not']] }, ray: [1, '@notes'], x: 408, wide: 322, panelWidth: 336, shift: { x: 160 }, big: { x: 0 }, fade: 560, body: body, panel: panel });
  sc.play('as', { in: 1 }, [[1, '@assistant', {}]]); [0, 1, 2].forEach(function (i) { sc.play('lk' + i, { o: 0 }, [[2, '@private', { o: 1 }, 240, -i * 160]]); }); sc.play('pr', { in: 1 }, [[2, '@leave', {}]]);
  sc.play('c1', { in: 1 }, [[4, '@fit', {}], [5, '@five', { o: 0 }, 160]]); sc.play('c1t', { in: 1 }, [[4, '@fit', {}], [5, '@five', { o: 0 }, 160]]); sc.play('c2t', { in: 1 }, [[4, '@cloud', {}], [5, '@five', { o: 0 }, 160]]); sc.play('ok', { o: 0 }, [[5, '@five', { o: 1 }, 280, -160]]);
  // the large block comes down and stands on the system: it is higher than the memory
  sc.play('fr', {}, [[3, '@model', { o: 0 }, 160]]); sc.play('m1', { y: -30, o: 0 }, [[3, '@model', { y: 0, o: 1 }, 520], [3, '@everything', { o: 0 }, 220, -200]]); sc.play('m2', { o: 0 }, [[3, '@everything', { o: 1 }, 220], [4, '@fit', { y: -14 }, 240], [4, '@fit', { y: 0 }, 260], [5, '@same', { o: 0 }, 260]]);
  sc.play('m3', { y: -230, o: 0 }, [[5, '@file', { o: 1 }, 200], [5, '@file', { y: 0 }, 620]]); sc.play('fr2', { o: 0 }, [[5, '@possible', { o: 1 }]]);
  sc.play('lim', { o: 0 }, [[3, '@everything', { o: 1 }, 260, -300], [5, '@same', { o: 0 }, 200]]);
  sc.play('h1', {}, [[4, '@fit', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[4, '@fit', { o: 1 }, 260, -160], [5, '@five', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[5, '@five', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['A model on', 'your laptop'], ['Private notes need no cloud,', 'if the model fits'], { on: 6, wait: '@video+600' }, '@calculate', 92) + t.promise(92, 440, [['Calculate the size', '@calculate'], ['Load the model', '@load'], ['Keep it private', '@private']], 6) };
  };
})();

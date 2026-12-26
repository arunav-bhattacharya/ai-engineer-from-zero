/* Step 1, the opening in three parts: a doctor in her practice, the private notes on her laptop, and behind the scene the memory of the laptop. The block of the AI model is higher than the free room and stands out at the top. The same model in a small file falls in, and it fits. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NOTE = [['Room 1, 9:10', 'Blood pressure is high'], ['Room 2, 9:40', 'Pain in the left knee'], ['Room 1, 10:20', 'New medicine helps']], G = 21, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, lock = function (X, Y, c) { return '<path d="M' + (X - 7) + ' ' + Y + 'v-6a7 7 0 0 1 14 0v6" fill="none" stroke="' + c + '" stroke-width="3"/>' + T.box(X - 11, Y - 1, 22, 17, 4, c, 0); };
    return T.t(x, y - 2, 'Notes of today', 21, { c: T.MUT }) + NOTE.map(function (q, i) { var v = y + 32 + i * 84; return T.svg(T.box(x, v, w, 76, 13, '#E8EFFA', 1.2)) + T.t(x + 16, v + 11, q[0], 20.5, { c: T.MUT }) + T.t(x + 16, v + 38, q[1], 22.5) + T.g('lk' + i, T.svg(lock(x + w - 26, v + 22, T.BLUE))); }).join('')
      + T.bar('pr', x, y + 290, w, 50, 'Private', { fill: '#C6D9F6', b: 1, mid: 1, z: 23 }) + T.bar('as', x, y + 352, w, 56, 'What changed today?', { fill: T.BLUE, c: '#FFFFFF', z: 23, sw: 0, r: 18 })
      + T.bar('c1', x, y + 424, w, 96, '', { fill: '#F6D5CB' }) + T.g('c1t', T.t(x + 16, y + 438, 'The model cannot run here', 21, { c: T.CLAY, b: 1 })) + T.g('c2t', T.t(x + 16, y + 474, 'Send them to a cloud?', 21, { c: T.CLAY }))
      + T.g('ok', T.svg(T.box(x, y + 424, w, 96, 13, '#CFE8DF', 1.2) + T.tick(x + 32, y + 472, 14)) + T.t(x + 60, y + 440, 'The model runs here', 22, { b: 1, c: '#23614A' }) + T.t(x + 60, y + 474, 'The notes stay', 22, { c: '#23614A' }));
  };
  var panel = function (B, T) {
    var x = B.x + 18, w = B.w - 36, y = B.y + 122, top = y + 110, h = 16 * G, sys = 5 * G, bx = x + 14, bw = w - 28, fl = top + h - 10 - sys;      // top: the upper edge of the memory
    var block = function (id, n, c, a, b, col) { var H = n * G - 14, d = n > 9 ? 34 : 0; return T.g(id, T.svg(T.box(bx, fl - H - 8, bw, H, 13, c, 1.5)) + T.t(bx, fl - H / 2 - 48 + d, a, 24, { w: bw, al: 'center', b: 1, c: col }) + T.t(bx, fl - H / 2 - 16 + d, b, 42, { w: bw, al: 'center', b: 2, c: col, lh: 1.1 }), bx + bw / 2, fl); };
    return T.top('h1', '16', 'GB of memory') + T.top('h2', '', 'It does not fit', T.CLAY) + T.top('h3', '', 'The same model fits')
      + T.svg('<path d="M' + x + ' ' + top + 'V' + (top + h - 14) + 'a14 14 0 0 0 14 14H' + (x + w - 14) + 'a14 14 0 0 0 14-14V' + top + '" fill="#EAF0FA" stroke="' + T.INK + '" stroke-width="3"/>' + T.box(bx, fl, bw, sys, 13, '#DCE5F2', 1.3)) + T.row(bx, fl, sys, 'System and apps', 24, { w: bw, al: 'center', b: 1 })
      + T.g('fr', T.t(bx, top + 90, 'Free room', 24, { w: bw, al: 'center', c: T.MUT })) + T.g('fr2', T.t(bx, top + 48, 'Free room', 24, { w: bw, al: 'center', c: T.MUT }))
      + T.t(bx, top + h + 6, 'Memory of the laptop', 21.5, { w: bw, al: 'center', c: T.MUT })
      + block('m1', 16, '#C6D9F6', 'AI model', '16 GB') + block('m2', 16, '#F6D5CB', 'AI model', '16 GB', T.CLAY) + block('m3', 5, '#CFE8DF', 'Same model', '5 GB', '#23614A')
      + T.g('lim', T.svg('<path d="M' + (x - 8) + ' ' + top + 'H' + (x + w + 8) + '" stroke="#B24A31" stroke-width="4" stroke-dasharray="10 8"/>') + T.t(bx, top - 38, 'The memory ends here', 21, { w: bw, al: 'center', c: T.CLAY, b: 1 }));
  };
  sc = k.scr({ id: 'r1', pair: 'cu13-practice', clean: 1, title: 'Patient notes', tag: 'Doctor', sad: [4, '@fit'], three: [0], off: [6, '@video'], ray: [1, '@notes'], x: 408, wide: 322, panelWidth: 336, shift: { x: 160 }, big: { x: 0 }, fade: 560, body: body, panel: panel });
  sc.play('as', { in: 1 }, [[1, '@assistant', {}]]); [0, 1, 2].forEach(function (i) { sc.play('lk' + i, { o: 0 }, [[2, '@private', { o: 1 }, 240, -i * 160]]); }); sc.play('pr', { in: 1 }, [[2, '@leave', {}]]);
  sc.play('c1', { in: 1 }, [[4, '@fit', {}], [5, '@five', { o: 0 }, 160]]); sc.play('c1t', { in: 1 }, [[4, '@fit', {}], [5, '@five', { o: 0 }, 160]]); sc.play('c2t', { in: 1 }, [[4, '@cloud', {}], [5, '@five', { o: 0 }, 160]]); sc.play('ok', { o: 0 }, [[5, '@five', { o: 1 }, 280, -160]]);
  // the large block comes down and stands on the system: it is higher than the memory
  sc.play('fr', {}, [[3, '@model', { o: 0 }, 160]]); sc.play('m1', { y: -30, o: 0 }, [[3, '@model', { y: 0, o: 1 }, 520], [3, '@everything', { o: 0 }, 220, -200]]); sc.play('m2', { o: 0 }, [[3, '@everything', { o: 1 }, 220], [4, '@fit', { y: -14 }, 240], [4, '@fit', { y: 0 }, 260], [5, '@same', { o: 0 }, 260]]);
  sc.play('m3', { y: -230, o: 0 }, [[5, '@file', { o: 1 }, 200], [5, '@file', { y: 0 }, 620]]); sc.play('fr2', { o: 0 }, [[5, '@possible', { o: 1 }]]);
  sc.play('lim', { o: 0 }, [[3, '@everything', { o: 1 }, 260, -300], [5, '@same', { o: 0 }, 200]]);
  sc.play('h1', {}, [[4, '@fit', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[4, '@fit', { o: 1 }, 260, -160], [5, '@five', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[5, '@five', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['A model on', 'your laptop'], ['Private notes need no cloud,', 'if the model fits'], { on: 6, wait: '@video+300' }, '@you', 92) + t.promise(92, 440, [['Calculate the size', '@calculate'], ['Load the model', '@load'], ['Keep it private', '@private']], 6) };
  };
})();

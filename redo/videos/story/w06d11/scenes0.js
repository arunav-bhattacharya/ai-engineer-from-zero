/* Step 1, the opening in three parts: an editor in a library, the phone with the upload, and behind the scene the four pieces of the page on their way to the search. The connection breaks: two pieces are lost. The second try brings the first two pieces again.
   At the title a job lies in a queue, and a worker brings each piece one time. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, P = 68;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, cw = (w - 36) / 4, X = function (i) { return x + i * (cw + 12); }, my = y + 100, sy = y + 170, G = '#23614A';
    var slot = function (i) { return sy + 40 + i * P; };
    var mid = function (id, c, s, col) { return T.g(id, T.svg(T.box(x, my, w, 56, 13, c, 1.4)) + T.row(x + 20, my, 56, s, 25, { b: 1, c: col, w: w - 40, al: 'center' })); };
    var line = function (id, i, c, s, r, col) { return T.bar(id, x + 12, slot(i), w - 24, 60, s, { fill: c, z: 25, b: 1, right: r, rw: 170, rz: 22, rc: col || T.MUT }); };
    return T.top('h0', '4', 'pieces of the page') + T.top('h1', '2', 'pieces are lost', T.CLAY) + T.top('h2', '2', 'pieces, two times', T.CLAY) + T.top('h3', '', 'Each piece one time')
      + T.svg('<path d="' + [0, 1, 2, 3].map(function (i) { return 'M' + (X(i) + cw / 2) + ' ' + (y + 86) + 'V' + my; }).join('') + 'M' + (x + w / 2) + ' ' + (my + 56) + 'V' + sy + '" stroke="' + T.BLUE + '" stroke-width="5"/>')
      + [0, 1, 2, 3].map(function (i) { var c = function (id, f) { return T.bar(id + i, X(i), y + 30, cw, 56, '', { fill: f }); }; return c('p', '#C6D9F6') + (i > 1 ? c('l', '#F6D5CB') : '') + T.row(X(i) + 12, y + 30, 56, i + 1, 32, { b: 2, w: cw - 24, al: 'center' }); }).join('') + T.row(x + 2, y - 8, 34, 'The help page', 22, { b: 1 })
      + T.svg(T.box(x, sy, w, 4 * P + 48, 15, '#DCE5F2', 1.4)) + T.row(x + 18, sy + 2, 36, 'The search', 22, { b: 1 })
      + [0, 1, 2, 3].map(function (i) { return T.svg(T.dash(x + 12, slot(i), w - 24, 60, 11)); }).join('')
      + line('b0', 0, '#C6D9F6', 'Piece 1') + line('b1', 1, '#C6D9F6', 'Piece 2') + line('x2', 2, '#F6D5CB', 'Piece 3', 'Lost', T.CLAY) + line('x3', 3, '#F6D5CB', 'Piece 4', 'Lost', T.CLAY)
      + line('d0', 2, '#F6D5CB', 'Piece 1', 'Second time', T.CLAY) + line('d1', 3, '#F6D5CB', 'Piece 2', 'Second time', T.CLAY)
      + [0, 1, 2, 3].map(function (i) { return line('g' + i, i, '#CFE8DF', 'Piece ' + (i + 1), 'One time', G); }).join('')
      + mid('m0', '#FFFFFF', 'Slow AI model') + mid('m1', '#F6D5CB', 'The connection breaks', T.CLAY) + mid('m2', '#FFFFFF', 'Second try') + mid('m3', T.BLUE, 'Queue: 1 job', '#fff') + mid('m4', T.BLUE, 'A worker takes the job', '#fff');
  };
  // the page of the help site for a new page: the file, the button, and a bar that stops at half. The second try runs to the end
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, f = y + 164, v = y + 340;
    return T.t(x, y, 'New page', 30, { b: 2 }) + T.line('fn', x, y + 52, w, 'Name', 'Late fees') + T.line('fs', x, y + 108, w, 'Section', 'Bills')
      + T.svg(T.box(x, f, w, 84, 10, '#F3F6FB', 1.3, '#A9B9D6') + '<path d="M' + (x + 18) + ' ' + (f + 17) + 'h25l13 13v38h-38zM' + (x + 43) + ' ' + (f + 17) + 'v13h13M' + (x + 26) + ' ' + (f + 42) + 'h22M' + (x + 26) + ' ' + (f + 51) + 'h22" fill="#fff" stroke="' + T.INK + '" stroke-width="1.6" stroke-linejoin="round"/>') + T.t(x + 72, f + 14, 'The text', 22, { b: 1 }) + T.t(x + 72, f + 43, '1 file, 12 KB', 20.5, { c: T.MUT })
      + T.btn('u0', x, y + 266, w, 'Upload') + T.btn('u1', x, y + 266, w, 'Please wait ...', { off: 1 }) + T.btn('u2', x, y + 266, w, 'Try again') + T.btn('u3', x, y + 266, w, 'Please wait ...', { off: 1 }) + T.btn('u4', x, y + 266, w, 'Done', { ok: 1 }) + T.tap('ta', x + w - 40, y + 292) + T.tap('tb', x + w - 40, y + 292)
      + T.g('s1', T.row(x, v, 28, 'Uploading ...', 22.5, { b: 1 })) + T.mark('s2', x, v, 'Upload failed') + T.g('s3', T.row(x, v, 28, 'Second upload ...', 22.5, { b: 1 })) + T.mark('s4', x, v, 'Uploaded', { ok: 1 })
      + T.load('z1', x, v + 40, w, 0) + T.load('z2', x, v + 40, w, .5, { bad: 1 }) + T.load('z3', x, v + 40, w, 0);
  };
  sc = k.scr({ id: 'q1', pair: 'cu7-library', clean: 1, tag: 'Editor', app: 'Help site', sad: [3, '@breaks'], three: [2, '@search'], off: [5, '@queue'], panel: panel, field: false, ray: [1, '@editor'], big: { x: 0 }, body: body });
  var OFF = { o: 0 }, ON = { o: 1 }, press = function (id, j, w) { sc.play(id, { s: 1.6, o: 0 }, [[j, w, { s: 1, o: 1 }, 200, 180], [j, w, { s: 1.5, o: 0 }, 260, -220]]); };
  press('ta', 1, '@uploads'); press('tb', 4, '@tries');
  sc.play('u0', {}, [[1, '@uploads', { s: .95 }, 120, 0], [1, '@uploads', { s: 1 }, 120, -180], [1, '@uploads', OFF, 140, -340]]); sc.play('u1', OFF, [[1, '@uploads', ON, 200, -480], [3, '@breaks', OFF, 140, -200]]);
  sc.play('u2', OFF, [[3, '@breaks', ON, 220, -340], [4, '@tries', { s: .95 }, 120, 0], [4, '@tries', { s: 1 }, 120, -180], [4, '@tries', OFF, 140, -340]]); sc.play('u3', OFF, [[4, '@tries', ON, 200, -480], [4, '@two', OFF, 140]]); sc.play('u4', OFF, [[4, '@two', ON, 220, -140]]);
  sc.play('s1', { in: 1 }, [[1, '@uploads', {}, 260, -480], [3, '@breaks', OFF, 140]]); sc.play('s2', OFF, [[3, '@breaks', ON, 220, -140], [4, '@tries', OFF, 140, -340]]); sc.play('s3', OFF, [[4, '@tries', ON, 200, -480], [4, '@two', OFF, 140]]); sc.play('s4', OFF, [[4, '@two', ON, 220, -140]]);
  sc.play('z1', OFF, [[1, '@uploads', ON, 200, -480], [3, '@breaks', OFF, 200]]); sc.play('z1b', {}, [[1, '@uploads', { x: 50 }, 1900, -700], [2, '@slow', { x: 121 }, 3200]]); sc.play('z2', OFF, [[3, '@breaks', ON, 200], [4, '@tries', OFF, 200, -340]]);
  sc.play('z3', OFF, [[4, '@tries', ON, 200, -340]]); sc.play('z3b', {}, [[4, '@tries', { x: 242 }, 3300, -600]]);
  // a piece goes from the page through the model into its place
  [0, 1].forEach(function (i) {
    sc.play('b' + i, { y: -110 - i * P, o: 0 }, [[2, '@read', { o: 1 }, 160, -i * 900], [2, '@read', { y: 0 }, 640, -100 - i * 900], [5, '@saves', { o: 0 }, 160]]);
    sc.play('d' + i, { y: -110 - (i + 2) * P, o: 0 }, [[4, '@first', { o: 1 }, 160, 200 - i * 500], [4, '@first', { y: 0 }, 700, 100 - i * 500], [5, '@saves', { o: 0 }, 160]]);
    sc.play('x' + (i + 2), { in: 1 }, [[3, '@lost', {}, 300, 200 - i * 200], [4, '@tries', { o: 0 }, 180]]); sc.fade('l' + (i + 2), 0, [[3, '@lost', 1, 300, 200 - i * 200], [4, '@tries', 0, 200]]);
  });
  [0, 1, 2, 3].forEach(function (i) { sc.play('g' + i, { y: -110 - i * P, o: 0 }, [[5, '@worker', { o: 1 }, 160, -300 - i * 380], [5, '@worker', { y: 0 }, 620, -360 - i * 380]]); });
  sc.play('m0', {}, [[3, '@breaks', { o: 0 }, 140]]); sc.play('m1', { o: 0 }, [[3, '@breaks', { o: 1 }, 260, -150], [4, '@tries', { o: 0 }, 140]]); sc.play('m2', { o: 0 }, [[4, '@tries', { o: 1 }, 260, -150], [5, '@queue', { o: 0 }, 140]]);
  sc.play('m3', { o: 0 }, [[5, '@queue', { o: 1 }, 260, -150], [5, '@worker', { o: 0 }, 140]]); sc.play('m4', { o: 0 }, [[5, '@worker', { o: 1 }, 260, -150]]);
  sc.play('h0', {}, [[3, '@lost', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[3, '@lost', { o: 1 }, 260, -170], [4, '@first', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[4, '@first', { o: 1 }, 260, -170], [5, '@queue', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[5, '@queue', { o: 1 }, 260, -170]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['A queue'], ['Save a job, answer at once,', 'and do the slow part later'], { on: 5, wait: '@queue+300' }, '@saves', 104) + t.promise(92, 400, [['Who gets a job', '@who'], ['What a crash does', '@crash'], ['Where a broken file goes', '@broken']], 6) };
  };
})();

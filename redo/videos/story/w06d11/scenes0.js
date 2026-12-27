/* Step 1, the opening in three parts: an editor in a library, the phone with the upload, and behind the scene a conveyor belt with the four pieces of the page: at its end they fall through a chute into the drawers of the search.
 The connection breaks: two pieces are lost. The second try brings the first two pieces again.
   At the title a job lies in a queue, and a worker brings each piece one time into its drawer. */(function () {
  var k = KIT, S = k.S, t = k.studio, sc, P = 68, XB = function (i) { return 104 + i * 86; };
  var panel = function (B, T) {
    var d = T.d, x = B.x + 1, w = B.w - 2, by = B.y + 158, ty = by - 62, sy = B.y + 296, my = by + 46, G = '#23614A', slot = function (i) { return sy + 40 + i * P; }, legs = sy - by - 30;
    // the plate below the belt says who moves the pieces, or what went wrong
    var mid = function (id, c, s, col) { return T.g(id, T.svg(T.box(x + 118, my, w - 122, 54, 5, c, 1.6) + [x + 130, x + w - 16].map(function (X) { return d.disc(X, my + 27, 3.4, '#fff', 1.1); }).join('')) + T.row(x + 138, my, 54, s, 24, { b: 1, c: col, w: w - 162, al: 'center' })); };
    // a full drawer: its front, its handle, the piece in it
    var line = function (id, i, c, s, r, col, m) { return T.g(id, T.svg(T.box(x + 14, slot(i), w - 28, 60, 5, c, 1.5) + T.box(x + 30, slot(i) + 23, 40, 14, 7, '#fff', 1.2) + (m ? m(x + w - 40, slot(i) + 30, 12) : '')) + T.row(x + 90, slot(i), 60, s, 25, { b: 1 }) + (r ? T.row(x + w - 224, slot(i), 60, r, 22, { b: 1, c: col, w: 162, al: 'right' }) : '')); };
    var pc = function (i, c, more) { return T.svg(d.sheet(x + XB(i), ty, 72, 61, c, 17) + (more || '')); };
    return T.top('h0', '4', 'pieces of the page') + T.top('h1', '2', 'pieces are lost', T.CLAY) + T.top('h2', '2', 'pieces, two times', T.CLAY) + T.top('h3', '', 'Each piece one time')
      + T.svg([x + 160, x + w - 60].map(function (X) { return T.box(X - 5, by + 30, 10, legs, 0, d.c.blue, 1.4); }).join('') + d.drawers(x, sy, w, 4, 60, 40)) + T.row(x + 104, sy + 1, 38, 'The search', 22, { b: 1 })
      + T.svg(d.belt(x + 96, by, w - 96, { legs: 0 }).replace(/^(<path[^>]*>){4}/, ''))
      + [0, 1, 2, 3].map(function (i) { return T.g('p' + i, pc(i, '#fff') + (i > 1 ? '<div class="a" id="' + T.id('l' + i) + '" style="inset:0">' + pc(i, d.c.clay, T.cross(x + XB(i) + 60, ty + 50, 10)) + '</div>' : '') + T.row(x + XB(i), ty + 2, 60, i + 1, 31, { b: 2, w: 64, al: 'center' })); }).join('')
      + T.svg(T.box(x + 4, by + 34, 78, legs - 4, 0, d.c.blue, 1.6) + T.box(x - 1, by + 26, 88, 14, 2, d.c.mid, 1.6) + d.many(3, function (i) { return d.line('M' + (x + 33) + ' ' + (by + 60 + i * 20) + 'l10 9 10 -9', T.BLUE, 3); }))
      + line('b0', 0, '#C6D9F6', 'Piece 1') + line('b1', 1, '#C6D9F6', 'Piece 2')
      + line('d0', 2, '#F6D5CB', 'Piece 1', 'Second time', T.CLAY, T.cross) + line('d1', 3, '#F6D5CB', 'Piece 2', 'Second time', T.CLAY, T.cross)
      + [0, 1, 2, 3].map(function (i) { return line('g' + i, i, '#CFE8DF', 'Piece ' + (i + 1), 'One time', G, T.tick); }).join('')
      + mid('m0', '#FFFFFF', 'Slow AI model') + mid('m1', '#F6D5CB', 'The connection breaks', T.CLAY) + mid('m2', '#FFFFFF', 'Second try') + mid('m3', T.BLUE, 'Queue: 1 job', '#fff') + mid('m4', T.BLUE, 'A worker takes the job', '#fff');
  };
  // the page of the help site for a new page: the file, the button, and a bar that stops at half. The second try is at half too: pieces 3 and 4 still wait on the belt
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, f = y + 164, v = y + 340;
    return T.t(x, y, 'New page', 30, { b: 2 }) + T.line('fn', x, y + 52, w, 'Name', 'Late fees') + T.line('fs', x, y + 108, w, 'Section', 'Bills')
      + T.svg(T.box(x, f, w, 84, 10, '#F3F6FB', 1.3, '#A9B9D6') + '<path d="M' + (x + 18) + ' ' + (f + 17) + 'h25l13 13v38h-38zM' + (x + 43) + ' ' + (f + 17) + 'v13h13M' + (x + 26) + ' ' + (f + 42) + 'h22M' + (x + 26) + ' ' + (f + 51) + 'h22" fill="#fff" stroke="' + T.INK + '" stroke-width="1.6" stroke-linejoin="round"/>') + T.t(x + 72, f + 14, 'The text', 22, { b: 1 }) + T.t(x + 72, f + 43, '1 file, 12 KB', 20.5, { c: T.MUT })
      + T.btn('u0', x, y + 266, w, 'Upload') + T.btn('u1', x, y + 266, w, 'Please wait ...', { off: 1 }) + T.btn('u2', x, y + 266, w, 'Try again') + T.btn('u3', x, y + 266, w, 'Please wait ...', { off: 1 }) + T.tap('ta', x + w - 40, y + 292) + T.tap('tb', x + w - 40, y + 292)
      + T.g('s1', T.row(x, v, 28, 'Uploading ...', 22.5, { b: 1 })) + T.mark('s2', x, v, 'Upload failed') + T.g('s3', T.row(x, v, 28, 'Second upload ...', 22.5, { b: 1 }))
      + T.load('z1', x, v + 40, w, 0) + T.load('z2', x, v + 40, w, .5, { bad: 1 }) + T.load('z3', x, v + 40, w, 0);
  };
  sc = k.scr({ id: 'q1', open: 1,
 pair: 'cu7-library', clean: 1, tag: 'Editor', app: 'Help site', sad: [3, '@breaks'], three: [2, '@search'], off: [5, '@queue'], cue: { want: ['Each piece one time', [2, '@each']], got: ['First pieces twice', [4, '@two']] }, panel: panel, field: false, ray: [1, '@editor'], big: { x: 0 }, body: body });
  var OFF = { o: 0 }, ON = { o: 1 }, press = function (id, j, w) { sc.play(id, { s: 1.6, o: 0 }, [[j, w, { s: 1, o: 1 }, 200, 180], [j, w, { s: 1.5, o: 0 }, 260, -220]]); };
  press('ta', 1, '@uploads'); press('tb', 4, '@tries');
  sc.play('u0', {}, [[1, '@uploads', { s: .95 }, 120, 0], [1, '@uploads', { s: 1 }, 120, -180], [1, '@uploads', OFF, 140, -340]]); sc.play('u1', OFF, [[1, '@uploads', ON, 200, -480], [3, '@breaks', OFF, 140, -200]]);
  sc.play('u2', OFF, [[3, '@breaks', ON, 220, -340], [4, '@tries', { s: .95 }, 120, 0], [4, '@tries', { s: 1 }, 120, -180], [4, '@tries', OFF, 140, -340]]); sc.play('u3', OFF, [[4, '@tries', ON, 200, -480]]);
  sc.play('s1', { in: 1 }, [[1, '@uploads', {}, 260, -480], [3, '@breaks', OFF, 140]]); sc.play('s2', OFF, [[3, '@breaks', ON, 220, -140], [4, '@tries', OFF, 140, -340]]); sc.play('s3', OFF, [[4, '@tries', ON, 200, -480]]);
  sc.play('z1', OFF, [[1, '@uploads', ON, 200, -480], [3, '@breaks', OFF, 200]]); sc.play('z1b', {}, [[1, '@uploads', { x: 50 }, 1900, -700], [2, '@slow', { x: 121 }, 3200]]); sc.play('z2', OFF, [[3, '@breaks', ON, 200], [4, '@tries', OFF, 200, -340]]);
  sc.play('z3', OFF, [[4, '@tries', ON, 200, -340]]); sc.play('z3b', {}, [[4, '@tries', { x: 121 }, 3300, -600]]);
  // a piece goes along the belt, falls into the chute (ms: 460 + 260), and then its drawer is full. back = it lies on the belt again
  var fall = function (i, b, w, lead) { return [[b, w, { x: 7 - XB(i) }, 460, lead], [b, w, { y: 112 }, 260, lead - 460], [b, w, { o: 0 }, 20, lead - 720]]; }, back = function (i, b, w) { return [[b, w, { x: 0, y: 0 }, 20, 0], [b, w, { o: 1 }, 240, -60 - i * 60]]; }, IN = { s: .97, o: 0 }, FULL = { s: 1, o: 1 };
  [0, 1, 2, 3].forEach(function (i) {
    sc.play('p' + i, {}, (i < 2 ? fall(i, 2, '@read', -i * 800).concat(back(i, 4, '@tries'), fall(i, 4, '@first', 420 - i * 520), back(i, 5, '@saves')) : []).concat(fall(i, 5, '@worker', -200 - i * 380)));
    sc.play('g' + i, IN, [[5, '@worker', FULL, 220, -900 - i * 380]]);
    if (i > 1) return sc.fade('l' + i, 0, [[3, '@lost', 1, 300, 200 - (i - 2) * 200], [4, '@tries', 0, 200]]);
    sc.play('b' + i, IN, [[2, '@read', FULL, 220, -700 - i * 800], [5, '@saves', { o: 0 }, 160]]); sc.play('d' + i, IN, [[4, '@first', FULL, 220, -280 - i * 520], [5, '@saves', { o: 0 }, 160]]);
  });
  sc.play('m0', {}, [[3, '@breaks', { o: 0 }, 140]]); sc.play('m1', { o: 0 }, [[3, '@breaks', { o: 1 }, 260, -150], [4, '@tries', { o: 0 }, 140]]); sc.play('m2', { o: 0 }, [[4, '@tries', { o: 1 }, 260, -150], [5, '@queue', { o: 0 }, 140]]);
  sc.play('m3', { o: 0 }, [[5, '@queue', { o: 1 }, 260, -150], [5, '@worker', { o: 0 }, 140]]); sc.play('m4', { o: 0 }, [[5, '@worker', { o: 1 }, 260, -150]]);
  sc.play('h0', {}, [[3, '@lost', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[3, '@lost', { o: 1 }, 260, -170], [4, '@first', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[4, '@first', { o: 1 }, 260, -170], [5, '@queue', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[5, '@queue', { o: 1 }, 260, -170]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['A queue'], ['Save a job, answer at once,', 'and do the slow part later'], { on: 5, wait: '@queue+300' }, '@saves', 104) + t.promise(92, 400, [['Who gets a job', '@who'], ['What a crash does', '@crash'], ['Where a broken file goes', '@broken']], 6) };
  };
})();

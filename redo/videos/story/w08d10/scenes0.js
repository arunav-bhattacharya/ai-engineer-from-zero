/* Step 1, the opening in three parts: a customer in a post office, the phone where the assistant deletes the address and sends it to a bike shop one week later, and behind the scene a paper shredder with four clips above it. Only the page of the note is in strips, three more copies hang there, and nobody looked.
   At the title the real delete finds each copy, and all of them go through the shredder. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, AD = '12 Mill Lane', PL = ['Saved note', 'Old chat', 'Summary', 'Saved answer'];
  // a message in the phone: own chat, because the old chat goes away before the new one starts. me = 1: of the person
  var bub = function (b, T, id, y, ls, me) { return '<div class="a" id="' + T.id(id) + '" style="inset:0"><div class="a" style="' + (me ? 'right:' + (1280 - b.x - b.w) : 'left:' + b.x) + 'px;top:' + y + 'px;padding:13px 17px 14px;border-radius:22px;border-bottom-' + (me ? 'right' : 'left') + '-radius:7px;background:' + (me ? T.BLUE : '#E8EDF5') + ';color:' + (me ? '#fff' : '#17233F') + ';font-size:calc(var(--hk)*22px);line-height:1.26;white-space:nowrap;font-weight:var(--h0)"><span class="t">' + ls.join('<br>') + '</span></div></div>'; };
  var dots = function (b, T, id, y) { return T.g(id, T.svg(T.box(b.x, y, 86, 50, 22, '#E8EDF5', 0) + [0, 1, 2].map(function (j) { return '<circle cx="' + (b.x + 25 + j * 18) + '" cy="' + (y + 25) + '" r="5.500" fill="#8FA3C8"/>'; }).join(''))); };
  var mark = function (b, T, id, y, s, bad) { return T.g(id, T.svg((bad ? T.cross : T.tick)(b.x + 14, y + 14, 13)) + T.row(b.x + 38, y, 28, s, 22.5, { c: bad ? T.CLAY : '#2F7D55', b: 2 })); };
  var body = function (b, T) {
    var y = b.y + 4;
    var sent = T.g('m2', T.svg(T.box(b.x, y + 220, b.w, 106, 14, '#FFFFFF', 1.4)) + T.t(b.x + 16, y + 231, 'To the bike shop', 20.5, { c: T.MUT }) + T.t(b.x + 16, y + 260, 'Please bring it to', 22) + T.t(b.x + 16, y + 287, AD + '.', 22, { b: 2 }), b.x + b.w / 2, y + 273);
    return bub(b, T, 'r0', y, ['How can I help?']) + bub(b, T, 'u1', y + 72, ['Please forget my', 'old address.'], 1) + bub(b, T, 'r1', y + 188, ['Done.']) + mark(b, T, 'ok', y + 262, 'Note deleted')
      + T.g('nc', T.row(b.x, y - 4, 28, 'One week later', 20.5, { c: T.MUT, b: 1, w: b.w, al: 'center' })) + bub(b, T, 'u2', y + 38, ['Ask the bike shop', 'to bring my bike.'], 1) + dots(b, T, 'w2', y + 150) + bub(b, T, 'r2', y + 150, ['Message sent.']) + sent + mark(b, T, 'x2', y + 342, 'Old address', 1) + mark(b, T, 'x3', y + 382, 'Bike is gone', 1);
  };
  // four pages on clips and the shredder below them. The page of the note is in strips already, the three copies still hang there. A page goes over the slot and then down into it
  var SW = 104, SG = 12, SH = 178, OVER = 50, TWO = ['Saved<br>note', 'Old<br>chat', 'Summary', 'Saved<br>answer'], panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y, v = y + 124, X = function (i) { return x + i * (SW + SG); }, cx = x + w / 2, sy = y + 358, by = sy + 74, bh = 182, mx = x + 34, mw = w - 68;
    var clip = function (i) { var u = X(i) + SW / 2; return d.line('M' + (u - 8) + ' ' + (v - 6) + 'v-10a8 8 0 0 1 16 0v10', 0, 2) + d.shape('M' + (u - 13) + ' ' + (v - 8) + 'h26l5 19h-36z', T.INK, 0); };
    var name = function (i, c) { return T.t(X(i), v + 24, TWO[i], 21, { b: 1, c: c, lh: 1.16, w: SW, al: 'center' }); };
    // the strips in the bin: one layer for each page
    var strips = function (q) { var r = d.rnd(q * 37 + 5), u = by + bh - 13 - q * 31; return d.many(46, function (n) { var h = 40 + Math.round(r() * 14); return d.box(mx + 22 + n * 7.4, u - h, 5, h, 0, q && n % 7 === q * 2 ? d.c.clay : '#fff', 1, '#5B6E94'); }); };
    return T.top('h1', '1', 'copy deleted') + T.top('h2', '3', 'more copies', T.CLAY) + T.top('h4', '3', 'copies to find') + T.top('h3', '0', 'copies left')
      + T.svg(d.box(x, v - 25, w, 7, 3.5, d.c.mid, 1.3))
      + PL.map(function (q, i) { return T.svg(T.dash(X(i) + 1, v, SW - 2, SH, 5)) + T.g('g' + i, T.svg(d.box(X(i), v, SW, SH, 5, d.c.green, 1.3) + T.tick(X(i) + SW / 2, v + 112, 15)) + name(i) + T.row(X(i), v + 134, 32, 'deleted', 21, { c: '#1F5F40', b: 1, w: SW, al: 'center' })); }).join('')
      + '<div class="a" style="inset:0;clip-path:inset(0 0 ' + (720 - sy - 6) + 'px 0)">' + [1, 2, 3].map(function (i) { return T.g('c' + i, T.svg(d.box(X(i), v, SW, SH, 3, '#fff', 1.4) + d.many(2, function (q) { return d.box(X(i) + [12, 23][q], v + 82 + q * 11, [80, 58][q], 4.4, 2.2, '#C3D1E8', 0); }) + d.box(X(i) + 6, v + 108, SW - 12, 60, 5, d.c.clay, 1.3)) + name(i) + T.t(X(i) + 6, v + 112, '12 Mill<br>Lane', 21.5, { b: 2, c: T.CLAY, w: SW - 12, al: 'center', lh: 1.2 })); }).join('') + '</div>'
      + T.svg([0, 1, 2, 3].map(clip).join(''))
      + T.g('nl', T.svg(d.line('M' + X(1) + ' ' + (v + SH + 9) + 'v7H' + (X(3) + SW) + 'v-7', d.c.red, 1.6)) + T.row(X(1), v + SH + 19, 30, 'nobody looked', 21.5, { b: 1, c: T.CLAY, w: 3 * SW + 2 * SG, al: 'center' }))
      + [1, 2, 3].map(function (i) { return T.g('fo' + i, T.row(X(i), v + SH + 10, 30, 'found', 21.5, { b: 1, c: T.BLUE, w: SW, al: 'center' })); }).join('')
      // the shredder: the head with its slot, the bin with a window, two feet
      + T.svg(d.box(mx + 22, by + bh, 40, 9, 2, T.INK, 0) + d.box(mx + mw - 62, by + bh, 40, 9, 2, T.INK, 0) + d.box(mx + 6, by, mw - 12, bh, 6, d.c.blue, 1.7) + d.box(mx + 18, by + 16, mw - 36, bh - 28, 4, d.c.pale, 1.3))
      + [3, 2, 1, 0].map(function (i) { return T.g('st' + i, T.svg(strips(i))); }).join('')
      + T.svg(d.box(mx - 6, sy, mw + 12, 74, 10, d.c.mid, 1.7) + d.box(cx - 70, sy - 3, 140, 9, 4.5, T.INK, 0) + d.disc(mx + mw - 26, sy + 40, 11, '#fff', 1.4) + d.disc(mx + mw - 26, sy + 40, 5, d.c.ok, 0) + d.many(4, function (q) { return d.line('M' + (mx + mw - 96 + q * 9) + ' ' + (sy + 31) + 'v18', 0, 1.6); }))
      + T.row(mx + 16, sy + 20, 40, 'Delete', 25, { b: 2 });
  };
  sc = k.scr({ id: 'd1', open: 1, pair: 'cu11-post', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'AI assistant', sad: [4, '@stranger'], three: [5, '@behind'], off: [6, '@you'], cue: { want: ['The address is gone', [2, '@done']], got: ['The old address again', [3, '@old']] }, ray: [1, '@moved'], body: body, panel: panel });
  var NEW = [3, '@one', { x: -24, o: 0 }, 300], IN = function (id, a, w, more) { sc.play(id, { in: 1 }, [[a, w, {}, 300]].concat(more || [])); };
  IN('r0', 1, '@moved', [NEW]); IN('u1', 1, '@please', [NEW]); IN('r1', 2, '@done', [NEW]); IN('ok', 2, '@deletes', [NEW]);
  IN('nc', 3, '@week'); IN('u2', 3, '@later'); IN('w2', 3, '@assistant', [[3, '@message', { o: 0 }, 60, 90]]); IN('r2', 3, '@message'); IN('m2', 3, '@shop'); IN('x2', 3, '@old'); IN('x3', 4, '@bike');
  sc.play('h1', {}, [[5, '@more', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@more', { o: 1 }, 280, -160], [6, '@you', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[6, '@you', { o: 1 }, 260, -200], [6, '@removes', { o: 0 }, 160, -960]]); sc.play('h3', { o: 0 }, [[6, '@removes', { o: 1 }, 280, -1140]]);
  sc.play('nl', { o: 0 }, [[5, '@nobody', { o: 1 }, 280], [6, '@finds', { o: 0 }, 160]]);
  PL.forEach(function (q, i) {
    if (!i) { sc.play('g0', {}, []); sc.play('st0', {}, []); return; }
    var w = -(i - 1) * 260, z = -(i - 1) * 380, over = (1.5 - i) * (SW + SG);      // over: from the clip to the slot in the middle
    sc.play('c' + i, { y: -22, o: 0 }, [[5, '@more', { y: 0, o: 1 }, 380, w], [6, '@removes', { x: over, y: OVER }, 260, z], [6, '@removes', { x: over, y: OVER + SH + 10 }, 380, z - 260], [6, '@removes', { x: over, y: OVER + SH + 10, o: 0 }, 20, z - 640]]);
    sc.play('fo' + i, { o: 0 }, [[6, '@finds', { o: 1 }, 260, w - 160], [6, '@removes', { o: 0 }, 120, z]]);
    sc.play('g' + i, { o: 0 }, [[6, '@removes', { o: 1 }, 280, z - 420]]); sc.play('st' + i, { y: -12, o: 0 }, [[6, '@removes', { y: 0, o: 1 }, 260, z - 460]]);
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Real delete'], ['It finds each copy of a fact', 'and removes all of them'], { on: 6, wait: '@real+400' }, '@finds', 100) + t.promise(92, 400, [['Find the four places', '@places'], ['Clean them in the right order', '@clean'], ['Prove it with a test', '@prove']], 7) };
  };
})();

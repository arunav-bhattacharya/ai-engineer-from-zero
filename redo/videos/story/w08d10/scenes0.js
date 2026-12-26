/* Step 1, the opening in three parts: a customer in a post office, the phone where the assistant deletes the address and sends it to a bike shop one week later, and behind the scene the four places of the address. Only the note is gone, three more copies are there, and nobody looked.
   At the title the real delete finds each copy and removes all of them. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, AD = '12 Mill Lane', PL = ['Saved note', 'Old chat', 'Summary', 'Saved answer'], H = 124;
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
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, R = x + w;
    return T.top('h1', '1', 'copy deleted') + T.top('h2', '3', 'more copies', T.CLAY) + T.top('h3', '0', 'copies left') + PL.map(function (q, i) {
      var y = 166 + i * H, h = H - 10, ib = T.box(x + 14, y + 50, w - 28, 50, 10, '#FFFFFF', 1.4, '#8FA3C8').replace('stroke-linejoin', 'stroke-dasharray="7 6" stroke-linejoin'), right = function (id, s, c) { return T.g(id + i, T.row(R - 188, y + 8, 38, s, 21, { w: 170, al: 'right', c: c, b: 1 })); };
      return T.svg(T.box(x, y, w, h, 13, '#F3F6FB', 1.2)) + T.g('g' + i, T.svg(T.box(x, y, w, h, 13, '#CFE8DF', 1.2))) + T.row(x + 18, y + 8, 38, q, 23, { b: 1 }) + T.svg(ib) + T.g('d' + i, T.svg(T.tick(x + 38, y + 75, 13)) + T.row(x + 62, y + 50, 50, 'deleted', 23, { c: '#2F7D55', b: 1 }))
        + (i ? T.bar('c' + i, x + 14, y + 50, w - 28, 50, AD, { fill: '#F6D5CB', z: 24, b: 1, c: T.CLAY }) + right('n', 'nobody looked', T.CLAY) + right('fo', 'found', T.BLUE) : '');
    }).join('');
  };
  sc = k.scr({ id: 'd1', pair: 'cu11-post', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'AI assistant', sad: [4, '@stranger'], three: [5, '@behind'], off: [6, '@you'], ray: [1, '@moved'], body: body, panel: panel });
  var NEW = [3, '@one', { x: -24, o: 0 }, 300], IN = function (id, a, w, more) { sc.play(id, { in: 1 }, [[a, w, {}, 300]].concat(more || [])); };
  IN('r0', 1, '@moved', [NEW]); IN('u1', 1, '@please', [NEW]); IN('r1', 2, '@done', [NEW]); IN('ok', 2, '@deletes', [NEW]);
  IN('nc', 3, '@week'); IN('u2', 3, '@later'); IN('w2', 3, '@assistant', [[3, '@message', { o: 0 }, 60, 90]]); IN('r2', 3, '@message'); IN('m2', 3, '@shop'); IN('x2', 3, '@old'); IN('x3', 4, '@bike');
  sc.play('h1', {}, [[5, '@more', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@more', { o: 1 }, 280, -160], [6, '@removes', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@removes', { o: 1 }, 280, -500]]);
  PL.forEach(function (q, i) {
    if (!i) { sc.fade('g0', 1, []); sc.play('d0', {}, []); return; }
    var w = -(i - 1) * 260; sc.play('c' + i, { x: -26, o: 0 }, [[5, '@more', { x: 0, o: 1 }, 380, w], [6, '@removes', { x: 26, o: 0 }, 340, w]]);
    sc.play('n' + i, { o: 0 }, [[5, '@nobody', { o: 1 }, 280, w / 2], [6, '@finds', { o: 0 }, 160, w]]); sc.play('fo' + i, { o: 0 }, [[6, '@finds', { o: 1 }, 260, w - 160], [6, '@removes', { o: 0 }, 160, w]]);
    sc.fade('g' + i, 0, [[6, '@removes', 1, 320, w - 200]]); sc.play('d' + i, { o: 0 }, [[6, '@removes', { o: 1 }, 280, w - 340]]);
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Real delete'], ['It finds each copy of a fact', 'and removes all of them'], { on: 6, wait: '@real' }, '@finds', 100) + t.promise(92, 400, [['Find the four places', '@places'], ['Clean them in the right order', '@clean'], ['Prove it with a test', '@prove']], 7) };
  };
})();

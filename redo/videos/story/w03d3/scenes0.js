/* Step 1, the opening in three parts: a customer in a workshop, the phone with a chat that stays empty, and behind the scene the server as a tank with a tap over the phone, a bucket. The words were ready at once, but the tap keeps them in the server.
   At the end the tap opens and the words go down one by one. Then the pipe breaks, and the last one is missing. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  k.SIGN.browser = '<rect x="-9" y="-8" width="18" height="16" rx="3" fill="#DCE5F4" stroke="#2C4273" stroke-width="1.6"/><path d="M-9,-3 H9 M-6,-5.500 h.1 M-3,-5.500 h.1" stroke="#2C4273" stroke-width="1.6" stroke-linecap="round"/>';      // the sign of a browser, for the steps 10, 11 and 18
  // A 3D diagram in a later step: solid blocks and glass boxes that come in at their words. items: { k, t, w, h, c, p: its place, b: the sentence, at: ms, way: 'drop' | 'side' | [x, y] = where it comes from,
  // hop: [[sentence, ms], ...], off: [sentence, ms, x, y] = where it goes }. A glass box has glass: 1. all(n, more) gives the entries of `go`
  k.blocks = function (id, items, on, cam) {
    var v = k.studio, gone = { x: 0, y: 0, o: 0 }, E = function (p, q) { return Object.assign({}, p, q); };
    items.forEach(function (i) { i.p = E({ rx: -13, ry: -8 }, i.p); });
    var s = v.scene(items.map(function (i) { return i.glass ? v.glass(id + i.k, i.w, i.h, '', { d: i.d || 66, r: 22, e: 7, step: 4 }) : v.solid(id + i.k, i.t, i.w, i.h, i.c, { fs: i.fs || 22, d: i.d || 36, r: i.r }); }).join(''), on || { on: 0 }, id + 'c', cam || [2600, '50% 40%']);
    function rest(n) { items.forEach(function (i) { v.move(id + i.k, false, [[0, n < i.b || i.off && n >= i.off[0] ? gone : i.p]]); }); }
    function play(n, mv) {
      rest(n); if (!mv) return;
      items.forEach(function (i) {
        var p = i.p, a = Math.max(0, i.at || 0), q;
        if (i.b === n && n) { q = i.way === 'drop' || !i.way ? v.drop(p, a, 620, i.up || 90) : i.way === 'side' ? v.slide(p, a, 620, i.dx || 200) : [[0, E(p, { x: i.way[0], y: i.way[1], o: 0 })], [a, E(p, { x: i.way[0], y: i.way[1], z: 40, o: 0 }), v.IO], [a + 200, E(p, { x: i.way[0] + (p.x - i.way[0]) * .25, y: i.way[1] + (p.y - i.way[1]) * .25, z: 60 }), v.IO], [a + 800, p]]; v.move(id + i.k, true, q); }
        if (i.off && i.off[0] === n) { q = E(p, { x: i.off[2], y: i.off[3], s: .0005 });  /* by its size: an opacity makes the block flat from the start */ v.move(id + i.k, true, [[0, p], [i.off[1], p, v.IO], [i.off[1] + 620, q]]); }
        (i.hop || []).forEach(function (h) { if (h[0] === n) v.move(id + i.k, true, [[0, p], [h[1], p, v.IO], [h[1] + 240, E(p, { y: p.y - 9, z: (p.z || 0) + 44 }), v.IO], [h[1] + 620, p]]); });
      });
    }
    return { s: s, all: function (n, more) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (mv) { play(i, mv); if (more && more[i]) more[i](mv); }; })(i); return go; } };
  };
  // ---- the opening
  var sc, WORDS = ['Clear the room', 'Cover the floor', 'Mask the trim', 'Final cleanup', 'Open the windows'];
  // a tank with a tap over a bucket: the words lie in the tank until the tap opens, and then each one goes down as a drop. Later the pipe breaks below the tap. All places from the upper edge of the panel
  var RH = 32, ROW = 36, TANK = 94, TAP = 350, PAIL = 414, up = function (i) { return TANK + 32 + i * ROW; }, FALL = PAIL + 34 - TANK - 32;
  var panel = function (B, T) {
    var d = T.d, y = B.y, W = 344, x = B.x + (B.w - W) / 2, cx = x + W / 2, pw = 46, lab = function (v, s) { return T.row(x, v, 30, s, 22, { b: 2, w: W, al: 'center' }); };
    var piece = function (id, v, c) { return T.svg(d.box(x + 22, v, W - 44, RH, 16, c, 1.2)); }, say = function (id, s, c) { return T.g(id, T.t(cx + 50, y + TAP - 24, s, 21.5, { b: 1, c: c, lh: 1.26 })); };
    return T.top('h1', '', 'Ready, but kept back') + T.top('h2', '', 'Each piece goes at once') + T.top('h3', '', 'Half an answer') + T.top('h4', '', 'A complete answer')
      // the backs: the tank with its scale, the bucket
      + T.svg(d.box(x, y + TANK, W, 216, 8, '#EAF1FB', 0) + d.shape('M' + (x + 4) + ' ' + (y + PAIL) + 'V' + (y + 622) + 'q0 8 8 8H' + (x + W - 12) + 'q8 0 8-8V' + (y + PAIL) + 'Z', '#F4F7FC', 0))
      + T.g('lost', T.svg(T.dash(x + 23, y + up(4) + FALL + 1, W - 46, RH - 2, 15, '#B24A31')) + T.row(x, y + up(4) + FALL, RH, 'missing', 21.5, { c: T.CLAY, b: 1, w: W, al: 'center' }))
      + WORDS.map(function (q, i) { var v = y + up(i), lay = function (id, c) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + piece('', v, c) + '</div>'; }; return T.g('w' + i, piece('', v, '#C6D9F6') + lay('c' + i, i < 4 ? '#CFE8DF' : '#F6D5CB') + (i < 4 ? '' : lay('ok', '#CFE8DF')) + T.row(x, v, RH, q, 22, { w: W, al: 'center' }), cx, v + RH / 2); }).join('')
      // the pipe, whole and broken, then the tap with its lever
      + T.g('pk', T.svg(d.pipe(cx, y + TAP, y + PAIL - 2, { w: pw }))) + T.g('pb', T.svg(d.pipe(cx, y + TAP - 10, y + TAP + 46, { w: pw, broken: 'bot', fill: d.c.clay })))
      + T.svg(d.pipe(cx, y + TANK + 214, y + TAP, { w: pw }) + d.disc(cx, y + TAP, 28, d.c.mid, 1.7) + d.disc(cx, y + TAP, 20, '#fff', 1.2)) + T.g('gate', T.svg(d.box(cx - 38, y + TAP - 7, 47, 14, 7, T.BLUE, 1.4) + d.disc(cx, y + TAP, 6, '#fff', 1.2)), cx, y + TAP)
      // the fronts: walls, rims and handles
      + T.svg(d.box(x, y + TANK, W, 216, 8, 'none', 1.8) + d.box(x - 8, y + TANK - 6, W + 16, 10, 3, d.c.mid, 1.4) + d.box(x - 8, y + TANK + 210, W + 16, 10, 3, d.c.mid, 1.4) + d.ruler(x + W + 1, y + TANK + 34, 162, { up: 1 })
        + d.line('M' + (x + 4) + ' ' + (y + PAIL) + 'V' + (y + 622) + 'q0 8 8 8H' + (x + W - 12) + 'q8 0 8-8V' + (y + PAIL), 0, 1.8) + d.box(x - 6, y + PAIL - 6, W + 12, 11, 5, d.c.mid, 1.4) + d.many(2, function (q) { var u = q ? x + W - 4 : x + 4, e = q ? 1 : -1; return d.disc(u + e * 9, y + PAIL + 26, 6, '#fff', 1.4) + d.line('M' + (u + e * 9) + ' ' + (y + PAIL + 32) + 'v92q0 14 ' + -e * 9 + ' 14', 0, 2); }))
      + lab(y + TANK + 4, 'Your server') + lab(y + PAIL + 5, 'The phone')
      + say('kept', 'Empty for<br>6 seconds', T.CLAY) + say('fast', 'First words<br>at once', '#1F5F40') + say('line', 'The line breaks,<br>no error', T.CLAY) + say('mark', 'The end mark<br>came', '#1F5F40');
  };
  var opt = { id: 'f1', open: 1, pair: 'cu4-workshop', clean: 1, tag: 'Customer', app: 'Paint shop', sad: [3, '@thinks'], three: [4, '@model'], off: [5, '@streaming'], cue: { want: ['First words at once', [4, '@first']], got: ['6 seconds of nothing', [2, '@empty']] }, panel: panel,
    chat: [{ me: ['How do I paint', 'the baby’s room?'], on: [1, '@question'] }, { from: 'Paint shop', it: ['...'], think: [1, '@nothing'], on: [9, '@never'] }, { bad: '6 seconds', on: [2, '@six'] }, { me: ['Is it broken?'], on: [3, '@broken'] }, { bad: 'Chat closed', on: [3, '@away'] }] };
  opt.shrink = opt.three; sc = k.scr(opt);      // the phone gets small when the panel comes: its line '...' never comes, so the engine must not look for its moment
  WORDS.forEach(function (q, i) {
    var to = 324 - up(i) - RH / 2, go = function (b, w, l) { return [[b, w, { y: to, s: .16 }, 240, l], [b, w, { y: to + 74, s: .16 }, 180, l - 240], [b, w, { y: FALL, s: 1 }, 220, l - 420]]; };
    sc.play('w' + i, { in: 1 }, [[4, '@first', {}, 320, -i * 240]].concat(i < 4 ? go(5, '@each', -i * 480) : go(7, '@complete', 500)));
    sc.fade('c' + i, 0, i < 4 ? [[5, '@each', 1, 260, -i * 480 - 420]] : [[6, '@break', 1], [7, '@complete', 0, 200, 600]]);
  });
  sc.fade('ok', 0, [[7, '@complete', 1, 260, 100]]);
  sc.play('gate', { x: 0, rz: 0 }, [[5, '@app', { x: 0, rz: -90 }, 420]]); sc.play('pk', {}, [[6, '@break', { o: 0 }, 60], [7, '@complete', { o: 1 }, 200, 460]]); sc.play('pb', { o: 0 }, [[6, '@break', { o: 1 }, 120], [7, '@complete', { o: 0 }, 60, 260]]); sc.play('lost', { o: 0 }, [[6, '@half', { o: 1 }], [7, '@complete', { o: 0 }, 200, 400]]);
  sc.play('kept', { in: 1 }, [[4, '@kept', {}], [5, '@app', { o: 0 }, 200]]); sc.play('fast', { in: 1 }, [[5, '@shows', {}], [6, '@break', { o: 0 }, 180, 60]]);
  sc.play('line', { in: 1 }, [[6, '@break', {}, 320, -180], [7, '@complete', { o: 0 }, 180, 300]]); sc.play('mark', { in: 1 }, [[7, '@complete', {}, 320, 60]]);
  sc.play('h1', {}, [[5, '@app', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[5, '@app', { o: 1 }, 260, -200], [6, '@half', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[6, '@half', { o: 1 }, 260, -200], [7, '@complete', { o: 0 }, 180, 300]]); sc.play('h4', { o: 0 }, [[7, '@complete', { o: 1 }, 260, 60]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Streaming'], ['Each piece of the answer,', 'as soon as it is ready'], { on: 5, wait: '@streaming+650' }, '@shows', 104) + t.promise(92, 400, [['Turn a stream on', '@turn'], ['Find what holds it back', '@find'], ['Check for the end', '@check']], 7) };
  };
})();

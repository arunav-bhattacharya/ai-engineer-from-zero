/* Step 1, the opening in three parts: Zoe at night, the window with her app, and behind the scene the plan of a building, seen from above: the four parts of her project are four rooms with doors between them. One room fails, the others wait, and the manager gets no answer.
   At the title a smaller plan takes its place, the scope: three rooms, and below it an empty place for what the project does not do. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, sc;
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
  var PART = [['5 AI agents', '@five'], ['Many servers', '@servers'], ['A voice', '@voice'], ['A web page', '@web']], JOB = [['Answer a question', 'from the help pages'], ['Look up a bill', 'and show the amount'], ['Prepare a payment', 'the user says yes'], ['Not in the project', 'Voice, more agents']];
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, q = y + 112;
    return T.svg(T.dash(x, y, w, 92, 13)) + T.g('ws', T.svg(PART.map(function (_, i) { return T.dash(x, q + i * 62, w, 52, 11); }).join('')) + PART.map(function (_, i) { return T.g('wn' + i, T.row(x + 18, q + i * 62, 52, 'Part ' + (i + 1), 23, { c: T.MUT })); }).join('')) + T.g('goal', T.svg(T.box(x, y, w, 92, 13, '#E8EFFA', 1.2)) + T.t(x + 18, y + 13, 'My goal', 21, { c: T.MUT }) + T.t(x + 18, y + 42, 'A job as an AI engineer', 23, { b: 2 }))
      + PART.map(function (_, i) { return T.g('w' + i, T.svg(T.box(x, q + i * 62, w, 52, 11, '#F3F6FB', 1.2) + T.tick(x + w - 28, q + i * 62 + 26, 11)) + T.row(x + 18, q + i * 62, 52, 'Part ' + (i + 1), 23)); }).join('')
      + T.g('mg', T.t(x + 2, q, 'Manager', 21, { c: T.MUT }) + T.svg(T.box(x + 70, q + 30, w - 70, 92, 20, T.BLUE, 0)) + T.t(x + 90, q + 44, 'When is my<br>bill due?', 25, { c: '#fff', lh: 1.26 }), x + w, q + 122)
      + T.g('no', T.svg(T.cross(x + 14, q + 162, 13)) + T.row(x + 38, q + 144, 36, 'No answer', 24, { b: 2, c: T.CLAY }))
      + T.g('zero', T.svg(T.box(x, q + 206, w, 104, 13, '#F6D5CB', 1.2)) + T.t(x + 18, q + 216, '<span style="font-size:calc(var(--hk)*46px);font-weight:var(--h2);color:' + T.CLAY + '">0</span>&nbsp; answers', 24) + T.t(x + 18, q + 272, 'after weeks of work', 22, { c: T.MUT }));
  };
  var panel = function (B, T) {
    var d = T.d, X = B.x, Y = B.y + 90, W = 10, w2 = 180, h2 = 276, RX = [0, 170, 170, 0], RY = [0, 0, 266, 266], NAME = ['5 AI agents', 'Many servers', 'A voice', 'A web page'];
    // what stands in the rooms, in its own 132 x 78 field: five desks, racks of servers, a voice, a page
    var IN = [function (x, y) { return d.many(5, function (q) { var a = x + (q % 3) * 48 + (q > 2 ? 24 : 0), v = y + (q > 2 ? 46 : 0); return T.box(a, v, 36, 18, 2, d.c.mid, 1.2) + d.disc(a + 18, v + 26, 6, '#fff', 1.2); }); },
      function (x, y) { return d.many(10, function (q) { return T.box(x + (q % 5) * 27, y + (q > 4 ? 42 : 0), 21, 34, 2, d.c.mid, 1.2) + d.line('M' + (x + 4 + (q % 5) * 27) + ' ' + (y + 11 + (q > 4 ? 42 : 0)) + 'h13m-13 6h13m-13 6h13', 0, 1); }); },
      function (x, y) { return d.many(13, function (q) { var h = [14, 30, 52, 24, 66, 40, 74, 34, 58, 22, 46, 28, 12][q]; return T.box(x + q * 10.4, y + 38 - h / 2, 5, h, 2.5, T.BLUE, 0); }); },
      function (x, y) { return T.box(x, y, 124, 76, 4, '#fff', 1.4) + d.line('M' + x + ' ' + (y + 17) + 'h124', 0, 1.2) + d.many(3, function (q) { return d.disc(x + 9 + q * 9, y + 8.5, 2.4, d.c.mid, 1); }) + T.box(x + 10, y + 27, 38, 38, 2, d.c.mid, 1.1) + d.text(x + 58, y + 30, 54, 4, 10, 3); }];
    // a window in an outer wall; a door in an inner wall, with its open leaf and the way through it
    var win = function (x, y, l, up) { return up ? T.box(x, y, W, l, 0, '#fff', 1.2) + d.line('M' + (x + W / 2) + ' ' + y + 'v' + l, 0, 1) : T.box(x, y, l, W, 0, '#fff', 1.2) + d.line('M' + x + ' ' + (y + W / 2) + 'h' + l, 0, 1); };
    var room = function (id, i, floor, st, sign) { var x = X + RX[i], y = Y + RY[i], r = i === 1 || i === 2; return T.g(id + i, T.svg(T.box(x, y, w2, h2, 0, d.c.mid, 1.6) + T.box(x + W, y + W, w2 - 2 * W, h2 - 2 * W, 0, floor, 1.4) + (i < 2 ? win(x + 54, y, 72) : win(x + 54, y + h2 - W, 72)) + win(r ? x + w2 - W : x, y + (i < 2 ? 108 : 98), 62, 1) + IN[i](x + 24, y + 108) + (sign ? T.cross(x + 34, y + 73, 11) : '')) + T.row(x + 22, y + 22, 32, NAME[i], 22.5, { b: 2, c: sign ? T.CLAY : '' }) + (st ? T.row(x + (sign ? 53 : 22), y + 56, 32, st, 22, { c: sign ? T.CLAY : T.MUT, b: sign ? 1 : 0 }) : '')); };
    var doors = T.box(X + 169, Y + 210, 12, 42, 0, '#fff', 0) + d.line('M' + (X + 169) + ' ' + (Y + 210) + 'h12m-12 42h12m0 0h28', 0, 1.5) + d.arrow(X + 155, Y + 231, X + 197, Y + 231, T.BLUE, 3)
      + T.box(X + 286, Y + 265, 42, 12, 0, '#fff', 0) + d.line('M' + (X + 286) + ' ' + (Y + 265) + 'v12m42-12v12m0 0v28', 0, 1.5) + d.arrow(X + 307, Y + 251, X + 307, Y + 293, T.BLUE, 3)
      + T.box(X + 169, Y + 476, 12, 42, 0, '#fff', 0) + d.line('M' + (X + 169) + ' ' + (Y + 476) + 'h12m-12 42h12m-12 0h-28', 0, 1.5) + d.arrow(X + 197, Y + 497, X + 155, Y + 497, T.BLUE, 3);
    // the smaller plan: three rooms
    var SH = 126, job = function (i) { var y = Y + i * SH; return T.g('j' + i, T.svg(T.box(X, y, 350, SH + W, 0, d.c.mid, 1.6) + T.box(X + W, y + W, 330, SH - W, 0, '#CFE8DF', 1.4) + win(X, y + 38, 58, 1) + (i ? T.box(X + 288, y - 1, 44, 12, 0, '#fff', 0) + d.line('M' + (X + 288) + ' ' + (y - 1) + 'v12m44-12v12m0 0v30', 0, 1.5) : win(X + 196, y, 90)) + T.tick(X + 40, y + 44, 13)) + T.t(X + 64, y + 27, JOB[i][0], 26, { b: 2 }) + T.t(X + 64, y + 68, JOB[i][1], 22, { c: T.MUT })); };
    return T.top('h0', '', 'My project') + T.top('h1', '', 'A big plan') + T.top('h2', '', 'One part fails', T.CLAY) + T.top('h4', '', 'One part fails') + T.top('h3', '', 'The scope: 3 jobs')
      + T.g('lot', T.svg(T.dash(X, Y, 350, 542, 2))) + PART.map(function (q, i) { return room('p', i, '#FFFFFF') + (i === 1 ? room('f', i, '#F6D5CB', 'Failed', 1) : room('xw', i, '#E9EDF4', 'Waits')); }).join('') + T.g('ln', T.svg(doors))
      + T.g('j3', T.svg(T.dash(X, Y + 414, 350, 128, 2)) + T.t(X + 64, Y + 440, JOB[3][0], 26, { b: 2 }) + T.t(X + 64, Y + 481, JOB[3][1], 22, { c: T.MUT })) + [0, 1, 2].map(job).join('');
  };
  sc = k.scr({ id: 'h1', open: 1, pair: 'zoe-night', clean: 1, title: 'My AI app', tag: 'Zoe, developer', sad: [4, '@fails'], three: [0], off: [6, '@scope'], cue: { want: ['One answer', [3, '@question']], got: ['No answer', [4, '@no']] }, ray: [1, '@job'], x: 500, wide: 338, panelWidth: 350, shift: { x: -88 }, big: { x: 0 }, fade: 540, end: { x: -60, y: 0, s: 1 }, body: body, panel: panel });
  sc.play('h0', {}, [[2, '@big', { o: 0 }, 180, 100]]); sc.play('goal', { in: 1 }, [[1, '@job', {}]]); sc.play('ws', {}, [[3, '@opens', { o: 0 }, 160]]);
  sc.play('h1', { o: 0 }, [[2, '@big', { o: 1 }, 260, -100], [4, '@fails', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@fails', { o: 1 }, 260, -100], [6, '@scope', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[6, '@scope', { o: 1 }, 160], [6, '@page', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[6, '@page', { o: 1 }, 260, -100]]);
  sc.play('lot', {}, [[6, '@does', { o: 0 }, 200]]); sc.play('ln', { o: 0 }, [[2, '@web', { o: 1 }, 300, -400], [6, '@page', { o: 0 }, 200]]);
  PART.forEach(function (q, i) {
    sc.play('p' + i, { in: 1 }, [[2, q[1], {}, 300, 60], i === 1 ? [4, '@fails', { o: 0 }, 160] : [4, '@waits', { o: 0 }, 160, -i * 80]]); sc.play((i === 1 ? 'f' : 'xw') + i, { o: 0 }, [i === 1 ? [4, '@fails', { o: 1 }, 260, -60] : [4, '@waits', { o: 1 }, 260, -60 - i * 80], [6, '@page', { o: 0 }, 180, -i * 60]]);
    sc.play('j' + i, { in: 1 }, [i < 3 ? [6, '@does', {}, 300, 200 - i * 260] : [6, '@not', {}, 300, -60]]);
    sc.play('wn' + i, {}, [[2, q[1], { o: 0 }, 100, -120]]); sc.play('w' + i, { in: 1 }, [[2, q[1], {}, 300, -200], [3, '@opens', { o: 0 }, 160, 100 + i * 20]]);
  });
  sc.play('mg', { s: .84, o: 0 }, [[3, '@question', { s: 1, o: 1 }, 320, 100]]); sc.play('no', { in: 1 }, [[4, '@no', {}]]); sc.play('zero', { in: 1 }, [[5, '@weeks', {}]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Scope'], ['One page: what it does,', 'and what it does not do'], { on: 6, wait: '@scope+300' }, '@page', 124) + t.promise(92, 412, [['Cut a plan to three jobs', '@cut'], ['Write a scope', '@write'], ['Check it with a script', '@check']], 7) };
  };
})();

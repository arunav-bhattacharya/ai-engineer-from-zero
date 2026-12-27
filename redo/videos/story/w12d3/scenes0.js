/* Step 1, the opening in three parts: Zoe in a meeting room, the terminal on her laptop, and behind the scene the five parts of her helper as the layers of a cake on its stand. Each layer is made alone. When they come together, the first message stops between part 1 and part 2.
   At the title only one thin slice stands there: it has all five layers, and the message runs through all of them.
 k.d3 draws the blocks of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, sc;
  // a solid piece: its front, its thickness d, and what is on the front (around its middle). c = front light, middle, dark, side, ink
  var blk = function (id, W, H, d, c, inner, r, at) {
    var i, s = '<div class="a d3"' + (id ? ' id="' + id + '"' : '') + ' style="left:' + -W / 2 + 'px;top:' + -H / 2 + 'px;width:' + W + 'px;height:' + H + 'px;' + (at ? 'transform:' + at + ';' : '') + '">', R = 'border-radius:' + (r || 20) + 'px;';
    for (i = d; i > 0; i -= d > 40 ? 4 : 2) s += '<div class="lay" style="' + R + 'background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="' + R + 'background:' + t.face(c) + ';box-shadow:inset 0 0 0 1.5px ' + (c === PALE || c === WHITE ? 'rgba(140,164,206,.6)' : 'rgba(255,255,255,.4)') + '"></div><div class="a d3" style="left:50%;top:50%">' + (inner || '') + '</div></div>';
  };
  var txt = function (x, y, z, s, c, wt, more) { return '<div class="a" style="left:' + (x - 250) + 'px;top:' + (y - z * .62) + 'px;width:500px;text-align:center;white-space:nowrap;line-height:1.24;font-size:' + z + 'px;font-weight:' + (wt || 700) + ';color:' + (c || '#1B2438') + ';' + (more || '') + '"><span class="t">' + s + '</span></div>'; };
  var disc = function (x, y, r, bg, inner) { return '<div class="a" style="left:' + (x - r) + 'px;top:' + (y - r) + 'px;width:' + 2 * r + 'px;height:' + 2 * r + 'px;border-radius:50%;background:' + bg + '"></div>' + (inner || ''); };
  var grp = function (id, s) { return '<div class="a d3" id="' + id + '" style="left:0;top:0;width:0;height:0">' + s + '</div>'; };
  var PALE = ['#EDF3FD', '#DEE9FA', '#CBDAF2', '#A5BCE2', '#1B2438'], WHITE = ['#FFFFFF', '#FBFCFF', '#F1F5FB', '#BCCAE1', '#1B2438'], HOT = t.KIND.hot, ME = t.KIND.me, NAVY = '#1B2438', SOFT = '#66728C';
  // tracks {id: {sentence: function () { return keys; }}}: a thing with no keys in a sentence stands where it stopped before. more[b](moving) comes after them
  var play = function (T, n, more) { var go = {}; for (var b = 0; b <= n; b++) (function (b) { go[b] = function (mv) {
    Object.keys(T).forEach(function (id) { if (T[id][b]) return t.move(id, mv, T[id][b]()); for (var c = b - 1; c >= 0 && !T[id][c]; c--); var q = c >= 0 ? T[id][c]() : [[0, { o: 0 }]]; t.move(id, false, [[0, q[q.length - 1][1]]]); });
    if (more && more[b]) more[b](mv); }; })(b); return go; };
  var P = function (p, o) { return Object.assign({}, p, o || {}); };
  // a block turns to another colour at `a` ms and only then goes its way (rest: keys from a + 250 on). Both keep their solid side, also while they wait
  var swap = function (id, id2, p, a, rest) { var q = Object.assign({}, p, { s: (p.s || 1) * 1.006 }), z = Object.assign({}, q, { o: 0 }); t.move(id, true, [[0, p], [a + 270, p], [a + 271, Object.assign({}, p, { s: .001 })]]); t.move(id2, true, [[0, z], [a, z], [a + 250, q, t.IO]].concat(rest)); };
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, PALE: PALE, WHITE: WHITE };
  var PT = ['Data', 'Router', 'Answers', 'Payments', 'Log'], AT = [[2, '@first', 100], [2, '@second', 100], [2, '@each', 200], [2, '@each', -100], [2, '@each', -400]], STEP = 72, GAP = 20, SX = 24, SW = 132;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, cmd = function (id, v, s) { return T.g(id, T.row(x, y + v, 36, '<span style="color:#7FB79B">$</span>&nbsp; ' + s, 23, { c: '#E3EAF6' })); };
    return cmd('c0', 0, 'My plan: 5 parts') + PT.map(function (q, i) { return T.g('v' + i, T.row(x + 36, y + 44 + i * 40, 36, q, 22.5, { c: '#8793A8' })) + T.g('u' + i, T.svg(T.tick(x + 14, y + 62 + i * 40, 10)) + T.row(x + 36, y + 44 + i * 40, 36, q, 22.5, { c: '#C5D0E3' }) + T.row(x + w - 100, y + 44 + i * 40, 36, 'works', 22, { c: '#8CCBA9', w: 100, al: 'right' })); }).join('')
      + cmd('c1', 256, 'Last step: connect') + cmd('c2', 298, 'First message') + T.g('er', T.svg(T.box(x, y + 342, w, 46, 9, '#4A2B2B', 0)) + T.row(x + 14, y + 342, 46, 'Stopped after part 1', 22.5, { c: '#F4B3A3', b: 1 }))
      + T.g('zero', T.t(x, y + 414, '<span style="font-size:calc(var(--hk)*46px);font-weight:var(--h2)">0</span>&nbsp; answers', 24, { c: '#E3EAF6' }) + T.t(x, y + 474, 'The demo is tomorrow', 22, { c: '#9FB0CC' }));
  };
  var panel = function (B, T) {
    var d = T.d, x = B.x + 6, w = B.w - 12, y = B.y + 208, mx = x + w - 88, bx = B.x + B.w / 2, Y = function (i) { return y + i * STEP; };
    // one layer: the sponge and the cream below it; the first one has the icing and the berries on top. X, W = the whole cake or the slice
    var layer = function (i, X, W, c, n) { var r = (W + 10) / n / 2; return T.box(X, Y(i), W, STEP, 2, c, 1.5) + (i < 4 ? T.box(X, Y(i) + STEP - 10, W, 10, 0, '#fff', 1.2) : '') + (i ? '' : d.many(W > 200 ? 7 : 3, function (q) { var m = W > 200 ? 7 : 3; return d.disc(X + W * (q + .5) / m, y - 19, 9, d.c.mid, 1.4) + d.line('M' + (X + W * (q + .5) / m - 3) + ' ' + (y - 23) + 'l6 0', 0, 1.2); }) + d.shape('M' + (X - 5) + ' ' + (y + 5) + 'V' + (y - 6) + 'q0 -6 6 -6H' + (X + W - 1) + 'q6 0 6 6V' + (y + 5) + d.many(n, function () { return 'a' + r + ' 10 0 0 1 ' + -2 * r + ' 0'; }) + 'Z', '#fff', 1.5)); };
    var name = function (i, X, c) { return T.row(X, Y(i) + (i ? 0 : 7), STEP - 10, PT[i], 25, { b: 2, c: c }); }, pill = function (id, c) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + T.svg(T.box(mx - 58, y - 78, 116, 38, 5, c, 1.3)) + '</div>'; };
    return T.top('h1', '5', 'parts, one by one') + T.top('h2', '', 'Stops after part 1', T.CLAY) + T.top('h4', '', 'Stops after part 1') + T.top('h3', '', 'Thin, but it runs')
      + T.svg(T.box(bx - 12, Y(5) + 10, 24, 34, 0, d.c.mid, 1.5) + T.box(bx - 62, Y(5) + 42, 124, 11, 5, d.c.mid, 1.5) + T.box(B.x + 1, Y(5), B.w - 2, 13, 6, d.c.mid, 1.6))
      + PT.map(function (q, i) { var v = Y(i) - (4 - i) * GAP; return T.g('n' + i, T.svg(T.dash(x, v + 2, w, STEP - 6, 3)) + T.row(x + 20, v, STEP, q, 25, { c: T.MUT })); }).join('')
      + PT.map(function (q, i) { return T.g('b' + i, T.svg(layer(i, x, w, '#C6D9F6', 11)) + name(i, x + 20)); }).reverse().join('')
      + T.g('r1', T.svg(layer(1, x, w, d.c.clay, 11) + d.line('M' + x + ' ' + Y(1) + 'h' + w, d.c.red, 5)) + name(1, x + 20, T.CLAY) + T.row(x + w - 180, Y(1), STEP - 10, 'another form', 22, { b: 1, c: T.CLAY, w: 162, al: 'right' }))
      + [2, 3, 4].map(function (i) { return T.g('x' + (i - 1), T.svg(T.cross(x + w / 2, Y(i) - 5, 14)), x + w / 2, Y(i) - 5); }).join('')
      + PT.map(function (q, i) { var X = x + SX; return T.g('t' + i, T.svg(T.box(X - 11, Y(i), 12, STEP, 0, '#fff', 1.4) + layer(i, X, SW, '#DCE6F6', 5)) + '<div class="a" id="' + T.id('tg' + i) + '" style="inset:0">' + T.svg(layer(i, X, SW, '#CFE8DF', 5) + T.tick(x + w - 22, Y(i) + 32, 12)) + '</div>' + T.row(X + SW + 22, Y(i), STEP - 10, q, 24, { b: 1 }), X + SW / 2, Y(i) + STEP / 2); }).reverse().join('')
      + T.g('m', pill('m0', T.BLUE) + pill('m1', '#B24A31') + T.row(mx - 58, y - 78, 38, 'Message', 22, { c: '#fff', b: 1, w: 116, al: 'center' }), mx, y - 59);
  };
  sc = k.scr({ id: 'k3', open: 1, pair: 'zoe-meeting', clean: 1, dark: 1, title: 'Terminal', tag: 'Zoe, developer', sad: [4, '@stops'], three: [0], off: [6, '@walking'], cue: { want: ['All parts together', [3, '@connect']], got: ['Stops after part 1', [4, '@stops']] }, ray: [1, '@helper'], x: 500, wide: 338, panelWidth: 350, shift: { x: -88 }, big: { x: 0 }, fade: 540, end: { x: -60, y: 0, s: 1 }, body: body, panel: panel });
  sc.play('h1', {}, [[4, '@stops', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@stops', { o: 1 }, 260, -100], [6, '@better', { o: 0 }, 180, 160]]); sc.play('h4', { o: 0 }, [[6, '@better', { o: 1 }, 180, 160], [6, '@thin', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[6, '@thin', { o: 1 }, 260, -100]]);
  sc.play('c1', { in: 1 }, [[3, '@connect', {}]]); sc.play('c2', { in: 1 }, [[3, '@send', {}]]); sc.play('er', { in: 1 }, [[4, '@stops', {}]]); sc.play('zero', { in: 1 }, [[5, '@tomorrow', {}]]);
  PT.forEach(function (q, i) {
    var a = AT[i], up = -(4 - i) * GAP; sc.play('v' + i, {}, [[a[0], a[1], { o: 0 }, 120, a[2]]]); sc.play('n' + i, { in: 1 }, [[1, '@five', {}, 280, 100 - i * 160], [a[0], a[1], { o: 0 }, 120, a[2] - 200]]); sc.play('u' + i, { in: 1 }, [[a[0], a[1], {}, 300, a[2] - 100]]);
    // the layers stand apart, then they come together on the plate
    sc.play('b' + i, { y: up - 10, o: 0 }, [[a[0], a[1], { y: up, o: 1 }, 300, a[2]], [3, '@connect', { y: 0 }, 560, 60], i === 1 ? [4, '@second', { o: 0 }, 200, -160] : [6, '@thin', { o: 0 }, 260, 200]]);
    if (i === 1) sc.play('r1', { o: 0 }, [[4, '@second', { o: 1 }, 220], [6, '@thin', { o: 0 }, 260, 200]]); if (i && i < 4) sc.play('x' + i, { s: .5, o: 0 }, [[5, '@more', { s: 1, o: 1 }, 260, -(i - 1) * 260], [6, '@thin', { o: 0 }, 160, 260]]);
    sc.play('t' + i, { o: 0 }, [[6, '@thin', { o: 1 }, 300, 60]]);
  sc.fade('tg' + i, 0, [[6, '@runs', 1, 260, -120 - i * 330]]);
  });
  sc.fade('m1', 0, [[4, '@stops', 1, 200, -120], [6, '@walking', 0, 200, -240]]);
  sc.play('m', { s: .8, o: 0 }, [[3, '@send', { s: 1, o: 1 }, 280, -60], [4, '@stops', { y: 100 }, 420, 320], [6, '@walking', { o: 0 }, 200], [6, '@runs', { x: -(338 - 88 - SX - SW / 2), y: 0 }, 1, 500], [6, '@runs', { o: 1 }, 200, 420], [6, '@runs', { y: 91 + 4 * STEP }, 1650, 60]]);
  sc.fade('m0', 1, []);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Walking', 'skeleton'], ['A thin version of all parts', 'that runs from the first day'], { on: 6, wait: '@walking+300' }, '@thin', 104) + t.promise(92, 462, [['How to build it', '@build'], ['How to keep the data the same', '@same'], ['What code must do', '@code']], 7) };
  };
})();

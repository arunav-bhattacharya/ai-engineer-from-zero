/* Step 1, the opening in three parts: Zoe in a meeting room, the terminal on her laptop, and behind the scene the five parts of her helper. Each part has another place for its plug, so the first message stops between part 1 and part 2.
   At the title five thin parts stand on one straight line, and the message runs through all of them. k.d3 draws the blocks of the later steps. */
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
  var PT = ['Data', 'Router', 'Answers', 'Payments', 'Log'], AT = [[2, '@first', 100], [2, '@second', 100], [2, '@each', 200], [2, '@each', -100], [2, '@each', -400]], H = 66, STEP = 105, SLOT = [0, 96, 226, 118, 196];
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, cmd = function (id, v, s) { return T.g(id, T.row(x, y + v, 36, '<span style="color:#7FB79B">$</span>&nbsp; ' + s, 23, { c: '#E3EAF6' })); };
    return cmd('c0', 0, 'My plan: 5 parts') + PT.map(function (q, i) { return T.g('v' + i, T.row(x + 36, y + 44 + i * 40, 36, q, 22.5, { c: '#8793A8' })) + T.g('u' + i, T.svg(T.tick(x + 14, y + 62 + i * 40, 10)) + T.row(x + 36, y + 44 + i * 40, 36, q, 22.5, { c: '#C5D0E3' }) + T.row(x + w - 100, y + 44 + i * 40, 36, 'works', 22, { c: '#8CCBA9', w: 100, al: 'right' })); }).join('')
      + cmd('c1', 256, 'Week 6: connect') + cmd('c2', 298, 'First message') + T.g('er', T.svg(T.box(x, y + 342, w, 46, 9, '#4A2B2B', 0)) + T.row(x + 14, y + 342, 46, 'Stopped after part 1', 22.5, { c: '#F4B3A3', b: 1 }))
      + T.g('zero', T.t(x, y + 414, '<span style="font-size:calc(var(--hk)*46px);font-weight:var(--h2)">0</span>&nbsp; answers', 24, { c: '#E3EAF6' }) + T.t(x, y + 474, 'The demo is tomorrow', 22, { c: '#9FB0CC' }));
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 124, cx = x + w - 104, Y = function (i) { return y + i * STEP; }, bar = function (id, i, c, sub, col) { return T.g(id + i, T.svg(T.box(x, Y(i), w, H, 12, c, 1.3)) + T.row(x + 18, Y(i), H, PT[i], 25, { b: 2, c: col }) + (sub ? T.row(x + w - 176, Y(i), H, sub, 21, { c: col, w: 160, al: 'right' }) : '')); };
    var plug = function (i) { return T.box(cx - 13, Y(i) + H - 2, 26, 15, 4, T.BLUE, 1.2); }, hole = function (i) { return i ? T.box(x + SLOT[i] - 22, Y(i) - 1, 44, 12, 5, '#24345A', 0) : ''; }, msg = function (id, c) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + T.svg(T.box(cx - 62, Y(0) + 14, 124, 38, 12, c, 1.2)) + '</div>'; };
    return T.top('h1', '5', 'parts, one by one') + T.top('h2', '', 'Stops at part 2', T.CLAY) + T.top('h3', '', 'Thin, but it runs')
      + T.g('ds', T.svg(PT.map(function (_, i) { return T.dash(x, Y(i), w, H, 12); }).join(''))) + PT.map(function (q, i) { return T.g('n' + i, T.row(x + 18, Y(i), H, q, 25, { c: T.MUT })); }).join('')
      + PT.map(function (q, i) { return T.g('b' + i, bar('bb', i, '#C6D9F6', '')) + (i === 1 ? bar('r', i, '#F6D5CB', 'another form', T.CLAY) : '') + T.g('k' + i, T.svg((i < 4 ? plug(i) : '') + hole(i))) + (i && i < 4 ? T.g('x' + i, T.svg(T.cross(cx, Y(i) + H + 20, 14)), cx, Y(i) + H + 20) : ''); }).join('')
      + T.g('ln', T.svg('<path d="M' + cx + ' ' + (Y(0) + 20) + 'V' + (Y(4) + 40) + '" stroke="' + T.BLUE + '" stroke-width="7"/>')) + PT.map(function (q, i) { return T.g('t' + i, T.svg(T.box(x, Y(i) + 11, w, 44, 11, '#DCE5F2', 1.3)) + '<div class="a" id="' + T.id('tg' + i) + '" style="inset:0">' + T.svg(T.box(x, Y(i) + 11, w, 44, 11, '#CFE8DF', 1.3) + T.tick(x + w - 24, Y(i) + 33, 10)) + '</div>' + T.row(x + 18, Y(i) + 11, 44, q, 23, { b: 1 }), x + w / 2, Y(i) + 33); }).join('')
      + T.g('m', msg('m0', T.BLUE) + msg('m1', '#B24A31') + T.row(cx - 62, Y(0) + 14, 38, 'Message', 22, { c: '#fff', b: 1, w: 124, al: 'center' }), cx, Y(0) + 33);
  };
  sc = k.scr({ id: 'k3', pair: 'zoe-meeting', clean: 1, dark: 1, title: 'Terminal', tag: 'Zoe, developer', sad: [4, '@stops'], three: [0], off: [6, '@walking'], ray: [1, '@helper'], x: 500, wide: 338, panelWidth: 350, shift: { x: -88 }, big: { x: 0 }, fade: 540, end: { x: -60, y: 0, s: 1 }, body: body, panel: panel });
  sc.play('h1', {}, [[4, '@stops', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@stops', { o: 1 }, 260, -100], [6, '@thin', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[6, '@thin', { o: 1 }, 260, -100]]);
  sc.play('ds', {}, [[6, '@thin', { o: 0 }, 200, -300]]); sc.play('c1', { in: 1 }, [[3, '@connect', {}]]); sc.play('c2', { in: 1 }, [[3, '@send', {}]]); sc.play('er', { in: 1 }, [[4, '@stops', {}]]); sc.play('zero', { in: 1 }, [[5, '@tomorrow', {}]]);
  PT.forEach(function (q, i) {
    var a = AT[i]; sc.play('v' + i, {}, [[a[0], a[1], { o: 0 }, 120, a[2]]]); sc.play('n' + i, { in: 1 }, [[1, '@five', {}, 280, 100 - i * 160], [a[0], a[1], { o: 0 }, 120, a[2] + 60]]); sc.play('u' + i, { in: 1 }, [[a[0], a[1], {}, 300, a[2] - 100]]); sc.play('b' + i, { in: 1 }, [[a[0], a[1], {}, 300, a[2]], i === 1 ? [4, '@second', { o: 0 }, 200, -60] : [6, '@thin', { o: 0 }, 200, 120 - i * 90]]); if (i === 1) sc.play('r1', { o: 0 }, [[4, '@second', { o: 1 }, 220], [6, '@thin', { o: 0 }, 200, 30]]);
    sc.play('k' + i, { o: 0 }, [[3, '@connect', { o: 1 }, 260, -i * 70], [6, '@thin', { o: 0 }, 160, 260]]); if (i && i < 4) sc.play('x' + i, { s: .5, o: 0 }, [[5, '@more', { s: 1, o: 1 }, 260, -(i - 1) * 260], [6, '@thin', { o: 0 }, 160, 260]]);
    sc.play('t' + i, { in: 1 }, [[6, '@thin', {}, 260, -20 - i * 90]]); sc.fade('tg' + i, 0, [[6, '@runs', 1, 260, -120 - i * 330]]);
  });
  sc.play('ln', { o: 0 }, [[6, '@thin', { o: 1 }, 260, -700]]); sc.fade('m1', 0, [[4, '@stops', 1, 200, -120], [6, '@walking', 0, 200, -240]]);
  sc.play('m', { s: .8, o: 0 }, [[3, '@send', { s: 1, o: 1 }, 280, -60], [4, '@stops', { y: 52 }, 420, 320], [6, '@walking', { o: 0 }, 200], [6, '@runs', { y: 0 }, 1, 500], [6, '@runs', { o: 1 }, 200, 420], [6, '@runs', { y: 4 * STEP }, 1650, 60]]); sc.fade('m0', 1, []);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Walking', 'skeleton'], ['A thin version of all parts', 'that runs from the first day'], { on: 6, wait: '@walking+300' }, '@thin', 104) + t.promise(92, 462, [['How to build it', '@build'], ['How to keep the data the same', '@same'], ['What code must do', '@code']], 7) };
  };
})();

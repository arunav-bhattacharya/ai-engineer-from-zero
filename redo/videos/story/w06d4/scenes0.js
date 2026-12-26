/* Step 1, the opening in three parts: a customer at a bus stop, the phone with the chat, and behind the scene the source of the bot: a picture frame hangs on it, with a blind. The blind goes up, and the frame is empty: the source was made up.
   The real page stands in the box of the help pages. With a real citation it goes into the frame. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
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
  // a frame on a wall hangs on the source by a thread. A, Z = its upper and lower edge, G = its wood; K = the box with the help pages
  var A = 278, Z = 480, G = 20, K = 602, panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 92, cx = x + w / 2, l = x + 16, r = x + w - 16, iw = r - l - 2 * G, ih = Z - A - 2 * G, inn = function (s) { return '<div class="a" style="inset:0;clip-path:inset(' + (A + G) + 'px 0 ' + (720 - Z + G) + 'px 0)">' + s + '</div>'; };
    var wire = function (c) { return T.svg(d.line('M' + cx + ' ' + (y + 88) + 'v14M' + (l + 60) + ' ' + A + 'L' + cx + ' ' + (y + 102) + 'L' + (r - 60) + ' ' + A, c, 2.6) + d.disc(cx, y + 102, 5.5, '#fff', 2.2, c)); };
    var side = function (a, b, e, g, m) { return d.shape('M' + a + 'L' + b + 'L' + e + 'L' + g + 'Z', d.c.mid, 1.5) + m; }, P = function (a, b) { return a + ' ' + b; };
    var wood = side(P(l, A), P(r, A), P(r - G, A + G), P(l + G, A + G), '') + side(P(r, A), P(r, Z), P(r - G, Z - G), P(r - G, A + G), '') + side(P(l, Z), P(r, Z), P(r - G, Z - G), P(l + G, Z - G), '') + side(P(l, A), P(l, Z), P(l + G, Z - G), P(l + G, A + G), '') + d.line('M' + (l + 7) + ' ' + (A + 7) + 'H' + (r - 7) + 'V' + (Z - 7) + 'H' + (l + 7) + 'Z', '#7F9FD3', 1.2);
    var page = function (f) { return T.svg(T.box(l + G, 498, iw, ih, 0, f, 1.4)); };
    return T.top('h1', '', 'The source of the bot') + T.top('h2', '', 'It leads to nothing', T.CLAY) + T.top('h3', '', 'It leads to a page')
      + wire(d.c.deep) + T.g('w1', wire(d.c.red)) + T.g('w2', wire(d.c.ok))
      + T.bar('s0', x, y, w, 86, '', { fill: '#C6D9F6', r: 5 }) + T.bar('s1', x, y, w, 86, '', { fill: '#F6D5CB', r: 5 }) + T.bar('s2', x, y, w, 86, '', { fill: '#CFE8DF', r: 5 }) + T.t(x + 20, y + 9, 'Source', 21, { c: T.MUT }) + T.g('n0', T.t(x + 20, y + 38, 'Refunds and Credits', 30, { b: 1 })) + T.g('n1', T.t(x + 20, y + 38, 'Late fees', 30, { b: 1 }))
      + T.svg(T.box(l + G, A + G, iw, ih, 0, '#fff', 0)) + T.g('no', T.svg(T.box(l + G, A + G, iw, ih, 0, '#FBEFEA', 0) + d.line('M' + (l + G + 14) + ' ' + (A + G + 14) + 'h' + (iw - 28) + 'v' + (ih - 28) + 'h' + (28 - iw) + 'Z', d.c.red, 2, '8 8')) + T.row(l + G, A + G, ih, 'No page', 40, { w: iw, al: 'center', c: T.CLAY, b: 2 }))
      + inn(T.g('bl', T.svg(T.box(l + G, A + G - 10, iw, ih + 10, 0, d.c.blue, 1.2) + d.many(10, function (q) { return d.line('M' + (l + G) + ' ' + (A + G + 13 + q * 14) + 'h' + iw, '#A9BFE0', 1.2); }) + T.box(l + G, Z - G - 13, iw, 13, 0, d.c.deep, 1.2))))
      + T.svg(T.box(x + 30, K - 22, w - 60, 60, 0, '#fff', 1.3) + T.box(x + 20, K - 11, w - 40, 60, 0, '#fff', 1.3))
      + '<div class="a" style="inset:0;clip-path:inset(0 0 46px 0)">' + T.g('pg', page('#fff') + T.g('p1', page(d.c.green)) + T.svg(d.text(l + G + 22, 602, iw - 44, 3, 16, 4)) + T.t(l + G + 22, 512, 'One late fee back<br>every 12 months', 27, { b: 1, lh: 1.32 })) + '</div>'
      + T.svg(wood + T.box(x, K, w, 74, 3, d.c.mid, 1.6) + T.box(x + 14, K + 13, 226, 48, 3, '#fff', 1.3)) + T.row(x + 14, K + 13, 48, 'Your help pages', 25, { b: 1, w: 226, al: 'center' });
  };
  sc = k.scr({ id: 'a1', open: 1, pair: 'cu4-bus', clean: 1, tag: 'Customer', app: 'Help bot', sad: [3, '@no'], three: [3, '@with'], off: [6, '@citation'], cue: { want: ['One late fee back', [5, '@one']], got: ['No, a false source', [4, '@made']] }, panel: panel,
    chat: [{ me: ['Can I get my', 'late fee back?'], on: [1, '@can'] }, { from: 'Help bot', it: ['No. Source:', 'Refunds and', 'Credits.'], think: [2, '@bot'], on: [2, '@names'] }, { bad: 'No such page', on: [3, '@no'] }] });
  sc.play('h1', {}, [[4, '@made', { o: 0 }, 200, -600]]); sc.play('h2', { o: 0 }, [[4, '@made', { o: 1 }, 300, -800], [6, '@citation', { o: 0 }, 200, -700]]); sc.play('h3', { o: 0 }, [[6, '@citation', { o: 1 }, 300, -900]]);
  sc.play('bl', {}, [[4, '@model', { y: -170 }, 900]]); sc.play('no', {}, [[6, '@citation', { o: 0 }, 250, -700]]);
  ['w1', 's1'].forEach(function (q) { sc.fade(q, 0, [[4, '@made', 1, 320, -600], [6, '@citation', 0, 320, -700]]); }); sc.fade('w2', 0, [[6, '@pointer', 1, 320]]); sc.fade('s2', 0, [[6, '@citation', 1, 320, -700]]); sc.play('n0', {}, [[6, '@citation', { o: 0 }, 180, -600]]); sc.play('n1', { o: 0 }, [[6, '@citation', { o: 1 }, 240, -800]]);
  sc.play('pg', { y: 80, o: 0 }, [[5, '@customer', { o: 1 }, 40, 200], [5, '@customer', { y: 0 }, 700, 150], [6, '@real', { y: A + G - 498 }, 900]]); sc.fade('p1', 0, [[6, '@real', 1]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Citation'], ['A pointer from a sentence', 'to the real text behind it'], { on: 6, wait: '@citation+300' }, '@pointer', 104) + t.promise(92, 400, [['How to get citations', '@get'], ['How code checks them', '@code'], ['What they cannot prove', '@prove']], 7) };
  };
})();

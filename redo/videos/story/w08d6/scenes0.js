/* Step 1, the opening in three parts: Alice at the market, the phone with the promise and one week later a new chat that does not know it, and behind the scene a slate with the chat and the place of a notebook that is not there. The slate is wiped, and the promise is gone.
   At the title the notebook comes, the memory: the note stands in it, and a copy goes into the new chat. The helpers of k.d3 are for the later steps. */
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
  // a message in the phone: own chat, because the old chat goes away before the new one starts. me = 1: of the person
  var bub = function (b, T, id, y, ls, me) { return '<div class="a" id="' + T.id(id) + '" style="inset:0"><div class="a" style="' + (me ? 'right:' + (1280 - b.x - b.w) : 'left:' + b.x) + 'px;top:' + y + 'px;padding:13px 17px 14px;border-radius:22px;border-bottom-' + (me ? 'right' : 'left') + '-radius:7px;background:' + (me ? T.BLUE : '#E8EDF5') + ';color:' + (me ? '#fff' : '#17233F') + ';font-size:calc(var(--hk)*22px);line-height:1.26;white-space:nowrap;font-weight:var(--h0)"><span class="t">' + ls.join('<br>') + '</span></div></div>'; };
  var dots = function (b, T, id, y) { return T.g(id, T.svg(T.box(b.x, y, 86, 50, 22, '#E8EDF5', 0) + [0, 1, 2].map(function (j) { return '<circle cx="' + (b.x + 25 + j * 18) + '" cy="' + (y + 25) + '" r="5.500" fill="#8FA3C8"/>'; }).join(''))); };
  var mark = function (b, T, id, y, s, bad) { return T.g(id, T.svg((bad ? T.cross : T.tick)(b.x + 14, y + 14, 13)) + T.row(b.x + 38, y, 28, s, 22.5, { c: bad ? T.CLAY : '#2F7D55', b: 2 })); };
  var body = function (b, T) {
    var y = b.y + 4;
    return bub(b, T, 'u1', y, ['Never take money', 'before the 1st.'], 1) + bub(b, T, 'u3', y + 94, ['My salary comes', 'on that day.'], 1) + T.g('f1', T.t(b.x + 2, y + 200, 'Assistant', 19, { c: T.MUT })) + dots(b, T, 'w1', y + 228) + bub(b, T, 'r1', y + 228, ['I will remember', 'that.'])
      + T.g('nc', T.row(b.x, y - 4, 28, 'New chat', 20, { c: T.MUT, b: 1, w: b.w, al: 'center' })) + bub(b, T, 'u2', y + 38, ['Please pay my', 'electric bill.'], 1) + T.g('f2', T.t(b.x + 2, y + 154, 'Assistant', 19, { c: T.MUT })) + dots(b, T, 'w2', y + 182) + bub(b, T, 'r2', y + 182, ['Paid today.']) + mark(b, T, 'x2', y + 256, 'Payment bounced', 1) + mark(b, T, 'x3', y + 296, 'Fee: $25', 1);
  };
  // the panel is a slate and a notebook: the chat stands on the slate and is wiped off, the memory is the notebook below it, which stays
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, w = B.w, y = B.y, a = x + 34, W = w - 68, R = [y + 154, y + 216, y + 278], H = 52, n = y + 408, nh = 224, cx = x + w / 2, dash = function (s) { return s.replace('stroke-linejoin', 'stroke-dasharray="8 7" stroke-linejoin'); };
    var chalk = function (id, v, s, o) { return T.g(id, T.row(a, v, H, s, 25, Object.assign({ c: '#fff' }, o))); }, ttl = function (id, s) { return T.g(id, T.row(a, y + 114, 34, s, 21, { c: '#BFD0EE' })); }, chip = function (id, v, s, fill, c) { return T.bar(id, a - 4, v, W + 8, H, s, { fill: fill, r: 6, z: 24, b: 1, c: c, sw: 0 }); };
    var page = function (v) { return d.box(v, n + 10, w / 2 - 14, nh - 20, 4, '#fff', 1.3) + d.many(4, function (i) { return d.line('M' + (v + 14) + ' ' + (n + 72 + i * 38) + 'h' + (w / 2 - 42), '#C3D1E8', 1.3); }); };
    return T.top('h1', '', 'The model kept nothing') + T.top('h2', '', 'Saved, and sent again')
      + T.svg(d.box(x, y + 92, w, 278, 8, C.mid, 1.8) + d.box(x + 17, y + 109, w - 34, 244, 3, T.INK, 1.4) + [[x + 8.5, y + 100.5], [x + w - 8.5, y + 100.5], [x + 8.5, y + 361.5], [x + w - 8.5, y + 361.5]].map(function (q) { return d.disc(q[0], q[1], 3, '#fff', 1.1); }).join('') + d.box(x + 40, y + 370, w - 80, 9, 2, C.blue, 1.4) + d.box(x + 60, y + 361, 46, 9, 2, '#fff', 1.2))
      + ttl('l1', 'Chat of last week') + ttl('l2', 'New chat') + chalk('a', R[0], 'Not before the 1st') + chalk('a2', R[1], 'I will remember that.')
      + T.g('gone', T.svg(dash(d.box(a - 4, R[0], W + 8, H, 6, 'none', 1.8, '#F4B3A3'))) + T.row(a + 14, R[0], H, 'The promise is gone', 24, { c: '#F4B3A3', b: 1 })) + chalk('q', R[1], 'Please pay my electric bill.', { z: 24 }) + chip('p1', R[2], 'Paid today: $25 fee', C.clay, T.CLAY) + chip('p2', R[2], 'I pay it on the 1st.', C.green, '#23614A')
      + T.g('sp', T.svg(d.box(x + w - 154, y + 342, 88, 28, 5, C.blue, 1.5) + d.box(x + w - 154, y + 342, 88, 9, 4, C.deep, 1.3) + d.many(5, function (i) { return d.disc(x + w - 142 + i * 16, y + 361 - (i % 2) * 3, 2, '#fff', 1); })))
      + T.g('no', T.svg(dash(d.box(x + 1, n, w - 2, nh, 10, 'none', 1.8, '#8EA3C6'))) + T.row(x, n, nh, 'No notes', 26, { c: T.CLAY, b: 1, w: w, al: 'center' }))
      + T.g('bk', T.svg(d.box(x, n, w, nh, 10, C.deep, 1.8) + d.shape('M' + (x + 78) + ' ' + (n + nh - 12) + 'h16v28l-8 -7l-8 7Z', C.mid, 1.2) + page(x + 12) + page(cx + 2) + d.line('M' + cx + ' ' + (n + 1) + 'V' + (n + nh - 1), 0, 1.4) + d.box(x + w - 27, n - 1, 9, nh + 2, 0, T.INK, 0)) + T.row(x + 28, n + 24, 44, 'Memory', 30, { b: 1 }), cx, n + nh / 2)
      + T.g('m', T.t(cx + 18, n + 40, 'Not before<br>the 1st', 25, { b: 1, lh: 1.52, c: T.BLUE })) + chip('s', R[0], 'Not before the 1st', C.green, '#23614A');
  };
  sc = k.scr({ open: 1, id: 'm6', pair: 'alice-phone', clean: 1, big: { x: 0 }, tag: 'Alice, customer', app: 'Bill app', sad: [4, '@bounces'], three: [5, '@the'], off: [6, '@missing'], cue: { want: ['Paid on the 1st', [3, '@pay']], got: ['Paid too early', [4, '@today']] }, ray: [1, '@never'], body: body, panel: panel });
  var NEW = [3, '@opens', { x: -24, o: 0 }, 300], IN = function (id, a, w, more) { sc.play(id, { in: 1 }, [[a, w, {}, 300]].concat(more || [])); };
  IN('u1', 1, '@never', [NEW]); IN('u3', 2, '@salary', [NEW]); IN('f1', 2, '@assistant', [NEW]); IN('w1', 2, '@assistant', [[2, '@will', { o: 0 }, 60, 90]]); IN('r1', 2, '@will', [NEW]); IN('nc', 3, '@new'); IN('u2', 3, '@please'); IN('f2', 4, '@the'); IN('w2', 4, '@the', [[4, '@today', { o: 0 }, 60, 90]]); IN('r2', 4, '@today'); IN('x2', 4, '@bounces'); IN('x3', 4, '@fee');
  sc.play('h1', {}, [[6, '@saves', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[6, '@saves', { o: 1 }, 300, -200]]);
  // a sponge wipes the old chat off the slate; at the title the note is written into the notebook, and a copy of it goes up into the new chat
  sc.play('sp', {}, [[5, '@chat', { x: 0, y: -178 }, 180, 300], [5, '@chat', { x: -290, y: -178 }, 300], [5, '@chat', { x: -290, y: -116 }, 80], [5, '@chat', { x: 0, y: -116 }, 300], [5, '@chat', { x: 0, y: 0 }, 220]]);
  sc.play('a', {}, [[5, '@chat', { o: 0 }, 240, 60]]); sc.play('a2', {}, [[5, '@chat', { o: 0 }, 240, -300]]); sc.play('l1', {}, [[5, '@chat', { o: 0 }, 200, 60]]); sc.play('l2', { o: 0 }, [[5, '@empty', { o: 1 }, 260]]);
  sc.play('gone', { o: 0 }, [[5, '@promise', { o: 1 }], [6, '@sends', { o: 0 }, 200]]); sc.play('q', { o: 0 }, [[5, '@gone', { o: 1 }]]); 
  sc.play('no', {}, [[6, '@memory', { o: 0 }, 160]]); sc.play('bk', { y: 24, o: 0 }, [[6, '@memory', { y: 0, o: 1 }, 380, -60]]);
  sc.play('m', { o: 0 }, [[6, '@saves', { o: 1 }, 320]]); sc.play('s', { x: 40, y: 290, o: 0 }, [[6, '@sends', { o: 1 }, 40], [6, '@sends', { x: 0, y: 0 }, 640, -60]]);
  sc.play('p1', { o: 0 }, [[5, '@gone', { o: 1 }, 320, -260], [6, '@again', { o: 0 }, 160]]); sc.play('p2', { o: 0 }, [[6, '@again', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Memory'], ['Notes that your app saves', 'and sends to the model again'], { on: 6, wait: '@memory' }, '@notes', 104) + t.promise(92, 400, [['What to save', '@save'], ['What to keep out', '@keep'], ['How to stop a false note', '@false']], 7) };
  };
})();

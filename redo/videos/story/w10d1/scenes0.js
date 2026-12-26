/* Step 1, the opening in three parts: a customer in the park, the phone with the chat, and behind the scene the support bot as a machine cabinet: the question goes in at the top, the answer comes out below, the lamp is green, and the door is closed. At the title the door opens: a thread runs through three steps, and the second one has the old page.
   k.d3 has the solid pieces of the 3D diagrams in the later steps. */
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
  // the same pieces for the other steps
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, PALE: PALE, WHITE: WHITE };
  // ---- the opening
  var STEPS = [['Question', 'What is the late fee?'], ['Page', 'Late fee: $25'], ['Answer', 'It is $25.']], RH = 92, GAP = 16;
  // the panel has the shape of its topic: a machine cabinet with one door. A slip goes in at the top, a slip comes out below
  var panel = function (B, T) {
    var d = T.d, x = B.x + 40, w = B.w - 80, y = B.y + 150, h = 412, dy = y + 60, dh = h - 72, mid = x + w / 2, nx = x + 46, mx = x + 84, mw = w - 102, V = function (i) { return dy + 14 + i * (RH + GAP); }, sw = 288, sx = mid - sw / 2;
    var slip = function (v, a, s) { return T.svg(d.box(sx, v, sw, 60, 2, '#fff', 1.5)) + T.row(B.x + 2, v, 60, a, 23, { b: 1, c: T.MUT }) + T.row(sx, v, 60, s, 23, { b: 1, w: sw, al: 'center' }); };
    var slot = function (v) { return T.svg(d.box(sx - 14, v, sw + 28, 12, 6, d.c.ink, 0)); };
    var hinge = function (X) { return d.many(3, function (q) { return d.box(X, dy + 34 + q * 122, 10, 28, 2, d.c.mid, 1.2); }); };
    var vent = function (v, n) { return d.many(n, function (q) { return d.line('M' + (x + 62) + ' ' + (v + q * 10) + 'H' + (x + w - 62), '#8EA3C6', 2.4); }); };
    return T.top('h0', '', 'Your support bot') + T.top('h1', '', 'The server says OK') + T.top('h2', '', 'Only the outside') + T.top('h3', '3', 'steps inside') + T.top('h4', '', 'Step 2: an old page')
      + T.g('i', slip(y - 54, 'In', 'What is the late fee?')) + T.g('u', slip(y + h - 4, 'Out', 'It is $25.'))
      + T.svg(d.box(x + 6, y + h, 26, 16, 0, d.c.mid, 1.3) + d.box(x + w - 32, y + h, 26, 16, 0, d.c.mid, 1.3) + d.box(x, y, w, h, 7, d.c.blue, 1.8) + d.box(x + 12, dy, w - 24, dh, 3, '#fff', 1.5) + d.disc(x + w - 32, y + 35, 9, '#fff', 1.3)) + T.g('lamp', T.svg(d.disc(x + w - 32, y + 35, 9, d.c.ok, 1.3)), x + w - 32, y + 35) + slot(y - 1) + slot(y + h - 11) + T.row(x + 18, y + 13, 44, 'Support bot', 25, { b: 1 })
      // inside: the thread and its three steps
      + T.svg(d.line('M' + nx + ' ' + dy + 'V' + (dy + dh), d.c.deep, 3))
      + STEPS.map(function (q, i) { var v = V(i), card = function (f, st) { return T.svg(d.line('M' + (nx + 20) + ' ' + (v + RH / 2) + 'H' + mx, st || d.c.deep, 3) + d.box(mx, v, mw, RH, 4, f, 1.4, st)); }; return T.g('s' + i, T.g('b' + i, card('#E4ECF9')) + (i ? T.g('c' + i, card('#F6D5CB', '#B24A31')) : '') + T.svg(d.disc(nx, v + RH / 2, 20, '#fff', 2.2, d.c.deep)) + T.row(nx - 20, v + RH / 2 - 20, 40, i + 1, 23, { b: 2, w: 40, al: 'center' }) + T.t(mx + 15, v + 14, q[0], 23, { b: 2 }) + T.t(mx + 15, v + 49, q[1], 23) + (i === 1 ? T.g('old', T.row(mx + mw - 147, v + 14, 28, 'Last year', 22, { w: 132, al: 'right', c: T.CLAY, b: 1 })) : '')); }).join('')
      // the closed door, and the same door open: only its edge is seen, at the left
      + T.g('d', T.svg(d.box(x + 12, dy, w - 24, dh, 3, '#C6D9F6', 1.6) + d.box(x + 28, dy + 16, w - 56, dh - 32, 3, '#D3E1F8', 1.2, '#8EA3C6') + vent(dy + 36, 4) + vent(dy + dh - 66, 4) + hinge(x + 7) + d.box(x + w - 50, dy + dh / 2 - 42, 12, 84, 6, '#fff', 1.6)))
      + T.g('dx', T.svg(d.box(x - 28, dy, 26, dh, 3, '#C6D9F6', 1.6) + d.box(x - 38, dy + dh / 2 - 42, 10, 84, 4, '#fff', 1.6) + hinge(x - 7)))
      + T.g('ok', T.svg(T.tick(mid, dy + 144, 54)) + T.t(x, dy + 212, '200 OK', 30, { b: 1, w: w, al: 'center' }), mid, dy + 144) + T.g('un', T.t(x, dy + 72, '?', 160, { b: 1, w: w, al: 'center' }), mid, dy + 168);
  };  sc = k.scr({ id: 'o1', pair: 'cu7-park', clean: 1, tag: 'Customer', app: 'Support bot', open: 1, sad: [3, '@open'], three: [2, '@question'], off: [6, '@trace'], cue: { want: ['$30', [3, '@thirty']], got: ['$25', [3, '@pays']] }, panel: panel,
    chat: [{ me: ['What is', 'the late fee?'], on: [1, '@what'] }, { from: 'Support bot', it: ['It is $25.'], think: [2, '@goes'], on: [2, '@answer'] }, { me: ['I paid it.'], on: [3, '@pays'] }, { it: ['$5 is still open.'], think: [3, '@new'], on: [3, '@bill'] }, { bad: 'Wrong', on: [4, '@wrong'] }] });
  // the question goes in, the lamp goes on, the answer comes out; the door says OK only when the server says it
  sc.play('h0', {}, [[4, '@server', { o: 0 }, 160, 100]]); sc.play('i', { y: -30, o: 0 }, [[2, '@goes', { y: 0, o: 1 }, 420, 200]]); sc.play('lamp', { s: .6, o: 0 }, [[2, '@green', { s: 1.5, o: 1 }, 220], [2, '@green', { s: 1 }, 260]]);
  sc.play('h1', { o: 0 }, [[4, '@server', { o: 1 }, 260, -100], [5, '@outside', { o: 0 }, 160, 300]]); sc.play('h2', { o: 0 }, [[5, '@outside', { o: 1 }, 260, 100], [6, '@shows', { o: 0 }, 160, 100]]); sc.play('h3', { o: 0 }, [[6, '@shows', { o: 1 }, 260, -100], [7, '@old', { o: 0 }, 160, 100]]); sc.play('h4', { o: 0 }, [[7, '@old', { o: 1 }, 260, -100]]);
  sc.play('u', { y: -30, o: 0 }, [[2, '@answer', { y: 0, o: 1 }, 420, 100], [4, '@went', { y: -8 }, 240, 100], [4, '@went', { y: 0 }, 300]]);
  sc.play('ok', { s: .7, o: 0 }, [[4, '@ok', { s: 1.12, o: 1 }, 260], [4, '@ok', { s: 1 }, 260], [5, '@inside', { o: 0 }, 200]]); sc.play('un', { s: .7, o: 0 }, [[5, '@inside', { s: 1, o: 1 }, 320, -200], [5, '@writes', { s: 1.12 }, 260], [5, '@writes', { s: 1 }, 300], [6, '@shows', { o: 0 }, 200, 100]]);
  sc.play('d', {}, [[6, '@shows', { o: 0 }, 420, 50]]); sc.play('dx', { o: 0 }, [[6, '@shows', { o: 1 }, 300, -100]]);
  STEPS.forEach(function (q, i) { sc.play('s' + i, { o: 0 }, [[6, '@shows', { o: 1 }, 60, 120]]); });
  sc.fade('c1', 0, [[7, '@two', 1]]); sc.fade('c2', 0, [[7, '@wrong', 1]]); sc.play('old', { o: 0 }, [[7, '@old', { o: 1 }]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Trace'], ['The record of each step', 'behind one answer'], { on: 6, wait: '@trace+350' }, '@record', 104) + t.promise(92, 400, [['How to write a trace', '@write'], ['How to find the wrong step', '@find'], ['How private data stays out', '@private']], 8) };
  };
})();

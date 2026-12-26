/* Step 1, the opening in three parts: the owner of a small shop, the phone with his message, and behind the scene the rack of a mail room: the AI model puts each letter into a hole of the refund team or of the fee team. One refund letter in five lands in the wrong column, and the pile grows.
   At the title: training is the big fix. One clear rule is the small one, and with it all letters go to the refund team. */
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
  // the same pieces for the other steps
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, PALE: PALE, WHITE: WHITE };
  // the letters: w0 to w3 go to the refund team, r0 to r2 into the wrong column. A place i is counted from the floor. All heights from the upper edge of the panel
  var ROW = 48, LH = 34, SRC = 116, PLACE = function (i) { return 216 + 56 + (6 - i) * ROW + 7; }, CW = 206, KEYS = ['w0', 'w1', 'w2', 'w3', 'r0', 'r1', 'r2'];
  // the panel is the rack of a mail room: the AI model puts each letter into one of its flat holes, seven for each team
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y + 216, X = [x + 12, x + 24 + CW], lw = CW - 16;
    var letter = function (u, fill) { var v = B.y + SRC; return T.svg(d.box(u, v, lw, LH, 2, fill, 1.3) + d.line('M' + (u + lw - 66) + ' ' + (v + 12) + 'h26M' + (u + lw - 66) + ' ' + (v + 17) + 'h26M' + (u + lw - 66) + ' ' + (v + 22) + 'h26', 0, 1) + d.box(u + lw - 30, v + 6, 20, 22, 1, '#fff', 1.1) + d.disc(u + lw - 20, v + 17, 5, d.c.mid, 1)); };
    return T.top('h1', '1 of 5', 'goes to the wrong team') + T.top('h1b', '', 'The wrong pile grows', T.CLAY) + T.top('h2', '', 'The big fix: training') + T.top('h3', '', 'The small fix: one rule')
      + T.svg(d.box(x + 16, y + 402, 44, 14, 2, d.c.mid) + d.box(x + w - 60, y + 402, 44, 14, 2, d.c.mid) + d.box(x, y, w, 404, 4, d.c.mid, 1.8)
        + X.map(function (u) { return d.box(u, y + 10, CW, 36, 3, '#fff', 1.2) + d.many(7, function (i) { var v = y + 56 + i * ROW; return d.box(u, v, CW, 42, 0, '#fff', 0) + d.box(u, v, CW, 6, 0, d.c.blue, 0) + d.box(u, v, CW, 42, 0, 'none', 1.3); }); }).join(''))
      + T.row(X[0], y + 10, 36, 'Refund team', 22, { b: 1, w: CW, al: 'center' }) + T.row(X[1], y + 10, 36, 'Fee team', 22, { b: 1, w: CW, al: 'center' })
      + KEYS.map(function (id) { var r = id[0] === 'r', u = X[r ? 1 : 0] + 8; return T.g(id, letter(u, d.c.green) + (r ? T.g(id + 'c', letter(u, d.c.clay)) : '') + T.row(u + 14, B.y + SRC, LH, 'Refund', 21), u + lw / 2, B.y + SRC + LH / 2); }).join('')
      // the model: a sorting head with the slot that the letters come out of. The examples, or the rule, are put under it
      + T.g('ex', T.svg(d.box(x + 14, B.y + 157, w - 28, 44, 2, '#C6D9F6', 1.3)) + T.row(x + 14, B.y + 158, 42, 'Training: your own examples', 22, { b: 1, w: w - 28, al: 'center' })) + T.g('ru', T.svg(d.box(x + 14, B.y + 157, w - 28, 44, 2, d.c.green, 1.3)) + T.row(x + 14, B.y + 158, 42, 'Rule: “pay it back” is a refund', 22, { b: 1, w: w - 28, al: 'center' }))
      + T.svg(d.box(x, B.y + 104, w, 54, 6, d.c.deep, 1.8) + d.box(x + 14, B.y + 150, w - 28, 8, 0, d.c.ink, 0) + [x + w - 60, x + w - 42, x + w - 24].map(function (u) { return d.disc(u, B.y + 127, 4.5, '#9DB8E6', 0); }).join('')) + T.row(x + 22, B.y + 104, 46, 'AI model', 27, { b: 2, c: '#fff' });
  };
  sc = k.scr({ id: 'f1', open: 1, pair: 'cu6-shop', clean: 1, tag: 'Customer', app: 'Bill app', sad: [3, '@wrong'], three: [3, '@nobody'], off: [5, '@fine'], cue: { want: ['To the refund team', [2, '@right']], got: ['To the fee team', [3, '@wrong']] }, panel: panel,
    chat: [{ me: ['I paid a late fee', 'by your mistake.', 'Pay it back.'], on: [1, '@paid'] }, { from: 'Bill bot', it: ['Your message goes', 'to the fee team.'], think: [2, '@sends'], on: [3, '@lands'] }, { bad: 'Wrong team', on: [3, '@wrong'] }] });
  sc.play('h1', {}, [[4, '@pile', { o: 0 }, 200]]); sc.play('h1b', { o: 0 }, [[4, '@pile', { o: 1 }, 300, -200], [5, '@fine', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@fine', { o: 1 }, 300, -200], [6, '@rule', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@rule', { o: 1 }, 300, -200]]);
  var to = function (i) { return PLACE(i) - SRC; }, down = function (b, w, lead, i) { return [[b, w, { o: 1 }, 60, lead], [b, w, { y: to(i) }, 520, lead - 60], [b, w, { y: to(i) - 7 }, 80, lead - 580], [b, w, { y: to(i) }, 80, lead - 660]]; };
  [0, 1, 2, 3].forEach(function (i) { sc.play('w' + i, { o: 0 }, down(4, '@one', -i * 330, i)); });
  // the wrong ones: they fall into the second box. With the rule they go over to the first box
  [[3, '@nobody', -900], [4, '@pile', 200], [4, '@grows', 0]].forEach(function (q, i) {
    sc.play('r' + i, { o: 0 }, down(q[0], q[1], q[2], i).concat([[6, '@enough', { x: -CW - 12, y: to(4 + i) }, 640, 700 - i * 260]])); sc.fade('r' + i + 'c', 1, [[6, '@enough', 0, 300, 300 - i * 260]]);
  });
  sc.play('ex', { y: -40, o: 0 }, [[5, '@examples', { y: 0, o: 1 }, 360, 300], [6, '@rule', { o: 0 }, 200]]); sc.play('ru', { y: -40, o: 0 }, [[6, '@rule', { y: 0, o: 1 }, 360, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Fine-tuning'], ['You train the model a little more,', 'on your own examples'], { on: 5, wait: '@fine+650' }, '@train', 100) + t.promise(92, 400, [['Which fix comes first', '@which'], ['When to train', '@train'], ['What a license allows', '@license']], 7) };
  };
})();

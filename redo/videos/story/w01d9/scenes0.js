/* Step 1, the opening in three parts: the owner of a small shop, the phone with his message, and behind the scene the AI model that sorts the letters into two boxes. One refund letter in five falls into the wrong box, and the pile grows.
   At the title: training is the big fix. One clear rule is the small one, and with it all letters go to the right box. */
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
  // the letters: w0 to w3 go to the refund team, r0 to r2 into the wrong box. A place i is counted from the floor
  var PH = 43, LH = 37, FL = 652, PLACE = function (i) { return FL - LH - i * PH; }, MOD = 166, SRC = MOD + 24, KEYS = ['w0', 'w1', 'w2', 'w3', 'r0', 'r1', 'r2'];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, cw = (w - 14) / 2, X2 = x + cw + 14, col = function (u, s) { return T.svg(T.box(u, 308, cw, 352, 14, '#F3F6FB', 1.4)) + T.row(u + 14, 308, 40, s, 21.5, { b: 1 }); };
    return T.top('h1', '1 of 5', 'goes to the wrong team') + T.top('h2', '', 'The big fix: training') + T.top('h3', '', 'The small fix: one rule')
      + col(x, 'Refund team') + col(X2, 'Fee team')
      + KEYS.map(function (id) { var r = id[0] === 'r', u = r ? X2 : x; return T.g(id, T.svg(T.box(u + 10, SRC, cw - 20, LH, 9, '#CFE8DF', 1.2)) + (r ? T.g(id + 'c', T.svg(T.box(u + 10, SRC, cw - 20, LH, 9, '#F6D5CB', 1.2))) : '') + T.row(u + 26, SRC, LH, 'Refund', 21), u + cw / 2, SRC + LH / 2); }).join('')
      + T.bar('mo', x, MOD, w, 76, 'AI model', { fill: T.BLUE, c: '#fff', z: 28, b: 2, r: 14 })
      + T.bar('ex', x, 250, w, 48, 'Training: your own examples', { fill: '#C6D9F6', z: 22, b: 1 }) + T.bar('ru', x, 250, w, 48, 'Rule: “pay it back” is a refund', { fill: '#CFE8DF', z: 22, b: 1 });
  };
  sc = k.scr({ id: 'f1', pair: 'cu6-shop', clean: 1, tag: 'Customer', app: 'Bill app', sad: [3, '@wrong'], three: [3, '@nobody'], off: [5, '@fine'], panel: panel,
    chat: [{ me: ['I paid a late fee', 'by your mistake.', 'Pay it back.'], on: [1, '@paid'] }, { from: 'Bill bot', it: ['Your message goes', 'to the fee team.'], think: [2, '@bot'], on: [2, '@sends'] }, { bad: 'Wrong team', on: [3, '@wrong'] }] });
  sc.play('h1', {}, [[5, '@fine', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@fine', { o: 1 }, 300, -200], [6, '@rule', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@rule', { o: 1 }, 300, -200]]);
  var to = function (i) { return PLACE(i) - SRC; }, down = function (b, w, lead, i) { return [[b, w, { o: 1 }, 60, lead], [b, w, { y: to(i) }, 520, lead - 60], [b, w, { y: to(i) - 7 }, 80, lead - 580], [b, w, { y: to(i) }, 80, lead - 660]]; };
  [0, 1, 2, 3].forEach(function (i) { sc.play('w' + i, { o: 0 }, down(4, '@one', -i * 330, i)); });
  // the wrong ones: they fall into the second box. With the rule they go over to the first box
  [[3, '@nobody', -900], [4, '@pile', 200], [4, '@grows', 0]].forEach(function (q, i) {
    sc.play('r' + i, { o: 0 }, down(q[0], q[1], q[2], i).concat([[6, '@enough', { x: -213, y: to(4 + i) }, 640, 700 - i * 260]])); sc.fade('r' + i + 'c', 1, [[6, '@enough', 0, 300, 300 - i * 260]]);
  });
  sc.play('ex', { in: 1 }, [[5, '@examples', {}, 320, 300], [6, '@rule', { o: 0 }, 200]]); sc.play('ru', { in: 1 }, [[6, '@rule', {}, 320, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Fine-tuning'], ['You train the model a little more,', 'on your own examples'], { on: 5, wait: '@fine+650' }, '@train', 100) + t.promise(92, 400, [['Which fix comes first', '@which'], ['When to train', '@train'], ['What a license allows', '@license']], 7) };
  };
})();

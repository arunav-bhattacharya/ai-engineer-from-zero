/* Step 1, the opening in three parts: a customer in her kitchen, the phone with a letter that has a wrong amount, and behind the scene a rack with all letters of the helper. They are sealed and look the same, and nobody knows which ones are right.
   At the title the letters are opened, and each run gets one of three colours. The helpers of k.d3 are for the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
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
  var gone = function (p, a) { return [[0, p], [a, p], [a + 1, P(p, { s: .001 })], [a + 20, { o: 0 }]]; }, come = function (p, a) { return [[0, P(p, { o: 0 })], [a - 1, P(p, { o: 0 })], [a, P(p, { s: .9 }), t.OUT], [a + 260, p]]; };
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, PALE: PALE, WHITE: WHITE, gone: gone, come: come };
  // ---- the opening. G = the end of each run: s solved, p stopped, w a wrong answer goes out (an example, not the numbers of step 12)
  var G = 'wspswpwspspwswpswpspwspws'.split(''), CW = 74, CX = 82.5, CS = 90, sc;
  // the panel has the shape of its topic: a letter rack with five rows of sealed letters. Later the letters are open, and each one shows how its run ended
  var panel = function (B, T) {
    var d = T.d, x = B.x + 24, y = B.y + 98, v = y + 5 * CS + 14, vh = 632 - 98 - 5 * CS - 14, FILL = { s: '#CFE8DF', p: '#C6D9F6', w: '#F6D5CB' };
    var LX = function (i) { return x + (i % 5) * CX; }, LY = function (i) { return y + 25 + Math.floor(i / 5) * CS; };
    var shut = function (X, Y) { return T.box(X, Y, CW, 54, 3, '#fff', 1.3) + d.line('M' + X + ' ' + (Y + 2) + 'l' + CW / 2 + ' 29l' + CW / 2 + ' -29', 0, 1.2); };
    var open = function (X, Y, c) { return d.shape('M' + X + ' ' + (Y + 1) + 'l' + CW / 2 + ' -21l' + CW / 2 + ' 21Z', c, 1.3) + T.box(X, Y, CW, 54, 3, c, 1.3); };
    var plate = function (id, s, z, fill, c) { return T.g(id, (fill ? T.svg(T.box(B.x + 12, v + 4, B.w - 24, vh - 28, 6, fill, 1.2)) : '') + T.row(B.x + 26, v + 4, vh - 28, s, z, { w: B.w - 52, al: 'center', b: 1, c: c })); };
    return T.top('h1', '', 'All letters look right') + T.top('h2', '', 'How many are wrong?', T.CLAY) + T.top('h4', '', 'How many are wrong?') + T.top('h3', '', 'Good and bad runs, counted')
      + T.svg(T.box(B.x + 22, 660, 50, 16, 0, d.c.mid, 1.5) + T.box(B.x + B.w - 72, 660, 50, 16, 0, d.c.mid, 1.5) + T.box(B.x, y - 8, B.w, v - y + vh - 8, 8, d.c.mid, 1.8) + d.many(5, function (r) { return T.box(B.x + 14, y + 2 + r * CS, B.w - 28, CS - 10, 0, d.c.pale, 1.2); }))
      + G.map(function (q, i) { var X = LX(i), Y = LY(i), cx = X + CW / 2, cy = Y + 25; return T.g('l' + i, T.svg(shut(X, Y))) + T.g('sl' + i, T.svg(d.disc(cx, Y + 31, 8, d.c.deep, 1.1))) + (i ? T.g('q' + i, T.svg(d.disc(cx, Y + 27, 17, '#fff', 1.3)) + T.row(cx - 17, Y + 10, 34, '?', 26, { b: 2, w: 34, al: 'center', c: T.MUT })) : '') + T.g('f' + i, T.svg(open(X, Y, FILL[q])))
        + T.g('m' + i, T.svg(q === 'w' ? T.cross(cx, cy, 17) : q === 's' ? T.tick(cx, cy, 17) : d.disc(cx, cy, 17, T.BLUE, 0) + d.line('M' + (cx - 5) + ' ' + (cy - 7) + 'v14m10 0v-14', '#fff', 4.4)), cx, cy); }).join('')
      // the rails lie in front of the letters
      + T.svg(d.many(5, function (r) { return T.box(B.x + 14, y + 2 + r * CS + CS - 24, B.w - 28, 14, 0, d.c.blue, 1.3); }) + T.box(B.x + 12, v + 4, B.w - 24, vh - 28, 6, '#fff', 1.2)) + plate('z0', 'No error, and nobody sees it', 24) + plate('z1', 'The developers do not know', 24, FILL.w, T.CLAY)
      + [['s', 'Solved'], ['p', 'Stopped'], ['w', 'Wrong']].map(function (q, i) { var u = B.x + 12, W = (B.w - 24) / 3; return T.g('k' + q[0], T.svg(T.box(u + i * W, v + 4, W, vh - 28, i === 1 ? 0 : 6, FILL[q[0]], 1.2)) + T.row(u + i * W, v + 4, vh - 28, q[1], 24, { b: 1, w: W, al: 'center' })); }).join('');
  };
  sc = k.scr({ id: 'c1', pair: 'cu7-kitchen', clean: 1, open: 1, tag: 'Customer', app: 'Bill app', sad: [3, '@thirty'], three: [4, '@letter'], off: [6, '@run'], cue: { want: ['$94, no late fee', [3, '@late']], got: ['$124', [3, '@thirty']] }, panel: panel,
    chat: [{ me: ['My payment came', 'back. What do I', 'do now?'], on: [1, '@back'] }, { from: 'AI helper', it: ['Please approve', '$124.'], think: [2, '@it'], on: [2, '@please'] }, { bad: '$30 is a late fee', on: [3, '@thirty'] }, { bad: 'I am not late', on: [3, '@not'] }] });
  var NO = { o: 0 }, ON = { o: 1 }, WHEN = { s: '@good', p: '@and', w: '@bad' }, nth = { s: 0, p: 0, w: 0 };
  G.forEach(function (q, i) {
    // the letter of this customer is the first one: it turns to clay at "nobody"
    if (!i) { sc.play('f0', NO, [[4, '@nobody', ON, 260]]); sc.play('sl0', {}, [[4, '@nobody', NO, 100, 40]]); sc.play('m0', { s: .4, o: 0 }, [[4, '@nobody', { s: 1, o: 1 }, 280, -160]]); return; }
    var n = nth[q]++, d = Math.floor(i / 5) * 90 + (i % 5) * 60, at = [6, WHEN[q], -n * 60];
    sc.play('sl' + i, {}, [[5, '@often', NO, 140, -d]]); sc.play('q' + i, NO, [[5, '@often', ON, 240, -d - 150], [at[0], at[1], NO, 140, at[2]]]);
    sc.play('f' + i, NO, [[at[0], at[1], ON, 260, at[2]]]); sc.play('m' + i, { s: .4, o: 0 }, [[at[0], at[1], { s: 1, o: 1 }, 260, at[2] - 150]]);
  });
  sc.play('z0', { in: 1 }, [[4, '@error', {}, 300], [5, '@developers', NO, 140]]); sc.play('z1', NO, [[5, '@developers', ON, 280, -160], [6, '@and', NO, 140, 160]]);
  ['s', 'p', 'w'].forEach(function (q) { sc.play('k' + q, NO, [[6, WHEN[q], ON, 280, -60]]); });
  sc.play('h1', {}, [[5, '@often', NO, 140]]); sc.play('h2', NO, [[5, '@often', ON, 280, -160], [6, '@run', NO, 160]]); sc.play('h4', NO, [[6, '@run', ON, 160], [6, '@count', NO, 140]]); sc.play('h3', NO, [[6, '@count', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Run', 'contract'], ['A list that says', 'what done means'], { on: 6, wait: '@run+800' }, '@list', 104) + t.promise(92, 462, [['How to write it', '@write'], ['How to count', '@count'], ['What our helper did', '@did']], 7) };
  };
})();

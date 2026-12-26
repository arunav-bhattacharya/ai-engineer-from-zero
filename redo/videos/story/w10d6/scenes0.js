/* Step 1, the opening in three parts: Mia at the tram stop, the help chat that stops in the middle of a sentence, and behind the scene a thick cable from the model down to the server, with the pieces of the answer on it. After piece 4 the cable is cut: its wires end in the air.
 Mia guesses the rest, AutoPay finds an empty account, and the server says 200.
   The lamp of the server is still green. At the words "report a failure" the server sends a message of its own up the cable: the answer stopped.
 k.d3 draws the 3D blocks of the later steps. */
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
  var W = ['AutoPay', 'runs', 'automatically', 'at the end of'], RP = 58, span
 = function (i) { return '<span id="s6hw' + i + '">' + W[i] + '</span>'; };
  var panel = function (B, T) {
    var d = T.d, x = B.x + 1, w = B.w - 2, y = B.y + 92, u = x + 120, v = w - 120, c = x + 50, H = 46, at = function (i) { return y + 80 + i * RP; }, C1 = at(3) + H + 4, C2 = C1 + 62, E5 = C2 + 6, SV = y + 442;
    // the cable: a jacket with two thin lines of light, open at both ends; four wires that end in the air (up: 1 = they look up)
    var jack = function (a, b) { return d.shape('M' + (c - 24) + ' ' + a + 'V' + b + 'H' + (c + 24) + 'V' + a, d.c.mid, 0) + d.line('M' + (c - 24) + ' ' + a + 'V' + b + 'M' + (c + 24) + ' ' + a + 'V' + b, 0, 1.6); };
    var wires = function (a, up) { var q = up ? -1 : 1; return [[-15, -27, 21], [-5, -9, 25], [5, 8, 20], [15, 26, 24]].map(function (z, i) { var p = 'M' + (c + z[0]) + ' ' + a + 'c0 ' + q * 9 + ' ' + (z[1] - z[0]) + ' ' + q * 6 + ' ' + (z[1] - z[0]) + ' ' + q * (z[2] - 6); return d.line('M' + (c + z[1]) + ' ' + (a + q * (z[2] - 6)) + 'v' + q * 7, d.c.red, 3) + d.line(p, T.INK, 7.4).replace('round', 'butt') + d.line(p, [T.BLUE, '#fff', '#8FAEE2', '#DCE6F6'][i], 4.6).replace('round', 'butt'); }).join('') + T.box(c - 26, a - (up ? 0 : 6), 52, 6, 1, '#8FAEE2', 1.3); };
    var plug = function (a) { return T.box(c - 32, a, 64, 14, 2, T.BLUE, 1.4) + d.many(5, function (i) { return d.line('M' + (c - 20 + i * 10) + ' ' + (a + 4) + 'v6', '#fff', 1.6); }); };
    var no = function (n, a) { return T.svg(d.disc(c, a + H / 2, 17, T.BLUE, 1.4)) + T.row(c - 17, a + H / 2 - 17, 34, n, 21, { c: '#fff', b: 1, w: 34, al: 'center' }); }, tag = function (a, f) { return T.svg(d.line('M' + (c + 17) + ' ' + (a + H / 2) + 'H' + u, T.BLUE, 2.4) + T.box(u, a, v, H, 4, f, 1.3)); };
    return T.top('h1', '', 'The answer in pieces') + T.top('h2', '', 'The line is cut', T.CLAY) + T.top('h3', '', 'The server sees no fault', T.CLAY) + T.top('h4', '', 'The server of your bot') + T.top('h5', '', 'The app sees the failure')
      + T.svg(jack(y + 60, C1) + jack(C2, SV)) + T.g('l1', T.svg(jack(C1 - 1, C2 + 1))) + T.g('l2', T.svg(wires(C1) + wires(C2, 1)))
      + W.map(function (q, i) { return T.g('p' + i, tag(at(i), '#fff') + no(i + 1, at(i)) + T.row(u + 16, at(i), H, q, 23)); }).reverse().join('')
      + T.g('md', T.svg(plug(y + 58)) + T.bar('m1', x, y, w, 60, '', { fill: '#C6D9F6', r: 5, sw: 1.6 }) + T.bar('m2', x, y, w, 60, '', { fill: '#F6D5CB', r: 5, sw: 1.6 }) + T.row(x + 20, y, 60, 'AI model', 25, { b: 2 }) + T.g('m3', T.row(x + w - 210, y, 60, 'connection lost', 22, { b: 1, c: T.CLAY, w: 190, al: 'right' })))
      + T.g('em', T.row(u + 16, at(4) + 8, H, 'Nothing more', 22, { c: T.MUT }))
      + T.bar('gs', u, at(4) + 8, v, H, 'Mia guesses: the month', { fill: '#F6D5CB', b: 1, c: T.CLAY, r: 4 }) + T.g('gx', T.svg(T.cross(u + v - 26, at(4) + 8 + H / 2, 12)))
      + T.g('er', tag(E5, T.BLUE) + no(5, E5) + T.row(u + 16, E5, H, 'Error: please try again', 23, { c: '#fff', b: 1 }))
      + T.svg(plug(SV - 14) + T.box(x, SV, w, 96, 5, '#C6D9F6', 1.6)) + T.g('s2', T.svg(T.box(x, SV, w, 96, 5, '#CFE8DF', 1.6)))
      + T.svg(d.line('M' + (x + 22) + ' ' + SV + 'v96M' + (x + w - 22) + ' ' + SV + 'v96', 0, 1.3) + [x + 11, x + w - 11].map(function (X) { return d.disc(X, SV + 16, 4.5, '#fff', 1.2) + d.disc(X, SV + 80, 4.5, '#fff', 1.2); }).join('') + d.many(7, function (i) { return d.line('M' + (x + w - 150 + i * 9) + ' ' + (SV + 30) + 'v36', '#8EA3C6', 2.6); }) + d.disc(x + w - 54, SV + 48, 17, '#fff', 1.6))
      + T.g('sl', T.svg(T.tick(x + w - 54, SV + 48, 17))) + T.g('s1', T.row(x + 38, SV, 96, 'Your server', 24, { b: 2 })) + T.g('s3', T.row(x + 38, SV + 10, 42, 'Your server', 24, { b: 2 }) + T.row(x + 38, SV + 48, 34, '200, success', 23, { b: 1, c: '#24613F' })) + T.g('s4', T.row(x + 38, SV + 10, 42, 'Your server', 24, { b: 2 }) + T.row(x + 38, SV + 48, 34, 'It reports the failure', 23));
  };
  // below the chat: the notice of her bank, no bubble
  var body = function (b, T) { return T.g('nb', T.t(b.x + 2, b.y + 270, 'Your bank', 19, { c: T.MUT })) + T.note('nt', b.x, b.y + 298, b.w, ['AutoPay failed:', 'no money'], 'bad') + T.line('fe', b.x, b.y + 382, b.w, 'Fee', '$25', { bad: 1 }); };
  sc = k.scr({ id: 's6', open: 1,
 pair: 'mia-phone', clean: 1, big: { x: 0 }, small: .8, body: body, tag: 'Mia, customer', app: 'Bill app', sad: [3, '@nothing'], three: [3, '@nothing'], off: [6, '@serving'], cue: { want: ['Earlier in the month', [4, '@earlier']], got: ['The end of the month', [4, '@but']] }, panel: panel,
    chat: [{ me: ['When does', 'AutoPay run?'], on: [1, '@when'] }, { from: 'Bill app', it: [span(0) + ' ' + span(1), span(2), span(3)], think: [1, '@run'], on: [2, '@autopay'] }] });
  ['@autopay', '@runs', '@automatically', '@end'].forEach(function (q, i) { sc.fade('w' + i, 0, [[2, q, 1, 160]]); });
  sc.play('h1', {}, [[3, '@lost', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[3, '@lost', { o: 1 }, 300, -200], [5, '@server', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[5, '@server', { o: 1 }, 300, -200], [6, '@serving', { o: 0 }, 200]]); sc.play('h4', { o: 0 }, [[6, '@serving', { o: 1 }, 300, -200], [7, '@report', { o: 0 }, 200]]); sc.play('h5', { o: 0 }, [[7, '@report', { o: 1 }, 300, -200]]);
  // the pieces come out of the model, one after the other
  W.forEach(function (q, i) { sc.play('p' + i, { y: -72 - i * RP, o: 0 }, [[3, '@nothing', { y: 0, o: 1 }, 500, -650 - i * 260]]); });
  sc.fade('m2', 0, [[3, '@lost', 1]]); sc.play('m3', { o: 0 }, [[3, '@lost', { o: 1 }]]); sc.fade('l1', 1, [[3, '@lost', 0]]); sc.fade('l2', 0, [[3, '@lost', 1]]);
 
  sc.play('em', { o: 0 }, [[3, '@lost', { o: 1 }], [4, '@end', { o: 0 }, 160]]); sc.play('gs', { o: 0 }, [[4, '@end', { o: 1 }, 300, -160], [7, '@report', { o: 0 }, 160]]); sc.play('gx', { o: 0 }, [[4, '@earlier', { o: 1 }], [7, '@report', { o: 0 }, 160]]);
  sc.play('nb', { in: 1 }, [[4, '@empty', {}, 300]]); sc.play('nt', { in: 1 }, [[4, '@empty', {}, 300]]); sc.play('fe', { in: 1 }, [[4, '@fee', {}, 300]]);
  sc.play('s1', {}, [[5, '@two', { o: 0 }, 160]]); sc.fade('s2', 0, [[5, '@two', 1]]); sc.play('sl', { s: .5, o: 0 }, [[5, '@two', { s: 1, o: 1 }, 260]]);
 sc.play('s3', { o: 0 }, [[5, '@two', { o: 1 }, 300, -160], [7, '@report', { o: 0 }, 160]]); sc.play('s4', { o: 0 }, [[7, '@report', { o: 1 }, 300, -160]]);
  sc.play('er', { y: 60, o: 0 }, [[7, '@report', { y: 0, o: 1 }, 500, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Serving'], ['Your bot stands behind an address,', 'and apps get their answers from it'], { on: 6, wait: '@serving+300' }, '@address', 104) + t.promise(92, 400, [['Send it in pieces', '@pieces'], ['Report a failure', '@report'], ['Know who retries', '@who']], 7) };
  };
})();

/* Step 1, the opening in three parts: Mia at the tram stop, the help chat that stops in the middle of a sentence, and behind the scene the pieces of the answer on their way from the model through the server. The line to the model breaks after piece 4. Mia guesses the rest, AutoPay finds an empty account, and the server says 200.
   At the title the last place gets a message: the answer stopped. k.d3 draws the 3D blocks of the later steps. */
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
  var W = ['AutoPay', 'runs', 'automatically', 'at the end of'], RP = 62, span = function (i) { return '<span id="s6hw' + i + '">' + W[i] + '</span>'; };
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, u = x + 62, v = w - 62, c = x + 26, at = function (i) { return y + 84 + i * RP; };
    var line = function (a, b, col, da) { return T.svg('<path d="M' + c + ' ' + a + 'V' + b + '" stroke="' + col + '" stroke-width="5"' + (da ? ' stroke-dasharray="7 8"' : '') + '/>'); };
    return T.top('h1', '', 'The answer in pieces') + T.top('h2', '', 'The line is cut', T.CLAY) + T.top('h3', '', 'The server sees no fault', T.CLAY) + T.top('h4', '', 'The app knows the end')
      + line(y + 64, at(3) + 26, T.BLUE) + T.g('l1', line(at(3) + 26, y + 412, T.BLUE)) + T.g('l2', line(at(3) + 52, y + 412, '#B24A31', 1))
      + T.g('md', T.bar('m1', x, y, w, 64, '', { fill: '#C6D9F6' }) + T.bar('m2', x, y, w, 64, '', { fill: '#F6D5CB' }) + T.row(x + 18, y, 64, 'AI model', 24, { b: 2 }) + T.g('m3', T.row(x + w - 208, y, 64, 'connection lost', 22, { b: 1, c: T.CLAY, w: 190, al: 'right' })))
      + T.svg('<path d="M' + (u + 11) + ' ' + at(4) + 'H' + (u + v - 11) + 'a11 11 0 0 1 11 11v30a11 11 0 0 1-11 11H' + (u + 11) + 'a11 11 0 0 1-11-11v-30a11 11 0 0 1 11-11Z" fill="#fff" stroke="#8496B8" stroke-width="1.5" stroke-dasharray="6 6"/>') + T.g('em', T.row(u + 18, at(4), 52, 'Nothing more', 22, { c: T.MUT }))
      + W.map(function (q, i) { return T.g('p' + i, T.svg('<circle cx="' + c + '" cy="' + (at(i) + 26) + '" r="17" fill="' + T.BLUE + '"/>') + T.row(c - 17, at(i) + 9, 34, i + 1, 21, { c: '#fff', b: 1, w: 34, al: 'center' }) + T.svg(T.box(u, at(i), v, 52, 11, '#DCE5F2', 1.2)) + T.row(u + 18, at(i), 52, q, 23)); }).reverse().join('')
      + T.bar('gs', u, at(4), v, 52, 'Mia guesses: the month', { fill: '#F6D5CB', b: 1, c: T.CLAY }) + T.g('gx', T.svg(T.cross(u + v - 28, at(4) + 26, 13)))
      + T.g('er', T.svg('<circle cx="' + c + '" cy="' + (at(4) + 26) + '" r="17" fill="' + T.BLUE + '"/>') + T.row(c - 17, at(4) + 9, 34, 5, 21, { c: '#fff', b: 1, w: 34, al: 'center' }) + T.svg(T.box(u, at(4), v, 52, 11, T.BLUE, 1.2)) + T.row(u + 18, at(4), 52, 'Error: please try again', 23, { c: '#fff', b: 1 }))
      + T.bar('sv', x, y + 412, w, 80, '', { fill: '#C6D9F6', r: 14 }) + T.g('s2', T.svg(T.box(x, y + 412, w, 80, 14, '#CFE8DF', 1.3) + T.tick(x + w - 40, y + 452, 18))) + T.g('s1', T.row(x + 18, y + 412, 80, 'Your server', 24, { b: 2 })) + T.g('s3', T.row(x + 18, y + 414, 42, 'Your server', 24, { b: 2 }) + T.row(x + 18, y + 450, 34, '200, success', 23, { b: 1, c: '#24613F' })) + T.g('s4', T.row(x + 18, y + 414, 42, 'Your server', 24, { b: 2 }) + T.row(x + 18, y + 450, 34, 'It reports the failure', 23));
  };
  // below the chat: the notice of her bank, no bubble
  var body = function (b, T) { return T.g('nb', T.t(b.x + 2, b.y + 270, 'Your bank', 19, { c: T.MUT })) + T.note('nt', b.x, b.y + 298, b.w, ['AutoPay failed:', 'no money'], 'bad') + T.line('fe', b.x, b.y + 382, b.w, 'Fee', '$25', { bad: 1 }); };
  sc = k.scr({ id: 's6', pair: 'mia-phone', clean: 1, big: { x: 0 }, small: .8, body: body, tag: 'Mia, customer', app: 'Bill app', sad: [3, '@nothing'], three: [3, '@nothing'], off: [6, '@serving'], panel: panel,
    chat: [{ me: ['When does', 'AutoPay run?'], on: [1, '@when'] }, { from: 'Bill app', it: [span(0) + ' ' + span(1), span(2), span(3)], think: [1, '@run'], on: [2, '@autopay'] }] });
  ['@autopay', '@runs', '@automatically', '@end'].forEach(function (q, i) { sc.fade('w' + i, 0, [[2, q, 1, 160]]); });
  sc.play('h1', {}, [[3, '@lost', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[3, '@lost', { o: 1 }, 300, -200], [5, '@server', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[5, '@server', { o: 1 }, 300, -200], [6, '@serving', { o: 0 }, 200]]); sc.play('h4', { o: 0 }, [[6, '@serving', { o: 1 }, 300, -200]]);
  // the pieces come out of the model, one after the other
  W.forEach(function (q, i) { sc.play('p' + i, { y: -84 - i * RP, o: 0 }, [[3, '@nothing', { y: 0, o: 1 }, 500, -650 - i * 260]]); });
  sc.fade('m2', 0, [[3, '@lost', 1]]); sc.play('m3', { o: 0 }, [[3, '@lost', { o: 1 }]]); sc.fade('l1', 1, [[3, '@lost', 0], [6, '@get', 1]]); sc.fade('l2', 0, [[3, '@lost', 1], [6, '@get', 0]]);
  sc.play('em', { o: 0 }, [[3, '@middle', { o: 1 }], [4, '@end', { o: 0 }, 160]]); sc.play('gs', { o: 0 }, [[4, '@end', { o: 1 }, 300, -160], [6, '@address', { o: 0 }, 160]]); sc.play('gx', { o: 0 }, [[4, '@earlier', { o: 1 }], [6, '@address', { o: 0 }, 160]]);
  sc.play('nb', { in: 1 }, [[4, '@empty', {}, 300]]); sc.play('nt', { in: 1 }, [[4, '@empty', {}, 300]]); sc.play('fe', { in: 1 }, [[4, '@fee', {}, 300]]);
  sc.play('s1', {}, [[5, '@two', { o: 0 }, 160]]); sc.fade('s2', 0, [[5, '@two', 1]]); sc.play('s3', { o: 0 }, [[5, '@two', { o: 1 }, 300, -160], [6, '@address', { o: 0 }, 160]]); sc.play('s4', { o: 0 }, [[6, '@address', { o: 1 }, 300, -160]]);
  sc.play('er', { y: 90, o: 0 }, [[6, '@get', { y: 0, o: 1 }, 500, -100]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Serving'], ['Your bot stands behind an address,', 'and apps get their answers from it'], { on: 6, wait: '@serving+300' }, '@address', 104) + t.promise(92, 400, [['Send it in pieces', '@pieces'], ['Report a failure', '@report'], ['Know who retries', '@who']], 7) };
  };
})();

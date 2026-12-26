/* Step 1, the opening in three parts: a customer in a cafe, the phone with a late fee that is wrong, and behind the scene two rows with the same value 0: the line of Python makes 25 of it, the line of Kotlin that looks like it keeps the 0.
   At the title the line of Python gets its repair, and the 0 stays. k.d3 has the solid pieces of the later steps. */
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
  var sc, H = 196, V = [172, 382];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, cx = x + 94, cw = 224, ex = x + w - 78, G = '#CFE8DF', R = '#F6D5CB';
    // a value: a square with a number. a line of code: a box with one or two lines
    var val = function (id, X, y, s, c, col) { return T.bar(id, X, y + 78, 62, 78, s, { fill: c, c: col, b: 2, z: 34, mid: 1 }); };
    var band = function (n, name, code) {
      var y = V[n];
      return T.g('r' + n, T.svg(T.box(x, y, w, H, 15, '#F3F6FB', 1.3) + '<path d="M' + (x + 78) + ' ' + (y + 117) + 'H' + (ex - 2) + '" stroke="' + T.BLUE + '" stroke-width="5"/>') + T.row(x + 18, y + 14, 40, name, 25, { b: 1 }) + T.row(x + w - 178, y + 14, 40, 'The fee is 0', 21, { c: T.MUT, w: 160, al: 'right' }))
        + val('a' + n, x + 16, y, '0', '#FFFFFF') + val('z' + n, x + 16, y, '0', '#C6D9F6')
        + (n ? val('o1', ex, y, '0', G) : val('o0', ex, y, '25', R, T.CLAY) + val('n0', ex, y, '0', G))
        + T.bar('k' + n, cx, y + 70, cw, 94, '', { fill: '#C6D9F6' }) + (n ? '' : T.bar('kb', cx, y + 70, cw, 94, '', { fill: R }) + T.bar('kg', cx, y + 70, cw, 94, '', { fill: G }))
        + T.g('c' + n, T.row(cx, y + 70, 94, T.mono(code), 27, { b: 1, w: cw, al: 'center' })) + (n ? '' : T.g('cn', T.t(cx, y + 86, T.mono('25 if fee is None<br>else fee'), 20.5, { b: 1, w: cw, al: 'center', lh: 1.4 })));
    };
    return T.top('h0', '', 'All tests are green') + T.top('h1', '', 'One short line') + T.top('h2', '', 'Two lines look alike') + T.top('h3', '', 'Now the zero stays')
      + band(0, 'Python', 'fee or 25') + band(1, 'Kotlin', 'fee ?: 25')
      + T.g('ok', T.svg(T.box(x, 594, w, 60, 11, '#CFE8DF', 1.2) + T.tick(x + 30, 624, 13)) + T.row(x + 56, 594, 60, 'Approved in the review', 23))
      + ['No error', 'All tests are green'].map(function (q, i) { var y = V[i]; return T.g('t' + i, T.svg(T.box(x, y, w, H, 15, '#CFE8DF', 1.3) + T.tick(x + w / 2, y + 70, 32)) + T.row(x + 20, y + 116, 50, q, 30, { b: 1, w: w - 40, al: 'center' })); }).join('');
  };
  // the page of the account: the bill, paid on time, and a late fee of 0 that turns to 25
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.t(x, y, 'Your account', 30, { b: 2 }) + T.line('b1', x, y + 52, w, 'Power bill', '$80.00') + T.line('b2', x, y + 108, w, 'Due', 'March 17') + T.line('b3', x, y + 164, w, 'Paid', 'On time', { ok: 1 }) + T.sum('f0', x, y + 226, w, 'Late fee', '$0.00') + T.sum('f1', x, y + 226, w, 'Late fee', '$25.00', { bad: 1 }) + T.mark('wr', x, y + 344, 'Wrong');
  };
  sc = k.scr({ id: 'a1', pair: 'cu1-cafe', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@twenty'], three: [3, '@program'], off: [6, '@reading'], panel: panel, field: false, ray: [1, '@you'], big: { x: 0 }, body: body });
  sc.play('b3', { in: 1 }, [[1, '@on', {}, 300]]); sc.play('f0', { in: 1 }, [[1, '@late', {}, 300], [2, '@twenty', { o: 0 }, 140, 100]]); sc.play('f0v', { x: -10, o: 0 }, [[1, '@zero', { x: 0, o: 1 }, 260]]); sc.play('f1', { o: 0 }, [[2, '@twenty', { o: 1 }, 240, -50]]); sc.play('wr', { in: 1 }, [[2, '@dollars', {}, 300]]);
  sc.play('h0', {}, [[4, '@one', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[4, '@one', { o: 1 }, 260, -170], [5, '@kotlin', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@kotlin', { o: 1 }, 260, -170], [7, '@different', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[7, '@different', { o: 1 }, 260, -170]]);
  sc.play('t0', { in: 1 }, [[3, '@error', {}, 300], [4, '@one', { o: 0 }, 180]]); sc.play('t1', { in: 1 }, [[3, '@tests', {}, 300], [5, '@kotlin', { o: 0 }, 180, 200]]);
  // the 0 goes through the line of code, and another value comes out
  [[0, [4, '@python'], [4, '@made'], 'o0'], [1, [5, '@kotlin'], [5, '@looks'], 'o1']].forEach(function (q) {
    var n = q[0], a = q[1], b = q[2];
    ['r', 'k', 'c', 'a'].forEach(function (id) { sc.play(id + n, { in: 1 }, [[a[0], a[1], {}, 320, n ? 0 : 700]].concat(id === 'c' && !n ? [[7, '@different', { o: 0 }, 160]] : [])); });
    sc.play('z' + n, { o: 0 }, [[b[0], b[1], { o: 1 }, 120], [b[0], b[1], { x: 150 }, 460, -120], [b[0], b[1], { o: 0 }, 60]]);
    sc.play(q[3], { x: -120, o: 0 }, [[b[0], b[1], { o: 1 }, 60, -620], [b[0], b[1], { x: 0 }, 460, -640]].concat(n ? [] : [[7, '@different', { o: 0 }, 200]]));
  });
  sc.play('ok', { in: 1 }, [[4, '@approved', {}, 320]]);
  sc.fade('kb', 0, [[4, '@made', 1, 300, -700], [7, '@different', 0, 200]]); sc.fade('kg', 0, [[7, '@different', 1, 300]]);
  sc.play('cn', { o: 0 }, [[7, '@different', { o: 1 }, 260, -170]]); sc.play('n0', { o: 0 }, [[7, '@different', { o: 1 }, 300, -400]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Reading', 'Python'], ['With the eyes of', 'a Kotlin developer'], { on: 6, wait: '@reading+300' }, '@eyes', 104) + t.promise(92, 462, [['What is the same', '@same'], ['Which few things are different', '@different'], ['How to find such a line', '@find']], 7) };
  };
})();

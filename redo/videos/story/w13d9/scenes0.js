/* Step 1, the opening with two phones side by side, and no panel: Alice and Bob try out the same helper with the same passcode. Alice wants to think, Bob says yes, and his yes goes to her payment. The strip below the phones says what the helper sees: one user.
   At the title a board comes: each of them has an own sign-in, the yes of Bob stops, and only the yes of Alice pays. k.d3 is for other steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio;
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
  // ---- the opening
  var sc, W = 320, PX = [452, 908], TOP = 94, PH = 432, CY = 538, BY = 602, NY = 138;
  var free = function (b, T) {
    var chat = function (n, q) { return T.bub('g' + n, q, q.y + 2, ['I ask you before', 'I pay a bill.']) + T.bub('q' + n, q, q.y + 2, ['May I pay $235?']); };
    var side = function (n, i, who, name, more) { var x = PX[i];
      return T.g(n, T.svg(k.ink.portrait(x + 74, 84, .48, who, 1, {})) + T.row(x + 106, 40, 46, name, 21.5, { b: 1 }) + T.phone('ph' + n, { x: x, y: TOP, w: W, h: PH }, 'AI helper, trial', function (q) { return chat(n, q) + more(q); })
        + T.g('c' + n, T.svg(T.box(x + 50, CY, W - 100, 42, 11, '#FFFFFF', 1.3)) + '<div class="a" id="' + T.id('x' + n) + '" style="inset:0">' + T.svg(T.box(x + 50, CY, W - 100, 42, 11, '#F6D5CB', 1.3)) + '</div>' + T.row(x + 60, CY, 42, 'Passcode 7315', 22, { b: 1, w: W - 120, al: 'center' }), x + W / 2, CY + 21)); };
    var w = PX[1] + W - PX[0], bar = function (id, s, fill, c) { return T.g(id, T.svg(T.box(PX[0], BY, w, 54, 14, fill, 1.2)) + T.row(PX[0] + 26, BY + 9, 36, s, 24, { c: c, b: 1, w: w - 52, al: 'center' })); };
    var yx = PX[0] + W - 20 - 84;
    return T.g('ln', T.svg(PX.map(function (x) { return '<path d="M' + (x + W / 2) + ' ' + (CY + 42) + 'V' + BY + '" stroke="' + T.CLAY + '" stroke-width="5"/>'; }).join('')))
      + side('a', 0, 'Alice', 'Alice, tester', function (q) { return T.bub('ta', q, q.y + 66, ['Let me think.'], 1) + T.note('pa', q.x, q.y + NY, q.w, ['Paid: $235'], 'bad') + T.g('na', T.svg(T.cross(q.x + 14, q.y + NY + 74, 13)) + T.row(q.x + 38, q.y + NY + 60, 28, 'I did not say yes', 22.5, { c: T.CLAY, b: 2 })); })
      + side('b', 1, 'Daniel', 'Bob, tester', function (q) { return T.bub('yb', q, q.y + 66, ['Yes.'], 1); })
      + bar('b1', 'Who said yes?', '#DCE5F2') + bar('b2', 'For the helper, both are one user', '#F6D5CB', T.CLAY)
      + T.g('ye', T.svg(T.box(yx, TOP + 114 + NY + 6, 76, 37, 12, T.BLUE, 0)) + T.row(yx, TOP + 114 + NY + 6, 37, 'Yes', 22, { w: 76, al: 'center', c: '#fff', b: 1 }), yx + 38, TOP + 114 + NY + 24);
  };
  // beside the title: two people, two sign-ins, one rule
  var fin = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 20, H = 138, ST = 150, py = y + 2 * ST + 6, ph = 286;
    var man = function (n, i, who, name) { var v = y + i * ST, chip = function (id, s, fill) { return T.g(id, T.svg(T.box(x + 122, v + 74, 172, 44, 11, fill, 1.2)) + T.row(x + 122, v + 74, 44, s, 21.5, { w: 172, al: 'center', b: 1 })); };
      return T.svg(T.box(x, v, w, H, 14, '#F3F6FB', 1.3) + k.ink.portrait(x + 62, v + 112, 1, who, 1, {})) + T.row(x + 122, v + 20, 44, name, 29, { b: 2 }) + chip('f' + n + '0', 'Passcode 7315', '#FFFFFF') + chip('f' + n + '1', 'Own sign-in', '#CFE8DF'); };
    var yes = function (id, i, bad) { var v = y + i * ST + 46, u = x + w - 100; return T.g(id, T.svg(T.box(u, v, 80, 46, 13, T.BLUE, 0)) + (bad ? '<div class="a" id="' + T.id(id + 'x') + '" style="inset:0">' + T.svg(T.box(u, v, 80, 46, 13, '#B24A31', 0)) + '</div>' : '') + T.row(u, v, 46, 'Yes', 25, { w: 80, al: 'center', c: '#fff', b: 2 }), u + 40, v + 23); };
    return man('a', 0, 'Alice', 'Alice') + man('b', 1, 'Daniel', 'Bob')
      + T.svg(T.box(x, py, w, ph, 14, '#DCE5F2', 1.4)) + '<div class="a" id="' + T.id('fg') + '" style="inset:0">' + T.svg(T.box(x, py, w, ph, 14, '#CFE8DF', 1.4)) + '</div>'
      + T.row(x + 22, py + 16, 34, 'The payment of Alice', 23) + T.row(x + 22, py + 56, 70, '$235', 62, { b: 2 })
      + T.svg(T.dash(x + 18, py + 144, w - 36, 54, 11)) + T.bar('fr', x + 18, py + 144, w - 36, 54, 'Rule: only Alice can say yes', { fill: '#FFFFFF', z: 24, b: 1 })
      + T.g('s0', T.row(x + 22, py + 216, 48, 'Waits for a yes', 26, { b: 1 })) + T.g('s1', T.svg(T.tick(x + 38, py + 240, 15)) + T.row(x + 66, py + 216, 48, 'Paid, with the yes of Alice', 26, { b: 1, c: '#1F5F40' }))
      + yes('yy', 1, 1) + yes('yx', 0);
  };
  sc = k.scr({ id: 'k1', pair: 'alice-phone', clean: 1, tag: 'Alice, tester', sad: [3, '@gone'], three: [0], off: [6, '@access'], cue: { want: ['$235 waits for you', [2, '@two']], got: ['Paid without your yes', [3, '@not']] }, ray: [1, '@asks'], free: free, fin: fin });
  var POP = { s: .82, o: 0 }, UP = { s: 1, o: 1 }, NO = { o: 0 }, ON = { o: 1 };
  // both phones start with the same line; then the helper asks Alice
  ['a', 'b'].forEach(function (n) { sc.play('g' + n, POP, [[1, '@asks', UP, 300], n === 'a' ? [2, '@wants', { y: -22, o: 0 }, 200, 100] : [4, '@another', NO, 20, 300]]); });
  sc.play('qa', POP, [[2, '@pay', UP, 300]]); sc.play('ta', POP, [[2, '@think', UP, 300]]); sc.play('pa', { in: 1 }, [[3, '@gone', {}, 300], [4, '@for', { s: 1.05 }, 200], [4, '@for', { s: 1 }, 260, -200]]); sc.play('na', NO, [[3, '@did', ON, 280]]);
  // Bob is pale until the story comes to him. A copy of his yes goes to the payment of Alice
  sc.play('b', { o: .4 }, [[4, '@another', ON, 320, 300]]); sc.play('qb', NO, [[4, '@another', ON, 20, 300]]); sc.play('yb', POP, [[4, '@said', UP, 300, 100]]);
  sc.play('ye', { x: PX[1] - PX[0], y: 66 - NY + 2, o: 0 }, [[4, '@took', ON, 60, 100], [4, '@took', { x: 0, y: 0 }, 900, 40]]);
  sc.play('b1', NO, [[3, '@did', ON, 260], [5, '@same', NO, 160]]); sc.play('b2', NO, [[5, '@same', ON, 260]]); sc.play('ln', NO, [[5, '@same', ON, 260]]);
  ['a', 'b'].forEach(function (n) { sc.fade('x' + n, 0, [[5, '@share', 1, 260]]); sc.play('c' + n, {}, [[5, '@one', { s: 1.08 }, 240], [5, '@passcode', { s: 1 }, 300, -200]]); });
  // the board
  ['a', 'b'].forEach(function (n, i) { sc.play('f' + n + '0', {}, [[6, '@know', NO, 160, -i * 160]]); sc.play('f' + n + '1', NO, [[6, '@know', ON, 260, -120 - i * 160]]); });
  sc.play('fr', NO, [[6, '@check', ON, 280]]); sc.play('yy', {}, [[6, '@this', { y: 96 }, 420], [6, '@can', { y: 0 }, 420, -60]]); sc.fade('yyx', 0, [[6, '@can', 1, 200, 60]]);
  sc.play('yx', {}, [[7, '@rule', { y: 326 }, 800, 100]]); sc.fade('fg', 0, [[7, '@comes', 1, 300, -380]]); sc.play('s0', {}, [[7, '@comes', NO, 160, -380]]); sc.play('s1', NO, [[7, '@comes', ON, 260, -500]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Access', 'control'], ['Know who asks, and check', 'what this person can do'], { on: 6, wait: '@access+300' }, '@know', 104) + t.promise(92, 474, [['How to check a sign-in', '@check'], ['How to find the user', '@find'], ['Which rule comes first', '@rule']], 7) };
  };
})();

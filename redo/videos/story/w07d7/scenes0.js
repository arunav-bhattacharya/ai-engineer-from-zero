/* Step 1, the opening in three parts: a customer in a waiting room, the phone with the short answer "No.", and behind the scene a gate over a road with five lamps, one for each test. The change goes through under the open gate with only the first lamp on, and on the road stands the answer with a sentence that is gone.
   At the title one command runs all five, the facts test finds the fault, the gate comes down in front of the bad change, and the sentence is back. The helpers of k.d3 are for the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, TESTS = ['Source', 'Right facts', 'Length', 'Card number', 'Refusal'];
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
  // the panel is a lifting gate over a road: five lamps, one for each test, and a barrier that runs on the two posts. It is up, so the short answer went through to the customer
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, w = B.w, y = B.y, cx = x + w / 2, L = function (i) { return cx + (i - 2) * 87; }, ly = y + 134, a = x + 34, cw = w - 68, y1 = y + 446, y2 = y + 516, H = 60, NM = ['Source', 'Right<br>facts', 'Length', 'Card<br>number', 'Refusal'];
    var dash = function (s) { return s.replace('stroke-linejoin', 'stroke-dasharray="7 6" stroke-linejoin'); }, card = function (id, v, s, o) { return T.bar(id, a, v, cw, H, s, Object.assign({ z: 24, r: 8, sw: 1.4 }, o)); };
    var lab = function (id, i, c) { return T.g(id, T.t(L(i) - 44, y + 172, NM[i], 20.5, { w: 88, al: 'center', b: 1, lh: 1.15, c: c })); };
    return T.top('h0', '', 'Your change') + T.top('h1', '1', 'of 5 tests ran') + T.top('h2', '5', 'of 5 tests ran') + T.top('h3', '', 'Bad change stopped')
      + T.svg(d.box(x + 16, y + 226, w - 32, 406, 0, C.mid, 1.2) + d.line('M' + (x + 25) + ' ' + (y + 228) + 'V' + (y + 630) + 'M' + (x + w - 25) + ' ' + (y + 228) + 'V' + (y + 630), '#fff', 3)) + T.g('ar', T.svg(d.box(cx - 4, y + 286, 8, 28, 0, '#fff', 0) + d.box(cx - 4, y + 332, 8, 28, 0, '#fff', 0) + d.shape('M' + (cx - 4) + ' ' + (y + 378) + 'h8v16h10l-14 18l-14 -18h10Z', '#fff', 0)))
      + T.svg([x, x + w - 16].map(function (v) { return d.box(v, y + 220, 16, 400, 0, '#fff', 1.5) + d.line('M' + (v + 8) + ' ' + (y + 232) + 'V' + (y + 610), 0, 1) + d.box(v - 4, y + 620, 24, 12, 2, C.mid, 1.5); }).join('') + d.box(x, y + 92, w, 134, 10, C.blue, 1.8))
      + T.svg(TESTS.map(function (q, i) { return d.disc(L(i), ly, 27, C.mid, 1.4) + d.disc(L(i), ly, 21, '#fff', 1.3); }).join('')) + TESTS.map(function (q, i) { return T.g('c' + i, T.svg(d.disc(L(i), ly, 21, i === 1 ? C.red : C.ok, 1.3))) + T.g('k' + i, T.svg((i === 1 ? T.cross : T.tick)(L(i), ly, 20.4))) + lab('l' + i, i); }).join('') + lab('f', 1, T.CLAY)
      + card('sh', y + 288, 'Shorter answers', { fill: '#fff', b: 1 }) + T.g('an', T.t(a + 2, y + 412, 'The answer', 21, { b: 1 })) + card('a0', y1, 'No.', { fill: '#fff' })
      + T.g('slot', T.svg(dash(d.box(a, y2, cw, H, 8, '#FFFFFF', 1.6, C.red))) + T.row(a + 18, y2, H, 'This sentence is gone', 23, { c: T.CLAY })) + card('fee', y2, 'Late fee: $30', { fill: C.clay, c: T.CLAY, b: 1 })
      + card('a1', y2, 'Make a new payment.', { fill: '#fff' }) + card('a2', y2, 'Make a new payment.', { fill: C.green })
      + T.g('st', card('s0', y + 288, 'Shorter answers', { fill: C.clay, c: T.CLAY, b: 1 }) + T.svg(T.cross(a + cw - 32, y + 318, 14)))
      + T.g('gate', T.svg(d.box(x + 16, y + 242, w - 32, 20, 0, C.deep, 1.5) + [50, 122, 290, 362].map(function (v) { return d.box(x + v, y + 243, 40, 18, 0, '#fff', 0); }).join('') + [x - 5, x + w - 21].map(function (v) { return d.box(v, y + 234, 26, 36, 4, C.blue, 1.5) + d.disc(v + 13, y + 252, 4.5, '#fff', 1.2); }).join('')) + T.g('no', T.svg(d.disc(cx, y + 252, 21, C.red, 1.5) + d.box(cx - 12, y + 248, 24, 8, 1, '#fff', 0))));
  };
  sc = k.scr({ open: 1, id: 'e7', pair: 'cu5-waiting', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Help bot', sad: [3, '@nothing'], three: [0], off: [7, '@eval'], cue: { want: ['Make a new payment', [4, '@make']], got: ['Only: no', [3, '@no']] }, ray: [1, '@answers'], panel: panel,
    chat: [{ from: 'Help bot', it: ['How can I help?'], think: [1, '@you'], on: [1, '@shorter'] }, { me: ['My payment', 'bounced. Will', 'you try again?'], on: [2, '@payment'] }, { from: 'Help bot', it: ['No.'], think: [2, '@again'], on: [3, '@no'] }] });
  // the change goes under the open gate with one green lamp, and then the customer gets the short answer
  sc.play('h0', {}, [[1, '@green', { o: 0 }, 160]]); sc.play('sh', { y: -20, o: 0 }, [[1, '@shorter', { y: 0, o: 1 }, 300], [2, '@live', { y: 158 }, 700], [3, '@no', { o: 0 }, 160]]);
  sc.play('an', { o: 0 }, [[3, '@no', { o: 1 }, 260, -100]]); sc.play('a0', { o: 0 }, [[3, '@no', { o: 1 }, 260, -100]]);
  sc.play('h1', { o: 0 }, [[1, '@green', { o: 1 }, 260, -100], [7, '@runs', { o: 0 }, 200, -500]]); sc.play('h2', { o: 0 }, [[7, '@runs', { o: 1 }, 260, -700], [7, '@stops', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[7, '@stops', { o: 1 }, 300, -200]]);
  // the second sentence of the answer slides out, and its empty place stays
  sc.play('a1', { o: 0 }, [[4, '@make', { x: 0, o: 1 }, 300], [4, '@gone', { x: 18, o: 0 }, 420]]); sc.play('slot', { o: 0 }, [[4, '@gone', { o: 1 }, 300, -300], [5, '@late', { o: 0 }, 200]]); sc.play('fee', { o: 0 }, [[5, '@late', { o: 1 }], [7, '@bad', { o: 0 }, 260]]); sc.play('a2', { o: 0, x: 60 }, [[7, '@change', { x: 0, o: 1 }, 520]]);
  TESTS.forEach(function (q, i) {
    var w = -i * 190; sc.fade('c' + i, 0, !i ? [[1, '@green', 1, 260]] : i === 1 ? [[6, '@finds', 1]] : i ? [[7, '@runs', 1, 260, w]] : []);
    sc.play('k' + i, { o: 0, y: 0 }, [i ? [7, '@runs', { o: 1 }, 260, w - 120] : [1, '@green', { o: 1 }, 260, -100]]);
  });
  sc.play('l1', {}, [[6, '@finds', { o: 0 }, 160]]); sc.play('f', { o: 0 }, [[6, '@finds', { o: 1 }, 260, -120]]);
  // the gate comes down, and the short answer stays in front of it
  sc.play('st', { y: -30, o: 0 }, [[7, '@stops', { y: 0, o: 1 }, 320, 160]]); sc.play('ar', {}, [[7, '@stops', { o: 0 }, 160, 200]]); sc.play('no', { o: 0 }, [[7, '@stops', { o: 1 }, 260, -240]]); sc.play('gate', {}, [[7, '@stops', { y: 120 }, 520]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Eval suite'], ['One command that runs every test', 'and stops a bad change'], { on: 7, wait: '@eval+300' }, '@command', 104) + t.promise(92, 400, [['How to build it', '@build'], ['How to read its result', '@read'], ['When it must say no', '@no']], 8) };
  };
})();

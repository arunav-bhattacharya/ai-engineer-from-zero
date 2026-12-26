/* Step 1, the opening in three parts: a customer in a waiting room, the phone with the short answer "No.", and behind the scene the answer with a sentence that is gone, above the five tests. Only the first one ran.
   At the title one command runs all five, the facts test finds the fault, the bad change stops, and the sentence is back. The helpers of k.d3 are for the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, TESTS = ['Source', 'Right facts', 'Length', 'Card number', 'Refusal'], Y = 366, H = 60;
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
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, R = x + w, dash = function (s) { return s.replace('stroke-linejoin', 'stroke-dasharray="7 6" stroke-linejoin'); };
    var right = function (y, s, c) { return T.row(R - 158, y, H - 8, s, 21, { w: 140, al: 'right', c: c, b: c === T.MUT ? 0 : 1 }); };
    return T.top('h1', '1', 'of 5 tests ran', T.CLAY) + T.top('h2', '5', 'of 5 tests ran') + T.top('h3', '', 'Bad change stopped')
      + T.t(x + 2, 163, 'The answer', 21, { c: T.MUT }) + T.t(x + 2, 332, 'Your tests', 21, { c: T.MUT }) + T.bar('a0', x, 194, w, 56, 'No.', { fill: '#DCE7F8', z: 24 })
      + T.g('slot', T.svg(dash(T.box(x, 260, w, 56, 11, '#FFFFFF', 1.4, T.CLAY))) + T.row(x + 18, 260, 56, 'This sentence is gone', 23, { c: T.CLAY })) + T.bar('fee', x, 260, w, 56, 'Late fee: $30', { fill: '#F6D5CB', z: 24, c: T.CLAY, b: 1 })
      + T.bar('a1', x, 260, w, 56, 'Make a new payment.', { fill: '#DCE7F8', z: 24 }) + T.bar('a2', x, 260, w, 56, 'Make a new payment.', { fill: '#CFE8DF', z: 24 })
      + TESTS.map(function (q, i) { var y = Y + i * H, g = i !== 1; return T.bar('t' + i, x, y, w, H - 8, '', { fill: '#F3F6FB' }) + T.bar('c' + i, x, y, w, H - 8, '', { fill: g ? '#CFE8DF' : '#F6D5CB' }) + T.row(x + 18, y, H - 8, q, 23) + (i ? T.g('n' + i, right(y, 'did not run', T.MUT)) : '')
        + T.g('k' + i, T.svg((g ? T.tick : T.cross)(R - 30, y + (H - 8) / 2, 14))) + (i === 1 ? T.g('f', right(y, 'can find it', T.CLAY)) + T.g('f2', T.row(R - 214, y, H - 8, 'fault found', 21, { w: 160, al: 'right', c: T.CLAY, b: 1 })) : ''); }).join('');
  };
  sc = k.scr({ id: 'e7', pair: 'cu5-waiting', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Help bot', sad: [3, '@nothing'], three: [4, '@before'], off: [7, '@eval'], ray: [1, '@answers'], panel: panel,
    chat: [{ from: 'Help bot', it: ['How can I help?'], think: [1, '@you'], on: [1, '@shorter'] }, { me: ['My payment', 'bounced. Will', 'you try again?'], on: [2, '@payment'] }, { from: 'Help bot', it: ['No.'], think: [2, '@again'], on: [3, '@no'] }] });
  sc.play('h1', {}, [[7, '@runs', { o: 0 }, 200, -500]]); sc.play('h2', { o: 0 }, [[7, '@runs', { o: 1 }, 260, -700], [7, '@stops', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[7, '@stops', { o: 1 }, 300, -200]]);
  // the second sentence of the answer slides out, and its empty place stays
  sc.play('a1', {}, [[4, '@gone', { x: 18, o: 0 }, 420]]); sc.play('slot', { o: 0 }, [[4, '@gone', { o: 1 }, 300, -300], [5, '@late', { o: 0 }, 200]]); sc.play('fee', { o: 0 }, [[5, '@late', { o: 1 }], [7, '@bad', { o: 0 }, 260]]); sc.play('a2', { o: 0, x: 60 }, [[7, '@change', { x: 0, o: 1 }, 520]]);
  TESTS.forEach(function (q, i) {
    var w = -i * 190; sc.fade('c' + i, i ? 0 : 1, i === 1 ? [[6, '@finds', 1]] : i ? [[7, '@runs', 1, 260, w]] : []);
    if (i) sc.play('n' + i, {}, [i === 1 ? [6, '@finds', { o: 0 }, 200] : [7, '@runs', { o: 0 }, 160, w]]);
    sc.play('k' + i, i ? { o: 0, y: 0 } : {}, i ? [[7, '@runs', { o: 1 }, 260, w - 120]] : []);
  });
  sc.play('f', { o: 0 }, [[6, '@finds', { o: 1 }, 300, -160], [7, '@runs', { o: 0 }, 160, -190]]); sc.play('f2', { o: 0 }, [[7, '@runs', { o: 1 }, 260, -340]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Eval suite'], ['One command that runs every test', 'and stops a bad change'], { on: 7, wait: '@eval+300' }, '@command', 104) + t.promise(92, 400, [['How to build it', '@build'], ['How to read its result', '@read'], ['When it must say no', '@no']], 8) };
  };
})();

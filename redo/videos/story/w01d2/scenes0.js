/* Step 1, the opening in three parts: Tom at his desk, the chat app on his laptop, and behind the scene the code as a way from Saturday to Monday. The pieces come one by one. Three of them are a made-up name: they break, and the payment falls.
   At the title the right name from the file stands there, and the payment arrives. The first part has the solid pieces that steps 7 to 9 use (k.d3). */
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
  // the same pieces for the other steps
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, PALE: PALE, WHITE: WHITE };
  // ---- the opening
  var PC = ['paydates', '.add_', 'working_', 'day'], RH = 56, GAP = 28.8, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, cw = (w - 16) / 3, card = function (id, v, a, s) { return T.g(id, T.svg(T.box(x, y + v, w, 80, 13, '#F6D5CB', 1.2)) + T.t(x + 16, y + v + 9, a, 20.5, { c: T.MUT }) + T.t(x + 16, y + v + 38, s, 24, { b: 2, c: T.CLAY })); };
    return T.svg(T.box(x, y, w, 96, 13, '#DCE5F2', 1.2)) + T.t(x + 16, y + 8, 'Bill of a customer', 20.5, { c: T.MUT }) + T.t(x + 16, y + 32, '$84', 24, { b: 2 }) + T.t(x + 16, y + 63, 'Due on Saturday', 20.5)
      + ['Sat', 'Sun', 'Mon'].map(function (q, i) { return T.bar('d' + i, x + i * (cw + 8), y + 106, cw, 54, q, { mid: 1, b: i === 2 ? 2 : 0, fill: i === 2 ? '#C6D9F6' : '#F3F6FB' }); }).join('')
      + T.g('w1', T.svg(T.box(x + w - 226, y + 176, 226, 48, 20, T.BLUE, 0)) + T.row(x + w - 226, y + 176, 48, 'Move it to Monday', 24, { c: '#fff', w: 226, al: 'center' }), x + w, y + 224)
      + T.g('w2', T.svg(T.box(x, y + 238, 212, 48, 20, '#E8EDF5', 0)) + T.row(x, y + 238, 48, 'Here is the code', 24, { w: 212, al: 'center' }), x, y + 286) + T.g('w3', T.svg(T.tick(x + 14, y + 313, 13)) + T.row(x + 38, y + 298, 30, 'Looks perfect', 22.5, { b: 2, c: '#2F7D55' }))
      + card('w4', 346, 'Your app stops', 'No such function') + card('w5', 436, 'The customer', 'Late fee: $25');
  };
  var RY = function (i) { return 60 + GAP + i * (RH + GAP); };      // the place of a piece, below Saturday
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 124, link = function (v) { return T.svg('<path d="M' + (x + 34) + ' ' + v + 'v' + GAP + '" stroke="' + T.BLUE + '" stroke-width="5"/>'); };
    return T.top('h1', '', 'The way to Monday') + T.top('h2', '', 'No such name', T.CLAY) + T.top('h3', '', 'A likely guess', T.CLAY) + T.top('h4', '', 'The right name')
      + T.bar('sat', x, y, w, 60, 'Saturday', { fill: '#C6D9F6', b: 2, z: 24 }) + T.bar('mon', x, y + 428, w, 60, '', { fill: '#C6D9F6' }) + T.bar('mong', x, y + 428, w, 60, '', { fill: '#CFE8DF' }) + T.g('mont', T.row(x + 18, y + 428, 60, 'Monday', 24, { b: 2 }))
      + PC.map(function (q, i) { var v = y + RY(i); return T.g('l' + i, link(v - GAP)) + T.g('p' + i, T.bar('a' + i, x, v, w, RH, '', { fill: '#DCE5F2' }) + (i ? T.bar('c' + i, x, v, w, RH, '', { fill: '#F6D5CB' }) : '') + T.row(x + 18, v, RH, q, 24, { b: 1 }), x + w / 2, v + RH / 2); }).join('') + T.g('l4', link(y + 428 - GAP))
      + T.g('gap', T.svg('<path d="' + T.box(x, y + 78, w, 332, 13, '').match(/d="([^"]+)"/)[1] + '" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="9 8"/>') + T.t(x + 20, y + 206, 'No way yet', 26, { b: 1, w: w - 40, al: 'center' }) + T.t(x + 20, y + 244, 'Tom needs code for it', 21, { c: T.MUT, w: w - 40, al: 'center' }))
      + [['.roll_', 'This name stands'], ['forward', 'in your file']].map(function (q, i) { var h = (3 * RH + GAP) / 2, v = y + RY(1) + i * (h + GAP); return T.g('ok' + i, link(v - GAP) + T.svg(T.box(x, v, w, h, 13, '#CFE8DF', 1.2)) + T.t(x + 18, v + 16, q[0], 25, { b: 2 }) + T.t(x + 18, v + 52, q[1], 21, { c: T.MUT }) + (i ? link(y + 428 - GAP) : '')); }).join('')
      + T.g('pay', T.svg(T.box(x + w - 98, y + 9, 84, 42, 12, T.BLUE, 0)) + '<div class="a" id="' + T.id('payc') + '" style="inset:0">' + T.svg(T.box(x + w - 98, y + 9, 84, 42, 12, '#B24A31', 0)) + '</div>' + T.row(x + w - 98, y + 9, 42, '$84', 24, { c: '#fff', b: 2, w: 84, al: 'center' }), x + w - 56, y + 30);
  };
  sc = k.scr({ id: 't1', pair: 'tom-office', clean: 1, title: 'Chat app', tag: 'Tom, developer', sad: [3, '@breaks'], three: [0], off: [6, '@llm'], ray: [1, '@payment'], x: 420, wide: 322, panelWidth: 340, shift: { x: 150 }, big: { x: 0 }, body: body, panel: panel });
  [['w1', 1, '@ask'], ['w2', 2, '@code'], ['w3', 2, '@perfect'], ['w4', 3, '@function'], ['w5', 4, '@customer']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  sc.play('h1', {}, [[3, '@function', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[3, '@function', { o: 1 }, 260, -180], [5, '@guess', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@guess', { o: 1 }, 260, -180], [6, '@one', { o: 0 }, 180]]); sc.play('h4', { o: 0 }, [[6, '@one', { o: 1 }, 260, -180]]); sc.play('gap', {}, [[2, '@writes', { o: 0 }, 260, 200]]);
  sc.play('sat', {}, []); sc.play('mon', {}, []);
  PC.forEach(function (q, i) {
    var come = [2, '@writes', { y: 0, o: 1 }, 340, -i * 620], low = 428 - (4 - i) * (RH + 5) - RY(i);      // broken: the three lie close together on Monday
    sc.play('p' + i, { y: -26, o: 0 }, i ? [come, [3, '@breaks', { y: low * .6, r: [0, -5, 4, -3][i] }, 260, -40 * i], [3, '@breaks', { y: low, r: 0 }, 260], [6, '@one', { o: 0 }, 200, 300]] : [come]);
    sc.play('l' + i, { o: 0 }, [[2, '@writes', { o: 1 }, 200, -i * 620 - 200]].concat(i ? [[3, '@breaks', { o: 0 }, 120]] : []));
    if (i) sc.fade('c' + i, 0, [[3, '@breaks', 1, 200, 120]]);
  });
  sc.play('l4', { o: 0 }, [[2, '@writes', { o: 1 }, 260, -2500], [3, '@breaks', { o: 0 }, 140]]);
  sc.play('ok0', { in: 1 }, [[6, '@one']]); sc.play('ok1', { in: 1 }, [[6, '@likely', {}, 320, -150]]);
  // the payment: over the first piece to the second one, then it falls on the broken ones, and at the end it arrives
  var TOP = 428 - 3 * (RH + 5) - 57;
  sc.play('pay', {}, [[1, '@payment', { s: 1.12 }, 200], [1, '@payment', { s: 1 }, 260], [3, '@run', { y: RY(0) - 2 }, 420], [3, '@breaks', { y: RY(1) - 2 }, 300, 340], [3, '@breaks', { y: TOP }, 380], [6, '@piece', { y: 428 }, 900, -250]]);
  sc.fade('payc', 0, [[3, '@breaks', 1, 240, -420], [6, '@piece', 0, 260]]); sc.fade('mong', 0, [[6, '@time', 1, 320, -400]]); sc.play('mont', {}, []);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['LLM'], ['A large language model:', 'it writes text one likely', 'piece at a time'], { on: 6, wait: '@llm+300' }, '@large', 104) + t.promise(92, 452, [['How it picks each piece', '@picks'], ['Why it makes up names', '@makes'], ['How to stop that', '@stop']], 7) };
  };
})();

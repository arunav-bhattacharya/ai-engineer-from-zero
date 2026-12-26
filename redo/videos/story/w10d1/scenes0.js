/* Step 1, the opening in three parts: a customer in the park, the phone with the chat, and behind the scene the support bot: a question goes in, an answer comes out, the server says OK, and the cover is closed. At the title the cover goes away: three steps, and the second one has the old page.
   k.d3 has the solid pieces of the 3D diagrams in the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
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
  var STEPS = [['Question', 'What is the late fee?'], ['Page', 'Late fee: $25'], ['Answer', 'It is $25.']], RH = 92, GAP = 14;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 128, cy = y + 78, ch = 3 * RH + 2 * GAP, mid = x + w / 2;
    return T.top('h1', '', 'The server says OK') + T.top('h2', '', 'Only the outside') + T.top('h3', '3', 'steps inside') + T.top('h4', '', 'Step 2: an old page', T.CLAY)
      + T.bar('i', x, y, w, 62, 'In', { fill: '#DCE5F2', z: 23, b: 1, right: 'What is the late fee?', rw: 300, rz: 23, rc: '#17233F', rb: 0 })
      + STEPS.map(function (q, i) { var v = cy + i * (RH + GAP); return T.g('s' + i, T.bar('b' + i, x, v, w, RH, '', { fill: '#C6D9F6', r: 14 }) + (i ? T.bar('c' + i, x, v, w, RH, '', { fill: '#F6D5CB', r: 14 }) : '') + T.svg(T.box(x + 18, v + 24, 44, 44, 22, '#fff', 1.2)) + T.row(x + 18, v + 24, 44, i + 1, 23, { b: 2, w: 44, al: 'center' }) + T.t(x + 80, v + 14, q[0], 23, { b: 2 }) + T.t(x + 80, v + 48, q[1], 23) + (i === 1 ? T.g('old', T.row(x + w - 150, v + 14, 30, 'Last year', 22, { w: 132, al: 'right', c: T.CLAY, b: 1 })) : '')); }).join('')
      + T.g('d', T.svg(T.box(x, cy, w, ch, 18, '#C6D9F6', 1.6)) + T.t(x + 20, cy + 24, 'Support bot', 28, { b: 1, w: w - 40, al: 'center' })) + T.g('ok', T.svg(T.tick(mid, cy + 158, 54)) + T.t(x + 20, cy + 232, '200 OK', 28, { b: 1, w: w - 40, al: 'center' }), mid, cy + 158) + T.g('un', T.t(x + 20, cy + 74, '?', 150, { b: 1, w: w - 40, al: 'center' }), mid, cy + 158)
      + T.bar('u', x, cy + ch + 16, w, 62, 'Out', { fill: '#DCE5F2', z: 23, b: 1, right: 'It is $25.', rw: 300, rz: 23, rc: '#17233F', rb: 0 });
  };
  sc = k.scr({ id: 'o1', pair: 'cu7-park', clean: 1, tag: 'Customer', app: 'Support bot', sad: [3, '@open'], three: [4, '@server'], off: [6, '@trace'], panel: panel,
    chat: [{ me: ['What is', 'the late fee?'], on: [1, '@what'] }, { from: 'Support bot', it: ['It is $25.'], think: [2, '@goes'], on: [2, '@comes'] }, { me: ['I paid it.'], on: [3, '@pays'] }, { it: ['$5 is still open.'], think: [3, '@new'], on: [3, '@bill'] }, { bad: 'Wrong', on: [4, '@wrong'] }] });
  sc.play('h1', {}, [[5, '@outside', { o: 0 }, 160, 300]]); sc.play('h2', { o: 0 }, [[5, '@outside', { o: 1 }, 260, 100], [6, '@shows', { o: 0 }, 160, 100]]); sc.play('h3', { o: 0 }, [[6, '@shows', { o: 1 }, 260, -100], [7, '@old', { o: 0 }, 160, 100]]); sc.play('h4', { o: 0 }, [[7, '@old', { o: 1 }, 260, -100]]);
  sc.play('u', {}, [[4, '@went', { y: -8 }, 240, 100], [4, '@went', { y: 0 }, 300]]);
  sc.play('ok', {}, [[4, '@ok', { s: 1.12 }, 220, 100], [4, '@ok', { s: 1 }, 260], [5, '@inside', { o: 0 }, 200]]); sc.play('un', { s: .7, o: 0 }, [[5, '@inside', { s: 1, o: 1 }, 320, -200], [5, '@writes', { s: 1.12 }, 260], [5, '@writes', { s: 1 }, 300], [6, '@shows', { o: 0 }, 200, 100]]);
  sc.play('d', {}, [[6, '@shows', { o: 0 }, 420, 50]]);
  STEPS.forEach(function (q, i) { sc.play('s' + i, { o: 0 }, [[6, '@shows', { o: 1 }, 60, 120]].concat(i === 1 ? [[7, '@two', { x: -8 }, 220, 100], [7, '@two', { x: 0 }, 260]] : [])); });
  sc.fade('c1', 0, [[7, '@two', 1]]); sc.fade('c2', 0, [[7, '@wrong', 1]]); sc.play('old', { o: 0 }, [[7, '@old', { o: 1 }]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Trace'], ['The record of each step', 'behind one answer'], { on: 6, wait: '@trace+350' }, '@record', 104) + t.promise(92, 400, [['How to write a trace', '@write'], ['How to find the wrong step', '@find'], ['How private data stays out', '@private']], 8) };
  };
})();

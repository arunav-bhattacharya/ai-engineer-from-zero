/* Step 1, the opening in three parts: Zoe in a job interview, the video call with the shared whiteboard, and behind the scene the points of the interviewer on an abacus: five rods for five parts, with two beads on each. Boxes and arrows fill the board, and only the beads of the flow go to the right. Then two parts are asked for, tests and cost: zero.
   At the title all beads are at the right, and each part has a number. k.d3 holds the solid pieces of the later steps. */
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
  var sc, BOX = ['App', 'Chat', 'Model', 'Queue', 'Search', 'Files', 'Users', 'Agent', 'API', 'Cache', 'Store', 'Log'], BW = 80, BG = 15, BH = 48, BP = 67, PART = [['Assumptions', '60 a day'], ['Flow', '4 steps'], ['Tests', '20 old bugs'], ['Failures', 'Post nothing'], ['Cost', '$0.03 each']], CL = ['20:00', '15:00', '10:00', '5:00', '0:00'];
  // the way from box to box: one line of the board after the other, like a snake
  var at = function (i) { var r = Math.floor(i / 3), c = i % 3; return [r % 2 ? 2 - c : c, r]; };
  // the call: the two people, the spoken words, and the shared whiteboard
  var body = function (b, T) {
    var y = b.y + 118, v = y + 106, h = b.y + b.h - v, X0 = b.x + (b.w - 3 * BW - 2 * BG) / 2, bx = function (i) { return X0 + at(i)[0] * (BW + BG); }, by = function (i) { return v + 50 + at(i)[1] * BP; }, say = function (id, who, l) { return T.says(id, b.x, y, b.w, who, l, { me: who === 'Zoe', h: 96 }); };
    var arrow = function (i) { var a = at(i), c = at(i + 1), d = 'M', X = bx(i), Y = by(i); if (a[1] === c[1]) { var rgt = c[0] > a[0], p = rgt ? X + BW : X, q = rgt ? p + BG - 3 : p - BG + 3, s = rgt ? -7 : 7; d += p + ' ' + (Y + BH / 2) + 'H' + q + 'm' + s + ' -5l' + -s + ' 5l' + s + ' 5'; } else d += (X + BW / 2) + ' ' + (Y + BH) + 'v' + (BP - BH - 3) + 'm-5 -7l5 7l5 -7'; return '<path d="' + d + '" fill="none" stroke="' + T.BLUE + '" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>'; };
    return CL.map(function (q, i) { return T.time('c' + i, b, q, { bad: i === 4 }); }).join('') + T.video(b, ['cu2', 'Zoe'], ['Interviewer', 'Zoe'], { talk: 1 })
      + say('w0', 'Interviewer', ['Hello, Zoe.', 'Let us start.']) + say('w1', 'Interviewer', ['Design an AI system', 'in twenty minutes.']) + say('w2', 'Interviewer', ['The time is over.']) + say('w3', 'Interviewer', ['How do you test it?', 'What does it cost?']) + say('w4', 'Zoe', ['Hmm ...'])
      + '<div class="a hand" style="inset:0">' + T.svg(T.box(b.x, v, b.w, h, 12, '#FFFFFF', 1.4) + BOX.map(function (_, i) { return T.dash(bx(i), by(i), BW, BH, 10, '#B4C3DE'); }).join('')) + T.row(b.x + 14, v + 10, 32, 'Shared whiteboard', 22, { c: T.MUT })
      + BOX.map(function (q, i) { return T.g('b' + i, T.svg(i ? arrow(i - 1) : '') + T.bar('', bx(i), by(i), BW, BH, q, { fill: '#C6D9F6', mid: 1, z: 22 })); }).join('') + '</div>';
  };
  // behind the scene: an abacus, with one rod for each part and two beads on it. A bead at the right is a point
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 90, F = 20, il = x + F, iw = 350 - 2 * F, RH = 100, Y = function (i) { return y + F + 1 + i * RH; };
    var bead = function (i, n) { var a = il + 14 + n * 36, v = Y(i) + 68, one = function (f, c) { return T.svg(d.shape('M' + (a + 9) + ' ' + (v - 21) + 'h12q11 21 0 42h-12q-11-21 0-42z', f, 1.5) + d.line('M' + (a + 5) + ' ' + v + 'h20', c, 1.3)); }, lay = function (id, f) { return '<div class="a" id="' + T.id(id + i + n) + '" style="inset:0">' + one(f, '#fff') + '</div>'; };
      return T.g('k' + i + n, one('#fff', d.c.grey) + (i === 1 ? lay('u', T.BLUE) : '') + (i === 2 || i === 4 ? lay('e', d.c.red) : '') + lay('o', d.c.ok)); };
    return T.top('h0', '', 'The score of each part') + T.top('h1', '', 'One zero is a no', T.CLAY) + T.top('h2', '', 'Five parts, all full')
      + T.svg(T.box(x, y, 350, 542, 10, d.c.mid, 1.8) + T.box(il, y + F, iw, 502, 3, '#fff', 1.5) + [[10, 10], [340, 10], [10, 532], [340, 532]].map(function (q) { return d.disc(x + q[0], y + q[1], 4, '#fff', 1.2); }).join(''))
      + PART.map(function (q, i) { var v = Y(i), hot = i === 2 || i === 4;
        return (hot ? T.g('x' + i, T.svg(T.box(il + 1, v, iw - 2, RH, 0, '#F6D5CB', 0))) : '') + T.g('g' + i, T.svg(T.box(il + 1, v, iw - 2, RH, 0, '#E3F1EA', 0)))
          + T.svg((i ? d.line('M' + il + ' ' + v + 'h' + iw, '#C3D1E8', 1.2) : '') + T.box(il, v + 65, iw, 6, 0, d.c.blue, 1.2) + [il - 7, il + iw].map(function (X) { return T.box(X, v + 60, 7, 16, 1, '#fff', 1.2); }).join(''))
          + T.g('n' + i, T.row(il + 16, v + 8, 34, q[0], 24, { b: 1 })) + (hot ? T.g('z' + i, T.row(il + 16, v + 8, 34, q[0], 24, { b: 1, c: T.CLAY })) + T.g('q' + i, T.row(il + iw - 82, v + 5, 48, '0', 44, { b: 2, c: T.CLAY, w: 66, al: 'right' })) : '')
          + T.g('p' + i, T.row(il + iw - 176, v + 8, 34, q[1], 24, { b: 2, w: 160, al: 'right' })) + bead(i, 0) + bead(i, 1); }).join('');
  };
  sc = k.scr({ id: 'g1', open: 1, pair: 'zoe-meeting', clean: 1, title: 'Video call', tag: 'Zoe, developer', sad: [4, '@test'], three: [0], off: [6, '@better'], cue: { want: ['A test and a cost', [4, '@test']], got: ['Only boxes', [5, '@no']] }, ray: [0, ''], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, body: body, panel: panel });
  // the clock runs down while she draws
  [[2, '@draw'], [2, '@arrows'], [2, '@other'], [3, '@time']].forEach(function (q, i, A) { sc.play('c' + i, i ? { o: 0 } : {}, (i ? [[A[i - 1][0], A[i - 1][1], { o: 1 }, 10, -300]] : []).concat([[q[0], q[1], { o: 0 }, 10, -300]])); }); sc.play('c4', { o: 0 }, [[3, '@time', { o: 1 }, 10, -300]]);
  // who speaks, and the words
  sc.play('talk0', {}, [[2, '@you', { o: 0 }, 200], [3, '@time', { o: 1 }, 200], [5, '@you', { o: 0 }, 200]]); sc.play('talk1', { o: 0 }, [[2, '@you', { o: 1 }, 200], [3, '@time', { o: 0 }, 200], [5, '@you', { o: 1 }, 200]]);
  [['w0', null, [1, '@twenty']], ['w1', [1, '@twenty'], [3, '@time']], ['w2', [3, '@time'], [4, '@how']], ['w3', [4, '@how'], [5, '@no']], ['w4', [5, '@no'], null]].forEach(function (q) { sc.play(q[0], q[1] ? { y: 10, o: 0 } : {}, (q[1] ? [[q[1][0], q[1][1], { y: 0, o: 1 }, 280, -60]] : []).concat(q[2] ? [[q[2][0], q[2][1], { o: 0 }, 160, 120]] : [])); });
  // twelve boxes fill the board
  BOX.forEach(function (_, i) { sc.play('b' + i, { in: 1 }, [i < 10 ? [2, '@draw', {}, 260, -i * 330] : [3, '@page', {}, 260, 200 - (i - 10) * 330]]); });
  // the beads: two points for the flow, and two zeros. At the title all go to the right
  var GO = 214;
  PART.forEach(function (_, i) { var hot = i === 2 || i === 4, w = [4, i === 2 ? '@test' : '@cost'], end = -140 - i * 240;
    sc.play('g' + i, { o: 0 }, [[6, '@five', { o: 1 }, 300, end]]); sc.play('p' + i, { o: 0 }, [[6, '@five', { o: 1 }, 300, end - 160]]);
    sc.play('n' + i, {}, hot ? [w.concat([{ o: 0 }, 160]), [6, '@five', { o: 1 }, 200, end]] : []);
    if (hot) { sc.play('q' + i, { in: 1 }, [[5, '@no'], [6, '@five', { o: 0 }, 160, end]]); sc.play('x' + i, { o: 0 }, [w.concat([{ o: 1 }, 300]), [6, '@five', { o: 0 }, 200, end]]); sc.play('z' + i, { o: 0 }, [w.concat([{ o: 1 }, 300]), [5, '@parts', { x: -6 }, 90, 20], [5, '@parts', { x: 6 }, 120], [5, '@parts', { x: 0 }, 90], [6, '@five', { o: 0 }, 160, end]]); }
    [0, 1].forEach(function (n) { var at = n ? '@boxes' : '@other';
      sc.play('k' + i + n, {}, [i === 1 ? [2, at, { x: GO }, 460] : [6, '@five', { x: GO }, 460, end - (n ? 0 : 90)]]); if (i === 1) sc.fade('u1' + n, 0, [[2, at, 1, 300]]); if (hot) sc.fade('e' + i + n, 0, [w.concat([1, 300]), [6, '@five', 0, 200, end]]); sc.fade('o' + i + n, 0, [[6, '@five', 1, 300, end]]); });
  });
  sc.play('h0', {}, [[5, '@no', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@no', { o: 1 }, 260, -170], [6, '@better', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@five', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Five-part', 'design'], ['The same five parts,', 'and none of them empty'], { on: 6, wait: '@better+500' }, '@same', 104) + t.promise(92, 462, [['The five parts', '@parts'], ['How a script gives points', '@script'], ['How to talk about it', '@talk']], 7) };
  };
})();

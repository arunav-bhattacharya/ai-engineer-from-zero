/* Step 1, the opening in three parts: Zoe in a job interview, the video call with the shared whiteboard, and behind the scene the score sheet of the interviewer: five parts with two points each. Boxes and arrows fill the board, and only the flow gets its points. Then two parts are asked for, tests and cost: zero.
   At the title the sheet has five full parts, each with a number. k.d3 holds the solid pieces of the later steps. */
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
  var sc, BOX = ['App', 'Chat', 'Model', 'Queue', 'Search', 'Files', 'Users', 'Agent', 'API', 'Cache', 'Store', 'Log'], BW = 80, BG = 15, BH = 48, BP = 67, PART = [['Assumptions', '60 a day'], ['Flow', '4 steps'], ['Tests', '20 old bugs'], ['Failures', 'Post nothing'], ['Cost', '$0.03 each']], PP = 99, PH = 89, CL = ['20:00', '15:00', '10:00', '5:00', '0:00'];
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
  // behind the scene: the sheet with two points for each part
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y0 = 168, dot = function (i, n, c) { return T.svg('<circle cx="' + (x + w - 72 + n * 38) + '" cy="' + (y0 + i * PP + PH / 2) + '" r="13" fill="' + (c || '#FFFFFF') + '" stroke="' + (c ? T.INK : '#8EA3C6') + '" stroke-width="' + (c ? 1.2 : 2) + '"' + (c ? '' : ' stroke-dasharray="5 4"') + '/>'); };
    return T.top('h0', '', 'The score sheet') + T.top('h1', '', 'One zero is a no', T.CLAY) + T.top('h2', '', 'Five parts, all full')
      + PART.map(function (q, i) { var y = y0 + i * PP; return T.bar('r' + i, x, y, w, PH, '', { r: 13 }) + T.g('n' + i, T.row(x + 20, y, PH, q[0], 27, { b: 1 }) + dot(i, 0) + dot(i, 1)) + (i === 1 ? T.g('f0', dot(i, 0, T.BLUE)) + T.g('f1', dot(i, 1, T.BLUE)) : '')
        + (i === 2 || i === 4 ? T.g('x' + i, T.svg(T.box(x, y, w, PH, 13, '#F6D5CB', 1.4)) + T.row(x + 20, y, PH, q[0], 27, { b: 1, c: T.CLAY }) + T.row(x + w - 90, y, PH, '0', 46, { b: 2, c: T.CLAY, w: 66, al: 'right' }), x + w / 2, y + PH / 2) : '')
        + T.g('p' + i, T.svg(T.box(x, y, w, PH, 13, '#CFE8DF', 1.4)) + T.t(x + 20, y + 9, q[0], 22, { c: T.MUT }) + T.t(x + 20, y + 40, q[1], 29, { b: 1 }) + dot(i, 0, '#2F7D55') + dot(i, 1, '#2F7D55'), x + w / 2, y + PH / 2); }).join('');
  };
  sc = k.scr({ id: 'g1', pair: 'zoe-meeting', clean: 1, title: 'Video call', tag: 'Zoe, developer', sad: [4, '@test'], three: [0], off: [6, '@better'], ray: [0, ''], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, body: body, panel: panel });
  // the clock runs down while she draws
  [[2, '@draw'], [2, '@arrows'], [2, '@other'], [3, '@time']].forEach(function (q, i, A) { sc.play('c' + i, i ? { o: 0 } : {}, (i ? [[A[i - 1][0], A[i - 1][1], { o: 1 }, 10, -300]] : []).concat([[q[0], q[1], { o: 0 }, 10, -300]])); }); sc.play('c4', { o: 0 }, [[3, '@time', { o: 1 }, 10, -300]]);
  // who speaks, and the words
  sc.play('talk0', {}, [[2, '@you', { o: 0 }, 200], [3, '@time', { o: 1 }, 200], [5, '@you', { o: 0 }, 200]]); sc.play('talk1', { o: 0 }, [[2, '@you', { o: 1 }, 200], [3, '@time', { o: 0 }, 200], [5, '@you', { o: 1 }, 200]]);
  [['w0', null, [1, '@twenty']], ['w1', [1, '@twenty'], [3, '@time']], ['w2', [3, '@time'], [4, '@how']], ['w3', [4, '@how'], [5, '@no']], ['w4', [5, '@no'], null]].forEach(function (q) { sc.play(q[0], q[1] ? { y: 10, o: 0 } : {}, (q[1] ? [[q[1][0], q[1][1], { y: 0, o: 1 }, 280, -60]] : []).concat(q[2] ? [[q[2][0], q[2][1], { o: 0 }, 160, 120]] : [])); });
  // twelve boxes fill the board
  BOX.forEach(function (_, i) { sc.play('b' + i, { in: 1 }, [i < 10 ? [2, '@draw', {}, 260, -i * 330] : [3, '@page', {}, 260, 200 - (i - 10) * 330]]); });
  // the sheet: two points for the flow, and two zeros
  sc.play('f0', { s: 1, o: 0 }, [[2, '@boxes', { o: 1 }, 240], [6, '@five', { o: 0 }, 160]]); sc.play('f1', { o: 0 }, [[2, '@other', { o: 1 }, 240], [6, '@five', { o: 0 }, 160]]);
  [[2, '@test'], [4, '@cost']].forEach(function (q) { sc.play('x' + q[0], { in: 1 }, [[4, q[1], {}, 320], [5, '@parts', { x: -8 }, 90, 20], [5, '@parts', { x: 8 }, 120], [5, '@parts', { x: 0 }, 90], [6, '@five', { o: 0 }, 200, -q[0] * 240]]); });
  PART.forEach(function (_, i) { sc.play('n' + i, {}, [i === 2 || i === 4 ? [4, i === 2 ? '@test' : '@cost', { o: 0 }, 160, 80] : [6, '@five', { o: 0 }, 160, -i * 240]]); sc.play('r' + i, {}, []); sc.play('p' + i, { in: 1 }, [[6, '@five', {}, 340, -140 - i * 240]]); });
  sc.play('h0', {}, [[5, '@no', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@no', { o: 1 }, 260, -170], [6, '@better', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@five', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Five-part', 'design'], ['The same five parts,', 'and none of them empty'], { on: 6, wait: '@better+500' }, '@same', 104) + t.promise(92, 462, [['The five parts', '@parts'], ['How a script gives points', '@script'], ['How to talk about it', '@talk']], 7) };
  };
})();

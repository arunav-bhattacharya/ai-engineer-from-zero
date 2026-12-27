/* Step 1, the opening in three parts: Zoe in a meeting room, the window on her laptop (first the email of the recruiter, then the live coding call with a dark editor), and behind the scene the interview loop as a staircase: three steps, one for each round, each with a place for the rule about AI. Her assistant stands on the first one. It goes up to the second one, turns to clay and goes off the stairs.
   At the title each step gets its rule. k.d3 holds the solid pieces of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, sc, N = ['Task for home', 'Live coding', 'System design'], RULE = ['AI: yes', 'AI: no', 'AI: ask first'], STEP = 176, GO = 48;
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
  // the panel is a staircase from the side: step 1 is the lowest one, each next one starts GO further to the right and STEP higher
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, R = B.x + B.w, F = B.y + 632, SW = 226, SH = 84, X = function (i) { return x + i * GO; }, V = function (i) { return F - (i + 1) * STEP; }, one = function (id, s, c) { return T.top(id, '', s, c); };
    var mid = function (id, i, s, c) { return T.g(id, T.row(X(i) + 14, V(i) + 72, SH, s, 26, { b: 1, w: SW, al: 'center', c: c })); };
    return one('h1', 'The interview loop') + one('h2', 'One rule was open', T.CLAY) + one('h3', 'Yes, no, or ask first')
      + N.map(function (q, i) { var a = X(i), v = V(i), slot = function (id, s, o) { return T.bar(id, a + 14, v + 72, SW, SH, s, Object.assign({ r: 4 }, o)); };
        return T.g('z' + i, T.svg(T.box(a, v + 11, R - a, STEP - 11, 0, d.c.blue, 1.6) + T.box(a - 6, v, R - a + 6, 13, 2, d.c.mid, 1.6)) + T.t(a + 16, v + 27, q, 26, { b: 1 }) + T.svg(T.dash(a + 14, v + 72, SW, SH, 4)) + mid('q' + i, i, 'AI: ?', T.MUT) + (i === 1 ? slot('no', '', { fill: '#F6D5CB' }) + mid('n1', i, 'Not allowed', T.CLAY) + mid('n2', i, 'Now you, alone', T.CLAY) : '')
        + slot('r' + i, RULE[i], { fill: '#CFE8DF', b: 2, z: 28, mid: 1 }), a + 20, v); }).join('')
      + T.g('me', T.bar('m0', x + 14, V(0) + 72, SW, SH, '', { fill: T.BLUE, r: 4 }) + T.bar('m1', x + 14, V(0) + 72, SW, SH, '', { fill: '#B24A31', r: 4 }) + T.row(x + 14, V(0) + 72, SH, 'AI assistant', 27, { b: 2, c: '#fff', w: SW, al: 'center' }), x + 14 + SW / 2, V(0) + 72 + SH / 2);
  };
  // the window: the mail with the first task and her reply, then the call. The assistant opens over the editor and must go
  var body = function (b, T) {
    var y = b.y + 118, e = y + 106, eh = b.y + b.h - e, r = b.y + 276, ln = function (a, z) { var q = ''; for (; a <= z; a++) q += T.ed('l' + a, b.x + 16, e + 46 + (a - 1) * 32, a, a === 1 ? '<span style="color:' + T.kw.key + '">def</span> total(bills):' : ''); return q; };
    return T.ttl('t1', b, 'Mail') + T.ttl('t2', b, 'Video call')
      + T.g('ml', T.mail(b, 'From', 'Recruiter', 'Your first task') + T.t(b.x, b.y + 122, 'Hello Zoe,', 23) + T.g('p1', T.t(b.x, b.y + 154, 'the first task is for home.', 23)) + T.g('p2', T.t(b.x, b.y + 202, 'AI tools are welcome.', 23, { b: 1 }))
        + T.svg('<path d="M' + b.x + ' ' + (r - 18) + 'h' + b.w + '" stroke="#C6D1E4" stroke-width="1.4"/>') + T.row(b.x, r - 6, 40, 'Your reply', 22, { c: T.MUT }) + T.svg(T.dash(b.x + 1, r + 44, b.w - 2, 132, 12))
        + T.g('fi', T.svg(T.box(b.x, r + 43, b.w, 134, 12, '#C6D9F6', 1.3) + '<path d="M' + (b.x + 22) + ' ' + (r + 78) + 'h26l14 14v48h-40z" fill="#fff" stroke="' + T.INK + '" stroke-width="1.6" stroke-linejoin="round"/>') + T.t(b.x + 82, r + 76, 'my_task.zip', 24, { b: 1 }) + T.t(b.x + 82, r + 109, 'It works', 22, { c: '#1F5B3E', b: 1 }))
        + T.btn('b0', b.x, r + 196, b.w, 'Send') + T.btn('b1', b.x, r + 196, b.w, 'Sent', { ok: 1 }))
      + T.g('vc', T.run(b, '4:05') + T.video(b, ['cu2', 'Zoe'], ['Interviewer', 'Zoe'], { talk: 1 }) + T.says('s1', b.x, y, b.w, 'Interviewer', ['Please write this', 'code, live.']) + T.says('s2', b.x, y, b.w, 'Interviewer', ['Not in this round.', 'Please close it.'])
        + T.win('ed', b.x, e, b.w, eh, 'total.py', { dark: 1 }, ln(1, 4) + T.g('lo', ln(5, 8)) + T.g('cu', T.svg('<path d="M' + (b.x + 100) + ' ' + (e + 84) + 'v20" stroke="#D5D9E2" stroke-width="2.4" stroke-linecap="round"/>')))
        + T.win('ai', b.x + 12, e + 178, b.w - 24, eh - 190, 'AI assistant', {}, T.t(b.x + 30, e + 232, 'I can write it', 23) + T.t(b.x + 30, e + 264, 'for you.', 23)));
  };
  sc = k.scr({ id: 'k3', open: 1, pair: 'zoe-meeting', clean: 1, title: ' ', tag: 'Zoe, developer', sad: [4, '@stops'], three: [0], off: [6, '@interview'], cue: { want: ['With the assistant', [3, '@assistant']], got: ['Not in this round', [4, '@not']] }, x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, ray: [0, ''], body: body, panel: panel });
  [['t1', 0], ['ml', 0], ['t2', 1], ['vc', 1]].forEach(function (q) { sc.play(q[0], q[1] ? { o: 0 } : {}, [[3, '@week', { o: q[1] }, 260, q[1] ? -240 : 0]]); });
  sc.play('p1', { in: 1 }, [[1, '@first']]); sc.play('p2', { in: 1 }, [[2, '@use']]); sc.play('fi', { in: 1 }, [[2, '@do']]); sc.play('b0', {}, [[2, '@goes', { o: 0 }, 160]]); sc.play('b1', { o: 0 }, [[2, '@goes', { o: 1 }, 200, -120]]);
  sc.play('s1', { in: 1 }, [[3, '@live'], [4, '@stops', { o: 0 }, 160]]); sc.play('s2', { in: 1 }, [[4, '@not']]); sc.play('talk1', { o: 0 }, []); sc.play('talk0', { o: 0 }, [[3, '@live', { o: 1 }, 200], [3, '@open', { o: 0 }, 200], [4, '@not', { o: 1 }, 200], [5, '@never', { o: 0 }, 200]]);
  sc.play('ai', { y: 30, o: 0 }, [[3, '@same', { y: 0, o: 1 }, 380], [4, '@round', { s: .9, o: 0 }, 260, -300]]); sc.play('lo', {}, [[3, '@same', { o: 0 }, 160, 60], [4, '@round', { o: 1 }, 240, -420]]);
  sc.play('cu', {}, [[3, '@live'], [4, '@interviewer'], [5, '@never']].reduce(function (a, q) { for (var n = 0; n < 6; n++) a.push([q[0], q[1], { o: n % 2 }, 10, -n * 460]); return a; }, []));
  // behind the scene
  sc.play('q0', {}, [[2, '@use', { o: 0 }, 160, 200]]); sc.play('q1', {}, [[3, '@open', { o: 0 }, 160, 0]]); sc.play('q2', {}, [[6, '@rounds', { o: 0 }, 160, 160]]);
  sc.play('me', { y: -40, o: 0 }, [[2, '@use', { y: 0, o: 1 }, 460], [3, '@open', { x: 0, y: -STEP }, 480], [3, '@open', { x: GO }, 320, -480], [4, '@not', { x: GO + 9 }, 90], [4, '@not', { x: GO - 9 }, 110, -90], [4, '@not', { x: GO }, 90, -200], [4, '@round', { x: -56, y: -STEP + 18, o: 0 }, 420, 100]]);
  sc.fade('m1', 0, [[4, '@not', 1, 200]]); sc.play('n1', { o: 0 }, [[4, '@round', { o: 1 }, 260, -260], [5, '@alone', { o: 0 }, 140, -200]]); sc.play('n2', { o: 0 }, [[5, '@alone', { o: 1 }, 240, -360], [6, '@set', { o: 0 }, 160, 160]]); sc.play('z1', { in: 1 }, [[1, '@job', {}, 380]]); sc.play('z2', { in: 1 }, [[1, '@engineer', {}, 380]]); sc.play('no', { o: 0 }, [[4, '@round', { o: 1 }, 260, -260], [6, '@set', { o: 0 }, 160, 160]]);
  ['@full', '@set', '@rounds'].forEach(function (q, i) { sc.play('r' + i, { o: 0 }, [[i ? 6 : 3, i ? q : '@open', { o: 1 }, 280, i ? 0 : -260]]); });
  sc.play('h1', {}, [[6, '@one', { o: 0 }, 160], [6, '@interview', { o: 1 }, 240, -120], [6, '@set', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@one', { o: 1 }, 240, -180], [6, '@interview', { o: 0 }, 140]]); sc.play('h3', { o: 0 }, [[6, '@set', { o: 1 }, 240, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Interview', 'loop'], ['All rounds for one job,', 'each with its own rule'], { on: 6, wait: '@interview+500' }, '@full', 104) + t.promise(92, 462, [['Map the loop', '@map'], ['Find the open rules', '@open'], ['Know what to ask', '@ask']], 7) };
  };
})();

/* Steps 3, 10 and 13: the diagrams with depth. The track of the opening comes back (parts-d3.js), and the list grows as a row of solid blocks. */
(function () {
  var k = KIT, S = k.S, v = k.studio, x = k.trk, w = k.work, d = k.d3, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd;
  var label = k.label;

  // step 3: the agent goes along the track, and each station says what comes next
  S[3] = function () {
    var s = '', P = { x: 640, y: 338, rx: 58, s: .86 }, W = 236, Q = [['Read fees.py', 'Line 2 is wrong', 3, '@reads', '@line', 112, 226], ['Change line 2', 'Is it right now?', 4, '@changes', '@only', 932, 226]], slot = function (X, Y, o) { return part('<rect x="' + X + '" y="' + Y + '" width="' + W + '" height="94" rx="14" fill="none" stroke="#B9C5DA" stroke-width="2" stroke-dasharray="8 7"/>' + text(X + W / 2, Y + 56, '?', { a: 'middle', s: 'font-size:28px;font-weight:650;fill:#8793AC' }), KP(o)); };
    s += v.scene(v.shade('t3f', 760, 200, .14) + x.html('t3'), { on: 0 }, 't3c', [2600, '50% 40%']);
    Q.forEach(function (q) { s += slot(q[5], q[6], { on: 0, off: q[2] + q[3] }) + d.duo(q[5], q[6], W, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, '#8DA3C4', { c: 'k' }, { on: q[2], wait: q[4] }); });
    s += slot(522, 500, { on: 0, off: '2@runs' }) + d.duo(522, 500, W, 'Run the tests', 'Red: fees.py', { on: 2, off: '4@test', now: ['2@runs'], wait: '@runs' }, '#8DA3C4', { c: 'k' }, { on: 2, off: '4@test', wait: '@file' }) + d.duo(522, 500, W, 'Run the tests', 'Red or green', { on: 4, now: ['4@test'], wait: '@test' }, '#8DA3C4', { c: 'k' }, { on: 4, wait: '@shows' });
    s += w.tag('Still red? Go on', 900, 547, { on: 5, now: ['5@red'], wait: '@red' }) + w.tag('4 steps, or 10? Nobody knows before the start', 640, 625, { on: 6, now: ['6@nobody'], wait: '@nobody' });
    var at = [52, 52, 90, 200, 450, 450, 450], rest = function (n) { v.move('t3f', false, [[0, { x: P.x, y: P.y + 46, z: -60, rx: P.rx, s: 1 }]]); x.stand('t3', P, at[n]); };
    return { s: s, go: {
      0: function () { rest(0); }, 1: function () { rest(1); },
      2: function (mv) { rest(2); if (mv) { var a = L(2, '@runs', 250); x.go('t3', P, [[0, 52], [a, 52], [a + 600, 90]]); } },
      3: function (mv) { rest(3); if (mv) { var a = L(3, '@reads', 350); x.go('t3', P, [[0, 90], [a, 90], [a + 1000, 200]]); } },
      4: function (mv) { rest(4); if (mv) { var a = L(4, '@changes', 350), b = Math.max(a + 1300, L(4, '@test', 350)); x.go('t3', P, [[0, 200], [a, 200], [a + 1000, 340], [b, 340], [b + 900, 450]]); } },
      5: function (mv) { rest(5); if (mv) { var a = L(5, '@red', 100); x.go('t3', P, [[0, 90], [a, 90], [a + 2400, 450]]); } },
      6: function () { rest(6); }
    } };
  };

  // step 10: each call sends the old blocks again, and one new block
  S[10] = function () {
    var s = '', X = 300, z = .84, H = 58, y = function (i) { return 238 + i * 96; }, V = [495, 171, 115], T = [495, 666, 781], N = ['First call', 'Second call', 'Third call'], W = ['@first', '@second', '@third'], ON = [4, 5, 5], i, j, G = [], blocks = '';
    s += part(label(0, 146, 'Each call sends the full list again', null, { left: 96 }), { on: 2, now: ['2@full', '2@pay'], wait: '@sends' }) + part(label(0, 146, 'The model keeps nothing', null, { right: 1184 }), { on: 1, off: 3, now: ['1@keeps'], wait: '@keeps' }) + part(label(0, 146, '1 token = a small piece of text', null, { right: 1184 }), { on: 3, now: ['3@token'], wait: '@token' });
    var pose = function (r, c) { var P = { x: X + T[r] * z / 2, y: y(r), rx: -15, ry: -8 }, a = V.slice(0, c).reduce(function (p, q) { return p + q; }, 0); return v.on(P, { x: -T[r] * z / 2 + (a + V[c] / 2) * z, y: 0, z: 0 }); };
    for (i = 0; i < 3; i++) for (j = 0; j <= i; j++) { G.push([i, j]); blocks += v.solid('l' + i + j, j === i ? (i ? '+ ' : '') + V[j] : V[j] + ' again', V[j] * z - 5, H, j === i ? 'blue' : 'sky', { d: 40, fs: j === 1 && i > 1 ? 22 : 24 }); }
    s += v.scene(blocks, { on: 0 }, 'l10c', [2600, '40% 45%']);
    s += N.map(function (c, i) { return part(text(96, y(i) + 8.4, c, B), KP({ on: 1, wait: i * 400 })) + part(text(X + T[i] * z + 34, y(i) + 8.4, T[i] + ' tokens', B), KP({ on: ON[i], wait: i ? L(5, W[i]) + [0, 500, 1250][i] : W[i] })); }).join('');
    s += part('<path d="M96,496 H1184" stroke="#C3CAD8" stroke-width="1.6"/>' + text(96, 546, 'One run') + text(X, 546, '1,942 tokens', B), KP({ on: 6, now: ['6@two'], wait: '@three' })) + part(label(0, 538, 'for three short calls', null, { left: X + 190 }), { on: 6, now: ['6@short'], wait: '@short' }) + w.note(96, 610, 'Real run of a small model on our computer', { on: 4, wait: '@first' });
    var rest = function (n) { G.forEach(function (g) { v.move('l' + g[0] + g[1], false, [[0, n >= when(g) ? pose(g[0], g[1]) : x.GONE]]); }); };
    function when(g) { return g[1] ? 5 : g[0] ? 2 : 1; }
    var again = function (r, c, a) { var A = pose(r - 1, c), Z = pose(r, c); v.move('l' + r + c, true, [[0, Object.assign({}, A, { o: 0 })], [a, Object.assign({}, A, { o: 0 })], [a + 60, A, v.IO], [a + 620, Z]]); };
    return { s: s, go: {
      0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) v.move('l00', true, v.slide(pose(0, 0), L(1, '@turn', 0), 700)); },
      2: function (mv) { rest(2); if (mv) { var a = L(2, '@sends', 0); again(1, 0, a); again(2, 0, a + 800); } }, 3: function () { rest(3); }, 4: function () { rest(4); },
      5: function (mv) { rest(5); if (!mv) return; var a = L(5, '@second', 0), b = L(5, '@third', 0); v.move('l11', true, v.slide(pose(1, 1), a, 560)); again(2, 1, b); v.move('l22', true, v.slide(pose(2, 2), b + 700, 560)); },
      6: function () { rest(6); }
    } };
  };

  // step 13: with no limit the robot goes around and around; the limit stops it after 6 calls
  S[13] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 620, R = 772, RW = 412, y = function (i) { return 190 + i * 44; }, v = k.studio, x = k.trk, P = { x: 998, y: 284, rx: 58, s: .47 }, N = ['1', '2', '3', '4', '5', '6', '9', '14', '24', '41', '6'], src = function (i, a, b, o) { return w.src(X + 12, y(i), W - 24, i + 1, a + C.n(b), o); };
    s += w.term(X, 112, W, 270, 'Terminal', { on: 0, off: 3, now: ['1@asks'] }) + [0, 1, 2, 3, 4].map(function (i) { return w.cmd(X + 12, 186 + i * 38, W - 24, 'step ' + (i + 1) + ': read_file fees.py', { on: 1, off: 3, now: [], wait: i < 1 ? 0 : L(1, '@tools') + i * 350 }); }).join('') + w.ide(X, 112, W, 270, 'agent_loop.py', { on: 3, wait: 0 }, 'Python') + src(0, 'MAX_STEPS = ', '6', { on: 3, now: ['3@six'], wait: '@six' }) + src(1, 'MAX_RUN_TOKENS = ', '20_000', { on: 4, now: ['4@twenty'], wait: '@twenty' }) + src(2, 'MAX_SECONDS = ', '60', { on: 4, now: ['4@sixty'], wait: '@sixty' }) + src(3, 'seen = set()   ' + C.c('# requests that ran'), '', { on: 5, now: ['5@copy'], wait: '@copy' });
    s += w.note(X, 408, 'A picture of an endless run, not real output', { on: 1, off: 3, wait: '@tools' });
    s += w.txt(R, 140, 'A run with no limit', { on: 0, off: 3 }, B) + w.txt(R, 140, 'A run with a limit', { on: 3, wait: '@short' }, B);
    s += v.scene(x.html('m11') + v.solid('m11l', 'Limit', 116, 48, 'blue', { d: 16, fs: 24 }), { on: 0 }, 'm11c', [2600, '76% 34%']);
    s += w.txt(1132, 140, 'Paid calls', { on: 1, wait: 0 }, { a: 'end', c: 'k' }) + v.part('<div class="a" style="left:1140px;top:110px;width:44px;height:48px;overflow:hidden"><div class="a" id="m11n" style="left:0;top:0;width:44px;text-align:right;font-weight:750;font-size:30px;letter-spacing:-.03em;line-height:48px;color:#111A2E">' + N.map(function (q) { return '<div style="height:48px">' + q + '</div>'; }).join('') + '</div></div>', { on: 1, wait: 0 });
    s += w.ltag('Stop after 6 calls', R, 390, { on: 3, now: ['3@calls'], wait: '@calls' });
    // the real output of labs/w08/agent_loop.py --steps 1, without the results of the two calls
    s += w.term(X, 428, 1088, 182, 'Terminal', { on: 7, now: [], wait: 0 }) + w.typ('ty13', X + 12, 494, 1064, '$ uv run python agent_loop.py --steps 1', { on: 7, now: ['7@command'], wait: 0 }, L(7, '@command', 0), 44) + ['PAY-0042', 'PAY-0043'].map(function (q, i) { return w.cmd(X + 12, 526 + i * 30, 1064, 'step 1: get_payment_status({"payment_id": "' + q + '"})', { on: 7, now: [], wait: L(7, '@code', 0) + i * 150 }); }).join('') + w.cmd(X + 12, 588, 1064, 'Stopped: no answer after 1 steps.', { on: 7, now: ['7@stops'], wait: '@stops' }) + w.note(X, 640, 'A real run, without the results of the two calls', { on: 7, wait: '@code' });
    s += w.tag('The model cannot change them', 406, 500, { on: 6, off: 7, now: ['6@cannot'], wait: '@cannot' });
    var num = function (n) { v.move('m11n', false, [[0, { y: -n * 48 }]]); }, gate = function (on) { v.move('m11l', false, [[0, on ? G : x.GONE]]); }, G = x.pt(P, 90, 30); G.s = .86; G.z += 26;
    var count = function (list) { var q = [[0, { y: -list[0][1] * 48 }]]; list.slice(1).forEach(function (z) { q.push([z[0], { y: q[q.length - 1][1].y }, v.IO], [z[0] + 260, { y: -z[1] * 48 }]); }); v.move('m11n', true, q); };
    var still = function () { x.stand('m11', P, 50); num(10); gate(1); };
    // no limit: the robot goes around and each turn costs one more call. Then the limit falls on the track, and the robot stops in front of it
    return k.typed({ s: s, go: {
      0: function () { x.stand('m11', P, 90); num(0); gate(0); },
      1: function (mv) { x.stand('m11', P, 90); num(3); gate(0); if (mv) { x.go('m11', P, [[0, 90], [600, 90], [1500, 450], [2400, 810], [3300, 1170]]); count([[0, 0], [1500, 1], [2400, 2], [3300, 3]]); } },
      2: function (mv) { x.stand('m11', P, 90); num(9); gate(0); if (mv) { x.go('m11', P, [[0, 90], [800, 450], [1600, 810], [2300, 1170], [3000, 1530], [3700, 1890], [4400, 2250]]); count([[0, 3], [800, 4], [1600, 5], [2300, 6], [3000, 7], [3700, 8], [4400, 9]]); } },
      3: function (mv) { still(); if (!mv) return; var a = L(3, '@six', 100); x.go('m11', P, [[0, 90], [Math.max(700, a - 300), 260], [Math.max(1200, a + 500), 410]]); v.move('m11l', true, v.drop(G, a, 620, 120)); count([[0, 9], [a, 10]]); },
      4: still, 5: still, 6: function (mv) { still(); if (mv) { var a = L(6, '@limits', 0); v.move('m11l', true, [[0, G], [a, G, v.OUT], [a + 260, Object.assign({}, G, { y: G.y - 16 }), v.IO], [a + 760, G]]); } }, 7: still
    } }, 7);
  };
})();

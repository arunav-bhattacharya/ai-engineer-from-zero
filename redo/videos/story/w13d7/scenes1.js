/* Steps 2 to 9: the project page, the jam (one time), the parts, the ship check, the key in the history, two test runs, the tag.
   The outputs of the ship check are a real run on a copy of the labs with a planted key. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.h7, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  // the row of commits: places on one rail
  var RT = { rx: -13, ry: -8 }, RB = { x: 640, y: 292, z: 0, rx: -13, ry: -8 }, on = function (x, y, z, m) { return A(v.on(RB, { x: x, y: y, z: z || 0 }), m); };

  // step 2: the page of the project
  S[2] = function () {
    var s = '', X = 96, W = 660;
    s += w.win(X, 106, W, 400, 'zoe / bill-helper', 'github', { on: 1, now: ['1@project'], wait: '@github' }) + [['Fix the router', 'newest commit', 1], ['Add a file for local tests', '3 days ago', 0], ['Pay a bill with a yes', '9 days ago', 0]].map(function (q, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (164 + i * 52) + '" width="' + (W - 24) + '" height="46" rx="10"/><circle cx="' + (X + 36) + '" cy="' + (187 + i * 52) + '" r="7" fill="none" stroke="#5E7FB8" stroke-width="3"/>' + text(X + 60, 195 + i * 52, q[0], B) + text(X + W - 30, 195 + i * 52, q[1], { c: 'k', a: 'end' }), KP({ on: 2, now: q[2] ? ['2@newest'] : ['2@commit'], wait: L(2, '@change', 0) + i * 200 })); }).join('');
    s += part('<path d="M' + (X + 20) + ',336 H' + (X + W - 20) + '" stroke="#E3E7EF" stroke-width="1.6"/>' + text(X + 28, 374, 'README', B) + text(X + 28, 416, 'A helper for bills. It answers questions, and it pays.') + text(X + 28, 458, 'Tests: 95% pass', {}), KP({ on: 1, wait: '@answers' }));
    s += w.who('Zoe', 860, 268, 1.7, { on: 0, now: ['1@zoe', '5@zoe'] }) + w.who('Daniel', 1090, 268, 1.7, { on: 3, now: ['3@visitor', '4@visitor'], wait: '@visitor' }, {}, 'Visitor');
    s += w.card(800, 352, 384, ['1  Does it work?'], { on: 4, now: ['4@work'], wait: '@work' }) + w.card(800, 424, 384, ['2  Which version was tested?'], { on: 4, now: ['4@version'], wait: '@version' }) + w.card(800, 496, 384, ['3  Can I run it?'], { on: 4, now: ['4@run'], wait: '@run' }) + tagL(X, 552, 'The page must answer', { on: 5, now: ['5@page', '5@answer'], wait: '@page' });
    return { s: s };
  };

  // step 3: the market table
  S[3] = function () {
    var s = '', i, X = 790, W = 394, ZOE = k.CAST.Zoe;
    s += h.pic('KitchenTable', 400, 440, 2.6, { on: 0 }, {}, [100, 48]);
    s = part(k.halo(478, 398, 60, 26) + draw('Figure', 478, 398, 2.15, ZOE), KP({ on: 0, now: ['2@you'] })) + s;
    var spot = function (c, r) { return [278 + (.12 + c * .19) * 181 + (.74 - r * .46) * 75, 340 + (.12 + c * .19) * 94 - (.74 - r * .46) * 42]; }, lp = spot(4, 1);
    for (i = 0; i < 9; i++) { var c = i % 5, r = Math.floor(i / 5), q = spot(c, r); s += h.pic('Jar', q[0], q[1], 1.4, { on: 1, wait: L(1, '@jam', 0) + i * 70 }); }
    s += h.pic('Jar', lp[0], lp[1], 1.4, { on: 1, wait: '@jam', off: '3@takes' }) + h.pic('Jar', lp[0], lp[1], 1.4, { on: 4, wait: '@back' });
    s += part(k.halo(600, 570, 56, 26) + draw('Figure', 600, 570, 1.95, Object.assign({}, k.CAST.Max || k.CAST.Sam, { flip: 1 })), KP({ on: 3, wait: 0, now: ['3@buyer', '4@buyer'] })) + tag(600, 616, 'A buyer', { on: 3, now: ['3@buyer', '4@buyer'], wait: 0 }) + h.pic('Jar', 548, 510, 1.5, { on: 3, wait: '@takes', off: '4@back' });
    s += h.paper(X, 130, W, 190, 'At home', GREEN, { on: 2, now: ['2@home'], wait: 0 }) + w.txt(X + 26, 232, 'Your friends know you', { on: 2, wait: 0 }) + w.txt(X + 26, 282, 'They eat the jam', { on: 2, wait: '@eat' }) + w.ok(X + W - 44, 274, { on: 2, wait: '@eat' });
    s += h.paper(X, 350, W, 190, 'At the market', RED, { on: 3, wait: 0, now: ['3@market'] }) + w.txt(X + 26, 452, 'Where is the label?', { on: 3, wait: '@looks' }, B) + w.txt(X + 26, 502, 'Back on the table', { on: 4, wait: '@back' }, BD) + w.no(X + W - 44, 494, { on: 4, wait: '@back' });
    return { s: s };
  };

  // step 4: the order in the kitchen
  S[4] = function () {
    var R = { x: 402, y: 408, f: 1.5 }, a = function (u, q, z) { return h.at(R, u, q, z || 0); }, z = a(-34, 4), tb = a(30, 26), s = '', X = 780, W = 404;
    var zt = [386, 398], jx = tb[0] + 22, jy = tb[1] - 36, pt = [tb[0] - 32, tb[1] - 61];
    s += h.pic('Kitchen', R.x, R.y, R.f, { on: 0 }) + part(k.halo(z[0], z[1], 40, 19) + draw('Figure', z[0], z[1], 1.5, k.CAST.Zoe), KP({ on: 0, off: '2@taste', now: ['1@you'] }));
    s += h.pic('KitchenTable', tb[0], tb[1], 1.6, { on: 0 }, {}, [62, 30]) + h.pic('Jar', jx, jy, 1.9, { on: 2, wait: '@fill', off: '2@close', now: ['2@fill'] }, { open: 1 }) + h.pic('Jar', jx, jy, 1.9, { on: 2, wait: '@close', off: '3@label', now: ['2@close'] }) + h.pic('Jar', jx, jy, 1.9, { on: 3, wait: '@label', now: ['3@label', '4@closed'] }, { label: 1 });
    // the pot: the batch that is tasted; then a new pot with less sugar
    s += h.pic('JamPot', pt[0], pt[1], 1.7, { on: 0, off: 3, now: ['2@taste'] }) + h.pic('JamPot', pt[0], pt[1], 1.7, { on: 4, wait: '@cook', now: ['4@pot'] }, { fill: '#D9A06F', steam: 1 });
    s += part(k.halo(zt[0], zt[1], 40, 19) + draw('Figure', zt[0], zt[1], 1.5, Object.assign({}, k.CAST.Zoe, { pose: 'work' })), KP({ on: 2, wait: '@taste', now: ['4@you'] })) + h.pic('TasteSpoon', zt[0] + 30, zt[1] - 68, 1.6, { on: 2, wait: '@taste', off: '2@fill' }, {}, [0, 0]);
    s += h.paper(X, 116, W, 190, 'The order', '#84749B', { on: 1, now: ['1@order'], wait: 0 }) + [['1  Taste the batch', '@taste'], ['2  Fill and close the jar', '@fill']].map(function (q, i) { return w.txt(X + 26, 216 + i * 48, q[0], { on: 2, wait: q[1] }) + w.ok(X + W - 44, 208 + i * 48, { on: 2, wait: L(2, i ? '@close' : q[1], 0) + 300 }); }).join('');
    s += h.paper(X, 334, W, 170, '3  The label', GREEN, { on: 3, wait: 0, now: ['3@label'] }) + [['Plums, sugar, lemon', '@what'], ['Batch 7', '@number']].map(function (q, i) { return w.txt(X + 26, 432 + i * 44, q[0], { on: 3, wait: q[1] }, i ? B : {}); }).join('') + tag(X + W / 2, 546, 'The closed jar stays the same', { on: 4, now: ['4@same'], wait: '@stays' });
    return { s: s };
  };

  // step 5: the parts
  S[5] = function () { return { s: t.pairs([['The first taste', 'Ship check', 'a script that tests all', 1, '@taste', '@ship', '#D8E3F5'], ['The closed jar', 'Git tag', 'a name for one commit', 2, '@jar', '@tag', '#DDEBDD'], ['The label', 'Scorecard', 'the results of the tests', 3, '@label', '@scorecard', '#F0E6D6'], ['The new pot', 'Branch', 'your work goes on', 4, '@pot', '@branch', '#E7E0F1']], 'The jam', 'The release') }; };

  // step 6: the real output
  S[6] = function () {
    k.dir = 'bill-helper';
    var s = '', X = 96, W = 1088, R = [['FAIL  no .env or data tracked    .env.leak', 2, '@files', ['2@files', '5@two'], 1], ['FAIL  no key-like strings        .env.leak (remove it, then ROTATE the key)', 2, '@key', ['2@key', '5@two'], 1], ['PASS  money rules                22 passed', 3, '@pass', ['3@pass'], 0], ['PASS  evals, must-pass gate      23 tasks, 3 trials', 4, '@tasks', ['4@tasks'], 0], ['FAIL  release check              uncommitted changes, recorded replies', 6, '@release', ['6@release'], 1], ['Not ready: fix ... then run again.', 6, '@stops', ['6@stops'], 1]];
    s += w.term(X, 106, W, 344, 'Terminal of Zoe', { on: 1, now: ['1@script'], wait: 0 }) + w.typ('ty6', X + 12, 180, W - 24, '$ uv run python helper/ship_check.py', { on: 1, now: [], wait: 0 }, L(1, '@zoe', 0), 46) + R.map(function (q, i) { return w.cmd(X + 12, 220 + i * 40, W - 24, q[4] ? '<tspan fill="#FFA39A">' + q[0] + '</tspan>' : q[0], { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += w.card(X, 480, 344, ['Private files, and keys', 'In the whole project'], { on: 2, now: ['2@private'], wait: '@private' }) + w.card(468, 480, 344, ['Payment code, test tasks', 'And the README'], { on: 3, now: ['3@payment', '4@readme'], wait: '@payment' }) + w.card(840, 480, 344, ['One FAIL is enough', 'No release'], { on: 6, now: ['6@enough'], wait: '@enough' }, RED) + w.note(X, 624, 'Real run with a planted key, lines shortened', { on: 2, wait: '@files' });
    return k.typed({ s: s }, 6);
  };

  var row = function (id, N, z) { return v.shade(id + 's', 980, 46, .13) + D.blk(id + 'r', 1040, 18, 130, D.PALE, '', 9) + N.map(function (q, j) { return v.solid(id + 'c' + j, q[0], 176, 66, q[1], { d: 84, fs: 24, r: 15, sub: q[2] }); }).join(''); };
  // step 7: the key stays in the old commits
  S[7] = function () {
    var s = '', tr = {}, px = [-390, -130, 130, 390], c = function (i, m) { return on(px[i], -34, 0, m); }, kp = function (i) { return on(px[i], -104, 0); }, N = [['Commit 1', 'sky', 'start'], ['Commit 2', 'sky', 'key added'], ['Commit 3', 'sky', 'new code'], ['Commit 4', 'mint', 'key deleted']];
    s += v.scene(row('y7', N) + [1, 2].map(function (i) { var deadKey = '<span style="vertical-align:top;display:inline-flex;align-items:center;gap:8px"><svg width="26" height="26" viewBox="-12 -12 24 24" style="overflow:visible;flex:none">' + k.known('key', 0, 0, 24, { state: 'dead' }) + '</svg>'; return v.solid('y7k' + i, k.signed('key', 'Secret key', 26), 176, 52, 'clay', { d: 44, fs: 24, r: 14 }) + v.solid('y7d' + i, deadKey + 'Opens nothing</span>', 204, 52, 'white', { d: 44, fs: 22, r: 14 }); }).join(''), { on: 0 }, 'y7', [2600, '50% 40%']);
    s += w.card(96, 462, 344, ['The newest commit is clean', 'The old ones are not'], { on: 2, now: ['2@keeps', '2@history'], wait: '@old' }, RED) + tag(640, 420, 'A copy of the project has all commits', { on: 3, now: ['3@copies', '3@read'], wait: '@copies' }) + w.card(468, 462, 344, ['1  Cancel the key', '2  Make a new one'], { on: 4, now: ['4@cancels', '4@new'], wait: '@cancels' }, GREEN) + w.card(840, 462, 344, ['3  Remove the file', 'The new key stays out of git'], { on: 6, now: ['6@removes', '6@out'], wait: '@removes' }, GREEN);
    tr.y7s = { 0: AT({ x: 640, y: 392, z: -120 }) }; tr.y7r = { 0: AT(on(0, 12, 10)) };
    [0, 1, 2, 3].forEach(function (i) { tr['y7c' + i] = { 0: AT(c(i)) }; }); tr.y7c3 = { 0: H0, 1: function () { return v.slide(c(3), L(1, '@newest', 0), 640, 260); } };
    [1, 2].forEach(function (i) { tr['y7k' + i] = { 0: AT(kp(i)), 2: function () { return HOP(kp(i), L(2, '@stays', 0) + i * 160, 70); }, 5: function () { return D.gone(kp(i), L(5, '@nothing', 0) - 100 + i * 60); } }; tr['y7d' + i] = { 0: H0, 5: function () { return D.come(kp(i), L(5, '@nothing', 0) - 100 + i * 60); } }; });
    return { s: s, go: D.play(tr, 6) };
  };

  // step 8: two runs, one release
  S[8] = function () {
    var s = '', tr = {}, T = { rx: -10, ry: -10 }, X = [252, 616, 980], Y = [170, 330], p = function (c, r) { return A({ x: X[c], y: Y[r], z: 0 }, T); }, N = [[['Recorded answers', 'sand', 'answer'], ['Test code', 'white', 'test'], ['Release', 'clay', 'package']], [['Real model', 'violet', 'llm'], ['Test code', 'white', 'test'], ['Release', 'mint', 'package']]];
    s += v.scene(v.shade('j8s', 980, 46, .12) + N.map(function (l, r) { return l.map(function (q, c) { return v.solid('j8b' + r + c, k.signed(q[2], q[0], 30), c ? 272 : 292, 78, q[1], { d: 60, fs: 26, r: 18 }); }).join(''); }).join(''), { on: 0 }, 'j8', [2600, '50% 36%']);
    [0, 1].forEach(function (r) { s += w.ar('M412,' + Y[r] + ' H456', [468, Y[r]], { on: r ? 5 : 2, wait: r ? '@real' : '@recorded' }) + w.ar('M776,' + Y[r] + ' H822', [834, Y[r]], { on: r ? 6 : 3, wait: r ? '@code' : '@release' }); });
    s += w.no(1158, Y[0], { on: 3, wait: '@no' }) + w.ok(1158, Y[1], { on: 6, wait: '@code' }) + tag(330, 246, 'Free and fast', { on: 2, off: 4, now: ['2@free'], wait: '@free' }) + tag(330, 246, 'Each task three times', { on: 5, now: ['5@three'], wait: '@three' });
    s += w.card(96, 444, 344, ['The next reason', 'The test run'], { on: 1, now: ['1@reason', '1@test'], wait: '@reason' }, RED) + w.card(468, 444, 344, ['No model took part', 'Only the test code is tested'], { on: 3, now: ['3@model', '4@test'], wait: '@model' }, RED) + w.card(840, 444, 344, ['All changes in a commit', 'The result fits this code'], { on: 6, now: ['6@changes', '6@exactly'], wait: '@changes' }, GREEN);
    tr.j8s = { 0: AT({ x: 640, y: 392, z: -110 }) }; N.forEach(function (l, r) { l.forEach(function (q, c) { tr['j8b' + r + c] = { 0: H0 }; }); });
    tr.j8b00[2] = function () { return v.slide(p(0, 0), L(2, '@recorded', 0), 640, -260); }; tr.j8b01[2] = function () { return v.slide(p(1, 0), L(2, '@run', 0), 640, 260); }; tr.j8b02[3] = function () { return v.slide(p(2, 0), L(3, '@release', 0), 640, 260); };
    tr.j8b10[5] = function () { return v.slide(p(0, 1), L(5, '@real', 0), 640, -260); }; tr.j8b11[5] = function () { return v.slide(p(1, 1), L(5, '@each', 0), 640, 260); }; tr.j8b12[6] = function () { return v.slide(p(2, 1), L(6, '@result', 0) - 300, 640, 260); }; tr.j8b01[4] = function () { return HOP(p(1, 0), L(4, '@code', 0)); };
    return { s: s, go: D.play(tr, 6) };
  };

  // step 9: the tag stays, the branch moves
  S[9] = function () {
    var s = '', tr = {}, px = [-416, -208, 0, 208, 416], c = function (i) { return on(px[i], -34, 0); }, m = function (i) { return on(px[i], -112, 0); }, TG = on(0, 82, 70), N = [['Commit 1', 'sky'], ['Commit 2', 'sky'], ['Commit 3', 'mint', 'tested'], ['Commit 4', 'sky'], ['Commit 5', 'sky']];
    s += v.scene(row('x9', N) + v.solid('x9m', 'Branch: main', 176, 54, 'violet', { d: 44, fs: 23, r: 14 }) + v.solid('x9t', 'Tag: v1.0.0', 190, 60, 'blue', { d: 44, fs: 26, r: 16 }), { on: 0 }, 'x9', [2600, '50% 40%']);
    s += w.card(96, 478, 344, ['Which version was tested?', 'This one'], { on: 1, now: ['1@exact'], wait: '@exact' }) + w.card(468, 478, 344, ['The tag stays', 'It names one commit'], { on: 3, now: ['3@tag', '3@stays', '5@tag'], wait: '@names' }, GREEN) + w.card(840, 478, 344, ['The branch moves on', 'With each new commit'], { on: 2, now: ['2@branch', '4@branch'], wait: '@moves' });
    tr.x9s = { 0: AT({ x: 640, y: 392, z: -120 }) }; tr.x9r = { 0: AT(on(0, 12, 10)) }; [0, 1, 2].forEach(function (i) { tr['x9c' + i] = { 0: AT(c(i)) }; }); tr.x9c2[1] = function () { return HOP(c(2), L(1, '@tested', 0)); };
    [3, 4].forEach(function (i) { tr['x9c' + i] = { 0: H0, 4: function () { return v.slide(c(i), L(4, '@branch', 0) + (i - 3) * 800, 640, 260); } }; });
    tr.x9m = { 0: AT(m(2)), 2: function () { return HOP(m(2), L(2, '@branch', 0)); }, 4: function () { var a = L(4, '@branch', 0) + 560; return [[0, m(2)], [a, m(2), v.IO], [a + 420, m(3)], [a + 800, m(3), v.IO], [a + 1220, m(4)]]; } };
    tr.x9t = { 0: H0, 3: function () { return v.drop(TG, L(3, '@tag', 0), 660, 240); }, 5: function () { return HOP(TG, L(5, '@tag', 0)); } };
    return { s: s, go: D.play(tr, 5) };
  };
})();

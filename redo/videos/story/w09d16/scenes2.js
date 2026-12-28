/* Steps 10 to 16: the place of the fault, the pass for one memo, the merge step, the test and the pull request, when it is worth it, the rules, the whole path */
(function () {
  var k = KIT, S = k.S, t = k.p6, w = k.z, v = k.studio, G = k.g6, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = t.B, KP = t.KP, C = k.tokd;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, BLUE = '#8DA3C4', TEAL = '#5E9698', PLUM = '#84749B', P = { rx: -11, ry: -8 }, at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, P); };
  function steps(n, f) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (m) { f(i, m); }; })(i); return go; }

  // step 10: three small graphs, a fault at the end, in a branch, at the start
  S[10] = function () {
    var s = '', AT = [266, 640, 1014], NOW = [['check'], ['yes', 'memo', 'check'], G.N], M = AT.map(function (x) { return { x: [x - 142, x - 46, x + 54, x + 142], y: 264, d: 66, w: 52, h: 42, fs: 22, dep: 34, r: 10, no: 1 }; }), CS = ['base', 'run', 'ok'];
    s += v.scene(M.map(function (A, i) { return G.html('m' + i, A, CS); }).join(''), { on: 0 }, 'm10', [2600, '50% 36%']);
    s += M.map(function (A) { return G.EDGE.map(function (e) { var a = G.at(e[0], A), b = G.at(e[1], A); return part('<path d="M' + (a.x + 32) + ',' + a.y + ' L' + (b.x - 34) + ',' + b.y + '" stroke="#8793AC" stroke-width="2" stroke-linecap="round"/>', KP({ on: 0 })); }).join(''); }).join('');
    s += [['The check is wrong', '1 of 6 steps', 2, '@check', '@one', GREEN], ['One branch is wrong', '3 of 6 steps', 3, '@branch', '@three', BLUE], ['The plan is wrong', 'All 6 steps: no saving', 4, '@plan', '@six', RED]].map(function (r, i) { return w.duo(AT[i] - 170, 418, 340, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[5], { on: r[2], wait: r[4] }); }).join('');
    s += w.ltag('Which steps run again?', 96, 134, { on: 1, now: ['1@place'], wait: 0 });
    return { s: s, dy: 6, go: steps(4, function (n, m) { M.forEach(function (A, i) {
      var st = {}; G.N.forEach(function (q) { st[q] = n < i + 2 ? 'base' : NOW[i].indexOf(q) >= 0 ? 'run' : 'ok'; }); G.set('m' + i, st, A, CS);
      if (m && n === i + 2) { var a = L(n, ['@check', '@branch', '@plan'][i], 0), j = 0; G.N.forEach(function (q) { G.turn('m' + i, q, 'base', st[q], A, st[q] === 'run' ? a + 140 * j++ : a + 700); }); } }); }) };
  };

  // step 11: a pass with the hash of the memo. The two hashes and the output are real
  S[11] = function () {
    var s = '', X = 96; 
    s += v.scene(v.solid('ps0', 'Pass', 250, 104, 'mint', { d: 60, fs: 30, r: 16, sub: 'only a yes' }) + v.solid('me', 'Memo', 250, 104, 'sky', { d: 60, fs: 30, r: 16, sub: '939981dd04ce' }) + v.solid('mx', 'Memo + 1 line', 250, 104, 'clay', { d: 60, fs: 28, r: 16, sub: '4515bd0b304f' }) + v.solid('ps', 'Pass', 250, 104, 'mint', { d: 60, fs: 30, r: 16, sub: '939981dd04ce' }) + v.solid('ln', '1 line', 104, 44, 'clay', { d: 40, fs: 24, r: 11 }), { on: 0 }, 'p11', [2600, '34% 34%']);
    s += w.tag('not the same hash', 420, 306, { on: 5, now: ['5@compares'], wait: '@compares' });
    s += w.paper(730, 106, 454, 244, 'What the pass keeps', TEAL, { on: 4, now: ['4@pass'], wait: 0 }) + [['Hash of the memo', '@memo'], ['Hash of each source', '@source'], ['Version of the check', '@version']].map(function (r, i) { var y = 208 + i * 52; return part('<rect class="hl" x="742" y="' + (y - 32) + '" width="430" height="46" rx="9"/>' + k.tick(766, y - 8) + text(792, y, r[0], B), KP({ on: 4, now: ['4' + r[1]], wait: r[1] })); }).join('');
    s += w.duo(730, 372, 454, 'GitHub: a new commit', 'An old approval can become invalid', { on: 3, now: ['3@github'], wait: '@github' }, PLUM, { on: 3, wait: '@approval' });
    s += w.duo(X, 372, 610, 'The pass is only a yes', 'The app sends the changed memo', { on: 2, now: ['2@only'], wait: '@only' }, RED, { on: 2, wait: '@sends' }) + w.duo(X, 486, 610, 'The pass keeps the hashes', 'Stale: the app does not send it', { on: 5, now: ['5@hashes'], wait: '@hashes' }, GREEN, { on: 5, wait: '@stops' });
    return { s: s, dy: 6, go: steps(5, function (n, m) {
      var M = at(236, 200), Q = at(566, 200), late = n >= 1; v.move('me', false, [[0, late ? G.GONE : M]]); v.move('mx', false, [[0, late ? M : G.GONE]]); v.move('ps0', false, [[0, late && n < 4 ? Q : G.GONE]]); v.move('ps', false, [[0, n >= 4 ? Q : G.GONE]]); if (n === 4 && m) { var b = L(4, '@hash', 0), stay = [[0, Q], [b + 400, Q]]; v.move('ps0', true, stay); v.tint('ps0', 'ps', stay, b, 260); } v.move('ln', false, [[0, G.GONE]]);
      if (n === 1 && m) { var a = L(1, '@adds', 0), way = [[0, M], [100, M]]; v.move('me', true, way); v.tint('me', 'mx', way, a + 640, 260); v.move('ps0', true, v.drop(Q, L(1, '@passed', 0), 600, 110)); v.move('ln', true, [[0, G.GONE], [a, Object.assign({}, at(236, 60), { s: .001 }), v.OUT], [a + 260, at(236, 90), v.IN], [a + 640, at(236, 168)], [a + 700, G.GONE]]); } }) };
  };

  // step 12: two full copies, then two drafts and one merge step
  S[12] = function () {
    var s = '', col = { A: 'sky', B: 'violet' };
    s += v.scene(v.solid('m12', 'Memo', 200, 92, 'white', { d: 54, fs: 29, r: 15 }) + v.solid('a12', 'Step A', 200, 80, 'sky', { d: 50, fs: 28, r: 14 }) + v.solid('b12', 'Step B', 200, 80, 'violet', { d: 50, fs: 28, r: 14 }) + v.solid('l12', 'Memo of B', 220, 92, 'clay', { d: 54, fs: 28, r: 15, sub: 'A is lost' }) + v.solid('g12', k.signed('merge', 'Merge step', 28), 212, 100, 'slate', { d: 60, fs: 28, r: 16 }) + v.solid('n12', 'Memo', 200, 92, 'mint', { d: 54, fs: 29, r: 15, sub: 'both changes' }), { on: 0 }, 'sc12', [2600, '50% 36%']);
    s += part(text(506, 250, 'shorter start', { a: 'middle' }), { on: 2, now: ['2@shorter'], wait: '@shorter' }) + part(text(506, 414, 'one risk', { a: 'middle' }), { on: 2, now: ['2@risk'], wait: '@risk' }) + part(text(506, 266, 'At the same time', { a: 'middle', s: 'font-weight:650' }), { on: 1, off: 2, now: ['1@same'], wait: '@same' });
    s += w.ar('M306,246 C350,246 346,176 384,176', [396, 176], { on: 2, wait: '@two' }) + w.ar('M306,270 C350,270 346,340 384,340', [396, 340], { on: 2, wait: '@after' });
    s += w.ar('M616,176 C660,176 656,246 698,246', [710, 246], { on: 3, wait: '@writes' }) + w.ar('M616,340 C660,340 656,270 698,270', [710, 270], { on: 3, wait: '@last' }) + w.ar('M936,258 H970', [982, 258], { on: 4, wait: '@merge' });
    s += w.duo(96, 456, 340, 'Two full copies', 'The first change is lost', { on: 3, now: ['3@full'], wait: '@full' }, RED, { on: 3, wait: '@lost' }) + w.duo(470, 456, 340, 'Two small drafts', 'Both changes stay', { on: 4, now: ['4@part'], wait: '@part' }, GREEN, { on: 4, wait: '@merge' }) + w.duo(844, 456, 340, 'The same part twice?', 'A conflict, as in Git', { on: 5, now: ['5@conflict'], wait: '@same' }, PLUM, { on: 5, wait: '@conflict' });
    return { s: s, dy: 8, go: steps(5, function (n, m) {
      var p = { m12: at(200, 258), a12: at(506, 176), b12: at(506, 340), l12: at(824, 258), g12: at(824, 258), n12: at(1090, 258) }, on = { m12: 1, a12: 1, b12: 1, l12: 3, g12: 4, n12: 4 }, w0 = { m12: 0, a12: '@steps', b12: '@run', l12: '@last', g12: '@merge', n12: '@writes' };
      Object.keys(p).forEach(function (q) { v.move(q, false, [[0, n >= on[q] && !(q === 'l12' && n > 3) ? p[q] : G.GONE]]); if (n === on[q]) v.move(q, m, v.drop(p[q], w0[q] ? L(n, w0[q], 0) : 200, 580, 100)); }); }) };
  };

  // step 13: the test, its result, the pull request
  S[13] = function () {
    k.dir = 'bill-app'; var s = '', X = 96, W = 700, R2 = 816, RW = 368, D = function (n, y, st, on, now, q) { return w.src(X + 12, y, W - 24, n, st, { on: on, now: now ? [now] : [], wait: q }); };
    s += w.ide(X, 106, W, 268, 'test_graph_repair.py', { on: 0, now: ['1@test'] }) + D(1, 182, '_, new, ran = ' + C.f('repair') + '(', 1, '1@breaks', '@breaks') + D(2, 216, '    GRAPH, cache, keys, ' + C.s('"evidence_for"') + ', FIX)', 1, '1@breaks', '@breaks') + D(3, 250, C.k('assert') + ' ' + C.f('len') + '(ran) == ' + C.n('3'), 2, '2@calls', '@calls') + D(4, 284, C.k('assert') + ' ' + C.f('sum') + '(new[n] == keys[n] ' + C.k('for') + ' n ' + C.k('in') + ' keys) == ' + C.n('3'), 2, '2@keys', '@keys') + D(5, 318, C.k('with') + ' pytest.' + C.f('raises') + '(Stale):', 3, '3@error', '@changes') + D(6, 352, '    ' + C.f('ship') + '(memo + ' + C.s('" TODO"') + ', inputs, verdict)', 3, '3@error', '@changes');
    s += w.duo(R2, 112, RW, '3 calls, 3 old keys', 'One branch is wrong', { on: 1, now: ['2@three'], wait: '@branch' }, GREEN) + w.duo(R2, 232, RW, 'A late change', 'The pass is stale: an error', { on: 3, now: ['3@memo'], wait: '@memo' }, RED, { on: 3, wait: '@error' });
    s += w.term(X, 392, W, 132, 'Terminal', { on: 4, now: [], wait: 0 }) + w.cmd(X + 12, 458, W - 24, '$ uv run pytest tests/test_graph_repair.py', { on: 4, wait: 0 }) + w.cmd(X + 12, 498, W - 24, '14 passed in 0.50s', { on: 4, now: ['4@pass'], wait: '@pass' });
    s += w.pr(R2, 372, RW, 104, 'Fix one step', 59, { on: 4, now: ['4@pull'], wait: '@teammate' }) + part('<rect x="' + (R2 + RW - 124) + '" y="378" width="118" height="44" fill="#fff"/><rect x="' + (R2 + RW - 132) + '" y="384" width="122" height="32" rx="16" fill="#8250DF"/>' + k.real.pull(R2 + RW - 112, 400, '#fff') + '<text x="' + (R2 + RW - 97) + '" y="407" style="font-size:20px;fill:#fff;font-weight:600">Merged</text>', KP({ on: 4, now: [], wait: '@yes' })) + w.approved(R2 + 22, 452, 'A teammate approved it', { on: 4, now: [], wait: '@says' }) + w.issue(R2, 496, RW, 128, 'Wrong late fee: $5', 58, { on: 4, now: ['4@closed'], wait: '@issue' }, { repo: 'bill-app / api', state: 'closed' });
    return { s: s, dy: 0 };
  };

  // step 14: which graph needs which way
  S[14] = function () {
    var s = '', X = 146, W = 540, RX = 800, RW = 384;
    [['Many branches, slow steps', 'You repair them often', 'A cache with keys', 'Only stale steps run', 1, '@many', '@cache', NAVY], ['Three short steps', 'Two repairs in a year', 'Run all of them', 'Less code to keep', 2, '@three', '@run', '#5E9698'], ['Money or an email', 'A step with an effect outside', 'Check first', 'Is it done already?', 3, '@money', '@check', '#C07F6E'], ['One model call', 'A chat answer', 'Nothing', 'There is no graph', 4, '@chat', '@none', '#8793AC']].forEach(function (r, i) { var y = 112 + i * 124;
      s += w.num(112, y + 47, i + 1, { on: i ? 1 : 0, wait: i ? 200 + i * 200 : 0 }) + w.duo(X, y, W, r[0], r[1], { on: r[4], now: [r[4] + r[5]], wait: r[5] }, r[7]) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[4], wait: r[6] }) + w.duo(RX, y, RW, r[2], r[3], { on: r[4], now: [r[4] + r[6]], wait: r[6] }, r[7]); });
    return { s: s, dy: 2 };
  };

  S[15] = function () {
    return { s: w.rules(110, 112, [
      ['Show each input as an arrow', 'Also a file, also a setting', 1, '@show', '@reads'],
      ['Model and instruction in the key', 'A change gives a new key', 2, '@model', '@key'],
      ['Count what runs again', 'Your framework decides it', 3, '@count', '@framework'],
      ['Compare hashes at the end', 'Just before you send', 4, '@hashes', '@before']],
      [['Keep only a yes', 'It fits any text', 5, '@yes', '@check'],
      ['Let two steps write the memo', 'The last one wins', 6, '@two', '@memo'],
      ['Trust old facts', 'A rate changes each day', 7, '@trust', '@change'],
      ['Build it for each graph', 'Some never need a repair', 8, '@build', '@never']]), dy: 4 };
  };

  // step 16: the whole path
  S[16] = function () {
    var s = '', N = [['z0', 'A fault', 'one step', 'clay', 174, 1, '@look'], ['z1', 'The arrows', 'what is stale', 'violet', 408, 3, '@arrows'], ['z2', 'The keys', 'what stays', 'mint', 642, 3, '@keys'], ['z3', 'New memo', '3 calls', 'blue', 876, 4, '@memo'], ['z4', 'New pass', 'this memo only', 'sand', 1110, 4, '@pass']];
    s += v.scene(N.map(function (n) { return v.solid(n[0], n[1], 172, 100, n[3], { d: 60, fs: 27, r: 16, sub: n[2] }); }).join(''), { on: 0 }, 'sc16', [2600, '50% 34%']) + N.slice(1).map(function (n, i) { return w.ar('M' + (N[i][4] + 110) + ',226 H' + (n[4] - 112), [n[4] - 100, 226], { on: n[5], wait: n[6] }); }).join('');
    s += w.paper(96, 396, 1088, 200, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['Draw your agent', 'an arrow for each input', 5, '@draw'], ['Mark one step', 'and follow the arrows', 6, '@mark'], ['Count what stays', 'these calls are free', 7, '@count']].forEach(function (r, i) { var x = 112 + i * 354; s += w.num(x + 15, 509, i + 1, { on: r[2], wait: r[3] }) + part('<rect class="hl" x="' + (x + 36) + '" y="480" width="306" height="86" rx="9"/>' + text(x + 46, 517, r[0], B) + text(x + 46, 551, r[1]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); });
    return { s: s, dy: 6, go: steps(7, function (n, m) { N.forEach(function (q) { v.move(q[0], false, [[0, n >= q[5] ? at(q[4], 226) : G.GONE]]); if (n === q[5]) v.move(q[0], m, v.drop(at(q[4], 226), L(n, q[6], 60), 600, 110)); }); }) };
  };
})();

/* Steps 10 to 16: the old text, the pinned hash, the cost, the drill each night, which fault first, the rules, the whole path */
(function () {
  var k = KIT, S = k.S, h = k.h, w = k.z, v = k.studio, G = k.sv, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = h.B, KP = h.KP, C = k.tokd, steps = k.stepsOf, at = k.flatAt;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, BLUE = '#8DA3C4', TEAL = '#5E9698', PLUM = '#84749B', SAND = '#5E9698';
  var row = function (x, y, w0, s, on, q, bad) { return w.cmd(x + 12, y, w0 - 24, s, { on: on, now: [on + q], wait: q }, bad); };
  var sheet = function (x, title, a, b, c, on, qa, qb, now, day) { return w.paper(x, 106, 366, 264, title, c, { on: on, now: now, wait: qa }) + w.txt(x + 24, 202, 'A returned payment', { on: on, now: [], wait: qa }) + w.txt(x + 24, 238, 'costs ' + a + '.', { on: on, now: [], wait: qb }, B) + w.txt(x + 24, 274, 'The first day: ' + b, { on: on, now: [], wait: qb }) + w.txt(x + 24, 310, 'after the return.', { on: on, now: [], wait: qb }) + w.txt(x + 24, 346, day, { on: 2, now: [], wait: '@date' }, { s: 'font-weight:650;fill:' + (c === RED ? '#8E4636' : '#4C7A57') }); };

  // step 10: two texts, the same look; the results stay normal
  S[10] = function () {
    var s = '', X0 = 912, N = Array.apply(null, Array(12)).map(function (q, i) { return at(X0 + (i % 4) * 78, 158 + Math.floor(i / 4) * 76); });
    s += sheet(96, 'Policy: right', '$25', '3 days', GREEN, 2, '@right', '@twenty', ['2@right'], 'Date: yes') + sheet(484, 'Policy: old', '$15', '1 day', RED, 1, '@old', '@old', ['1@old', '2@fifteen'], 'Date: none');
    s += w.ar('M436,216 H458', [470, 216], { on: 1, off: 2, wait: '@sends' }) + v.scene(v.solid('ps10', k.sig('Policy service', 32), 300, 110, 'violet', { d: 62, fs: 30, r: 17 }) + N.map(function (q, i) { return v.solid('f' + i, '', 58, 56, i < 9 ? 'mint' : 'sand', { d: 40, r: 12 }); }).join(''), { on: 0 }, 'n10', [2600, '82% 30%']);
    s += w.duo(96, 390, 366, '9 of 12 are solved', '0 wrong letters go out', { on: 3, now: ['3@nine'], wait: '@nine' }, GREEN, { on: 3, wait: '@wrong' }) + w.duo(484, 390, 366, 'It looks like a good day', 'One run less is normal', { on: 4, now: ['4@good'], wait: '@one' }, BLUE, { on: 4, wait: '@less' });
    s += w.duo(96, 506, 536, 'The rules in code corrected the letter', 'So the customer pays the right fee', { on: 5, now: ['5@rules'], wait: '@rules' }, GREEN, { on: 5, wait: '@corrected' }) + w.duo(656, 506, 528, 'But the policy service is wrong', 'And nobody told Mia', { on: 5, now: ['5@wrong'], wait: '@nobody' }, RED, { on: 5, wait: '@told' });
    return { s: s, dy: 0, go: steps(5, function (n, m) { v.move('ps10', false, [[0, n === 1 ? at(270, 216) : G.GONE]]); if (n === 1) v.move('ps10', m, v.drop(at(270, 216), L(1, '@fault', 0), 560, 24)); N.forEach(function (q, i) { v.move('f' + i, false, [[0, n >= 3 ? q : G.GONE]]); if (n === 3) v.move('f' + i, m, v.drop(q, L(3, '@results', 0) + i * 80, 460, 16)); }); }) };
  };

  // step 11: the hash of each text. Both are real hashes of the lab
  S[11] = function () {
    k.dir = 'api';
    var s = '', N = [['a11', 'Right text', 'mint', 186, 190, 200, 1, '@check'], ['b11', 'Old text', 'clay', 186, 316, 200, 1, '@check'], ['ha', 'f811b685', 'mint', 500, 190, 210, 2, '@code'], ['hb', 'b2c55134', 'clay', 500, 316, 210, 2, '@changes'], ['pin', 'f811b685', 'blue', 1010, 190, 230, 3, '@writes']];
    s += v.scene(N.map(function (q) { return v.solid(q[0], k.sig(q[1], 30, q[2] === 'clay'), q[5], 84, q[2], { d: 58, fs: 30, r: 16, sub: q[0] === 'pin' ? 'pinned in the app' : '' }); }).join(''), { on: 0 }, 'h11', [2600, '50% 36%']);
    s += w.ar('M298,190 H372', [384, 190], { on: 2, wait: '@makes' }) + w.ar('M298,316 H372', [384, 316], { on: 2, wait: '@number' }) + w.txt(500, 134, 'hash', { on: 2, now: ['2@hash'], wait: '@hash' }, { a: 'middle' });
    s += w.ar('M616,190 H872', [884, 190], { on: 4, wait: '@compares' }) + w.tag('the same: go on', 742, 152, { on: 4, now: ['4@compares'], wait: '@codes' }) + w.ar('M616,316 H700', [712, 316], { on: 4, wait: '@compares' }) + w.tag('not the same: stop', 836, 316, { on: 4, now: ['4@compares'], wait: '@codes' });
    s += w.ide(96, 378, 520, 112, 'faults.py', { on: 3, now: ['3@pinned'], wait: '@writes' }) + w.src(108, 458, 496, 1, C.n('APPROVED') + ' = ' + C.s('"f811b685fff6"'), { on: 3, now: ['3@hash'], wait: '@hash' });
    s += w.term(96, 506, 1088, 138, 'Terminal', { on: 5, now: [], wait: 0 }) + w.cmd(108, 578, 1064, '$ uv run python -m faults "wrong policy, pinned"', { on: 5, now: [], wait: 0 }) + row(96, 616, 1088, '12 x the policy is not the one that the rules in code were written for', 5, '@twelve');
    s += w.duo(664, 380, 520, 'All 12 runs stop', 'Before the first model call, with a reason', { on: 5, now: ['5@right'], wait: '@twelve' }, GREEN, { on: 5, wait: '@why' });
    return { s: s, dy: 0, go: steps(5, function (n, m) { N.forEach(function (q) { v.move(q[0], false, [[0, n >= q[6] ? at(q[3], q[4]) : G.GONE]]); if (n === q[6]) v.move(q[0], m, v.drop(at(q[3], q[4]), L(n, q[7], 0) + (q[0] === 'b11' ? 300 : 0), 560, 24)); }); }) };
  };

  // step 12: the price of one solved case
  S[12] = function () {
    var s = '', PC = ['Do', 'not', 'guess', 'the', 'data'], base = 440, T = [['p0', '22,718', 'sky', 200, 220, 200, 2, '@adds'], ['p1', '2,272', 'mint', 200, 92, 470, 3, '@two'], ['p2', '2,573', 'sand', 200, 104, 740, 3, '@crash']], P = function (q) { return at(q[5], base - q[4] / 2); };
    s += v.scene(v.solid('q12', 'One solved case', 330, 120, 'mint', { d: 70, fs: 31, r: 18, sub: 'how many tokens?' }) + PC.map(function (q, i) { return v.solid('pc' + i, q, 120, 62, 'sky', { d: 46, fs: 26, r: 13 }); }).join('') + v.shade('sh12', 820, 70, .15) + T.map(function (q) { return v.solid(q[0], q[1], q[3], q[4], q[2], { d: 90, fs: 32, r: 16 }); }).join(''), { on: 0 }, 'p12', [2600, '40% 44%']);
    s += w.txt(200, 500, '12 runs, all tokens', { on: 2, now: ['2@tokens'], wait: '@adds' }, { a: 'middle', s: B.s }) + w.tag('divided by 10', 420, 270, { on: 2, now: ['2@divides'], wait: '@divides' }) + w.txt(470, 500, 'One solved case', { on: 3, now: ['3@one'], wait: '@one' }, { a: 'middle', s: B.s }) + w.txt(740, 500, 'With a crash', { on: 3, now: ['3@crash'], wait: '@crash' }, { a: 'middle', s: B.s });
    s += w.duo(900, 112, 284, 'Tokens', 'Pieces of text', { on: 1, now: ['1@tokens'], wait: '@tokens' }, BLUE, { on: 1, wait: '@pieces' }) + w.duo(900, 236, 284, 'The slow bank', '0 tokens, no price', { on: 4, now: ['4@slow'], wait: '@slow' }, RED, { on: 4, wait: '@price' }) + w.duo(900, 360, 284, 'The time of a person', 'It is not in here', { on: 5, now: ['5@time'], wait: '@time' }, SAND, { on: 5, wait: '@write' });
    s += w.note(96, 560, 'Real runs with qwen3.5:4b. The bars are not to scale', { on: 3, wait: '@tokens' });
    return { s: s, dy: 6, go: steps(5, function (n, m) { v.move('q12', false, [[0, n === 1 ? at(420, 230) : G.GONE]]); if (n === 1) v.move('q12', m, v.drop(at(420, 230), L(1, '@solved', 0), 560, 24)); PC.forEach(function (q, i) { var p = at(140 + i * 140, 420); v.move('pc' + i, false, [[0, n === 1 ? p : G.GONE]]); if (n === 1) v.move('pc' + i, m, v.drop(p, L(1, '@small', 0) + i * 170, 460, 24)); }); v.move('sh12', false, [[0, { x: 480, y: base + 12, z: -70, o: n > 1 ? 1 : 0 }]]); T.forEach(function (q) { v.move(q[0], false, [[0, n >= q[6] ? P(q) : G.GONE]]); if (n === q[6]) v.move(q[0], m, v.drop(P(q), L(n, q[7], 0), 600, 40)); }); }) };
  };

  // step 13: all faults in one command, each night. The lines are real output
  S[13] = function () {
    k.dir = 'api';
    var s = '', X = 96, W = 700, R2 = 820, RW = 364;
    s += w.ide(X, 106, W, 238, 'faults.py', { on: 0, off: '1@tests+1050', now: ['1@file'] }) + [C.k('def') + ' ' + C.f('slow') + '(name, args):', '    ' + C.k('if') + ' name == ' + C.s('"get_bill"') + ':', '        time.' + C.f('sleep') + '(' + C.n('60') + ')', '    ' + C.k('return') + ' ' + C.f('tool') + '(name, args)'].map(function (l, i) { return w.src(X + 12, 184 + i * 38, W - 24, i + 1, l, { on: 0, off: '1@tests+1050', now: [] }); }).join('');
    s += w.term(X, 106, W, 340, 'Terminal', { on: 2, wait: 400, now: ['2@command'] }) + w.typ('ty13', X + 12, 178, W - 24, '$ uv run python -m faults', { on: 2, now: [], wait: 400 }, 540, 43) + [['no fault        solved 10   wrong out 0', '@them+250'], ['slow tool       stopped 12  wrong out 0', '@them+450'], ['empty tool      stopped 12  wrong out 0', '@them+650'], ['empty reply     solved 9    wrong out 0', '@them+850'], ['crash           solved 9    wrong out 0', '@them+1050'], ['pinned policy   stopped 12  wrong out 0', '@them+1250']].map(function (r, i) { return w.cmd(X + 12, 222 + i * 39, W - 24, r[0], { on: 2, now: i ? [] : ['3@wrong'], wait: r[1] }); }).join('');
    s += w.duo(R2, 112, RW, 'faults.py', 'Next to the tests', { on: 1, now: ['1@file'], wait: '@faults' }, BLUE, { on: 1, wait: '@next' }) + w.duo(R2, 230, RW, 'Each night', 'Some minutes', { on: 2, now: ['2@night'], wait: '@minutes' }, TEAL) + w.duo(X, 460, W, 'It fails on one wrong letter', 'Or on a stop with no reason', { on: 3, now: ['3@fails'], wait: '@fails' }, RED, { on: 3, wait: '@stop' });
    s += w.pr(R2, 350, RW, 104, 'Keep faults', 74, { on: 4, now: ['4@pull'], wait: '@pull' }) + w.approved(R2 + 22, 430, 'A teammate approved it', { on: 4, now: [], wait: '@teammate' }) + w.issue(R2, 474, RW, 128, 'App denies a payment', 73, { on: 4, now: ['4@closed'], wait: '@issue' }, { repo: 'pay-help / api', state: 'closed' });
    return k.typed({ s: s, dy: 4 }, 4);
  };

  // step 14: which fault first
  S[14] = function () {
    var s = '', X = 146, W = 470, RX = 730, RW = 454;
    [['A service that you read', 'No answer', 'Then an empty answer', 1, '@read', '@start', NAVY], ['A service that pays or sends', 'A lost answer', 'Never pay two times', 2, '@pays', '@lost', '#C07F6E'], ['A text that others change', 'An old version', 'Does the app see it?', 3, '@text', '@old', '#84749B'], ['A run of many minutes', 'Stop the program', 'In the middle of the run', 4, '@many', '@stop', '#5E9698'], ['A small script', 'Nothing', 'You see each error yourself', 5, '@small', '@none', '#8793AC']].forEach(function (r, i) { var y = 106 + i * 106;
      s += w.num(112, y + 47, i + 1, { on: i ? 1 : 0, wait: i ? 200 + i * 200 : 0 }) + part('<rect class="hl" x="' + (X - 4) + '" y="' + (y + 16) + '" width="' + (W + 8) + '" height="62" rx="16"/><rect class="sheet" x="' + X + '" y="' + (y + 20) + '" width="' + W + '" height="54" rx="14"/>' + text(X + 24, y + 55, r[0], B), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[3], wait: r[5] }) + w.duo(RX, y, RW, r[1], r[2], { on: r[3], now: [r[3] + r[5]], wait: r[5] }, r[6]); });
    return { s: s, dy: 0 };
  };

  S[15] = function () {
    return { s: w.rules(110, 112, [
      ['Write what you expect', 'Before you break a thing', 1, '@expect', '@before'],
      ['A time limit for each call', 'No call waits for ever', 2, '@call', '@limit'],
      ['Show the reason of a stop', 'A person needs it', 3, '@reason', '@stop'],
      ['Test with a copy', 'No real customer is in it', 4, '@test', '@copy']],
      [['Break two things together', 'The cause is not clear', 5, '@break', '@same'],
      ['Start with the live system', 'First your own computer', 6, '@start', '@live'],
      ['Read an error as empty', 'No answer is not no record', 7, '@error', '@empty'],
      ['Trust a good result only', 'Know its source too', 8, '@trust', '@source']]), dy: 4 };
  };

  // step 16: the whole path
  S[16] = function () {
    var s = '', N = [['z0', 'Normal run', '10 of 12', 'sky', 190, 1, '@look'], ['z1', 'One fault', 'on purpose', 'clay', 440, 2, '@fault'], ['z2', 'The end', 'right, or a reason', 'mint', 700, 3, '@end'], ['z3', 'Repair', 'the fault stays', 'violet', 960, 4, '@repair']];
    s += v.scene(N.map(function (n) { return v.solid(n[0], n[1], 200, 104, n[3], { d: 60, fs: 28, r: 16, sub: n[2] }); }).join(''), { on: 0 }, 'sc16', [2600, '50% 34%']) + N.slice(1).map(function (n, i) { return w.ar('M' + (N[i][4] + 116) + ',226 H' + (n[4] - 126), [n[4] - 114, 226], { on: n[5], wait: n[6] }); }).join('');
    s += w.paper(96, 396, 1088, 200, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['List the services', 'that your project calls', 5, '@list'], ['Wrap one of them', 'and give no answer', 6, '@put'], ['Read the result', 'as your user sees it', 7, '@read']].forEach(function (r, i) { var x = 112 + i * 354; s += w.num(x + 15, 509, i + 1, { on: r[2], wait: r[3] }) + part('<rect class="hl" x="' + (x + 36) + '" y="480" width="306" height="86" rx="9"/>' + text(x + 46, 517, r[0], B) + text(x + 46, 551, r[1]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); });
    return { s: s, dy: 6, go: steps(7, function (n, m) { N.forEach(function (q) { v.move(q[0], false, [[0, n >= q[5] ? at(q[4], 226) : G.GONE]]); if (n === q[5]) v.move(q[0], m, v.drop(at(q[4], 226), L(n, q[6], 60), 600, 40)); }); }) };
  };
})();

/* Steps 2 to 8: the pull request, the old printer, the sum, thirty tries, the division, two numbers that mislead */
(function () {
  var k = KIT, S = k.S, t = k.q1, w4 = k.work, v = k.studio, F = k.tokd, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, BLUE = t.BLUE, bold = t.bold, L = k.when;
  var printer = function (g, o, f) { var q = at(g, 20, 39, 29.5); return part(draw('OldPrinter', q[0], q[1], g.f, f || {}), KP(o)); };
  k.q1.printer = printer;
  // three large numbers in one line, each with its name below it. d: how much later each one comes
  k.q1.sum3 = function (y, P, sign, o, d) { var x = 300; return P.map(function (q, i) { var X = x; x += q[1] + 90; return part((i ? text(X - 45, y + 9, i === 1 ? sign : '=', { a: 'middle', s: bold + ';font-size:28px' }) : '') + k.nums.chip(X, y, q[1], q[0], q[2], 56) + text(X + q[1] / 2, y + 62, q[3], { a: 'middle', c: 'k' }), KP(Object.assign({}, o, { wait: L(o.on, o.wait) + (d ? d[i] : i * 250) }))); }).join(''); };

  var COL = [700, 880, 1060], ST = ['stripe', 'skew', 'clean'];
  // step 2: the pull request with one changed line, the comment, and the question of the reviewer
  S[2] = function () {
    var s = '', X = 96, W = 700;
    s += w4.pr(X, 108, W, 208, 'Cheaper model', 58, { on: 0, now: ['1@pull'] }) + w4.txt(X + 26, 194, 'app/config.py', { on: 0 }, { c: 'k' }) + w4.src(X + 14, 234, W - 28, ' ', 'MODEL = ' + F.s('"large"'), { on: 0, now: ['1@large'] }, 'del') + w4.src(X + 14, 278, W - 28, ' ', 'MODEL = ' + F.s('"small"'), { on: 0, now: ['1@small'] }, 'add');
    s += w4.block(X, 344, W, 62, 'Teammate: 20 times cheaper for each token', '#F1F3F7', '#8793AC', { on: 2, now: ['2@twenty'], wait: '@writes' }) + w4.who('Olivia', 1010, 292, 1.6, { on: 0, now: ['4@olivia'] }) + part(label(1010, 400, 'How often is it right?'), { on: 4, now: ['4@right'], wait: '@often' });
    s += w4.txt(X, 470, 'Tokens', { on: 3, wait: 0 }, B) + ['Did', 'my', 'water', 'pay', 'ment', 'go', 'through', '?'].map(function (q, i) { return w4.block(X + 110 + i * 122, 440, 112, 50, q, '#DCE8FA', '#7FA6E8', { on: 3, now: ['3@token'], wait: L(3, '@small') + i * 70 }); }).join('') + part(label(0, 526, 'You pay for each one, read or written', null, { left: X + 110 }), { on: 3, now: ['3@pay'], wait: '@pay' }) + part(label(0, 526, 'First a test, then the merge', null, { right: 1184 }), { on: 5, now: ['5@test'], wait: '@test' }) + w4.note(X, 592, 'The cut into tokens is an example', { on: 3, wait: '@piece' });
    return { s: s };
  };
  S[3] = function () {
    var g = t.HOME, s = part(draw('HomeDesk', g.x, g.y, g.f, {}), KP({ on: 0 }));
    s += printer(g, { on: 0, off: '4@prints' }, {}) + printer(g, { on: 4, now: ['4@prints'], wait: '@prints' }, { sheet: 'stripe' });
    s += t.alice(g, -34, -10, { on: 0, now: ['1@alice', '4@she'] }, { pose: 'stand' });
    var af = t.at(g, -34, -10);
    s += part(label(150, 612, 'Alice', [af[0], af[1] + 6], { from: [162, 594] }), { on: 0, now: ['1@alice', '2@she', '4@she'] }) + t.inv(880, 224, 230, ST[2], { on: 2, off: '4@prints', now: ['2@invitations'], wait: '@invitations' }) + part(label(880, 350, 'An invitation for a party'), { on: 2, off: '4@prints', now: ['2@party'], wait: '@party' });
    COL.forEach(function (x, i) { [180, 310].forEach(function (y, j) { s += t.inv(x, y, 144, ST[i], { on: 4, now: [['4@stripe', '4@crooked', '5@clean'][i]], wait: L(4, '@six') + (j * 3 + i) * 260 }); }); });
    s += part(label(700, 408, 'A stripe'), { on: 4, now: ['4@stripe'], wait: '@stripe' }) + part(label(880, 408, 'Crooked'), { on: 4, now: ['4@crooked'], wait: '@crooked' }) + part(label(1060, 408, 'Clean'), { on: 5, now: ['5@clean'], wait: '@clean' });
    s += part(label(400, 580, 'At home: 30 cents for a card'), { on: 2, now: ['2@thirty'], wait: '@thirty' }) + part(label(880, 540, 'Copy shop: 60 cents for a card'), { on: 3, now: ['3@sixty'], wait: '@sixty' });
    return { s: s };
  };
  S[4] = function () {
    var X = [160, 300, 460], s = '', go = {}, b = [300, 560], F = [], fly;
    s += part(k.halo(b[0], b[1], 74, 32) + draw('PaperBin', b[0], b[1], 2.9, {}), KP({ on: 0, now: ['1@bin'] }));
    X.forEach(function (x, i) { [160, 268].forEach(function (y, j) { var id = 'cd' + i + j; s += t.inv(x, y, 122, ST[i], { on: 0, now: i === 2 ? ['3@two'] : [] }, i < 2 ? id : ''); if (i < 2) F.push([id, x, y]); }); });
    s += part(label(300, 612, '4 cards: also paid'), { on: 1, now: ['1@paid'], wait: '@paid' }) + part(label(460, 344, '2 clean cards'), { on: 3, now: ['3@two'], wait: '@two' });
    s += t.paper(630, 112, 550, 262, 'Old printer at home', '#74977A', { on: 2, now: ['2@six'], wait: '@six' }) + t.row(630, 208, 550, '6 cards × 30 cents', '', { on: 2, now: ['2@eighty'], wait: '@thirty' }) + t.line(1156, 208, '$1.80', { on: 2, wait: '@one' }, bold, 'end') + t.row(630, 254, 550, 'Clean cards', '2', { on: 3, now: ['3@two'], wait: '@two' }) + t.row(630, 300, 550, 'One clean card: $1.80 ÷ 2', '', { on: 3, now: ['3@ninety'], wait: '@one' }) + t.line(1156, 300, '90 cents', { on: 3, wait: '@ninety' }, bold, 'end');
    s += t.paper(630, 408, 550, 120, 'Copy shop', NAVY, { on: 4, now: ['4@copy'], wait: '@copy' }) + t.row(630, 504, 550, 'One clean card', '60 cents', { on: 4, now: ['4@sixty'], wait: '@sixty' });
    s += t.pic('OldPrinter', 686, 616, 1.1, { on: 5, now: ['5@printer'], wait: '@cheap' }, {}) + part(label(0, 600, 'The cheap printer is the expensive one', null, { left: 734 }), { on: 5, now: ['5@expensive'], wait: '@expensive' });
    fly = function (f, i) { return function (mv) { var w = L(1, '@bad') + i * 320, dx = b[0] - f[1], dy = b[1] - 120 - f[2]; k.fly(f[0], mv, [[0, [0, 0], 1], [w, [0, 0], 1, 'cubic-bezier(.4,.1,.4,1)'], [w + 760, [dx, dy], 1, 'ease-in'], [w + 1080, [dx, dy + 60], 0]]); }; };
    go[1] = function (mv) { F.forEach(function (f, i) { fly(f, i)(mv); }); };
    [2, 3, 4, 5].forEach(function (n) { go[n] = function () { F.forEach(function (f) { k.fly(f[0], false, [[0, [b[0] - f[1], b[1] - 60 - f[2]], 0]]); }); }; });
    return { s: s, go: go };
  };
  // step 5: the sum out of blocks, and the check in code
  S[5] = function () {
    var s = '', T = { rx: -10, ry: -10 }, html = v.solid('s5t', 'Tokens of all tries', 470, 92, 'sand', { d: 80, fs: 33, r: 16 }) + v.solid('s5l', '', 540, 14, 'slate', { d: 60, r: 7 }) + v.solid('s5r', 'Right answers', 470, 92, 'mint', { d: 80, fs: 33, r: 16 }) + v.solid('s5e', '=', 74, 74, 'slate', { d: 50, fs: 44, r: 14 }) + v.solid('s5c', 'Cost per successful task', 440, 130, 'blue', { d: 90, fs: 32, r: 18 }), at = function (x, y) { return Object.assign({ x: x, y: y }, T); };
    var th = [['s5t', [[3, at(352, 192), 'drop', L(3, '@tokens') - 200]]], ['s5l', [[3, at(352, 268), 'slide', L(3, '@divides') - 200, 600]]], ['s5r', [[3, at(352, 346), 'drop', L(3, '@right') - 200]]], ['s5e', [[3, at(694, 268), 'drop', L(3, '@right') + 350]]], ['s5c', [[3, at(966, 268), 'drop', L(3, '@right') + 550, 700]]]];
    s += v.scene(html, { on: 0 }, 's5s', k.cam3) + part(label(0, 126, 'The same sum as for the cards', null, { left: 96 }), { on: 1, off: 3, now: ['1@sum'], wait: '@sum' });
    // the sum of the cards from the step before, until the sum of the app comes
    s += t.sum3(360, [['$1.80', 130, '#5E6B85', 'six cards'], ['2', 130, '#3F8F5F', 'clean cards'], ['90 cents', 150, '#4B7BD0', 'one clean card']], '÷', { on: 1, off: 3, wait: '@sum' });
    s += [['A card', 'One try', '@try', NAVY], ['A clean card', 'A right answer', '@answer', GREEN]].map(function (q, i) { return k.duo(96 + i * 372, 190, 344, q[0], q[1], { on: 2, off: 3, now: ['2' + q[2]], wait: i ? '@clean' : '@card' }, q[3], 0, { on: 2, off: 3, wait: q[2] }); }).join('');
    s += w4.ide(96, 452, 1088, 128, 'the check of one question', { on: 4, now: ['4@code', '5@check'], wait: '@code' }) + w4.src(108, 536, 1064, ' ', 'amounts(answer) == {' + F.n('41.75') + '} ' + F.k('and') + ' ' + F.s('"fail"') + ' ' + F.k('in') + ' answer.lower()', { on: 5, now: ['5@failed', '5@dollars'], wait: '@writes' });
    return { s: s, go: k.d3(5, th) };
  };
  // step 6: thirty real tries in three trays
  S[6] = function () {
    var s = '', T = { rx: -10, ry: -8 }, Y = [180, 328, 476], N = [10, 4, 8], Q = [['Simple', 'How much is due?', 2, '@simple'], ['Messy', 'did it go thru, and ...', 3, '@messy'], ['No answer', 'My gas bill?', 4, '@without']], html = '', th = [], w = L(5, '@twenty');
    Q.forEach(function (q, r) { var P = Object.assign({ x: 726, y: Y[r] }, T), i; html += v.glass('t6g' + r, 560, 100, '', { d: 60, r: 20, e: 7 }); th.push(['t6g' + r, [[q[2], P, 'slide', L(q[2], q[3]) - 200, 600]]]); s += w4.txt(96, Y[r] - 6, q[0], { on: q[2], now: [], wait: q[3] }, B) + w4.txt(96, Y[r] + 28, q[1], { on: q[2], wait: q[3] }, { c: 'k' }) + part(text(1184, Y[r] + 10, N[r] + ' of 10', { a: 'end', s: 'font-size:28px;font-weight:700' }), KP({ on: 6, wait: ['@simple', '@messy', '@last'][r] }));
      for (i = 0; i < 10; i++) { var I = v.on(P, { x: -239 + i * 53, y: 0, z: -12 }); html += v.solid('t6w' + r + i, '', 44, 58, 'sky', { d: 30, r: 10 }) + v.solid('t6x' + r + i, '', 44, 58, i < N[r] ? 'mint' : 'clay', { d: 30, r: 10 }); th.push(['t6w' + r + i, [[q[2], I, 'drop', L(q[2], q[3]) + 150 + i * 45, 480], [5, 0, 'cut', w + (r * 10 + i) * 30]]], ['t6x' + r + i, [[5, I, 'in', w + (r * 10 + i) * 30 - 40]]]); } });
    s += t.sum3(270, [['3', 130, '#4B7BD0', 'questions'], ['10', 130, '#5E6B85', 'times each'], ['30', 150, NAVY, 'tries']], '×', { on: 1, off: 2, wait: '@three' }, [0, L(1, '@ten') - L(1, '@three'), L(1, '@times') - L(1, '@three')]);
    s += v.scene(html, { on: 0 }, 't6s', k.cam3) + part(label(0, 126, 'Three questions, ten times each', null, { left: 96 }), { on: 1, off: 2, now: ['1@three'], wait: '@three' }) + part(label(0, 572, '22 of 30 are right', null, { left: 96 }), { on: 5, now: ['5@twenty'], wait: '@twenty' }) + w4.note(1184, 580, 'Real runs of qwen3.5:4b', { on: 5, wait: '@small' }, 'end');
    return { s: s, go: k.d3(6, th) };
  };
  // step 7: the real output of the script row by row, the two sums, and the price of each question
  S[7] = function () {
    k.dir = 'bill-app';
    var n = k.nums, s = '', X = 96, W = 1088, z = 640 / 8651, R = [['All three', 3403, 2, '@three', NAVY, '3,403'], ['Simple', 2523, 3, '@two', '#5C8FD6', '2,523'], ['Messy', 8651, 4, '@eight', '#C4604A', '8,651']];
    s += w4.term(X, 108, W, 222, 'Terminal', { on: 0, now: [] }) + w4.typ('ty7', X + 12, 174, W - 24, '$ uv run python cost_per_success.py', { on: 1, wait: 0 }, 60, 42) + [['small model, all docs: 22 of 30 pass, 72,698 input + 2,170 output tokens', 1, '@used', ['1@tokens', '2@twenty']], ['  3,403 tokens per pass', 2, '@three', ['2@three']], ['  simple     10 of 10 pass, 2,523 tokens per pass', 3, '@simple', ['3@simple']], ['  messy       4 of 10 pass, 8,651 tokens per pass', 4, '@messy', ['4@messy']]].map(function (q, i) { return w4.cmd(X + 12, 208 + i * 33, W - 24, q[0], { on: q[1], now: q[3], wait: q[2] }); }).join('');
    var num = function (x, w, v, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="342" width="' + (w + 12) + '" height="52" rx="13"/>' + n.chip(x, 368, w, v, c, 40), KP(o)); }, sg = function (x, q, o) { return part(text(x, 377, q, { a: 'middle', s: bold + ';font-size:26px' }), KP(o)); };
    s += num(X, 104, '72,698', '#5E6B85', { on: 1, wait: '@seventy' }) + sg(X + 126, '+', { on: 1, wait: '@seventy' }) + num(X + 148, 92, '2,170', '#5E6B85', { on: 1, wait: '@seventy' }) + sg(X + 262, '=', { on: 1, wait: '@thousand' }) + num(X + 284, 104, '74,868', '#4B7BD0', { on: 1, now: ['1@thousand', '2@divide'], wait: '@thousand' });
    s += num(X + 480, 104, '74,868', '#4B7BD0', { on: 2, wait: '@divide' }) + sg(X + 606, '÷', { on: 2, wait: '@divide' }) + num(X + 628, 60, '22', '#3F8F5F', { on: 2, now: ['2@twenty'], wait: '@twenty' }) + sg(X + 710, '=', { on: 2, wait: '@costs' }) + num(X + 732, 100, '3,403', NAVY, { on: 2, now: ['2@three'], wait: '@three' }) + w4.txt(X + 850, 376, 'for one right answer', { on: 2, wait: '@three' }, B);
    s += w4.txt(X, 432, 'Tokens for one right answer', { on: 2, wait: '@costs' }, B); s += w4.note(1184, 432, 'Input: read. Output: written. The lines are shortened', { on: 1, wait: '@used' }, 'end');
    s += R.map(function (q, i) { var y = 448 + i * 50; return w4.txt(X, y + 28, q[0], { on: q[2], wait: i ? ['', '@simple', '@messy'][i] : q[3] }) + part('<rect x="250" y="' + y + '" width="' + q[1] * z + '" height="38" rx="9" fill="' + q[4] + '"/>' + text(250 + q[1] * z + 18, y + 28, q[5], B), KP({ on: q[2], now: [], wait: q[3] })); }).join('');
    s += part(label(0, 622, '6 of 10 tries failed', null, { left: 250 }), { on: 4, now: ['4@failed'], wait: '@six' }) + part(label(0, 622, 'The price depends on the question', null, { right: 1184 }), { on: 5, now: ['5@depends'], wait: '@depends' });
    return k.typed({ s: s }, 5);
  };
  S[8] = function () {
    var s = '', x = 420, z = 560 / 3403, Y = [168, 308, 448], T = [['All tries count', 'as right answers', 2496, 2, '@divide', '@two', '#C6D3E8', '74,868 ÷ 30'], ['Failed tries', 'left out', 2330, 4, '@leave', '@two', '#C6D3E8', '51,260 ÷ 22'], ['The full count', '', 3403, 6, '@full', '@full+300', NAVY, '74,868 ÷ 22']];
    s += t.line(x, 124, 'Tokens for one right answer', { on: 1, wait: '@numbers' }, bold);
    T.forEach(function (q, i) {
      var y = Y[i];
      s += t.line(96, y + (q[1] ? -6 : 8), q[0], { on: q[3], wait: q[4] }, bold) + (q[1] ? t.line(96, y + 26, q[1], { on: q[3], wait: q[4] }) : '') + t.bar(x, y, q[2] * z, String(q[2]).replace(/(\d)(\d{3})$/, '$1,$2'), { on: q[3], now: [q[3] + q[4]], wait: q[5] }, q[6], 44) + part('<text x="' + (x + 18) + '" y="' + (y + 8) + '" style="fill:' + (i === 2 ? '#fff' : NAVY) + '">' + q[7] + '</text>', KP({ on: q[3], wait: q[5] }));
    });
    s += part(label(0, 232, 'A wrong answer counts like a right one', null, { left: x }), { on: 3, now: ['3@wrong'], wait: '@wrong' });
    s += part(label(0, 372, 'The cards in the bin: forgotten', null, { left: x }), { on: 5, now: ['5@forget'], wait: '@forget' }) + t.pic('PaperBin', 1124, 326, 1.7, { on: 5, now: ['5@bin'], wait: '@cards' }) + t.inv(1078, 356, 54, 'stripe', { on: 5, wait: '@cards' }) + t.inv(1150, 366, 54, 'skew', { on: 5, wait: '@cards+200' });
    s += part(label(0, 514, 'The price of a right answer', null, { left: x }), { on: 6, now: ['6@price'], wait: '@price' }) + t.note(96, 632, 'The same real test, 30 tries of the small model', { on: 1, wait: '@tries' });
    // the numbers of the test that the three sums use
    s += [[96, 60, '30', 'tries', '#5E6B85', 1, 0, ['2@thirty']], [266, 60, '22', 'right', '#3F8F5F', 1, 120, ['6@right']], [432, 104, '74,868', 'tokens in all tries', '#4B7BD0', 1, 240, ['2@divide', '6@full']], [770, 104, '51,260', 'tokens in the 22 right tries', '#5E6B85', 4, 0, ['4@leave']]].map(function (q) { return part('<rect class="hl" x="' + (q[0] - 6) + '" y="552" width="' + (q[1] + 12) + '" height="52" rx="13"/>' + k.nums.chip(q[0], 578, q[1], q[2], q[4], 40) + text(q[0] + q[1] + 14, 586, q[3]), KP({ on: q[5], now: q[7], wait: q[5] === 1 ? L(1, '@tries') + q[6] : '@leave' })); }).join('');
    return { s: s };
  };
})();

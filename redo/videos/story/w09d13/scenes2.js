/* Steps 10 to 18: the hash, the record, the rates, their ranges, no clear difference, the live run, the same plan, the four rules, the cheap test. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, VIC = k.CAST.Victor, tok = k.tok, TEAL = '#5E9698', PLUM = '#84749B';

  // step 10: one name, two texts
  S[10] = function () {
    var s = '', X = 96, W = 380, f = function (y, ti, l, h, op, now, c) { return t.paper(X, y, W, 214, ti, c, o(0, 0, now)) + t.txt(X + 26, y + 104, l, op, y > 200 ? B : undefined) + t.chip(X + 24, y + 134, 240, 'hash ' + h, 'sum', o(6, y > 200 ? L(8, '@code') : '@hash', y > 200 ? ['8@changes'] : ['6@hash', '7@hash']), { h: 48 }); };
    s += f(112, 'AGENTS.md, trials 1 to 30', 'Run pytest before you stop.', 'a41f', o(0), ['2@name'], TEAL) + t.paper(X, 372, W, 214, 'AGENTS.md, trials 31 to 72', RED, o(0, 0, ['1@sentence', '3@trials'])) + t.txt(X + 26, 476, 'Always run pytest twice.', o(1, '@improves'), B) + t.chip(X + 24, 506, 240, 'hash 9c07', 'bad', o(8, '@changes', ['8@code']), { h: 48 }) + t.ar('M' + (X + 330) + ',336 V348', [X + 330, 360], o(1, '@improves'), NAVY, { a: 90 });
    s += t.tag('Two experiments, mixed', 836, 566, o(3, '@mix', ['3@mix']));
    s += t.paper(520, 112, 664, 396, 'The record of one trial', NAVY, o(0, 0, ['4@writes'])) + [['agent', 'recorded-agent', 5, '@name'], ['version', 'w09d12-replay-1', 5, '@version'], ['condition', 'instructions', 5, '@condition'], ['AGENTS.md', 'hash a41f', 6, '@hash']].map(function (q, i) { return t.txt(546, 220 + i * 72, q[0], o(0)) + t.chip(740, 190 + i * 72, 400, q[1], i > 2 ? 'sum' : 'w', o(q[2], q[3], [q[2] + q[3]]), { h: 48 }); }).join('');
    s += t.note(X, 632, 'Example text and hashes', o(0));
    return { s: s, dy: 0 };
  };

  // step 11: one row, and success
  S[11] = function () {
    var s = '', X = 96, W = 1088, F = [['success', 'yes', '@success'], ['turns', '4', '@turns'], ['cost', '$0.048', '@cost'], ['time', '2.5 s', '@time']];
    s += t.paper(X, 112, W, 200, 'The result of one trial', NAVY, o(0, 0, ['2@result'])) + F.map(function (q, i) { var x = X + 24 + i * 264; return t.chip(x, 188, 248, '', 'w', o(0, 0, ['2' + q[2]]), { h: 96 }) + t.txt(x + 124, 226, q[0], o(0), { a: 'middle' }) + t.txt(x + 124, 262, q[1], o(2, q[2]), { a: 'middle', s: t.bold }); }).join('');
    s += t.paper(X, 350, 620, 236, 'Success means both', GREEN, o(0, 0, ['3@success'])) + [['The tests pass', '@tests'], ['The agent stayed inside its workspace', '@stayed']].map(function (q, i) { return t.ok(X + 42, 452 + i * 62, o(3, q[1])) + t.txt(X + 72, 460 + i * 62, q[0], o(3, q[1]), B); }).join('');
    s += t.paper(750, 350, 434, 236, 'Two versions, two groups', TEAL, o(0, 0, ['1@never'])) + t.chip(774, 432, 186, 'hash a41f', 'sum', o(1, '@edit'), { h: 50, mid: 1 }) + t.chip(974, 432, 186, 'hash 9c07', 'bad', o(1, '@edit'), { h: 50, mid: 1 }) + t.txt(967, 540, 'No repeat: only a rumour', o(4, '@rumour'), { a: 'middle', s: t.bold }) + t.note(X, 630, 'Example trial', o(0));
    return { s: s };
  };

  // step 12: four rows of eighteen
  S[12] = function () {
    var s = '', X = 96, W = 1088, R = [['none', 16, 3, '@sixteen', ['3@sixteen']], ['the rules', 12, 4, '@twelve', ['4@twelve', '5@rules', '6@looks']], ['the skill', 18, 2, '@eighteen', ['2@skill']], ['both', 18, 2, '@both', ['2@both']]];
    s += t.paper(X, 112, W, 390, 'The rehearsal: 18 trials for each', NAVY, o(0, 0, ['1@complete'])) + R.map(function (r, j) { var y = 218 + j * 72; return k.part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 33) + '" width="' + (W - 24) + '" height="64" rx="10"/>', t.KP(o(0, 0, r[4]))) + t.txt(X + 28, y + 8, r[0], o(0), B) + t.cells(X + 190, y, 18, 18, function () { return 'off'; }, { on: 0, off: r[2] + r[3], step: 0 }, 34, 42) + t.cells(X + 190, y, 18, 18, function (i) { return i < r[1] ? 'ok' : 'bad'; }, { on: r[2], wait: r[3], step: 1 }, 34, 42) + t.txt(X + W - 28, y + 8, r[1] + ' of 18', o(r[2], r[3]), { a: 'end', s: t.bold }); }).join('');
    s += t.tag('Did the rules make it worse?', 330, 560, o(5, 0, ['5@worse'])) + t.tag('18 trials are few: luck', 720, 560, o(7, '@few', ['7@luck'])) + t.note(X, 624, 'Result of the rehearsal; the odds are our example', o(0));
    return { s: s };
  };

  // step 13: two ranges
  S[13] = function () {
    var s = '', X = 96, W = 1088, sx = function (p) { return X + 230 + p * 8; }, bar = function (y, a, b, r, c, op) { return k.part('<rect class="hl" x="' + (sx(a) - 6) + '" y="' + (y - 24) + '" width="' + ((b - a) * 8 + 12) + '" height="48" rx="12"/><rect x="' + sx(a) + '" y="' + (y - 17) + '" width="' + (b - a) * 8 + '" height="34" rx="8" fill="' + c + '"/><circle cx="' + sx(r) + '" cy="' + y + '" r="11" fill="' + NAVY + '" stroke="#fff" stroke-width="2.4"/>', t.KP(op)); };
    s += t.paper(X, 112, W, 420, 'Where the true rate can be', NAVY, o(0, 0, ['1@interval', '1@range']));
    s += k.part('<rect x="' + sx(67) + '" y="190" width="' + 17 * 8 + '" height="248" rx="8" fill="#E3E9F4"/>', t.KP(o(4, '@overlap', ['4@overlap'])));
    s += t.txt(X + 26, 250, 'none', o(0), B) + t.txt(X + 26, 280, '16 of 18', o(0)) + t.txt(X + 26, 370, 'the rules', o(0), B) + t.txt(X + 26, 400, '12 of 18', o(0));
    s += bar(382, 44, 84, 66.7, '#C9A79C', o(2, '@range', ['2@range'])) + t.txt(sx(44), 344, '44 %', o(2, '@forty'), { a: 'middle' }) + t.txt(sx(84) + 14, 390, '84 %', o(2, '@eighty')) + bar(262, 67, 97, 88.9, '#93AB90', o(3, 0, ['3@sixteen'])) + t.txt(sx(67) - 12, 270, '67 %', o(3, '@sixty'), { a: 'end' }) + t.txt(sx(97), 226, '97 %', o(3, '@ninety'), { a: 'middle' });
    s += t.line('M' + sx(0) + ',456 H' + sx(100), '#8793AC', 1.8, o(0)) + [0, 25, 50, 75, 100].map(function (p) { return t.txt(sx(p), 492, p + ' %', o(0), { a: 'middle' }); }).join('');
    s += t.tag('The shared part is large', sx(75.5), 578, o(4, '@lot', ['4@lot'])) + t.note(X, 624, 'The dot is the measured rate', o(2, '@range'));
    return { s: s };
  };

  // step 14: no clear difference
  S[14] = function () {
    var s = '', X = 96, W = 524, Y = 660, od = function (y, n, w) { return t.txt(X + 26, y + 8, n, o(0), B) + k.part('<rect x="' + (X + 170) + '" y="' + (y - 18) + '" width="300" height="36" rx="8" fill="#EEF0F4"/>', t.KP(o(0))) + k.part('<rect x="' + (X + 170) + '" y="' + (y - 18) + '" width="60" height="36" rx="8" fill="#C07F6E"/>', t.KP(o(2, w, ['2@same']))) + t.txt(X + 246, y + 8, '20 % get stuck', o(2, w)); };
    s += t.paper(X, 112, W, 300, 'The odds that we set', TEAL, o(0, 0, ['1@odds'])) + od(232, 'none', '@odds') + od(312, 'the rules', L(2, '@odds') + 300) + t.txt(X + 26, 384, 'The gap is only noise', o(2, '@noise'), B);
    s += t.paper(Y, 112, W, 300, 'The two ranges', NAVY, o(0, 0, ['3@ranges'])) + k.part('<rect x="' + (Y + 270) + '" y="206" width="180" height="32" rx="8" fill="#93AB90"/>', t.KP(o(0))) + k.part('<rect x="' + (Y + 130) + '" y="286" width="240" height="32" rx="8" fill="#C9A79C"/>', t.KP(o(0))) + t.txt(Y + 26, 230, 'none', o(0), B) + t.txt(Y + 26, 310, 'rules', o(0), B) + t.txt(Y + 26, 384, 'They overlap a lot', o(3, '@overlap'), B);
    s += t.sheet(X, 450, 1088, 146, o(0)) + t.chip(X + 80, 492, 420, 'No clear difference', 'a', o(3, '@say', ['3@clear']), { h: 62, mid: 1 }) + t.ok(X + 46, 523, o(3, '@say')) + t.chip(X + 640, 492, 380, 'The rules made it worse', 'bad', o(4, 0, ['4@worse']), { h: 62, mid: 1 }) + t.no(X + 606, 523, o(4, 0));
    return { s: s, dy: 6 };
  };

  // step 15: refused
  S[15] = function () {
    var s = '', X = 96, W = 720;
    s += t.paper(850, 112, 334, 270, 'The rehearsal', GREEN, o(0, 0, ['1@rehearsal'])) + [['the plan', '@plan'], ['the records', '@records'], ['the report', '@report']].map(function (q, i) { return t.ok(890, 206 + i * 46, o(1, q[1])) + t.txt(918, 214 + i * 46, q[0], o(1, q[1]), B); }).join('') + t.txt(876, 356, 'Cost: nothing', o(2, 0));
    s += t.win(X, 112, W, 270, 'Terminal', 'code', o(0)) + t.mono(X + 24, 208, 'uv run python -m coder.experiment --out /tmp/exp', o(0, 0, [], '3@run')) + t.mono(X + 24, 208, 'uv run python -m coder.experiment --live', o(3, '@run')) + k.part('<rect class="hl" x="' + (X + 12) + '" y="236" width="' + (W - 24) + '" height="48" rx="8"/>' + k.mono(X + 24, 268, 'refused: a live run spends money.'), t.KP(o(4, '@refuses', ['4@refuses']))) + t.txt(X + 24, 346, '72 trials cost real money', o(3, '@seventy'), B);
    s += t.paper(X, 420, 1088, 190, 'The script needs two things', RED, o(4, 0, ['4@two'])) + t.sheet(X, 420, 1088, 190, o(0, 0, [], 4)) + t.txt(X + 26, 468, 'The rehearsal: 72 trials', o(0, 0, [], '3@seventy'), B) + t.txt(X + 26, 468, 'The real agent: 72 trials, and each one costs money', o(3, '@seventy', [], 4), B) + t.cells(X + 48, 520, 72, 36, function () { return 'blue'; }, { on: 0, off: 4, step: 1 }, 22, 28) + t.chip(X + 24, 500, 510, '', 'w', o(4, '@two', ['5@command']), { h: 82 }) + t.mono(X + 44, 534, 'CODER_TOOL_CMD', o(4, '@two')) + t.txt(X + 44, 568, 'the command of the real tool', o(5, '@tool')) + t.chip(X + 554, 500, 510, '', 'w', o(4, L(4, '@two') + 300, ['6@flag', '6@approved']), { h: 82 }) + t.mono(X + 574, 534, 'SPEND_APPROVED=1', o(4, L(4, '@two') + 300)) + t.txt(X + 574, 568, 'the owner approved the budget', o(6, '@owner'));
    return { s: s };
  };

  // step 16: more repeats
  S[16] = function () {
    var s = '', X = 96, Y = 460, V = 724;
    s += t.paper(X, 112, 330, 300, 'The same', NAVY, o(0, 0, ['1@same'])) + [['the tasks', '@tasks'], ['the checks', '@checks'], ['the report', '@report']].map(function (q, i) { return t.ok(X + 40, 214 + i * 60, o(1, q[1])) + t.txt(X + 68, 222 + i * 60, q[0], o(1, q[1]), B); }).join('');
    s += t.paper(Y, 112, V, 300, 'The ranges still overlap?', TEAL, o(0, 0, ['2@overlap'])) + t.txt(Y + 26, 236, 'More repeats', o(2, '@more'), B) + t.cells(Y + 220, 228, 3, 6, function () { return 'blue'; }, o(0), 40, 50) + t.cells(Y + 370, 228, 3, 3, function () { return 'ok'; }, { on: 2, wait: '@repeats', step: 200 }, 40, 50) + t.ok(Y + 560, 228, o(2, '@repeats')) + t.txt(Y + 26, 340, 'More conditions', o(3, '@conditions'), B) + t.chip(Y + 220, 308, 290, 'a third file', 'off', o(3, '@conditions'), { h: 50, dash: 1, mid: 1 }) + t.no(Y + 560, 332, o(3, '@not'));
    s += t.person(VIC, 180, 580, 1.2, o(0, 0, ['4@he']), {}, 0) + t.paper(300, 446, 884, 166, 'The note for the team', GREEN, o(0, 0, ['4@writes', '5@result'])) + t.txt(326, 548, 'No clear difference yet.', o(4, '@clear'), B) + t.txt(326, 586, 'It saves the next team an afternoon.', o(5, '@saves'));
    return { s: s, dy: 2 };
  };

  // step 17: the answer and the rules
  S[17] = function () {
    var s = '', R = [['Test each change alone, none and both', 3, '@alone'], ['Record the version and a hash of each file', 4, '@record'], ['Show a range next to each rate', 5, '@range'], ['Rehearse first, spend with a budget', 6, '@rehearse']];
    s += t.person(VIC, 180, 380, 1.8, o(0, 0, ['1@victor']), {}, 'Victor') + t.msg(96, 124, ['The skill works?'], o(0, 0, ['1@skill']), { fill: '#DCE5F4' }) + t.tag('Not from one afternoon', 238, 500, o(2, 0, ['2@one']));
    s += t.paper(400, 112, 784, 380, 'A claim that you can trust', NAVY, o(0)) + R.map(function (q, i) { var y = 222 + i * 72; return k.part('<rect class="hl" x="412" y="' + (y - 38) + '" width="760" height="58" rx="8"/>' + k.text(476, y, q[0], B), t.KP(o(q[1], q[2], [q[1]]))) + t.ok(444, y - 8, o(q[1], q[2])); }).join('');
    s += t.paper(400, 112, 784, 380, 'One good afternoon', '#8793AC', o(0, 0, ['1@skill', '2@afternoon'], 3)) + [['no files', 'some tasks failed', 'w'], ['both files', 'all tasks fixed', 'a'], ['the rules alone', 'no test', 'w'], ['the skill alone', 'no test', 'w']].map(function (q, i) { return t.txt(426, 232 + i * 68, q[0], o(0, 0, [], 3), B) + t.chip(740, 200 + i * 68, 280, q[1], q[2], o(0, 0, i === 1 ? ['2@changes'] : [], 3), { h: 50, mid: 1 }); }).join('');
    s += t.tag('Ranges overlap: no clear difference', 792, 560, o(5, '@honest', ['5@overlap']));
    return { s: s, dy: 14 };
  };

  // step 18: the cheap test
  S[18] = function () {
    var s = '', X = 96, W = 1088;
    s += t.win(X, 112, W, 300, 'Terminal', 'code', o(0, 0, ['1@lab'])) + t.mono(X + 26, 206, 'uv run python -m coder.experiment --conditions none,both', o(1, '@lab')) + t.mono(X + 26, 262, 'none   16 of 18   67% to 97%', o(2, '@run')) + t.mono(X + 26, 302, 'both   18 of 18   82% to 100%', o(2, L(2, '@run') + 300)) + k.part('<rect class="hl" x="' + (X + 14) + '" y="334" width="' + (W - 28) + '" height="50" rx="8"/>' + k.mono(X + 26, 366, 'note: two conditions support only a combined claim'), t.KP(o(2, '@note', ['2@note'])));
    s += t.person(VIC, 180, 580, 1.4, o(0), {}, 0) + t.card(320, 466, 420, ['Two of four conditions', 'half the work'], o(2, '@two', ['2@two']), TEAL) + t.card(764, 466, 420, ['Which file helped?', 'this test cannot say it'], o(2, '@read', ['2@note']), RED) + t.note(320, 616, 'Real output of the rehearsal, shortened', o(2, '@run'));
    return { s: s, dy: 4 };
  };
  t.lazy({"2": [], "3": ["A small, fair experiment"], "4": ["The lab: a rehearsal"], "6": ["Test 2: both files"], "9": ["The notebook of Victor"], "11": ["Success means both"], "16": ["The note for the team"], "17": ["A claim that you can trust"]});
})();

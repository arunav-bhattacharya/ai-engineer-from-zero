/* Steps 10 to 17: the score, the flips, one change for each batch, the suite, new failures, the shortcut, the log, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, ZOE = t.ZOE, hole = t.hole, PX = 812, PW = 372;
  var OKC = '#A9C6AE', BAD = '#D9A092', NEU = '#DDE3EE', BLUE = '#8DA3C4';
  var big = function (x, y, s, o, c) { return k.part('<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font-weight:700;font-size:44px;fill:' + (c || NAVY) + '">' + s + '</text>', t.KP(o)); };

  // step 10: the score
  S[10] = function () {
    var s = [['Before', 96, 12, '80 %', '@eighty', '@twelve'], ['After the fix', 660, 13, '87 %', '@seven', '@thirteen']].map(function (q, i) { return t.paper(q[1], 112, 524, 250, q[0], i ? '#5E9698' : '#8793AC', { on: 0, now: ['2' + q[5]] }) + t.gr(q[1] + 24, 196, 3, 5, 48, function () { return NEU; }, { on: 0 }) + t.gr(q[1] + 24, 196, 3, 5, 48, function (r, c) { return r * 5 + c < q[2] ? OKC : BAD; }, { on: 2, wait: q[5] }) + big(q[1] + 398, 266, q[3], { on: 3, wait: q[4] }) + t.txt(q[1] + 398, 314, q[2] + ' of 15 pass', { on: 2, wait: q[5] }, { a: 'middle' }); }).join('');
    s += [['One fix?', 96, '@one'], ['Two fixes and one new fault?', 660, '@two']].map(function (q) { return hole(q[1], 408, 524, 100) + t.box(q[1], 408, 524, 100, 0, q[0], { on: 4, now: ['4' + q[2], '5@guess'], wait: q[2] }); }).join('') + t.tag('The same score for both', 640, 566, { on: 4, now: ['4@fault'], wait: '@fault' });
    return { s: s, dy: 6 };
  };

  // step 11: the flips
  S[11] = function () {
    var X = 96, W = 680, C = [420, 540, 676], s = t.paper(X, 112, W, 480, 'Task by task', '#5E9698', { on: 0, now: ['2@task'] }) + ['before', 'after'].map(function (q, i) { return t.note(C[i], 204, q, { on: 0 }, 'middle'); }).join('');
    s += [['Late fee', '2 of 3', '3 of 3'], ['Largest payment', '0 of 3', '0 of 3'], ['Bitcoin', '0 of 3', '0 of 3'], ['12 other tasks', '3 of 3', '3 of 3']].map(function (q, i) { var y = 264 + i * 78; return t.row(X, y, W, q[0], '', { on: 0, now: i ? ['6@other'] : ['5@late'] }) + t.bt(C[0], y, q[1], { on: 2, wait: L(2, '@compares') + i * 200 }, 'middle') + t.bt(C[1], y, q[2], { on: 2, wait: L(2, '@compares') + 200 + i * 200 }, 'middle') + (i ? t.txt(C[2], y, 'same', { on: 6, wait: '@no' }, { a: 'middle' }) : t.txt(C[2], y, 'FIXED', { on: 5, now: ['5@flips'], wait: '@flips' }, { a: 'middle', s: t.OKT })); }).join('');
    s += t.paper(812, 112, 372, 100, 'The score: 80 to 87 %', '#8793AC', { on: 0, now: ['1@score'] }).replace('height="100"', 'height="100"') + hole(812, 240, 372, 94) + t.card(812, 240, 372, ['Fail to pass', 'FIXED'], { on: 3, now: ['3@fixed'], wait: '@fail' }, GREEN) + hole(812, 362, 372, 94) + t.card(812, 362, 372, ['Pass to fail', 'BROKE'], { on: 4, now: ['4@broken'], wait: '@pass' }, RED) + hole(812, 484, 372, 108) + t.res(860, 515, 'One fix, no new fault', 1, { on: 6, now: ['6@helped'], wait: '@helped' });
    return { s: s, dy: 6 };
  };

  // step 12: the bakery again
  S[12] = function () {
    var s = t.place({ baker: { on: 0, now: ['1@baker', '2@he', '4@he'] } }) + t.put('Loaf', -40, -2, 36, 1.2, { on: 0, now: ['4@old'] }, {}, 0, 20) + t.put('Loaf', 44, -2, 36, 1.35, { on: 2, now: ['2@bread', '4@new'], wait: '@bread' }, { good: 1 }, 0, 20) + t.put('Figure', -104, -34, 0, .95, { on: 0, now: ['5@zoe', '5@she'] }, ZOE);
    s += t.pin(200, 606, 'Old bread', t.at(-52, -8, 30), { on: 1, now: ['4@old'], wait: '@rule' }) + t.pin(690, 620, 'New bread', t.at(56, -10, 34), { on: 2, now: ['2@better', '4@new'], wait: '@better' });
    s += t.paper(PX, 112, PW, 206, 'One day: two changes', RED, { on: 0, now: ['2@changes'] }) + t.txt(PX + 24, 208, 'New flour', { on: 2, wait: '@flour' }) + t.txt(PX + 24, 246, 'New oven time', { on: 2, wait: '@oven' }) + t.txt(PX + 24, 290, 'Which one helped?', { on: 3, wait: '@which' }, { s: t.BADT });
    s += t.paper(PX, 340, PW, 160, 'Now: one change', GREEN, { on: 4, now: ['4@one'], wait: '@now' }) + t.txt(PX + 24, 434, 'New oven time only', { on: 4, wait: '@thing' }) + t.txt(PX + 24, 474, 'Old bread to compare', { on: 4, wait: '@compares' }, { s: t.OKT });
    s += hole(PX, 522, PW, 78) + t.box(PX, 522, PW, 78, 0, 'One run, one change', { on: 5, now: ['5@change', '5@baseline'], wait: '@same' });
    return { s: s };
  };

  // step 13: the suite grows
  S[13] = function () {
    var X = 96, W = 560, s = t.paper(X, 112, W, 480, 'The test suite', '#5E9698', { on: 0, now: ['2@suite'] });
    var cell = function (i) { return [X + 34 + (i % 6) * 82, 200 + Math.floor(i / 6) * 78]; }, sq = function (i, c, o) { var p = cell(i); return k.part('<rect x="' + p[0] + '" y="' + p[1] + '" width="70" height="66" rx="10" fill="' + c + '"/>', t.KP(o)); }, i;
    for (i = 0; i < 24; i++) s += i < 23 ? sq(i, i < 15 ? BLUE : '#EEF1F7', { on: 0 }) : '';
    s += sq(2, OKC, { on: 2, wait: '@fixed' }) + t.ok(cell(2)[0] + 35, cell(2)[1] + 33, { on: 2, wait: '@fixed' }); for (i = 15; i < 23; i++) s += sq(i, '#5E9698', { on: 4, wait: L(4, '@eight') + (i - 15) * 110 });
    s += t.bt(X + 34, 556, '15 tasks', { on: 0, off: '5@twenty' }) + t.bt(X + 34, 556, '23 tasks', { on: 5, now: ['5@tasks'], wait: '@twenty' });
    s += t.box(790, 112, 394, 84, 'code', 'A change of the code', { on: 0, now: ['2@change'] }) + t.h(776, 676, 154, { on: 2, wait: '@runs' }) + hole(790, 228, 394, 94) + t.card(790, 228, 394, ['Regression set', 'a fixed failure stays a test'], { on: 3, now: ['3@regression'], wait: '@regression' }, GREEN);
    s += t.box(790, 366, 394, 84, 'data', 'Real traces', { on: 0, now: ['4@traces'] }) + t.v(987, 462, 496, { on: 4, wait: '@makes' }) + hole(790, 506, 394, 84) + t.box(790, 506, 394, 84, 0, '8 new tasks', { on: 4, now: ['4@new'], wait: '@eight' }) + t.h(776, 676, 548, { on: 4, wait: L(4, '@eight') + 400 });
    return { s: s, dy: 6 };
  };

  // step 14: two new failures
  S[14] = function () {
    var A = 96, B = 660, W = 524, s = t.paper(A, 112, W, 480, 'A payment at 9 pm', '#A394B8', { on: 0, now: ['2@payment'] }) + t.paper(B, 112, W, 480, 'The largest payment', '#8793AC', { on: 0, now: ['4@largest'] });
    s += t.ask(A + W - 20, 182, ['If I pay at 9 pm, when does it post?'], { on: 2, now: ['2@nine'], wait: '@question' });
    s += [['1', 'The same-day rule', '@another'], ['2', '', 0], ['3', '', 0], ['4', 'After the cutoff', '@right']].map(function (q, i) { var y = 252 + i * 56; return k.part(t.hl(A + 24, y, 340, 46, 8) + '<rect x="' + (A + 24) + '" y="' + y + '" width="340" height="46" rx="8" fill="#F3F5FA" stroke="#D5DBE7" stroke-width="1.4"/>' + k.text(A + 42, y + 31, q[0], t.B), { on: 0, now: q[2] ? ['3' + q[2]] : [], cls: 'keep' }) + (q[2] ? t.txt(A + 76, y + 31, q[1], { on: 3, wait: i ? '@finds' : '@answer' }) : ''); }).join('') + t.txt(A + 382, 283, 'used', { on: 3, wait: '@another' }, { s: t.BADT }) + t.txt(A + 382, 451, 'right text', { on: 3, wait: '@right' }, { s: t.OKT });
    s += hole(A + 24, 508, W - 48, 62) + t.res(A + 60, 516, 'Next fix: the answer step', 0, { on: 6, now: ['6@answer'], wait: '@answer' });
    s += t.res(B + 24, 186, 'Right path', 1, { on: 4, now: ['4@right'], wait: '@right' }) + t.res(B + 220, 186, 'Still a FAIL', 0, { on: 4, now: ['4@fails'], wait: '@fails' });
    s += [1, 2, 3, 4, 5, 6, 7, 8].map(function (q, i) { var x = B + 24 + i * 60; return k.part('<rect x="' + x + '" y="290" width="52" height="86" rx="8" fill="' + (i < 4 ? '#DCE5F4' : '#F3F5FA') + '" stroke="#C3CAD8" stroke-width="1.4"/>' + k.text(x + 26, 341, String(q), { a: 'middle', s: t.bold }), { on: 0, cls: 'keep' }); }).join('') + k.part('<rect x="' + (B + 444) + '" y="290" width="52" height="86" rx="8" fill="none" stroke="' + RED + '" stroke-width="3.4"/>', { on: 5, cls: 'keep', wait: '@eight' }) + t.txt(B + 470, 414, 'its text', { on: 5, wait: '@eight' }, { a: 'middle', s: t.BADT }) + k.part('<path d="M' + (B + 24) + ',394 v10 h232 v-10" fill="none" stroke="' + NAVY + '" stroke-width="2.4"/>', { on: 5, cls: 'keep', wait: '@four' }) + t.bt(B + 140, 440, '4 reach the model', { on: 5, now: ['5@reach'], wait: '@four' }, 'middle');
    s += hole(B + 24, 508, W - 48, 62) + t.res(B + 60, 516, 'Next fix: the search', 0, { on: 6, now: ['6@search'], wait: '@search' });
    return { s: s, dy: 6 };
  };

  // step 15: the shortcut
  S[15] = function () {
    var A = 96, B = 660, W = 524, s = t.paper(A, 112, W, 480, 'The shortcut', RED, { on: 0, now: ['1@shortcut'] }) + t.paper(B, 112, W, 480, 'The honest way', GREEN, { on: 4, now: ['4@other'], wait: 0 }) + t.person(ZOE, 920, 420, 2.3, { on: 0, off: 4 }, { flip: 1 }, 'Zoe');
    s += hole(A + 24, 186, W - 48, 148) + t.note(A + 44, 220, 'In the prompt', { on: 0 }) + t.answer(A + 44, 240, ['Can I pay my bill with Bitcoin?'], { on: 2, now: ['2@question'], wait: '@question' }, '#DCE5F4') + t.bt(A + 44, 312, 'the test question itself', { on: 2, wait: '@example' });
    s += hole(A + 24, 362, W - 48, 86) + t.box(A + 24, 362, W - 48, 86, 0, 'The score jumps', { on: 3, now: ['3@score'], wait: '@score' }) + hole(A + 24, 482, W - 48, 86) + t.res(A + 110, 502, 'It measures nothing', 0, { on: 3, now: ['3@measures'], wait: '@measures' });
    s += hole(B + 24, 186, W - 48, 148) + t.note(B + 44, 220, 'In the prompt', { on: 4, wait: 0 }) + t.answer(B + 44, 240, ['Can I pay by check?'], { on: 4, now: ['4@examples'], wait: '@examples' }, '#DCE5F4') + t.bt(B + 44, 312, 'another example of the same kind', { on: 4, wait: '@kind' });
    s += hole(B + 24, 362, W - 48, 206) + t.gr(B + 48, 386, 1, 4, 76, function () { return BLUE; }, { on: 5, now: ['5@tasks'], wait: '@few' }) + t.txt(B + 48, 498, 'Nobody looks at them', { on: 5, now: ['5@never'], wait: '@never' }) + t.bt(B + 48, 542, 'Held-out set', { on: 6, now: ['6@held'], wait: '@held' });
    return { s: s, dy: 6 };
  };

  // step 16: the log
  S[16] = function () {
    var X = 96, W = 620, s = t.paper(X, 112, W, 480, 'FAILURES.md: the late fee', '#A394B8', { on: 0, now: ['1@write'] });
    s += [['Symptom', 'refuses 1 time in 3', '@symptom'], ['Cause', 'a source that nobody found', '@cause'], ['Fix', 'one repair step', '@fix'], ['Guard', 'the test runs 3 times', '@guard']].map(function (q, i) { var y = 182 + i * 98; return k.part(t.hl(X + 24, y, W - 48, 82) + '<rect x="' + (X + 24) + '" y="' + y + '" width="' + (W - 48) + '" height="82" rx="10" fill="#F3F5FA" stroke="#D5DBE7" stroke-width="1.4"/>', { on: 0, now: ['2' + q[2]].concat(i === 3 ? ['3@guard'] : []), cls: 'keep' }) + t.bt(X + 46, y + 50, q[0], { on: 0 }) + t.txt(X + 190, y + 50, q[1], { on: 2, wait: L(2, q[2]) + 250 }); }).join('');
    s += t.paper(752, 112, 432, 380, 'The score', '#5E9698', { on: 4, now: ['4@score'], wait: 0 }) + t.desk(ZOE, 960, 330, 2, { on: 0, off: 4, now: ['1@write'] }, 'Zoe') + k.part('<path d="M784,416 H1152" stroke="#8792A8" stroke-width="2.4"/>', { on: 4, wait: 0, cls: 'keep' });
    s += [['80 %', '15 tasks', 868, 176, '@eighty', '@fifteen', BLUE], ['91 %', '23 tasks', 1068, 200, '@ninety', '@twenty', NAVY]].map(function (q) { return k.part('<rect x="' + (q[2] - 54) + '" y="' + (415 - q[3]) + '" width="108" height="' + q[3] + '" rx="8" fill="' + q[6] + '"/>', { on: 5, cls: 'keep', wait: q[4] }) + t.bt(q[2], 403 - q[3], q[0], { on: 5, wait: q[4] }, 'middle') + t.bt(q[2], 456, q[1], { on: 4, now: ['4@size', '5' + q[5]], wait: '@size' }, 'middle'); }).join('');
    s += hole(752, 514, 432, 78) + t.res(784, 530, 'Not a clean comparison', 0, { on: 6, now: ['6@clean'], wait: '@not' });
    return { s: s, dy: 6 };
  };

  // step 17: what to remember
  S[17] = function () {
    var X = 96, R = [['Price', 'How often, times the cost', 2, '@price', '#8793AC'], ['The rule is missing', 'Write it into the prompt', 3, '@missing', '#C9A66B'], ['The rule still breaks', 'Add a check in the code', 4, '@breaks', RED], ['One change for each run', 'Compare task by task', 5, '@change', '#5E9698'], ['A fixed failure', 'It stays in the suite as a test', 6, '@keep', GREEN]];
    var s = R.map(function (r, i) { return hole(X, 112 + i * 100, 500, 94) + t.card(X, 112 + i * 100, 500, [r[0], r[1]], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[4]); }).join('') + t.person(ZOE, 760, 320, 1.8, { on: 0 }, {}, 'Zoe') + t.paper(890, 130, 294, 230, 'The loop', '#5E9698', { on: 0, now: ['1@loop'] }) + ['Price', 'Fix one thing', 'Compare', 'Keep the test'].map(function (q, i) { return t.txt(914, 220 + i * 38, (i + 1) + '. ' + q, { on: 1, wait: L(1, '@loop') + i * 200 }); }).join('');
    s += t.paper(650, 412, 534, 186, 'Now: the lab on the page', '#8793AC', { on: 7, now: ['7@lab'], wait: '@lab' }) + t.txt(676, 514, '1. Write the missing router rule', { on: 7, wait: '@router' }) + t.txt(676, 558, '2. Compare the two runs', { on: 7, wait: '@compare' });
    return { s: s };
  };
})();

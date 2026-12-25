/* Steps 1 to 9: the two files, the holes in the claim, the rehearsal, the good night, the cheap test, the two switches, the three questions, the four kinds of nights. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, VIC = k.CAST.Victor, TEAL = '#5E9698', PLUM = '#84749B';
  // the two files. kind r: house rules, s: skill
  t.file = function (x, y, w, kind, op) { return t.card(x, y, w, kind === 'r' ? ['AGENTS.md', 'house rules'] : ['SKILL.md', 'how to calculate'], op, kind === 'r' ? TEAL : PLUM); };

  // step 1: two files, one good afternoon
  S[1] = function () {
    var s = '', X = 300, Y = 740, V = 444;
    s += t.person(VIC, 180, 420, 1.9, o(0, 0, ['1@victor', '6@victor']), { pose: 'phone' }, 'Victor') + t.txt(X, 142, 'Two new files', o(0), B) + t.sheet(X, 164, 370, 270, o(0));
    s += t.card(X + 20, 184, 330, ['AGENTS.md', 'house rules of the project'], o(2, '@house', ['2@rules']), TEAL) + t.card(X + 20, 306, 330, ['skills/money/SKILL.md', 'how to calculate money'], o(3, '@skill', ['3@skill', '4@skill']), PLUM) + t.ar('M680,298 H724', [736, 298], o(1, '@gives'));
    s += t.win(Y + 6, 112, V - 6, 322, 'Coding agent', 'code', o(0, 0, ['1@agent', '5@agent'])) + [0, 1, 2, 3, 4, 5].map(function (i) { var y = 206 + (i % 3) * 72, x = Y + 34 + (i > 2 ? 212 : 0); return t.txt(x + 28, y + 8, 'Task ' + (i + 1), o(0)) + t.ok(x + 8, y, o(5, L(5, '@fixes') + i * 160)); }).join('');
    s += t.sheet(96, 494, 1088, 110, o(0)) + t.txt(122, 558, 'Team chat', o(0), B) + t.msg(256, 526, ['The skill works.'], o(6, '@skill', ['6@works']), { fill: '#DCE5F4' }) + t.tag('Can he know that?', 640, 549, o(7, 0, ['7@know'])) + t.tag('How can he find out?', 940, 549, o(8, '@find', ['8@find']));
    return { s: s };
  };

  // step 2: two holes
  S[2] = function () {
    var s = '', X = 96, W = 524, Y = 660;
    s += t.msg(X, 116, ['The skill works.'], o(0, 0, ['1@claim']), { fill: '#DCE5F4' }) + t.tag('Three holes', 440, 139, o(1, '@three', ['1@holes']));
    s += t.paper(X, 196, W, 392, '1. Runs are not the same', RED, o(0, 0, ['2@agent'])) + t.txt(X + 26, 306, 'Today', o(0), B) + t.chip(X + 170, 274, 220, 'Task fixed', 'a', o(3, '@fix'), { h: 54 }) + t.ok(X + 430, 300, o(3, '@fix')) + t.txt(X + 26, 396, 'Tomorrow', o(0), B) + t.chip(X + 170, 364, 220, 'Task failed', 'bad', o(3, '@fail'), { h: 54 }) + t.no(X + 430, 390, o(3, '@fail')) + t.tag('Victor saw one run', X + W / 2, 510, o(4, 0, ['4@one']));
    s += t.paper(Y, 196, W, 392, '2. Two changes at one time', RED, o(0, 0, ['5@second', '5@two'])) + t.file(Y + 26, 280, 230, 'r', o(0, 0, ['6@rules'])) + t.file(Y + 268, 280, 230, 's', o(0, 0, ['6@skill'])) + t.ar('M' + (Y + 140) + ',386 L' + (Y + 214) + ',440', [Y + 224, 447], o(6, 0), NAVY, { a: 36 }) + t.ar('M' + (Y + 384) + ',386 L' + (Y + 310) + ',440', [Y + 300, 447], o(6, 0), NAVY, { a: 144 }) + t.chip(Y + 142, 458, 240, 'All tasks fixed', 'a', o(5, '@changed'), { h: 54, mid: 1 }) + t.tag('Which one helped?', Y + W / 2, 552, o(6, '@perhaps', ['6@helped']));
    return { s: s, dy: 6 };
  };

  // step 3: no record, then the plan
  S[3] = function () {
    var s = '', X = 96, Y = 480, V = 704;
    s += t.paper(X, 112, 340, 480, '3. No record', RED, o(0, 0, ['1@third'])) + [['Which version?', '@version'], ['Which files?', '@files']].map(function (q, i) { return t.txt(X + 26, 218 + i * 80, q[0], o(1, q[1]), B) + t.txt(X + 26, 250 + i * 80, 'nobody knows', o(1, q[1])) + t.no(X + 290, 224 + i * 80, o(1, q[1])); }).join('') + t.tag('Nobody can repeat it', X + 170, 440, o(2, '@repeat', ['2@repeat']));
    s += t.paper(Y, 112, V, 480, 'A small, fair experiment', GREEN, o(0, 0, ['3@experiment']));
    s += ['none', 'the rules', 'the skill', 'both'].map(function (n, c) { var x = Y + 130 + c * 144; return t.txt(x + 52, 214, n, o(4, L(4, '@four') + c * 90), { a: 'middle', s: t.bold }) + t.cells(x + 14, 250, 18, 3, function () { return 'blue'; }, { on: 4, wait: L(4, '@four') + 300 + c * 200, step: 25 }, 32, 40); }).join('');
    s += [0, 1, 2, 3, 4, 5].map(function (i) { return t.txt(Y + 26, 258 + i * 40, 'Task ' + (i + 1), o(4, '@six')); }).join('') + t.tag('6 tasks × 3 repeats × 4 = 72 trials', Y + V / 2, 540, o(4, '@seventy', ['4@trials']));
    return { s: s };
  };

  // step 4: a rehearsal
  S[4] = function () {
    var s = '', X = 96, W = 524, Y = 660, box = function (x, n, ti, a, op, c) { return t.paper(x, 112, W, 330, ti, c, o(0, 0, n)); };
    s += box(X, ['2@lab', '2@rehearsal', '3@recorded'], 'The lab: a rehearsal', 0, 0, TEAL) + ['Run 1: fixes it at once', 'Run 2: takes a longer way', 'Run 3: fails'].map(function (q, i) { return t.chip(X + 24, 196 + i * 62, W - 48, q, i > 1 ? 'bad' : 'a', o(3, L(3, '@recorded') + i * 260), { h: 50 }); }).join('') + t.txt(X + 26, 416, 'The odds: our example', o(3, '@odds'), B);
    s += box(Y, ['4@real#2'], 'A real agent', 0, 0, '#8793AC') + t.net(Y + W / 2, 250, 1.05, 'm4', o(0), 'Not in this lab') + t.cut(Y + 90, 250, o(4, '@nothing'));
    s += t.sheet(X, 478, 1088, 128, o(0)) + t.ok(X + 40, 536, o(4, '@method')) + t.txt(X + 68, 544, 'The method is real', o(4, '@method'), B) + t.no(X + 400, 536, o(4, '@numbers')) + t.txt(X + 428, 544, 'The numbers are not', o(4, '@numbers'), B) + t.tag('One good run proves little', X + 890, 542, o(5, 0, ['5@one', '5@little']));
    return { s: s };
  };

  var N = { x: 368, y: 366, f: 1.56, U: 104, V: 66 }, A = { x: 940, y: 300, f: .98, U: 104, V: 66 };
  // step 5: the bed, the coffee and the phone
  S[5] = function () {
    var s = '', X = 700;
    s += t.room('Bedroom', N, o(0)) + t.thing('KidBed', N, 4, 28, o(0, 0, ['1@victor', '2@he', '5@he']), { who: Object.assign({ long: 0 }, VIC) }, 0, 60);
    s += t.tag('Victor sleeps badly', 230, 620, o(2, '@slept', ['2@badly'], '5@slept')) + t.tag('One good night', 230, 620, o(5, '@slept', ['5@well', '6@night']));
    s += t.room('HomeKitchen', A, o(0)) + t.cup(X + 90, 480, 1.7, o(3, '@changed', ['4@coffee', '6@coffee'])) + t.fone(X + 330, 476, 1.8, o(3, '@changed', ['4@phone', '5@phone'])) + t.tag('No coffee', X + 90, 552, o(4, '@coffee', ['4@coffee'])) + t.tag('Phone in the kitchen', X + 330, 552, o(4, '@phone', ['4@phone']));
    s += t.tag('Which one helped?', X + 210, 620, o(6, '@perhaps', ['6@perhaps']));
    return { s: s, dy: 2 };
  };

  // step 6: half the work
  S[6] = function () {
    var s = '', col = function (x, ti, n) { return t.paper(x, 112, 380, 300, ti, NAVY, o(0, 0, n)); };
    s += t.person(VIC, 170, 360, 1.7, o(0, 0, ['1@victor', '6@victor']), {}, 'Victor') + col(300, 'Test 1: no files', ['2@no']) + t.txt(490, 280, 'nothing', o(0), { a: 'middle' }) + col(740, 'Test 2: both files', ['2@both', '5@both']) + t.file(766, 190, 328, 'r', o(2, '@both')) + t.file(766, 300, 328, 's', o(2, '@both'));
    s += t.tag('Half the work', 710, 462, o(3, '@half', ['3@half'], 5)) + t.tag('Better', 930, 462, o(5, '@better', ['5@better'])) + t.sheet(96, 506, 1088, 104, o(0)) + t.txt(122, 568, 'What can Victor claim?', o(6, 0), B) + ['The skill helped?', 'The rules helped?', 'Both together?'].map(function (q, i) { return t.chip(420 + i * 250, 534, 236, q, 'q', o(6, L(6, '@claim') + i * 260), { h: 50, mid: 1 }); }).join('');
    return { s: s };
  };

  // the two by two table: c(i) are the four contents: none, rules, skill, both
  var GRID = function (x, y, w, h, ti, tops, sides, on0, nows) {
    var s = t.sheet(x, y, 150 + w * 2, 70 + h * 2, o(0)) + t.line('M' + (x + 140) + ',' + (y + 12) + ' v' + (h * 2 + 46), '#D5DAE4', 1.4, o(0)) + t.line('M' + (x + 14) + ',' + (y + 62) + ' h' + (w * 2 + 122), '#D5DAE4', 1.4, o(0)) + t.line('M' + (x + 14) + ',' + (y + 62 + h) + ' h' + (w * 2 + 122), '#D5DAE4', 1.4, o(0)) + t.line('M' + (x + 142 + w) + ',' + (y + 12) + ' v' + (h * 2 + 46), '#D5DAE4', 1.4, o(0));
    s += tops.map(function (q, i) { return t.txt(x + 142 + w * (i + .5), y + 42, q, on0[0], { a: 'middle', s: t.bold }); }).join('') + sides.map(function (q, i) { return q.split('|').map(function (l, j, a) { return t.txt(x + 24, y + 62 + h * (i + .5) + 8 + (j - (a.length - 1) / 2) * 30, l, on0[1], B); }).join(''); }).join('');
    return s + [0, 1, 2, 3].map(function (i) { return k.part('<rect class="hl" x="' + (x + 150 + (i % 2) * w) + '" y="' + (y + 70 + (i > 1 ? h : 0)) + '" width="' + (w - 16) + '" height="' + (h - 16) + '" rx="10"/>', t.KP(o(0, 0, nows[i]))); }).join('');
  };
  t.GRID = GRID;

  // step 7: two switches
  S[7] = function () {
    var s = '', X = 96, w = 210, h = 158, c = function (i) { return [X + 142 + w * (i % 2 + .5), 184 + h * ((i > 1 ? 1 : 0) + .5) + 6]; }, nm = ['none', 'the rules', 'the skill', 'both'], sw = function (x, y, n, col, op) { return t.sheet(x, y, 220, 190, o(0)) + k.part('<rect class="hl" x="' + (x + 82) + '" y="' + (y + 24) + '" width="56" height="96" rx="28"/><rect x="' + (x + 90) + '" y="' + (y + 32) + '" width="40" height="80" rx="20" fill="' + col + '"/><circle cx="' + (x + 110) + '" cy="' + (y + 53) + '" r="15" fill="#fff"/>', t.KP(op)) + t.txt(x + 110, y + 160, n, o(0), { a: 'middle', s: t.bold }); };
    s += GRID(X, 122, w, h, '', ['rules off', 'rules on'], ['skill|off', 'skill|on'], [o(0), o(0)], [['1@two', '5@none'], ['3@alone', '5@rules'], ['3@alone', '5@skill'], ['1@two', '5@both']]);
    s += [0, 1, 2, 3].map(function (i) { var p = c(i), first = i === 0 || i === 3; return t.chip(p[0] - 78, p[1] - 27, 156, nm[i], first ? 'q' : 'a', o(first ? 1 : 3, first ? '@two' : L(3, '@alone') + i * 200, ['5@' + ['none', 'rules', 'skill', 'both'][i]]), { h: 54, mid: 1 }); }).join('');
    s += [1, 2].map(function (i) { return t.txt(c(i)[0], c(i)[1] + 10, '?', o(1, '@two', ['2@which'], '3@alone'), { a: 'middle', s: 'font-size:30px;font-weight:650' }); }).join('');
    s += sw(712, 122, 'house rules', TEAL, o(0, 0, ['4@rules'])) + sw(964, 122, 'skill', PLUM, o(0, 0, ['4@skill'])) + t.txt(712, 376, 'Only none and both:', o(1, 0), B) + t.txt(712, 410, 'who did the work? Nobody knows.', o(2, '@which')) + t.txt(712, 470, 'Each file alone, too:', o(3, 0), B) + t.txt(712, 504, 'now he can see it.', o(3, '@alone'));
    s += t.tag('A factorial design', 640, 590, o(6, '@factorial', ['6@factorial']));
    return { s: s, dy: 6 };
  };

  // step 8: three questions
  S[8] = function () {
    var s = '', X = 96, W = 1088, Q = [['1. Do the rules help?', 2, '@rules', ['none', 'the rules']], ['2. Does the skill help?', 3, '@skill', ['none', 'the skill']], ['3. More together?', 4, '@more', ['each alone', 'both']]];
    s += t.paper(X, 112, W, 420, 'The plan answers three questions', NAVY, o(0, 0, ['1@three'])) + Q.map(function (q, i) { var y = 194 + i * 108; return k.part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 8) + '" width="' + (W - 24) + '" height="96" rx="10"/>', t.KP(o(0, 0, [q[1]]))) + t.txt(X + 30, y + 48, q[0], o(1, L(1, '@three') + i * 300), B) + t.chip(X + 420, y + 12, 230, q[3][0], 'q', o(q[1], q[2]), { h: 56, mid: 1 }) + t.ar('M' + (X + 664) + ',' + (y + 40) + ' h50', [X + 726, y + 40], o(q[1], q[2])) + t.chip(X + 740, y + 12, 230, q[3][1], 'a', o(q[1], q[2]), { h: 56, mid: 1 }) + t.txt(X + 1000, y + 49, '?', o(q[1], q[2]), B); }).join('');
    s += t.tag('Two switches need four conditions', 640, 586, o(5, 0, ['5@four']));
    return { s: s };
  };

  // step 9: the nights in the same table
  S[9] = function () {
    var s = '', X = 96, w = 210, h = 180, y0 = 112, c = function (i) { return [X + 142 + w * (i % 2 + .5), y0 + 62 + h * ((i > 1 ? 1 : 0) + .5)]; }, D = [['4@nothing'], ['4@coffee'], ['4@phone'], ['4@both']], T = ['no change', 'no coffee', 'no phone', 'both'], Y = 720, V = 464;
    s += GRID(X, y0, w, h, '', ['coffee as before', 'no coffee'], ['phone|in bed', 'phone|away'], [o(2, '@coffee', []), o(2, '@phone', [])], D);
    s += [0, 1, 2, 3].map(function (i) { var p = c(i), W2 = [L(4, '@nothing'), L(4, '@coffee'), L(4, '@phone'), L(4, '@both')][i]; return t.cup(p[0] - 44, p[1] - 22, 1.35, o(2, '@coffee')) + t.fone(p[0] + 44, p[1] - 22, 1.35, o(2, '@phone')) + (i % 2 ? t.cut(p[0] - 44, p[1] - 22, o(4, W2)) : '') + (i > 1 ? t.cut(p[0] + 44, p[1] - 22, o(4, W2)) : '') + t.txt(p[0], p[1] + 54, T[i], o(4, W2), { a: 'middle', s: t.bold }); }).join('');
    s += t.paper(Y, y0, V, 430, 'The notebook of Victor', TEAL, o(0, 0, ['6@notebook', '7@record'])) + [['Night 1', 'no coffee', 'good'], ['Night 2', 'no change', 'bad'], ['Night 3', 'both', 'good'], ['Night 4', 'no coffee', 'bad'], ['Night 5', 'no phone', 'good']].map(function (q, i) { var y = 212 + i * 56, w8 = i < 1 ? L(6, '@line') : L(6, '@line') + i * 260; return t.txt(Y + 26, y, q[0], o(6, w8), B) + t.txt(Y + 146, y, q[1], o(6, w8)) + t.txt(Y + 330, y, q[2], o(6, w8)); }).join('') + t.txt(Y + 26, 516, 'Repeat each kind', o(5, '@repeats'), B);
    s += t.tag('One night = one trial', 366, 598, o(7, 0, ['7@night', '7@trial'])) + t.tag('One line = its record', Y + V / 2, 598, o(7, '@line', ['7@line'])) + t.note(X, 634, 'Example nights', o(6, '@line'));
    return { s: s };
  };
})();

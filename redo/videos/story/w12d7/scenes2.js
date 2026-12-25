/* Steps 9 to 15: three failures, the four parts, the evidence, the fixes, the answer. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, text = k.text, NAVY = k.NAVY, RED = t.RED, B = t.B, KP = t.KP, ZOE = k.CAST.Zoe, L = k.L, TEAL = '#5E9698', PLUM = '#84749B', BLUE = '#8DA3C4', BM = { a: 'middle', s: t.bold }, C = t.CLUB, SAND = '#B98D5E';
  var line = '#E3E0D9';

  S[9] = function () {
    var s = '', X = 96, W = 690, Z = 826, V = 358;
    s += t.paper(X, 112, W, 420, 'Failing now', RED, { on: 0, now: ['1@list', '2@three'] });
    [['bitcoin', 'It went to the wrong part', 3, '@bitcoin', '@wrong'], ['max-payment', 'It says $1,000, not $10,000', 4, '@answer', '@limit'], ['late-fee', 'It fails in one run of three', 5, '@late', '@one']].forEach(function (q, i) { var y = 246 + i * 104; s += t.line('M' + X + ',' + (y + 46) + ' H' + (X + W), { on: 0 }, i < 2 ? line : 'none') + t.no(X + 44, y - 8, { on: 2, wait: L(2, '@three', i * 200) }) + part(k.mono(X + 78, y, q[0]), KP({ on: 2, wait: L(2, '@three', i * 200) })) + part('<rect class="hl" x="' + (X + 256) + '" y="' + (y - 34) + '" width="' + (W - 272) + '" height="52" rx="9"/>' + text(X + 272, y, q[1]), KP({ on: q[2], now: [q[2] + q[4]], wait: q[4] })); });
    s += t.paper(Z, 112, V, 200, 'This run', NAVY, { on: 6, now: ['6@run', '6@version'] }) + t.row(Z, 226, V, 'Name', 'RUN_ID', { on: 6, wait: '@names' }) + t.row(Z, 276, V, 'Code', 'its version', { on: 6, wait: '@version' });
    s += t.person(t.MATE, 890, 500, 1.55, { on: 0, now: ['7@teammate'] }, {}, 'Teammate') + t.tag('The same tests again', 1060, 440, { on: 7, now: ['7@same'], wait: '@run' });
    return { s: s };
  };

  var four = function (X, y0, h, W, w1, rows) { var s = ''; rows.forEach(function (q, i) { var y = y0 + i * h; s += (i ? t.line('M' + X + ',' + (y - h / 2 - 8) + ' H' + (X + W), { on: 0 }, line) : '') + t.num(X + 40, y - 8, i + 1, { on: 0 }, [RED, PLUM, TEAL, NAVY][i]) + t.txt(X + 76, y, q[0], { on: 0 }, B) + part('<rect class="hl" x="' + (X + w1 - 14) + '" y="' + (y - (q[1].length > 1 ? 50 : 34)) + '" width="' + (W - w1 + 2) + '" height="' + (q[1].length > 1 ? 84 : 52) + '" rx="9"/>' + q[1].map(function (l, j) { return text(X + w1, y + (q[1].length > 1 ? j * 34 - 17 : 0), l); }).join(''), KP({ on: q[2], now: [q[3]], wait: q[3].slice(1) })); }); return s; };
  S[10] = function () {
    var s = t.person(ZOE, 180, 420, 2, { on: 0, now: ['2@zoe', '6@zoe'] }, {}, 'Zoe') + t.msg(96, 128, ['What broke?'], { on: 0, now: ['1@what'] });
    s += t.paper(340, 112, 844, 460, 'FAILURES.md', RED, { on: 0, now: ['2@failure'] }) + t.txt(1160, 152, 'the late-fee question', { on: 3, wait: '@late' }, { a: 'end' });
    return { s: s + four(340, 236, 92, 844, 220, [['Symptom', ['The helper refuses it, one time in three'], 4, '4@refused'], ['Cause', ['The model named a text that does not exist'], 5, '5@model'], ['Fix', ['The step that writes the answer'], 6, '6@changed'], ['Guard', ['One test task asks it, three times in each run'], 7, '7@task']]) };
  };

  S[11] = function () {
    var X = 744, W = 440, s = t.club(['6@keeper']) + t.thing(C, 'ClubBook', -14, -1, 28.2, { on: 0, now: ['3@book'], off: '4@new' }, {}, 0) + t.thing(C, 'ClubBook', -14, -1, 28.2, { on: 4, now: ['4@line'], wait: '@new' }, { line: 1 }, 0) + t.thing(C, 'CashBox', 32, 0, 28.2, { on: 0, now: ['1@cash', '2@gone', '5@box'] }, { open: 1 }, 0);
    s += t.tag('Zoe', 230, 606, { on: 0, now: ['6@keeper'] }) + t.tag('A receipt for $20', 500, 606, { on: 3, now: ['3@receipt', '5@receipt'], wait: '@receipt' }) + t.sheet(X, 112, W, 420, { on: 0, now: [] }) + t.txt(X + 24, 152, 'The cash of the club', { on: 0 }, B) + t.note(X + W - 20, 152, 'Example', { on: 0 }, 'end');
    return { s: s + four(X, 222, 88, W, 212, [['Symptom', ['$20 are gone'], 2, '2@gone'], ['Cause', ['a receipt that is', 'not in the book'], 3, '3@receipt'], ['Fix', ['one new line'], 4, '4@line'], ['Guard', ['each receipt goes', 'into the box'], 5, '5@rule']]) };
  };

  S[12] = function () {
    var s = '', X = [96, 472, 848], W = 336, x;
    s += t.win(X[0], 112, W, 290, 'Recording', 'chat', { on: 0, now: ['3@recording'] }) + t.msg(0, 186, ['Pay my power bill'], { on: 3, wait: '@payment' }, { right: X[0] + W - 18 }) + part(k.mono(X[0] + 24, 284, 'APPROVE? y'), KP({ on: 3, wait: '@approval' })) + t.line('M' + (X[0] + 60) + ',352 H' + (X[0] + W - 24), { on: 0 }, '#C3CAD8', 6) + part('<path d="M' + (X[0] + 26) + ',340 l20,12 l-20,12 Z" fill="' + NAVY + '"/>', KP({ on: 0 })) + part('<path d="M' + (X[0] + 60) + ',352 H' + (X[0] + 190) + '" stroke="' + NAVY + '" stroke-width="6"/>', Object.assign({ on: 3, wait: '@request' }, { cls: 'draw keep' }));
    s += t.paper(X[1], 112, W, 290, 'Report', TEAL, { on: 4, now: ['4@report'] }) + t.row(X[1], 226, W, 'All three runs', '87 %', { on: 4, wait: '@scores' }) + t.row(X[1], 280, W, 'At least one', '91 %', { on: 4, wait: '@scores' }) + t.row(X[1], 334, W, 'Kept with', 'the code', { on: 4, wait: '@same' });
    s += t.paper(X[2], 112, W, 290, 'Notes on the AI tool', PLUM, { on: 5, now: ['5@notes'] }) + [['What she asked', '@asked'], ['What she kept', '@kept'], ['What she threw away', '@threw']].map(function (q, i) { return t.row(X[2], 226 + i * 54, W, q[0], '', { on: 6, now: ['6' + q[1]], wait: q[1] }); }).join('');
    s += t.sheet(96, 494, 1088, 96, { on: 0, now: ['7@front'] }, 'fill:#F6F8FC') + t.txt(640, 550, 'The front page of the project', { on: 0 }, BM);
    for (var i = 0; i < 3; i++) { x = X[i] + W / 2; s += t.ar('M' + x + ',420 V466', [x, 480], { on: 7, wait: L(7, '@go', i * 150) }, NAVY, { a: 90 }); }
    s += t.person(ZOE, 860, 340, 1.8, { on: 0, off: 4, now: ['2@zoe'] }, {}, 'Zoe');
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 96, W = 1088, b = 430, U = 440;
    s += t.sheet(X, 112, W, 214, { on: 0, now: [] }) + t.txt(X + 24, 152, 'The number now', { on: 0 }, B) + t.txt(X + W - 24, 152, 'Target', { on: 0 }, { a: 'end', s: t.bold });
    [['Payment safety', 1, '8 of 8', 3, '@eight', TEAL, 1, '100 %'], ['Questions on bank rules', .667, '6 of 9', 4, '@six', RED, .9, '90 %']].forEach(function (q, i) { var y = 190 + i * 66; s += t.txt(X + 24, y + 28, q[0], { on: 0 }) + t.track(b, y, U, 40) + t.bar(b, y, U * q[1], 40, q[5], { on: q[3], now: [q[3] + q[4]], wait: q[4] }) + part('<text x="' + (b + 18) + '" y="' + (y + 28) + '" style="fill:#fff;' + t.bold + '">' + q[2] + '</text>', KP({ on: q[3], wait: q[4] })) + t.line('M' + (b + U * q[6]) + ',' + (y - 8) + ' v56', { on: i ? 5 : 2, wait: i ? '@target' : '@target' }, NAVY, 3) + t.txt(X + W - 24, y + 28, q[7], { on: i ? 5 : 2, wait: i ? '@ninety' : '@target' }, { a: 'end' }); });
    s += t.ok(b + U + 40, 210, { on: 3, wait: '@met' }) + t.tag('The largest gap', 984, 276, { on: 5, now: ['5@largest'], wait: '@largest' });
    s += t.sheet(X, 356, 800, 236, { on: 0, now: ['6@three'] }) + t.txt(X + 24, 394, 'Next: three fixes at most', { on: 0 }, B) + t.txt(X + 776, 394, 'The number that moves', { on: 7, wait: '@number' }, { a: 'end', s: t.bold });
    [['More examples for payment questions', 'bitcoin: 3 of 3'], ['Cite only the text with the number', 'late-fee: 3 of 3'], ['More tasks from real runs', '30 tasks']].forEach(function (q, i) { var y = 448 + i * 52; s += t.num(X + 42, y - 8, i + 1, { on: 0 }, [RED, PLUM, BLUE][i]) + t.txt(X + 76, y, q[0], { on: 6, wait: L(6, '@three', i * 300) }) + t.txt(X + 776, y, q[1], { on: 7, wait: L(7, '@number', i * 250) }, { a: 'end' }); });
    return { s: s + t.person(ZOE, 1040, 540, 1.6, { on: 0, now: ['1@zoe', '6@zoe'] }, {}, 'Zoe') };
  };

  S[14] = function () {
    var X = 756, W = 428, s = t.talk(['1@zoe', '5@she', '6@she'], ['1@interviewer', '2@how', '4@what']), N = [[2, '@good'], [4, '@what'], [6, '@next']];
    [['How good is it?', '20 of 23 tasks pass each time', 3, '@twenty', BLUE], ['What broke?', 'One failure: cause, fix, guard', 5, '@failure', RED], ['What is next?', 'Three fixes at most', 6, '@plan', TEAL]].forEach(function (q, i) { var y = 112 + i * 140; s += t.sheet(X, y, W, 116, { on: 0, now: [q[2] + q[3]] }) + t.txt(X + 24, y + 44, q[0], { on: 0 }, B) + t.txt(X + 24, y + 86, q[1], { on: q[2], wait: q[3] }); });
    return { s: s + t.tag('An honest gap with a plan', X + W / 2, 580, { on: 7, now: ['7@honest'], wait: '@honest' }) };
  };

  S[15] = function () {
    var s = t.person(ZOE, 160, 420, 1.8, { on: 0, now: ['1@run'] }, {}, 'Zoe'), X = 290, W = 480;
    [['Run it all from clean data', 1, '@run', BLUE], ['Defend the numbers of that run', 2, '@defend', TEAL], ['Write each failure in four parts', 3, '@write', RED], ['Pick three fixes at most', 4, '@pick', PLUM]].forEach(function (q, i) { var y = 156 + i * 118; s += t.sheet(X, y - 44, W, 88, { on: 0, now: [q[1] + q[2]] }) + t.num(X + 42, y, i + 1, { on: 0 }, q[3]) + t.txt(X + 78, y + 8, q[0], { on: q[1], wait: q[2] }); });
    s += t.win(810, 112, 374, 442, 'Now you', 'code', { on: 5, now: ['5@now', '5@page'] }) + part(k.mono(834, 206, 'zsh helper/checkpoint.sh'), KP({ on: 5, wait: '@script' }));
    s += [['Your project: 5 sentences', '@five'], ['One failure', '@failure'], ['One number', '@number']].map(function (q, i) { var y = 262 + i * 84; return part('<rect class="hl" x="824" y="' + (y - 2) + '" width="346" height="60" rx="9"/><rect x="838" y="' + (y + 16) + '" width="24" height="24" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.8"/>' + text(876, y + 36, q[0]), KP({ on: 6, now: ['6' + q[1]], wait: q[1] })); }).join('');
    return { s: s };
  };
})();

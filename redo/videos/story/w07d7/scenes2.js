/* Steps 10 to 17: chance, the scorecard, the bot or the case, the cloud job, the red build, the grid, the rule, the whole path. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, GREEN = k.GREEN, NAVY = k.NAVY, RED = h.RED, B = h.B, L = h.L, KP = h.KP;

  S[10] = function () {
    var s = '', X = function (p) { return 160 + (p - 50) * 19; }, i, dot = function (p, o, c) { return part('<circle class="ring" cx="' + X(p) + '" cy="330" r="20"/><circle cx="' + X(p) + '" cy="330" r="12" fill="' + (c || NAVY) + '"/>', KP(o)); };
    s += h.line('M' + X(50) + ',400 H' + X(100), { on: 0 }, '#8793AC'); for (i = 50; i <= 100; i += 10) s += h.line('M' + X(i) + ',393 V407', { on: 0 }, '#8793AC') + h.txt(X(i), 440, i + '%', { on: 0 }, { a: 'middle' });
    s += h.btxt(160, 150, 'Pass rate of 21 cases', { on: 0 }) + dot(80, { on: 0, now: ['1@small'] });
    s += part('<rect x="' + X(63) + '" y="290" width="' + (X(97) - X(63)) + '" height="80" rx="12" fill="#DCE5F4"/>', KP({ on: 2, wait: '@wrong' })) + dot(80, { on: 2, wait: '@wrong' }) + h.tag('The true rate can be anywhere here', X(80), 232, { on: 2, now: ['2@seventeen'], wait: '@wrong' }) + h.txt(X(71), 350, '- 17', { on: 2, wait: '@seventeen' }, { a: 'middle' }) + h.txt(X(89), 350, '+ 17', { on: 2, wait: '@seventeen' }, { a: 'middle' });
    s += dot(75, { on: 3, now: ['3@move'], wait: '@move' }, RED) + h.tag('One case less: 5 points', X(75) - 110, 500, { on: 3, now: ['3@one'], wait: '@one' }) + h.line('M' + X(75) + ',480 V346', { on: 3, wait: '@one' }, RED) + h.tag('Can be chance: run it again', X(75) + 220, 500, { on: 3, now: ['3@again'], wait: '@chance' });
    s += h.tag('Pass = every trial passes', 635, 580, { on: 4, now: ['4@every'], wait: '@count' });
    return { s: s };
  };

  S[11] = function () {
    var s = '', y = 118, Y = function (i) { return y + 94 + i * 44; };
    s += h.code(85, y, 830, 'Scorecard, 3 trials', [
      ["FAIL  cutoff-9pm        1/3  'next business day'", 2, ['3@first', '3@failed'], '@scorecard'], ["FAIL  schedule-limits   0/3  '60 days'", 2, ['3@failed'], L(2, '@scorecard') + 200],
      ['golden                  7/8   88%', 4, ['4@group'], '@rates'], ['multi-chunk             1/3   33%', 4, ['4@group', '5@failure'], L(4, '@rates') + 200],
      ['FLIP  cutoff-9pm: now FAILS', 6, ['6@changed'], '@cases'], ['Cases that passed every trial: 19/21 = 90%', 7, ['7@total', '8@something'], '@total']], { on: 0 }, 44);
    s += h.ltag('Blocked', 960, 138, { on: 0, now: ['1@no'] });
    s += h.ltag('1  Name and reason', 940, Y(.5) - 0, { on: 3, now: ['3@reason'], wait: '@name' }) + h.ltag('2  Rates', 940, Y(2.5), { on: 4, now: ['4@rates'], wait: '@rates' }) + h.ltag('3  What changed', 940, Y(4) - 6, { on: 6, now: ['6@changed'], wait: '@changed' }) + h.ltag('4  Total', 940, Y(5) + 8, { on: 7, now: ['7@total'], wait: '@total' });
    s += h.tag('Questions with two texts fail more', 300, 512, { on: 5, now: ['5@kind'], wait: '@kind' }) + h.tag('Total: something moved, but not what', 700, 580, { on: 8, now: ['8@what'], wait: '@something' });
    s += h.note(85, 616, 'From the run on the page, shortened', { on: 2, wait: '@scorecard' });
    return { s: s };
  };

  S[12] = function () {
    var s = h.person('Daniel', 160, 400, 1.45, { on: 0, now: ['1@he', '4@he', '5@he'] });
    s += h.card(290, 118, 360, ['FAIL', 'One failed case'], { on: 0, now: ['1@case'] }, RED) + h.tag('Who is wrong?', 470, 268, { on: 1, now: ['1@question'], wait: '@asks' });
    s += h.ar('M572,268 H650 V230 H724', [736, 230], { on: 2, wait: '@case' }) + h.ar('M572,268 H650 V430 H724', [736, 430], { on: 2, wait: '@bot' });
    s += h.card(750, 150, 430, ['The case', 'A wrong fact in the test set'], { on: 2, now: ['2@case', '3@test'], wait: '@case' }, '#6E86AB') + h.box('data', 'Repair 1: the case', 750, 262, 270, { on: 4, now: ['4@repairs'], wait: '@first' }) + h.ltag('Docs open', 1040, 292, { on: 4, now: ['4@docs'], wait: '@docs' });
    s += h.card(750, 370, 430, ['The bot', 'A wrong answer'], { on: 2, now: ['2@bot'], wait: '@bot' }, '#84749B') + h.box('code', 'Repair 2: the bot', 750, 482, 270, { on: 5, now: ['5@bot'], wait: '@repairs' });
    s += h.ltag('Two changes, one at a time', 330, 512, { on: 4, now: ['4@alone'], wait: '@alone' }) + h.tag('Names of cases first, the large number last', 500, 600, { on: 6, now: ['6@lines'], wait: '@read' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', N = [['Unit tests', '7 passed'], ['Test set', 'no problems'], ['Real bot', '21 cases'], ['Gate', 'pass or stop']];
    s += h.win(85, 112, 1099, 258, 'Job in the cloud, for each change', 'serve', { on: 0, now: ['2@job'] }) + h.box('data', 'Change', 112, 206, 170, { on: 2, now: ['2@change'], wait: '@change' }, 86);
    N.forEach(function (q, i) { var x = 338 + i * 210, o = { on: 2, now: i === 3 ? [] : [], wait: L(2, '@steps') + i * 220 }; s += h.ar('M' + (x - 34) + ',249 H' + (x - 20), [x - 8, 249], { on: 2, wait: o.wait }) + h.card(x, 202, 172, [q[0], q[1]], o, i === 3 ? RED : '#5E9698'); });
    s += h.tag('Continuous integration', 620, 336, { on: 3, now: ['3@integration'], wait: '@continuous' });
    s += h.card(85, 420, 500, ['For each change', 'Code checks, a free local model', 'Cost: 0 dollars'], { on: 4, now: ['4@free'], wait: '@change' }, '#5E9698') + h.card(684, 420, 500, ['Every night', '3 trials, and a judge', '18 calls: usually under 5 cents'], { on: 5, now: ['5@night', '6@eighteen'], wait: '@night' }, '#3A4F7E');
    return { s: s, dy: 14 };
  };

  S[14] = function () {
    var s = h.person('Daniel', 160, 430, 1.55, { on: 0, now: ['3@daniel'] });
    s += h.win(300, 118, 420, 160, 'Build', 'serve', { on: 0, now: ['1@red'] }) + h.no(340, 226, { on: 0 }) + h.txt(372, 234, 'BLOCKED by the gate', { on: 0 }, { s: 'font-weight:650;fill:#8E4636' });
    s += h.code(300, 320, 420, 'evals/run_evals.py', [['MIN_PASS = 0.80', 2, [], '@small']], { on: 2, now: ['2@edit'], wait: '@small' }) + h.ar('M730,408 H782', [794, 408], { on: 2, wait: '@lower' }) + h.mono(812, 416, 'MIN_PASS = 0.70', { on: 2, now: ['2@seventy'], wait: '@seventy' }, 250);
    s += h.line('M804,408 H1062', { on: 3, wait: '@not' }, RED) + h.no(1100, 408, { on: 3, wait: '@not' }) + h.tag('Never lower the gate', 510, 512, { on: 4, now: ['4@never'], wait: '@never' });
    s += h.box('code', 'Repair the bot', 820, 130, 300, { on: 5, now: ['5@bot'], wait: '@repair' }) + h.ok(1160, 160, { on: 5, wait: '@repair' }) + h.box('data', 'Repair a wrong case', 820, 218, 300, { on: 5, now: ['5@case'], wait: '@repair#2' }) + h.ok(1160, 248, { on: 5, wait: '@repair#2' });
    return { s: s, dy: 10 };
  };

  var W4 = [['Size of a piece', '200, 400, 800', 4, '@large'], ['Pieces to read', '4 or 6', 5, '@pieces'], ['Keywords too', 'yes or no', 6, '@keywords'], ['Sort again', 'yes or no', 7, '@sort']];
  S[15] = function () {
    var s = h.tag('One setup: good', 230, 138, { on: 0, now: ['1@one'] }) + h.tag('The best setup?', 500, 138, { on: 2, now: ['2@best'], wait: '@which' }), i;
    s += h.paper(85, 190, 560, 346, 'Four settings', '#5E9698', { on: 3, now: ['3@settings'], wait: '@mix' });
    W4.forEach(function (q, i) { s += h.row(85, 296 + i * 60, 560, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }); });
    s += h.btxt(720, 226, '3 × 2 × 2 × 2 = 24', { on: 8, wait: '@twenty' });
    for (i = 0; i < 24; i++) s += part(k.cell(752 + (i % 6) * 78, 286 + Math.floor(i / 6) * 74, 'off', 62), KP({ on: 0 })) + part(k.cell(752 + (i % 6) * 78, 286 + Math.floor(i / 6) * 74, 'blue', 62), KP({ on: 8, wait: L(8, '@twenty') + 200 + i * 50 }));
    s += h.tag('A grid: each mix is one square', 947, 576, { on: 9, now: ['9@grid'], wait: '@grid' });
    return { s: s, dy: 6 };
  };

  S[16] = function () {
    var s = '', i, best = [2, 7, 9, 16], x = 560, w = 624, T = [['Setup 10', '20 of 21', '90 cents', 4], ['Setup 3', '20 of 21', '60 cents', 4], ['Setup 17', '19 of 21', '40 cents', 4], ['Setup 8', '17 of 21', '30 cents', 9]];
    for (i = 0; i < 24; i++) { var X = 116 + (i % 6) * 66, y = 158 + Math.floor(i / 6) * 66; s += part(k.cell(X, y, 'blue', 54), KP({ on: 0 })); if (best.indexOf(i) >= 0) s += part('<rect class="ring" x="' + (X - 31) + '" y="' + (y - 31) + '" width="62" height="62" rx="14"/><rect x="' + (X - 27) + '" y="' + (y - 27) + '" width="54" height="54" rx="11" fill="' + NAVY + '"/>', KP({ on: 2, now: ['2@four'], wait: L(2, '@four') + best.indexOf(i) * 130 })); }
    s += h.tag('24 scores for the search', 281, 440, { on: 1, now: ['1@score'], wait: '@score' }) + h.tag('4 best: also answers', 281, 500, { on: 2, now: ['2@answers'], wait: '@four' });
    s += h.ar('M488,256 H530', [542, 256], { on: 2, wait: '@answers' }) + h.paper(x, 118, w, 306, 'The four best', '#5E9698', { on: 2, wait: '@write' });
    T.forEach(function (q, i) { var y = 222 + i * 52; s += part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 26, y, q[0], B) + text(x + 220, y, q[1]) + text(x + w - 100, y, q[2], { a: 'end' }), KP({ on: 2, now: i < 3 ? ['3@equal', '4@within'] : [], wait: L(2, '@write') + i * 180 })); if (i < 3) s += h.ok(x + w - 48, y - 8, { on: 4, wait: L(4, '@within') + i * 180 }); });
    s += h.tag('Within one case of the best', x + 200, 470, { on: 4, now: ['4@within'], wait: '@within' }) + h.tag('Winner: Setup 17, the cheapest', x + 214, 530, { on: 5, now: ['5@cheapest'], wait: '@picks' }) + h.tag('The rule comes before the scores', 620, 598, { on: 6, now: ['6@rule'], wait: '@rule' }) + h.note(1184, 460, 'Example scores', { on: 2, wait: '@write' }, 'end');
    return { s: s };
  };

  S[17] = function () {
    var s = '', N = [['data', 'Change', 0, 0], ['code', 'Adapter', 2, '@command'], ['code', 'Checks', 2, '@check'], ['serve', 'Gate', 2, '@gate']];
    N.forEach(function (q, i) { var x = 85 + i * 293; s += h.box(q[0], q[1], x, 124, 220, { on: q[2], now: q[2] ? [q[2] + q[3]].concat(i === 3 ? ['6@gate'] : i === 1 ? ['3@adapter'] : []) : [], wait: q[3] }, 76); if (i) s += h.ar('M' + (x - 62) + ',162 H' + (x - 20), [x - 8, 162], { on: Math.max(2, q[2]), wait: q[3] }); });
    s += h.tag('One command, in a cloud job', 634, 240, { on: 2, now: ['2@command', '2@cloud'], wait: '@command' }) + h.person('Daniel', 170, 500, 1.4, { on: 0, now: ['1@daniel'] });
    [['One adapter', 3, '@keep'], ['Every trial passes', 4, '@every'], ['Failed cases before the total', 5, '@failed'], ['Never lower the gate', 6, '@never']].forEach(function (q, i) { s += h.box(null, (i + 1) + '  ' + q[0], 330, 290 + i * 76, 420, { on: q[1], now: [q[1] + q[2]], wait: q[2] }); });
    s += h.card(830, 290, 354, ['The lab', 'Run the suite two times.', 'Change nothing.', 'Which cases move?'], { on: 7, now: ['7@lab', '8@run'], wait: '@lab' }, '#8E9F66');
    return { s: s };
  };
})();

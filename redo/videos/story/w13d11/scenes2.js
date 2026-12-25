/* Steps 10 to 15: the reading and the run, the README, the keys, the bad draft, the repairs, the end. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, ZOE = t.ZOE, KATE = t.KATE, file = t.file;
  var fail = function (x, y, o) { return k.part('<text class="mono" text-anchor="end" x="' + x + '" y="' + y + '" style="fill:#8E4636;font-weight:650">FAIL</text>', t.KP(o)); }, pass = function (x, y, o) { return k.part('<text class="mono" text-anchor="end" x="' + x + '" y="' + y + '" style="fill:#4C7A57;font-weight:650">ok</text>', t.KP(o)); };

  // step 10: reading and running
  S[10] = function () {
    var s = t.paper(96, 112, 524, 236, '1. Read the code', '#8793AC', { on: 0, now: ['1@reads', '5@reading'] }) + ['import faker', 'import pytest'].map(function (q, i) { return t.mono(122, 214 + i * 44, q, { on: 0 }) + t.ok(560, 206 + i * 44, { on: 1, wait: L(1, '@packages') + i * 400 }); }).join('') + t.bt(122, 316, 'deps', { on: 5, wait: '@passed' }) + pass(570, 316, { on: 5, wait: '@passed' });
    s += t.person(ZOE, 900, 400, 2.3, { on: 0, off: '6@one' }, { flip: 1 }, 'Zoe') + t.answer(640, 130, ['Is that enough?'], { on: 3, off: '6@one', now: ['3@enough'], wait: '@enough' }) + t.res(640, 200, 'It is not', 0, { on: 4, off: '6@one', now: ['4@not'], wait: '@not' });
    s += t.paper(660, 112, 524, 236, '2. Run it in the clean folder', '#5E9698', { on: 6, now: ['6@clean'], wait: '@one' }) + t.bt(686, 214, 'tests', { on: 6, wait: '@one' }) + fail(1150, 214, { on: 6, wait: '@failed' }) + t.mono(686, 270, '1 failed, 13 passed', { on: 6, wait: '@thirteen' });
    s += t.paper(96, 372, 1088, 150, 'The file that the reading did not see', RED, { on: 7, now: ['7@file'], wait: '@code' }) + file(122, 456, 270, 'protected_check.py', { on: 7, wait: '@code' }, '#DCE5F4') + t.h(406, 700, 483, { on: 7, wait: '@loaded' }, RED) + t.txt(552, 470, 'loads by its name', { on: 7, now: ['7@name'], wait: '@name' }, { a: 'middle' }) + file(714, 456, 280, 'protected_starter.py', { on: 7, wait: '@loaded' }, '#F6E9E4');
    s += t.res(96, 548, 'Only the real run found it', 1, { on: 8, now: ['8@found'], wait: '@only' }) + t.tag('Run it where other files cannot help', 930, 570, { on: 9, now: ['9@help'], wait: '@run' });
    return { s: s, dy: 6 };
  };

  // step 11: the numbers
  S[11] = function () {
    var A = 96, B = 660, W = 524, s = t.paper(A, 112, W, 200, 'README of the search project', '#A394B8', { on: 0, now: ['2@readme', '3@numbers'] }) + t.txt(A + 26, 214, 'Results', { on: 0 }, t.B) + t.mono(A + 26, 264, 'hybrid   recall@2 8/8', { on: 0, now: ['3@numbers'] });
    s += t.person(KATE, 920, 400, 2.3, { on: 0, off: '6@script', now: ['2@kate', '4@she'] }, { flip: 1 }, 'Kate') + t.answer(650, 130, ['Can I trust it?'], { on: 4, off: '6@script', now: ['4@trust'], wait: '@trust' }) + t.card(A, 350, W, ['The code changed last week', 'perhaps the number is old'], { on: 5, off: '7@must', now: ['5@changed'], wait: '@changed' }, '#C9A66B');
    s += t.win(B, 112, W, 200, 'What the command prints', 'code', { on: 6, now: ['6@runs'], wait: '@script' }) + t.mono(B + 26, 214, '-m rag.keyword_vs_hybrid', { on: 6, wait: '@runs' }) + t.mono(B + 26, 264, 'hybrid   recall@2 8/8', { on: 6, wait: '@result' });
    s += t.card(A, 350, 1088, ['The same line, word for word', 'then the check says ok'], { on: 7, now: ['7@same'], wait: '@must' }, GREEN) + t.ok(1140, 398, { on: 7, wait: '@word' });
    s += t.paper(A, 470, 1088, 126, 'If they differ', RED, { on: 8, now: ['8@differ'], wait: '@numbers' }) + t.mono(A + 26, 570, 'README: 7/8', { on: 8, wait: '@numbers' }) + t.mono(A + 330, 570, 'code: 8/8', { on: 8, wait: '@differ' }) + t.bt(A + 700, 570, 'docs', { on: 8, wait: '@check' }) + fail(A + 1050, 570, { on: 8, wait: '@fails' });
    return { s: s, dy: 6 };
  };

  // step 12: four parts, no keys
  S[12] = function () {
    var A = 96, W = 470, B = 606, V = 578, s = t.paper(A, 112, W, 350, 'README: four parts', '#A394B8', { on: 0, now: ['1@readme'] });
    s += [['Problem', 'what is it for?', 2, '@problem'], ['Run it', 'which command?', 3, '@run'], ['Results', 'which line?', 4, '@results'], ['Limits', 'what does it not do?', 5, '@limits']].map(function (q, i) { return t.row(A, 222 + i * 64, W, q[0], q[1], { on: i ? q[2] : 1, now: [q[2] + q[3]], wait: i ? q[3] : '@four' }, { s: 'font-weight:400' }); }).join('');
    s += t.person(KATE, 890, 400, 2.3, { on: 0, off: '6@last' }, { flip: 1 }, 'Kate') + t.paper(B, 112, V, 196, 'Secret keys', RED, { on: 6, now: ['6@keys'], wait: '@last' }) + t.mono(B + 26, 214, 'key = "a secret key"', { on: 6, wait: '@secret' }) + t.no(B + V - 40, 206, { on: 6, wait: '@code' }) + t.mono(B + 26, 268, 'key = os.environ["API_KEY"]', { on: 8, now: ['8@environment'], wait: '@program' }) + t.ok(B + V - 40, 260, { on: 8, wait: '@environment' });
    s += t.card(B, 338, 278, ['The check', 'misses some keys'], { on: 7, now: ['7@every'], wait: '@find' }, '#C9A66B') + t.card(B + 300, 338, 278, ['Public project?', 'scan of GitHub on'], { on: 9, now: ['9@public'], wait: '@public' }, '#5E9698');
    s += t.card(A, 496, 1088, ['A number in a README is a claim', 'the clean run is its evidence'], { on: 10, now: ['10@claim', '10@evidence'], wait: '@number' }, NAVY);
    return { s: s, dy: 6 };
  };

  var NM = ['deps', 'results', 'tests', 'docs', 'secrets'];
  // step 13: the draft
  S[13] = function () {
    var A = 96, W = 480, s = t.win(A, 112, W, 480, 'The check of the draft', 'code', { on: 0, now: ['1@draft'] });
    s += NM.map(function (q, i) { var y = 222 + i * 78; return t.row(A, y, W, q, '', { on: 0, now: i < 1 ? ['4@start'] : i < 3 ? ['6@results'] : [] }) + fail(A + W - 28, y, { on: 2, now: ['2@fails'], wait: L(2, '@fails') + i * 220 }); }).join('');
    s += t.desk(ZOE, 900, 360, 2.2, { on: 0, off: '5@draft' }, 'Zoe') + t.tag('Where to start?', 900, 540, { on: 3, off: '5@draft', now: ['3@start'], wait: '@where' });
    s += t.paper(620, 112, 564, 246, 'deps: repair this first', '#C9A66B', { on: 5, now: ['5@draft'], wait: '@draft' }) + t.bt(646, 218, 'rank_bm25', { on: 5, now: ['5@package'], wait: '@package' }) + t.txt(1158, 218, 'not on the list', { on: 5, wait: '@name' }, { a: 'end' }) + t.bt(646, 280, 'rag/utils.py', { on: 5, now: ['5@file'], wait: '@file' }) + t.txt(1158, 280, 'not in the project', { on: 5, wait: '@have' }, { a: 'end' }) + t.txt(646, 332, 'Name the package, and add the file', { on: 5, wait: L(5, '@have') + 500 });
    s += t.card(620, 388, 564, ['The program stops there', 'results and tests cannot pass'], { on: 6, now: ['6@stops'], wait: '@stops' }, RED) + t.card(620, 498, 564, ['After this repair', 'you see the other faults'], { on: 7, now: ['7@see'], wait: '@repair' }, GREEN);
    return { s: s, dy: 6 };
  };

  // step 14: the repairs
  S[14] = function () {
    var A = 96, W = 600, s = t.win(A, 112, W, 480, 'The check of the draft', 'code', { on: 0, now: ['5@check'] }), R = ['package and file named', 'the command runs', 'all tests run', 'Run it and Limits added', 'key and settings file out'], ON = [0, 0, 0, 1, 2], WD = [0, 0, 0, '@parts', '@remove'];
    s += NM.map(function (q, i) { var y = 222 + i * 78, o = ON[i]; return t.row(A, y, W, q, '', { on: 0, now: i === 3 ? ['1@parts'] : i === 4 ? ['2@key'] : i === 0 ? ['7@dependencies'] : [] }) + t.txt(A + 140, y, R[i], { on: o, wait: WD[i] }) + (o ? fail(A + W - 28, y, { on: 0, off: o + WD[i] }) : '') + pass(A + W - 28, y, { on: o, wait: WD[i] }); }).join('');
    s += t.desk(ZOE, 940, 340, 2.1, { on: 0, off: '5@run' }, 'Zoe') + t.tag('Each repair is small', 940, 520, { on: 3, off: '5@run', now: ['3@small'], wait: '@small' });
    s += [['A change', 'code', '@run'], ['The check', 'data', '@check'], ['Publish', 'serve', '@publish']].map(function (q, i) { var y = 112 + i * 108; return t.box(740, y, 230, 72, q[1], q[0], { on: 5, now: ['5' + q[2]], wait: q[2] }) + (i < 2 ? t.v(855, y + 80, y + 102, { on: 5, wait: L(5, ['@check', '@publish'][i]) }) : ''); }).join('');
    s += t.person(KATE, 1090, 370, 1.9, { on: 6, now: ['6@kate'], wait: '@kate' }, { flip: 1 }, 'Kate') + t.card(740, 496, 444, ['First the dependencies', 'and then the rest'], { on: 7, now: ['7@dependencies', '7@rest'], wait: '@repair' }, '#C9A66B');
    return { s: s, dy: 6 };
  };

  // step 15: what to remember
  S[15] = function () {
    var X = 96, R = [['A clean folder', 'Only the files on the list', 2, '@clean', '#5E9698'], ['Two or three projects', 'The capstone is the first one', 3, '@choose', '#8793AC'], ['One list for each', 'Files, packages, results', 4, '@list', '#A394B8'], ['README and output', 'A script compares the lines', 5, '@script', GREEN], ['The dependencies first', 'Then the other repairs', 6, '@repair', '#C9A66B']];
    var s = R.map(function (r, i) { return t.card(X, 112 + i * 100, 500, [r[0], r[1]], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[4]); }).join('');
    var q = function (u, v, z) { var p = PRO.Q(0, 0, u, v, z || 0); return [900 + p[0], 312 + p[1]]; }, a = q(-34, 14), c = q(-30, -14), e = q(-8, -18, 35);
    s += k.part(k.draw('BareKitchen', 900, 312, 1, {}), { on: 0, cls: 'keep' }) + t.obj('Cook', a[0], a[1], .95, { on: 0 }, t.COOK, 28) + t.obj('CookCounter', c[0], c[1], 1.15, { on: 0, now: ['2@folder'] }, {}, 30) + t.obj('CreamSoup', e[0], e[1], 1.1, { on: 0 }, {}, 14);
    s += t.person(ZOE, 320, 420, 2.4, { on: 0, off: '2@clean', now: ['1@zoe', '2@she'] }, {}, 'Zoe');
    s += t.paper(650, 484, 534, 114, 'Now: the lab on the page', '#8793AC', { on: 7, now: ['7@lab'], wait: '@lab' }) + t.txt(676, 576, 'Take one file off the list, and run it', { on: 8, now: ['8@file'], wait: 0 });
    return { s: s };
  };
})();

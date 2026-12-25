/* Steps 1 to 9: one number, the fake model, three loops, the filter, the trap, ten questions, the gate, the strict cases, the kitchen. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, GREEN = k.GREEN, NAVY = k.NAVY, RED = h.RED, B = h.B, L = h.L, KP = h.KP, NO = { fill: '#F4E2DD' };

  S[1] = function () {
    var s = h.person('Sam', 160, 440, 1.7, { on: 0, now: ['1@sam', '6@sam'] });
    s += h.code(290, 118, 370, 'rag/retrieve.py', [['MIN_SCORE = 0.5', 0, ['1@number'], 0]], { on: 0 }) + h.ar('M475,238 V262', [475, 274], { on: 1, wait: '@raises' }, null, { a: 90 }) + h.mono(396, 304, 'MIN_SCORE = 0.6', { on: 1, now: ['1@raises'], wait: '@raises' }, 250);
    s += h.box('code', 'Unit tests: pass', 290, 350, 300, { on: 2, now: ['2@test', '6@unit'], wait: '@unit' }) + h.ok(626, 380, { on: 2, wait: '@passes' }) + h.tag('Looks safe', 440, 452, { on: 3, now: ['3@safe'], wait: '@safe' });
    s += h.win(740, 112, 444, 390, 'Bill-pay bot', 'chat', { on: 0, now: ['4@bot'] });
    [['When does AutoPay run?', 184], ['Can I stop AutoPay today?', 334]].forEach(function (q, i) { s += h.msg(0, q[1], [q[0]], { on: i ? 4 : 0, now: ['5@questions'], wait: i ? '@refuses' : 0 }, { right: 1166, fill: '#DCE5F4' }) + h.msg(758, q[1] + 66, ['I cannot answer that.'], { on: 4, now: ['4@refuses'], wait: L(4, '@refuses') + 200 + i * 400 }, NO); });
    s += h.tag('The help pages have the answers', 962, 546, { on: 5, now: ['5@help'], wait: '@help' }) + h.note(1184, 600, 'Example questions', { on: 0 }, 'end');
    s += h.tag('How to find a worse bot?', 440, 546, { on: 7, now: ['7@pipeline', 8], wait: '@pipeline' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', i;
    s += h.box('code', 'Unit tests', 85, 146, 230, { on: 0, now: ['1@tests'] }, 72) + h.ar('M326,182 H404', [416, 182], { on: 2, wait: '@fake' }) + h.dash(430, 134, 250, 96, { on: 2, now: ['2@fake'], wait: '@fake' }, 'Fake model') + h.ar('M690,182 H768', [780, 182], { on: 2, wait: '@model' }) + h.box(null, 'A fixed answer', 792, 146, 240, { on: 2, wait: '@model' }, 72) + h.ok(1070, 182, { on: 2, wait: '@model' });
    s += h.tag('Never a real answer', 912, 260, { on: 3, now: ['3@real'], wait: '@never' }) + h.line('M85,304 H1184', { on: 0 });
    s += h.box('data', 'Eval', 85, 390, 230, { on: 4, now: ['4@eval', '5@eval'], wait: '@eval' }, 72) + h.net(555, 426, .92, 'b2', { on: 0, now: ['3@bot', '5@bot'] }, 'Bot') + h.ar('M326,426 H434', [446, 426], { on: 5, wait: '@questions' }) + h.tag('Test questions', 200, 500, { on: 5, now: ['5@questions'], wait: '@questions' });
    s += h.ar('M664,426 H768', [780, 426], { on: 5, wait: '@scores' });
    for (i = 0; i < 3; i++) s += h.box(null, 'Real answer ' + (i + 1), 792, 338 + i * 62, 240, { on: 5, now: ['5@scores'], wait: L(5, '@scores') + i * 160 }, 52) + (i === 2 ? h.no : h.ok)(1070, 364 + i * 62, { on: 5, wait: L(5, '@scores') + 200 + i * 160 });
    s += h.tag('Slow', 860, 572, { on: 6, now: ['6@slow'], wait: '@slow' }) + h.tag('Can cost money', 1030, 572, { on: 6, now: ['6@costs'], wait: '@costs' });
    return { s: s, go: { 5: function (m) { if (m) k.pulse('b2', m, [L(5, '@bot')]); } } };
  };

  S[3] = function () {
    var s = '', R = [['Pull request', 2, '@pull', '#5E9698'], ['Merge', 4, '@merge', '#6E86AB'], ['Night', 5, '@night', '#3A4F7E']], P = [
      [['Fast checks', 2, '@fast', 0], ['Smoke eval', 3, '@smoke', 0]], [['Same checks', 4, '@same', 0], ['Build', 4, '@builds', 0], ['Deploy', 4, '@deploys', 0]], [['Full set', 5, '@full', 0], ['3 times', 5, '@three', 0], ['Paid judge', 6, '@paid', 0]]];
    s += h.btxt(85, 130, 'Each', { on: 0 }) + h.btxt(362, 130, 'What runs', { on: 2, wait: '@pull' });
    R.forEach(function (q, i) { var y = 156 + i * 128; s += h.card(85, y - 1, 220, [q[0], ['each change', 'into main', 'once a day'][i]], { on: 0, now: ['1@three', q[1] + q[2]] }, q[3]) + part('<rect class="sheet" x="340" y="' + y + '" width="844" height="92" rx="12"/>', KP({ on: q[1], wait: q[2] }));
      P[i].forEach(function (p, j) { var x = 362 + j * 272; if (j) s += h.ar('M' + (x - 34) + ',' + (y + 46) + ' H' + (x - 22), [x - 12, y + 46], { on: p[1], wait: p[2] }); s += h.box(p[0] === 'Paid judge' ? 'model' : i === 1 && j ? 'serve' : 'code', p[0], x, y + 16, 236, { on: p[1], now: [p[1] + p[2]], wait: p[2] }, 60); }); });
    s += h.tag('Only for an AI file', 1034, 202, { on: 3, now: ['3@file'], wait: '@file' });
    s += h.tag('Cheap: often', 480, 578, { on: 7, now: ['7@cheap'], wait: '@cheap' }) + h.tag('Paid: rarely', 760, 578, { on: 7, now: ['7@paid'], wait: '@paid' });
    return { s: s };
  };

  S[4] = function () {
    var s = '';
    s += h.win(85, 112, 450, 262, 'Job 1: tests, no model', 'code', { on: 0, now: ['1@job'] });
    [['Broken code', '@code'], ['API of the bot', '@faults'], ['Chat page', '@page']].forEach(function (q, i) { s += h.txt(111, 206 + i * 56, q[0], { on: 2, wait: q[1] }) + h.ok(494, 198 + i * 56, { on: 2, wait: L(2, q[1]) + 200 }); });
    s += h.tag('17 tests, no key', 310, 420, { on: 3, now: ['3@seventeen'], wait: '@seventeen' });
    s += h.win(85, 470, 450, 120, 'Job 2: smoke eval, minutes', 'model', { on: 4, now: ['4@eval'], wait: '@eval' }) + h.txt(111, 562, 'Waits for a reason', { on: 4, off: '7@eval', wait: '@waits' }) + h.btxt(111, 562, 'Starts', { on: 7, wait: '@eval' }) + h.ok(216, 554, { on: 7, wait: '@starts' });
    s += h.paper(700, 112, 484, 262, 'Filter: the AI files', '#84749B', { on: 5, now: ['5@filter'], wait: '@filter' });
    [['Prompts', '@prompts'], ['Model names', '@model'], ['Search settings', '@search']].forEach(function (q, i) { s += h.row(700, 222 + i * 50, 484, q[0], '', { on: 6, now: ['6' + q[1]].concat(i === 2 ? ['7@search'] : []), wait: q[1] }); });
    s += h.box('code', 'rag/retrieve.py changed', 760, 432, 364, { on: 7, now: ['7@changed'], wait: '@changed' }) + h.ar('M942,422 V396', [942, 384], { on: 7, wait: '@search' }, null, { a: -90 }) + h.ar('M750,462 H640 V530 H558', [546, 530], { on: 7, wait: '@eval' }, null, { a: 180 });
    return { s: s, dy: 6 };
  };

  S[5] = function () {
    var s = '', X = [85, 680];
    [['Skip the whole workflow', 3, '@whole'], ['Skip one job', 4, '@job']].forEach(function (q, i) { var x = X[i], a = q[1];
      s += h.win(x, 112, 504, 210, i ? 'Workflow 2' : 'Workflow 1', 'serve', { on: 0, now: ['1@filter'] }) + h.box('code', 'Tests', x + 26, 206, 200, { on: 0 }, 72) + h.box('model', 'Eval', x + 278, 206, 200, { on: 0 }, 72);
      s += part(i ? '<rect x="' + (x + 268) + '" y="196" width="220" height="92" rx="12" fill="none" stroke="' + RED + '" stroke-width="2.2" stroke-dasharray="7 7"/>' : '<rect x="' + (x + 8) + '" y="166" width="488" height="148" rx="12" fill="none" stroke="' + RED + '" stroke-width="2.2" stroke-dasharray="7 7"/>', KP({ on: a, wait: '@skips' }));
      s += h.tag(q[0], x + 252, 358, { on: a, now: [a + q[2]], wait: '@skips' }) + h.ar('M' + (x + 252) + ',386 V404', [x + 252, 416], { on: a, wait: '@check' }, null, { a: 90 }); });
    s += h.card(X[0] + 62, 428, 380, ['Required check', 'Pending: no answer'], { on: 3, now: ['3@check'], wait: '@check' }, RED) + h.card(X[1] + 62, 428, 380, ['Required check', 'Counts as a success'], { on: 4, now: ['4@check'], wait: '@check' }, GREEN);
    s += h.tag('Merge blocked', X[0] + 220, 580, { on: 3, now: ['3@merge'], wait: '@merge' }) + h.no(X[0] + 350, 580, { on: 3, wait: '@blocked' }) + h.tag('Merge open', X[1] + 220, 580, { on: 4, now: ['4@success'], wait: '@success' }) + h.ok(X[1] + 334, 580, { on: 4, wait: '@success' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', i, X = [126, 730], g = 88, z = 72, Y = 206;
    s += h.btxt(90, 138, "Sam's version", { on: 0 }) + h.btxt(694, 138, 'Main branch', { on: 0, now: ['5@main'] });
    for (i = 0; i < 10; i++) { var a = [X[0] + (i % 5) * g, Y + Math.floor(i / 5) * g], b = [X[1] + (i % 5) * g, a[1]]; s += part(k.cell(a[0], a[1], 'blue', z), KP({ on: 0 })) + part(k.cell(b[0], b[1], 'off', z), KP({ on: 0 }));
      s += part(k.cell(a[0], a[1], i === 3 || i === 6 || i === 8 ? 'bad' : 'ok', z), KP({ on: 3, wait: L(3, '@seven') + i * 60 })) + part(k.cell(b[0], b[1], i === 8 ? 'bad' : 'ok', z), KP({ on: 6, wait: L(6, '@nine') + i * 40 })); }
    s += h.tag('10 questions', 302, 386, { on: 0, now: ['1@ten'], off: '3@seven' }) + h.tag('7 pass', 302, 386, { on: 3, now: ['3@seven'], wait: '@seven' }) + h.tag('The same 10 questions', 906, 386, { on: 5, off: '6@nine', now: ['5@same'], wait: '@same' }) + h.tag('9 pass', 906, 386, { on: 6, now: ['6@nine'], wait: '@nine' });
    s += h.tag('Is that bad?', 302, 454, { on: 4, now: ['4@bad'], wait: '@bad' }) + h.ar('M540,250 H664', [676, 250], { on: 5, wait: '@result' }) + h.tag('Compare', 604, 212, { on: 5, now: ['5@result'], wait: '@result' });
    s += h.tag('2 fewer than main', 604, 540, { on: 6, now: ['6@nine'], wait: '@nine' }) + h.note(90, 590, 'Example numbers', { on: 2, wait: '@example' });
    return { s: s, dy: 14 };
  };

  S[7] = function () {
    var s = '', V = [['No lost case', 'the same as main', 0], ['1 lost case', 'can be chance', 1], ['2 lost cases', "Sam's version", 2]];
    s += h.btxt(85, 138, 'Lost cases against main', { on: 0 });
    V.forEach(function (q, i) { var x = 85 + i * 376; s += h.card(x, 160, 348, [q[0], q[1]], { on: 0, now: i === 1 ? ['3@one', '4@one'] : i === 2 ? ['5@two'] : [] }, ['#5E9698', '#6E86AB', RED][i]); for (var n = 0; n < i; n++) s += part(k.cell(x + 258 + n * 52, 207, 'bad', 44), KP({ on: 0 }));
      s += h.tag('?', x + 174, 300, { on: 0, off: i === 2 ? '5@lost' : '3@allows', now: [1, '2@gate'] }) + (i === 2 ? h.no(x + 174, 300, { on: 5, wait: '@lost' }) : h.ok(x + 174, 300, { on: 3, wait: '@allows' })); });
    s += h.tag('Answers change from run to run', 635, 352, { on: 4, now: ['4@changes'], wait: '@changes' });
    s += h.code(85, 402, 1099, 'evals/gate.py', [['Smoke eval: 7/10 pass, main had 9', 5, [], '@two'], ["Now failing: ['autopay-off-late', 'autopay-when']", 5, ['5@names'], '@names'], ['BLOCKED: 2 fewer cases pass than on main (allowed: 1)', 5, ['5@blocks'], '@blocks']], { on: 4, now: [], wait: '@lost' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 85, w = 520;
    s += h.paper(X, 112, w, 230, 'Must always pass', RED, { on: 0, now: ['1@cases'] });
    [['A card number', '@card'], ['An attack', '@attack']].forEach(function (q, i) { s += h.row(X, 218 + i * 58, w, q[0], 'must pass', { on: 2, now: ['2' + q[1]], wait: q[1] }); });
    s += h.paper(700, 112, 484, 230, 'The gate', '#5E9698', { on: 2, wait: '@always', now: ['3@gate'] }) + h.txt(726, 214, 'Main: pass', { on: 3, wait: '@main' }) + h.ok(900, 206, { on: 3, wait: '@main' }) + h.txt(726, 266, 'Now: fail', { on: 3, wait: '@now' }) + h.no(900, 258, { on: 3, wait: '@fails' });
    s += h.tag('Blocked at once', 1050, 232, { on: 3, now: ['3@blocks'], wait: '@blocks' });
    s += h.person('Sam', 150, 550, 1.3, { on: 0, now: ['4@sam'] }) + h.box('data', 'autopay-when', 250, 390, 300, { on: 4, now: ['4@names'], wait: '@names' }, 54) + h.box('data', 'autopay-off-late', 250, 456, 300, { on: 4, now: ['4@names'], wait: L(4, '@names') + 150 }, 54) + h.mono(268, 562, 'MIN_SCORE = 0.5', { on: 4, now: ['4@number'], wait: '@old' }, 250) + h.ok(570, 554, { on: 4, wait: '@back' });
    s += h.card(700, 390, 484, ['Two rules', 'The same questions as main', 'The noise that you accept, in writing'], { on: 5, now: ['5@compare', '5@noise'], wait: '@compare' });
    return { s: s, dy: 6 };
  };

  var R = { x: 356, y: 398, f: 1.3 };
  S[9] = function () {
    var x = 730, w = 454, s = part(k.under(R.x, R.y, 118, 76, R.f) + draw('Kitchen', R.x, R.y, R.f), KP({ on: 0 })), p = h.at(R, -72, -26), t = h.at(R, -14, -32), b = function (u, v) { return h.at(R, u, v, 29); };
    s += k.solid(draw('Cook', p[0], p[1], R.f * 1.15, { cap: 1, hair: '#2F2624', skin: '#B07C57', skinD: '#94643F', pose: 'type' }), { on: 0, now: ['2@cook', '4@cook'] }, k.halo(p[0], p[1], 34, 15)) + part(draw('KitchenTable', t[0], t[1], R.f), KP({ on: 0 }));
    s += part(k.halo(b(4, -32)[0], b(4, -32)[1], 22, 10) + draw('CreamSoup', b(4, -32)[0], b(4, -32)[1], R.f), KP({ on: 2, now: ['2@soup', '4@new'], wait: '@soup' })) + part(k.halo(b(-34, -32)[0], b(-34, -32)[1], 22, 10) + draw('CreamSoup', b(-34, -32)[0], b(-34, -32)[1], R.f), KP({ on: 4, now: ['4@old'], wait: L(4, '@spoon#2') }));
    s += h.tag('Cook', 170, 612, { on: 0, now: ['2@cook', '4@cook'] }, h.at(R, -72, -29, 0)) + h.tag('New soup', 500, 612, { on: 2, now: ['2@soup', '4@new', '6@new'], wait: '@soup' }, b(6, -36));
    s += h.paper(x, 112, w, 130, 'New recipe, on paper', '#5E9698', { on: 2, now: ['3@paper'], wait: '@recipe' }) + h.txt(x + 26, 208, 'Looks right', { on: 3, wait: '@looks' }) + h.ok(x + w - 44, 200, { on: 3, wait: '@right' });
    s += h.tag('= unit tests', x + 260, 200, { on: 3, now: ['3@unit'], wait: '@unit' });
    [['4@new', '@new'], ['4@old', '@old']].forEach(function (q, i) { var X = x + i * 236; s += h.slot(X, 268, 218, 150) + part(h.hl(X, 268, 218, 150) + '<rect class="sheet" x="' + X + '" y="268" width="218" height="150" rx="12"/>' + draw('CreamSoup', X + 109, 346, 3) + text(X + 109, 404, i ? 'Old soup' : 'New soup', { a: 'middle', s: h.bold }), KP({ on: 4, now: [q[0]].concat(i ? ['5@old'] : ['6@new']), wait: q[1] })); });
    s += h.itag('model', 'Spoon = smoke eval', x, 462, { on: 5, now: ['5@spoon'], wait: '@smoke' }) + h.itag('code', 'Old soup = main branch', x, 518, { on: 5, now: ['5@old'], wait: '@old' });
    s += h.ltag('Worse: it stays here', x, 580, { on: 6, now: ['6@stays'], wait: '@stays' });
    return { s: s };
  };
})();

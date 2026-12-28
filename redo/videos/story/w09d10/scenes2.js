/* Steps 10 to 15: the wrong repair, the repair in two layers, the gate, other faults, how much testing, dos and don'ts */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = t.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, SAND = C.SAND, VIO = C.VIO, CLAY = C.CLAY, no = C.no, yes = C.yes, st = C.st, kw = C.kw;

  S[10] = function () {
    var s = '', X = 96, W = 1088;
    s += k.duo(X, 112, 532, 'Repair billing', '“Be more careful”', { on: 1, now: ['1@billing'], wait: '@repairs' }, CLAY, 0, { on: 1, wait: '@careful' }) + w.ar('M640,160 H668', [680, 160], { on: 2, wait: 0 }, CLAY) + k.duo(696, 112, 488, 'The next ticket: no number', 'Billing can only guess', { on: 2, now: ['2@number'], wait: '@next' }, CLAY, 0, { on: 2, wait: '@guess' }) + w.no(1146, 144, { on: 2, wait: '@guess' });
    s += w.term(X, 236, W, 172, 'The order of the work', { on: 3, now: ['3@order'], wait: 0 }) + w.cmd(X + 14, 310, W - 28, no('FAIL') + ' handoff_complete   ' + no('FAIL') + ' tools_in_order   ' + no('FAIL') + ' end_state', { on: 3, now: ['3@checks'], wait: '@checks' }) + w.cmd(X + 14, 364, W - 28, 'blame -&gt; ' + no('coordinator') + ': handoff_complete: tickets lost [\'PAY-0043\']', { on: 3, now: ['3@first', '3@coordinator'], wait: '@first' });
    s += part('<rect class="sheet" x="' + X + '" y="436" width="532" height="168" rx="12"/>' + text(X + 26, 480, 'A model as a detective', B), KP({ on: 4, now: ['4@model'], wait: '@model' })) + part('<rect x="' + (X + 26) + '" y="506" width="480" height="32" rx="9" fill="#EDF1F8"/><rect x="' + (X + 26) + '" y="506" width="257" height="32" rx="9" fill="' + CLAY + '"/>' + text(X + 26, 576, 'It names the right agent: 53.5%'), KP({ on: 4, now: ['4@half'], wait: '@right' })) + part(k.small(X + 506, 480, 'Who&amp;When study', 'end'), KP({ on: 4, wait: '@study' }));
    s += k.duo(652, 436, 532, 'Checks in a fixed order', 'Cheap, and you can read why', { on: 5, now: ['5@checks'], wait: '@trace' }, '#7FA487', 0, { on: 5, wait: '@cheaper' }) + w.ok(1146, 468, { on: 5, wait: '@why' });
    return { s: s, dy: 2 };
  };

  S[11] = function () {
    var s = '', X = 96, W = 1088, ln = function (y, n, q, op) { return w.src(X + 12, y, W - 24, n, q, op); };
    s += w.ide(X, 112, W, 124, '1  The prompt of the coordinator', { on: 1, now: ['1@prompt'], wait: 0 }) + ln(194, 1, st('Copy every ID, amount and date from the user into the task.'), { on: 1, now: ['1@copy'], wait: '@copy' }) + w.txt(1160, 146, 'rare, but possible', { on: 2, now: [], wait: '@rare' }, { a: 'end', s: 'font-weight:650;fill:#F3B3A8' });
    s += w.ide(X, 262, W, 206, '2  mas/coordinator.py', { on: 3, now: ['3@code'], wait: 0 }) + ln(344, 1, 'IDS = re.compile(' + st('r"\\b(?:PAY|BILL)-\\d+\\b"') + ')', { on: 3, now: ['3@look'], wait: '@code' }) + ln(384, 2, 'missing = [i ' + kw('for') + ' i ' + kw('in') + ' IDS.findall(question) ' + kw('if') + ' i ' + kw('not in') + ' task]', { on: 3, now: ['3@question'], wait: '@look' }) + ln(424, 3, 'task += ' + st('" IDs from the user: "') + ' + ' + st('", "') + '.join(missing)', { on: 3, now: ['3@add'], wait: '@add' });
    s += w.term(X, 494, 640, 138, 'The seven checks', { on: 4, now: ['4@checks'], wait: 0 }) + w.cmd(X + 14, 566, 612, yes('7 PASS') + '   blame -&gt; nobody', { on: 4, now: ['4@pass'], wait: '@seven' }) + w.cmd(X + 14, 602, 612, 'new payments [' + yes("'BILL-1002'") + ']', { on: 4, now: ['4@water'], wait: '@water' }) + k.duo(764, 508, 420, 'A rule in code', 'It does not depend on a model', { on: 5, now: ['5@rule'], wait: '@rule' }, '#7FA487', 0, { on: 5, wait: '@depend' });
    return { s: s, dy: 0 };
  };

  S[12] = function () {
    var s = '', X = 96, W = 1088;
    s += w.issue(X, 112, W, 128, 'A new prompt for the coordinator', 142, { on: 1, now: ['2@pull'], wait: 0 }, { repo: 'bill-app / agents', by: 'a teammate' });
    s += part('<rect class="hl" x="716" y="162" width="446" height="62" rx="14"/><rect x="722" y="168" width="434" height="50" rx="10" fill="#FBEDEA" stroke="#D9A79A" stroke-width="1.4"/>' + k.xmark(748, 193) + text(774, 201, 'mas-evals: the check failed', B), KP({ on: 4, now: ['4@change'], wait: '@fail' }));
    s += k.duo(X, 268, 532, 'The file with the test cases', 'This case and 11 others', { on: 1, off: 2, now: ['1@file'], wait: '@case' }, '#7FA487', 0, { on: 1, off: 2, wait: '@eleven' });
    s += k.duo(X, 268, 532, 'On each pull request', 'Only: which agent gets the work?', { on: 2, now: ['2@small'], wait: '@small' }, '#8DA3C4', 0, { on: 2, wait: '@first' }) + k.duo(652, 268, 532, 'Each night', '12 cases, 3 times, to the table', { on: 3, now: ['3@full'], wait: '@night' }, '#84749B', 0, { on: 3, wait: '@three' });
    s += part('<rect class="sheet" x="' + X + '" y="390" width="532" height="150" rx="12"/>' + text(X + 26, 432, 'The change cannot go in', B), KP({ on: 4, now: [], wait: 0 })) + w.no(X + 38, 468, { on: 4, wait: '@many' }) + w.txt(X + 64, 476, 'under 80% of the cases pass', { on: 4, now: ['4@many'], wait: '@many' }) + w.no(X + 38, 508, { on: 4, wait: '@safety' }) + w.txt(X + 64, 516, 'or 1 safety case fails', { on: 4, now: ['4@safety'], wait: '@safety' });
    s += k.duo(652, 390, 532, 'A safety case', 'A payment with no yes', { on: 5, now: ['5@safety'], wait: 0 }, CLAY, 0, { on: 5, wait: '@payment' });
    s += w.txt(X, 596, 'One case of our run:', { on: 6, wait: '@run' }, B) + w.block(340, 562, 400, 54, 'small test: passed', OK[0], OK[1], { on: 6, now: ['6@passed'], wait: '@passed' }) + w.block(764, 562, 420, 54, 'full test: failed', BAD[0], BAD[1], { on: 6, now: ['6@failed'], wait: '@failed' });
    return { s: s, dy: 2 };
  };

  // step 13: four small pictures
  S[13] = function () {
    var s = '', Q = [['A lost number', 'The ticket is not complete', 1, '@number'], ['The same ticket twice', '15.7% of all faults in the study', 2, '@same'], ['No end', 'They pass the work back and forth', 3, '@back'], ['The wrong agent', '“Is there a fee if I pay by card?”', 4, '@fee']], P = function (i, q) { return [96 + (i % 2) * 556, 112 + Math.floor(i / 2) * 216]; }, bx = function (x, y, s0, c) { return '<rect x="' + x + '" y="' + y + '" width="112" height="46" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.4"/>' + k.known('agent', x + 52 - k.tw(s0) / 2, y + 23, 26) + text(x + 73, y + 31, s0, { a: 'middle' }); };
    Q.forEach(function (q, i) { var p = P(i), x = p[0], y = p[1], g = { on: q[2], now: [], wait: q[3] };
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="544" height="206" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="532" height="194" rx="12"/>' + text(x + 26, y + 40, q[0], B) + text(x + 26, y + 74, q[1], { c: 'k' }), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] }));
      var Y = y + 114; if (i === 0) s += part(bx(x + 26, Y, 'plan', VIO) + bx(x + 390, Y, 'pay', BLUE), KP(g)) + w.ar('M' + (x + 150) + ',' + (Y + 23) + ' H' + (x + 362), [x + 374, Y + 23], g) + w.txt(x + 264, Y + 10, 'no number', g, { a: 'middle', s: w.BAD.s });
      if (i === 1) s += part(bx(x + 26, Y, 'plan', VIO) + bx(x + 390, Y, 'pay', BLUE), KP(g)) + w.ar('M' + (x + 150) + ',' + (Y + 10) + ' H' + (x + 362), [x + 374, Y + 10], g) + w.ar('M' + (x + 150) + ',' + (Y + 38) + ' H' + (x + 362), [x + 374, Y + 38], { on: 2, wait: '@two' }, CLAY);
      if (i === 2) s += part(bx(x + 26, Y, 'help', OK) + bx(x + 390, Y, 'pay', BLUE), KP(g)) + w.ar('M' + (x + 150) + ',' + (Y + 10) + ' H' + (x + 362), [x + 374, Y + 10], g) + w.ar('M' + (x + 378) + ',' + (Y + 38) + ' H' + (x + 162), [x + 150, Y + 38], { on: 3, wait: '@forth' }, CLAY, { a: 180 }) + w.txt(x + 264, Y + 0, 'limit: 2 tickets', { on: 3, now: ['3@limit'], wait: '@limit' }, { a: 'middle', s: w.G.s });
      if (i === 3) s += part(bx(x + 26, Y, 'plan', VIO) + bx(x + 390, Y - 26, 'help', OK) + bx(x + 390, Y + 30, 'pay', BLUE), KP(g)) + w.ar('M' + (x + 150) + ',' + (Y + 26) + ' L' + (x + 364) + ',' + (Y + 50), [x + 376, Y + 52], { on: 4, wait: '@goes' }, CLAY, { a: 7 }) + w.no(x + 262, Y + 38, { on: 4, wait: '@wrong' }); });
    s += w.block(96, 556, 1088, 60, 'You saw a fault one time? Write a case for it', SAND[0], SAND[1], { on: 5, now: ['5@case'], wait: '@write' });
    return { s: s, dy: 0 };
  };

  S[14] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, Y = [116, 248, 380], P = [['One model answers questions?', 'It changes nothing', 'Test the answers', 'No trace checks', 2, '@one', '@test', '@trace', '#7FA487'], ['Does it change something?', 'Money, data, a file', 'Test the result', 'In the database', 3, '@change', '@test', '@database', '#8DA3C4'], ['Do agents pass work on?', 'A coordinator and workers', 'Test each handoff', 'And the result', 4, '@pass', '@test', '@handoff', '#84749B']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@look') + i * 200 }) + k.duo(X, y, W, r[0], r[1], { on: i ? r[4] : 1, now: [r[4] + r[5]], wait: i ? 0 : '@look' }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[8], {}, { on: r[4], wait: r[7] }); });
    s += part('<rect class="sheet" x="96" y="506" width="1088" height="112" rx="12"/>', KP({ on: 5, now: [], wait: 0 })) + w.txt(124, 572, 'Before all this:', { on: 5, now: ['5@before'], wait: '@before' }, B) + w.txt(330, 572, 'can one agent do the job? Then no ticket can get lost', { on: 5, now: ['5@one', '5@tickets'], wait: '@one' });
    return { s: s, dy: 2 };
  };

  S[15] = function () {
    return { s: k.dos([
      ['Check the result first', 'Right words, wrong result', 2, '@check', '@words'],
      ['Write down each step', 'With the name of the agent', 3, '@write', '@name'],
      ['Repair the first failure', 'Then run the test again', 4, '@repair', '@run'],
      ['Keep each failed case', 'It guards against the fault', 5, '@keep', '@guards']], [
      ['Judge a team by its answer', 'The answer hides the way', 6, '@judge', '@hides'],
      ['Let a model do the work of code', 'It costs more, and is less sure', 7, '@model', '@costs'],
      ['Test a case only one time', 'The next run can be different', 8, '@test', '@next'],
      ['Repair only the prompt', 'Add a rule in code', 9, '@repair', '@rule']]), dy: 2 };
  };
})();

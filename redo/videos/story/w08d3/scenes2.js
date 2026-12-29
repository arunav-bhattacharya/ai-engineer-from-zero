/* Steps 9 and 15 to 20: the real run, the price of each turn, the limits, the bill app, the check, when to use a loop, the rules, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.l3, w = k.work, d = k.d3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, rep = t.rep, LILAC = '#A394B8';

  // step 9: the small agent on the red test: its real output, and the line that it changes
  S[9] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 560, R = 684, RW = 500, y = function (i) { return 182 + i * 36; }, c = function (i, q, b, wt, now, bad) { return w.cmd(X + 12, y(i), W - 24, q, { on: b, now: now, wait: wt }, bad); };
    s += w.term(X, 108, W, 446, 'Terminal', { on: 0, now: ['1@agent'] }) + w.typ('ty9', X + 12, y(0), W - 24, '$ uv run python fix_test.py', { on: 1, now: ['1@loop'], wait: 0 }, L(1, '@loop', 0), 46) + c(1, 'step 1: run_tests', 2, '@runs', ['2@runs']) + c(2, '    1 failed, 1 passed', 2, '@red', ['2@red'], 1) + c(3, 'step 2: read_file fees.py', 3, '@reads', ['3@reads']) + c(4, 'step 3: edit_file', 3, '@changes', ['3@changes']);
    s += c(5, 'step 4: run_tests -&gt; 1 failed, 1 passed', 4, '@runs', ['4@still'], 1) + c(6, 'step 5: read_file fees.py', 5, '@reads', ['5@reads']) + c(7, 'step 6: edit_file', 5, '@changes', ['5@changes']) + c(8, 'step 7: run_tests -&gt; 2 passed', 6, '@green', ['6@green']) + c(9, 'answer: I have successfully repaired …', 6, '@writes', ['6@answer']);
    var line = function (n, on, off, now, wt) { return w.src(R + 12, 218, RW - 24, 2, '    ' + C.k('if') + ' days_late &gt; ' + C.n(n) + ':', { on: on, off: off, now: now, wait: wt }); };
    s += w.ide(R, 108, RW, 204, 'fees.py', { on: 0 }, 'Python') + w.src(R + 12, 184, RW - 24, 1, C.k('def') + ' ' + C.f('late_fee') + '(days_late):', { on: 0, now: [] }) + line(0, 0, '3@changes', ['2@fee'], 0) + line(1, 3, '5@changes', ['3@number'], '@changes') + line(2, 5, undefined, ['5@number'], '@changes') + w.src(R + 12, 252, RW - 24, 3, '        ' + C.k('return') + ' ' + C.n(30), { on: 0, now: ['2@thirty'] }) + w.src(R + 12, 286, RW - 24, 4, '    ' + C.k('return') + ' ' + C.n(0), { on: 0, now: ['2@zero'] });
    s += w.txt(R, 350, 'Fee for 2 days late', { on: 2, wait: '@fee' }, B) + [['First code: &gt; 0', '$30', 2, '@thirty', 1], ['First change: &gt; 1', '$30', 4, '@red', 1], ['Second change: &gt; 2', '$0', 6, '@green', 0]].map(function (q, i) { var Y = 372 + i * 62; return part('<rect class="hl" x="' + (R - 5) + '" y="' + (Y - 5) + '" width="' + (RW + 10) + '" height="62" rx="11"/><rect class="sheet" x="' + R + '" y="' + Y + '" width="' + RW + '" height="52" rx="8"/>' + text(R + 22, Y + 34, q[0]) + text(R + 400, Y + 34, q[1], { a: 'end', s: w.bold }) + (q[4] ? k.xmark(R + 460, Y + 26) : k.tick(R + 460, Y + 26)), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); }).join('');
    s += [['run_tests', '@tests'], ['read_file', '@read'], ['edit_file', '@edit']].map(function (q, i) { return w.ltag(q[0], R + i * 168, 346, { on: 1, off: 2, now: ['1' + q[1]], wait: q[1] }); }).join('') + w.note(X, 586, 'A real run of a small local model, shortened', { on: 2, wait: '@runs' }) + w.tag('The model picked each step', R + RW / 2, 596, { on: 7, now: ['7@picked'], wait: '@picked' });
    return k.typed({ s: s }, 7);
  };

  // step 15: the bill app
  S[15] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 250, R = 374, RW = 810, y = function (i) { return 186 + i * 36; }, c = function (i, q, b, wt, now, bad) { return w.cmd(R + 12, y(i), RW - 24, q, { on: b, now: now, wait: wt }, bad); };
    s += k.person('Max', X + W / 2, 300, 1.8, { on: 0, off: 2, now: ['1@max'] }) + w.phone(X, 110, W, { on: 2, now: [], wait: 0 }, { name: 'Bill app' }) + w.chat(X, 110, W, [{ me: 1, t: ['Did both payments', 'go through? If one', 'failed, how much', 'is still due?'], o: { on: 2, now: ['2@user'], wait: '@did' } }, { t: ['PAY-0043 failed.', 'Still due: $41.75'], o: { on: 7, now: ['7@answer'], wait: '@writes' } }]);
    s += w.txt(R, 616, 'Its tools: get_payment_status, get_bill', { on: 1, wait: '@tools' }, { c: 'k' });
    s += w.term(R, 112, RW, 400, 'What the loop does', { on: 0, now: ['1@loop'] }) + c(0, '$ uv run python agent_loop.py', 1, '@loop', ['1@loop']) + c(1, 'step 1: get_payment_status("PAY-0042")', 3, '@asks', ['3@payments']) + c(2, 'step 1: get_payment_status("PAY-0043")', 3, '@both', ['3@payments']);
    s += c(3, '-&gt; PAY-0042: POSTED', 4, '@one', ['4@through']) + c(4, '-&gt; PAY-0043: FAILED', 4, '@failed', ['4@failed'], 1) + c(5, '   bill_id: BILL-1002', 4, '@names', ['4@bill', '5@bill']) + c(6, 'step 2: get_bill("BILL-1002")', 5, '@asks', ['5@asks']) + c(7, '-&gt; amount_due_usd: 41.75', 6, '@says', ['6@forty']) + c(8, 'stop_reason: end_turn', 7, '@ends', ['7@ends']);
    s += w.tag('No code planned step 2', R + RW - 160, 562, { on: 5, now: ['5@no'], wait: '@no' }) + w.note(R + RW, 616, 'A real run, in a shorter form', { on: 3, wait: '@asks' }, 'end') + w.ltag('The same loop, new tools', R, 562, { on: 1, now: ['1@same'], wait: '@same' });
    return { s: s };
  };

  // step 16: thirty runs
  S[16] = function () {
    var s = '', X = 96, Y = 176;
    s += part(text(X, Y - 40, 'Thirty runs', B), KP({ on: 0 })) + t.tries(X, Y, rep('', 30), 10, { on: 1 }, 300, 50) + t.tries(X, Y, rep('x', 12), 10, { on: 3 }, L(3, '@twelve', 0), 90);
    s += w.ltag('This run stops too early', 660, 146, { on: 1, off: 4, now: ['1@stop'], wait: '@stop' });
    s += part(label(0, 336, 'Bill not read: 12 of 30', null, { left: X }), { on: 3, now: ['3@not'], wait: '@not' });
    s += t.card(660, 130, 524, ['The answer', 'Amount due: $500.00'], { on: 4, now: ['4@five'], wait: '@invented' }, t.RED) + part(k.cross(1150, 200), KP({ on: 4, wait: '@five' })) + part(label(0, 268, 'No tool result has this amount', null, { left: 660 }), { on: 4, now: ['4@amount'], wait: '@amount' });
    s += part(text(X, 428, 'The end of each run', B), KP({ on: 5, wait: '@each' })) + t.msg(X, 450, 484, 'Stop reason: end_turn', t.MUTE, { on: 5, now: ['5@ended'], wait: '@ended' }) + part(label(0, 475, 'A normal end, 30 of 30', null, { left: 660 }), { on: 5, now: ['5@normally'], wait: '@normally' }) + part(label(0, 560, 'The limits see no mistake', null, { left: X }), { on: 5, now: ['5@no'], wait: '@no' });
    s += w.tag('A normal end is no proof', 922, 560, { on: 6, now: ['6@right'], wait: '@say' });
    return { s: s };
  };

  // step 17: the check of the amount
  S[17] = function () {
    var s = '', X = 96, V = 700;
    s += t.card(X, 116, 420, ['Answer of the model', 'Amount due: $500.00'], { on: 1, now: ['2@amount', '2@five'], wait: '@answer' }, t.RED);
    s += k.d3.duo(V, 116, 484, 'Your code checks it', 'Before the user sees it', { on: 1, off: 3, now: ['1@checks'], wait: '@checks' }, '#7FA487', { c: 'k' }, { on: 1, off: 3, wait: '@before' });
    s += part(text(V, 128, 'Tool results', B), KP({ on: 3, wait: '@tool' })) + ['PAY-0042: POSTED', 'PAY-0043: FAILED, bill BILL-1002'].map(function (r, i) { return t.msg(V, 146 + i * 62, 484, r, GREEN, { on: 3, now: ['3@result'], wait: L(3, '@tool', 0) + i * 260 }); }).join('');
    s += part(arrow('M524,168 H676', [688, 168], NAVY, { dash: 1 }) + label(606, 212, '$500.00?'), { on: 3, cls: 'keep', wait: '@is' }) + part(k.cross(606, 168), KP({ on: 4, wait: '@not' }));
    s += t.card(X, 300, 420, ['Second try', 'Read the bill first.'], { on: 4, now: ['4@again', '4@read'], wait: '@asks' }) + part(arrow('M524,347 H676', [688, 347], NAVY), { on: 4, cls: 'draw keep', wait: '@more' }) + k.llm(784, 340, .72, 'm13', { on: 4, now: ['4@model'], wait: '@model' }, 0);
    s += t.card(X, 436, 420, ['Second answer is wrong too?', '“I could not read the amount.”'], { on: 5, now: ['5@text'], wait: '@if' }, t.MUTE);
    s += part(text(V, 462, 'Thirty runs', B), KP({ on: 6, wait: '@check' })) + t.tries(V, 504, rep('', 30), 10, { on: 6 }, L(6, '@check', 0), 40) + part(label(0, 454, 'Invented: 0 of 30', null, { right: 1184 }), { on: 6, now: ['6@invented'], wait: '@invented' });
    s += w.ltag('Coding agent: run the tests', 96, 580, { on: 7, now: ['7@tests'], wait: '@runs' });
    return { s: s };
  };

  // step 18: three questions
  S[18] = function () {
    var s = d.when([
      ['Is the answer in the text you send?', 'Example: make a text shorter', 'Yes', 'One call is enough', 'No tools, no loop', 2, 2, '@text', '@one', '@enough', 'No'],
      ['Are the steps always the same?', 'Example: a report each night', 'Yes', 'Write the steps in code', 'It costs less', 3, 3, '@same', '@write', '@costs', 'No'],
      ['Does a step need the last result?', 'Example: repair a red test', 'Yes', 'Use the agent loop', 'With limits and a check', 4, 4, '@result', '@use', '@loop']], { n: 1, nw: '@three', w: 520, rx: 780, g: 142, y: 112 });
    s += w.tag('Does this job need an agent?', 640, 310, { on: 1, off: 2, now: ['1@every'], wait: '@every' });
    s += ['Repair a red test', 'Find an error in a log', 'Answer about a bill'].map(function (q, i) { return w.ltag(q, [96, 340, 620][i], 584, { on: 5, now: [['5@repair', '5@error', '5@answer'][i]], wait: ['@repair', '@look', '@answer'][i] }); }).join('') + w.txt(880, 592, 'Good jobs for a loop', { on: 5, wait: '@example' }, B) + w.note(1184, 634, 'Next: Workflow or agent?', { on: 6, wait: '@lesson' }, 'end');
    return { s: s };
  };

  // step 19
  S[19] = function () {
    return { s: d.dos([
      ['Limit the full run', 'Not only one reply', 2, '@limit', '@not'],
      ['Write one log line for each step', 'You see why a run went wrong', 3, '@write', '@see'],
      ['Check the result with code', 'Run the tests, compare the amount', 4, '@check', '@run'],
      ['Ask for both payments at once', 'A short run fails less', 5, '@ask', '@short']], [
      ['Trust a normal end', 'It only says that the model stopped', 6, '@trust', '@only'],
      ['Copy a loop with no limit', 'Some examples have none', 7, '@copy', '@limit'],
      ['Let it pay or delete alone', 'A person must approve this', 8, '@give', '@approves']]), dy: 4 };
  };

  // step 20: the loop as one picture, and the work for today
  S[20] = function () {
    var s = '', Y = 196, m = [600, Y];
    s += w.block(96, Y - 42, 200, 84, 'List of messages', '#E9E2F1', '#A08FB5', { on: 0, now: ['2@list', '3@list'] }) + w.txt(96, 134, 'Question', { on: 2, wait: '@question' }, { c: 'k' }) + w.ar('M306,' + Y + ' H506', [518, Y], { on: 2, now: ['2@calls'], wait: '@calls' }) + k.llm(m[0], m[1], .78, 'm16', { on: 0, now: ['2@model', '3@model', '5@model'] }, 0) + w.txt(m[0], Y - 62, 'Model', { on: 0 }, { a: 'middle', s: w.bold });
    s += w.ar('M682,' + Y + ' H780', [792, Y], { on: 3, wait: '@picks' }) + w.txt(736, Y - 16, 'tool', { on: 3, wait: '@tool' }, { a: 'middle', c: 'k' }) + w.block(800, Y - 42, 176, 84, 'Your code', d.CLI[0], d.CLI[1], { on: 0, now: ['3@code', '5@code'] }, 'source');
    s += w.ar('M888,248 C880,340 210,340 196,262', [196, 250], { on: 3, now: ['3@result'], wait: '@result' }, GREEN, { a: -90 }) + w.txt(540, 346, 'result', { on: 3, wait: '@result' }, { a: 'middle', c: 'k' });
    s += w.ar('M984,' + Y + ' H1024', [1036, Y], { on: 4, wait: '@limits' }, GREEN) + w.block(1044, Y - 72, 140, 60, 'Limits', d.WARM[0], d.WARM[1], { on: 4, now: ['4@limits'], wait: '@limits' }) + w.block(1044, Y + 12, 140, 60, 'Check', d.LOC[0], d.LOC[1], { on: 4, now: ['4@check'], wait: '@check' });
    s += part(k.paper(96, 396, 1088, 226, 'Your turn: write the loop one time by hand', NAVY), KP({ on: 6, now: [], wait: 0 })) + d.num(140, 484, 1, { on: 6, wait: '@write' }) + w.txt(168, 492, 'Write agent_loop.py with the code of the lesson', { on: 6, wait: '@code' }) + d.num(140, 528, 2, { on: 7, wait: '@set' }) + w.txt(168, 536, 'Set the limit to 1 step', { on: 7, wait: '@limit' }) + d.num(140, 572, 3, { on: 7, wait: '@look' }) + w.txt(168, 580, 'Look at how your code stops the run', { on: 7, wait: '@stops' });
    s += w.card(776, 470, 380, ['The model picks the step', 'Your code owns the loop'], { on: 6, now: [], wait: 0 }, '#7FA487');
    return { s: s, dy: 6 };
  };
})();

/* Steps 1 to 7: the red test, no plan, the car workshop (one time), one turn, and the loop in code. */
(function () {
  var k = KIT, S = k.S, t = k.l3, w = k.work, d = k.d3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, A = t.A, at = t.at, LILAC = '#A394B8';

  // step 2: the red test, and the coding agent
  S[2] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 470, R = 590, RW = 594, l = function (i) { return 252 + i * 38; };
    s += k.person('Max', R + RW / 2, 420, 2, { on: 0, off: '4@starts', now: ['1@max', '3@he'] });
    s += w.tag('A new job for the agent', R + RW / 2, 210, { on: 1, off: 2, now: ['1@new'], wait: '@new' }) + w.tag('This time he watches it', R + RW / 2, 580, { on: 1, off: 2, now: ['1@watches'], wait: '@watches' });
    s += w.win(X, 110, W, 124, 'Bill app', 'web', { on: 2, now: ['2@app'], wait: 0 }) + w.txt(X + 24, 204, 'Payment, 2 days late', { on: 2, wait: '@payment' }) + w.txt(X + W - 24, 204, 'Fee: $30', { on: 2, wait: '@payment', off: '6@green', now: [] }, { a: 'end', c: 'badt' }) + w.txt(X + W - 24, 204, 'Fee: $0', { on: 6, wait: '@green' }, { a: 'end', c: 'okt' });
    s += w.ltag('New rule: 2 days late, no fee', X, 268, { on: 2, now: ['2@late'], wait: '@late' });
    s += w.ide(X, 302, W, 142, 'test_fees.py', { on: 3, now: ['3@test'], wait: 0 }) + w.src(X + 12, 384, W - 24, 1, C.k('def') + ' test_no_fee_for_two_days():', { on: 3, now: [], wait: '@writes' }) + w.src(X + 12, 418, W - 24, 2, '    ' + C.k('assert') + ' late_fee(2) == 0', { on: 3, now: [], wait: '@rule' });
    s += w.term(X, 460, W, 142, 'Terminal', { on: 3, now: [], wait: '@runs' }) + w.typ('ty2', X + 12, 532, W - 24, '$ pytest -q', { on: 3, now: ['3@pytest'], wait: '@runs' }, L(3, '@runs', 0) + 420, 48) + w.cmd(X + 12, 570, W - 24, '1 failed, 1 passed', { on: 3, now: ['3@red'], wait: '@red' }, 1);
    s += w.claude(R, 110, RW, 492, { on: 4, now: ['4@agent'], wait: '@starts' }, { cwd: '~/bill-app' }) + w.you(R + 12, l(0), RW - 24, 'the late fee test is red, repair it', { on: 4, wait: '@program' });
    s += w.did(R + 12, l(1), RW - 24, 'Bash', 'pytest -q', { on: 5, now: ['5@runs'], wait: '@runs' }) + w.out(R + 12, l(2), RW - 24, '1 failed, 1 passed', { on: 5, now: [], wait: '@runs+350' }, 1) + w.did(R + 12, l(3), RW - 24, 'Read', 'fees.py', { on: 5, now: ['5@reads'], wait: '@reads' }) + w.did(R + 12, l(4), RW - 24, 'Update', 'fees.py', { on: 5, now: ['5@changes'], wait: '@changes' }) + w.out(R + 12, l(5), RW - 24, 'Changed 1 line', { on: 5, now: [], wait: '@line' }) + w.did(R + 12, l(6), RW - 24, 'Bash', 'pytest -q', { on: 5, now: ['5@runs#2'], wait: '@runs#2' }) + w.out(R + 12, l(7), RW - 24, '2 passed', { on: 6, now: ['6@green'], wait: '@green' }) + w.says(R + 12, l(8), RW - 24, 'The late fee test is green.', { on: 6, now: ['6@stops'], wait: '@stops' });
    s += w.note(R + RW, 640, 'A drawing of the screen', { on: 4, wait: '@claude' }, 'end') + w.tag('Who picked these steps?', X + W / 2, 625, { on: 7, now: ['7@who'], wait: '@who' });
    return k.typed({ s: s }, 7);
  };

  // step 4: the workshop, and two tests
  S[4] = function () {
    var s = '', G = { x: 420, y: 440, f: 1.56 }, X = 800, c = at(G, t.CAR[0] + 25, t.CAR[1] - 15, -4), R = function (i, a, b, on, wt, wt2, on2) { return part('<rect class="hl" x="' + (X - 12) + '" y="' + (i - 34) + '" width="396" height="88" rx="10"/>' + text(X, i, a, B), KP({ on: on, now: [on + wt], wait: wt })) + w.txt(X, i + 36, b, { on: on2 || on, wait: wt2 }); };
    s += t.room({ on: 0 }, G) + '<g id="car4">' + t.car({ on: 0, off: '4@front', now: ['2@car', '2@noise'] }, G) + part([10, 18, 26].map(function (q) { return '<path d="M' + (c[0] - q * .5) + ',' + (c[1] + q * .9) + ' a' + q + ',' + q + ' 0 0 0 ' + q * 1.4 + ',' + -q * .1 + '" fill="none" stroke="' + t.RED + '" stroke-width="2.6" stroke-linecap="round"/>'; }).join(''), KP({ on: 2, off: 4, now: ['2@noise'], wait: '@noise' })) + '</g>' + t.car({ on: 4, now: ['4@wheel'], wait: '@front' }, G, { wheel: 0 }) + '<g id="mech4">' + t.mech({ on: 0, now: ['3@mechanic', '5@brake'] }, G) + '</g>' + t.max({ on: 0, now: ['1@max'] }, G);
    var y = at(G, -40, -16); s += part(draw('Tyre', y[0] + 100, y[1] + 126, G.f), KP({ on: 4, wait: '@wheel' }));
    s += part(label(330, 528, 'Max'), { on: 1, wait: '@max' }) + part(label(462, 444, 'Mechanic'), { on: 3, off: '3@short', now: ['3@mechanic'], wait: '@mechanic' }) + part(label(462, 444, 'Mechanic'), { on: 4, wait: 0 });
    s += w.ltag('A noise: what is the cause?', X, 170, { on: 2, now: ['2@noise', '2@cause'], wait: '@noise' });
    s += R(258, 'Test 1: a short drive', 'Noise only with the brakes', 3, '@test', '@noise') + w.ar('M' + (X + 30) + ',318 V352', [X + 30, 364], { on: 4, now: ['4@shows'], wait: '@shows' }, NAVY, { a: 90 }) + w.txt(X + 56, 350, 'shows what to test next', { on: 4, wait: '@shows' }, { c: 'k' }) + R(412, 'Test 2: the front wheel', 'The brake pads are thin', 4, '@front', '@brake', 5);
    s += w.ltag('The cause', X, 520, { on: 5, now: ['5@cause'], wait: '@cause' });
    // the short drive: the mechanic gets in, the car goes out through the door behind it, and comes back with the result
    var o = at(G, t.CAR[0], t.CAR[1]), e = at(G, t.CAR[0] - 52, t.CAR[1]), D = [e[0] - o[0], e[1] - o[1]], E = 'ease-in-out';
    return { s: s, go: { 3: function (mv) { var a = L(3, '@short', 0), b = L(3, '@noise', 0); k.fly('mech4', mv, [[0, [0, 0], 1], [a - 250, [0, 0], 1], [a, [0, 0], 0], [b + 750, [0, 0], 0], [b + 1000, [0, 0], 1]]); k.fly('car4', mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 600, D, 1], [a + 750, D, 0], [b - 50, D, 0], [b + 100, D, 1, E], [b + 750, [0, 0], 1]]); } } };
  };

  // step 5: the desk with the job card, the clock and the price list
  S[5] = function () {
    var s = '', X = 700, W = 484, Y = 112, R = function (i) { return Y + 108 + i * 50; };
    s += t.room({ on: 0 }) + t.car({ on: 0 }, A, { wheel: 0 }) + t.mech({ on: 0, now: ['1@mechanic', '2@mechanic', '4@mechanic'] }) + t.desk({ on: 0, off: 5, now: ['1@desk', '2@desk', '4@desk'] }) + t.desk({ on: 5, now: ['5@desk'], wait: 0 }, A, { who: Object.assign({ pose: 'phone' }, t.DESK) }) + t.max({ on: 0, off: 4, now: ['3@max'] });
    s += w.tag('Desk: owns the job', 502, 610, { on: 1, off: 5, now: ['1@owns'], wait: '@owns' }) + w.tag('Mechanic: picks the test', 229, 610, { on: 1, off: 5, now: ['2@mechanic'], wait: '@mechanic' });
    // Max went home: the desk calls him there, so he stands outside the workshop with his phone
    var M = [150, 628], q = t.at(A, t.DP[0], t.DP[1], 60);
    s += k.solid(draw('Figure', M[0], M[1], A.f, Object.assign({}, k.CAST.Max, { pose: 'phone' })), { on: 5, now: ['5@max'], wait: '@call' }, k.halo(M[0], M[1], 39, 18)) + part(k.label(0, 610, 'The desk calls Max: $180', [q[0] - 34, q[1] + 34], { left: 204, from: [360, 590] }), { on: 5, now: ['5@max'], wait: '@max' });
    s += t.job(X, Y, W, 238, { on: 0, now: ['2@card'] }) + t.line(X, R(0), W, 'Noise in the car', { on: 0 }, 1) + t.line(X, R(1), W, 'Drive: noise with the brakes', { on: 2, now: ['2@result'], wait: '@result' }) + t.line(X, R(2), W, 'Front wheel: brake pads are thin', { on: 2, now: ['2@reads'], wait: '@reads' });
    s += part(t.clock(X + 48, 412, 42, 1 / 3, 2), KP({ on: 3, wait: '@stops' })) + w.ltag('Limit: 2 hours', X + 116, 412, { on: 3, now: ['3@two'], wait: '@two' });
    s += t.card(X, 476, 232, ['From memory', 'About $150'], { on: 4, now: ['4@memory'], wait: '@price' }, t.RED) + part(k.xmark(X + 200, 502), KP({ on: 4, wait: '@desk' })) + t.card(X + 252, 476, 232, ['Price list', '$180'], { on: 4, now: ['4@list', '5@price'], wait: '@list' }, GREEN) + part(k.tick(X + 452, 502), KP({ on: 5, wait: '@right' }));
    // the job card goes from the desk to the hands of the mechanic
    var f = at(A, t.DP[0] - 14, t.DP[1], 46), g = at(A, t.MP[0] + 4, t.MP[1] - 6, 40), dd = [f[0] - g[0], f[1] - g[1]];
    s += part('<g id="card5"><g transform="translate(' + g + ')"><rect x="-15" y="-20" width="30" height="40" rx="3.5" fill="#fff" stroke="#46536E" stroke-width="1.8"/><rect x="-15" y="-20" width="30" height="9" rx="3" fill="' + NAVY + '"/><path d="M-9,-4 h18 M-9,4 h18 M-9,12 h11" stroke="#8793AC" stroke-width="2.2" stroke-linecap="round"/></g></g>', KP({ on: 2, off: 3, wait: '@writes' }));
    return { s: s, go: { 2: function (mv) { var a = L(2, '@mechanic', 0); k.fly('card5', mv, [[0, dd, 1], [a, dd, 1, 'ease-in-out'], [a + 800, [0, 0], 1]]); } } };
  };

  // step 6: the workshop and the software
  S[6] = function () {
    var s = '', C1 = 214, C2 = 580, Y = 104, H = 68, HD = 52, row = function (a, b, n, x, y) { return [[a, n, x], [b, n, y]]; }, y = function (i) { return Y + HD + 2 + i * H + H / 2; };
    s += d.table(96, Y, 1088, [C1, C2], ['In the workshop', 'In the software'], [row('The mechanic', 'The model: picks the next step', 2, '@mechanic', '@model'), row('The service desk', 'Your code: owns the job', 3, '@desk', '@code'), row('The job card', 'The list of messages', 4, '@card', '@list'), row('The tests', 'The tools: functions in your code', 4, '@tests', '@tools'), row('Two hours', 'The limits of the run', 5, '@two', '@limits'), row('The price list', 'The check of the answer', 6, '@price', '@check'), row('Mechanic: does the test', 'Only asks: your code does the work', 7, '@mechanic', '@asks')], { H: H, HD: HD });
    var paper = function (q) { return '<rect x="-17" y="-22" width="34" height="44" rx="4" fill="#fff" stroke="#46536E" stroke-width="1.8"/><path d="M-10,-10 h20 M-10,-1 h14 M-10,8 h20" stroke="#8793AC" stroke-width="2.2" stroke-linecap="round"/>' + q; };
    [[k.ink.portrait(0, 28, .66, 'work2', 2, {}), 2, '@mechanic'], [k.ink.portrait(0, 28, .66, 'Mia', 1, {}), 3, '@desk'], [paper('<rect x="-17" y="-22" width="34" height="8" rx="3" fill="' + NAVY + '"/>'), 4, '@card'], [draw('Tyre', 0, 6, 1), 4, '@tests'], [t.clock(0, 0, 25, 0, 2), 5, '@two'], [paper(''), 6, '@price'], [k.ink.portrait(0, 28, .66, 'work2', 2, {}), 7, '@mechanic']].forEach(function (q, i) { s += part('<g transform="translate(156 ' + y(i) + ')">' + q[0] + '</g>', KP({ on: q[1], wait: q[2] })); });
    return { s: s };
  };

  // step 7: one turn. The model at the left, the code at the right, the two messages between them
  S[7] = function () {
    var s = '', M = [176, 330], X = 352, W = 540, R = 960, RW = 224, src = function (y, n, a, o) { return w.src(X + 12, y, W - 24, n, a, o); };
    s += k.llm(M[0], M[1], .82, 'm6', { on: 0, now: ['1@model', '5@again', '6@model'] }, 'Model') + w.win(R, 270, RW, 120, 'Your code', 'source', { on: 0, now: ['4@code'] }) + w.txt(R + 20, 366, 'fees.py', { on: 0 }) + part(k.xmark(M[0] - 62, 460) + text(M[0] - 40, 468, 'Cannot open'), KP({ on: 1, wait: '@cannot' })) + w.txt(M[0] - 40, 498, 'a file', { on: 1, wait: '@cannot' });
    s += w.ide(X, 104, W, 168, 'The request of the model', { on: 2, now: ['2@request'], wait: '@writes' }) + src(180, 1, 'tool:        ' + C.s('"read_file"'), { on: 2, now: ['2@tool'], wait: '@tool' }) + src(214, 2, 'input:       ' + C.s('"fees.py"'), { on: 2, now: ['2@file#2'], wait: '@name#2' }) + src(248, 3, 'stop_reason: ' + C.s('"tool_use"'), { on: 3, now: ['3@stop', '3@tool'], wait: '@stop' });
    s += w.ar('M' + (X + W + 10) + ',185 C' + (R + 60) + ',185 ' + (R + 112) + ',200 ' + (R + 112) + ',246', [R + 112, 260], { on: 4, now: ['4@sees'], wait: '@sees' }, NAVY, { a: 90 });
    s += w.ide(X, 290, W, 134, 'The new message of your code', { on: 4, now: ['4@message'], wait: '@puts' }) + src(366, 1, 'result: ' + C.s('"def late_fee(days_late):'), { on: 4, now: ['4@text'], wait: '@text' }) + src(400, 2, C.s('           if days_late > 0: …"'), { on: 4, now: ['4@text'], wait: '@text' });
    s += w.ar('M' + (R - 10) + ',354 H' + (X + W + 26), [X + W + 14, 354], { on: 4, wait: '@opens' }, GREEN, { a: 180 }) + w.ar('M' + (X - 10) + ',354 H' + (M[0] + 100), [M[0] + 88, 354], { on: 5, now: ['5@calls'], wait: '@calls' }, GREEN, { a: 180 });
    s += w.ide(X, 442, W, 134, 'The answer', { on: 6, now: ['6@answer'], wait: 0 }) + src(518, 1, 'stop_reason: ' + C.s('"end_turn"'), { on: 6, now: ['6@end'], wait: '@end' }) + src(552, 2, 'text:        ' + C.s('"The tests are green."'), { on: 6, now: ['6@text'], wait: '@text' }) + w.note(X, 602, 'Short form of the messages', { on: 2, wait: '@tool' }) + w.tag('No tool: the end', R + 112, 506, { on: 6, now: ['6@no'], wait: '@needs' });
    return { s: s };
  };

  // step 8: the loop, and the list beside it
  S[8] = function () {
    var s = '', X = 96, W = 660, R = 796, RW = 388, y = function (i) { return 184 + i * 37; }, src = function (i, a, o) { return w.src(X + 12, y(i), W - 24, i + 1, a, o); }, k1 = C.k;
    s += w.ide(X, 108, W, 380, 'agent_loop.py', { on: 0 }, 'Python') + src(0, k1('def') + ' ' + C.f('run_agent') + '(question):', { on: 1, now: ['1@loop'], wait: '@loop' }) + src(1, '    messages = [question]', { on: 2, now: ['2@list'], wait: '@list' }) + src(2, '    ' + k1('while') + ' ' + k1('True') + ':', { on: 3, now: ['3@loop', '6@next'], wait: '@loop' }) + src(3, '        reply = call_model(messages)', { on: 3, now: ['3@calls'], wait: '@calls' }) + src(4, '        messages.append(reply)', { on: 3, now: ['3@adds'], wait: '@adds' });
    s += src(5, '        ' + k1('if') + ' reply.stop_reason != ' + C.s('"tool_use"') + ':', { on: 4, now: ['4@stop'], wait: '@stop' }) + src(6, '            ' + k1('return') + ' reply.text', { on: 4, now: ['4@returns'], wait: '@returns' }) + src(7, '        messages.append(run_tool(reply))', { on: 5, now: ['5@runs', '5@result'], wait: '@runs' });
    s += part(text(R, 134, 'The list of messages', B), KP({ on: 2, wait: '@list' })) + [['Question: the test is red', LILAC, 2, '@question'], ['Request: run_tests', NAVY, 3, '@reply'], ['Result: 1 failed', GREEN, 5, '@result'], ['Request: read_file', NAVY, 6, '@next'], ['Result: the code', GREEN, 6, '@next+500']].map(function (q, i) { return t.msg(R, 156 + i * 64, RW, q[0], q[1], { on: q[2], now: [q[2] + q[3].replace(/\+.*/, '')], wait: q[3] }); }).join('');
    s += w.note(X, 520, 'Short form. The file of the lesson also has the limits', { on: 1, wait: '@short' }) + w.tag('Agent = a model that uses tools in a loop', 640, 584, { on: 7, now: ['7@agent'], wait: '@agent' });
    return { s: s };
  };
})();

/* Steps 11 to 20: the prompt line, the loop, the limits, the wrong bill, the restart, the price of a team, the rules, the lab. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, BLUE = '#8DA3C4', TEAL = '#5E9698', VIO = '#84749B', X = 96, W = 1088;
  // squares that are pale from the start, and get their colour at a word
  var cells = function (x, y, n, st, o, size, g) { return k.cells(x, y, n, n, function () { return 'off'; }, { on: 0, step: 0 }, size, g) + k.cells(x, y, n, n, st, o, size, g); };

  S[11] = function () {
    var s = z.code(X, 112, W, 'The prompt of the coordinator', [['The app shows each payment to the user for a yes,', 1, ['1@line', '2@app'], '@line'], ['so never ask for one.', 1, ['2@never'], L(1, '@line') + 400]], { on: 0, now: ['1@prompt'] }, 44);
    s += z.sheet(X, 312, W, 170, { on: 0, now: ['3@eight'] }) + z.txt(X + 24, 372, 'Before the line', { on: 0 }, B) + k.cells(360, 364, 5, 5, function (i) { return i ? 'bad' : 'ok'; }, { on: 0, step: 0 }, 44, 60) + z.txt(960, 372, '1 of 5 runs', { on: 0 }) + z.txt(X + 24, 444, 'With the line', { on: 0 }, B) + cells(360, 436, 10, function (i) { return i < 8 ? 'ok' : 'bad'; }, { on: 3, wait: '@eight', step: 90 }, 44, 60) + z.txt(960, 444, '8 of 10 runs', { on: 3, wait: '@ten' }, { s: OK });
    s += z.tile(X, 516, 532, 108, 'code', 'Rule 1', ['Each ticket: only the job of its worker'], { on: 4, now: ['4@two', '5@ticket'], wait: '@two' }) + z.tile(652, 516, 532, 108, 'data', 'Rule 2', ['Check the payments table, not the answer'], { on: 4, now: ['6@table'], wait: '@rules' });
    return { s: s };
  };

  S[12] = function () {
    var s = z.person('Nina', 160, 330, 1.5, { on: 0, now: ['1@nina'] }, { pose: 'phone' }) + z.msg(250, 128, ['Pay my gas bill.'], { on: 0, now: ['1@pay'] }, { fill: '#DCE5F4' });
    s += z.tile(270, 226, 250, 150, 'model', 'Coordinator', ['writes a ticket'], { on: 0, now: ['3@coordinator'] }) + z.tile(884, 226, 300, 150, 'model', 'Billing', [], { on: 0, now: ['2@billing'] }) + z.txt(904, 310, ['finds no gas bill'], { on: 2, wait: '@nothing' }, { s: NO });
    s += z.ar('M532,262 H860', [872, 262], { on: 1, wait: '@pay' }) + z.ar('M872,346 H544', [532, 346], { on: 2, wait: '@says' }, BLUE, { a: 180 }) + z.tag('Ticket 1', 700, 226, { on: 1, wait: '@pay', off: '3@send' }) + z.tag('Ticket 2: the same', 700, 226, { on: 3, wait: L(3, '@send') + 400, now: ['3@same'], off: '3@then' }) + z.tag('Ticket 3: the same', 700, 226, { on: 3, wait: L(3, '@then') + 400, now: ['3@again#2'] }) + z.tag('no gas bill', 700, 384, { on: 2, now: ['2@says'], wait: '@says' });
    s += z.sheet(X, 456, W, 160, { on: 0, now: ['5@steps'] }) + z.txt(X + 26, 508, 'Steps of LangGraph', { on: 0 }, B) + [0, 1, 2, 3, 4, 5].map(function (i) { return k.cells(X + 46 + i * 64, 564, 1, 1, function () { return 'blue'; }, i < 2 ? { on: 1, wait: L(1, '@pay') + i * 300 } : { on: 3, wait: L(3, i < 4 ? '@send' : '@then') + (i % 2) * 400 }, 44, 60); }).join('') + z.txt(X + 420, 572, '. . .', { on: 3, wait: '@again' }, B);
    s += z.tag('When does the loop stop?', 860, 520, { on: 4, now: [4, '5@many'], wait: '@guess' }) + part('<text x="860" y="596" text-anchor="middle" style="font-size:44px;font-weight:650;fill:' + NAVY + '">?</text>', KP({ on: 4, wait: '@guess' }));
    return { s: s };
  };

  S[13] = function () {
    var s = z.win(X, 112, 420, 250, 'LangGraph alone', 'code', { on: 0, now: ['1@default'] }) + part('<text x="' + (X + 210) + '" y="262" text-anchor="middle" style="font-size:64px;font-weight:650;fill:#8E4636">10,007</text>' + text(X + 210, 314, 'steps, then it stops', { a: 'middle' }), KP({ on: 1, wait: '@ten' }));
    s += z.code(560, 112, 624, 'Your limits: mas/state.py', [['MAX_VISITS = ' + k.tok.n('2'), 3, ['3@two'], '@one'], ['MAX_MODEL_CALLS = ' + k.tok.n('16'), 4, ['4@sixteen'], '@whole'], ['RECURSION_LIMIT = ' + k.tok.n('40'), 2, [], '@limits']], { on: 0, now: ['2@limits', '2@code'] }, 52);
    s += z.sheet(X, 404, W, 212, { on: 0 }) + z.txt(X + 26, 462, 'Tickets for one worker', { on: 0 }) + cells(460, 454, 2, function () { return 'blue'; }, { on: 3, wait: '@two', step: 200 }, 38, 44) + z.txt(1070, 462, '2', { on: 3, wait: '@two' }, B) + z.txt(X + 26, 522, 'Model calls for a question', { on: 0 }) + cells(460, 514, 16, function () { return 'blue'; }, { on: 4, wait: '@sixteen', step: 50 }, 32, 37) + z.txt(1070, 522, '16', { on: 4, wait: '@sixteen' }, B) + z.txt(X + 26, 582, 'LangGraph alone', { on: 0 }) + part('<rect x="440" y="560" width="606" height="30" rx="7" fill="#DDBBB0"/><path d="M1018,556 l-10,38 M1030,556 l-10,38" stroke="#fff" stroke-width="5"/>' + text(1070, 582, '10,007', B), KP({ on: 1, wait: '@seven' }));
    return { s: s };
  };

  S[14] = function () {
    var s = z.sheet(X, 112, W, 170, { on: 0, now: ['1@eight'] }) + z.txt(X + 26, 158, 'Ten runs of: Pay my gas bill', { on: 0 }, B) + k.cells(X + 48, 212, 10, 10, function () { return 'off'; }, { on: 0, step: 0 }, 44, 60) + k.cells(X + 48, 212, 8, 8, function () { return 'ok'; }, { on: 1, wait: '@eight', step: 80 }, 44, 60) + k.cells(X + 48 + 480, 212, 2, 2, function () { return 'blue'; }, { on: 2, wait: '@limits', step: 160 }, 44, 60) + z.txt(X + 26, 268, 'said: no such bill', { on: 1, wait: '@said' }, { s: OK }) + z.txt(X + 506, 268, 'ended by your limits', { on: 2, now: [], wait: '@ended' });
    s += z.ltag('A limit cannot see a wrong bill', 800, 206, { on: 3, now: ['3@wrong'], wait: '@limit' });
    s += z.win(X, 322, 520, 294, 'Yes or no?', 'chat', { on: 0, now: ['4@power'] }) + z.txt(X + 26, 422, 'Nina asked for', { on: 0 }) + z.txt(X + 290, 422, 'gas', { on: 0 }, B) + part('<rect class="hl" x="' + (X + 14) + '" y="446" width="492" height="50" rx="8"/>' + text(X + 26, 480, 'Billing wants to pay'), KP({ on: 4, now: ['5@name'], wait: '@asked' })) + z.txt(X + 290, 480, 'City Power', { on: 4, wait: '@power' }, { s: NO }) + part('<rect x="' + (X + 26) + '" y="528" width="150" height="56" rx="10" fill="#fff" stroke="#8DA3C4" stroke-width="1.8"/>' + text(X + 101, 564, 'Yes', { a: 'middle' }) + '<rect x="' + (X + 200) + '" y="528" width="150" height="56" rx="10" fill="#F6E9E4" stroke="' + RED + '" stroke-width="1.8"/>' + text(X + 275, 564, 'No', { a: 'middle', s: B.s }), KP({ on: 0 }));
    s += z.sheet(660, 322, 524, 170, { on: 0, now: ['4@three'] }) + z.txt(686, 366, '15 earlier runs', { on: 0 }, B) + k.cells(700, 408, 15, 15, function () { return 'off'; }, { on: 0, step: 0 }, 26, 32) + k.cells(700, 408, 3, 3, function () { return 'bad'; }, { on: 4, wait: '@three', step: 160 }, 26, 32) + z.txt(686, 462, 'the wrong bill in 3 of 15', { on: 4, wait: '@fifteen' }, { s: NO }) + z.ltag('Read the name, then say yes', 660, 556, { on: 5, now: ['5@read', '5@yes'], wait: '@read' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', Y = 112;
    s += z.win(X, Y, 440, 250, 'The app', 'serve', { on: 0, now: ['1@run'], off: '2@restarts' }) + z.gate(X + 146, Y + 72, 150, 140, 'Stop', 'waits', { on: 0, now: ['1@waits', '1@yes'], off: '2@restarts' });
    s += part('<rect x="' + X + '" y="' + Y + '" width="440" height="250" rx="14" fill="none" stroke="' + RED + '" stroke-width="2" stroke-dasharray="9 8"/>' + text(X + 220, Y + 116, 'The app stopped', { a: 'middle', s: NO }) + text(X + 220, Y + 154, 'its memory is empty', { a: 'middle' }), KP({ on: 2, now: ['2@restarts'], wait: L(2, '@restarts') + 500 }));
    s += z.win(744, Y, 440, 250, 'The app, started again', 'serve', { on: 2, now: ['7@process'], wait: L(2, '@restarts') + 200 }) + z.gate(744 + 146, Y + 72, 150, 140, 'Stop', 'waits', { on: 7, now: ['7@stop'], wait: '@finds' }) + z.tag('Is it lost?', 640, 237, { on: 3, now: [3], off: 4, wait: '@payment' });
    s += z.paper(X, 440, W, 176, 'Saved state on the disk', GREEN, { on: 0, now: ['4@saves', '4@state'] }) + z.txt(X + 26, 538, 'Payment', { on: 0 }) + z.txt(X + 170, 538, 'BILL-1002, water, $41.75', { on: 0 }, B) + z.txt(X + 26, 584, 'Next step', { on: 0 }) + z.txt(X + 170, 584, 'the stop', { on: 0 }, B) + z.txt(X + 590, 538, 'Thread id', { on: 6, wait: '@thread' }) + part(k.mono(X + 730, 538, 't-water'), { cls: 'keep', on: 6, now: ['6@name'], wait: '@id' });
    s += z.ltag('Checkpointer', X + 590, 580, { on: 5, now: ['5@checkpointer'], wait: '@checkpointer' });
    s += z.ar('M250,374 V416', [250, 428], { on: 0 }, GREEN, { a: 90 }) + z.txt(272, 408, 'saved after each step', { on: 4, wait: '@after' }) + z.ar('M1030,428 V386', [1030, 374], { on: 7, wait: '@same' }, GREEN, { a: -90 }) + z.txt(1010, 408, 'same thread id', { on: 7, wait: '@same' }, { a: 'end' });
    return { s: s };
  };

  S[16] = function () {
    var s = z.sheet(X, 112, W, 190, { on: 0, now: ['1@tested'] }) + z.txt(X + 26, 172, 'Payment still waits', { on: 0 }, B) + cells(420, 164, 10, function () { return 'ok'; }, { on: 2, wait: '@ten', step: 90 }, 44, 60) + z.txt(1030, 172, '10 of 10', { on: 2, wait: L(2, '@ten') + 800 }, { s: OK }) + z.txt(X + 26, 256, 'Payments after the yes', { on: 0 }, B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return part('<rect x="' + (398 + i * 60) + '" y="226" width="44" height="44" rx="9" fill="#DCE5F4" stroke="' + BLUE + '" stroke-width="1.5"/>' + text(420 + i * 60, 256, '1', { a: 'middle', s: B.s }), KP({ on: 3, wait: L(3, '@one') + i * 70 })); }).join('') + z.txt(1030, 256, 'one each', { on: 3, wait: '@one' }, { s: OK });
    s += z.tile(X, 360, 290, 150, 'model', 'Before', ['billing finds the bill', 'does not run again'], { on: 0 }) + z.ar('M398,435 H476', [488, 435], { on: 0 }) + z.gate(500, 352, 280, 166, 'Approval', 'a step of its own', { on: 0, now: ['4@approval', '5@step'] }) + z.ar('M792,435 H882', [894, 435], { on: 0 }) + z.tile(906, 360, 278, 150, 'serve', 'After the yes', ['the payment runs'], { on: 0 });
    s += z.ar('M730,530 V560 H550 V542', [550, 530], { on: 5, wait: '@again' }, RED, { a: -90 }) + z.tag('Runs again from its first line', 640, 596, { on: 5, now: ['5@first'], wait: '@again' }) + z.rtag('Nothing else in it', 1184, 596, { on: 6, now: ['6@nothing'], wait: '@nothing' });
    return { s: s };
  };

  S[17] = function () {
    var s = z.msg(X, 112, ['How much is the late fee?'], { on: 0, now: ['2@late'] }, { fill: '#DCE5F4' }), x0 = 460, g = 88;
    s += [['Help alone', 'one agent', 184, '3@help'], ['The team', 'coordinator and help', 344, '4@team']].map(function (q) { return z.sheet(X, q[2], W, 136, { on: 0, now: [q[3]] }) + z.txt(X + 26, q[2] + 60, q[0], { on: 0 }, B) + z.txt(X + 26, q[2] + 96, q[1], { on: 0 }); }).join('');
    s += cells(x0, 240, 4, function () { return 'blue'; }, { on: 3, wait: '@four', step: 150 }, 52, g) + z.txt(1080, 260, '4 calls', { on: 3, wait: '@calls' }, B) + z.txt(x0 - 26, 304, 'help', { on: 3, wait: '@four' });
    s += cells(x0, 400, 6, function (i) { return i < 4 ? 'blue' : 'off'; }, { on: 4, wait: '@four', step: 100 }, 52, g) + z.txt(x0 - 26, 464, 'help', { on: 4, wait: '@four' }) + [4, 5].map(function (i) { return part('<rect x="' + (x0 + i * g - 26) + '" y="374" width="52" height="52" rx="10" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.6"/>', KP({ on: 4, wait: L(4, '@two') + (i - 4) * 200 })) + z.txt(x0 + i * g, 464, i < 5 ? 'choose' : 'write', { on: 5, wait: i < 5 ? '@choose' : '@write' }, { a: 'middle' }); }).join('') + z.txt(1080, 420, '6 calls', { on: 4, wait: '@more' }, B);
    s += z.ltag('One team for every question?', 700, 135, { on: 1, now: [1], wait: '@question' }) + z.ltag('Two more calls, the same answer', X, 560, { on: 6, now: ['6@nothing'], wait: '@two' }) + z.note(X, 616, 'Help alone: 10 runs. The team: 8 of 10 runs.', { on: 4, wait: '@more' });
    return { s: s };
  };

  S[18] = function () {
    var s = '', w = 346, x = function (i) { return X + i * 371; };
    s += [['serve', 'Different permissions', ['one can pay,', 'one can only read'], 2, '@permissions'], ['chat', 'Different teams', ['each team owns', 'its own agent'], 2, '@teams'], ['code', 'Too many tools', ['fewer tools', 'for each agent'], 3, '@tools']].map(function (q, i) { return z.tile(x(i), 112, w, 152, q[0], q[1], [], { on: 0, now: [q[3] + q[4]].concat(i ? [] : ['1@split']) }) + z.txt(x(i) + 20, 196, q[2], { on: q[3], wait: q[4] }); }).join('');
    s += z.win(X, 316, 620, 300, 'An agent in your code', 'model', { on: 0, now: ['4@agent'] }) + z.net(X + 150, 490, .95, 'e18', { on: 0 }, 0);
    s += ['Read the docs', 'Find a bill'].map(function (t, i) { return part('<rect class="sheet" x="420" y="' + (392 + i * 70) + '" width="270" height="54" rx="10"/>' + text(442, 427 + i * 70, t), KP({ on: 0 })); }).join('') + part('<rect class="hl" x="413" y="525" width="284" height="68" rx="14"/><rect class="sheet" x="420" y="532" width="270" height="54" rx="10"/>' + text(442, 567, 'Pay a bill'), KP({ on: 0, now: ['4@tool'], off: '5@take' })) + part('<rect x="420" y="532" width="270" height="54" rx="10" fill="none" stroke="' + RED + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(442, 567, 'taken away', { s: NO }), KP({ on: 5, wait: L(5, '@take') + 500 }));
    s += z.ltag('A tool that it never needs', 760, 440, { on: 4, now: ['4@never'], wait: '@never' }) + z.ltag('Take the tool away', 760, 520, { on: 5, now: [5], wait: '@take' });
    return { s: s };
  };

  S[19] = function () {
    var s = z.person('Nina', 160, 380, 1.5, { on: 0 }, { pose: 'phone' });
    s += z.team({ gn: [], c: {}, cn: ['4@ticket'], h: {}, hn: [], b: {}, bn: ['1@pay', '2@payment'], s: {}, sn: ['2@yes'] }, ': one agent can pay');
    var g = function (t, x, y, b, w) { return z.ltag(t, x, y, { on: b, now: [b + w], wait: w }); };
    s += g('One owner for each key', 256, 550, 3, '@owner') + g('Narrow tickets', 594, 550, 4, '@narrow') + g('Limits in code', 836, 550, 5, '@limits') + g('Saved state', 256, 606, 6, '@save') + g('Trust the payments table', 594, 606, 7, '@table');
    return { s: s };
  };

  S[20] = function () {
    var s = z.atDesk('Nina', 270, 440, 2.5, { on: 0, now: ['1@lab'] }) + z.tag('Your turn', 270, 606, { on: 0, now: ['1@lab'] }), P = [['1', 'Stop the app', 'while a payment waits', '@stop'], ['2', 'Start it again', 'with the same thread id', '@start'], ['3', 'Say yes', 'then look for one payment', '@yes']];
    s += P.map(function (q, i) { var y = 122 + i * 168; return z.sheet(560, y, 624, 140, { on: 2, now: ['2' + q[3]], wait: q[3] }) + part('<circle cx="620" cy="' + (y + 70) + '" r="28" fill="#DCE5F4" stroke="' + BLUE + '" stroke-width="1.8"/>' + text(620, y + 78, q[0], { a: 'middle', s: B.s }), KP({ on: 2, wait: q[3] })) + z.txt(676, y + 62, q[1], { on: 2, wait: q[3] }, B) + z.txt(676, y + 98, q[2], { on: 2, wait: q[3] }) + (i < 2 ? '' : ''); }).join('');
    return { s: s };
  };
})();
KIT.z.late({"5": ["Work ticket"], "6": ["House rule"], "8": ["Shared state"], "9": ["Billing", "The answer"], "10": ["Payment tool", "Payments table"], "13": ["Your limits: mas/state.py"], "15": ["The app, started again"], "18": ["Different teams", "Too many tools"]});

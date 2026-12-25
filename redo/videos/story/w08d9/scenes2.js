/* Steps 11 to 19: the stop, again from the first line, the clerk, the tries, the drafts, the limit, what is hidden, the trace, the end. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, C = t.C, RO = k.CAST.Rosa, G2 = '#E1ECE2', RD = 'font-weight:650;fill:#8E4636';
  var CODE = ['def approve_node(state):', '    calls = ...', '    answer = interrupt(calls)', '    return {"approved":', '            answer == "yes"}'];

  S[11] = function () {
    var s = '', X = 96, V = 560, Z = 720, U = 464, N = [['route', C.blue], ['agent', NAVY], ['approve', C.red], ['tools', C.teal]];
    s += N.map(function (q, i) { var x = X + i * 306; return t.nd(x, 124, q[0], { on: 0, now: i === 1 ? ['1@agent'] : i === 2 ? ['2@approve', '3@node', '6@approve'] : [] }, q[1]) + (i ? t.ar('M' + (x - 126) + ',155 H' + (x - 20), [x - 8, 155], { on: 0 }) : ''); }).join('') + t.tag('It wants to pay', X + 391, 226, { on: 1, now: ['1@pay'], wait: '@wants' }) + t.tag('It stops here', X + 697, 226, { on: 2, now: ['2@stops', '3@waits'], wait: '@stops' });
    s += t.code(X, 278, V, 'The approve node', CODE.map(function (c, i) { return [c, 2, i === 2 ? ['2@call'] : [], L(2, '@approve') + i * 100]; }), { on: 2, wait: '@approve' });
    s += t.card(Z, 278, U, ['The server restarts', 'the thread still waits'], { on: 3, now: ['3@server', '3@thread'], wait: '@restarts' }, C.red);
    s += t.person(RO, Z + 50, 510, 1.1, { on: 5, now: ['5@rosa'], wait: '@rosa' }, { pose: 'phone' }, 'Rosa') + t.msg(Z + 120, 430, ['approve? [y/N]', 'y'], { on: 5, now: ['5@yes'], wait: '@yes' }, { fill: '#DCE5F4' }) + t.tag('Where does it continue?', Z + 262, 610, { on: 6, now: [6], wait: '@where' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 96, V = 520, Z = 664, bad = ['def approve_node(state):', '    pay(bill)', '    answer = interrupt(calls)', '    return ...'], good = ['def approve_node(state):', '    calls = ...', '    answer = interrupt(calls)', '    return ...'];
    s += t.code(X, 104, V, 'Payment before the stop', bad.map(function (c, i) { return [c, 0, i === 0 ? ['1@first'] : i === 1 ? ['3@pays'] : i === 2 ? ['2@place', '3@stop'] : [], 0]; }), { on: 0, now: [] }) + t.tag('Again here', X + 440, 190, { on: 1, now: ['1@first', '1@again'], wait: '@again' });
    s += t.txt(X, 394, 'Before the restart', { on: 3, wait: '@pays' }) + t.card(X, 412, 250, ['$84.20 paid'], { on: 3, now: ['3@two'], wait: '@pays' }, C.red) + t.txt(X + 270, 394, 'After the yes', { on: 3, wait: '@two' }) + t.card(X + 270, 412, 250, ['$84.20 paid'], { on: 3, now: ['3@two'], wait: '@two' }, C.red) + t.tag('Paid two times', X + V / 2, 512, { on: 3, now: ['3@times'], wait: '@times' });
    s += t.code(Z, 104, V, 'Payment after the stop', good.map(function (c, i) { return [c, 4, i === 1 ? ['4@reads'] : i === 2 ? ['4@asks'] : [], L(4, '@approve') + i * 100]; }), { on: 4, now: [], wait: '@approve' });
    s += t.nd(Z, 412, 'approve', { on: 4, now: ['4@node'], wait: '@node' }, C.red) + t.ar('M' + (Z + 182) + ',443 H' + (Z + 330), [Z + 342, 443], { on: 5, wait: '@later' }) + t.nd(Z + 350, 412, 'tools', { on: 5, now: ['5@tools'], wait: '@tools' }, C.teal) + t.txt(Z + 85, 510, 'only asks', { on: 4, wait: '@asks' }, { a: 'middle' }) + t.txt(Z + 435, 510, 'pays one time', { on: 5, now: [], wait: '@payment' }, { a: 'middle' });
    s += t.srow(X - 12, 594, V + 24, 'bad', 'The place in the node is not saved', { on: 2, now: [2], wait: '@remember' }) + t.srow(Z - 12, 594, V + 24, 'ok', 'It can start again with no harm', { on: 5, now: ['5@later'], wait: '@later' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 830, V = 354;
    s += t.office() + t.copier({ on: 0, now: [] }, { sheet: 1 }) + t.desk(0, { on: 0, now: ['5@next'] }) + t.desk(1, { on: 0, now: ['1@clerk', '2@clerk', '3@clerk', '4@desk'] }) + t.desk(2, { on: 0, now: ['3@boss', '5@boss'] }) + t.rosa({ on: 0, now: [] });
    s += t.file(1, { on: 0, off: 4, now: ['2@file'] }) + t.file(2, { on: 4, off: 5, now: ['4@file'], wait: '@asks' }) + t.file(0, { on: 5, now: [], wait: '@pays' });
    s += t.tag('Desk that pays', 190, 624, { on: 5, now: ['5@pays'], wait: '@next' }) + t.tag('Clerk', 432, 624, { on: 0, now: ['1@clerk', '2@clerk', '3@clerk', '4@desk'] }) + t.tag('Boss', 660, 624, { on: 0, now: ['3@boss', '5@boss'] });
    s += t.card(X, 118, V, ['A real clerk', 'knows what is done'], { on: 1, now: ['1@knows'], wait: '@knows' }, GREEN) + t.card(X, 236, V, ['The clerk who forgets', 'starts from the top'], { on: 2, now: ['2@forgets', '2@top'], wait: '@forgets' }, C.red) + t.txt(X, 374, 'Pays first: paid two times', { on: 3, wait: '@pays' }, { s: RD });
    s += t.card(X, 412, V, ['This desk only reads', 'and asks for the signature'], { on: 4, now: ['4@reads', '4@signature'], wait: '@reads' }, C.blue) + t.card(X, 530, V, ['After the signature', 'the next desk pays'], { on: 5, now: ['5@pays'], wait: '@signs' }, C.teal);
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 96, V = 1088, row = function (y, a, b, c, n, w) { return t.txt(X + 26, y + 26, a, { on: 0 }, B) + t.cells(X + 170, y, 20, 0, c, { on: 0, now: [] }) + t.cells(X + 170, y, 20, 20, c, { on: n, now: [n], wait: w }) + t.txt(X + 950, y + 26, '20 of 20', { on: n, wait: w }, B) + t.txt(X + 170, y + 68, b, { on: n, wait: n === 2 ? '@exactly' : '@none' }); };
    s += t.paper(X, 104, V, 310, 'Each try restarts the program at the stop', C.teal, { on: 0, now: ['1@tested'] }) + row(196, 'Yes', 'exactly one payment of $84.20', GREEN, 2, '@twenty') + row(306, 'No', 'no payment', C.blue, 3, '@twenty');
    s += t.msg(X, 470, ['Yes, pay it'], { on: 4, now: ['4@yes'], wait: '@yes' }, { fill: '#DCE5F4' }) + t.srow(X + 150, 502, 320, 'bad', 'not the approval', { on: 4, now: ['4@not'], wait: '@not' }) + t.card(X, 552, 150, ['interrupt()'], { on: 5, now: ['5@stop'], wait: '@stop' }, C.red) + t.srow(X + 204, 592, 266, 'ok', 'the approval', { on: 5, now: ['5@code'], wait: '@code' });
    s += t.card(664, 494, 520, ['Change nothing', 'before the stop'], { on: 6, now: [6], wait: '@change' }, NAVY);
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 96, V = 520, Z = 664, ln = function (x, y, w) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="11" rx="5.5" fill="#A9B7CE"/>'; };
    s += t.win(X, 104, V, 340, 'Bill agent', 'chat', { on: 0, now: ['1@words'] }) + part(k.msg(X + 20, 176, ['draft> The late fee is ...'], { fill: '#EEF0F4' }).s, KP({ on: 1, off: 3, wait: '@words' })) + part(k.msg(X + 20, 176, ["I don't know based on the", 'Acme BillPay docs.'], { fill: G2 }).s, KP({ on: 3, wait: L(3, '@replace') })) + t.tag('The draft is gone', X + V / 2, 330, { on: 3, now: ['3@replace'], wait: '@replace' });
    s += t.tag('She reads a draft', X + V / 2, 330, { on: 1, off: 3, now: ['1@rosa', '2@risk'], wait: '@while' }) + t.person(RO, X + 60, 396, .95, { on: 0, now: ['1@rosa'] }, { pose: 'phone' }, 0);
    s += t.txt(X, 496, '22 drafts', { on: 4, wait: '@run' }, B) + t.cells(X, 514, 22, 7, C.red, { on: 4, now: ['4@seven'], wait: '@replaced' }, 5, 18) + t.txt(X, 580, 'The check replaced 7', { on: 4, now: [], wait: '@seven' }, { s: RD });
    s += t.win(Z, 104, V, 340, 'A better way', 'chat', { on: 5, now: ['5@better'], wait: '@better' }) + ['[route]', '[agent]', '[check]'].map(function (q, i) { return t.srow(Z + 8, 214 + i * 48, 240, 'ok', q, { on: 5, now: ['5@name'], wait: L(5, '@progress') + i * 350 }); }).join('') + part(k.msg(Z + 20, 344, ['The late fee is $30', '[late-fees.md#1].'], { fill: G2 }).s, KP({ on: 6, wait: '@text' })) + t.tag('Progress first', Z + 390, 254, { on: 5, now: ['5@progress'], wait: '@progress' }) + t.tag('Then the text', Z + 390, 384, { on: 6, now: ['6@text'], wait: '@text' });
    s += t.nd(Z, 500, 'agent', { on: 5, wait: '@better' }) + t.ar('M842,531 H880', [892, 531], { on: 5, wait: '@better' }) + t.nd(900, 500, 'check', { on: 5, now: ['6@check'], wait: '@better' }, C.olive, 130) + t.ar('M1038,531 H1072', [1084, 531], { on: 6, wait: '@send' }) + t.txt(1096, 540, 'Rosa', { on: 6, wait: '@send' }, B);
    return { s: s };
  };

  S[16] = function () {
    var s = '', X = 96, z = 42;
    s += t.nd(X, 124, 'agent', { on: 0, now: ['1@run'] }, NAVY) + t.nd(X + 300, 124, 'tools', { on: 0, now: ['1@run'] }, C.teal) + t.ar('M278,142 H376', [388, 142], { on: 0 }) + t.ar('M388,170 H290', [278, 170], { on: 0 }, NAVY, { a: 180 }) + t.tag('No end', X + 235, 224, { on: 1, now: ['1@end'], wait: '@not' });
    s += t.card(664, 108, 520, ['Default of LangGraph: 10,007 steps', 'too many for a chat'], { on: 2, now: ['2@default', '2@ten'], wait: '@default' }, C.red);
    s += t.paper(X, 270, 1088, 210, 'The limit of the lab: 14 steps', C.teal, { on: 3, now: ['3@lab'], wait: '@lab' }) + t.cells(X + 26, 356, 14, 0, NAVY, { on: 3, now: [], wait: '@fourteen' }, 14, 56) + t.cells(X + 26, 356, 9, 9, NAVY, { on: 3, now: ['3@nine'], wait: '@took' }, 14, 56) + t.txt(X + 26, 454, 'A question with two parts: 9 steps', { on: 3, wait: '@question' }) + t.txt(X + 1062, 454, '5 left', { on: 3, wait: '@nine' }, { a: 'end' });
    s += [['Show progress', 'the name of each step', '@show', C.blue], ['Send checked text', 'after the check node', '@send', C.olive], ['Set your own limit', 'on each run', '@set', NAVY]].map(function (q, i) { return t.card(X + i * 374, 524, 340, [q[0], q[1]], { on: 4, now: ['4' + q[2]], wait: q[2] }, q[3]); }).join('');
    return { s: s };
  };

  S[17] = function () {
    var s = '', X = 96, V = 500, Z = 664, U = 520;
    s += t.srow(X - 12, 146, 370, 'ok', 'A chat that survives', { on: 1, now: ['1@chat'], wait: '@chat' }) + t.srow(X - 12, 196, 370, 'ok', 'A payment that waits', { on: 1, now: ['1@payment'], wait: '@payment' });
    s += t.paper(Z, 104, U, 210, 'Hidden: the history grows', C.plum, { on: 2, now: ['2@hides', '3@history'], wait: '@hides' }) + [1, 2, 3, 4].map(function (n, i) { return t.txt(Z + 26, 200 + i * 30, 'Turn ' + n, { on: 3, wait: L(3, '@history') + i * 250 }) + t.bar(Z + 120, 184 + i * 30, 90 * n, 20, C.plum, { on: 3, wait: L(3, '@history') + i * 250 }); }).join('');
    s += t.person(RO, X + 420, 190, .9, { on: 0, now: ['1@rosa'] }, { pose: 'phone' }, 0);
    s += t.paper(X, 344, 1088, 290, 'Hidden: a mistake of ours', C.red, { on: 4, now: ['4@mistake'], wait: '@mistake' });
    s += t.txt(X + 26, 440, 'agent: qwen3.5:9b', { on: 5, now: [], wait: '@agent' }, B) + t.txt(X + 26, 482, 'check: qwen3.5:4b', { on: 5, wait: '@check' }) + t.note(X + 26, 520, 'the default', { on: 5, wait: '@default' });
    s += t.txt(X + 330, 440, 'check with 4b', { on: 6, wait: '@smaller' }) + t.cells(X + 516, 418, 22, 18, C.red, { on: 6, now: ['6@eighteen'], wait: '@replaced' }, 4, 16) + t.txt(X + 1062, 440, '18 of 22', { on: 6, wait: '@eighteen' }, { a: 'end', s: 'font-weight:650' }) + t.txt(X + 330, 500, 'check with 9b', { on: 7, wait: '@same' }) + t.cells(X + 516, 478, 22, 7, C.red, { on: 7, now: ['7@seven'], wait: '@replaced' }, 4, 16) + t.txt(X + 1062, 500, '7 of 22', { on: 7, wait: '@seven' }, { a: 'end', s: 'font-weight:650' }) + t.note(X + 516, 540, 'red = a draft that the check replaced', { on: 6, wait: '@drafts' });
    s += t.srow(X, 594, 1088, 'ok', 'Now one model for both', { on: 8, now: [8], wait: '@one' });
    return { s: s };
  };

  S[18] = function () {
    var s = '', X = 96, V = 700, Z = 840, U = 344, R = ['{"thread": "t7", "route": {...}}', '{"thread": "t7", "agent": {...}}', '{"thread": "t7", "tools": {...}}', '{"thread": "t7", "agent": {...}}', '{"thread": "t7", "check": {...}}'];
    s += t.tag('How do you find the fault?', X + V / 2, 130, { on: 0, now: [1] }) + t.code(X, 176, V, 'lg/trace.jsonl', R.map(function (c, i) { return [c, 2, i === 4 ? ['3@returned', '4@trace'] : [], L(2, '@trace') + 100 + i * 100]; }), { on: 0, now: ['2@trace'] }) + t.note(X, 488, 'Shortened: one line for each node', { on: 2, wait: '@trace' });
    s += t.card(Z, 214, U, ['One line', 'one node'], { on: 3, now: ['3@node'], wait: '@file' }, C.blue) + t.card(Z, 340, U, ['In the line', 'what the node returned'], { on: 3, now: ['3@returned'], wait: '@returned' }, C.teal);
    s += t.card(X, 540, 520, ['The framework', 'does work for you'], { on: 4, now: ['4@framework'], wait: '@framework' }, C.grey) + t.card(664, 540, 520, ['The trace', 'shows what it did'], { on: 4, now: ['4@trace'], wait: '@read' }, NAVY);
    return { s: s };
  };

  S[19] = function () {
    var s = '', X = 96, Z = 560, V = 624, rows = [['A database', 'saves the threads', 3, '@database', C.teal], ['Before the stop', 'change nothing', 4, '@nothing', C.red], ['Progress first', 'then the checked text', 5, '@progress', C.olive], ['Your own limit', 'on each run', 6, '@limit', NAVY]];
    s += t.person(RO, 160, 330, 1.45, { on: 0, now: ['1@rosa'] }, { pose: 'phone', mood: 'happy' }, 'Rosa') + t.card(246, 150, 270, ['$84.20', 'BILL-1001'], { on: 0, now: ['1@payment'] }, C.teal) + t.ok(484, 180, { on: 2, wait: '@one' }) + t.tag('Paid one time', 381, 284, { on: 2, now: ['2@one'], wait: '@one' }) + t.tag('Saved after each step', 381, 338, { on: 1, now: ['1@saves'], wait: '@saves' });
    s += t.paper(Z, 104, V, 312, 'An agent that keeps its place', NAVY, { on: 3, wait: 0 }) + rows.map(function (q, i) { var y = 212 + i * 54; return part('<rect class="hl" x="' + (Z + 12) + '" y="' + (y - 32) + '" width="' + (V - 24) + '" height="46" rx="8"/><rect x="' + (Z + 28) + '" y="' + (y - 18) + '" width="20" height="20" rx="5" fill="' + q[4] + '"/>' + text(Z + 62, y, q[0], B) + text(Z + 290, y, q[1]), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); }).join('');
    s += t.code(X, 456, 1088, 'Now you: the lab on the page', [['uv run python -m lg.run --sqlite --thread t7', 7, ['7@lab'], L(7, '@lab')]], { on: 7, wait: '@lab' }) + [['1. Ask for a payment', '@ask'], ['2. Stop at the approval', '@stop'], ['3. Start it again', '@start']].map(function (q, i) { return t.ltag(q[0], X + 24 + i * 340, 610, { on: 8, now: ['8' + q[1]], wait: q[1] }); }).join('');
    return { s: s };
  };
})();

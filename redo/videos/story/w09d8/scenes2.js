/* Steps 10 to 18: the libraries, the check and the yes, the cash box, the cap, the builds and the task. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, NINA = k.CAST.Nina, L = k.L, TEAL = '#5E9698', PLUM = '#84749B', BLUE = '#8DA3C4', R = t.R;

  S[10] = function () {
    var s = '', X = 96;
    s += t.sheet(X, 112, 470, 250, { on: 0, now: ['1@autogen', '2@autogen', '4@autogen'] }) + t.txt(X + 26, 156, 'AutoGen', { on: 0 }, B) + t.txt(X + 26, 190, 'a library from Microsoft', { on: 1, wait: '@library' }) + t.txt(X + 26, 246, 'only maintenance', { on: 2, wait: '@maintenance' }, t.BADT) + t.txt(X + 26, 282, 'code archived: November 2026', { on: 2, wait: '@archived' }, t.BADT) + t.txt(X + 26, 334, 'Use it to read older code', { on: 4, wait: '@read' }, B);
    s += t.ar('M582,237 H684', [698, 237], { on: 3, wait: '@successor' }) + t.sheet(714, 112, 470, 250, { on: 3, now: ['3@agent', '4@one'], wait: '@microsoft' }) + t.txt(740, 156, 'Microsoft Agent Framework', { on: 3, wait: '@microsoft' }, B) + t.txt(740, 190, 'the successor', { on: 3, wait: '@successor' }) + t.txt(740, 334, 'Start new projects here', { on: 4, wait: '@new' }, t.GOODT) + t.ok(1184, 112, { on: 4, wait: '@new' });
    s += t.win(X, 420, 1088, 166, 'The rule that ends the chat', 'code', { on: 0, now: ['5@rule'] }) + t.mono(X + 28, 512, 'termination_condition=planner_done,', { on: 0 }) + t.mono(X + 28, 552, 'max_rounds=MAX_ROUNDS', { on: 0 }) + t.note(X + 620, 512, 'the planner wrote a proposal', { on: 5, wait: '@rule' }) + t.note(X + 620, 552, 'and never more than 4 turns', { on: 5, wait: '@ends' });
    return { s: s };
  };

  S[11] = function () {
    var s = '', Y = 214;
    s += t.agent(166, 200, 'Planner', { on: 0, now: ['1@planner', '3@agents'] }, .75) + t.ar('M232,196 H262', [276, 196], { on: 0 }) + t.paper(290, 112, 292, 190, 'Proposal', RED, { on: 0, now: ['1@pay'] }) + t.txt(314, 214, 'BILL-1001', { on: 0 }) + t.txt(314, 252, '$84.20, power bill', { on: 0 });
    s += t.dev('bank', 1080, 190, 1.05, { on: 0, now: ['2@money'] }) + t.txt(1080, 290, 'Pay tool', { on: 0 }, { a: 'middle', s: t.bold });
    s += t.line('M596,170 H1000', { on: 3, off: 4, wait: '@agents' }, '#C07F6E', 2.4).replace('stroke-width', 'stroke-dasharray="8 8" stroke-width') + t.no(800, 170, { on: 3, off: 4, wait: '@no' }) + t.tag('No agent has this tool', 800, 232, { on: 3, off: 4, now: ['3@tool'], wait: '@tool' });
    s += t.sheet(290, 380, 560, 124, { on: 2, off: '4@code', now: ['2@who'], wait: '@who' }) + t.txt(314, 430, 'Who lets the money move?', { on: 2, off: '4@code', wait: '@who' }, B) + t.txt(314, 472, 'Not the agents: they cannot pay', { on: 3, off: '4@code', wait: '@not' });
    s += t.win(290, 356, 560, 232, 'Your code', 'code', { on: 4, now: ['4@code'], wait: '@code' }) + t.ar('M436,314 V336', [436, 346], { on: 4, wait: '@code' }, NAVY, { a: 90 });
    [['The bill belongs to Nina', 5, '@belongs'], ['It is unpaid', 5, '@unpaid'], ['The amount is not more than she owes', 6, '@amount']].forEach(function (q, i) { var y = 454 + i * 48; s += t.row(290, y, 560, q[0], '', { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + part('<path d="M806,' + (y - 9) + ' l7,8 l13,-16" fill="none" stroke="#5E8B6A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: q[1], wait: L(q[1], q[2], 500) })); });
    s += t.ar('M864,472 H926', [940, 472], { on: 7, wait: '@nina' }) + t.person(NINA, 1000, 520, 1.45, { on: 0, now: ['7@nina'] }, {}, 'Nina') + t.msg(1062, 400, ['Yes'], { on: 7, now: ['7@yes'], wait: '@yes' }, { fill: '#DCE5F4' });
    s += t.ar('M700,342 V200 H986', [1000, 200], { on: 8, wait: '@pay' }, GREEN) + t.txt(724, 180, 'pays, after the yes', { on: 8, wait: '@pay' }, t.GOODT);
    return { s: s };
  };

  S[12] = function () {
    var X = 740, s = t.hall() + t.thing(R, 'MeetTable', -30, 20, 0, { on: 0, now: ['1@helpers', '2@helper'] }, { who: [t.H1, t.H2] }, 60);
    s += t.thing(R, 'ShopTable', 78, -22, 0, { on: 0, now: [] }, {}, 0) + t.thing(R, 'CashBox', 78, -22, 28, { on: 0, now: ['1@money'], off: '4@opens' }, {}, 0) + t.thing(R, 'CashBox', 78, -22, 28, { on: 4, now: ['4@cash'], wait: '@opens' }, { open: 1 }, 0) + t.who(R, 36, -48, NINA, { on: 0, now: ['3@nina', '4@she'] }, { flip: 0 });
    s += t.tag('Nina', 372, 614, { on: 0, now: ['3@nina', '4@she'] });
    s += t.card(X, 118, 444, ['The cash box is with Nina', 'no helper has the key'], { on: 1, now: ['1@money'], wait: '@money' }, BLUE);
    s += t.paper(X, 254, 210, 190, 'The note', RED, { on: 2, now: ['2@note'], wait: '@note' }) + t.txt(X + 24, 356, '40 lemons', { on: 2, wait: '@buy' }) + t.txt(X + 24, 396, '$20', { on: 2, wait: '@costs' }, B);
    s += t.paper(X + 234, 254, 210, 190, 'Her list', TEAL, { on: 3, now: ['3@list'], wait: '@list' }) + t.txt(X + 258, 356, '40 lemons', { on: 3, wait: '@list' }) + t.txt(X + 258, 396, 'up to $25', { on: 3, wait: '@list' }, B) + t.ok(X + 444, 254, { on: 3, wait: L(3, '@list', 500) }) + t.note(X, 478, 'Example numbers', { on: 2, wait: '@costs' });
    s += t.card(X, 506, 444, ['Note = proposal', 'Nina = the check and the yes'], { on: 4, now: ['4@she'], wait: '@only' }, PLUM);
    return { s: s };
  };

  S[13] = function () {
    var s = '', i;
    s += t.card(96, 112, 420, ['Step cap: 4', 'how often it can call its tools'], { on: 0, now: ['1@cap'] }, '#A06353') + t.agent(170, 376, 'Clerk', { on: 0, now: ['2@clerk'] }, .85) + t.dev('serve', 460, 360, .85, { on: 0, now: ['2@model'] }) + t.txt(460, 446, 'Fake model', { on: 0 }, { a: 'middle' });
    s += t.ar('M242,346 H372', [386, 346], { on: 2, wait: '@called' }) + t.ar('M386,380 H258', [244, 380], { on: 2, wait: L(2, '@called', 350) }, RED, { a: 180 });
    s += t.sheet(640, 112, 544, 340, { on: 0, now: ['2@tool'] }) + t.txt(666, 152, 'Calls of the clerk', { on: 0 }, B);
    for (i = 0; i < 4; i++) s += t.num(684, 206 + i * 56, i + 1, { on: 2, wait: L(2, '@search', i * 420) }, BLUE) + t.mono(722, 214 + i * 56, 'billpay_find_bills', { on: 2, wait: L(2, '@search', i * 420) });
    s += t.line('M640,424 H1184', { on: 4, wait: '@cap' }, '#A06353', 4) + t.tag('The cap', 1110, 396, { on: 4, now: ['4@cap'], wait: '@cap' }) + t.tag('Does it stop with an error?', 700, 540, { on: 4, now: ['4@error'], wait: '@stop' }) + t.txt(884, 548, 'or something else?', { on: 4, wait: '@error' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 96;
    s += t.txt(X, 134, 'At the cap', { on: 0 }, B) + t.txt(X + 160, 134, 'no error message', { on: 1, wait: '@no' }) + t.win(X, 158, 640, 164, 'What CrewAI writes to the agent', 'code', { on: 0, now: ['2@agent'] }) + t.mono(X + 26, 254, 'Now it\'s time you MUST give your', { on: 2, wait: '@makes' }) + t.mono(X + 26, 290, 'absolute best final answer.', { on: 2, wait: '@answer' }) + t.tag('This answer can be wrong', 960, 240, { on: 2, now: ['2@wrong'], wait: '@wrong' });
    s += t.agent(166, 420, 'Planner', { on: 3, now: ['3@planner'], wait: '@planner' }, .72) + t.ar('M226,416 H292', [306, 416], { on: 3, wait: '@proposed' }) + t.card(322, 370, 240, ['Proposal', 'bill: NONE'], { on: 3, now: ['3@bill'], wait: '@bill' }, RED);
    s += t.ar('M576,416 H640', [654, 416], { on: 4, wait: '@check' }) + t.card(670, 370, 240, ['Your code', 'checks the bill'], { on: 0, now: ['4@check'] }, NAVY) + t.no(910, 370, { on: 4, wait: '@blocked' }) + t.person(NINA, 1090, 440, 1.35, { on: 0, now: ['4@nina'] }, {}, 'Nina');
    s += t.sheet(X, 540, 800, 58, { on: 4, now: ['4@blocked'], wait: '@blocked' }, 'fill:#F4F1EC') + t.mono(X + 20, 576, 'blocked by the checker: NONE is not an unpaid bill', { on: 4, wait: '@blocked' }) + t.tag('Check every result', 1076, 569, { on: 5, now: ['5@result'], wait: '@check' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 96, W = 1088, R3 = [['Your own loop', '1 agent', 3, '@loop', '@three', ['find', 'schedule', 'reply'], 4], ['CrewAI crew', '2 agents', 5, '@crew', '@three', 0, 5], ['Group chat', '2 agents', 6, '@group', '@three', 0, 6]];
    s += t.sheet(X, 112, W, 390, { on: 0, now: [] }) + t.txt(X + 26, 154, 'Build', { on: 0 }, B) + t.txt(X + 300, 154, 'Team', { on: 0 }, B) + t.txt(X + 500, 154, 'Model calls', { on: 0 }, B) + t.line('M' + X + ',178 H' + (X + W), { on: 0 }, '#E3E0D9');
    R3.forEach(function (q, i) { var y = 240 + i * 96, j; s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 42) + '" width="' + (W - 20) + '" height="80" rx="10"/>' + text(X + 26, y + 6, q[0]), KP({ on: i ? 0 : 0, now: [q[2] + q[3]] })) + t.txt(X + 300, y + 6, q[1], { on: 0 }); for (j = 0; j < 3; j++) s += part('<rect x="' + (X + 500 + j * 134) + '" y="' + (y - 26) + '" width="122" height="52" rx="9" fill="' + [BLUE, TEAL, PLUM][i] + '"/>' + (q[5] ? text(X + 561 + j * 134, y + 8, q[5][j], { a: 'middle' }).replace('<text', '<text style="fill:#fff"') : ''), KP({ on: q[2], wait: L(q[2], q[4], j * 220) })); s += t.txt(X + 930, y + 8, '3', { on: q[2], wait: q[4] }, B); });
    s += t.tag('The team saved nothing here', 270, 560, { on: 2, now: ['2@nothing'], wait: '@nothing' }) + t.note(X + W, 566, 'One test for each build. The model behaved', { on: 3, wait: '@three' }, 'end');
    return { s: s };
  };

  S[16] = function () {
    var s = '', X = 96, U = 330;
    s += t.txt(X, 134, 'Text sent to the model', { on: 0 }, B) + t.txt(X, 188, 'Group chat', { on: 0 }) + part('<rect x="' + (X + 160) + '" y="160" width="' + U + '" height="42" rx="6" fill="' + PLUM + '"/>', KP({ on: 0 })) + t.txt(X, 252, 'CrewAI crew', { on: 0 }) + part('<rect class="hl" x="' + (X + 155) + '" y="219" width="720" height="52" rx="8"/><rect x="' + (X + 160) + '" y="224" width="' + U + '" height="42" rx="6" fill="' + TEAL + '"/><rect x="' + (X + 160 + U) + '" y="224" width="380" height="42" rx="6" fill="#B5CFCD"/>', KP({ on: 1, now: ['1@text'], wait: '@twice' })) + t.txt(X + 890, 252, 'more than 2 times', { on: 1, wait: '@twice' }, B);
    s += t.txt(X + 178 + U, 252, 'wording of CrewAI', { on: 3, wait: '@wording' }) + t.note(X, 310, 'Measured offline, with a fake model server', { on: 2, wait: '@offline' });
    s += t.txt(X, 384, 'What must you control?', { on: 0 }, B);
    [['Roles and tasks', 'CrewAI', 5, '@roles', '@crewai', TEAL], ['Turns in a chat', 'Agent Framework', 6, '@turns', '@agent', PLUM], ['Steps as a graph', 'LangGraph', 7, '@steps', '@langgraph', BLUE]].forEach(function (q, i) { var x = X + i * 372; s += t.sheet(x, 410, 344, 170, { on: 0, now: [q[2] + q[3]] }) + t.txt(x + 24, 454, q[0], { on: 0 }) + t.ar('M' + (x + 36) + ',470 V502', [x + 36, 514], { on: q[2], wait: q[4] }, NAVY, { a: 90 }) + t.txt(x + 24, 552, q[1], { on: q[2], wait: q[4] }, { s: t.bold }); });
    return { s: s };
  };

  S[17] = function () {
    var s = '', X = 96, W = 520, Z = 664;
    s += t.sheet(X, 112, W, 474, { on: 0, now: ['4@one'] }) + t.txt(X + 26, 154, 'One agent with tools', { on: 0 }, B);
    [['Find', 206], ['Check', 270], ['Pay', 334]].forEach(function (q, i) { s += part('<rect class="hl" x="' + (X + 26) + '" y="' + (q[1] - 26) + '" width="180" height="50" rx="9"/><rect x="' + (X + 30) + '" y="' + (q[1] - 22) + '" width="172" height="42" rx="8" fill="#E4ECF5" stroke="#B9C5DA"/>' + text(X + 116, q[1] + 7, q[0], { a: 'middle' }), KP({ on: 0, now: ['1@step'] })); if (i) s += t.ar('M' + (X + 116) + ',' + (q[1] - 40) + ' V' + (q[1] - 34), [X + 116, q[1] - 24], { on: 0 }, NAVY, { a: 90 }); });
    s += t.txt(X + 232, 214, 'Each step needs', { on: 1, wait: '@needs' }) + t.txt(X + 232, 246, 'the step before', { on: 1, wait: '@before' }) + t.txt(X + 26, 408, 'A second agent here:', { on: 2, wait: '@second' }, B) + t.txt(X + 26, 444, 'reads the text again, for a price', { on: 2, wait: '@again' }) + t.txt(X + 26, 480, 'makes a mistake harder to trace', { on: 3, wait: '@harder' }) + t.tag('Enough for the bill of Nina', X + 196, 542, { on: 4, now: ['4@enough'], wait: '@enough' });
    s += t.paper(Z, 112, W, 140, 'One study: agents in real use', BLUE, { on: 0, now: ['5@agents', '6@study'] }) + t.txt(Z + 26, 215, 'How many steps before a person steps in?', { on: 0, off: '6@sixty' }) + t.rect(Z + 26, 188, 460, 38, '#E1E5EC', { on: 6, wait: '@sixty' }) + t.rect(Z + 26, 188, 313, 38, NAVY, { on: 6, wait: '@sixty' }) + part('<text x="' + (Z + 44) + '" y="215" style="fill:#fff;font-weight:650">68 %: at most 10 steps</text>', KP({ on: 6, wait: '@ten' }));
    s += t.sheet(Z, 280, W, 306, { on: 0, now: ['7@team'] }) + t.txt(Z + 26, 322, 'A team', { on: 0 }, B) + [0, 1, 2].map(function (i) { var y = 366 + i * 56; return part('<rect class="hl" x="' + (Z + 26) + '" y="' + (y - 26) + '" width="164" height="50" rx="9"/><rect x="' + (Z + 30) + '" y="' + (y - 22) + '" width="156" height="42" rx="8" fill="#E9E5EF" stroke="#C5BCD3"/>' + text(Z + 108, y + 7, 'Part ' + (i + 1), { a: 'middle' }), KP({ on: 0, now: ['7@parts'] })) + t.ar('M' + (Z + 200) + ',' + y + ' H' + (Z + 258), [Z + 272, y], { on: 7, wait: '@checker' }); }).join('') + t.card(Z + 288, 358, 206, ['Checker', 'verifies', 'each part'], { on: 7, now: ['7@checker'], wait: '@checker' }, NAVY);
    s += t.tag('Without both: one agent', Z + 170, 546, { on: 8, now: [8] });
    return { s: s };
  };

  S[18] = function () {
    var s = '', X = 96, W = 640;
    s += t.sheet(X, 112, W, 166, { on: 0, now: ['1@framework'] }) + t.txt(X + 26, 154, 'What the framework gives', { on: 0 }, B) + [['Order', '@order', 96], ['Shared space', '@shared', 278], ['Stop rule', '@stop', 490]].map(function (q) { return t.tag(q[0], X + q[2], 218, { on: 2, now: ['2' + q[1]], wait: q[1] }); }).join('');
    s += t.card(X, 304, W, ['It does not protect the money', 'your code does'], { on: 3, now: ['3@money'], wait: '@protect' }, RED);
    [['Agents read and propose, your code pays', 4, '@read', BLUE], ['Check every result after the run', 5, '@check', TEAL], ['Dependent steps: one agent', 6, '@one', PLUM]].forEach(function (q, i) { var y = 456 + i * 62; s += t.num(X + 22, y - 8, i + 1, { on: q[1], wait: q[2] }, q[3]) + t.row(X + 34, y, W - 34, q[0], '', { on: q[1], now: [q[1] + q[2]], wait: q[2] }); });
    s += t.person(NINA, 987, 280, 1.6, { on: 0, now: ['3@protect'] }, {}, 'Nina') + t.win(790, 360, 394, 236, 'Lab on the page', 'code', { on: 0, now: ['7@lab'] }) + t.mono(818, 464, 'MAX_STEPS = 4', { on: 0, off: '8@cap' }) + t.mono(818, 464, 'MAX_STEPS = 1', { on: 8, wait: '@cap' }) + t.txt(818, 514, 'Then read the proposal', { on: 8, wait: '@read' }) + t.txt(818, 552, 'of the crew.', { on: 8, wait: '@crew' });
    return { s: s };
  };
})();

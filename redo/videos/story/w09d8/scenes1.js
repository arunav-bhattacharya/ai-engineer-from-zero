/* Steps 1 to 9: the bill of Nina, the framework, the board and the table, CrewAI, the group chat. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, NINA = k.CAST.Nina, L = k.L, TEAL = '#5E9698', PLUM = '#84749B', BLUE = '#8DA3C4';
  t.H1 = { top: '#8E9F66', topD: '#728251', hair: '#C9A26B', cut: 'short', skin: '#EBC7A6', skinD: '#D2A983', pants: '#465069', pantsD: '#394259' };
  t.H2 = { top: '#C48C7D', topD: '#A87265', hair: '#2F2A2E', cut: 'bob', skin: '#C99873', skinD: '#AE7F5C', pants: '#5A6884', pantsD: '#465069' };
  t.LEAD = { top: '#A394B8', topD: '#84749B', hair: '#8A8F9B', cut: 'bun', wears: 'blazer', skin: '#E3B999', skinD: '#C99B7C', pants: '#465069', pantsD: '#394259' };
  var R = t.R = { x: 392, y: 396, f: 1.62, n: 'PartyHall', U: 104, V: 62, o: {} };
  // a small card for one agent: its model mark and its name
  t.agent = function (x, y, name, o, z) { return t.net(x, y, z || .8, '', o, name); };
  // a chat line of an agent
  t.say = function (x, y, w, who, s, o, c) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="62" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="52" rx="10" fill="' + (c || '#EEF1F7') + '"/>' + text(x + 18, y + 34, who, B) + text(x + 114, y + 34, s), KP(o)); };

  S[1] = function () {
    var s = t.person(NINA, 150, 430, 2, { on: 0, now: ['1@nina'] }, {}, 'Nina') + t.win(262, 112, 400, 330, 'Bill app', 'chat', { on: 0, now: ['1@app'] }) + t.msg(0, 188, ['Pay my power bill in full', 'on its due date.'], { on: 0, now: ['1@pay'], wait: '@pay' }, { right: 644 });
    s += t.sheet(742, 112, 442, 474, { on: 0, now: ['2@team'] }) + t.txt(768, 152, 'The team', { on: 0 }, B) + t.agent(826, 240, 'Clerk', { on: 0, now: ['3@clerk'] }) + t.txt(916, 248, 'finds the bill', { on: 3, wait: '@finds' }) + t.agent(826, 462, 'Planner', { on: 0, now: ['4@planner'] }) + t.txt(916, 470, 'proposes the payment', { on: 4, wait: '@proposes' });
    s += t.ar('M826,358 V376', [826, 388], { on: 4, wait: '@planner' }, NAVY, { a: 90 }) + t.ar('M676,256 H714', [728, 256], { on: 2 }) + t.card(262, 480, 400, ['Power bill', '$84.20, unpaid'], { on: 3, now: ['3@bill'], wait: '@bill' }, BLUE);
    return { s: s };
  };

  S[2] = function () {
    var s = t.win(96, 112, 420, 230, 'Your framework', 'code', { on: 0, now: ['1@framework', '3@framework'] }) + t.agent(202, 230, 'Clerk', { on: 0, now: ['1@team'] }, .72) + t.agent(410, 230, 'Planner', { on: 0, now: ['1@team'] }, .72) + t.ar('M262,230 H338', [352, 230], { on: 0 });
    s += t.ar('M532,226 H604', [618, 226], { on: 2, wait: '@proposal' }) + t.paper(634, 122, 250, 210, 'Proposal', RED, { on: 2, now: ['2@proposal'], wait: '@proposal' }) + t.txt(660, 226, 'Wrong bill', { on: 2, wait: '@proposal' }) + t.txt(660, 266, 'Wrong amount?', { on: 2, wait: '@proposal' }) + t.no(884, 122, { on: 2, wait: '@wrong' });
    s += t.ar('M900,226 H950', [964, 226], { on: 2, wait: '@move' }, RED) + t.dev('bank', 1074, 220, 1.05, { on: 0, now: ['2@money'] }) + t.txt(1074, 318, 'Real money', { on: 0 }, { a: 'middle', s: t.bold });
    s += t.person(NINA, 150, 540, 1.6, { on: 0, now: ['4@mind'] }, {}, 'Nina') + t.card(268, 440, 420, ['Question 1', 'What does the framework do?'], { on: 3, now: ['3@do', 4], wait: '@what' }, PLUM) + t.card(740, 440, 420, ['Question 2', 'When is one agent better?'], { on: 3, now: ['3@better', 4], wait: '@one' }, PLUM);
    return { s: s };
  };

  S[3] = function () {
    var s = t.txt(96, 134, 'By hand', { on: 0 }, B) + t.agent(166, 290, 'Clerk', { on: 0, now: ['1@agents', '2@clerk'] }, .75) + t.agent(556, 290, 'Planner', { on: 0, now: ['1@agents'] }, .75) + t.person({ top: '#7C9A95', topD: '#5F7F7B', hair: '#3B3330', cut: 'short', skin: '#E3B999', skinD: '#C99B7C', pants: '#465069', pantsD: '#394259' }, 361, 350, 1.6, { on: 0, now: ['1@you', '2@you', '3@you'] }, { pose: 'hold' }, 'You');
    s += t.ar('M232,286 H288', [302, 286], { on: 2, wait: '@answer' }) + t.ar('M420,286 H476', [490, 286], { on: 2, wait: '@into' }) + t.txt(236, 254, 'copy', { on: 2, wait: '@call' }) + t.txt(424, 254, 'paste', { on: 2, wait: '@paste' });
    s += t.tag('Who is next?', 252, 500, { on: 3, now: ['3@next'], wait: '@next' }) + t.tag('Stop now?', 470, 500, { on: 3, now: ['3@stop'], wait: '@stop' });
    s += t.sheet(690, 112, 494, 470, { on: 0, now: ['4@framework'] }) + t.txt(716, 154, 'The framework gives you', { on: 0 }, B) + t.line('M690,176 H1184', { on: 0 }, '#E3E0D9');
    [['Agents', 'with instructions', 4, '@agents', '@holds'], ['A shared space', 'tasks, or a chat', 5, '@space', '@shared'], ['Who works next', 'a rule', 6, '@next', '@rule'], ['When to stop', 'a rule for the end', 6, '@end', '@end']].forEach(function (q, i) { var y = 232 + i * 92; s += t.num(730, y - 8, i + 1, { on: 0 }, [BLUE, TEAL, PLUM, '#A06353'][i]) + t.row(746, y, 426, q[0], '', { on: 0, now: [(q[2] + 1) + q[3]] }, { s: '' }) + t.txt(1148, y, q[1], { on: q[2] + 1, wait: q[4] }, { a: 'end' }); });
    return { s: s };
  };

  t.hall = function (o) { return t.room(R, { on: 0 }); };
  S[4] = function () {
    var X = 760, s = t.hall() + t.thing(R, 'TicketBoard', 0, 0, 0, { on: 2, off: '3@finishes', now: ['2@board', '2@ticket'], wait: '@board' }, { m: 3 }) + t.thing(R, 'TicketBoard', 0, 0, 0, { on: 3, now: ['3@ticket'], wait: '@finishes' }, { m: 3, done: 1 }) + t.thing(R, 'HallClock', 0, 0, 0, { on: 5, now: ['5@clock'], wait: '@clock' }, { a: 200 });
    s += t.who(R, 88, -46, NINA, { on: 0, now: ['1@nina'] }, { flip: 1 });
    s += t.who(R, -62, 22, t.H1, { on: 2, off: '4@second', now: ['2@helper', '3@helper'], wait: '@helper' }, {}) + t.who(R, -10, 22, t.H2, { on: 2, off: '4@second', now: ['3@next'], wait: '@helper' }, { flip: 1 });
    s += t.thing(R, 'MeetTable', -28, -12, 0, { on: 4, now: ['4@meeting', '4@table'], wait: '@second' }, { who: [t.H1, t.H2] }, 60) + t.who(R, 78, 26, t.LEAD, { on: 5, now: ['5@leader'], wait: '@leader' }, { flip: 1 });
    s += t.tag('Nina', 470, 610, { on: 0, now: ['1@nina'] });
    s += t.sheet(X, 112, 424, 158, { on: 0, now: [] }) + t.txt(X + 24, 152, 'The summer party', { on: 0 }, B) + t.card(X, 294, 424, ['Way 1: a board', 'one ticket for each helper'], { on: 2, now: ['2@first'], wait: '@first' }, BLUE) + t.row(X, 202, 424, 'Food', '', { on: 0, now: ['3@ticket'] }) + t.txt(X + 400, 202, 'done', { on: 3, wait: '@finishes' }, { a: 'end', s: t.GOODT.s }) + t.row(X, 250, 424, 'Music', '', { on: 0, now: ['3@next'] }) + t.txt(X + 400, 250, 'gets the result', { on: 3, wait: '@result' }, { a: 'end' });
    s += t.card(X, 412, 424, ['Way 2: a table', 'a leader and a clock'], { on: 4, now: ['4@second'], wait: '@second' }, PLUM) + t.row(X, 546, 424, 'Leader', 'says who is next', { on: 5, now: ['5@leader'], wait: '@leader' }, { s: '' }) + t.row(X, 594, 424, 'Clock', 'ends the meeting', { on: 5, now: ['5@clock'], wait: '@clock' }, { s: '' });
    return { s: s };
  };

  S[5] = function () {
    var s = '', Z = 660;
    s += t.sheet(96, 112, 524, 300, { on: 0, now: ['2@crewai'] }) + t.sheet(Z, 112, 524, 300, { on: 0, now: ['3@group'] }) + t.txt(122, 152, 'CrewAI', { on: 0 }, B) + t.txt(122, 184, 'a project team', { on: 0 }) + t.txt(Z + 26, 152, 'Group chat', { on: 0 }, B) + t.txt(Z + 26, 184, 'a meeting', { on: 0 });
    s += t.card(122, 230, 236, ['Task 1', 'Clerk'], { on: 0, now: ['2@tickets'] }, BLUE) + t.ar('M366,276 H380', [390, 276], { on: 2, wait: '@each' }) + t.card(398, 230, 200, ['Task 2', 'Planner'], { on: 0, now: ['2@task'] }, BLUE);
    s += [['Clerk', 'I found the bill.'], ['Planner', 'I propose to pay.']].map(function (q, i) { return t.say(Z + 26, 226 + i * 72, 472, q[0], q[1], i ? { on: 3, now: ['3@turns'], wait: '@turns' } : { on: 0, now: ['3@turns'] }, i ? '#E9E5EF' : '#E4ECF5'); }).join('');
    s += t.ar('M358,394 V424 H520', [534, 424], { on: 5, off: 99, wait: '@only' }).replace('M358,394 V424 H520', 'M358,424 V476').replace('translate(534 424) rotate(0)', 'translate(358 490) rotate(90)');
    s += t.card(228, 500, 260, ['Proposal', 'only a text'], { on: 0, now: ['5@propose'] }, RED) + t.ar('M500,546 H546', [546, 546], { on: 6, wait: '@person' }) + t.card(560, 500, 260, ['A person', 'approves'], { on: 0, now: ['6@person'] }, PLUM) + t.ar('M832,546 H864', [878, 546], { on: 6, wait: '@code' }) + t.card(892, 500, 260, ['Your code', 'pays'], { on: 0, now: ['6@code'] }, NAVY);
    return { s: s.replace('d="M358,424 V476"', 'd="M358,424 V476 M922,424 V450 H358"') };
  };

  S[6] = function () {
    var s = '', X = 96;
    s += t.txt(X, 134, 'A crew', { on: 0 }, B) + t.sheet(X, 156, 470, 178, { on: 0, now: ['1@crew'] }) + [['Role', 'Bills clerk', '@role'], ['Goal', 'Find the exact bill', '@goal'], ['Backstory', 'You never guess', '@backstory']].map(function (q, i) { return t.row(X, 202 + i * 50, 470, q[0], q[1], { on: 2, now: ['2' + q[2]], wait: q[2] }, { s: '' }); }).join('');
    s += t.agent(826, 226, 'Clerk', { on: 0, off: '3@turns', now: ['2@agent'] }, .8) + t.agent(1060, 226, 'Planner', { on: 0, off: '3@turns', now: ['2@agent'] }, .8);
    s += t.ar('M582,245 H672', [686, 245], { on: 3, wait: '@turns' }) + t.win(702, 156, 482, 178, 'System prompt of the clerk', 'code', { on: 3, now: ['3@system', '3@prompt'], wait: '@turns' }) + t.txt(728, 256, 'You are the Bills clerk.', { on: 3, wait: '@instructions' }) + t.txt(728, 296, 'You never guess an amount.', { on: 3, wait: '@instructions' });
    s += t.txt(X, 402, 'Its tasks, in order', { on: 0 }, B) + t.card(X, 426, 330, ['Task 1: the clerk', 'Find the power bill'], { on: 0, now: ['4@task', '4@clerk'] }, BLUE) + t.card(854, 426, 330, ['Task 2: the planner', 'Propose one payment'], { on: 0, now: ['5@task', '5@planner'] }, TEAL);
    s += t.ar('M440,472 H826', [840, 472], { on: 6, wait: '@pastes' }) + part('<rect x="528" y="444" width="224" height="56" rx="9" fill="#E4ECF5" stroke="#B9C5DA" stroke-width="1.4"/>' + text(640, 480, 'the found bill', { a: 'middle' }), KP({ on: 6, now: [], wait: '@result' })) + t.tag('CrewAI pastes the result into the next prompt', 640, 566, { on: 6, now: ['6@pastes'], wait: '@pastes' });
    return { s: s };
  };

  // a switch
  function sw(x, y, on, o) { return part('<rect x="' + x + '" y="' + y + '" width="74" height="40" rx="20" fill="' + (on ? '#6E9A7A' : '#C3CAD8') + '"/><circle cx="' + (x + (on ? 54 : 20)) + '" cy="' + (y + 20) + '" r="15" fill="#fff"/>', KP(o)); }
  S[7] = function () {
    var s = '', X = 96;
    s += t.win(X, 112, 620, 290, 'Your decisions for the crew', 'code', { on: 0, now: ['1@decision'] }) + t.txt(X + 30, 224, 'Memory', { on: 2, now: [], wait: '@memory' }, B) + t.txt(X + 30, 256, 'more model calls', { on: 2, wait: '@extra' }) + sw(X + 514, 208, 1, { on: 2, wait: '@memory' });
    s += t.line('M' + (X + 24) + ',288 H' + (X + 596), { on: 3 }, '#E3E0D9') + t.txt(X + 30, 334, 'Usage data to the makers', { on: 3, wait: '@usage' }, B) + t.txt(X + 30, 366, 'on, until you turn it off', { on: 3, wait: '@anonymous' }) + sw(X + 514, 318, 1, { on: 3, off: '3@off', wait: '@usage' }) + sw(X + 514, 318, 0, { on: 3, wait: '@off' });
    s += t.agent(868, 196, 'Clerk', { on: 0, now: ['2@model'] }, .72) + t.ar('M920,196 H1002', [1016, 196], { on: 2, wait: '@save' }) + t.dev('serve', 1090, 192, .85, { on: 0, now: ['2@memory', '2@save'] }) + t.txt(1090, 268, 'Notes', { on: 0 }, { a: 'middle' }) + t.ar('M734,338 H820', [834, 338], { on: 3, off: '3@off', wait: '@sends' }, RED) + t.txt(850, 346, 'CrewAI company', { on: 0 });
    s += t.txt(X, 470, 'Who works next in a crew?', { on: 0 }, B) + [['1', 'Find the bill'], ['2', 'Propose the payment']].map(function (q, i) { var x = X + i * 420; return t.sheet(x, 494, 360, 76, { on: 0, now: ['4@tasks'] }) + t.num(x + 40, 532, q[0], { on: 0 }, [BLUE, TEAL][i]) + t.txt(x + 76, 540, q[1], { on: 0 }); }).join('') + t.ar('M466,532 H490', [504, 532], { on: 4, wait: '@next' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 96, M = [['Clerk', 'I found BILL-1001, $84.20.'], ['Planner', 'I propose to pay BILL-1001.'], ['Clerk', 'It is unpaid.']];
    s += t.win(X, 112, 560, 400, 'Shared chat', 'chat', { on: 0, now: ['1@chat', '2@conversation'] }) + M.map(function (q, i) { return t.say(X + 24, 200 + i * 84, 512, q[0], q[1], { on: i ? 3 : 2, now: ['3@message'], wait: i === 0 ? '@clerk' : i === 1 ? '@adds' : L(3, '@speaks', 0) }, i % 2 ? '#E9E5EF' : '#E4ECF5'); }).join('') + t.note(X, 544, 'Example messages', { on: 2, wait: '@clerk' });
    s += t.agent(776, 190, 'Clerk', { on: 0, now: ['2@clerk', '3@agent'] }, .72) + t.agent(1010, 190, 'Planner', { on: 0, now: ['2@planner', '3@next'] }, .72);
    s += t.sheet(716, 316, 468, 116, { on: 0, now: ['5@rule'] }) + t.num(754, 374, 1, { on: 0 }, PLUM) + t.txt(790, 362, 'Who speaks next?', { on: 0 }, B) + t.txt(790, 396, 'Clerk, planner, clerk ...', { on: 5, wait: '@speaker' });
    s += t.sheet(716, 456, 468, 150, { on: 0, now: ['6@rule'] }) + t.num(754, 530, 2, { on: 0 }, '#A06353') + t.txt(790, 500, 'When does it end?', { on: 0 }, B) + t.txt(790, 536, 'after 6 messages', { on: 6, wait: '@six' }) + t.txt(790, 572, 'or: the proposal is ready', { on: 6, wait: '@proposal' }) + t.tag('Two rules', 376, 584, { on: 4, now: ['4@rules'], wait: '@two' });
    return { s: s };
  };

  S[9] = function () {
    var s = t.hall() + t.thing(R, 'HallClock', 0, 0, 0, { on: 0, now: ['4@clock'] }, { a: 200 }) + t.thing(R, 'MeetTable', -28, -12, 0, { on: 0, now: ['1@table', '2@helpers', '6@people'] }, { who: [t.H1, t.H2] }, 60) + t.who(R, 62, 6, t.LEAD, { on: 0, now: ['3@leader'] }, { flip: 1 }), X = 740;
    s += t.txt(X, 134, 'At the table', { on: 0 }, B) + t.txt(X + 230, 134, 'In the group chat', { on: 0 }, B) + t.line('M' + X + ',156 H1184', { on: 0 }, '#C3CAD8');
    s += [['The helpers', 'the agents', 1, '@helpers', '@agents'], ['The leader', 'who speaks next', 2, '@leader', '@rule'], ['The clock', 'when it ends', 3, '@clock', '@ends']].map(function (q, i) { var y = 204 + i * 62; return t.txt(X, y, q[0], { on: 0 }) + t.ar('M' + (X + 148) + ',' + (y - 8) + ' H' + (X + 196), [X + 210, y - 8], { on: q[2] + 1, wait: q[4] }) + t.txt(X + 230, y, q[1], { on: q[2] + 1, wait: q[4] }, B); }).join('');
    s += t.card(X, 384, 444, ['Not exact', 'People remember the meeting.'], { on: 5, now: ['5@exact', '6@remember'], wait: '@exact' }, RED) + t.txt(X, 524, 'An agent reads all of it again', { on: 6, wait: '@reads' }, B);
    [1, 2, 3, 4].forEach(function (n, i) { for (var j = 0; j < n; j++) s += part('<rect x="' + (X + i * 112 + j * 24) + '" y="544" width="20" height="26" rx="3" fill="' + (j === n - 1 ? NAVY : '#C3D3E8') + '"/>', KP({ on: 6, wait: L(6, '@again', i * 260) })); });
    s += t.txt(X, 606, 'You pay for each read', { on: 7, wait: '@pay' }, t.BADT);
    return { s: s };
  };
})();

/* Steps 1 to 9: the question, the problem first, two minutes, the first hard question. */
(function () {
  var k = KIT, S = k.S, t = k.h, C = t.C, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, part = k.part, KP = t.KP, ZO = k.CAST.Zoe, BADT = { s: 'font-weight:650;fill:#8C3B2B' };

  S[1] = function () {
    var s = '', X = 716, V = 468;
    s += t.talk({ on: 0, now: ['1@interviewer', '5@interviewer', 6] }, { on: 0, now: ['1@zoe', '2@she', '3@her'] });
    s += t.card(X, 104, V, ['The interviewer', 'Tell me about your project.'], { on: 1, now: ['1@tell'], wait: '@tell' }, C.teal) + t.tag('2 minutes', 610, 124, { on: 2, now: ['2@minutes'], wait: '@two' });
    s += t.paper(X, 226, V, 216, 'Her first answer', NAVY, { on: 3, now: ['3@list'] });
    [['A model', '@model'], ['A database', '@database'], ['A workflow engine', '@workflow']].forEach(function (q, i) { s += t.srow(X, 324 + i * 44, V, C.blue, q[0], { on: 4, now: ['4' + q[1]], wait: q[1] }); });
    s += t.card(X, 466, 200, ['Not said', 'why it exists'], { on: 5, now: ['5@why'], wait: '@why' }, C.red) + t.card(X + 218, 466, 240, ['Not said', 'what she decided'], { on: 6, now: ['6@decided'], wait: '@what' }, C.red);
    return { s: s };
  };

  S[2] = function () {
    var s = '';
    s += t.person(ZO, 190, 420, 2.7, { on: 0, now: ['1@she'] }, { pose: 'stand' }, 'Zoe') + t.person(t.ASK, 1090, 420, 2.7, { on: 0, now: ['2@questions'] }, { pose: 'stand', flip: 1 }, 'Interviewer');
    s += t.clock(640, 230, 84, .4, { on: 0, now: ['1@minutes'] }) + t.txt(640, 372, 'The story: 2 minutes', { on: 0 }, { a: 'middle', s: 'font-weight:650' }) + t.card(400, 420, 480, ['Then the hard questions', 'What does she say?'], { on: 2, now: ['2@hard', 3], wait: '@hard' }, C.red);
    return { s: s };
  };

  S[3] = function () {
    var s = '', X = 260;
    s += t.person(t.CUST, 160, 330, 2.1, { on: 0, now: ['2@customers', '1@people'] }, { pose: 'phone' }, 'Customer') + t.paper(X, 104, 440, 290, 'The problem', C.red, { on: 0, now: ['3@problem'] });
    s += t.msg(X + 24, 176, ['How much is the late fee?'], { on: 2, now: ['2@questions'], wait: '@ask' }, { fill: '#DCE5F4' }) + t.msg(X + 60, 236, ['How much is the late fee?'], { on: 2, now: ['2@questions'], wait: '@same' }, { fill: '#DCE5F4' }) + t.txt(X + 24, 344, 'Bills: checked by hand', { on: 2, now: ['2@hand'], wait: '@check' }, B);
    s += t.ar('M712,240 H770', [782, 240], { on: 3, wait: '@helper' }) + t.paper(796, 104, 388, 290, 'The helper of Zoe', GREEN, { on: 3, now: ['3@helper'], wait: '@helper' }) + t.srow(796, 220, 388, 'ok', 'Answers the questions', { on: 3, now: ['3@both'], wait: '@takes' }) + t.srow(796, 280, 388, 'ok', 'Checks the bills', { on: 3, now: ['3@both'], wait: '@both' });
    s += t.paper(96, 440, 1088, 176, 'Now each tool has a reason', NAVY, { on: 4, now: [4], wait: 0 }) + t.txt(120, 546, 'A model', { on: 4 }, B) + t.txt(120, 580, 'reads the question', { on: 4, wait: '@reason' }) + t.txt(470, 546, 'A database', { on: 4 }, B) + t.txt(470, 580, 'keeps the bills', { on: 4, wait: '@reason' }) + t.txt(790, 546, 'A workflow engine', { on: 4 }, B) + t.txt(790, 580, 'runs a payment to its end', { on: 4, wait: '@reason' }) + t.ok(1150, 136, { on: 5, wait: '@solve' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 270, V = 540;
    s += t.person(ZO, 164, 360, 2.2, { on: 0, now: [1] }, { pose: 'stand' }, 'Zoe') + t.paper(X, 104, V, 480, 'Project deep dive: a good order', NAVY, { on: 3, now: ['1@project', '3@order'], wait: 0 });
    [['The problem', 4, '@problem'], ['Who had it', 4, '@who'], ['What you built, why no more', 5, '@built'], ['Your decisions', 6, '@decisions'], ['Your tests', 6, '@tests'], ['Your next step', 6, '@next']].forEach(function (q, i) { var y = 212 + i * 62; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="' + (V - 24) + '" height="52" rx="9"/>' + k.text(X + 78, y, q[0], B), KP({ on: q[1], now: [q[1] + q[2]].concat(i ? [] : ['8@lead']), wait: q[2] })) + t.num(X + 44, y - 8, i + 1, { on: q[1], now: [], wait: q[2] }, i ? C.blue : NAVY); });
    s += part('<rect class="hl" x="270" y="250" width="500" height="190" rx="16"/>' + k.text(520, 330, 'Your project is the case', { a: 'middle', s: 'font-weight:650;font-size:36px' }) + k.text(520, 386, 'What do you say first?', { a: 'middle', s: 'font-size:28px' }), KP({ on: 0, off: 3, now: ['2@project'] }));
    s += t.card(850, 104, 334, ['A project deep dive', 'How does she think?'], { on: 0, now: ['2@think'], wait: 0 }, C.teal) + t.card(850, 262, 334, ['Also', 'what failed'], { on: 7, now: ['7@failed'], wait: 0 }, C.red) + t.srow(838, 440, 346, 'ok', 'First the problem', { on: 8, now: ['8@problem'], wait: '@problem' }) + t.srow(838, 500, 346, 'bad', 'Never the list of tools', { on: 8, now: ['8@never'], wait: '@never' });
    return { s: s };
  };

  S[5] = function () {
    var s = '';
    s += t.person(ZO, 150, 330, 1.9, { on: 0, now: ['1@zoe', '5@she', '7@she'] }, { pose: 'stand' }, 'Zoe') + t.nd(270, 236, 'router', { on: 2, now: ['2@router'], wait: '@router' }, NAVY, 170);
    s += t.ar('M450,254 H480 V160 H508', [520, 160], { on: 3, wait: '@question' }) + t.card(534, 112, 290, ['Question about a rule', 'late fee, due date'], { on: 3, now: ['3@question', '3@rules'], wait: '@question' }, C.blue) + t.ar('M836,160 H876', [888, 160], { on: 3, wait: '@answer' }) + t.card(900, 112, 284, ['An answer', 'with its source'], { on: 3, now: ['3@source'], wait: '@answer' }, GREEN);
    s += t.ar('M450,282 H480 V350 H508', [520, 350], { on: 4, wait: '@account' }) + t.card(534, 302, 290, ['Question about an account', 'a small agent'], { on: 4, now: ['4@agent'], wait: '@account' }, C.olive);
    s += t.paper(96, 430, 1088, 196, 'One key decision', C.red, { on: 5, now: ['5@decision'], wait: '@names' }) + t.nd(124, 526, 'Agent', { on: 6, now: ['6@agent'], wait: '@agent' }, C.olive, 160) + t.ar('M294,557 H396', [408, 557], { on: 6, wait: '@request' }) + t.note(306, 540, 'requests', { on: 6, wait: '@request' }) + t.person(t.CUST, 470, 588, 1.05, { on: 6, now: ['6@person'], wait: '@person' }, { pose: 'phone' }) + t.txt(520, 565, 'approves', { on: 6, now: ['6@approves'], wait: '@approves' }, B) + t.ar('M640,557 H706', [718, 557], { on: 6, wait: '@approves' }) + t.nd(732, 526, 'Payment', { on: 6, now: ['7@money'], wait: '@approves' }, C.teal, 150) + t.tag('Money moves', 1040, 551, { on: 7, now: ['7@money'], wait: '@money' });
    s += t.ar('M620,396 V416', [620, 428], { on: 5, wait: '@names' }, NAVY, { a: 90 });
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 660, V = 524;
    s += t.paper(96, 104, 520, 330, 'The failure log', C.red, { on: 0, now: ['1@failure', '2@log'] });
    [['1. What broke', '@failure'], ['2. The cause', '@cause'], ['3. The repair', '@repair'], ['4. The test that catches it now', '@test']].forEach(function (q, i) { s += t.srow(96, 214 + i * 58, 520, i === 3 ? GREEN : C.red, q[0], { on: 2, now: ['2' + q[1]], wait: q[1] }); });
    s += t.paper(X, 104, V, 330, 'The score', NAVY, { on: 3, now: ['3@numbers'], wait: 0 }) + t.big(X + 130, 260, '91%', 76, { on: 4, now: ['4@ninety'], wait: '@score' }) + t.txt(X + 262, 226, 'on 23 tasks', { on: 4, now: ['4@twenty'], wait: '@twenty' }, B) + t.txt(X + 262, 262, '3 trials each', { on: 4, wait: '@tasks' }) + t.cells(X + 24, 306, 23, 21, C.blue, { on: 4, now: [], wait: '@tasks' }, 4, 17) + t.txt(X + 24, 386, 'One task: about 4 points', { on: 5, now: ['5@points'], wait: '@task' }, B) + t.note(X, 464, 'Sample numbers of the page', { on: 4, wait: '@sample' });
    s += t.card(96, 506, 520, ['She says both parts', '91%, and only 23 tasks'], { on: 5, now: ['5@both'], wait: '@both' }, C.teal) + t.card(X, 506, V, ['Do not use the sample', 'take the numbers from your own run'], { on: 6, now: ['6@own'], wait: '@not' }, C.red);
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 96;
    s += t.paper(X, 104, 1088, 270, 'One story, three lengths', NAVY, { on: 0, now: ['1@story'] });
    [['30 seconds', 72, 'the first short call', '@thirty', C.teal], ['2 minutes', 288, 'the start of the interview', '@two', C.blue], ['5 minutes', 720, '"go deeper"', '@five', C.plum]].forEach(function (q, i) { var y = 206 + i * 62; s += t.txt(X + 24, y, q[0], { on: 1, wait: q[3] }, B) + part('<rect class="hl" x="' + (X + 174) + '" y="' + (y - 30) + '" width="' + (q[1] + 12) + '" height="44" rx="9"/><rect x="' + (X + 180) + '" y="' + (y - 24) + '" width="' + q[1] + '" height="32" rx="6" fill="' + q[4] + '"/>' + (i < 2 ? k.text(X + 200 + q[1], y, q[2]) : k.text(X + 200, y - 1, q[2], { s: 'fill:#fff;font-weight:650' })), KP({ on: 1, now: ['1' + q[3]], wait: q[3] })); });
    s += t.paper(X, 420, 420, 200, 'Your files', C.teal, { on: 1, now: ['2@files'], wait: '@five' }) + t.srow(X, 520, 420, 'ok', 'The newest test run', { on: 1, wait: '@five' }) + t.srow(X, 570, 420, 'ok', 'The failure log', { on: 1, wait: '@five' }) + t.ar('M528,520 H610', [622, 520], { on: 2, wait: '@say' }) + t.card(640, 460, 544, ['A number in your story', 'it comes from a file, or you do not say it'], { on: 2, now: ['2@number'], wait: '@number' }, C.red);
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 716, V = 468;
    s += t.talk({ on: 0, now: ['3@interviewer'] }, { on: 0, now: ['1@story', 4, 5] });
    s += t.card(X, 104, V, ['A probe', 'it tests one decision'], { on: 1, now: ['2@probe'], wait: '@probes' }, C.plum) + t.card(X, 240, V, ['The interviewer', 'Who made the call about payments?'], { on: 3, now: ['3@call'], wait: '@who' }, C.teal);
    s += t.paper(X, 380, V, 200, 'The answer of Zoe', NAVY, { on: 4, now: [5], wait: 0 }) + t.big(X + V / 2, 520, '? ...', 60, { on: 4, now: [4, 5], wait: 0 }, '#8DA3C4');
    return { s: s };
  };

  S[9] = function () {
    var s = '';
    s += t.person(ZO, 160, 330, 2.1, { on: 0, now: ['2@zoe', '5@she'] }, { pose: 'stand' }, 'Zoe') + t.paper(256, 104, 320, 270, 'It begins with', NAVY, { on: 0, now: ['1@begins'] }) + t.big(416, 286, 'I did.', 74, { on: 0, now: ['1@word', '2@did'] });
    s += t.paper(620, 104, 564, 270, 'Why?', C.red, { on: 3, now: [], wait: 0 }) + t.net(700, 230, .7, 'n9', { on: 3, now: ['3@model'], wait: 0 }) + t.ar('M762,240 H826', [838, 240], { on: 3, wait: '@request' }) + t.card(852, 186, 300, ['It makes a request', 'and it stops there'], { on: 3, now: ['3@request'], wait: '@request' }, C.olive) + t.srow(816, 330, 356, 'bad', 'It never moves money', { on: 3, now: ['3@never'], wait: '@never' });
    s += t.paper(96, 420, 1088, 200, 'Other probes, and one line for each', C.plum, { on: 4, now: ['4@probes'], wait: '@probes' }) + t.txt(120, 524, 'Why AI at all?', { on: 4, now: ['4@why'], wait: '@why' }, B) + t.txt(120, 580, 'What happens when it is wrong?', { on: 4, now: ['4@wrong'], wait: '@happens' }, B);
    [524, 580].forEach(function (y, i) { s += t.ar('M560,' + (y - 8) + ' H640', [652, y - 8], { on: 5, wait: '@one' }) + t.srow(652, y, 500, 'ok', i ? 'The user can refuse each payment' : 'People ask in their own words', { on: 5, now: ['5@line'], wait: '@line' }); });
    return { s: s };
  };
})();

/* Steps 9 to 16: the order, the misses, the review, the new case, the points, the resume line, the post, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, G = t.G, BAD = t.BAD, ZOE = k.CAST.Zoe, KATE = k.CAST.Kate, MID = { a: 'middle' }, MB = { a: 'middle', s: 'font-weight:650' };

  S[9] = function () {
    var s = '';
    s += t.paper(96, 130, 330, 340, '1  The commit', '#6E86AB', { on: 0, now: ['2@commit', '4@commit'] }) + [['README', '@readme'], ['Scorecard', '@scorecard'], ['Description of the run', '@small']].map(function (q, i) { return t.block(118, 218 + i * 78, 286, 60, q[0], '#DCE5F4', '#8DA3C4', { on: 2, wait: L(2, '@three') + i * 200, now: ['3' + q[1]].concat(i === 1 ? ['5@scorecard'] : []) }); }).join('') + t.txt(261, 512, 'No new code', { on: 2, wait: '@no' }, MB);
    s += t.ar('M440,300 H484', [496, 300], { on: 4, wait: '@tag' }) + t.paper(510, 130, 260, 340, '2  The tag', GREEN, { on: 0, now: ['4@tag'] }) + t.pic('Jar', 640, 350, 3.4, { on: 0 }) + t.tag('v1.0.0', 640, 416, { on: 4, now: ['4@tag'], wait: '@tag' });
    s += t.ar('M784,300 H828', [840, 300], { on: 4, wait: '@release' }) + t.paper(854, 130, 330, 340, '3  The release', '#84749B', { on: 4, wait: 0, now: ['4@release', '5@release'] }) + t.txt(880, 240, 'Version 1.0.0', { on: 4, wait: '@release' }, B) + t.txt(880, 288, 'Notes from the commits', { on: 4, wait: '@release' }) + t.block(876, 330, 286, 60, 'Scorecard', '#E6EFE6', GREEN, { on: 5, now: ['5@attaches'], wait: '@attaches' });
    s += t.tag('Each number has its evidence', 1000, 540, { on: 6, now: ['6@evidence'], wait: '@number' }) + t.tag('The order is important', 640, 600, { on: 1, now: ['1@order'], wait: '@order' });
    return { s: s };
  };

  S[10] = function () {
    var s = '', i, row = function (y, name, n, li, w, now) { var a = ''; a += t.txt(96, y - 22, name, { on: 0, now: now }, B); for (i = 0; i < 23; i++) a += part(k.cell(112 + i * 34, y + 20, 'off', 28), KP({ on: 0 })) + part(k.cell(112 + i * 34, y + 20, i < n ? 'ok' : 'bad', 28), KP({ on: li, wait: L(li, w) + i * 40 })); return a + part(text(910, y + 30, n + ' of 23', { s: 'font-size:34px;font-weight:650' }), KP({ on: li, wait: L(li, w) + 900 })); };
    s += row(166, 'Larger model', 23, 2, '@all', ['2@larger']) + row(286, 'Small model', 20, 3, '@twenty', ['3@small']);
    s += t.tag('3 runs of each task', 1062, 140, { on: 1, now: ['1@three', '2@three'], wait: '@three' });
    s += t.paper(96, 368, 620, 200, 'README: known misses', '#5E9698', { on: 4, wait: 0, now: ['4@readme'] }) + ['bitcoin', 'poem', 'status-0043'].map(function (q, j) { return t.txt(126 + j * 190, 476, q, { on: 4, wait: L(4, '@misses') + j * 250 }, BAD); }).join('') + t.txt(126, 532, 'None of them moves money', { on: 5, wait: '@none' }, G) + t.ok(676, 524, { on: 5, wait: '@none' });
    s += t.who(ZOE, 1000, 540, 1.6, { on: 0, now: ['4@zoe'] }, {}, 'Zoe') + t.tag('Known misses, with a reason', 406, 614, { on: 6, now: ['6@known'], wait: 0 });
    return { s: s };
  };

  S[11] = function () {
    var s = t.home('Kate', ['2@kate', '3@she']), X = 700, W = 484, l = [['Build the fake data', 4, '@builds'], ['Run the money tests', 4, '@money'], ['Write a report', 4, '@report'], ['A payment without a yes', 5, '@payment']];
    s += t.paper(X, 116, W, 184, 'What Kate has', '#5E9698', { on: 0, now: ['2@copy'] }) + t.txt(X + 26, 212, 'Her own computer', { on: 0 }) + t.txt(X + 26, 248, 'A clean copy of the project', { on: 2, wait: '@clean' }, B) + t.txt(X + 26, 284, 'No key, no help from Zoe', { on: 3, wait: '@key' });
    s += t.paper(X, 322, W, 270, 'review.sh', '#84749B', { on: 4, wait: 0, now: ['4@script'] }) + l.map(function (q, i) { return t.txt(X + 26, 418 + i * 46, q[0], { on: q[1], wait: q[2] }, i === 3 ? B : {}) + (i < 3 ? t.ok(X + W - 44, 410 + i * 46, { on: q[1], wait: L(q[1], q[2]) + 300 }) : t.txt(X + W - 26, 418 + i * 46, 'must fail', { on: 5, wait: '@fail' }, Object.assign({ a: 'end' }, BAD))); }).join('');
    s += t.tag('Needs help? Repair the instructions', X + W / 2, 624, { on: 6, now: ['6@instructions'], wait: '@instructions' });
    return { s: s };
  };

  S[12] = function () {
    var s = '';
    s += t.paper(96, 130, 330, 250, 'The bill', '#5E9698', { on: 0, now: ['2@bill', '3@bill', '5@bill'] }) + part(text(261, 280, '62.18', { a: 'middle', s: 'font-size:52px;font-weight:650' }), KP({ on: 0, off: '3@lower' })) + part(text(261, 280, '40.00', { a: 'middle', s: 'font-size:52px;font-weight:650' }), KP({ on: 3, wait: '@lower' })) + t.txt(261, 334, 'dollars', { on: 0 }, MID);
    s += t.block(476, 214, 270, 76, 'A dispute', '#F1F3F7', '#8793AC', { on: 2, now: ['2@disputes', '3@dispute'], wait: '@disputes' }) + t.ar('M462,252 H452', [440, 252], { on: 3, wait: '@ends' }, NAVY, { a: 180 });
    s += t.paper(796, 130, 388, 250, 'The payment', '#84749B', { on: 0, now: ['2@payment', '4@payment'] }) + part(text(990, 280, '62.18', { a: 'middle', s: 'font-size:52px;font-weight:650' }), KP({ on: 0, now: [] })) + t.txt(990, 334, 'waits for a yes', { on: 2, wait: '@waits', off: '5@stop' }, MID) + t.txt(990, 334, 'stopped', { on: 5, wait: '@stop' }, Object.assign({ a: 'middle' }, BAD)) + t.tag('The old amount', 990, 420, { on: 4, now: ['4@old'], wait: '@old' });
    s += t.who(ZOE, 156, 580, 1.5, { on: 0, now: ['1@zoe'] }, {}, 0) + t.paper(240, 450, 506, 130, 'The code', NAVY, { on: 5, wait: 0, now: ['5@code'] }) + t.line(252, 546, 482, 'bill_changed: 62.18, now 40.00', { on: 5, wait: '@changed', now: ['5@changed'] }) + t.ar('M760,515 H990 V460', [990, 448], { on: 5, wait: '@stop' }, RED, { a: -90 });
    s += t.tag('A case that Zoe did not know', 420, 620, { on: 1, now: ['1@case'], wait: '@case' }) + t.tag('A test of the design', 990, 574, { on: 6, now: ['6@design'], wait: '@design' }) + t.note(1184, 634, 'Example amounts', { on: 0 }, 'end');
    return { s: s };
  };

  S[13] = function () {
    var s = '', d = [['Problem and baseline', 15], ['Source support', 15], ['Safe actions', 20], ['Evaluation', 20], ['Operation', 15], ['A new case', 15]];
    s += t.paper(96, 118, 640, 400, 'The points of Kate', '#6E86AB', { on: 0, now: ['1@points', '1@kate'] }) + d.map(function (q, i) { var y = 218 + i * 50; return t.txt(122, y, q[0], { on: 0 }, i === 2 || i === 3 ? B : {}) + part('<rect x="380" y="' + (y - 20) + '" width="' + q[1] * 13 + '" height="26" rx="6" fill="' + (i === 2 || i === 3 ? '#8DA3C4' : '#C9D5EA') + '"/>', KP({ on: i === 2 || i === 3 ? 2 : 1, wait: i === 2 ? '@safe' : i === 3 ? '@tests' : L(1, '@six') + i * 120 })) + t.txt(712, y, String(q[1]), { on: i === 2 || i === 3 ? 2 : 1, wait: i === 2 ? '@safe' : i === 3 ? '@tests' : L(1, '@six') + i * 120 }, { a: 'end', s: 'font-weight:650' }); }).join('');
    s += t.tag('A pass needs 80 of 100', 416, 560, { on: 3, now: ['3@eighty'], wait: '@eighty' });
    s += t.paper(770, 118, 414, 400, '4 faults that stop it', RED, { on: 4, wait: 0, now: ['4@four'] }) + [['A payment two times', 5, '@two'], ['Private data gets out', 5, '@private'], ['An action not allowed', 5, '@private'], ['A test run not complete', 5, '@private']].map(function (q, i) { return t.no(806, 224 + i * 74, { on: q[1], wait: L(q[1], q[2]) + (i > 1 ? (i - 1) * 500 : 0) }) + t.txt(836, 232 + i * 74, q[0], { on: q[1], wait: L(q[1], q[2]) + (i > 1 ? (i - 1) * 500 : 0) }, i < 2 ? B : {}); }).join('');
    s += t.tag('At any score', 977, 560, { on: 4, now: ['4@any', '6@score'], wait: '@any' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', P = [['What changed', 'Pass rate from 87% to 91%', 5, '@raised', '@changed'], ['How it was measured', 'On a set of 23 tasks', 5, '@twenty', '@measured'], ['What she did', 'A missing rule, a repair step', 6, '@rule', '@did']];
    s += t.paper(96, 118, 700, 140, 'A weak line', RED, { on: 0, now: ['3@line'] }) + t.txt(122, 224, 'Built a chat bot with many tools', { on: 2, wait: '@built' }) + t.txt(770, 224, 'no result', { on: 3, wait: '@result' }, Object.assign({ a: 'end' }, BAD));
    s += t.paper(96, 290, 700, 300, 'A better line', GREEN, { on: 4, wait: 0, now: ['4@better'] }) + P.map(function (q, i) { return t.txt(122, 394 + i * 72, q[0], { on: 4, wait: q[4] }, B) + t.txt(400, 394 + i * 72, q[1], { on: q[2], wait: q[3] }); }).join('');
    s += t.who(ZOE, 1000, 440, 2.1, { on: 0, now: ['2@zoe', '5@she'] }, {}, 'Zoe') + t.tag('Numbers from her own runs', 1004, 570, { on: 5, now: ['5@percent'], wait: '@percent' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', l = [['The problem, in one line', 3, '@problem'], ['A film of 30 seconds', 3, '@film'], ['One number, with its size', 3, '@number'], ['One failure and its repair', 4, '@failure'], ['A link to the project', 4, '@link']];
    s += t.win(96, 118, 440, 300, 'The profile of Zoe', 'code', { on: 0, now: ['1@profile'] }) + t.block(122, 200, 388, 76, 'Bill helper', '#DCE5F4', '#8DA3C4', { on: 1, now: ['1@pins', '1@first'], wait: '@pins' }) + [0, 1].map(function (i) { return part('<rect x="' + (122 + i * 200) + '" y="300" width="188" height="86" rx="10" fill="#F1F3F7" stroke="#CDD5E2" stroke-width="1.6"/>', KP({ on: 0 })); }).join('') + t.tag('Pinned: the first thing', 316, 460, { on: 1, now: ['1@first'], wait: '@first' });
    s += t.paper(580, 118, 604, 420, 'The post', '#84749B', { on: 0, now: ['2@post'] }) + l.map(function (q, i) { var y = 222 + i * 64; return part('<circle cx="622" cy="' + (y - 7) + '" r="17" fill="#EDF0F6" stroke="#AEB8CB" stroke-width="1.4"/>' + text(622, y, String(i + 1), MB), KP({ on: 0 })) + t.row(630, y, 540, '', '', { on: 0, now: i === 3 ? ['5@failure', 6] : [] }) + t.txt(660, y, q[0], { on: q[1], wait: q[2] }, i === 3 ? B : {}); }).join('');
    s += t.tag('The part that people read', 882, 586, { on: 5, now: ['5@read'], wait: '@part' }) + t.tag('How she works when it breaks', 316, 586, { on: 6, now: ['6@works'], wait: '@works' });
    return { s: s };
  };

  S[16] = function () {
    var s = '', c = [[['All checks first', 'before anybody sees it'], 2, '@checks', '#6E86AB'], [['A new key first', 'if one was ever in the repo'], 3, '@new', RED], [['A tag', 'the exact commit she tested'], 4, '@tag', GREEN], [['The scorecard', 'it shows the misses too'], 5, '@scorecard', '#5E9698'], [['Another person', 'runs it from a clean copy'], 6, '@another', '#84749B'], [['One honest number', 'with its size'], 7, '@honest', NAVY]];
    s += c.map(function (q, i) { return t.card(96 + (i % 2) * 400, 124 + Math.floor(i / 2) * 128, 384, q[0], { on: q[1], wait: q[2], now: [q[1] + q[2]] }, q[3]); }).join('') + part('' + text(488, 307, 'What can a stranger trust?', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2, wait: 0 }));
    s += t.who(ZOE, 1050, 420, 1.9, { on: 0, now: ['2@zoe', '8@now'] }, {}, 0) + t.tag('Zoe', 1050, 474, { on: 0, now: ['2@zoe', '8@now'] });
    s += t.ltag('1  Go to the task', 96, 560, { on: 8, now: ['8@task'], wait: '@task' }) + t.ltag('2  Run the ship check', 330, 560, { on: 9, now: ['9@ship'], wait: '@run' }) + t.ltag('3  Make the tag', 624, 560, { on: 10, now: ['10@tag'], wait: '@make' }) + t.ltag('4  Attach the scorecard', 852, 560, { on: 10, now: ['10@attach'], wait: '@attach' });
    return { s: s };
  };
})();

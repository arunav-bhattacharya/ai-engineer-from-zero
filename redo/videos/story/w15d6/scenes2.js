/* Steps 9 to 16: the two numbers, the pass, the changed bill, the proposal, the note, the two cases, the limits, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, G = t.G, BAD = t.BAD, MIA = t.MIA, MID = { a: 'middle' }, MB = { a: 'middle', s: 'font-weight:650' }, ghost = t.ghost;
  var big = function (x, y, s, o) { return part(text(x, y, s, { a: 'middle', s: 'font-size:58px;font-weight:650' }), KP(o)); };

  S[9] = function () {
    var s = '';
    s += t.paper(96, 118, 370, 270, 'By the rules', '#84749B', { on: 0, now: ['2@rules'] }) + big(281, 290, '36 of 40', { on: 2, wait: '@thirty' }) + t.ar('M480,253 H524', [536, 253], { on: 3, wait: '@after' }) + t.paper(550, 118, 370, 270, 'After the reading', GREEN, { on: 3, wait: 0, now: ['3@reading'] }) + big(735, 290, '33 of 40', { on: 3, wait: '@thirty' }) + t.txt(735, 344, '3 letters were wrong', { on: 3, wait: '@three' }, Object.assign({ a: 'middle' }, BAD));
    s += t.who(MIA, 1066, 350, 1.9, { on: 0, now: ['4@mia', '4@she'] }, {}, 'Mia');
    s += t.paper(96, 430, 824, 130, 'Who read the letters?', '#5E9698', { on: 4, wait: '@who', now: ['4@who'] }) + t.txt(122, 530, 'An AI model', { on: 5, wait: '@model' }, B) + t.txt(400, 530, 'No person from a bank', { on: 5, wait: '@no' }, BAD);
    s += t.tag('Report both', 1066, 470, { on: 4, now: ['4@both'], wait: '@both' }) + t.tag('A limit, next to the number', 508, 606, { on: 6, now: ['6@limit'], wait: '@limit' });
    return { s: s };
  };

  var HX = ['347766e273d1', '9c10ab42e5f7', '51d7e08b36ca'];
  S[10] = function () {
    var s = '', r = [['The report', 3, '@report', HX[0]], ['The bill', 4, '@bill', HX[1]], ['The accounts', 4, '@each', HX[2]]];
    s += r.map(function (q, i) { var y = 130 + i * 100; return t.block(96, y, 270, 72, q[0], '#DCE5F4', '#8DA3C4', { on: 0, now: i === 0 ? ['1@report', '3@report'] : i === 1 ? ['4@bill'] : [] }) + t.ar('M380,' + (y + 36) + ' H424', [436, y + 36], { on: q[1], wait: q[2] }); }).join('');
    s += t.block(450, 130, 170, 272, 'Hash', '#F1F3F7', '#8793AC', { on: 0, now: ['3@hash'] });
    s += t.ar('M634,266 H678', [690, 266], { on: 3, wait: '@code#2' }) + t.paper(704, 118, 480, 400, 'The pass', GREEN, { on: 0, now: ['2@pass'] }) + t.txt(730, 220, 'The report is good', { on: 1, wait: '@passed' }, B) + t.ok(1140, 212, { on: 1, wait: '@passed' });
    s += r.map(function (q, i) { return t.txt(730, 276 + i * 52, ['Report', 'Bill', 'Accounts'][i], { on: q[1], wait: q[2] }) + part(k.mono(960, 276 + i * 52, q[3]), KP({ on: q[1], wait: L(q[1], q[2]) + 250 })); }).join('');
    s += t.txt(730, 440, 'Rules', { on: 5, wait: '@rules' }) + part(k.mono(960, 440, 'version 3'), KP({ on: 5, wait: '@version' }));
    s += t.block(96, 446, 524, 72, 'One report, one state of the data', '#fff', '#AEB8CB', { on: 2, now: ['2@one'], wait: '@one' }) + t.tag('Like the signature for the car', 358, 578, { on: 2, now: ['2@signature'], wait: '@signature' }) + t.note(1184, 578, 'Example hashes and version', { on: 3, wait: '@code#2' }, 'end');
    return { s: s };
  };

  S[11] = function () {
    var s = '';
    s += t.paper(96, 118, 340, 230, 'The bill', '#5E9698', { on: 0, now: ['1@bill', '4@bill'] }) + t.txt(122, 226, 'Due', { on: 0 }) + t.txt(410, 226, 'January 10', { on: 0, off: '1@moves' }, Object.assign({ a: 'end' }, B)) + t.txt(410, 226, 'January 31', { on: 1, wait: '@moves' }, Object.assign({ a: 'end' }, BAD)) + t.txt(122, 290, 'Late fee', { on: 0 }) + t.txt(410, 290, '30 dollars', { on: 0, off: '2@wrong' }, Object.assign({ a: 'end' }, B)) + t.txt(410, 290, 'none', { on: 2, wait: '@wrong' }, Object.assign({ a: 'end' }, BAD));
    s += t.paper(470, 118, 714, 230, 'The hashes at the exit', '#84749B', { on: 0, now: ['3@hashes'] }) + t.txt(700, 212, 'In the pass', { on: 0 }, B) + t.txt(930, 212, 'Now', { on: 0 }, B) + [['Report', HX[0], HX[0]], ['Bill', HX[1], 'd80f27c194be']].map(function (q, i) { var y = 262 + i * 52; return t.txt(496, y, q[0], { on: 0, now: [] }, i ? B : {}) + part(k.mono(700, y, q[1]), KP({ on: 0 })) + part(k.mono(930, y, q[2]), KP({ on: 3, wait: L(3, '@again') + i * 250 })) + (i ? t.no : t.ok)(1140, y - 8, { on: i ? 4 : 3, wait: i ? '@different' : '@compares' }); }).join('');
    s += t.paper(96, 380, 340, 190, 'The letter', '#6E86AB', { on: 0, now: ['2@letter'] }) + t.txt(122, 484, 'Looks good', { on: 2, wait: '@looks' }) + t.txt(122, 534, 'Fee: 30 dollars', { on: 0 }) + t.no(396, 526, { on: 2, wait: '@wrong' });
    s += t.ar('M450,475 H494', [506, 475], { on: 3, wait: '@exit' }) + t.paper(520, 380, 664, 190, 'The gate', RED, { on: 3, wait: '@exit', now: ['3@exit'] }) + t.txt(546, 488, 'Compare the hashes', { on: 3, off: '5@stale', wait: '@compares' }) + t.line(532, 488, 640, 'STALE: input bill changed after the check', { on: 5, wait: '@stale', now: ['5@stale'] }) + t.txt(546, 542, 'Nothing leaves', { on: 5, wait: '@nothing' }, BAD) + t.no(1140, 534, { on: 5, wait: '@nothing' });
    s += t.tag('Stale: too old', 266, 616, { on: 5, now: ['5@old'], wait: '@old' }) + t.note(1184, 616, 'Example hashes, example first date', { on: 0 }, 'end');
    return { s: s };
  };

  S[12] = function () {
    var s = '';
    s += t.paper(96, 118, 560, 300, 'The proposal', '#6E86AB', { on: 0, now: ['1@proposal'] }) + [['Payment', '162.10 dollars'], ['Pay date', 'January 12'], ['From account', 'ACC-20']].map(function (q, i) { return t.txt(122, 222 + i * 48, q[0], { on: 1, wait: L(1, '@proposal') + i * 180 }) + t.txt(630, 222 + i * 48, q[1], { on: 1, wait: L(1, '@proposal') + i * 180 }, Object.assign({ a: 'end' }, B)); }).join('') + t.line(108, 384, 536, 'WAITING_FOR_CUSTOMER', { on: 2, wait: '@waits', now: ['2@status'] });
    s += t.ar('M670,268 H774', [786, 268], { on: 1, wait: '@customer' }) + t.who(k.CAST.Helen, 960, 360, 2.2, { on: 0, now: ['1@customer', '4@customer', '6@person'] }, { pose: 'phone' }, 'The customer') + t.tag('Approves in the app', 960, 462, { on: 4, now: ['4@approves'], wait: '@approves' });
    s += t.block(96, 446, 560, 60, 'No function here moves money', '#F4E2DD', RED, { on: 3, now: ['3@no'], wait: '@no' });
    s += t.block(96, 540, 530, 70, 'The gate: did anything change?', '#DCE5F4', '#8DA3C4', { on: 5, now: ['5@gate'], wait: '@gate' }) + t.block(654, 540, 530, 70, 'The person: is the meaning right?', '#E6EFE6', GREEN, { on: 5, now: ['6@person'], wait: '@meaning' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', W = 700, l = [['"case": "C-07",', 3, '@note'], ['"status": "FOR_A_PERSON",', 3, '@note'], ['"why": "stuck: no drop for 2 rounds",', 3, '@two'], ['"open_defects": 2,', 4, '@open'], ['"draft_not_accepted": { ... }', 5, '@draft']];
    s += t.win(96, 112, W, 400, 'The note for a person', 'code', { on: 2, wait: '@start', now: ['3@note', '4@note'] }) + l.map(function (q, i) { return t.line(108, 212 + i * 60, W - 24, q[0], { on: q[1], wait: L(q[1], q[2]) + (i === 1 ? 250 : 0), now: i === 2 ? ['3@reason'] : i === 3 ? ['4@open'] : i === 4 ? ['5@draft', '6@name'] : [] }); }).join('');
    s += [0, 1, 2, 3].map(function (i) { return t.block(200, 150 + i * 88, 460, 68, 'A run that stopped', '#F4E2DD', RED, { on: i ? 1 : 0, off: '2@start', wait: i ? L(1, '@four') + i * 200 : 0 }); }).join('') + t.who(Object.assign({}, k.CAST.Victor), 1000, 400, 2.1, { on: 0, now: ['2@person', '6@person'] }, {}, 'A person') + t.tag('4 of 40 stopped', 1000, 146, { on: 1, now: ['1@four'], wait: '@four' });
    s += t.tag('A good start', 1000, 520, { on: 2, now: ['2@start'], wait: '@start' }) + t.block(96, 550, W, 62, 'The name says: do not send it', '#F4E2DD', RED, { on: 6, now: ['6@not'], wait: '@not' });
    return { s: s };
  };

  S[14] = function () {
    var s = '';
    s += ['C-07', 'C-08'].map(function (q, i) { var y = 118 + i * 170; return t.paper(96, y, 460, 146, 'Case ' + q, '#84749B', { on: 0, now: ['1@cases'] }) + [0, 1].map(function (j) { return t.block(122 + j * 208, y + 72, 196, 52, 'Run ' + (j + 1), '#F4E2DD', RED, { on: 1, wait: L(1, '@two') + (i * 2 + j) * 160 }); }).join(''); }).join('');
    s += t.block(96, 470, 460, 66, 'No other account can pay', '#fff', '#AEB8CB', { on: 2, now: ['2@no'], wait: '@no' });
    s += t.paper(600, 118, 584, 200, 'What to do?', '#6E86AB', { on: 3, wait: 0, now: ['3@action'] }) + t.txt(626, 226, 'Right: add an account', { on: 3, wait: '@add' }, G) + t.ok(1140, 218, { on: 3, wait: '@add' }) + t.txt(626, 282, 'The small model: something else', { on: 3, wait: '@small' }) + t.no(1140, 274, { on: 3, wait: '@else' });
    s += t.who(MIA, 700, 500, 1.6, { on: 0, now: ['4@mia', '5@she'] }, {}, 'Mia') + t.ar('M770,440 H894', [906, 440], { on: 4, wait: '@sends' }) + t.who(k.CAST.Victor, 1000, 500, 1.6, { on: 0, now: ['4@person'] }, {}, 'A person');
    s += t.tag('From the start', 838, 398, { on: 4, now: ['4@start'], wait: '@start' }) + t.tag('Until the helper solves it', 326, 584, { on: 5, now: ['5@solves'], wait: '@when' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', l = [['20 invented cases', 2, '@invented'], ['Only English', 2, '@english'], ['One kind of problem', 2, '@one'], ['One author: cases and rules', 3, '@author'], ['No time of a person measured', 4, '@time']];
    s += t.paper(96, 118, 560, 400, 'What the number does not say', RED, { on: 0, now: ['1@not'] }) + l.map(function (q, i) { return t.txt(156, 226 + i * 60, q[0], { on: q[1], wait: q[2] }) + part('<circle cx="132" cy="' + (218 + i * 60) + '" r="5" fill="#8793AC"/>', KP({ on: 0 })); }).join('');
    s += t.paper(690, 118, 494, 260, 'What is sure', GREEN, { on: 0, now: ['5@sure'] }) + t.txt(716, 226, 'The loop before', { on: 5, wait: '@tokens' }) + t.txt(1158, 226, '10,431', { on: 5, wait: '@tokens' }, Object.assign({ a: 'end' }, B)) + t.txt(716, 290, 'The helper now', { on: 5, wait: '@sixteen' }) + t.txt(1158, 290, '1,660', { on: 5, wait: '@sixteen' }, Object.assign({ a: 'end' }, G)) + t.txt(716, 348, 'tokens for one solved case', { on: 0 });
    s += t.who(MIA, 937, 540, 1.6, { on: 0, now: ['1@mia', '1@her'] }, {}, 'Mia') + t.tag('Better than a higher score', 376, 580, { on: 6, now: ['6@limits'], wait: '@helps' });
    return { s: s };
  };

  S[16] = function () {
    var s = '', c = [[['The same cases', 'for the old and the new helper'], 3, '@same', '#6E86AB'], [['Two numbers', 'the rules, and after reading'], 4, '@number', GREEN], [['A pass', 'one report, one state of data'], 5, '@pass', '#84749B'], [['A stopped case', 'to a person, with a reason'], 6, '@stopped', '#5E9698'], [['The limits', 'next to the result'], 7, '@limits', RED], [['The letters', 'somebody reads them'], 2, '@reads', NAVY]], at = [1, 2, 3, 4, 5, 0];
    s += c.map(function (q, i) { var x = 96 + (at[i] % 2) * 400, y = 124 + Math.floor(at[i] / 2) * 128; return ghost(x, y, 384, 96, { on: 0, off: q[1], wait: L(q[1], q[2]) }) + t.card(x, y, 384, q[0], { on: q[1], wait: q[2], now: [q[1] + q[2]] }, q[3]); }).join('') + part('<rect x="280" y="262" width="416" height="76" rx="12" fill="#FBFAF7"/>' + text(488, 307, 'Can Mia trust her number?', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2, wait: 0 }));
    s += t.who(MIA, 1050, 420, 1.9, { on: 0, now: ['1@mia', '3@she', '8@now'] }, {}, 0) + t.tag('Mia', 1050, 474, { on: 0, now: ['1@mia', '3@she', '8@now'] });
    s += t.ltag('1  Go to the task', 96, 560, { on: 8, now: ['8@task'], wait: '@task' }) + t.ltag('2  Run the work cases', 330, 560, { on: 9, now: ['9@cases'], wait: '@run' }) + t.ltag('3  Read one letter', 620, 560, { on: 10, now: ['10@letter'], wait: '@read' }) + t.ltag('4  Write one limit', 866, 560, { on: 10, now: ['10@write'], wait: '@write' });
    return { s: s };
  };
})();

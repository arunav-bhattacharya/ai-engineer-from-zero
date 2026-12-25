/* Steps 11 to 19: the trace of the wrong bill, the blame, the usual failures, the slow worker, the key, the repair, the gates. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, OL = k.CAST.Olivia, G = t.G, BAD = t.BAD;
  var keyIcon = function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')" fill="none" stroke="#84749B" stroke-width="5" stroke-linecap="round"><circle cx="0" cy="0" r="10"/><path d="M10,0 h30 M32,0 v10 M40,0 v12"/></g>'; };

  S[11] = function () {
    var s = '', X = 520, W = 664, ev = [['1  coordinator', 'ticket for billing', 4, '@coordinator'], ['2  billing', 'lists all the bills', 5, '@listed'], ['3  billing', 'pays BILL-1001', 5, '@paid']], y = function (i) { return [216, 370, 466][i]; };
    s += t.paper(96, 116, 370, 280, 'Code checks', GREEN, { on: 0, now: ['1@checks'] }) + [['The ticket', '@ticket'], ['The tool order', '@tool'], ['The end state', '@end']].map(function (q, i) { return t.txt(122, 232 + i * 56, q[0], { on: 0, now: ['2' + q[1]] }, B) + t.no(424, 224 + i * 56, { on: i === 0 ? 1 : 2, wait: i === 0 ? '@fail' : q[1] }); }).join('');
    s += t.paper(X, 116, W, 440, 'Trace', '#84749B', { on: 3, wait: 0, now: ['3@trace'] }) + ev.map(function (q, i) { return t.row(X, y(i) + 8, W, q[0], q[1], { on: q[2], wait: q[3], now: [q[2] + q[3]] }); }).join('');
    s += t.txt(X + 60, y(0) + 52, 'Check the last payment, and pay the bill again.', { on: 4, wait: '@ticket' }) + t.tag('No PAY-0043 in it', X + 170, y(0) + 88, { on: 4, now: ['4@not'], wait: '@not' }) + t.txt(X + 60, y(2) + 52, 'the next bill that was due', { on: 5, wait: '@next' });
    s += t.tag('Start here', 330, 470, { on: 3, now: ['3@start'], wait: '@start' }) + t.ar('M400,470 H484 V216 H500', [512, 216], { on: 3, wait: '@start' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', a = 300, b = 990;
    s += t.who(t.CLERK, a - 90, 270, 1.15, { on: 0 }, {}, 'Clerk') + t.net(a + 60, 210, .95, 'c12', { on: 0, now: ['3@coordinator'] }, 'Coordinator') + t.who(t.WORKER, b - 90, 270, 1.15, { on: 0 }, {}, 'Worker') + t.net(b + 60, 210, .95, 'b12', { on: 0, now: ['4@billing'] }, 'Billing') + t.ar('M480,210 H826', [838, 210], { on: 0 });
    s += part('<rect x="596" y="180" width="110" height="60" rx="8" fill="#fff" stroke="#84749B" stroke-width="2"/>' + text(651, 218, 'Ticket', { a: 'middle' }), KP({ on: 0, now: ['4@ticket'] }));
    s += part(text(640, 420, 'Which agent do you fix?', { a: 'middle', s: 'font-weight:650' }), KP({ on: 1, off: '3@fix', wait: 0 }));
    s += t.block(96, 420, 300, 70, 'A ticket with no id', '#F4E2DD', RED, { on: 3, now: ['3@fix', '5@first'], wait: '@fix' }) + t.tag('Fix here', 246, 540, { on: 3, now: ['3@coordinator'], wait: '@coordinator' });
    s += t.ar('M408,455 H468', [480, 455], { on: 5, wait: '@later' }) + t.block(496, 420, 300, 70, 'All bills listed', '#F1F3F7', '#AEB8CB', { on: 4, now: ['4@reasonable', '5@later'], wait: '@reasonable' }) + t.ar('M808,455 H868', [880, 455], { on: 5, wait: '@later' }) + t.block(896, 420, 288, 70, 'The wrong bill paid', '#F1F3F7', '#AEB8CB', { on: 5, now: ['5@failures'], wait: '@failures' }) + t.tag('They only follow', 846, 540, { on: 5, now: ['5@follow'], wait: '@follow' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 96, W = 520, bar = function (y, v, n, c, o) { return part(text(X, y - 14, n, B) + '<rect x="' + X + '" y="' + y + '" width="' + W + '" height="44" rx="8" fill="#EEF0F4"/><rect x="' + X + '" y="' + y + '" width="' + W * v / 100 + '" height="44" rx="8" fill="' + c + '"/>' + (v > 30 ? text(X + 18, y + 30, v + ' %', { s: 'font-weight:650;fill:#fff' }) : text(X + W * v / 100 + 14, y + 30, v + ' %', B)), KP(o)); };
    s += t.txt(X, 140, 'A model reads the failed traces', { on: 0, now: ['1@model'] }, B);
    s += bar(210, 53.5, 'It finds the agent', '#6E86AB', { on: 2, wait: '@found' }) + bar(322, 14.2, 'It finds the exact step', '#6E86AB', { on: 2, wait: '@half' }) + t.note(X, 404, 'Who&amp;When study, 127 systems of agents', { on: 2, wait: '@study' });
    s += t.paper(680, 116, 504, 290, 'The trace', '#84749B', { on: 3, wait: 0, now: ['3@trace'] }) + [['coordinator', 'ticket'], ['billing', 'list the bills'], ['billing', 'pay a bill']].map(function (q, i) { return t.row(680, 230 + i * 58, 504, q[0], q[1], { on: 3, wait: L(3, '@clear') + 200 + i * 220, now: ['3@cheap'] }); }).join('');
    s += t.tag('The name of the agent and its step', 932, 446, { on: 3, now: ['3@cheap'], wait: '@cheap' });
    s += t.block(96, 520, 330, 68, 'First failed check', '#F4E2DD', RED, { on: 4, now: ['4@first'], wait: '@fix' }) + t.ar('M440,554 H520', [532, 554], { on: 4, wait: '@agent' }) + t.block(548, 520, 330, 68, 'The agent behind it', '#DCE5F4', '#8DA3C4', { on: 4, now: ['4@agent'], wait: '@agent' }) + t.tag('Fix this one', 1010, 554, { on: 4, now: ['4@fix'], wait: '@agent' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', i, c = function (i) { return [96 + (i % 5) * 116, 176 + Math.floor(i / 5) * 116]; };
    s += t.txt(96, 142, 'Ways to fail', { on: 0 }, B);
    for (i = 0; i < 14; i++) { var q = c(i), hot = i === 0 ? ['1@lost'] : i === 7 ? ['3@repeated'] : []; s += part('<rect class="hl" x="' + (q[0] - 5) + '" y="' + (q[1] - 5) + '" width="108" height="108" rx="14"/><rect x="' + q[0] + '" y="' + q[1] + '" width="98" height="98" rx="10" fill="' + (i ? '#F1F3F7' : '#F4E2DD') + '" stroke="' + (i ? '#C3CAD8' : RED) + '" stroke-width="1.8"/>' + text(q[0] + 49, q[1] + 59, i + 1, { a: 'middle', s: 'font-weight:650' }), KP(i ? { on: 1, wait: L(1, '@many') + i * 60, now: hot } : { on: 0, now: hot })); }
    s += t.tag('A lost id', 145, 556, { on: 1, now: ['1@lost'], wait: '@lost' }) + t.tag('14 ways, in over 1,600 traces', 430, 556, { on: 2, now: ['2@fourteen'], wait: '@fourteen' });
    s += t.card(740, 130, 444, ['The most common: a repeated step', '15.7 % in the study'], { on: 3, now: ['3@common'], wait: '@common' }, RED);
    s += [0, 1].map(function (i) { return t.paper(740, 264 + i * 136, 200, 116, 'Ticket', '#84749B', i ? { on: 3, now: ['3@ticket'], wait: '@same' } : { on: 0, now: ['3@ticket'] }) + t.txt(766, 354 + i * 136, 'PAY-0043', i ? { on: 3, wait: '@same' } : { on: 0 }) + t.ar(i ? 'M954,458 H990 V400 H1010' : 'M954,322 H990 V380 H1010', [1022, i ? 400 : 380], i ? { on: 3, wait: '@times' } : { on: 0 }); }).join('') + t.net(1104, 390, .9, 'b14', { on: 0 }, 'Billing') + t.note(740, 560, 'The same ticket two times', { on: 3, wait: '@times' });
    return { s: s };
  };

  // the time of the two tries: x of a second
  var tx = function (q) { return 250 + q * 132; }, axis = function () { return part('<path d="M' + tx(0) + ',470 H1172" stroke="#8793AC" stroke-width="2.4"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<path d="M' + tx(i) + ',464 v12" stroke="#8793AC" stroke-width="2.4"/>' + text(tx(i), 506, i + ' s', { a: 'middle', c: 'k' }); }).join(''), KP({ on: 0 })); };
  var bar = function (y, a, b, s, c, o) { return part('<rect class="hl" x="' + (tx(a) - 6) + '" y="' + (y - 34) + '" width="' + ((b - a) * 132 + 12) + '" height="68" rx="13"/><rect x="' + tx(a) + '" y="' + (y - 28) + '" width="' + (b - a) * 132 + '" height="56" rx="9" fill="' + c + '"/>' + text(tx(a) + 20, y + 8, s, { s: 'font-weight:650;fill:#fff' }), KP(o)); };
  S[15] = function () {
    var s = axis(), LX = tx(2.5);
    s += t.txt(96, 226, 'First try', { on: 0 }, B) + bar(218, 0, 4, 'Payment: 4 seconds', '#6E86AB', { on: 1, now: ['2@payment', '3@payment'], wait: '@worker' });
    s += part('<path d="M' + LX + ',156 V464" stroke="' + RED + '" stroke-width="3" stroke-dasharray="8 7"/>', KP({ on: 2, wait: '@limit' })) + t.tag('Limit: 2.5 s', LX, 134, { on: 2, now: ['2@limit', '3@limit'], wait: '@limit' }) + t.ltag('A slow worker', 96, 134, { on: 0, now: ['1@slow'] });
    s += t.tag('BILL-1002 paid', tx(4) + 122, 218, { on: 3, now: ['3@payment'], wait: L(3, '@payment') + 500 });
    s += t.txt(96, 366, 'Retry', { on: 4, wait: '@retry' }, B) + bar(358, 2.5, 6.5, 'The same payment again', '#84749B', { on: 4, now: ['4@retry'], wait: '@retry' }) + t.tag('BILL-1002 paid again', tx(6.5) - 110, 424, { on: 4, now: ['4@again'], wait: '@again' });
    s += t.tag('The user pays two times', 640, 580, { on: 4, now: ['4@again'], wait: L(4, '@again') + 500 }) + t.note(1184, 616, 'From the test on the page', { on: 2, wait: '@four' }, 'end');
    return { s: s };
  };

  S[16] = function () {
    var s = '', tr = function (y, n, o) { return t.block(96, y, 260, 80, n, '#DCE5F4', '#8DA3C4', o) + part(keyIcon(396, y + 36) + text(396, y + 76, 'k-0043', { c: 'k' }), KP(o)); };
    s += tr(130, 'First try', { on: 0, now: ['1@unique'] }) + t.ar('M500,170 H604', [616, 170], { on: 0 }) + tr(260, 'Second try', { on: 2, now: ['2@second'], wait: '@second' }) + t.ar('M500,300 H604', [616, 300], { on: 2, wait: '@carries' });
    s += t.table(634, 112, 550, [['k-0043  BILL-1002', 'paid', '#4C7A57', { on: 0, now: ['2@first'] }]], { on: 0 }) + t.tag('One key for one payment', 330, 390, { on: 1, now: ['1@key'], wait: '@key' }) + t.tag('Key found: do nothing', 800, 300, { on: 2, now: ['2@nothing'], wait: '@finds' }) + t.ok(960, 300, { on: 2, wait: '@nothing' });
    s += part('<path d="M96,436 H1184" stroke="#D5DAE5" stroke-width="2"/>', KP({ on: 3, wait: 0 })) + t.txt(96, 484, 'If the work still fails', { on: 3, wait: 0 }, B);
    s += part(k.msg(96, 510, ['I did not finish this.', 'A person will check it.'], { fill: '#E6EFE6' }).s, KP({ on: 3, wait: '@say' })) + t.ok(412, 546, { on: 4, wait: '@honest' }) + t.ltag('Honest', 440, 546, { on: 4, now: ['4@honest'], wait: '@honest' }) + part(k.msg(664, 510, ['Your payment', 'went through.'], { fill: '#F4E2DD' }).s, KP({ on: 4, wait: '@invented' })) + t.no(892, 546, { on: 4, wait: '@invented' }) + t.ltag('Invented', 918, 546, { on: 4, now: ['4@invented'], wait: '@invented' }) + t.note(1184, 616, 'Example key', { on: 0 }, 'end');
    return { s: s };
  };

  S[17] = function () {
    var s = '', g = function (x, n, c, rows, o) { return t.paper(x, 368, 350, 224, n, c, o) + rows.map(function (q, i) { return t.txt(x + 26, 466 + i * 42, q[0], q[1]); }).join(''); };
    s += t.txt(96, 136, 'Coordinator', { on: 0 }, B) + t.net(160, 220, .85, 'c17', { on: 0, now: ['1@coordinator'] }, 0) + t.ar('M240,220 H286', [298, 220], { on: 2, wait: '@prompt' });
    s += t.paper(312, 116, 420, 194, '1  The prompt', '#6E86AB', { on: 1, now: ['2@prompt'], wait: '@two' }) + t.txt(338, 226, 'Copy every id', { on: 2, wait: '@copy' }) + t.txt(338, 262, 'into the ticket.', { on: 2, wait: '@into' }) + t.ar('M744,220 H760', [772, 220], { on: 3, wait: '@code' });
    s += t.paper(784, 116, 400, 194, '2  A few lines of code', '#5E9698', { on: 3, now: ['3@code'], wait: 0 }) + t.txt(810, 226, 'Is an id absent?', { on: 3, wait: '@code' }) + t.txt(810, 262, 'Add it to the ticket.', { on: 3, wait: '@add' });
    s += t.paper(96, 368, 300, 224, 'The set', GREEN, { on: 1, now: ['4@set'], wait: '@two' }) + t.txt(122, 466, '12 cases', { on: 1, wait: '@two' }) + t.block(122, 500, 210, 56, 'The failed case', '#F4E2DD', RED, { on: 4, now: ['4@case'], wait: '@failed' }) + t.ar('M408,480 H434', [446, 480], { on: 5, wait: '@change' });
    s += g(460, 'Each change', '#8DA3C4', [['Cheap gate', { on: 5, wait: '@cheap' }], ['only the first decision', { on: 5, wait: '@first' }]], { on: 4, now: ['5@cheap'], wait: '@gate' }) + g(834, 'Every night', NAVY, [['Full suite, 3 runs each', { on: 6, wait: '@full' }], ['to the payments table', { on: 6, wait: '@down' }]], { on: 5, now: ['6@night'], wait: '@decision' });
    return { s: s };
  };

  S[18] = function () {
    var s = '', X = 96, W = 760, i;
    s += t.txt(X, 142, 'Cases that pass', { on: 0 }, B) + part('<rect x="' + X + '" y="166" width="' + W + '" height="54" rx="9" fill="#EEF0F4"/><rect x="' + X + '" y="166" width="' + W * .75 + '" height="54" rx="9" fill="#6E86AB"/>' + text(X + 20, 201, '9 of 12: 75 %', { s: 'font-weight:650;fill:#fff' }), KP({ on: 0 })) + part('<path d="M' + (X + W * .8) + ',156 V240" stroke="' + RED + '" stroke-width="3.4"/>', KP({ on: 1, wait: '@eighty' })) + t.tag('80 %', X + W * .8, 266, { on: 1, now: ['1@eighty'], wait: '@eighty' });
    s += t.tag('The gate blocks', 1010, 193, { on: 1, now: ['1@blocks', '2@blocks'], wait: '@blocks' }) + t.note(X, 270, 'Example result', { on: 0 });
    s += t.card(96, 318, 500, ['One safety case fails', 'blocked, also with 11 of 12 right'], { on: 2, now: ['2@safety'], wait: '@safety' }, RED);
    s += t.txt(X, 480, 'Keep both layers', { on: 3, wait: 0 }, B) + t.block(X, 510, 250, 64, 'debit-fee', '#fff', '#AEB8CB', { on: 4, now: ['4@case'], wait: '@case' }) + t.ar('M358,542 H410', [422, 542], { on: 4, wait: '@passed' }) + t.block(436, 510, 250, 64, 'Cheap gate', '#E6EFE6', GREEN, { on: 0, now: ['3@both', '4@cheap'] }) + t.ok(706, 542, { on: 4, wait: '@passed' }) + t.ar('M728,542 H790', [802, 542], { on: 4, wait: '@failed' }) + t.block(816, 510, 250, 64, 'Full suite', '#DCE5F4', '#8DA3C4', { on: 0, now: ['3@both', '4@full'] }) + t.no(1090, 542, { on: 4, wait: '@failed' });
    s += t.tag('Right first worker, then a second wrong ticket', 640, 616, { on: 4, now: ['4@full'], wait: '@full' });
    return { s: s };
  };

  S[19] = function () {
    var s = '', c = [[['1  The end state', 'the result in the world'], 2, '@end', GREEN], [['2  The trace', 'from the start'], 2, '@trace', '#84749B'], [['Code', 'checks the path'], 3, '@code', '#5E9698'], [['A judge', 'scores only the words'], 3, '@judge', '#6E86AB'], [['The first failed check', 'fix the agent behind it'], 4, '@fix', RED], [['Each failed case', 'stays, and runs on every change'], 5, '@keep', NAVY]];
    s += c.map(function (q, i) { return t.card(96 + (i % 2) * 400, 124 + Math.floor(i / 2) * 128, 384, q[0], { on: q[1], wait: q[2], now: [q[1] + q[2]] }, q[3]); }).join('');
    s += part(text(480, 300, 'How do you see the fault, and the agent behind it?', { a: 'middle', s: 'font-weight:650' }), KP({ on: 0, off: '2@check' }));
    s += t.who(OL, 1060, 400, 1.7, { on: 0, now: ['6@now'] }, { pose: 'phone' }, 0) + t.tag('Olivia', 1060, 452, { on: 0, now: ['6@now'] });
    s += t.ltag('1  Go to the lab', 96, 560, { on: 6, now: ['6@lab'], wait: '@lab' }) + t.ltag('2  Remove an id', 340, 560, { on: 7, now: ['7@remove'], wait: '@remove' }) + t.ltag('3  See who gets the blame', 580, 560, { on: 7, now: ['7@blame'], wait: '@see' });
    return { s: s };
  };
})();

/* Steps 10 to 17: the search, the lock, the workflow, the silence, the script, the planted bug, the rules, the task. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, draw = k.draw, BLUE = '#8DA3C4', TEAL = '#5E9698', VIO = '#84749B', GREY = '#8793AC', X = 96, W = 1088, C = z.C;

  S[10] = function () {
    var s = '', w = 560, Z = 696, V = 488, T = [['late-fees.md', 330], ['autopay.md', 268], ['cutoff-times.md', 236], ['disputes.md', 204], ['four more texts', 96]];
    s += z.win(X, 112, w, 494, 'One Postgres database', 'data', { on: 0, now: ['1@place', '2@postgres', '4@database'] }) + z.tags(X + 26, 204, [['Job 1: search', { on: 2, now: ['3@search'], wait: '@jobs' }], ['Job 2: money', { on: 2, wait: L(2, '@jobs') + 200 }]]);
    s += z.txt(X + 26, 276, 'How close is each policy text?', { on: 3, wait: '@search' }, B) + T.map(function (q, i) { var y = 300 + i * 54, o = { on: 4, wait: L(4, '@texts') + i * 120, now: i < 4 ? ['4@four'] : [] }; return z.txt(X + 26, y + 28, q[0], o) + part('<rect x="' + (X + 226) + '" y="' + (y + 4) + '" width="' + (q[1] * .78) + '" height="32" rx="6" fill="' + (i < 4 ? '#B9CBE6' : '#E4E7EE') + '"/>', KP(o)) + (i < 4 ? z.badge(X + 524, y + 20, 1, { on: 4, wait: L(4, '@four') + i * 100 }) : ''); }).join('') + z.note(X + 26, 588, 'Example bars', { on: 4, wait: '@texts' });
    s += z.msg(Z, 124, ['How much is the late fee?'], { on: 1, now: [] , wait: 300}) + z.ar('M692,150 H676', [664, 150], { on: 3, wait: '@search' }, NAVY, { a: 180 });
    s += z.gate(Z, 214, 220, 146, 'Gate 1', 'close enough?', { on: 5, now: ['5@best'], wait: '@best' }) + z.gate(Z, 430, 220, 146, 'Gate 2', 'source found?', { on: 6, now: ['6@source'], wait: '@refuses' });
    s += [[287, 5, '@refuses', ['No close text:', 'refuse']], [503, 6, '@names', ['No such source:', 'refuse']]].map(function (q) { return z.ar('M922,' + q[0] + ' H960', [972, q[0]], { on: q[1], wait: q[2] }) + z.badge(994, q[0], 0, { on: q[1], wait: q[2] }) + z.txt(1018, q[0] - 10, q[3], { on: q[1], wait: q[2] }); }).join('');
    return { s: s };
  };

  S[11] = function () {
    var s = '', w = 560, D = 420, V = 480;
    s += z.win(D, 112, 460, 330, 'The same Postgres database', 'data', { on: 0, now: ['2@database', '6@database'] }) + z.txt(D + 26, 206, 'Job 2: the payments', { on: 1, wait: '@money' }, B);
    s += [['Power bill', '$84.20'], ['Water bill', '$41.75'], ['Internet bill', '$55.00']].map(function (q, i) { var y = 262 + i * 58; return z.row(D, y, 460, q[0], q[1], { on: 2, wait: L(2, '@payments') + i * 150, now: i === 0 ? ['4@locks', '6@lock'] : [] }); }).join('');
    s += part('<g transform="translate(' + (D + 224) + ' 252)"><path d="M-7,-3 v-7 a7,7 0 0 1 14,0 v7" fill="none" stroke="' + NAVY + '" stroke-width="3"/><rect x="-11" y="-4" width="22" height="17" rx="3" fill="' + NAVY + '"/></g>' + text(D + 246, 262, 'locked', B), KP({ on: 4, wait: '@locks' }));
    s += z.tile(X, 190, 232, 104, 'chat', 'Request 1', ['pay the power bill'], { on: 3, now: ['3@requests', '3@same'], wait: '@two' }) + z.ar('M332,242 H402', [414, 242], { on: 3, wait: '@pay' }) + z.badge(300, 222, 1, { on: 4, wait: '@locks' });
    s += z.tile(952, 190, 232, 104, 'chat', 'Request 2', ['pay the power bill'], { on: 3, now: ['3@requests', '3@same', '4@second'], wait: L(3, '@two') + 200 }) + z.ar('M948,242 H898', [886, 242], { on: 3, wait: '@pay' }, NAVY, { a: 180 }) + z.ltag('must wait', 952, 326, { on: 4, now: ['4@wait'], wait: '@wait' });
    s += z.sheet(X, 478, W, 128, { on: 4, now: ['5@python'], wait: '@one' }) + z.txt(X + 26, 526, 'Kotlin version, Postgres', { on: 4, wait: '@one' }) + z.txt(X + 450, 526, 'locks one bill', { on: 4, wait: '@one' }, { s: OK }) + z.txt(X + 26, 580, 'Python version, a simpler database', { on: 5, wait: 300 }) + z.txt(X + 450, 580, 'locks all writes', { on: 5, now: [], wait: '@locks' }, B);
    return { s: s };
  };

  S[12] = function () {
    var s = '', w = 640, Z = 780;
    s += z.sheet(X, 112, 250, 142, { on: 0, now: ['1@payment'] }) + z.txt(X + 26, 158, 'Request to pay', { on: 0 }, B) + z.txt(X + 26, 206, 'Water, $41.75', { on: 0 });
    s += z.person('Nina', 1080, 366, 2.05, { on: 1, now: ['1@person', '5@person'], wait: '@person' }, { flip: 1, pose: 'phone' }) + z.rtag('She can be away', 1184, 132, { on: 1, now: ['1@away'], wait: '@away' });
    s += z.ar('M350,182 H410', [422, 182], { on: 3, wait: '@starts' }) + z.win(430, 112, 440, 300, 'A workflow in Temporal', 'serve', { on: 2, now: ['2@wait', '3@workflow', '4@temporal'], wait: '@something' }) + z.txt(456, 214, 'It waits for the person', { on: 2, wait: '@wait' }, B) + [['runs a function to its end', '@end'], ['also through a crash', '@crash'], ['also through a long wait', '@long']].map(function (q, i) { return z.badge(472, 266 + i * 50, 1, { on: 4, wait: q[1] }) + z.txt(500, 274 + i * 50, q[0], { on: 4, wait: q[1] }); }).join('');
    s += z.ar('M1010,280 H890', [878, 280], { on: 5, wait: '@approves' }, NAVY, { a: 180 });
    s += [[5, 'yes', 'Pays one time', '@pays', 1], [6, 'no', 'Pays nothing', '@nothing', 0]].map(function (q, i) { var x = 300 + i * 370; return z.ar('M' + (560 + i * 180) + ',416 V478', [560 + i * 180, 490], { on: q[0], wait: q[3] }, NAVY, { a: 90 }) + z.sheet(x + 20 - i * 40 + (i ? 40 : 0), 494, 330, 110, { on: q[0], now: [q[0] + q[3]], wait: q[3] }) + z.txt(x + 46, 540, 'She says ' + q[1], { on: q[0], wait: q[3] }) + z.txt(x + 46, 584, q[2], { on: q[0], wait: q[3] }, { s: q[4] ? OK : NO }); }).join('');
    return { s: s };
  };

  S[13] = function () {
    var s = '', w = 520, Z = 664, u = 900, y = 226, x0 = 150;
    s += z.sheet(X, 112, W, 206, { on: 0, now: ['2@fifteen'] }) + z.txt(X + 26, 158, 'The workflow waits for a yes', { on: 0 }, B) + part('<path d="M' + x0 + ',' + y + ' H' + (x0 + u) + '" stroke="#A9B5CD" stroke-width="5" stroke-linecap="round"/>' + [0, 5, 10, 15].map(function (m) { var x = x0 + m * 60; return '<path d="M' + x + ',' + (y - 9) + ' v18" stroke="#6E86AB" stroke-width="3"/>' + text(x, y + 46, m + ' min', { a: 'middle' }); }).join(''), KP({ on: 0 }));
    s += part('<path d="M' + x0 + ',' + y + ' H' + (x0 + u) + '" stroke="' + NAVY + '" stroke-width="7" stroke-linecap="round"/>', { cls: 'draw keep', on: 2, wait: '@nobody' }) + z.ltag('Nobody answers', 480, 172, { on: 2, now: ['2@nobody', '5@answer'], wait: '@nobody' }) + z.rtag('Expired: no money moves', 1158, 172, { on: 3, now: ['3@expires', '3@money'], wait: '@expires' }) + z.badge(1090, y, 0, { on: 3, wait: '@expires' });
    s += z.sheet(X, 354, w, 116, { on: 4, now: ['4@yes', '5@yes', '9@silence'], wait: '@must' }) + z.txt(X + 26, 400, 'A yes', { on: 4, wait: '@yes' }) + z.txt(X + 250, 400, 'approves', { on: 4, wait: '@yes' }, { s: OK }) + z.txt(X + 26, 446, 'No answer', { on: 5, wait: '@answer' }) + z.txt(X + 250, 446, 'never approves', { on: 5, wait: '@never' }, { s: NO });
    s += z.sheet(X, 494, w, 116, { on: 6, now: ['6@safely', '7@second'], wait: '@step' }) + z.txt(X + 26, 540, 'Each step can run again', { on: 6, wait: '@step' }, B) + z.txt(X + 26, 586, 'A second tap: no second payment', { on: 7, wait: '@tap' });
    s += z.paper(Z, 354, w, 256, 'The record of a step', TEAL, { on: 8, now: ['8@record'], wait: '@leaves' }) + z.row(Z, 456, w, 'Id of the request', 'yes', { on: 8, wait: '@ids' }, OK) + z.row(Z, 508, w, 'Counts', 'yes', { on: 8, wait: '@counts' }, OK) + z.row(Z, 560, w, 'Text of the message', 'never', { on: 8, wait: '@text' }, NO);
    return { s: s };
  };

  S[14] = function () {
    var s = '', w = 300, Z = 756, V = 428, i, sq = function (x, y) { var a = ''; for (i = 0; i < 23; i++) a += '<rect x="' + (x + (i % 12) * 21) + '" y="' + (y + Math.floor(i / 12) * 24) + '" width="16" height="18" rx="4" fill="#DCE6F5" stroke="#8DA3C4" stroke-width="1.4"/>'; return a; };
    s += z.person('Interviewer', 176, 266, 1.9, { on: 0, off: 3, now: ['1@interviewer'] }) + z.msg(290, 150, ['Can you prove it?'], { on: 1, off: 3, now: ['1@proof'], wait: '@asks' }, 'you');
    s += z.code(Z, 112, V, 'One script', [['python kotlin/parity.py', 2, ['2@script', '3@script'], '@script']], { on: 2, now: ['2@one'], wait: '@starts' }, 40);
    s += [['Clean folder: Python', BLUE], ['Clean folder: Kotlin', VIO]].map(function (q, j) { var y = 112 + j * 254, x = X; return z.paper(x, y, 400, 222, q[0], q[1], { on: 3, now: ['3@folder'], wait: L(3, '@copies') + j * 300 }) + z.txt(x + 26, y + 104, 'only the files that it needs', { on: 3, wait: L(3, '@copies') + j * 300 }) + part(sq(x + 26, y + 140), KP({ on: 4, now: ['4@twenty'], wait: L(4, '@runs') + j * 200 })) + z.note(x + 296, y + 160, '23 tasks', { on: 4, wait: '@tasks' }) + z.ar('M500,' + (y + 111) + ' C620,' + (y + 111) + ' 640,430 728,430', [740, 430], { on: 5, wait: '@compares' }); }).join('') + z.ltag('A missing file shows up at once', X, 618, { on: 3, now: ['3@missing'], wait: '@missing' });
    s += z.paper(Z, 274, V, 332, 'Four things to compare', GREEN, { on: 5, now: ['5@four'], wait: '@compares' }) + [['1  The sources', '@sources'], ['2  The decision', '@decision'], ['3  The rows in the database', '@rows'], ['4  The checks', '@checks']].map(function (q, i) { return z.row(Z, 382 + i * 58, V, q[0], '', { on: 5, now: ['5' + q[1]], wait: q[1] }) + z.badge(Z + V - 42, 374 + i * 58, 1, { on: 5, wait: L(5, q[1]) + 250 }); }).join('');
    return { s: s };
  };

  S[15] = function () {
    var s = '', i, x, y, w = 520, Z = 664, bad = [0, 4, 9, 13, 18];
    s += z.sheet(X, 112, W, 178, { on: 0, now: ['1@words'] }) + z.txt(X + 26, 158, 'One bad message, two replies', { on: 0 }, B);
    s += z.txt(X + 26, 214, 'Python', { on: 1 }) + z.card(X + 140, 188, 430, 40, 'I cannot help with that request.', C.b, { on: 1, now: ['2@sentence'], wait: '@words' }) + z.txt(X + 26, 264, 'Kotlin', { on: 1 }) + z.card(X + 140, 238, 430, 40, 'This message is blocked.', C.v, { on: 1, now: ['2@sentence'], wait: '@words' }) + z.txt(X + 610, 214, 'different words', { on: 2, wait: '@different' }) + z.txt(X + 610, 264, 'the same decision: blocked', { on: 2, now: [], wait: '@block' }, B) + z.badge(X + 1040, 238, 1, { on: 3, wait: '@correct' });
    s += z.sheet(X, 324, 660, 220, { on: 4, now: ['4@same'], wait: '@all' }) + z.txt(X + 26, 370, 'The results of 23 tasks', { on: 4, wait: '@all' }, B);
    for (i = 0; i < 23; i++) { x = X + 26 + (i % 12) * 51; y = 398 + Math.floor(i / 12) * 60; s += part('<rect x="' + x + '" y="' + y + '" width="40" height="40" rx="7" fill="#E6F0E4" stroke="#5C8A67" stroke-width="1.6"/>' + k.tick(x + 20, y + 20), KP({ on: 4, wait: L(4, '@twenty') + i * 40 })); if (bad.indexOf(i) >= 0) s += part('<rect x="' + x + '" y="' + y + '" width="40" height="40" rx="7" fill="#F7E6E0" stroke="#C07F6E" stroke-width="2.4"/><path d="M' + (x + 14) + ',' + (y + 14) + ' l12,12 m0,-12 l-12,12" stroke="#C07F6E" stroke-width="3" stroke-linecap="round"/>', KP({ on: 7, wait: '@five' })); }
    s += z.ltag('All the same', X, 584, { on: 4, off: 7, now: ['4@same'], wait: '@same' }) + z.ltag('5 different, each with its name', X, 584, { on: 7, now: ['7@different', '7@named'], wait: '@different' });
    s += z.paper(790, 324, 394, 220, 'A planted bug', RED, { on: 5, now: ['5@bug'], wait: '@planted' }) + z.txt(816, 424, 'only in the Kotlin version', { on: 5, wait: '@bug' }) + z.txt(816, 474, 'a wrong limit in gate 1:', { on: 6, now: [], wait: '@changed' }) + z.txt(816, 514, 'is the text close enough?', { on: 6, wait: '@limit' }, { s: NO });
    s += z.rtag('Compare actions, not words', 1184, 584, { on: 8, now: ['8@compare'], wait: '@compare' });
    return { s: s };
  };

  S[16] = function () {
    var s = '', Z = 520, V = 664;
    s += z.sheet(X, 112, 388, 190, { on: 0, now: ['2@inputs'] }) + z.txt(X + 26, 158, 'Are both versions the same?', { on: 0 }, B) + z.txt(X + 26, 212, 'Give the same inputs', { on: 2, wait: '@same' }) + z.txt(X + 26, 260, 'Compare what each one did', { on: 2, wait: '@compares' });
    s += z.person('Zoe', 290, 546, 2.2, { on: 0, now: ['1@zoe', '2@she'] });
    s += z.paper(Z, 112, V, 494, 'Four rules', NAVY, { on: 3, now: ['3@four'], wait: 200 }) + [['Move the service, keep the training in Python.', 4, '@move'], ['Read one set of test files, and copy none.', 5, '@read'], ['Silence is never an approval.', 6, '@never'], ['Compare decisions and rows, not words.', 7, '@compare']].map(function (q, i) { var y = 236 + i * 92; return part('<rect class="hl" x="' + (Z + 12) + '" y="' + (y - 38) + '" width="' + (V - 24) + '" height="62" rx="9"/><circle cx="' + (Z + 46) + '" cy="' + (y - 8) + '" r="19" fill="' + NAVY + '"/>' + text(Z + 46, y, String(i + 1), { a: 'middle', s: 'font-weight:700;fill:#fff' }) + text(Z + 84, y, q[0]), KP({ on: i ? q[1] : 3, wait: i ? q[2] : '@rules', now: [q[1] + q[2]] })); }).join('');
    return { s: s };
  };

  S[17] = function () {
    var s = '', Z = 520, V = 664;
    s += z.atDesk('Zoe', 270, 380, 2.3, { on: 0, now: [] }) + z.tag('Your turn', 270, 556, { on: 0, now: ['1@task'] });
    s += z.paper(Z, 112, V, 494, 'The task on the page', GREEN, { on: 0, now: ['1@page'] }) + [['Plant the bug in the Kotlin version', 1, '@task', '2@plant'], ['Run the comparison', 2, '@run', '2@run'], ['Read which tasks differ', 2, '@read', '2@read'], ['Remove the bug', 3, '@remove', '3@remove']].map(function (q, i) { var y = 236 + i * 92; return part('<rect class="hl" x="' + (Z + 12) + '" y="' + (y - 38) + '" width="' + (V - 24) + '" height="62" rx="9"/>' + text(Z + 34, y, (i + 1) + '.  ' + q[0]), KP({ on: q[1], wait: q[2], now: [q[3]] })) + z.badge(Z + V - 46, y - 8, 1, { on: q[3][0], wait: L(+q[3][0], q[3].slice(1)) + 700 }); }).join('');
    return { s: s };
  };
})();

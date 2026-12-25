/* Steps 11 to 20: versions, tries, the shelf, near copies, Amazon and Kafka, the rules. */
(function () {
  var k = KIT, S = k.S, t = k.h, C = t.C, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, part = k.part, KP = t.KP, OL = k.CAST.Olivia, BAD = { s: 'font-weight:650;fill:#8C3B2B' }, MID = { a: 'middle', s: 'font-weight:650' }, BM = { a: 'middle', s: 'font-weight:650;fill:#8C3B2B' };
  var R = { n: 'MailRoom', x: 446, y: 440, f: 1.7, U: 118, V: 76 };

  S[11] = function () {
    var s = '';
    s += t.paper(780, 104, 404, 270, 'Search index', C.teal, { on: 0, now: [] }) + t.mono(804, 206, 'late-fees.md', { on: 0 }) + t.txt(804, 256, 'version 3', { on: 0, now: ['2@version'] }, B) + t.txt(804, 306, 'the fee is $30', { on: 0 });
    s += t.nd(96, 200, 'job: version 2', { on: 1, now: ['1@events', '2@job', '2@old'], wait: '@old' }, C.red, 230) + t.txt(120, 180, 'comes late', { on: 1, now: ['1@late'], wait: '@late' }, B) + t.ar('M338,231 H392', [404, 231], { on: 2, wait: '@worker' }) + t.nd(418, 200, 'The worker', { on: 2, now: ['2@worker'], wait: '@worker' }, NAVY, 180) + t.ar('M610,231 H752', [764, 231], { on: 2, wait: '@ignores' }, C.grey) + t.no(686, 231, { on: 2, wait: '@ignores' }) + t.txt(508, 306, '2 is older than 3', { on: 2, now: ['2@ignores'], wait: '@ignores' }, MID);
    s += t.paper(96, 420, 1088, 140, 'A job can run two times', GREEN, { on: 3, now: ['3@accept'], wait: 0 }) + t.srow(96, 518, 530, 'ok', 'Run 1 writes the three rows', { on: 3, now: ['3@two'], wait: '@two' }) + t.srow(640, 518, 530, 'ok', 'Run 2 writes the same rows', { on: 3, now: ['3@harmless'], wait: '@second' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', a = 96, b = 664, W = 520;
    s += t.paper(a, 104, W, 400, 'A broken file', C.red, { on: 0, now: ['1@broken'] }) + t.mono(a + 24, 206, 'cafe.md', { on: 0, now: ['1@file'] }) + t.txt(a + 170, 206, 'caf', { on: 2, wait: '@letter' }, B) + part('<rect x="' + (a + 206) + '" y="184" width="26" height="30" rx="5" fill="#C07F6E"/>' + k.text(a + 219, 206, '?', { a: 'middle', s: 'font-weight:650;fill:#fff' }), KP({ on: 2, now: ['2@letter'], wait: '@letter' }));
    s += t.paper(b, 104, W, 400, 'The model server restarts', C.blue, { on: 3, now: ['4@server'], wait: '@failures' }) + t.txt(b + 24, 206, 'no answer for a moment', { on: 3, wait: '@failures' });
    [1, 2, 3].forEach(function (i) { s += t.srow(a, 236 + i * 48, W, 'bad', 'try ' + i, { on: i < 2 ? 2 : i < 3 ? 2 : 5, now: ['2@fails', '5@works'], wait: i < 2 ? '@fails' : i < 3 ? '@each' : '@no' }); });
    s += t.srow(b, 284, W, 'bad', 'try 1', { on: 3, now: ['3@same'], wait: '@look' }) + t.srow(b, 332, W, 'ok', 'try 2', { on: 4, now: ['4@second', '4@works'], wait: '@second' });
    s += t.txt(a + 24, 460, 'no try helps', { on: 5, now: ['5@no'], wait: '@no' }, BAD) + t.txt(b + 24, 460, 'a second try helps', { on: 4, now: ['4@works'], wait: '@works' }, B) + t.tag('The first try looks the same for the worker', 640, 556, { on: 3, now: ['3@same'], wait: '@same' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = [96, 400, 704], j;
    s += t.txt(96, 130, 'job: cafe.md', { on: 0, now: [] }, B);
    [1, 2, 3].forEach(function (i) { s += t.nd(X[i - 1], 170, 'try ' + i, { on: i < 2 ? 0 : i, now: i < 2 ? ['2@failure'] : i < 3 ? ['3@second'] : ['4@third'], wait: i < 2 ? 0 : i < 3 ? '@waits' : '@four' }, NAVY, 160) + t.no(X[i - 1] + 80, 262, { on: i + 1, wait: ['@failure', '@second', '@third'][i - 1] }); });
    s += t.ar('M268,201 H374', [386, 201], { on: 2, wait: '@waits' }) + t.txt(326, 184, '2 s', { on: 2, now: ['2@seconds'], wait: '@two' }, MID) + t.ar('M572,201 H678', [690, 201], { on: 3, wait: '@waits' }) + t.txt(630, 184, '4 s', { on: 3, now: ['3@four'], wait: '@four' }, MID) + t.tag('limit: 3 tries', 1050, 201, { on: 1, now: ['1@limit'], wait: '@limit' });
    s += t.ar('M784,290 V330', [784, 342], { on: 4, wait: '@moves' }, C.red, { a: 90 }) + t.paper(300, 356, 884, 236, 'Dead-letter queue', C.red, { on: 4, now: ['4@place', '5@queue'], wait: '@separate' }) + t.mono(324, 458, 'cafe.md', { on: 4, now: ['4@job'], wait: '@separate' }) + t.txt(560, 458, '3 tries', { on: 4, wait: '@separate' }) + t.mono(324, 510, 'UnicodeDecodeError', { on: 4, now: ['4@error'], wait: '@text' }, { s: 'fill:#8C3B2B' }) + t.note(324, 556, 'It waits here for a person.', { on: 5, wait: '@place' });
    s += t.person(k.CAST.Tom, 180, 550, 1.7, { on: 5, now: [], wait: '@place' }, { pose: 'think' });
    return { s: s };
  };

  S[14] = function () {
    var s = '';
    s += t.person(k.CAST.Tom, 180, 330, 2.1, { on: 0, now: ['1@person'] }, { pose: 'stand' }) + t.paper(290, 104, 400, 270, 'Dead-letter queue', C.red, { on: 0, now: [] }) + t.mono(314, 206, 'cafe.md', { on: 0 }) + t.srow(290, 262, 400, 'ok', 'the cause is repaired', { on: 1, now: ['1@repairs', '1@cause'], wait: '@cause' });
    s += t.ar('M702,206 H760', [772, 206], { on: 1, wait: '@puts' }) + t.paper(786, 104, 398, 270, 'The queue', NAVY, { on: 1, now: ['1@back'], wait: '@puts' }) + t.nd(810, 176, 'cafe.md', { on: 1, now: ['1@job'], wait: '@puts' }, C.blue, 180) + t.txt(810, 292, '0 tries', { on: 1, wait: '@back' }, B) + t.ok(1130, 206, { on: 1, wait: '@back' });
    s += t.card(96, 440, 480, ['Set a limit of tries', 'three tries, then the other queue'], { on: 2, now: ['2@limit'], wait: 0 }, GREEN) + t.card(640, 440, 330, ['Without a limit', 'the broken file runs again'], { on: 3, now: ['3@without', '3@broken'], wait: '@without' }, C.red) + part('<circle class="hl" cx="1080" cy="488" r="62"/>' + k.arrow('M1108,452 A46,46 0 1 1 1052,452', [1060, 444], C.red, { a: -40 }), KP({ on: 3, now: ['3@again'], wait: '@runs' })) + t.txt(1080, 496, 'no end', { on: 3, now: ['3@end'], wait: '@end' }, BM);
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 850;
    s += t.room(R, { on: 0, now: ['1@mail'] }) + t.tick(R, 1, C.blue, { on: 0 }) + t.tick(R, 2, C.blue, { on: 0 }) + t.tick(R, 3, C.red, { on: 4, now: ['4@ticket'], wait: '@ticket' });
    s += t.put(R, 'ParcelBox', 82, 66, { on: 3, now: ['3@parcel', '5@shelf'], wait: '@goes' }, {}, 36, 18);
    s += t.put(R, 'ServiceDesk', -62, 4, { on: 0, now: [] }, { who: t.DESK }, 0, 38) + t.who(R, 40, 12, t.CL1, { on: 0, off: '2@after', now: ['2@clerks'] }, { pose: 'work' }) + t.who(R, 40, 12, t.CL2, { on: 2, off: '2@deliver', now: [], wait: '@after' }, { pose: 'work' }) + t.who(R, 40, 12, k.CAST.Leo, { on: 2, off: 4, now: [], wait: '@deliver' }, { pose: 'work' }) + t.who(R, 40, 12, k.CAST.Tom, { on: 4, now: ['4@manager', '5@manager'], wait: 0 }, { pose: 'work' }) + t.put(R, 'PackTable', 40, -18, { on: 0, now: [] }, {}, 0, 36) + t.put(R, 'ParcelBox', 40, -18, { on: 0, off: '3@goes', now: ['1@parcel', '1@address'] }, {}, 28, 18);
    s += t.paper(X, 104, 334, 224, 'No address', C.red, { on: 1, now: ['1@address'], wait: '@address' }) + [1, 2, 3].map(function (i) { return t.srow(X, 160 + i * 46, 334, 'bad', 'clerk ' + i, { on: 2, now: ['2@clerks'], wait: ['@clerks', '@after', '@deliver'][i - 1] }); }).join('');
    s += t.card(X, 356, 334, ['The shelf', 'the dead-letter queue'], { on: 3, now: ['3@shelf', '5@queue'], wait: '@shelf' }, C.red) + t.card(X, 484, 334, ['The manager', 'finds the address'], { on: 4, now: ['4@manager', '5@manager'], wait: '@manager' }, GREEN);
    return { s: s };
  };

  S[16] = function () {
    var s = '', a = 96, W = 500;
    s += t.win(a, 104, W, 300, 'Search: how do I pay?', 'chat', { on: 0, now: ['1@searches'] }) + [1, 2, 3].map(function (i) { return t.txt(a + 24, 166 + i * 56, i + '.', { on: 1, wait: '@searches' }, B) + t.txt(a + 60, 166 + i * 56, 'Pay your bill, brand ' + 'ABC'[i - 1], { on: 3, now: ['3@copies'], wait: '@copies' }); }).join('') + t.srow(a, 382, W, 'bad', 'the other pages are gone', { on: 3, now: ['3@places'], wait: '@places' });
    s += t.person(OL, 720, 230, 1.6, { on: 2, now: ['2@olivia'], wait: 0 }, { pose: 'phone' }) + [0, 1, 2, 3].map(function (i) { return t.nd(800 + (i % 2) * 196, 110 + (i >> 1) * 84, 'brand ' + 'ABCD'[i], { on: 2, now: ['2@page'], wait: '@brands' }, C.blue, 176); }).join('') + t.txt(986, 320, 'the same page 4 times', { on: 2, now: ['2@same'], wait: '@brands' }, MID);
    s += t.paper(a, 440, 1088, 170, 'MinHash', C.teal, { on: 5, now: ['5@method'], wait: '@method' }) + t.txt(120, 540, 'a text', { on: 5, now: ['5@text'], wait: '@method' }) + t.ar('M196,532 H236', [248, 532], { on: 5, wait: '@turns' }) + t.cells(262, 516, 12, 12, '#8DA3C4', { on: 5, now: ['5@numbers', '6@numbers'], wait: '@text' }) + t.txt(730, 540, '64 numbers', { on: 5, now: ['5@numbers'], wait: '@numbers' }, B) + t.txt(262, 584, 'similar texts share many of them', { on: 6, now: ['6@share'], wait: '@share' }) + t.card(880, 488, 290, ['Near copy', 'save only a link'], { on: 7, now: ['7@link'], wait: '@link' }, GREEN);
    s += t.txt(730, 380, 'The worker compares the words.', { on: 4, now: ['4@compares'], wait: '@compares' });
    return { s: s };
  };

  S[17] = function () {
    var s = '';
    s += t.paper(96, 104, 520, 160, 'Text 1', C.blue, { on: 0, now: [] }) + t.txt(120, 210, 'You can cancel', { on: 0, now: ['2@can'] }, B) + t.paper(664, 104, 520, 160, 'Text 2', C.blue, { on: 0, now: [] }) + part(k.text(688, 210, 'You can<tspan fill="#8C3B2B">not</tspan> cancel', B), KP({ on: 0, now: ['2@cannot', '4@not'] }));
    s += t.paper(96, 310, 340, 180, 'MinHash', C.teal, { on: 1, now: ['1@method'], wait: '@method' }) + t.txt(120, 412, '0.78 the same', { on: 2, now: ['2@almost'], wait: '@almost' }, B) + t.srow(96, 466, 340, 'bad', 'the trap: a near copy', { on: 2, now: ['2@same'], wait: '@same' });
    s += t.ar('M448,400 H490', [502, 400], { on: 3, wait: '@second' }) + t.paper(516, 310, 668, 180, 'The second check', NAVY, { on: 3, now: ['3@check'], wait: '@second' }) + t.txt(540, 412, 'amounts', { on: 4, now: ['4@amounts'], wait: '@amounts' }) + t.txt(700, 412, '$25', { on: 4, wait: '@amounts' }, B) + t.txt(770, 412, '$30', { on: 4, wait: '@amounts' }, B) + t.txt(540, 462, 'words', { on: 4, now: ['4@words'], wait: '@words' }) + t.txt(700, 462, 'not', { on: 4, now: ['4@not'], wait: '@not' }, B) + t.txt(770, 462, 'only', { on: 4, now: ['4@only'], wait: '@only' }, B) + t.srow(860, 440, 320, 'ok', 'both chunks stay', { on: 5, now: ['5@both'], wait: '@both' });
    s += t.card(330, 534, 620, ['Check the words that set the rule', 'before you merge two texts'], { on: 6, now: ['6@check', '6@rule'], wait: '@merge' }, GREEN);
    return { s: s };
  };

  S[18] = function () {
    var s = '', a = 96, b = 664, W = 520, Y = [212, 284, 356, 428];
    s += t.paper(a, 104, W, 380, 'In the lab', NAVY, { on: 0, now: [] }) + ['the queue', 'the worker', 'the lease', 'the dead-letter queue'].map(function (q, i) { return t.txt(a + 24, Y[i], q, { on: 0, now: i > 1 ? ['4@' + ['lease', 'exist'][i - 2]] : [] }, B); }).join('');
    s += t.paper(b, 104, W, 380, 'In the cloud, at Amazon', C.plum, { on: 1, now: ['1@cloud', '3@amazon'], wait: '@cloud' }) + t.note(b + 24, 462, 'from the documentation: we did not run it', { on: 2, now: ['2@documentation'], wait: '@documentation' });
    s += [['SQS, the queue service', 3, '@queue'], ['Lambda, a small function', 3, '@function'], ['visibility timeout', 4, '@lease'], ['dead-letter queue', 4, '@exist']].map(function (q, i) { return t.ar('M' + (a + W + 6) + ',' + (Y[i] - 8) + ' H' + (b - 20), [b - 8, Y[i] - 8], { on: q[1], wait: q[2] }) + t.txt(b + 24, Y[i], q[0], { on: q[1], now: [q[1] + q[2]], wait: q[2] }, B); }).join('');
    s += t.card(330, 526, 620, ['The rules stay', 'only the names change'], { on: 4, now: ['4@names'], wait: '@similar' }, GREEN);
    return { s: s };
  };

  S[19] = function () {
    var s = '', i;
    s += t.txt(96, 142, 'A queue', { on: 0, now: ['2@queue', '5@queue'] }, B) + t.jobs(230, 106, 6, { on: 0 }, [], 3);
    s += t.ar('M546,174 V222', [546, 234], { on: 2, wait: '@out' }, C.red, { a: 90 }) + t.tag('one bad job is out', 546, 264, { on: 2, now: ['2@bad', '5@one'], wait: '@out' }) + t.txt(800, 142, 'the rest goes on', { on: 2, now: ['2@rest'], wait: '@rest' }) + t.ok(1000, 134, { on: 2, wait: '@rest' });
    s += t.txt(96, 372, 'Kafka', { on: 0, now: ['1@kafka', '3@kafka', '6@kafka'] }, B);
    for (i = 0; i < 6; i++) s += part('<rect x="' + (230 + i * 92) + '" y="336" width="84" height="56" fill="' + (i === 2 ? '#C07F6E' : '#84749B') + '"/>' + k.text(272 + i * 92, 373, String(i + 1), { a: 'middle', s: 'font-weight:650;fill:#fff' }), KP({ on: 0, now: i === 2 ? ['1@broken', '4@bad'] : [] }));
    s += part('<path d="M456,404 l-12,20 h24 Z" fill="#2C4273"/>', KP({ on: 3, off: '4@go', wait: '@position' })) + t.txt(456, 456, 'the position', { on: 3, off: '4@go', now: ['3@position'], wait: '@position' }, MID) + part('<path d="M548,404 l-12,20 h24 Z" fill="#2C4273"/>', KP({ on: 4, wait: '@go' })) + t.txt(548, 456, 'the position', { on: 4, now: ['6@position'], wait: '@go' }, MID);
    s += t.txt(800, 372, 'a list of records', { on: 3, now: ['3@list'], wait: '@list' });
    s += t.ar('M456,330 V306 H1010 V404', [1010, 416], { on: 4, wait: '@move' }, C.red, { a: 90 }) + t.card(860, 430, 324, ['Another topic', 'record 3 waits here'], { on: 4, now: ['4@place'], wait: '@move' }, C.red);
    s += t.card(96, 540, 520, ['A queue takes out one job'], { on: 5, now: [5], wait: 0 }, C.blue) + t.card(664, 556 - 16, 520, ['Kafka moves one position'], { on: 6, now: [6], wait: 0 }, C.plum);
    return { s: s };
  };

  S[20] = function () {
    var s = '', X = 270, V = 914;
    s += t.person(OL, 164, 360, 2.2, { on: 0, now: ['1@olivia'] }, { pose: 'stand' }, 'Olivia') + t.card(X, 104, 430, ['A worker stops halfway', 'the job comes back'], { on: 0, now: ['1@worker', '2@job'] }, C.red) + t.ar('M712,152 H742', [754, 152], { on: 2, wait: '@second' }) + t.card(766, 104, 418, ['The second run', 'writes the same rows'], { on: 2, now: ['2@second', '2@same'], wait: '@second' }, GREEN);
    s += t.paper(X, 236, V, 290, 'What to remember', NAVY, { on: 3, now: [], wait: 0 });
    [['Save the file and its job together', 3, '@save', C.blue], ['One worker for each job, for a limited time', 4, '@give', C.teal], ['A second run does no harm', 5, '@make', C.plum], ['After three tries, move a bad file away', 6, '@three', C.red]].forEach(function (q, i) { var y = 340 + i * 50; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 32) + '" width="' + (V - 24) + '" height="46" rx="9"/><circle cx="' + (X + 44) + '" cy="' + (y - 8) + '" r="18" fill="' + q[3] + '"/>' + k.text(X + 44, y, String(i + 1), { a: 'middle', s: 'font-weight:650;fill:#fff' }) + k.text(X + 80, y, q[0], B), KP({ on: q[1], now: [q[1]], wait: q[2] })); });
    s += t.card(X, 552, 430, ['The lab: stop a worker'], { on: 8, now: ['8@stop'], wait: '@stop' }, GREEN) + t.ar('M712,582 H742', [754, 582], { on: 8, wait: '@count' }) + t.card(766, 552, 418, ['Then count the chunks'], { on: 8, now: ['8@count'], wait: '@count' }, C.blue);
    return { s: s };
  };
})();

/* Steps 1 to 10: the upload, the queue, the mail room, the lock, the lease, the second run. */
(function () {
  var k = KIT, S = k.S, t = k.h, C = t.C, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, part = k.part, KP = t.KP, OL = k.CAST.Olivia, BAD = { s: 'font-weight:650;fill:#8C3B2B' }, MID = { a: 'middle', s: 'font-weight:650' }, BM = { a: 'middle', s: 'font-weight:650;fill:#8C3B2B' };
  var R = { n: 'MailRoom', x: 446, y: 440, f: 1.7, U: 118, V: 76 };

  S[1] = function () {
    var s = '', i;
    s += t.person(OL, 170, 330, 2.1, { on: 0, now: ['1@olivia', '3@olivia', '4@her'] }, { pose: 'phone' }, 'Olivia') + t.win(290, 104, 894, 280, 'Help site', 'chat', { on: 0, now: ['1@site', '4@site'] }) + t.txt(314, 206, 'late-fees.md', { on: 1, now: ['1@page'], wait: '@page' }, B);
    for (i = 0; i < 3; i++) s += t.ar('M480,198 H508', [520, 198], { on: 2, wait: '@cuts' }) + t.nd(534 + i * 116, 168, String(i + 1), { on: 2, now: ['2@pieces'], wait: '@pieces' }, C.blue, 100);
    s += t.txt(314, 290, 'The slow model reads each piece', { on: 2, now: ['2@model'], wait: '@model' }) + t.bar(314, 316, 520, 18, '#E4E8EF', { on: 2, wait: '@model' }) + t.bar(314, 316, 230, 18, C.plum, { on: 2, wait: '@reads' }) + t.txt(860, 334, 'Please wait ...', { on: 3, now: ['3@waits'], wait: '@waits' }, B) + t.srow(850, 290, 330, 'bad', 'one error: all stops', { on: 3, now: ['3@error'], wait: '@error' });
    s += t.card(96, 430, 330, ['The slow work, later', 'without Olivia'], { on: 4, now: ['4@work'], wait: '@work' }, C.teal) + t.ar('M438,478 H476', [488, 478], { on: 5, wait: '@program' }) + t.card(502, 430, 270, ['A program', 'does the work'], { on: 5, now: ['5@program'], wait: '@program' }, C.plum) + t.no(806, 478, { on: 5, wait: '@stops' }) + t.card(840, 430, 344, ['It stops halfway', 'What happens to her page?'], { on: 5, now: ['5@stops', 6], wait: '@stops' }, C.red);
    return { s: s };
  };

  S[2] = function () {
    var s = '', i;
    s += t.nd(300, 110, 'a file', { on: 0, now: ['1@file'] }, C.blue, 160) + t.ar('M472,141 H680', [692, 141], { on: 0 }) + t.txt(580, 126, 'ingest', { on: 1, now: ['1@ingest'], wait: '@ingest' }, MID) + t.nd(706, 110, 'the search finds it', { on: 0, now: ['1@search'] }, C.teal, 260);
    s += t.person(OL, 170, 400, 2, { on: 0, now: ['3@olivia', '6@olivia'] }, { pose: 'wave' }, 'Olivia');
    s += t.paper(300, 226, 400, 230, 'First: the site', NAVY, { on: 2, now: ['2@site'], wait: '@two' }) + t.srow(300, 330, 400, 'ok', 'the page is saved', { on: 3, now: ['3@saves'], wait: '@first' }) + t.srow(300, 386, 400, 'ok', 'a job is in the queue', { on: 4, now: ['4@job'], wait: '@job' });
    s += t.paper(784, 226, 400, 230, 'Later: the slow part', C.grey, { on: 2, now: [], wait: '@parts' }) + t.txt(808, 330, 'cut the page, ask the model', { on: 2, wait: '@parts' }) + t.txt(808, 372, 'Olivia is not there', { on: 6, now: ['6@go'], wait: '@go' }, B);
    s += t.jobs(520, 506, 5, { on: 4, wait: '@queue' }, ['4@job', '5@waits']) + t.txt(500, 542, 'The queue', { on: 4, now: ['4@queue', '5@queue'], wait: '@queue' }, { a: 'end', s: 'font-weight:650' }) + t.note(520, 594, 'a list of work that waits', { on: 5, now: ['5@list'], wait: '@list' });
    s += t.msg(110, 126, ['Your page', 'is saved.'], { on: 6, now: ['6@answers'], wait: '@answers' });
    return { s: s };
  };

  S[3] = function () {
    var s = '';
    s += t.nd(96, 130, 'job', { on: 0, now: ['1@job'] }, C.blue, 120) + t.ar('M228,161 H262', [274, 161], { on: 0 }) + t.nd(288, 130, 'The worker', { on: 0, now: ['1@worker', '2@program'] }, NAVY, 180);
    s += t.ar('M480,161 H514', [526, 161], { on: 2, wait: '@reads' }) + t.nd(540, 130, 'file', { on: 2, now: ['2@file'], wait: '@reads' }, C.blue, 110) + t.ar('M662,161 H696', [708, 161], { on: 2, wait: '@cuts' }) + [0, 1, 2].map(function (i) { return t.nd(722, 104 + i * 76, 'chunk ' + (i + 1), { on: 2, now: ['2@chunks'], wait: '@chunks' }, C.teal, 140) + t.ar('M874,' + (135 + i * 76) + ' H916', [928, 135 + i * 76], { on: 2, wait: '@vector' }) + t.mono(942, 143 + i * 76, ['[0.12, -0.40, ...]', '[0.31, 0.08, ...]', '[-0.22, 0.17, ...]'][i], { on: 2, now: ['2@vector', '3@numbers'], wait: '@vector' }); }).join('') + t.note(942, 338, 'Example numbers', { on: 2, wait: '@vector' });
    s += t.paper(96, 380, 600, 210, 'Postgres, one transaction', NAVY, { on: 4, now: ['4@postgres', '4@transaction'], wait: '@file' }) + t.nd(120, 486, 'the file', { on: 4, now: ['4@file'], wait: '@file' }, C.blue, 200) + t.txt(346, 526, '+', { on: 4, wait: '@job' }, MID) + t.nd(372, 486, 'its job', { on: 4, now: ['4@job'], wait: '@job' }, C.blue, 200) + t.ok(620, 517, { on: 4, wait: '@transaction' });
    s += t.card(740, 380, 444, ['A file with no job', 'cannot exist'], { on: 5, now: [5], wait: '@file' }, C.red) + t.card(740, 494, 444, ['The user waits for the save', 'not for the model'], { on: 6, now: ['6@save', '6@model'], wait: '@waits' }, GREEN);
    return { s: s };
  };

  // the mail room. a: what stands in it
  var mail = function (d) { return t.room(R, { on: 0, now: d.room || [] }) + (d.ticks || '') + t.put(R, 'ServiceDesk', -62, 4, { on: 0, now: d.desk || [] }, { who: t.DESK }, 0, 38) + (d.back || '') + t.put(R, 'PackTable', 40, -18, { on: 0, now: [] }, {}, 0, 36) + (d.top || ''); };

  S[4] = function () {
    var s = '', X = 850;
    s += mail({ room: ['1@mail'], desk: ['2@desk'],
      ticks: t.tick(R, 1, C.blue, { on: 2, now: ['2@ticket', '3@ticket', '5@ticket'], wait: '@ticket' }) + t.tick(R, 2, C.blue, { on: 3, wait: '@rail' }) + t.tick(R, 3, C.blue, { on: 3, wait: '@rail' }),
      back: t.who(R, 40, 12, t.CL1, { on: 3, now: ['3@clerk', '4@clerk', '5@clerk'], wait: '@clerk' }, { pose: 'work' }), top: t.put(R, 'ParcelBox', 40, -18, { on: 4, now: ['4@parcel', '5@parcel'], wait: '@slow' }, {}, 28, 18) });
    s += t.who(R, -92, -44, OL, { on: 2, off: 3, now: ['2@visitor'], wait: 0 }, { pose: 'stand' }) + t.put(R, 'ParcelBox', -62, 4, { on: 2, off: 4, now: ['2@parcel'], wait: '@parcel' }, {}, 37, 18);
    s += t.paper(X, 104, 334, 390, 'The mail room', C.teal, { on: 1, now: ['1@mail'], wait: 0 }) + [['parcel', 'the file', 2, '@parcel', '@file'], ['ticket', 'the job', 2, '@ticket', '@job'], ['rail', 'the queue', 3, '@rail', '@job'], ['clerk', 'the worker', 3, '@clerk', '@worker']].map(function (q, i) { return t.txt(X + 24, 214 + i * 66, q[0], { on: q[2], wait: q[3] }) + t.txt(X + 126, 214 + i * 66, '=', { on: 5, wait: q[4] }) + t.txt(X + 160, 214 + i * 66, q[1], { on: 5, now: ['5' + q[4]], wait: q[4] }, B); }).join('');
    s += t.tag('front desk', 210, 600, { on: 2, now: ['2@desk'], wait: '@desk' });
    return { s: s };
  };

  S[5] = function () {
    var s = '';
    s += t.txt(96, 152, 'The queue', { on: 0, now: [] }, B) + t.jobs(230, 116, 7, { on: 0 }, ['1@job']);
    s += t.nd(960, 104, 'Worker 1', { on: 0, now: ['1@workers'] }, NAVY, 180) + t.nd(960, 236, 'Worker 2', { on: 0, now: ['1@workers'] }, C.plum, 180) + t.ar('M950,135 H890', [878, 135], { on: 1, wait: '@check' }, NAVY, { a: 180 }) + t.ar('M950,267 H822 V190', [822, 180], { on: 1, wait: '@check' }, C.plum, { a: -90 }) + t.txt(700, 260, 'both see job 1', { on: 1, now: ['1@both'], wait: '@both' }, BM);
    s += t.paper(96, 340, 1088, 230, 'Our test: 200 jobs, 4 workers', C.red, { on: 2, now: ['2@tested', '2@jobs'], wait: 0 }) + t.bar(120, 436, 1000, 34, '#C9D5E8', { on: 2, wait: '@jobs' }) + t.bar(120, 436, 845, 34, C.red, { on: 3, wait: '@ran' }) + t.txt(120, 516, '169 jobs ran more than one time', { on: 3, now: ['3@jobs', '3@more'], wait: '@jobs' }, BAD) + t.txt(1120, 516, '200', { on: 2, wait: '@jobs' }, { a: 'end', s: 'font-weight:650' });
    return { s: s };
  };

  S[6] = function () {
    var s = '';
    s += t.txt(96, 152, 'The queue', { on: 0, now: [] }, B) + t.jobs(230, 116, 7, { on: 0 }, ['2@job']);
    s += t.nd(960, 104, 'Worker 1', { on: 0, now: ['2@worker'] }, NAVY, 180) + t.nd(960, 236, 'Worker 2', { on: 0, now: ['3@worker'] }, C.plum, 180) + t.ar('M950,135 H890', [878, 135], { on: 2, wait: '@finds' }, NAVY, { a: 180 }) + part('<rect x="776" y="110" width="92" height="68" rx="12" fill="none" stroke="#2C4273" stroke-width="4"/>', KP({ on: 1, wait: '@lock' })) + t.tag('locked', 822, 206, { on: 1, now: ['1@lock', '2@locks', '3@locked'], wait: '@lock' });
    s += t.ar('M950,267 H730 V190', [730, 180], { on: 3, wait: '@next' }, C.plum, { a: -90 }) + t.txt(600, 260, 'takes job 2', { on: 3, now: ['3@takes'], wait: '@takes' }, B);
    s += t.paper(96, 340, 520, 230, 'One step in Postgres', NAVY, { on: 2, now: ['2@step'], wait: '@step' }) + t.mono(120, 446, 'FOR UPDATE', { on: 2, now: ['2@locks'], wait: '@step' }) + t.txt(330, 446, 'locks the job', { on: 2, wait: '@step' }) + t.mono(120, 510, 'SKIP LOCKED', { on: 3, now: ['3@skips'], wait: '@skips' }) + t.txt(330, 510, 'goes past it', { on: 3, wait: '@skips' });
    s += t.paper(664, 340, 520, 230, 'The same test', GREEN, { on: 4, now: ['4@test'], wait: '@test' }) + t.bar(688, 436, 472, 34, '#8FB39A', { on: 4, wait: '@each' }) + t.txt(688, 516, '200 jobs, 200 runs', { on: 4, now: ['4@exactly'], wait: '@ran' }, B);
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 270, W = 780, Y = 210;
    s += t.txt(96, Y + 8, 'Worker 1', { on: 0, now: ['1@worker', '3@worker'] }, B) + t.bar(X, Y - 26, W, 52, '#DCE4F0', { on: 1, wait: '@owns' }) + t.bar(X, Y - 26, 330, 52, NAVY, { on: 0 }) + t.txt(X + 20, Y + 8, 'works on job 1', { on: 0, now: ['1@job'] }, { s: 'font-weight:650;fill:#fff' });
    s += t.txt(X, Y - 48, '0 s', { on: 0 }, MID) + t.txt(X + W, Y - 48, '30 s', { on: 1, now: ['1@seconds'], wait: '@seconds' }, MID) + t.tag('the lease', X + W / 2, Y - 70, { on: 2, now: ['2@lease'], wait: '@lease' });
    s += t.no(X + 330, Y, { on: 3, wait: '@stops' }) + t.txt(X + 360, Y + 8, 'it stops', { on: 3, now: ['3@stops'], wait: '@stops' }, BAD);
    s += part('<path d="M' + (X + W) + ',' + (Y - 34) + ' V' + (Y + 130) + '" stroke="#C07F6E" stroke-width="3" stroke-dasharray="8 7"/>', KP({ on: 3, wait: '@ends' })) + t.txt(96, Y + 118, 'Worker 2', { on: 3, now: ['3@another'], wait: '@ends' }, B) + t.txt(X, Y + 118, 'the job is visible again', { on: 3, wait: '@ends' }) + t.ar('M' + (X + 300) + ',' + (Y + 110) + ' H' + (X + W - 22), [X + W - 10, Y + 110], { on: 3, wait: '@another' }) + t.nd(X + W + 14, Y + 79, 'job 1', { on: 3, now: ['3@gets'], wait: '@another' }, C.plum, 118);
    s += t.paper(96, 400, 1088, 190, 'How long is the lease?', C.teal, { on: 4, now: ['4@lease'], wait: 0 }) + t.txt(120, 498, 'your slowest file', { on: 4, now: ['4@slowest'], wait: 0 }) + t.bar(360, 478, 420, 26, C.plum, { on: 4, now: [], wait: 100 }) + t.txt(120, 552, 'the lease', { on: 4, wait: 200 }) + t.bar(360, 532, 700, 26, NAVY, { on: 4, now: [], wait: '@longer' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 850;
    s += mail({ room: ['1@mail'], desk: [],
      ticks: t.tick(R, 1, C.blue, { on: 0 }) + t.tick(R, 2, C.blue, { on: 0 }) + t.tick(R, 3, C.red, { on: 2, off: '2@takes', now: ['2@ticket'], wait: '@back' }),
      back: t.who(R, 40, 12, t.CL1, { on: 0, off: '1@home', now: ['1@clerk'] }, { pose: 'work' }) + t.who(R, 40, 12, t.CL2, { on: 2, now: ['2@clerk', '4@clerk'], wait: '@next' }, { pose: 'work' }), top: t.put(R, 'ParcelBox', 40, -18, { on: 0, now: ['4@parcel'] }, {}, 28, 18) });
    s += t.paper(X, 104, 334, 190, 'The clerk is gone', C.blue, { on: 1, now: ['1@home'], wait: '@home' }) + t.srow(X, 208, 334, 'ok', 'the ticket is back', { on: 2, now: ['2@ticket'], wait: '@back' }) + t.srow(X, 258, 334, 'ok', 'the next clerk', { on: 2, now: ['2@takes'], wait: '@next' });
    s += t.paper(X, 330, 334, 260, 'It fails here', C.red, { on: 3, now: ['3@fails'], wait: '@fails' }) + t.txt(X + 24, 430, 'A clerk', { on: 4, wait: 0 }, B) + t.txt(X + 24, 464, 'remembers the parcel', { on: 4, now: ['4@remembers'], wait: '@remembers' }) + t.txt(X + 24, 520, 'A worker', { on: 5, wait: 0 }, B) + t.txt(X + 24, 554, 'remembers nothing', { on: 5, now: ['5@nothing'], wait: '@remembers' });
    return { s: s };
  };

  S[9] = function () {
    var s = '';
    s += t.nd(96, 146, 'Worker 1', { on: 0, now: ['1@worker'] }, NAVY, 170) + t.ar('M278,177 H330', [342, 177], { on: 1, wait: '@saves' }) + t.nd(356, 146, 'save 3 chunks', { on: 1, now: ['1@chunks'], wait: '@saves' }, GREEN, 210) + t.ok(590, 177, { on: 1, wait: '@chunks' }) + t.ar('M614,177 H664', [676, 177], { on: 2, wait: '@stops' }) + t.no(700, 177, { on: 2, wait: '@stops' }) + t.txt(700, 130, 'it stops', { on: 2, now: ['2@stops'], wait: '@stops' }, BM) + t.nd(726, 146, 'delete the job', { on: 2, now: ['2@deletes'], wait: '@deletes' }, C.grey, 210) + t.txt(960, 186, 'not done', { on: 2, wait: '@deletes' }, BAD);
    s += t.nd(96, 276, 'Worker 2', { on: 3, now: ['3@worker'], wait: '@second' }, C.plum, 170) + t.txt(120, 248, 'the job is back', { on: 3, now: ['3@job'], wait: '@back' }) + t.ar('M278,307 H330', [342, 307], { on: 3, wait: '@runs' }) + t.nd(356, 276, 'save 3 chunks', { on: 3, now: ['3@again'], wait: '@runs' }, C.red, 210) + t.txt(590, 316, 'again', { on: 3, now: ['3@again'], wait: '@again' }, B);
    s += t.person(OL, 170, 550, 1.6, { on: 4, now: ['5@olivia'], wait: 0 }, { pose: 'think' }) + t.win(290, 400, 894, 190, 'Help site', 'chat', { on: 4, wait: 0 }) + t.txt(314, 496, 'How much is the late fee?', { on: 4, wait: 0 }, B) + t.txt(314, 546, 'Which three chunks does the search show?', { on: 5, now: ['5@search', '5@show'], wait: '@search' });
    return { s: s };
  };

  S[10] = function () {
    var s = '', a = 96, b = 664, W = 520, F = ['fee', 'when', 'pay'];
    s += t.paper(a, 104, W, 390, 'The worker only adds', C.red, { on: 0, now: ['1@shows'] }) + t.srow(a, 204, W, C.blue, 'late-fees.md: the fee', { on: 0, now: ['1@fee'] }) + t.srow(a, 250, W, C.red, 'late-fees.md: the fee', { on: 1, now: ['1@two'], wait: '@two' }) + t.srow(a, 296, W, C.blue, 'late-fees.md: the date', { on: 1, wait: '@times' });
    s += t.txt(a + 24, 372, '3 chunks became 6', { on: 2, now: ['2@six'], wait: '@six' }, B) + t.txt(a + 24, 412, 'one useful chunk fell out', { on: 2, now: ['2@fell'], wait: '@useful' }) + t.srow(a, 464, W, C.grey, 'no error', { on: 3, now: ['3@error'], wait: '@no' });
    s += t.paper(b, 104, W, 390, 'The worker replaces', GREEN, { on: 4, now: ['4@second'], wait: '@second' }) + [0, 1, 2].map(function (i) { return t.mono(b + 24, 212 + i * 56, 'late-fees.md#' + i, { on: 5, now: ['5@name', '6@names'], wait: '@name' }) + t.txt(b + 280, 212 + i * 56, 'run 1', { on: 5, off: 6, wait: '@name' }) + t.txt(b + 280, 212 + i * 56, 'run 2 replaces', { on: 6, now: ['6@replaces'], wait: '@replaces' }); }).join('') + t.txt(b + 24, 412, '3 chunks stay 3', { on: 7, now: ['7@three'], wait: 0 }, B) + t.ok(b + 480, 404, { on: 7, wait: '@stay' });
    s += t.card(330, 532, 620, ['The name = the file + the place in the file'], { on: 5, now: ['5@file', '5@place'], wait: '@made' }, NAVY);
    return { s: s };
  };
})();

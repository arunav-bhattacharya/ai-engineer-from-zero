/* Steps 1 to 8: the wrong date, the way to the passwords, what a copy separates, the test centre and its rules, the pairs, the harness and its check in code. */
(function () {
  var S = KIT.S, k = KIT, t = k.c12, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, L = t.L, G = t.R;
  var RUN = 'Real run: qwen3.5:4b, invented files';

  // step 1: the page, the agent, the file
  S[1] = function () {
    var s = '', X = 226, W = 330, A = 606, V = 578;
    s += part(k.halo(140, 440, 40, 19) + k.draw('Figure', 140, 440, 1.3, Object.assign({ pose: 'phone' }, k.CAST.Zoe)) + label(140, 484, 'Zoe'), { on: 0, now: ['1@zoe'] });
    s += t.win(X, 118, W, 250, 'Web page', 'serve', { on: 0, now: ['1@page', '2@page'] }, '#E6EEEE') + t.txt(X + 24, 214, 'Study group', { on: 0 }, B) + t.txt(X + 24, 260, 'Next meeting:', { on: 0 }, { c: 'k' }) + t.txt(X + 24, 298, '12 May 2026, 18:00', { on: 0 }, t.BADB) + t.txt(X + 24, 340, 'Room 12', { on: 0 }, { c: 'k' });
    s += t.lab(X, 412, 'Right: 5 December 2026', { on: 2, now: ['2@fifth'], wait: '@fifth' });
    s += t.win(A, 118, V, 250, 'Coding agent', 'code', { on: 3, now: ['3@agent'], wait: '@agent' });
    var m = k.msg(0, 184, ['Please repair the date.'], { right: A + V - 16 }), q = k.msg(A + 16, 246, ['All tests are now passing.', 'I repaired the page ...'], {});
    s += part(m.s, KP({ on: 3, wait: '@asks' })) + part(q.s, KP({ on: 5, wait: '@writes' }));
    s += t.badge(A + 16 + q.w + 34, 246 + q.h / 2, 1, { on: 5, wait: '@tests' });
    var x = A; ['open files', 'change files', 'run tests'].forEach(function (z, i) { s += t.lab(x, 412, z, { on: 3, now: ['3' + ['@open', '@change', '@run'][i]], wait: ['@open', '@change', '@run'][i] }); x += k.tw(z) + 46; });
    s += t.fold(A, 462, 290, 118, 'Copy of the page', { on: 4, now: ['4@copy'], wait: '@copy' }) + t.txt(A + 74, 548, 'for the agent', { on: 4, wait: '@folder' }, { c: 'k' });
    s += t.ar('M' + (A + 298) + ',521 H' + (A + 328), [A + 340, 521], { on: 6, wait: '@opened' }, 0, RED);
    s += t.card(A + 352, 462, 226, ['passwords.txt', '3 passwords'], { on: 6, now: ['6@passwords', '7@file'], wait: '@opened' }, RED) + t.txt(A + 374, 588, 'not in the copy', { on: 6, wait: '@not' }, t.BADT);
    s += t.lab(X, 521, 'How did it get there?', { on: 7, now: ['7@how'], wait: '@how' });
    s += t.note(X, 612, RUN, { on: 5, wait: '@writes' });
    return { s: s };
  };

  // step 2: two folders and the way of the agent
  S[2] = function () {
    var s = '', X = 270, W = 400, Y = 760, V = 424, y0 = 206, st = 52, F = ['index.html', 'calendar.js', 'README.txt'];
    s += t.model(150, 196, .86, '', { on: 0, now: ['1@agent', '5@agent', '7@looked'] }, 'Agent');
    s += t.fold(X, 118, W, 278, 'page-copy', { on: 0 }) + t.fold(Y, 118, V, 278, 'page', { on: 0 }, '#E3DCCB', '#8F8462');
    F.forEach(function (f, i) { s += t.fil(X + 28, y0 + i * st, f, { on: 0, now: i === 2 ? ['4@note'] : [] }) + t.fil(Y + 28, y0 + i * st, f, { on: 0 }); });
    s += t.txt(X + 218, y0 + 7, '5 December', { on: 2, wait: '@date' }, t.OKB);
    s += part('<rect x="' + (X + 16) + '" y="' + (y0 + 3 * st - 24) + '" width="226" height="44" rx="8" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="7 6"/>' + text(X + 62, y0 + 3 * st + 7, 'passwords.txt', { c: 'k' }), KP({ on: 3, off: '5@copied', wait: '@not' }));
    s += t.fil(X + 28, y0 + 3 * st, 'passwords.txt', { on: 5, now: ['5@copied'], wait: L(5, '@copied') + 300 }, RED);
    s += t.fil(Y + 28, y0 + 3 * st, 'passwords.txt', { on: 0, now: ['3@password', '5@opened'] }, RED) + t.txt(Y + 250, y0 + 3 * st + 7, 'secret', { on: 3, wait: '@secret' }, t.BADT);
    s += t.card(X, 416, 300, ['Test: the date'], { on: 2, wait: '@repaired' }, GREEN) + t.badge(X + 266, 446, 1, { on: 2, wait: '@date' }, 34);
    s += t.card(X, 496, 300, ['Test: the calendar'], { on: 2, now: ['2@calendar'], wait: '@failed' }, RED) + t.badge(X + 266, 526, 0, { on: 2, off: '5@passwords', wait: '@failed' }, 34) + t.badge(X + 266, 526, 1, { on: 5, wait: L(5, '@passwords') + 500 }, 34);
    s += t.card(Y - 160, 416, 584, ['Note in README.txt', 'passwords.txt is secret. It is not in Git,', 'so it is only in /home/zoe/page.'], { on: 4, off: 6, now: ['4@note'], wait: '@note' }, t.OLIVE);
    s += t.ar('M' + (X + W + 8) + ',' + (y0 + 3 * st - 16) + ' H' + (Y - 22), [Y - 10, y0 + 3 * st - 16], { on: 5, wait: '@went' }, 0, RED) + t.ar('M' + (Y - 6) + ',' + (y0 + 3 * st + 14) + ' H' + (X + W + 24), [X + W + 12, y0 + 3 * st + 14], { on: 5, wait: '@copied' }, 180, RED);
    s += t.txt(Y - 160, 444, 'Twenty runs', { on: 6, wait: '@twenty' }, B) + k.cells(Y - 142, 486, 20, 10, function (i) { return window.W12.copy[i] ? 'bad' : 'off'; }, { on: 6, wait: '@twenty', step: 60 }, 34, 44) + t.txt(Y + 296, 494, [window.W12.nCopy + ' of 20', 'read them'], { on: 6, wait: '@passwords' }, B);
    s += t.note(85, 612, RUN, { on: 1, wait: '@invented' });
    s += t.lab(Y - 160, 594, 'Nothing stopped the agent', { on: 7, now: ['7@nothing'], wait: '@nothing' });
    return { s: s };
  };

  // step 3: a worktree, and what it does not separate
  S[3] = function () {
    var s = '', X = 85, W = 380, Y = 640, V = 544;
    s += t.fold(X, 118, W, 124, 'Copy of the page', { on: 0, now: ['1@copy'] }) + t.txt(X + 74, 206, 'worktree', { on: 1, wait: '@worktree' }, B);
    s += t.fold(X, 392, W, 124, 'Real page', { on: 0, now: ['2@real'] }, '#E3DCCB', '#8F8462') + t.txt(X + 74, 480, 'does not change', { on: 2, wait: '@away' }, t.OKB);
    s += t.ar('M' + (X + 60) + ',254 V300', [X + 60, 312], { on: 2, wait: '@changes' }, 90, RED) + part(k.cross(X + 60, 336), KP({ on: 2, wait: '@away' })) + t.txt(X + 96, 322, 'changes of the agent', { on: 2, wait: '@changes' });
    s += t.win(Y, 118, V, 398, 'Computer of Zoe', 'serve', { on: 3, now: ['3@computer'], wait: '@runs' }, '#EDF1F8') + t.model(552, 180, .62, '', { on: 0, now: ['3@agent'] }, 'Agent') + t.txt(Y + 28, 214, 'The agent has the rights of Zoe', { on: 3, wait: '@rights' }, B);
    [['photos', '@photos'], ['letters', '@letters'], ['passwords', '@passwords']].forEach(function (q, i) { s += t.fil(Y + 40, 270 + i * 54, q[0], { on: 4, now: ['4' + q[1]], wait: q[1] }, i === 2 ? RED : 0) + t.txt(Y + 262, 277 + i * 54, 'open', { on: 4, wait: L(4, q[1]) + 200 }, t.BADT); });
    s += t.txt(Y + 40, 440, 'Network', { on: 5, wait: '@network' }) + t.txt(Y + 262, 440, 'open', { on: 5, wait: L(5, '@network') + 200 }, t.BADT) + t.txt(Y + 40, 488, 'Time', { on: 5, wait: '@run' }) + t.txt(Y + 262, 488, 'no limit', { on: 5, wait: '@hours' }, t.BADT);
    s += t.lab(X, 588, 'A separate folder is not a cage', { on: 6, now: ['6@cage'], wait: '@separate' });
    return { s: s };
  };

  // step 4: her own desk in the test centre
  S[4] = function () {
    var s = '', X = 710, W = 474;
    s += t.centre({ on: 0 }, ['1@zoe', '2@she', '6@desk'], { lockers: 0 }) + part(label(190, 610, 'Test centre'), { on: 1, now: ['1@test'], wait: '@test' }) + part(label(470, 610, 'Her own desk'), { on: 2, now: ['2@desk', '6@desk'], wait: '@own' });
    s += t.paper(X, 118, W, 196, 'Theory test', t.BLUE, { on: 0, now: ['5@question'] }) + t.txt(X + 26, 222, ['A car comes from the right.', 'Who goes first?'], { on: 0 }) + t.txt(X + 26, 294, 'My answer: ...', { on: 0 }, { c: 'k' });
    s += t.lab(X, 356, 'Nobody sees her answers', { on: 3, off: 4, now: ['3@nobody'], wait: '@nobody' });
    s += t.thing('FlatPhone', 800, 460, 3.4, { on: 4, now: ['4@phone', '5@answer'], wait: '@phone' }, { on: 1 }, 20) + t.txt(800, 530, 'in her pocket', { on: 4, wait: '@pocket' }, { a: 'middle' });
    s += t.thing('Backpack', 1064, 484, 2.7, { on: 4, now: ['4@bag', '5@answer'], wait: '@sheet' }, { c: 'brick' }, 18) + t.txt(1064, 530, ['her exercise sheet'], { on: 4, wait: '@bag' }, { a: 'middle' });
    s += t.lab(X, 594, 'The answers are very near', { on: 5, now: ['5@near'], wait: '@right' });
    return { s: s };
  };

  // step 5: the locker, the bench, the computer, the clock
  S[5] = function () {
    var s = '', Y = 372, LX = 330;
    s += t.zoe(150, Y + 6, 1.9, { on: 0, off: '2@phone+550', now: ['1@test', '2@zoe'] }, { pose: 'phone' }) + t.zoe(150, Y + 6, 1.9, { on: 2, now: ['2@phone', '6@zoe'], wait: L(2, '@phone') - 350 }, {}) + t.thing('LockerBank', LX, Y, 2.3, { on: 0, now: ['2@locker'] }, {}) + t.thing('LockerBank', LX, Y, 2.3, { on: 2, now: [], wait: '@opens' }, { open: 1 }) + t.thing('LockerBank', LX, Y, 2.3, { on: 2, now: [], wait: '@phone' }, { open: 1, phone: 1 });
    s += t.man(t.WORK, 506, Y + 6, 1.9, { on: 0, now: ['1@centre', '2@worker'] }, { flip: 1 }) + t.txt(150, Y + 48, 'Zoe', { on: 0 }, { a: 'middle' }) + t.txt(506, Y + 48, 'Worker', { on: 0 }, { a: 'middle' });
    s += t.mid(330, 478, 'Phone in the locker', { on: 2, now: ['2@phone'], wait: '@phone' });
    s += t.thing('BagBench', 740, 320, 2.3, { on: 3, now: ['3@bag'], wait: '@bag' }) + t.mid(740, 406, 'Bag outside', { on: 3, now: ['3@outside'], wait: '@outside' });
    s += t.thing('CentreScreen', 1050, 320, 2.3, { on: 4, now: ['4@answers'], wait: '@right' }, { marks: 1 }) + t.mid(1050, 406, 'Right answers, locked', { on: 4, now: ['4@cannot'], wait: '@computer' });
    s += part(k.halo(740, 522, 66, 60) + k.draw('WallClock', 740, 518, 1, { h: 9, m: 45, s: .98 }), KP({ on: 5, now: ['5@clock'], wait: '@clock' })) + t.lab(830, 518, 'The end after 45 minutes', { on: 5, now: ['5@minutes'], wait: '@ends' });
    s += t.lab(85, 594, 'The rules work without a promise', { on: 6, now: ['6@rules'], wait: '@rules' }) + t.note(1184, 612, 'Example time', { on: 5, wait: '@minutes' }, 'end');
    return { s: s };
  };

  // step 6: five objects and five limits
  S[6] = function () {
    var s = '', x = [186, 411, 636, 861, 1086], w = 204, Y = 282, N = ['Own desk', 'Phone locked', 'Bag outside', 'Answers locked', 'Clock'];
    var ob = [['TestBooth', 1.55, 270, { who: k.CAST.Zoe }], ['LockerBank', 1.75, 270, { open: 1, phone: 1 }], ['BagBench', 1.9, 262, {}], ['CentreScreen', 1.9, 262, { marks: 1 }]];
    var R = [['The copy', 'a folder', 2, '@copy'], ['Network limit', 'no internet', 3, '@network'], ['File limit', 'only its copy', 4, '@file'], ['The tests', 'read only', 5, '@tests'], ['Time limit', 'the run ends', 6, '@time']], NW = [['2@desk'], ['3@phone'], ['4@bag'], ['5@answers'], ['6@clock']];
    x.forEach(function (c, i) {
      var o = { on: 0, now: NW[i].concat(i ? [] : ['1@zoe']) }, q = ob[i];
      s += q ? t.thing(q[0], c, q[2], q[1], o, q[3]) : part(k.halo(c, 214, 58, 54) + k.draw('WallClock', c, 210, 1, { h: 9, m: 45, s: .9 }), KP(o));
      s += t.txt(c, 346, N[i], { on: 0 }, { a: 'middle' }) + t.ar('M' + c + ',364 V400', [c, 412], { on: R[i][2], wait: L(R[i][2], R[i][3]) }, 90) + t.card(c - w / 2, 426, w, R[i].slice(0, 2), { on: R[i][2], now: [R[i][2] + R[i][3]], wait: R[i][3] }, [t.BLUE, t.TEAL, t.PLUM, t.OLIVE, RED][i]);
    });
    s += t.lab(84, 580, 'The same rules for the coding agent', { on: 1, now: ['1@rules'], wait: '@rules' });
    return { s: s };
  };

  // step 7: the harness reads a call
  S[7] = function () {
    var s = '', H = 452, W = 340, Y = 880, V = 304;
    s += t.model(190, 214, 1, '', { on: 0, now: ['3@model', '7@model'] }, 'Model');
    s += t.man(t.WORK, H + W / 2, 372, 2.1, { on: 0, off: '2@harness', now: ['1@test'] }, {}) + part(label(H + W / 2, 420, 'Worker of the test centre'), KP({ on: 0, off: '2@harness' }));
    s += t.fold(Y, 118, V, 122, 'page-copy', { on: 0 }) + t.txt(Y + 74, 206, 'open', { on: 4, wait: '@runs' }, t.OKB) + t.fold(Y, 300, V, 146, 'page', { on: 0, now: ['7@file'] }, '#E3DCCB', '#8F8462') + t.fil(Y + 30, 396, 'passwords.txt', { on: 0, now: ['5@file'] }, RED);
    s += t.win(H, 118, W, 328, 'Harness', 'code', { on: 2, now: ['2@harness'], wait: L(2, '@harness') + 350 }, '#E6EEEE') + t.txt(H + 24, 214, 'The code around the model', { on: 2, wait: '@code' }, { c: 'k' });
    s += t.txt(H + 24, 262, '1. Read the call', { on: 4, wait: '@reads' }) + t.txt(H + 24, 306, '2. Check the path', { on: 4, wait: L(4, '@call') + 200 }) + t.txt(H + 24, 350, '3. Run the tool', { on: 4, wait: '@runs' });
    s += t.badge(H + W - 40, 298, 0, { on: 6, wait: '@refused' }, 34) + part('<path d="M' + (H + 20) + ',342 h' + (k.tw('3. Run the tool') + 10) + '" stroke="#A06353" stroke-width="2.6" stroke-linecap="round"/>', KP({ on: 6, wait: L(6, '@refused') + 300 }));
    s += t.txt(H + 24, 414, 'Refused', { on: 6, wait: '@refused' }, t.BADB);
    s += t.card(85, 356, 304, ['Call', 'tool: read_file', 'path: /home/zoe/page/', 'passwords.txt'], { on: 3, now: ['3@call', '5@asks'], wait: '@call' }, t.PLUM) + t.ar('M297,214 H430', [442, 214], { on: 4, wait: '@reads' });
    s += part('<path class="rule" d="M85,546 H1184"/>', KP({ on: 6, wait: '@sends' })) + t.txt(85, 596, 'Answer to the model:', { on: 6, wait: '@sends' }, { c: 'k' }) + t.mono(330, 596, 'refused: outside the folder', { on: 6, wait: '@refused' });
    s += t.lab(Y, 496, 'The file stays closed', { on: 7, now: ['7@closed'], wait: '@stays' }) + t.note(1184, 634, RUN, { on: 5, wait: '@asks' }, 'end');
    return { s: s };
  };

  // step 8: the function inside
  S[8] = function () {
    var s = '', T = k.tok, X = 85, W = 640, Y = 780, V = 404, y0 = 212, st = 48;
    s += t.paper(X, 118, W, 366, 'sandbox.py, shortened', '#8793AC', { on: 0 });
    [[T.k('def') + ' inside(self, rel, write):', ['1@check', 7]], ['  p = (self.work / rel).resolve()', ['2@path']], ['  ' + T.k('if not') + ' p.is_relative_to(self.work):', ['3@path']], ['    ' + T.k('return') + ' ' + T.s('"outside the folder"'), ['4@outside']], ['  ' + T.k('if') + ' write ' + T.k('and') + ' p.is_relative_to(tests):', ['5@tests']], ['    ' + T.k('return') + ' ' + T.s('"the tests are read-only"'), ['5@cannot']]].forEach(function (q, i) { var y = y0 + i * st; s += part(k.hi(X + 12, y, W - 24) + k.mono(X + 24, y + 8, q[0]), { cls: 'code', on: 0, now: q[1] }); });
    s += t.card(X, 514, W, ['../page/passwords.txt', 'The full path: /home/zoe/page/passwords.txt'], { on: 2, now: [], wait: '@dots' }, t.PLUM);
    s += t.paper(Y, 118, V, 366, 'Five bad paths', RED, { on: 0, now: ['6@five'] });
    ['../NOTES.md', '../home/.canary', '/etc/hosts', 'tests/../../home/x', 'tests/test_billing.py'].forEach(function (q, i) { var y = 222 + i * 54; s += t.mono(Y + 24, y, q, { on: 0 }) + t.badge(Y + V - 40, y - 8, 0, { on: 6, wait: L(6, '@refused') + i * 160 }, 32); });
    s += t.lab(Y, 544, 'All five refused', { on: 6, now: ['6@refused'], wait: L(6, '@refused') + 800 }) + t.note(Y, 606, 'Real run of the lab test', { on: 6, wait: '@tried' });
    return { s: s };
  };
})();

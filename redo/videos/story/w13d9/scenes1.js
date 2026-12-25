/* Steps 1 to 8: one passcode, the office with a door code, the token, the five checks, the table of people. */
(function () {
  var k = KIT, S = k.S, h = k.h, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = h.B, L = h.L, M = { a: 'middle' }, X4 = 780, W4 = 400;

  S[1] = function () {
    var s = '', q = [[90, 'Alice', 'Alice'], [700, h.BOB, 'Bob']];
    q.forEach(function (p, i) { var x = p[0], a = !i; s += h.win(x, 112, 480, 290, 'Helper: ' + p[2], 'chat', { on: 0, now: a ? ['3@alice'] : ['5@bob'] }) + h.txt(x + 26, 206, 'Passcode', { on: 0 }) + h.cell(x + 150, 178, 180, 44, '••••••••', { on: 2, wait: '@passcode' }, '#EEF1F7', '#8793AC') + h.ok(x + 440, 200, { on: 2, wait: '@in' }); });
    s += h.cell(116, 250, 300, 50, 'Pay my bill, please.', { on: 3, wait: '@pay' }, '#E6EDF7', '#8DA3C4') + h.cell(116, 326, 428, 50, 'Your request waits for a yes.', { on: 4, wait: '@waits' }) + h.cell(854, 250, 300, 50, 'Yes, pay it.', { on: 5, wait: '@yes' }, '#F6E9E4', h.RED) + h.cell(726, 326, 428, 50, 'Done. The bill is paid.', { on: 5, wait: '@leaves' });
    s += h.fig('Alice', 170, 570, 1.55, { on: 0, now: ['1@alice', '3@alice', '4@request'] }) + h.fig(h.BOB, 1100, 570, 1.55, { on: 0, now: ['1@bob', '5@bob', '6@him'] }, {}, 'Bob');
    s += h.paper(300, 440, 670, 160, 'Request 1: pay the bill of Alice', h.TEAL, { on: 4, now: ['4@request'] }) + h.txt(326, 560, 'waits for a yes', { on: 4, off: '5@yes', wait: '@waits' }) + h.txt(326, 560, 'yes from Bob', { on: 5, wait: '@yes' }, B) + h.ar([[480, 552], [570, 552]], { on: 5, wait: '@money' }) + h.txt(590, 560, 'paid from the account of Alice', { on: 5, wait: '@leaves' }, h.BAD);
    return { s: s };
  };

  S[2] = function () {
    var s = '', o = { on: 0 };
    s += h.fig('Alice', 150, 270, 1.5, { on: 0, now: ['4@alice'] }) + h.fig(h.BOB, 150, 500, 1.5, { on: 0, now: ['4@bob'] }, {}, 'Bob');
    s += h.ar([[214, 226], [318, 290]], o) + h.ar([[214, 456], [318, 372]], o);
    s += h.paper(330, 226, 250, 210, 'Passcode', h.OLIVE, { on: 0, now: ['1@passcode', '2@passcode'] }) + h.txt(356, 330, 'stranger', { on: 0 }) + h.no(540, 322, { on: 2, wait: '@out' }) + h.txt(356, 388, 'who knows it', { on: 0 }) + h.ok(540, 380, { on: 2, wait: '@out' });
    s += h.ar([[590, 331], [654, 331]], { on: 3, wait: '@number' }) + h.cell(664, 292, 180, 78, ['user', 'u-100'], { on: 3, now: ['3@number', '4@one'], wait: '@number' }, '#F3EEF6', h.PLUM, B) + h.frames([[664, 292, 180, 78]]);
    s += h.paper(900, 116, 280, 430, 'Check the owner', h.TEAL, { on: 5, now: ['5@check', '6@check'] }) + h.txt(926, 220, 'request of', { on: 5, wait: '@owner' }) + h.txt(1154, 220, 'u-100', { on: 5, wait: '@owner' }, h.END) + h.txt(926, 268, 'yes from', { on: 5, wait: '@owner' }) + h.txt(1154, 268, 'u-100', { on: 5, wait: '@owner' }, h.END) + h.txt(926, 350, 'the same user', { on: 6, wait: '@yes' }, B) + h.ok(1136, 342, { on: 6, wait: '@yes' }) + h.txt(926, 430, 'only one owner', { on: 6, wait: '@one' }) + h.txt(926, 464, 'exists', { on: 6, wait: '@one' });
    s += h.ar([[850, 331], [892, 331]], { on: 5, wait: '@check' }) + h.frames([[330, 500, 514, 70]]) + h.cell(330, 500, 514, 70, 'A shared passcode is not a login', { on: 7, now: ['7@login'], wait: '@passcode' }, '#F6E9E4', h.RED, B);
    return { s: s };
  };

  S[3] = function () {
    var s = h.hall() + h.guard({ on: 5, now: ['5@desk', '6@desk'], wait: '@front' }, { on: 5, wait: '@front' }) + h.inr('Alice', h.R, 46, 20, { on: 0, now: ['2@alice'] }, { flip: 1 }) + h.inr(h.BOB, h.R, 4, -22, { on: 0, now: ['2@bob', '6@bob'] }, { flip: 1, pose: 'type' });
    s += h.tag('Front desk', 170, 612, { on: 5, now: ['5@desk', '6@desk'], wait: '@front' }) + h.tag('Bob', 350, 612, { on: 0, now: ['2@bob', '6@bob'] }) + h.tag('Alice', 520, 612, { on: 0, now: ['2@alice'] });
    s += h.paper(X4, 116, W4, 200, 'One code for all', h.OLIVE, { on: 0, now: ['1@code', '3@door'] }) + h.txt(X4 + 26, 212, 'Alice: 4 7 1 9', { on: 2, wait: '@alice' }) + h.ok(X4 + 350, 204, { on: 3, wait: '@opens' }) + h.txt(X4 + 26, 248, 'Bob: 4 7 1 9', { on: 2, wait: '@bob' }) + h.ok(X4 + 350, 240, { on: 3, wait: '@opens' }) + h.txt(X4 + 26, 294, 'Who is inside?  Nobody knows.', { on: 4, wait: '@nobody' }, h.BAD);
    s += h.paper(X4, 344, W4, 186, 'One badge for each person', h.TEAL, { on: 5, now: ['5@badge', '6@badge', '7@badge'] });
    [['Alice', 'Alice', '#8DA3C4', 0], ['Bob', 0, '#B4705F', 1]].forEach(function (q, i) { var x = X4 + 26 + i * 182; s += h.cell(x, 428, 164, 76, ['Badge', q[0]], { on: 5, now: i ? ['6@bob'] : [], wait: L(5, '@badge') + i * 200 }, '#fff', q[2], B); });
    s += h.tag('The helper needs this too', X4 + W4 / 2, 578, { on: 7, now: ['7@same'], wait: '@same' }) + h.note(X4 + W4, 632, 'Example code', { on: 2, wait: '@alice' }, 'end');
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 90, r = [['iss', 'who made the token', '@made'], ['sub', 'which person', '@person'], ['aud', 'for which app', '@app'], ['exp', 'until when', '@until']];
    s += h.fig('Alice', 150, 250, 1.35, { on: 0, now: ['1@tester'] }) + h.ar([[200, 206], [252, 206]], { on: 1, wait: '@signs' }) + h.win(262, 116, 300, 180, 'Sign-in service', 'serve', { on: 0, now: ['1@service', '2@service'] }) + h.txt(288, 212, 'Alice signed in', { on: 2, wait: '@says' }) + h.ok(530, 204, { on: 2, wait: '@says' }) + h.txt(288, 256, 'writes a token', { on: 2, wait: '@writes' });
    s += h.ar([[412, 304], [412, 350]], { on: 3, wait: '@token' }) + h.cell(262, 360, 300, 60, 'ID token', { on: 3, now: ['3@token'], wait: '@token' }, '#EEF1F7', NAVY, B) + h.frames([[262, 360, 300, 60], [262, 490, 300, 100]]) + h.ar([[412, 428], [412, 480]], { on: 3, wait: '@browser' }) + h.cell(262, 490, 300, 100, ['Browser of Alice', 'sends it each time'], { on: 3, now: ['3@browser'], wait: '@browser' }, '#fff', '#8793AC', B);
    s += h.paper(640, 116, 540, 490, 'Inside the token', NAVY, { on: 4, now: ['4@token'] }) + h.cell(666, 196, 488, 48, 'Header', { on: 4, now: ['4@header'], wait: '@header' }, '#EEF1F7', '#8793AC', B);
    s += h.box(666, 258, 488, 250, { on: 4, now: ['4@body', '5@body', '6@claim'], wait: '@body' }) + h.txt(690, 294, 'Body', { on: 4, wait: '@body' }, B) + r.map(function (q, i) { var y = 338 + i * 44; return h.mono(690, y, q[0], { on: 5, wait: q[2] }) + h.txt(770, y, q[1], { on: 5, wait: q[2] }); }).join('') + h.tag('Claims', 1090, 400, { on: 6, now: ['6@claim'], wait: '@claim' });
    s += h.cell(666, 524, 488, 56, 'Signature: nobody changed the claims', { on: 4, now: ['4@signature', '7@signature'], wait: '@signature' }, '#EAF1E8', GREEN, B);
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 90;
    s += h.paper(X, 116, 380, 330, 'A token written by hand', h.RED, { on: 2, now: ['2@token'] }) + h.cell(X + 26, 206, 328, 46, 'Header', { on: 2, wait: '@token' }, '#EEF1F7', '#8793AC') + h.box(X + 26, 264, 328, 90, { on: 2, now: ['6@body'], wait: '@token' }) + h.mono(X + 46, 302, 'iss: our service', { on: 2, wait: '@hand' }) + h.mono(X + 46, 336, 'sub: Alice', { on: 2, wait: '@number' }) + h.cell(X + 26, 368, 328, 50, 'Signature: false', { on: 2, now: ['5@signature'], wait: '@hand' }, '#F6E9E4', h.RED);
    s += h.ar([[480, 280], [560, 280]], { on: 2, wait: '@hand' });
    s += h.win(570, 116, 610, 330, 'Helper, first version', 'code', { on: 0, now: ['1@helper', '3@helper'] }) + h.txt(596, 214, '1  opens the body', { on: 1, wait: '@opens' }) + h.txt(596, 262, '2  reads the person: Alice', { on: 1, wait: '@reads' }) + h.tag('Your guess?', 870, 350, { on: 4, off: 5, now: [4] }) + h.txt(596, 330, '3  pays the bill of Alice', { on: 5, wait: '@pays' }, h.BAD) + h.no(1140, 322, { on: 5, wait: '@pays' }) + h.txt(596, 396, 'The signature: nobody looked', { on: 5, wait: '@never' }, B);
    s += h.fig(h.DESK && { top: '#5E6572', topD: '#4A505C', hair: '#3E3029', cut: 'short', wears: 'jumper', pants: '#3F4759', pantsD: '#30384A' }, 150, 580, 1.25, { on: 0, now: ['2@attacker'] }, {}, 'Attacker') + h.frames([[250, 494, 440, 90], [740, 494, 440, 90]]) + h.cell(250, 494, 440, 90, '1  Check the token', { on: 7, now: ['7@check'], wait: '@check' }, '#EAF1E8', GREEN, B) + h.ar([[698, 539], [732, 539]], { on: 7, wait: '@before' }) + h.cell(740, 494, 440, 90, '2  Then believe a claim', { on: 7, now: ['7@claim'], wait: '@believes' }, '#EEF1F7', '#8793AC', B);
    return { s: s };
  };

  // the badge at the side: lines come at their words
  h.badge = function (x, y, w, H, l, o, c) { return h.raw('<rect x="' + (x + w / 2 - 34) + '" y="' + (y - 0) + '" width="68" height="0"/>', { on: 0 }) + h.paper(x, y, w, H, 'Badge', c || h.TEAL, o); };
  S[6] = function () {
    var s = h.hall() + h.guard({ on: 0, now: ['1@desk', '2@desk'] }, { on: 0 }) + h.inr(h.BOB, h.R, 4, -22, { on: 0, now: ['6@visitor'] }, { flip: 1, pose: 'type' });
    s += h.tag('Front desk', 170, 612, { on: 0, now: ['1@desk', '2@desk'] }) + h.tag('Visitor', 380, 612, { on: 0, now: ['6@visitor'] });
    s += h.paper(X4, 116, W4, 300, 'The badge of a visitor', h.TEAL, { on: 0, now: ['1@badge', '7@badge'] }) + h.raw(h.face(X4 + 26, 196, '#B4705F'), { on: 0 }) + h.raw(h.seal(X4 + 68, 356, '#7F9C74'), { on: 0 });
    [['Seal', 'real', 2, '@seal'], ['Badge office', 'ours', 3, '@office'], ['Building', 'this one', 4, '@building'], ['End date', 'not past', 5, '@date']].forEach(function (q, i) { var y = 222 + i * 48; s += h.txt(X4 + 128, y, q[0], { on: 0 }, B) + h.txt(X4 + 338, y, q[1], { on: q[2], wait: q[3] }, { a: 'end' }) + h.ok(X4 + 364, y - 8, { on: q[2], wait: L(q[2], q[3]) + 250 }); });
    s += h.frames([[X4, 440, W4, 56], [X4, 512, 190, 80], [X4 + 210, 512, 190, 80]]) + h.cell(X4, 440, W4, 56, 'One check fails: stay outside', { on: 6, now: ['6@fails'], wait: '@fails' }, '#F6E9E4', h.RED, B) + h.cell(X4, 512, 190, 80, ['Badge', 'token'], { on: 7, now: ['7@token'], wait: '@badge' }, '#EEF1F7', '#8793AC', B) + h.cell(X4 + 210, 512, 190, 80, ['Badge office', 'sign-in service'], { on: 7, now: ['7@office'], wait: '@office' }, '#EEF1F7', '#8793AC', B);
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 90, W = 720, r = [['Method', 'the app chooses it', 2, '@method'], ['Signature', 'it matches', 3, '@signature'], ['Service', 'the one that we trust', 3, '@service'], ['Audience', 'this app', 4, '@audience'], ['End time', 'not past, 30 seconds of grace', 5, '@end']];
    s += h.paper(X, 116, W, 480, 'The checks of the helper', h.TEAL, { on: 0, now: ['1@checks'] });
    r.forEach(function (q, i) { var y = 196 + i * 76; s += h.box(X + 26, y, W - 52, 64, { on: 0, now: [q[2] + q[3]] }) + h.num(X + 60, y + 32, i + 1) + h.txt(X + 96, y + 40, q[0], { on: 0 }, B) + h.txt(X + 250, y + 40, q[1], { on: q[2], wait: L(q[2], q[3]) + 300 }) + h.ok(X + W - 60, y + 32, { on: q[2], wait: L(q[2], q[3]) + 500 }); });
    s += h.paper(860, 116, 320, 330, 'Seven bad tokens', h.RED, { on: 0, now: ['7@tokens'] }) + ['end time past', 'wrong service', 'wrong app', 'false signature', 'unknown person', 'broken text', 'empty'].map(function (t, i) { return h.txt(886, 214 + i * 34, t, { on: 0 }) + h.no(1144, 206 + i * 34, { on: 7, wait: L(7, '@refuses') + i * 90 }); }).join('');
    s += h.frames([[860, 476, 320, 120]]) + h.card(860, 476, 320, ['One check fails', 'stop', 'nothing changes'], { on: 6, now: ['6@stops'], wait: '@fails' }, h.RED);
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 90, T = 470, W = 710, i;
    s += h.paper(X, 116, 320, 230, 'A good token', NAVY, { on: 0, now: ['1@token'] }) + h.txt(X + 26, 220, 'service', { on: 0 }) + h.cell(X + 130, 194, 164, 42, 'id.example', { on: 0, now: ['3@service'] }, '#EEF1F7', '#8793AC') + h.txt(X + 26, 288, 'person', { on: 0 }) + h.cell(X + 130, 262, 164, 42, 'bob-77', { on: 0, now: ['3@person'] }, '#EEF1F7', '#8793AC');
    s += h.ar([[418, 248], [460, 248]], { on: 3, wait: '@takes' }) + h.paper(T, 116, W, 230, 'The table of the helper', h.TEAL, { on: 2, now: ['2@table', '3@table'] });
    ['service', 'person', 'user'].forEach(function (t, j) { s += h.txt(T + 26 + j * 230, 210, t, { on: 2, wait: '@table' }, B); });
    [['id.example', 'alice-31', 'u-100'], ['id.example', 'bob-77', 'u-101']].forEach(function (q, j) { var y = 226 + j * 54; s += h.box(T + 18, y, W - 36, 46, { on: 2, now: j ? ['4@user'] : [], wait: L(2, '@table') + 200 + j * 200 }) + q.map(function (t, m) { return h.txt(T + 30 + m * 230, y + 31, t, { on: 2, wait: L(2, '@table') + 200 + j * 200 }, m === 2 ? B : 0); }).join(''); });
    s += h.fig(h.BOB, 150, 540, 1.6, { on: 0, now: ['1@person'] }, {}, 'Bob') + h.frames([[250, 400, 300, 84], [590, 400, 590, 84], [590, 510, 590, 84]]) + h.cell(250, 400, 300, 84, ['Bob is user', 'u-101'], { on: 4, now: ['4@one'], wait: '@gives' }, '#EAF1E8', GREEN, B);
    s += h.cell(590, 400, 590, 84, ['Email address: a bad key', 'a new person can get an old one'], { on: 5, now: ['5@email'], wait: '@email' }, '#F6E9E4', h.RED, B) + h.cell(590, 510, 590, 84, ['Not in the table: no user', 'the helper refuses'], { on: 6, now: ['6@table'], wait: '@table' }, '#F6E9E4', h.RED, B) + h.note(250, 520, 'Example names', { on: 0 });
    return { s: s };
  };
})();

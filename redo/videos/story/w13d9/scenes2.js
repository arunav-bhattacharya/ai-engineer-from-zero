/* Steps 9 to 16: the list at the desk, the false number, rules, lab and vault, the fresh sign-in, the restart, the open points, the recap. */
(function () {
  var k = KIT, S = k.S, h = k.h, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = h.B, L = h.L, M = { a: 'middle' }, X4 = 780, W4 = 400;

  S[9] = function () {
    var s = h.hall() + h.guard({ on: 0, now: ['1@desk', '2@desk', '5@desk'] }, { on: 0 }) + h.inr(h.BOB, h.R, 4, -22, { on: 0, now: ['2@bob', '4@bob'] }, { flip: 1, pose: 'type' });
    s += h.tag('Front desk', 170, 612, { on: 0, now: ['1@desk', '2@desk', '5@desk'] }) + h.tag('Bob', 380, 612, { on: 0, now: ['2@bob', '4@bob'] });
    s += h.paper(X4, 116, W4, 196, 'The list of the desk', h.TEAL, { on: 0, now: ['1@list', '3@list', '7@list'] }) + [['31', 'Alice'], ['77', 'Bob']].map(function (q, i) { var y = 194 + i * 56; return h.box(X4 + 22, y, W4 - 44, 46, { on: 0, now: i ? ['3@bob'] : [] }) + h.txt(X4 + 44, y + 31, q[0], { on: 0 }, B) + h.txt(X4 + 130, y + 31, q[1], { on: 0 }) + (i ? h.ok(X4 + 350, y + 23, { on: 3, wait: '@finds' }) : ''); }).join('');
    s += h.paper(X4, 336, 190, 180, 'Badge', GREEN, { on: 2, now: ['2@badge', '6@badge'] }) + h.txt(X4 + 95, 462, '77', { on: 2, wait: '@number' }, { a: 'middle', s: 34 }) + h.paper(X4 + 210, 336, 190, 180, 'Slip of paper', h.RED, { on: 4, now: ['4@slip', '5@slip', '7@slip'] }) + h.txt(X4 + 305, 446, '"I am Alice"', { on: 4, wait: '@alice' }, M) + h.txt(X4 + 305, 492, 'not read', { on: 5, wait: '@not' }, { a: 'middle', s: B.s, c: h.RED });
    s += h.tag('List = table', X4 + 80, 572, { on: 7, now: ['7@table'], wait: '@table' }) + h.tag('Slip = request text', X4 + 286, 572, { on: 7, now: ['7@request'], wait: '@slip' }) + h.note(X4 + W4, 628, 'Example numbers', { on: 0 }, 'end');
    return { s: s };
  };

  S[10] = function () {
    var s = '', X = 90;
    s += h.fig(h.BOB, 150, 300, 1.7, { on: 0, now: ['1@bob', '2@he'] }, {}, 'Bob');
    s += h.paper(250, 116, 400, 250, 'The request of Bob', NAVY, { on: 0, now: ['2@request'] }) + h.txt(276, 220, 'token', { on: 2, wait: '@token' }) + h.cell(400, 194, 220, 42, 'Bob, good', { on: 2, now: ['2@token', '5@token'], wait: '@token' }, '#EAF1E8', GREEN) + h.txt(276, 276, 'action', { on: 0 }) + h.cell(400, 250, 220, 42, 'approve', { on: 0 }, '#EEF1F7', '#8793AC') + h.txt(276, 332, 'user', { on: 2, wait: '@adds' }) + h.cell(400, 306, 220, 42, 'u-100, Alice', { on: 2, now: ['2@number', '3@number'], wait: '@adds' }, '#F6E9E4', h.RED);
    s += h.ar([[658, 200], [712, 200]], { on: 3 }) + h.ar([[658, 330], [690, 330], [690, 440], [712, 440]], { on: 4 });
    s += h.paper(722, 116, 458, 210, 'First version', h.RED, { on: 3, now: ['3@version'] }) + h.txt(748, 222, 'reads the user from the request', { on: 3, wait: '@reads' }) + h.txt(748, 286, 'pays the bill of Alice', { on: 3, wait: '@payment' }, h.BAD) + h.no(1140, 278, { on: 3, wait: '@payment' });
    s += h.paper(722, 356, 458, 240, 'Repaired version', GREEN, { on: 4, now: ['4@version'] }) + h.txt(748, 460, 'does not read this number', { on: 4, wait: '@never' }) + h.txt(748, 508, 'token and table: u-101, Bob', { on: 5, wait: '@table' }) + h.txt(748, 566, 'refuses', { on: 5, wait: '@bob' }, h.GOOD) + h.ok(1140, 558, { on: 5, wait: '@bob' });
    s += h.frames([[X, 420, 560, 78], [X, 518, 560, 78]]) + h.cell(X, 420, 560, 78, 'User from token and table: yes', { on: 6, now: ['6@table'], wait: '@token' }, '#EAF1E8', GREEN, B) + h.cell(X, 518, 560, 78, 'User from the request: never', { on: 6, now: ['6@never'], wait: '@never' }, '#F6E9E4', h.RED, B);
    return { s: s };
  };

  S[11] = function () {
    var s = '', X = 90, r = [['list bills', 'own user', 'no'], ['propose', 'own the bill', 'no'], ['deny', 'own the request', 'no'], ['approve', 'own the request', 'yes']];
    s += h.fig(h.BOB, 150, 250, 1.4, { on: 0, now: ['1@bob', '2@he'] }, {}, 'Bob') + h.cell(240, 116, 300, 70, ['Login', 'who he is'], { on: 2, now: ['2@login'], wait: '@login' }, '#EEF1F7', '#8793AC', B) + h.cell(240, 206, 300, 70, ['Rule', 'what he can do'], { on: 2, wait: '@what', now: ['2@what'] }, '#EAF1E8', GREEN, B) + h.frames([[240, 116, 300, 70], [240, 206, 300, 70]]);
    s += h.paper(590, 116, 590, 380, 'The rules of the helper', h.TEAL, { on: 3, now: ['3@table'] }) + ['action', 'rule', 'fresh sign-in'].map(function (t, i) { return h.txt([616, 770, 1006][i], 212, t, { on: 3 }, B); }).join('');
    r.forEach(function (q, i) { var y = 228 + i * 62, o = { on: 3, wait: L(3, '@rule') + i * 180 }; s += h.box(608, y, 554, 52, { on: 3, now: i === 3 ? ['4@approve'] : [], wait: L(3, '@rule') + i * 180 }) + h.txt(620, y + 34, q[0], o) + h.txt(770, y + 34, q[1], o) + h.txt(1006, y + 34, q[2], o); });
    s += h.paper(X, 326, 450, 270, 'Bob sends a yes for', h.RED, { on: 0, now: ['5@answer', '6@answer'] }) + h.txt(X + 26, 420, 'the request of Alice', { on: 1, wait: '@payment' }) + h.txt(X + 26, 452, '"not your request"', { on: 5, wait: '@not#2' }, h.BAD) + h.txt(X + 26, 498, 'a request that does not exist', { on: 6, wait: '@exist' }) + h.txt(X + 26, 530, '"not your request"', { on: 6, wait: '@same' }, h.BAD) + h.txt(X + 26, 574, 'He learns nothing.', { on: 7, wait: '@learn' }, B);
    s += h.frames([[590, 520, 590, 76]]) + h.cell(590, 520, 590, 76, 'An action without a rule: refused', { on: 8, now: ['8@action'], wait: '@without' }, '#F6E9E4', h.RED, B);
    return { s: s };
  };

  S[12] = function () {
    var s = h.hall() + h.guard({ on: 0, now: ['4@desk'] }, { on: 0 }) + h.inr(h.BOB, h.R, 12, 34, { on: 0, now: ['2@bob'] }, {}) + h.inr('Alice', h.R, 78, 24, { on: 0, now: ['3@alice', '5@she'] }, { pose: 'type' });
    s += h.tag('Front desk', 170, 612, { on: 0, now: ['4@desk'] }) + h.tag('Bob', 350, 612, { on: 0, now: ['2@bob'] }) + h.tag('Alice', 520, 612, { on: 0, now: ['3@alice', '5@she'] });
    s += h.paper(X4, 116, W4, 170, 'Lab', h.OLIVE, { on: 0, now: ['2@lab'] }) + h.txt(X4 + 26, 222, 'Alice', { on: 2, wait: '@lab' }) + h.ok(X4 + 350, 214, { on: 2, wait: '@lab' }) + h.txt(X4 + 26, 262, 'Bob', { on: 2, wait: '@lab' }) + h.ok(X4 + 350, 254, { on: 2, wait: '@lab' });
    s += h.paper(X4, 310, W4, 216, 'Vault', h.PLUM, { on: 2, now: ['2@vault', '3@vault', '5@vault'] }) + h.txt(X4 + 26, 414, 'Bob', { on: 2, wait: '@not' }) + h.no(X4 + 350, 406, { on: 2, wait: '@not' }) + h.txt(X4 + 26, 456, 'Alice, morning badge', { on: 4, wait: '@morning' }) + h.no(X4 + 350, 448, { on: 4, wait: '@long' }) + h.txt(X4 + 26, 498, 'Alice, badge again', { on: 5, wait: '@again' }, B) + h.ok(X4 + 350, 490, { on: 5, wait: '@again' });
    s += h.tag('Door = rule', X4 + 86, 582, { on: 6, now: ['6@rule'], wait: '@door' }) + h.tag('Vault = payment', X4 + 296, 582, { on: 6, now: ['6@payment'], wait: '@vault' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 250, Y = 250, x = function (m) { return 1130 - m * 38; };
    s += h.fig('Alice', 150, 300, 1.6, { on: 0, now: ['1@alice', '3@she', '4@she'] });
    s += h.paper(X, 116, 930, 300, 'The last sign-in of Alice', h.TEAL, { on: 0, now: ['1@signed'] }) + h.raw('<rect x="' + x(5) + '" y="206" width="' + (x(0) - x(5)) + '" height="86" rx="8" fill="#DDEBDD"/>', { on: 2, wait: '@five' }) + h.txt((x(5) + x(0)) / 2, 236, 'last 5 minutes', { on: 2, wait: '@five' }, M) + h.raw('<path d="M' + x(22) + ',292 H' + (x(0) + 24) + '" stroke="#8793AC" stroke-width="4" stroke-linecap="round"/>', { on: 0 }) + h.txt(x(0), 330, 'now', { on: 0 }, M) + h.txt(x(20), 330, '20 minutes ago', { on: 1, wait: '@twenty' }, M);
    s += h.raw('<circle cx="' + x(20) + '" cy="292" r="12" fill="' + h.RED + '"/>', { on: 1, wait: '@twenty' }) + h.raw('<circle cx="' + x(.6) + '" cy="292" r="12" fill="' + GREEN + '"/>', { on: 4, wait: '@again' });
    s += h.txt(X + 26, 390, 'Read her bills: yes', { on: 3, wait: '@read' }, B) + h.txt(600, 390, 'Pay: sign in again', { on: 2, off: '4@yes', wait: '@refuses' }, h.BAD) + h.txt(600, 390, 'Pay: yes', { on: 4, wait: '@payment' }, h.GOOD) + h.txt(1154, 390, 'Thief, later: no payment', { on: 5, wait: '@pay' }, h.END);
    [['1  Token', 'five checks', '@token'], ['2  User', 'the table', '@user'], ['3  Rule', 'owner, fresh', '@rule'], ['4  Act', 'pay the bill', '@act']].forEach(function (q, i) { var a = 90 + i * 280; s += h.frames([[a, 470, 250, 104]]) + h.cell(a, 470, 250, 104, [q[0], q[1]], { on: 0, now: ['6' + q[2]] }, i === 3 ? '#EAF1E8' : '#EEF1F7', i === 3 ? GREEN : '#8793AC', B); if (i) s += h.ar([[a - 27, 522], [a - 4, 522]], { on: 0 }); });
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 90, w = [['Helper runs', 90, 0, 0], ['Stop', 400, 3, '@stops'], ['Helper runs again', 620, 3, '@starts']];
    s += h.cell(90, 126, 290, 72, 'Helper runs', { on: 0, now: ['1@program'] }, '#EEF1F7', '#8793AC', B) + h.frames([[430, 126, 150, 72], [630, 126, 290, 72]]) + h.cell(430, 126, 150, 72, 'Stop', { on: 3, now: ['3@stops'], wait: '@stops' }, '#F6E9E4', h.RED, B) + h.cell(630, 126, 290, 72, 'Helper runs again', { on: 3, now: ['3@starts'], wait: '@starts' }, '#EEF1F7', '#8793AC', B) + h.ar([[386, 162], [424, 162]], { on: 3, wait: '@stops' }) + h.ar([[586, 162], [624, 162]], { on: 3, wait: '@starts' });
    s += h.fig('Zoe', 1080, 196, .95, { on: 0, now: ['2@zoe', '3@she'] }, {}, 0);
    s += h.paper(X, 232, 830, 160, 'The file with the requests', h.TEAL, { on: 0, now: ['2@file'] }) + h.box(X + 26, 316, 778, 56, { on: 1, now: ['1@request', '3@request'], wait: '@request' }) + h.txt(X + 48, 352, 'Request 1: pay the bill of Alice', { on: 1, wait: '@request' }) + h.txt(X + 780, 352, 'waits', { on: 1, off: '4@yes', wait: '@request' }, h.END) + h.txt(X + 780, 352, 'paid', { on: 4, wait: '@payment' }, { a: 'end', s: B.s, c: GREEN });
    s += h.fig('Alice', 1080, 350, .95, { on: 0, now: ['4@alice'] });
    s += h.paper(X, 424, 380, 180, 'A yes for request 1', NAVY, { on: 4, now: ['4@yes', '5@yes'] }) + h.txt(X + 26, 530, 'first yes: pays', { on: 4, wait: '@yes' }) + h.ok(X + 344, 522, { on: 4, wait: '@payment' }) + h.txt(X + 26, 576, 'second yes: pays nothing', { on: 5, wait: '@second' }) + h.no(X + 344, 568, { on: 5, wait: '@nothing' });
    s += h.paper(500, 424, 680, 180, 'The log of refusals', h.PLUM, { on: 6, now: ['6@log'] }) + h.txt(526, 530, 'user u-101', { on: 6, wait: '@user' }) + h.txt(720, 530, 'reason: not your request', { on: 6, wait: '@reason' }) + h.txt(526, 576, 'token: never in the log', { on: 6, wait: '@never' }, h.BAD);
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 90, bar = function (y, m, o) { var q = '', i; for (i = 0; i < 10; i++) q += '<rect x="' + (X + 26 + i * 44) + '" y="' + y + '" width="36" height="36" rx="7" fill="' + (i < m ? '#7F9C74' : '#E3C3B9') + '"/>'; return h.raw(q, o); };
    s += h.paper(X, 116, 500, 330, 'Ten test cases', h.TEAL, { on: 0, now: ['1@cases'] }) + h.txt(X + 26, 214, 'First version', { on: 0 }) + bar(230, 3, { on: 2, wait: '@three' }) + h.txt(X + 474, 214, '3 of 10', { on: 2, wait: '@three' }, h.END) + h.txt(X + 26, 320, 'Repaired version', { on: 0 }) + bar(336, 10, { on: 2, wait: '@ten' }) + h.txt(X + 474, 320, '10 of 10', { on: 2, wait: '@ten' }, h.END) + h.raw([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return [230, 336].map(function (y) { return '<rect x="' + (X + 26 + i * 44) + '" y="' + y + '" width="36" height="36" rx="7" fill="none" stroke="#C3CAD8" stroke-width="1.5"/>'; }).join(''); }).join(''), { on: 0 }) + h.txt(X + 26, 420, 'Old attack tests: 8 of 8 hold', { on: 3, wait: '@attack' }, B);
    s += h.paper(630, 116, 550, 480, 'Open points, for the real host', h.RED, { on: 4, now: ['4@everything', '7@list'] });
    [['The files go away at a stop', 'Test: stop it, then read the request', 5, '@files'], ['The keys of the service change', 'Test: change a key, then sign in', 6, '@keys']].forEach(function (q, i) { var y = 206 + i * 150; s += h.box(656, y, 498, 126, { on: q[2], now: [q[2] + q[3]] }) + h.txt(680, y + 46, q[0], { on: q[2], wait: q[3] }, B) + h.txt(680, y + 92, q[1], { on: 7, wait: L(7, '@test') + i * 250 }) ; });
    s += h.txt(656, 556, 'A list of gaps is part of the result.', { on: 7, wait: '@list' }, B);
    s += h.fig('Zoe', 150, 580, 1.25, { on: 0, now: ['1@zoe', '3@she', '7@zoe'] }, {}, 0) + h.frames([[230, 480, 360, 94]]) + h.card(230, 480, 360, ['Her own computer', 'cannot prove everything'], { on: 4, now: ['4@computer'], wait: '@computer' });
    return { s: s };
  };

  S[16] = function () {
    var s = '', X = 330, W = 850, r = [['Token', 'who signed in, after five checks', 2, '@token'], ['Table', 'which user of the helper', 3, '@table'], ['Rule', 'what this user can do', 3, '@rule'], ['Money', 'only after a fresh sign-in', 4, '@money'], ['A token is text', 'a thief can copy it, so it must end soon', 5, '@text']];
    s += h.fig(h.BOB, 180, 276, 1.5, { on: 0, now: ['1@bob'] }, {}, 'Bob') + h.frames([[80, 352, 210, 94]]) + h.card(80, 352, 210, ['Bob says yes', 'refused'], { on: 1, wait: '@yes', now: ['1@money'] }, h.RED) + h.fig('Zoe', 180, 590, 1.25, { on: 0, now: ['7@take'] }, {}, 0);
    r.forEach(function (q, i) { var y = 112 + i * 72; s += h.box(X, y, W, 62, { on: 0, now: [q[2] + q[3]] }) + h.num(X + 36, y + 31, i + 1) + h.txt(X + 74, y + 39, q[0], { on: 0 }, B) + h.txt(X + 290, y + 39, q[1], { on: q[2], wait: L(q[2], q[3]) + 250 }); });
    s += h.paper(X, 482, W, 128, 'Your task', NAVY, { on: 7, now: ['7@take', '8@run'] }) + h.txt(X + 26, 584, 'Close the seven gaps', { on: 7, wait: '@close' }) + h.ar([[X + 270, 576], [X + 330, 576]], { on: 8, wait: '@until' }) + h.txt(X + 350, 584, '10 of 10 cases hold', { on: 8, wait: '@ten' }, B);
    return { s: s };
  };
})();

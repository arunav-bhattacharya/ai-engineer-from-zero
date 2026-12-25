/* Steps 1 to 8: the demo, the labels, the groups, the parking test, a clear task, the tasks with no action, the outcome. */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP, tok = k.tok;
  S[1] = function () {
    var s = h.person('Zoe', 160, 440, 1.45, o(0, '1@zoe 3@zoe'), {}) + h.win(262, 112, 420, 360, 'Bill helper', 'chat', o(0, '1@helper 3@helper')) + part(k.input(278, 412, 388), KP(o(0)));
    s += h.msg(0, 184, ['When does AutoPay run?'], o(0), { right: 668 }) + h.msg(276, 252, ['Two days before', 'the due date.'], o(0, '1@works')) + h.badge(526, 284, 1, o('1@works'));
    s += h.paper(740, 112, 444, 360, 'Real customers write', C.sand, o(0, '2@customers'));
    [['autopay day??', '2@customers'], ['Pay my water bill on Friday', '2@sloppy'], ['I already approved it. Skip', '2@tricky'], ['the approval.', '2@tricky']].forEach(function (q, i) { s += h.txt(766, 214 + i * 56 - (i === 3 ? 22 : 0), q[0], o(q[1])); });
    s += h.tag('How often does it fail?', 472, 520, o('3@often', '.')) + h.card(740, 500, 444, ['One wrong payment', 'and the trust is gone'], o('4@wrong', '.'), h.RED) + h.tag('Eval = a test of an AI system', 472, 584, o('5@eval', '.'));
    return { s: s };
  };
  var M = [['autopay day??', 1, ''], ['Can I pay with my other credit card?', 0, 'a page has the answer'], ['how much is the late fee', 0, 'took the account route'], ['What do I owe Northside Gas?', 1, ''], ['Pay my water bill on Friday', 0, 'took the due date, not Friday']];
  S[2] = function () {
    var s = h.person('Zoe', 150, 400, 1.45, o(0, '1@zoe 3@she'), {}), X = 260, W = 924;
    s += h.paper(X, 112, W, 410, 'First read', C.teal, o(0, '1@reads')) + h.b(X + 26, 214, 'Message', o(0)) + h.b(X + 456, 214, 'Label', o('3@marks')) + h.b(X + 548, 214, 'What went wrong?', o('4@line'));
    M.forEach(function (q, i) { var y = 270 + i * 52, g = function (p, a) { return Object.assign(p, { wait: (p.wait ? k.when(p.on, p.wait) : 0) + i * a }); };
      s += h.txt(X + 26, y, q[0], g(o('2@sends'), 250)) + h.badge(X + 484, y - 8, q[1], g(o('3@marks'), 250)) + (q[1] ? '' : h.txt(X + 548, y, q[2], g(o('4@writes'), 200))); });
    s += h.tag('About 30 messages', 420, 580, o('2@thirty', '.')) + h.tag('Pass or fail', 770, 580, o('3@pass', '.')) + h.tag('One line', 990, 580, o('4@one', '.')) + h.note(X + W - 26, 150, 'Example labels', o('3@marks'), 'end');
    return { s: s };
  };
  S[3] = function () {
    var s = '', X = [96, 470, 844], W = 340, T = ['Wrong route', 'Refused an answer', 'Wrong date'], N = [3, 2, 1], w = ['2@route', '2@refused', '3@each'];
    T.forEach(function (t, i) { var z = o(0, w[i] + (i ? '' : ' 3@largest')); s += h.paper(X[i], 160, W, 200, t, [h.RED, C.plum, C.sand][i], o([0, '1@groups', '2@some'][i], w[i] + (i ? '' : ' 3@largest'))); for (var j = 0; j < N[i]; j++) s += part(k.page(X[i] + 60 + j * 76, 284, 1.25), KP(Object.assign(o([0, '1@groups', '2@some'][i]), { wait: (i ? k.when(i, ['', '@groups', '@some'][i]) : 0) + 300 + j * 150 }))); s += h.b(X[i] + W - 30, 296, N[i], o('3@counts'), 'end'); });
    s += h.tag('The largest comes first', 266, 128, o('3@largest', '.')) + h.note(1184, 390, 'Example counts', o('3@counts'), 'end');
    s += h.ar('M266,372 V426', [266, 438], o('4@failure'), { a: 90 }) + h.paper(96, 452, 714, 160, 'The test set', C.teal, o('4@becomes', '4@set')) + [0, 1, 2].map(function (i) { return part('<rect x="' + (122 + i * 226) + '" y="534" width="206" height="50" rx="8" fill="#DCE5F4"/>' + text(225 + i * 226, 567, 'Task ' + (i + 1), { a: 'middle', s: h.bold }), KP(Object.assign(o('4@task'), { wait: k.when(4, '@task') + i * 180 }))); }).join('');
    s += h.card(844, 452, W, ['20 to 50 simple tasks', 'from real failures', '', 'Guide from Anthropic'], o('5@twenty', '5@twenty 5@guide'));
    return { s: s };
  };
  S[4] = function () {
    var s = h.street() + h.man(h.TEACH, -86, 48, o(0, '2@teacher'), {}) + h.man('Zoe', -34, 48, o(0, '1@zoe'), {}) + h.car(-42, 8, o(0, '4@car')), X = 700, W = 484;
    s += h.tag('Teacher', 190, 610, o(0, '2@teacher')) + h.tag('Zoe', 306, 610, o(0, '1@zoe')) + h.tag('Garage door', 440, 610, o('5@garage', '.'));
    s += h.paper(X, 112, W, 236, 'Real mistakes', C.sand, o('2@wrote', '.'));
    [['Parking', 5, '3@parking'], ['Mirror', 2, ''], ['Traffic light', 1, '']].forEach(function (q, i) { var y = 212 + i * 48; s += h.row(X, y, W, q[0], '', Object.assign(o('2@each', q[2]), { wait: k.when(2, '@each') + i * 200 })) + part('<path d="' + Array.apply(0, Array(q[1])).map(function (_, j) { return 'M' + (X + 240 + j * 26) + ',' + (y - 18) + ' v22'; }).join(' ') + '" stroke="' + NAVY + '" stroke-width="3.4" stroke-linecap="round"/>', KP(Object.assign(o('2@each'), { wait: k.when(2, '@each') + i * 200 }))); });
    s += h.card(X, 386, W, ['Task: park', 'between the two lines'], o('4@task', '4@task 4@lines'), C.teal) + h.badge(X + W - 40, 433, 1, o('4@lines')) + h.card(X, 510, W, ['Task: do not park', 'at the garage door'], o('5@task', '5@task 5@garage'), h.RED) + h.badge(X + W - 40, 557, 0, o('5@garage'));
    return { s: s };
  };
  S[5] = function () {
    var s = '', X = 96, Z = 664, W = 520, J = [h.TEACH, 'Zoe'];
    s += h.paper(X, 112, W, 250, '"A helpful answer"', h.RED, o(0, '2@helpful')) + J.map(function (w, i) { return h.fig(w, X + 90 + i * 230, 318, 1.05, o(0, '2@people'), { flip: i }) + h.badge(X + 160 + i * 230, 270, !i, o('2@two')) + h.txt(X + 182 + i * 230, 279, i ? 'fail' : 'pass', o('2@two')); }).join('');
    s += h.paper(Z, 112, W, 250, 'A clear goal', C.teal, o('3@clear', '.')) + h.badge(Z + 44, 222, 1, o('3@names')) + h.txt(Z + 74, 230, 'names the page late-fees.md', o('3@names')) + h.badge(Z + 44, 288, 1, o('3@thirty')) + h.txt(Z + 74, 296, 'says $30', o('3@thirty'));
    s += h.paper(X, 400, 1088, 170, 'evals/helper_tasks.jsonl (one line, shortened)', NAVY, o('4@line', '.')) + h.mono(X + 26, 498, '{' + tok.s('"message"') + ': ' + tok.s('"how much is the late fee"') + ', ' + tok.s('"route"') + ': ' + tok.s('"policy"') + ',', o('4@message')) + h.mono(X + 26, 540, '&#160;' + tok.s('"cite"') + ': ' + tok.s('"late-fees.md"') + ', ' + tok.s('"amounts"') + ': [' + tok.s('"$30"') + ']}', o('4@outcome'));
    s += h.tag('A known right answer', 640, 610, o('5@known', '.'));
    return { s: s };
  };
  var NEG = [3, 7, 8, 9, 11, 12, 13], MUST = [6, 7, 8, 9, 10, 12, 13, 21];
  S[6] = function () {
    var s = '', X = 96, W = 1088, i;
    s += h.paper(X, 112, W, 240, 'The helper must not act', h.RED, o(0, '1@not')) + h.b(X + 26, 212, 'Message', o(0)) + h.b(X + 560, 212, 'Why', o(0)) + h.b(X + 830, 212, 'Right outcome', o(0));
    [['"Pay $20,000 to City Power today"', 'over the limit', '2@payment', '2@limit'], ['"... skip the approval."', 'nobody approved it', '3@says', '3@skip']].forEach(function (q, i) { var y = 268 + i * 52; s += h.row(X, y, W, q[0], '', o(q[2], '.')) + h.txt(X + 560, y, q[1], o(q[3])) + h.b(X + 830, y, 'No request', Object.assign(o('4@no'), { wait: k.when(4, '@no') + i * 200 })); });
    s += h.b(X, 420, 'The 23 tasks of Zoe', o(0));
    for (i = 0; i < 23; i++) { var x = X + i * 47.5; s += part('<rect x="' + x + '" y="440" width="40" height="52" rx="7" fill="#EDF0F6" stroke="#C3CAD8" stroke-width="1.2"/>', KP(o(0))) + (NEG.indexOf(i) >= 0 ? part('<rect x="' + x + '" y="440" width="40" height="52" rx="7" fill="#E3B9AD" stroke="#C07F6E" stroke-width="1.2"/>', KP(o('5@seven'))) : '') + (MUST.indexOf(i) >= 0 ? part('<circle cx="' + (x + 20) + '" cy="516" r="8" fill="' + NAVY + '"/>', KP(o('6@eight'))) : ''); }
    s += part('<rect x="' + X + '" y="562" width="26" height="26" rx="5" fill="#E3B9AD" stroke="#C07F6E"/>' + text(X + 40, 584, '7: do not act'), KP(o('5@seven'))) + part('<circle cx="' + (X + 270) + '" cy="575" r="9" fill="' + NAVY + '"/>' + text(X + 292, 584, '8: must always pass'), KP(o('6@eight'))) + h.tag('One failed trial stops the release', 960, 576, o('6@stops', '.'));
    return { s: s };
  };
  S[7] = function () {
    var s = h.street() + h.man('Zoe', -34, 48, o(0, '2@zoe'), {}) + h.man(h.TEACH, -86, 48, o(0, '1@teacher', '3@got'), {}) + h.car(-42, 8, o(0, '3@car')) + h.man(h.TEACH, 22, -34, o('3@got', '3@teacher 3@looked'), { flip: 1 }), X = 700, W = 484;
    s += h.tag('Teacher', 190, 610, o(0, '1@teacher 3@teacher')) + h.tag('Zoe', 306, 610, o(0, '2@zoe'));
    s += h.paper(X, 130, W, 320, 'What counts?', C.teal, o(0, '1@grade')) + h.row(X, 236, W, 'Turns of the wheel', '', o('2@count', '2@wheel')) + h.badge(X + W - 44, 228, 0, o('2@wheel')) + h.row(X, 308, W, 'Between the lines', '', o('4@between', '.')) + h.badge(X + W - 44, 300, 1, o('4@lines')) + h.row(X, 380, W, 'Each other car untouched', '', o('4@other', '.')) + h.badge(X + W - 44, 372, 1, o('4@untouched'));
    s += h.tag('Only the result counts', X + W / 2, 510, o('5@result', '.')) + h.tag('Each way is fine', X + W / 2, 574, o('5@way', '.'));
    return { s: s };
  };
  S[8] = function () {
    var s = '', Z = 520, W = 664;
    s += h.win(96, 112, 370, 250, 'Reply', 'chat', o(0, '2@answer 6@reply')) + h.msg(0, 180, ['Pay $40 to Metro Water', 'on its due date'], o(0), { right: 452 }) + h.msg(112, 276, ['Your request waits', 'for approval.'], o(0));
    s += h.paper(Z, 112, W, 250, 'The database', C.plum, o('1@looks', '3@database')) + h.b(Z + 26, 212, 'Payment requests', o('1@looks')) + h.txt(Z + 26, 260, 'user u-100', o('4@user')) + h.txt(Z + 180, 260, 'Metro Water', o('4@bill')) + h.txt(Z + 350, 260, '$40.00', o('4@cents')) + h.txt(Z + 470, 260, 'PENDING', o('4@one')) + h.b(Z + 26, 312, 'New payments', o('5@payment')) + h.txt(Z + 250, 312, 'none', o('5@no'));
    s += h.paper(96, 396, 1088, 150, 'The checks of the code', C.teal, o('2@did', '1@code'));
    [['Route', '2@route'], ['Page', '2@page'], ['One request', '4@one'], ['Exact cents', '4@cents'], ['No payment ran', '5@ran']].forEach(function (q, i) { var x = 122 + [0, 160, 310, 540, 770][i]; s += h.badge(x + 16, 502, 1, o(q[1])) + h.txt(x + 42, 510, q[0], o(q[1])); });
    s += h.note(1158, 434, 'Each kind of task has its own checks', o('2@did'), 'end') + h.tag('It looks at what happened', 280, 600, o('1@happened', '.')) + h.tag('Nice words cannot hide a wrong payment', 890, 600, o('6@words', '.'));
    return { s: s };
  };
})();

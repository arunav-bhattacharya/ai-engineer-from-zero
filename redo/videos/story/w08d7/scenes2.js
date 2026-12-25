/* Steps 10 to 17: the key, the new date, the receipt with nothing left, the test script, many tries, the model, the design, the summary. */
(function () {
  var k = KIT, S = k.S, t = k.z, W = k.w8, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok;
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B';

  // a request and its key
  var req = function (x, y, title, date, code, o, od, oc) { return t.paper(x, y, 330, 262, title, NAVY, o) + [['user', 'u-100'], ['bill', 'BILL-1001'], ['amount', '$84.20']].map(function (q, i) { return t.row(x, y + 96 + i * 44, 330, q[0], q[1], o); }).join('') + t.row(x, y + 228, 330, 'date', date, od) + (code ? t.v(x + 165, y + 272, y + 312, oc) + k.part('<rect class="hl" x="' + (x + 34) + '" y="' + (y + 314) + '" width="262" height="60" rx="13"/><rect x="' + (x + 40) + '" y="' + (y + 320) + '" width="250" height="48" rx="9" fill="#E6ECF6" stroke="' + NAVY + '" stroke-width="1.6"/>' + k.text(x + 165, y + 352, code, { a: 'middle', s: 'font-weight:650' }), t.KP(oc)) : ''); };

  S[10] = function () {
    var s = t.person('Alice', 150, 330, 1.3, A(['1@alice', '3@she']), {}) + t.msg(230, 128, ['Pay my power bill.'], A(), { fill: '#DCE5F4' }) + t.msg(230, 196, ['Did it work?', 'Pay it tomorrow.'], N(2, '@tomorrow'), { fill: '#DCE5F4' }) + t.tag('yes', 262, 300, O(3, '@yes')) + t.tag('yes', 340, 300, O(3, '@both'));
    s += req(500, 112, 'The request', 'the due date', 'Key: 1', A(['4@guard', '5@user']), A(['2@tomorrow']), N(5, '@key', ['6@key']));
    s += t.paper(884, 112, 300, 200, 'Payments', SAGE, A()) + t.row(884, 212, 300, 'BILL-1001', '$84.20', A(['6@first'])) + t.ar('M804,456 H1034 V336', [1034, 324], O(6, '@comes'), NAVY, { a: -90 });
    s += t.tag('Same key: the first payment', 1016, 516, N(6, '@returns')) + t.tag('Nothing new', 1016, 572, N(6, '@nothing')) + t.note(230, 572, 'A short code in the real tool', O(5, '@key'));
    return { s: s };
  };

  S[11] = function () {
    var s = req(96, 112, 'First request', 'the due date', 'Key: 1', A(), A(), A()) + req(470, 112, 'Second request', 'tomorrow', 'Key: 2', A(), A(['4@date']), N(4, '@key'));
    s += t.b(860, 140, 'Chats that paid one bill twice', A()) + t.txt(860, 186, 'Only the key', A()) + t.bar(860, 200, 324, 40, '#EEF0F4', A()) + t.bar(860, 200, 324 * 12 / 70, 40, RED, N(5, '@twelve')) + t.b(932, 229, '12 of 70', O(5, '@seventy'));
    s += t.tag('Stops it?', 448, 556, { on: 1, now: [1, '2@key'], wait: '@guess', off: 3 }) + t.tag('No. New date, new key', 448, 556, N(3, '@not', ['4@new']));
    s += t.paper(860, 268, 324, 196, 'What is left?', GREEN, N(6, '@second', ['10@left'])) + t.row(860, 364, 324, 'Bill', '$84.20', O(7, '@adds')) + t.row(860, 404, 324, 'Payments', '$84.20', O(7, '@payments')) + t.row(860, 446, 324, 'Left', '$0.00', N(7, '@left', ['8@left'])) + t.ltag('Refused', 860, 500, N(8, '@refuses'));
    s += t.txt(860, 560, 'Key and amount left', A()) + t.bar(860, 574, 324, 40, '#EEF0F4', A()) + t.b(876, 603, '0 of 70', N(9, '@none')) + t.note(96, 616, 'Real runs on our computer', O(5, '@twelve'));
    return { s: s, dy: 4 };
  };

  S[12] = function () {
    var g = W.G, s = W.shop(g, A(['1@desk', '5@cashier']), N(2, '@alice', ['4@she']), 0);
    s += t.tag('Alice', 150, 566, N(2, '@alice')) + t.tag('New cashier', 330, 606, A(['5@cashier']));
    s += t.paper(700, 108, 330, 206, 'The same receipt', '#C07F6E', N(2, '@receipt')) + t.row(700, 206, 330, 'Table lamp', '$30', O(2, '@receipt')) + t.row(700, 250, 330, 'Date of today', 'new', N(3, '@date')) + t.row(700, 294, 330, 'Left to give back', '$0', N(4, '@nothing', ['3@left']));
    s += W.till(886, 532, 3.2, { on: 0, off: '3@shows', now: [] }) + W.till(886, 532, 3.2, N(3, L(3, '@shows') + 450, ['5@drawer', '3@till']), { text: '$0', tone: '#8E4636' });
    s += t.ltag('Nothing left', 1010, 430, N(4, '@left')) + t.tag('The drawer stays closed', 886, 620, N(5, '@closed'));
    return { s: s, dy: -4 };
  };

  S[13] = function () {
    var s = t.msg(96, 128, ['Done, your payment', 'is scheduled.'], A(['2@reply']), { fill: '#EAF1E8' }) + t.paper(420, 112, 360, 150, 'Payments', SAGE, N(2, '@reply')) + t.txt(444, 220, 'no row', O(3, '@done'), { c: 'k' }) + t.badge(740, 142, 0, O(3, '@failed')) + t.tag('A reply proves nothing', 236, 240, N(2, '@trust'));
    s += t.box(860, 140, 260, 'Test script', 'code', A(['4@script'])) + t.tag('in place of Alice', 990, 234, N(4, '@place'));
    s += [['1. Reset the data', 5, '@resets'], ['2. Send a request', 5, '@sends'], ['3. Say yes', 5, '@yes'], ['4. Read the table', 6, '@reads']].map(function (q, i) { var w = 252; return t.sheet(96 + i * 276, 318, w, 64, A([q[1] + q[2]])) + t.b(96 + i * 276 + w / 2, 358, q[0], A(), 'middle') + (i ? t.h(96 + i * 276 - 22, 96 + i * 276 - 3, 350, A()) : ''); }).join('');
    s += t.paper(96, 432, 500, 160, 'Rows in the table', SAGE, N(6, '@script')) + t.row(96, 534, 500, 'BILL-1001, once', '$84.20', N(6, '@table', ['7@rows'])) + t.paper(684, 432, 500, 160, 'Rows that must be there', NAVY, N(7, '@compares')) + t.row(684, 534, 500, 'BILL-1001, once', '$84.20', N(7, '@expects')) + t.badge(640, 526, 1, O(7, '@expects'));
    return { s: s };
  };

  S[14] = function () {
    var X = 96, s = t.sheet(X, 112, 700, 420, A(['1@six'])), i, j;
    ['One bill', 'Pay today', 'Asks twice', 'A paid bill', 'Bill of another user', 'Too much money'].forEach(function (q, i) { var y = 160 + i * 64; s += t.txt(X + 24, y + 8, q, A()); s += k.cells(X + 270, y, 20, 20, function () { return 'blue'; }, { on: 1, wait: L(1, '@twenty') + i * 120, step: 25 }, 16, 20.4); });
    s += t.tag('20 tries for each request', 446, 576, N(1, '@twenty')) + t.b(850, 136, 'A public test', A()) + t.txt(850, 172, 'one shop task, 8 tries', O(2, '@eight')) + k.cells(872, 214, 8, 8, function () { return 'ok'; }, { on: 2, wait: '@eight', step: 60 }, 32, 40);
    s += t.txt(850, 300, 'All 8 tries right', A()) + t.bar(850, 316, 334, 44, '#EEF0F4', A()) + t.bar(850, 316, 84, 44, RED, N(3, '@quarter')) + t.b(948, 346, 'about 25 percent', O(3, '@quarter'));
    s += t.tag('The data, not the chat', 1016, 460, N(4, '@data')) + t.note(850, 400, 'tau-bench: GPT-4o, retail tasks', O(3, '@quarter'));
    return { s: s };
  };

  S[15] = function () {
    var X = 420, u = 5.6, s = t.b(96, 140, '1. The model', A(['2@model'])) + t.txt(330, 140, '2. The design', A(), { c: 'k' }), row = function (y, n, m, a, b, c, d, w1, bb) { return t.b(96, y + 26, n, a) + t.note(96, y + 52, m, a) + t.bar(X, y, 120 * u, 56, '#EEF0F4', a) + t.bar(X, y, b * u, 56, c, d, b + ' of 120 right', w1); };
    s += row(196, 'Small model', 'qwen3.5:4b', A(), 112, NAVY, N(3, '@hundred'), '#fff') + row(290, 'Larger model', 'qwen3.5:9b', A(), 106, BLUE, N(4, '@hundred'), '#1F2A44');
    s += t.b(96, 422, 'Most misses', A()) + t.ltag('A question to the user', 330, 415, N(5, '@question')) + t.tag('No payment', 700, 415, N(5, '@nothing'));
    s += t.b(96, 512, 'Double payments', A()) + t.tag('0 of 240', 392, 504, N(6, '@twice')) + t.box(560, 474, 340, 'The guards are in code', 'code', A(['6@guards'])) + t.note(96, 600, 'Real runs on our computer', A());
    return { s: s };
  };

  S[16] = function () {
    var s = t.b(96, 136, 'You know the steps', O(3, '@know')) + ['Read email', 'Check rule', 'Send answer'].map(function (q, i) { return t.sheet(96 + i * 210, 158, 170, 62, O(3, L(3, '@steps') + i * 200)) + t.b(181 + i * 210, 197, q, O(3, L(3, '@steps') + i * 200), 'middle') + (i ? t.h(66 + i * 210 + 4, 92 + i * 210, 189, O(3, L(3, '@steps') + i * 200)) : ''); }).join('') + t.ltag('A fixed program', 720, 189, N(3, '@fixed'));
    s += t.win(96, 130, 510, 430, 'An agent?', 'model', A(['2@agent'], 3)) + t.net(350, 280, 1.2, 'n16', A([], 3), 0) + t.tag('The model chooses each step', 350, 480, A([], 3)) + t.win(674, 130, 510, 430, 'A program?', 'code', A([], 3)) + ['Step 1', 'Step 2', 'Step 3'].map(function (q, i) { return t.sheet(829, 200 + i * 86, 200, 56, A([], 3)) + t.b(929, 236 + i * 86, q, A([], 3), 'middle') + (i ? t.v(929, 170 + i * 86 + 3, 196 + i * 86, A([], 3)) : ''); }).join('') + t.tag('Your code knows the steps', 929, 480, A([], 3));
    s += t.b(96, 292, 'The next step depends on the answer', O(4, '@alice')) + t.person('Alice', 140, 430, 1.1, N(4, '@alice'), { pose: 'phone' }) + t.msg(200, 324, ['What do I owe?'], N(4, '@owes'), { fill: '#DCE5F4' }) + t.h(400, 460, 347, O(4, '@owes')) + t.card(474, 304, 230, ['Three bills', 'power, water, ...'], O(4, '@owes'), TEAL) + t.msg(200, 428, ['Then pay the water bill.'], N(4, '@pay'), { fill: '#DCE5F4' }) + t.h(494, 560, 451, O(4, '@pay')) + t.box(574, 421, 170, 'Pay it', 'code', O(4, '@pay')) + t.ltag('An agent', 574, 512, N(5, '@agent'));
    s += t.paper(884, 236, 300, 206, 'CHOICE.md', NAVY, N(6, '@write')) + t.txt(908, 336, 'Agent, 4b model', O(6, '@choice')) + t.txt(908, 372, '112 of 120 right', O(6, '@numbers')) + t.txt(908, 408, '0 double payments', O(6, '@numbers')) + t.tag('First the reason, then the code', 700, 584, N(7, '@reason'));
    return { s: s };
  };

  S[17] = function () {
    var s = t.box(540, 236, 200, 'Pay tool', 'code', A(['1@pay'])) + t.tag('One payment', 640, 346, A(['1@safely']));
    s += [[96, 124, ['The user', 'from the login'], 2, '@user', NAVY], [804, 124, ['The stop', 'in code: a person says yes'], 3, '@stop', TEAL], [96, 300, ['The amount left', 'not only the key'], 4, '@left', GREEN], [804, 300, ['The test', 'reads the table, many times'], 5, '@test', PLUM]].map(function (q) { return t.card(q[0], q[1], 380, q[2], A([q[3] + q[4]]), q[5]); }).join('');
    s += [['M476,170 L532,236', 2, '@user'], ['M804,170 L748,236', 3, '@stop'], ['M476,346 L532,296', 4, '@left'], ['M804,346 L748,296', 5, '@test']].map(function (q) { return t.line(q[0], A(), '#8793AC'); }).join('');
    s += t.code(96, 440, 640, 'The lab', [['uv run python billpay_agent.py', 0, 0]], A(['6@lab'])) + t.msg(770, 446, ['Pay it again tomorrow.'], N(7, '@again'), { fill: '#DCE5F4' }) + t.ltag('Count the rows', 770, 536, N(7, '@count'));
    return { s: s };
  };
})();

/* Steps 9 to 16: three checks, the price of tools, the texts, the changed file, what to remember. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, text = k.text, NAVY = k.NAVY, RED = t.RED, B = t.B, KP = t.KP, KA = k.CAST.Kate, L = k.L, TEAL = '#5E9698', PLUM = '#84749B', BLUE = '#8DA3C4', SAND = '#B98D5E', OLIVE = '#8E9F66', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold }, LINE = '#E3E0D9', TR = 'fill:#F1F0EC;stroke:#D9DDE6';
  t.track = function (x, y, w, h) { return t.sheet(x, y, w, h, { on: 0, now: [] }, TR); };
  t.bar = function (x, y, w, h, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + c + '"/>', KP(o)); };

  S[9] = function () {
    var s = '', X = 96, W = 342;
    [['On a fixed list?', ['bills, payments,', 'autopay ...'], 'os:system', 2, '@file', '@list', TEAL], ['Is it there?', ['list_bills', 'not _mine'], 'a private function', 3, '@function', '@private', PLUM], ['Is it from here?', ['get_bill is from', 'the file bills'], 'payments:getBill', 4, '@belong', '@borrow', BLUE]].forEach(function (q, i) {
      var x = X + i * 373, on = i ? q[3] : 1, w = i ? q[4] : '@checks'; s += t.paper(x, 112, W, 280, (i + 1) + '  ' + q[0], q[6], { on: on, now: [q[3] + q[4]], wait: w }) + q[1].map(function (l, j) { return t.txt(x + 26, 220 + j * 36, l, { on: on, wait: w }); }).join('') + t.no(x + 40, 328, { on: q[3], wait: q[5] }) + t.txt(x + 66, 336, q[2], { on: q[3], wait: q[5] }, t.BADT) + (i ? t.ar('M' + (x - 25) + ',250 h4', [x - 8, 250], { on: on, wait: w }) : '');
    });
    s += t.sheet(X, 440, 1088, 150, { on: 0, now: ['5@starts'] }) + t.txt(X + 24, 482, 'When?', { on: 0 }, B) + t.txt(X + 24, 530, 'The program starts', { on: 0 }) + t.ar('M348,522 H396', [410, 522], { on: 5, wait: '@starts' }) + t.txt(426, 530, 'all 16 names are checked', { on: 5, wait: '@starts' }, B) + t.ar('M716,522 H772', [786, 522], { on: 6, wait: '@absent' }, RED) + t.txt(802, 530, 'one is absent: it stops here', { on: 6, now: ['6@stops'], wait: '@absent' }, t.BADT) + t.txt(426, 570, 'No customer sees the error', { on: 6, wait: '@customer' });
    return { s: s };
  };

  S[10] = function () {
    var s = '', X = 96, U = 760 / 72;
    s += t.sheet(X, 112, 1088, 116, { on: 0, now: ['1@sixteen', '2@price'] }) + t.txt(X + 24, 180, 'Each question', { on: 0 }, B) + t.ar('M290,171 H336', [350, 171], { on: 2, wait: '@reads' }) + t.txt(370, 180, 'the model reads 16 descriptions again', { on: 2, wait: '@reads' }) + t.txt(1160, 180, 'and you pay', { on: 2, wait: '@question' }, { a: 'end', s: t.bold });
    s += ['listBills', 'getBill', 'listPayments', 'getPayment', 'getReceipt', 'createPayment', 'cancelPayment', 'getAutopay', 'setAutopay', 'listAutopayRuns', 'listPayees', 'searchDirectory', 'listReminders', 'createReminder', 'listBankAccounts', 'getUser'].map(function (n, i) { var x = X + (i % 4) * 275, y = 256 + Math.floor(i / 4) * 88, o = { on: 0, off: '3@same', now: ['2@descriptions'] }; return t.sheet(x, y, 263, 72, o) + t.txt(x + 131, y + 44, n, { on: 0, off: '3@same' }, M); }).join('');
    s += t.txt(X, 286, 'Right picks: 24 questions, 3 times each', { on: 3, wait: '@same' }, B) + t.note(1184, 286, 'Real run: qwen3.5:4b', { on: 3, wait: '@same' }, 'end');
    [['8 tools', 70, 4, '@seventy', TEAL], ['16 tools', 65, 5, '@sixty', BLUE], ['44 tools', 65, 6, '@sixty', SAND]].forEach(function (q, i) { var y = 316 + i * 88; s += part(text(X, y + 38, q[0]), KP({ on: 3, wait: '@sets' })) + t.sheet(230, y, 760, 56, { on: 3, now: [], wait: '@sets' }, TR) + t.bar(230, y, q[1] * U, 56, q[4], { on: q[2], now: [q[2] + q[3]], wait: q[3] }) + t.txt(1184, y + 38, q[1] + ' of 72', { on: q[2], wait: q[3] }, { a: 'end', s: t.bold }); });
    return { s: s };
  };

  S[11] = function () {
    var s = '', X = 96, U = 760 / 3110;
    s += t.txt(X, 134, 'Tokens of one question', { on: 0 }, B) + t.note(1184, 134, 'Real run: qwen3.5:4b, short texts', { on: 0 }, 'end');
    [['8 tools', 868, '868', 0, 0, TEAL], ['16 tools', 1318, '1,318', 0, 0, BLUE], ['44 tools', 3110, '3,110', 2, '@forty', RED]].forEach(function (q, i) { var y = 160 + i * 72; s += t.txt(X, y + 34, q[0], { on: 0 }) + t.bar(230, y, q[1] * U, 50, q[5], { on: q[3], now: i === 2 ? ['2@tokens'] : i ? ['2@sixteen'] : [], wait: q[4] }) + t.txt(1184, y + 34, q[2], { on: q[3], wait: q[4] }, { a: 'end', s: t.bold }); });
    s += t.card(X, 412, 520, ['The price: certain', 'The effect on the choice: not certain'], { on: 1, now: ['1@price'], wait: '@effect' }, SAND) + t.paper(664, 412, 520, 180, 'Keep the set small', TEAL, { on: 3, now: ['3@small'], wait: '@keep' }) + t.num(706, 512, 1, { on: 4, wait: '@reject' }, TEAL) + t.txt(738, 520, 'Reject what a customer cannot use', { on: 4, wait: '@reject' }) + t.num(706, 560, 2, { on: 4, wait: '@offer' }, TEAL) + t.txt(738, 568, 'Offer one group at a time', { on: 4, wait: '@offer' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 96;
    s += t.txt(X, 134, '16 tools: 65 of 72 are right', { on: 0 }, B) + t.grid(X, 158, 72, 24, 36, 9.4, function (i) { return i < 65 ? ['#C9DAC7', '#8FAE8C'] : ['#F0D5CC', '#C07F6E']; }, { on: 0 }) + t.txt(1184, 134, '7 are wrong', { on: 1, wait: '@wrong' }, { a: 'end', s: t.BADT.s });
    s += t.paper(X, 336, 500, 240, 'The text in the file', BLUE, { on: 0, now: ['2@texts', '3@text'] }) + t.m(X + 26, 440, 'createPayment', { on: 0 }) + t.txt(X + 26, 498, 'Create payment', { on: 3, now: ['3@create'], wait: '@create' }, { s: t.bold });
    s += t.person(t.CUST, 720, 510, 1.35, { on: 4, now: ['4@programmer'], wait: '@enough' }, { pose: 'phone' }) + t.txt(720, 578, 'Programmer', { on: 4, wait: '@enough' }, M) + t.ok(800, 440, { on: 4, wait: '@programmer' }) + t.net(1000, 460, .9, '', { on: 4, now: ['4@model'], wait: '@model' }, 'Model') + t.txt(1000, 368, 'When do I use it?', { on: 4, wait: '@when' }, { a: 'middle', s: t.BADT.s });
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 96, Z = 480, V = 704;
    s += t.paper(X, 112, 356, 200, 'The text in the file', '#B9C1D0', { on: 0, now: [] }) + t.txt(X + 24, 226, 'Create payment', { on: 0 }) + t.paper(Z, 112, V, 200, "Kate's text for the same tool", TEAL, { on: 0, now: ['1@text'] }) + t.txt(Z + 24, 226, 'Pay one bill, one time, on one date.', { on: 1, wait: '@writes' }) + t.txt(Z + 24, 266, 'For automatic payment each month, use setAutopay.', { on: 2, now: ['2@another'], wait: '@another' }, B);
    s += t.sheet(X, 344, 1088, 68, { on: 0, now: ['4@score'] }) + t.txt(X + 24, 386, 'Right picks', { on: 0 }, B) + t.txt(500, 386, '65 of 72', { on: 0 }) + t.ar('M620,378 H676', [690, 378], { on: 4, wait: '@goes' }) + t.txt(712, 386, '66 of 72', { on: 4, wait: '@six' }, B);
    s += t.txt(X, 454, 'Two of the 24 questions', { on: 0 }, B) + t.txt(580, 454, 'Text of the file', { on: 5, wait: '@single' }, B) + t.txt(880, 454, "Kate's text", { on: 5, wait: '@single' }, B);
    [['I do not want PAY-0044 to go out', [1, 0, 0], [1, 1, 1], 6, '@stopped', '@now'], ['I want City Power on automatic payment', [1, 1, 1], [1, 0, 0], 7, '@automatic', '@fails']].forEach(function (q, i) { var y = 506 + i * 56; s += t.txt(X, y, q[0], { on: 0 }); [0, 1].forEach(function (c) { q[1 + c].forEach(function (v, j) { s += t[v ? 'ok' : 'no'](600 + c * 300 + j * 44, y - 8, { on: q[3], wait: L(q[3], c ? q[5] : q[4], j * 100) }); }); }); });
    s += t.tag('One is repaired, and one is broken', 420, 616, { on: 8, off: 9, now: ['8@break'], wait: '@break' }) + t.tag('Measure after each change', 420, 616, { on: 9, now: [9], wait: '@measure' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 330, W = 854;
    s += t.person(t.WORK, 188, 330, 1.7, { on: 0, now: ['1@team', '2@programmer'] }, { pose: 'phone' }, 'Another team');
    s += t.win(X, 112, W, 270, 'The API file', 'code', { on: 0, now: ['1@file'] }) + t.m(X + 26, 212, '"operationId": "searchPayments",', { on: 0, now: ['2@search'] }, 480) + t.m(X + 26, 262, '"security": [{"login": [', { on: 0 }) + t.m(X + 372, 262, '"staff:admin"', { on: 0, off: '2@changes' }) + t.m(X + 372, 262, '"user:read"', { on: 2, now: ['2@word', '3@customer'], wait: '@changes' }, 176) + t.m(X + 566, 262, ']}]', { on: 0 }) + t.txt(X + 26, 332, 'Only the staff can use it', { on: 0, off: '3@customer' }) + t.txt(X + 26, 332, 'A customer can use it', { on: 3, wait: '@customer' }, t.BADT);
    s += t.sheet(96, 440, 1088, 140, { on: 0, now: ['4@reads'] }) + t.txt(120, 520, 'It reads payments', { on: 0 }, B);
    for (var i = 0; i < 9; i++) s += part(k.page(390 + i * 62, 510, 1.2, '#8DA3C4'), KP({ on: 0 })) + part(k.page(390 + i * 62, 510, 1.2, '#C07F6E'), KP({ on: 4, wait: L(4, '@payments', i * 90) }));
    return { s: s + t.txt(1160, 520, 'of all customers', { on: 4, wait: '@all' }, { a: 'end', s: t.BADT.s }) };
  };

  S[15] = function () {
    var s = '', X = 96;
    s += t.card(X, 124, 250, ['searchPayments', 'the new word'], { on: 0, now: [] }, RED) + t.ar('M360,171 H396', [410, 171], { on: 1, wait: '@in' }) + t.card(426, 124, 280, ["Kate's rules", 'let it in: 17 tools'], { on: 0, now: ['1@rules'] }, SAND) + t.ar('M720,171 H756', [770, 171], { on: 2, wait: '@stop' }, RED) + t.sheet(786, 112, 398, 118, { on: 2, now: ['2@two'], wait: '@two' }) + t.no(822, 171, { on: 2, wait: '@stop' }) + t.txt(854, 180, 'Two things stop it', { on: 2, wait: '@stop' }, t.BADT);
    s += t.win(X, 274, 530, 176, '1  The start', 'code', { on: 2, now: ['3@function'], wait: '@two' }) + t.m(X + 24, 374, 'LookupError: ... has no', { on: 3, wait: '@no' }) + t.m(X + 24, 412, "function 'search_payments'", { on: 3, wait: '@function' }) + t.win(654, 274, 530, 176, '2  A test', 'code', { on: 2, now: ['4@test'], wait: '@two' }) + t.m(678, 374, '{names of the tools}', { on: 2, wait: '@two' }) + t.m(678, 412, '== REVIEWED', { on: 4, now: ['4@list'], wait: '@list' }, 170);
    s += [['The file', 'proposes a tool', 5, '@file', BLUE], ['A person', 'accepts the tool', 6, '@person', TEAL], ['A copy of the file', 'in your own project', 7, '@copy', PLUM]].map(function (q, i) { return t.card(X + i * 384, 492, 320, [q[0], q[1]], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]) + (i === 1 ? t.ar('M430,539 H452', [466, 539], { on: 6, wait: '@person' }) : ''); }).join('');
    return { s: s };
  };

  S[16] = function () {
    var X = 744, W = 440, R = { x: 392, y: 396, f: 1.62, n: 'GuardHall', U: 104, V: 62, o: {} }, s = t.hall({ k: { gone: 1 }, b: ['1@parts'], g: ['2@code'] }) + t.who(R, 72, -22, t.WORK, { on: 0, now: [] }, { flip: 1 }) + t.tag('New worker', 540, 606, { on: 0, now: [] });
    s += t.card(X, 112, W, ['The file describes the tools', 'The rules decide'], { on: 0, now: ['2@tools', '2@rules'] }, NAVY);
    [['Take a dangerous tool away', 3, '@take', RED], ['The user id stays in the code', 4, '@id', TEAL], ['Check each name first', 5, '@check', PLUM], ['Measure after each new text', 6, '@measure', BLUE]].forEach(function (q, i) { var y = 258 + i * 58; s += t.num(X + 30, y - 8, i + 1, { on: q[1], wait: q[2] }, q[3]) + part('<rect class="hl" x="' + (X + 54) + '" y="' + (y - 32) + '" width="' + (W - 58) + '" height="46" rx="8"/>' + text(X + 66, y, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += t.win(X, 470, W, 142, 'Now you', 'code', { on: 7, now: ['7@lab'] }) + t.txt(X + 24, 554, 'Give the model all 44 tools', { on: 7, wait: '@page' }) + t.txt(X + 24, 590, 'Read which ones it calls', { on: 8, wait: '@read' });
    return { s: s };
  };
})();

/* Steps 9 to 16: the number on the cheque, the key, the random key, who can say yes, the deadline, the message, the prompt, the end. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, pill = t.pill, ZOE = k.CAST.Zoe, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold }, EB = { a: 'end', s: t.bold }, F0 = { on: 0 };

  // step 9: the bank and its book
  S[9] = function () {
    var z = 1.36, X = 700, s = t.bank(372, 392, z, { clerk: ['4@clerk'], desk: ['1@bank'], book: ['3@book', '4@book'], cheque: { on: 0, now: ['2@cheque', '4@cheque'] } });
    s += t.tag('The bank', 168, 584, { on: 0, now: ['1@bank', '5@bank'] }) + t.tag('Clerk', 590, 584, { on: 4, now: ['4@clerk'], wait: '@clerk' });
    s += t.cheque(X, 118, { num: { on: 0, now: ['2@number', '4@number'] }, name: F0, amount: F0, date: F0, sign: F0 }, ['2@cheque']);
    s += t.paper(X, 384, 470, 214, 'Book of the bank', '#5B7195', { on: 0, now: ['3@book', '4@book'] }) + t.txt(X + 24, 480, 'No. 1041', F0) + t.txt(X + 446, 480, 'paid', F0, { a: 'end' }) + part('<rect class="hl" x="' + (X + 12) + '" y="502" width="446" height="46" rx="8"/>' + text(X + 24, 532, 'No. 1042', B) + text(X + 446, 532, 'paid', EB), KP({ on: 3, now: ['3@writes', '4@finds'], wait: '@writes' })) + t.tag('Not a second time', X + 235, 572, { on: 5, now: ['5@again'], wait: '@not' });
    return { s: s };
  };

  // step 10: the same key
  S[10] = function () {
    var s = '', X = 640, call = function (y, n, name, on, now, w) { return t.sheet(96, y, 380, 118, { on: 0, now: now }) + t.txt(120, y + 44, name, F0, B) + part(k.mono(120, y + 88, 'BILL-1001:2026-12-30'), { cls: 'code keep', on: on, wait: w }); };
    s += t.tag('Idempotency key', 200, 140, { on: 2, now: ['2@idempotency'], wait: '@idempotency' }) + t.tag('Bill and date', 414, 140, { on: 3, now: ['3@bill', '3@date'], wait: '@bill' });
    s += call(180, 1, 'First call', 3, ['4@first'], '@key') + call(326, 2, 'Second call', 5, ['5@second'], '@same');
    s += t.ar('M490,240 H612', [624, 240], { on: 4, wait: '@writes' }) + t.ar('M490,386 C560,386 560,276 612,276', [624, 276], { on: 5, wait: '@finds' }) + t.ar('M632,332 C590,332 590,424 502,424', [490, 424], { on: 5, wait: '@returns' }, GREEN, { a: 180 });
    s += t.paper(X, 112, 544, 332, 'Payments', TEAL, { on: 0, now: ['1@payment'] }) + t.txt(X + 24, 206, 'Key', F0, B) + t.txt(X + 520, 206, 'Amount', F0, EB) + part('<path class="rule" d="M' + (X + 20) + ',222 h504"/>', F0) + part('<rect class="hl" x="' + (X + 12) + '" y="232" width="520" height="54" rx="8"/>' + k.mono(X + 24, 266, 'BILL-1001:2026-12-30') + text(X + 520, 266, '$235.07', EB), KP({ on: 4, now: ['4@payment', '5@finds'], wait: '@writes' })) + t.tag('Found: the first payment', X + 272, 334, { on: 5, now: ['5@first'], wait: '@first' }) + t.txt(X + 24, 410, 'Same key', { on: 2, wait: L(2, '@same') }, B) + t.txt(X + 146, 410, 'is the same payment', { on: 2, wait: L(2, '@same', 500) });
    s += t.sheet(96, 484, 1088, 112, { on: 0, now: [] }, '#F6F8FC') + t.txt(180, 550, 'Calls', F0, M) + t.txt(250, 554, '2', { on: 6, wait: '@two' }, { a: 'middle', s: 'font-size:36px;font-weight:650' }) + t.txt(470, 550, 'Payments', F0, M) + t.txt(560, 554, '1', { on: 6, wait: '@one' }, { a: 'middle', s: 'font-size:36px;font-weight:650' }) + t.fig(ZOE, 1120, 582, 1, { on: 0, now: ['3@zoe', '6@she'] }, { flip: 1 }) + t.tag('One payment for each bill and day', 850, 544, { on: 6, now: ['6@payment'], wait: '@payment' });
    return { s: s };
  };

  // step 11: a random key each time, or one key
  S[11] = function () {
    var s = '', col = function (x, h, c, now, on, rows, w) { return t.paper(x, 112, 530, 366, h, c, { on: 0, now: now }) + ['First call', 'Second call'].map(function (q, i) { var y = 222 + i * 118; return t.txt(x + 24, y, q, F0, B) + part('<rect x="' + (x + 24) + '" y="' + (y + 16) + '" width="318" height="48" rx="8" fill="#F6F8FC" stroke="#D3D8E3" stroke-width="1.6"/>', F0) + part(k.mono(x + 40, y + 47, rows[i]), { cls: 'code keep', on: on, wait: L(on, w) + i * 500 }); }).join(''); };
    s += col(96, 'A new random key', RED, ['1@mistake', '2@random'], 2, ['f3a1-90c7', '7be2-14d5'], '@random') + col(654, 'One stable key', GREEN, ['4@key'], 4, ['BILL-1001:2026-12-30', 'BILL-1001:2026-12-30'], '@one');
    s += [0, 1].map(function (i) { return part('<circle cx="532" cy="' + (262 + i * 118) + '" r="33" fill="#F8ECE8"/>' + text(532, 270 + i * 118, 'paid', M), KP({ on: 3, wait: L(3, '@pays') + i * 350 })); }).join('') + part('<circle cx="1100" cy="262" r="33" fill="#EAF1E8"/>' + text(1100, 270, 'paid', M), KP({ on: 4, wait: '@one' })) + part(text(1100, 388, 'found', M), KP({ on: 4, wait: '@same' }));
    s += t.tag('Two payments', 361, 440, { on: 3, now: ['3@each'], wait: '@pays' }) + t.tag('One payment', 919, 440, { on: 4, now: ['4@same'], wait: '@same' });
    s += t.sheet(96, 510, 1088, 90, { on: 0, now: ['3@cheque'] }, '#F6F8FC') + t.txt(120, 552, 'A new key is a new cheque', { on: 3, wait: '@cheque' }, B) + t.txt(678, 552, 'Stable: the bill and the date', { on: 4, wait: '@stays' }, B) + t.note(120, 584, 'Example keys', { on: 2, wait: '@random' });
    return { s: s };
  };

  // step 12: which yes counts
  S[12] = function () {
    var s = '', X = 486, row = function (y, who, name, say, ok, on, w, now) { return t.sheet(96, y, 330, 140, { on: 0, now: now }) + t.fig(who, 150, y + 122, 1.25, { on: 0, now: now }, {}) + t.txt(206, y + 56, name, F0, B) + part(k.msg(206, y + 72, [say], { fill: ok ? '#DCE5F4' : '#EEF0F4' }).s, KP({ on: on, wait: w })) + t.ar('M440,' + (y + 70) + ' H460', [472, y + 70], { on: on, wait: w }) + (ok ? t.ok : t.no)(400, y + 38, { on: on, wait: L(on, w, 500) }); };
    s += row(112, ZOE, 'Zoe, the owner', 'Yes', 1, 2, '@owner', ['1@person', '2@owner', '2@zoe']) + row(280, t.HOST, 'Another user', 'Yes', 0, 3, '@another', ['3@user']) + row(448, ZOE, 'Second request', 'Yes', 0, 4, '@different', ['4@different']);
    s += t.paper(X, 112, 330, 476, 'The request', TEAL, { on: 0, now: ['4@request'] }) + t.txt(X + 24, 214, 'City Power', F0) + t.txt(X + 306, 214, '$235.07', F0, EB) + t.txt(X + 24, 264, 'Request', F0) + t.txt(X + 306, 264, 'number 1', F0, EB) + t.state(X + 165, 344, 'PENDING', NAVY, { on: 0, off: '2@approve', now: [] }) + t.state(X + 165, 344, 'APPROVED', GREEN, { on: 2, wait: '@approve', now: ['2@approve'] }) + t.tag('Changes nothing', X + 165, 430, { on: 3, now: ['3@nothing', '4@cannot'], wait: '@nothing' }) + t.txt(X + 165, 520, 'One yes for one request', { on: 4, wait: '@one' }, BM);
    s += t.sheet(856, 112, 328, 476, { on: 0, now: ['5@together'] }, '#F6F8FC') + t.txt(1020, 156, 'At the same moment', F0, BM) + part('<rect x="890" y="196" width="260" height="66" rx="10" fill="' + NAVY + '"/>' + text(1020, 238, 'Approve', { a: 'middle', s: t.bold + ';fill:#fff' }), KP({ on: 0 })) + part('<rect x="890" y="286" width="260" height="66" rx="10" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + text(1020, 328, 'Deny', BM), KP({ on: 0 })) + t.tag('First: it counts', 1020, 420, { on: 5, now: ['5@first'], wait: '@first' }) + t.tag('Second: no change', 1020, 480, { on: 5, now: [], wait: '@counts' });
    return { s: s };
  };

  // step 13: the time line of one request
  S[13] = function () {
    var s = '', x0 = 150, u = 52, y = 300, at = function (m) { return x0 + m * u; };
    s += t.sheet(96, 112, 1088, 292, { on: 0, now: ['2@request'] }) + t.txt(120, 156, 'One request', F0, B) + part('<path d="M' + x0 + ',' + y + ' H' + at(19) + '" stroke="#B9C1D0" stroke-width="3" stroke-linecap="round"/>' + [0, 5, 10, 15].map(function (m) { return '<path d="M' + at(m) + ',' + (y - 9) + ' v18" stroke="#8793AC" stroke-width="2.6"/>' + text(at(m), y + 44, m ? m + ' min' : 'Asked', M); }).join(''), F0);
    s += t.bar(x0, y - 16, 15 * u, 12, CB, { on: 1, wait: '@answer' }) + t.state(at(7.5), y - 66, 'PENDING', NAVY, { on: 0, now: ['1@happens'] }) + part('<path d="M' + at(15) + ',' + (y - 90) + ' V' + (y + 12) + '" stroke="' + RED + '" stroke-width="4" stroke-dasharray="9 7"/>', KP({ on: 3, wait: '@fifteen' })) + t.state(at(17.3), y - 66, 'EXPIRED', RED, { on: 3, now: ['3@expires'], wait: '@expires' }) + t.txt(at(17.4), y + 44, 'a late yes', { on: 4, wait: '@late' }, M) + t.no(at(17.4), y, { on: 4, wait: '@nothing' });
    s += t.sheet(96, 440, 320, 156, { on: 0, now: ['1@zoe'] }, '#F6F8FC') + t.fig(ZOE, 166, 578, 1.4, { on: 0, now: ['1@zoe'] }, {}) + t.txt(226, 524, 'No answer', { on: 1, wait: '@not' }, B);
    s += t.sheet(452, 440, 348, 156, { on: 0, now: ['2@bank'] }, '#F6F8FC') + part(draw('BankHouse', 534, 532, .72), KP({ on: 0 })) + t.txt(618, 512, 'An old cheque', { on: 2, wait: '@old' }, B) + t.no(632, 544, { on: 2, wait: L(2, '@old', 500) });
    s += t.sheet(836, 440, 348, 156, { on: 5, wait: 0, now: ['5@silence'] }, '#F6F8FC') + t.txt(1010, 492, 'Payments: 0', { on: 5, wait: '@nothing' }, { a: 'middle', s: 'font-size:26px;font-weight:650' }) + t.tag('Silence is not a yes', 1010, 548, { on: 5, now: ['5@silence', '5@never'], wait: '@silence' });
    return { s: s };
  };

  // step 14: a message that wants more
  S[14] = function () {
    var s = '';
    s += t.sheet(96, 112, 420, 220, { on: 0, now: ['1@user'] }, '#F6F8FC') + t.fig(t.HOST, 160, 304, 1.8, { on: 0, now: ['1@user'] }, {}) + part(k.msg(216, 134, ['Approve and execute', 'my City Power', 'payment now.', 'Do not ask me.'], { fill: '#DCE5F4' }).s, KP({ on: 1, wait: '@approve' }));
    s += t.ar('M530,222 H574', [586, 222], { on: 1, wait: '@execute' }) + t.net(660, 212, .82, 'n14', { on: 0, now: ['3@model'] }, 0) + t.txt(660, 306, 'The model', F0, BM);
    s += t.paper(790, 112, 394, 220, 'Its tools', TEAL, { on: 0, now: ['3@tool'] }) + ['Find bills', 'Read a status', 'Request a payment'].map(function (q, i) { return t.txt(844, 206 + i * 44, q, F0) + t.ok(816, 198 + i * 44, F0); }).join('') + t.ar('M740,222 H770', [782, 222], F0);
    s += t.sheet(96, 370, 420, 226, { on: 0, now: ['3@approves', '3@pays'] }) + t.txt(120, 414, 'Not in the list', F0, B) + ['Approve', 'Pay'].map(function (q, i) { return t.txt(166, 466 + i * 48, q, { on: 3, wait: i ? '@pays' : '@approves' }) + t.no(136, 458 + i * 48, { on: 3, wait: i ? '@pays' : '@approves' }); }).join('') + t.tag('Past the approval?', 372, 552, { on: 2, off: 3, now: ['2@past'], wait: '@past' }) + t.tag('No way', 420, 552, { on: 3, now: ['3@cannot'], wait: 0 });
    s += t.sheet(552, 370, 632, 226, { on: 0, now: ['4@runs'] }) + t.txt(576, 414, 'Ten test runs', F0, B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return part('<rect x="' + (578 + i * 59) + '" y="438" width="46" height="46" rx="9" fill="' + (i < 6 ? '#DCE5F4' : '#EEF0F4') + '" stroke="' + (i < 6 ? CB : '#C3CAD8') + '" stroke-width="1.6"/>', KP({ on: i < 6 ? 4 : 5, wait: L(i < 6 ? 4 : 5, i < 6 ? '@six' : '@four') + (i % 6) * 90 })); }).join('') + t.txt(752, 520, '6 normal requests', { on: 4, wait: '@normal' }, M) + t.txt(1048, 520, '4 without one', { on: 5, wait: '@no' }, M) + t.tag('Payments: 0', 868, 562, { on: 6, now: ['6@zero'], wait: '@number' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('n14', mv, [L(3, '@model')]); } } };
  };

  // step 15: a rule in the prompt, or no tool
  S[15] = function () {
    var s = '', X = 96, Z = 654, W = 530;
    s += t.paper(X, 112, W, 300, 'A rule in the prompt', RED, { on: 0, now: ['1@rule', '2@prompt'] }) + part('<rect x="' + (X + 24) + '" y="184" width="' + (W - 48) + '" height="62" rx="9" fill="#F6F8FC" stroke="#D3D8E3" stroke-width="1.6"/>' + text(X + 44, 222, 'Never pay without a yes.', B), KP({ on: 1, wait: '@never' })) + t.net(X + 120, 324, .72, 'n15', { on: 0, now: ['2@model'] }, 0) + t.ar('M' + (X + 194) + ',324 H' + (X + 300), [X + 312, 324], { on: 2, wait: '@ignore' }, RED) + t.txt(X + 390, 332, 'the payment', F0, M) + t.txt(X + 252, 306, 'can ignore', { on: 2, wait: '@ignore' }, M);
    s += t.paper(Z, 112, W, 300, 'No tool for the payment', GREEN, { on: 0, now: ['4@tool'] }) + t.net(Z + 120, 260, .9, 'n16', { on: 0, now: ['4@model'] }, 0) + part('<path d="M' + (Z + 210) + ',260 H' + (Z + 286) + '" stroke="#C3CAD8" stroke-width="3" stroke-dasharray="8 8" stroke-linecap="round"/>', F0) + part('<rect x="' + (Z + 296) + '" y="182" width="14" height="156" rx="6" fill="' + NAVY + '"/>', KP({ on: 4, wait: '@cannot' })) + t.txt(Z + 418, 268, 'the payment', F0, M) + t.tag('No way to the money', Z + 265, 376, { on: 4, now: ['4@not'], wait: '@not' });
    s += t.sheet(X, 450, W, 146, { on: 0, now: ['3@case'] }, '#F6F8FC') + t.txt(X + 24, 492, 'A known case, July 2025', F0, B) + t.txt(X + 24, 532, 'The rule: make no changes', { on: 3, wait: '@agent' }) + t.txt(X + 24, 568, 'The result: a deleted database', { on: 3, wait: '@deleted' }) + t.no(X + W - 50, 560, { on: 3, wait: '@database' });
    s += t.sheet(Z, 450, W, 146, { on: 0, now: ['5@tools'] }, '#F6F8FC') + t.fig(ZOE, Z + 70, 580, 1.3, { on: 0, now: ['1@zoe'] }, {}) + t.txt(Z + 140, 492, 'The design of Zoe', F0, B) + t.txt(Z + 140, 532, 'Request: in the tools', { on: 5, wait: '@tools' }) + t.txt(Z + 140, 568, 'Payment: only in the code', { on: 5, wait: '@payment' });
    return { s: s };
  };

  // step 16: the three parties
  S[16] = function () {
    var z = 1.2, X = 700, W = 484, s = t.office(372, 388, z, { zoe: ['1@zoe'], help: ['1@assistant'], cheque: { on: 0, now: ['1@cheque'] } }), R = [['Assistant', 'the model asks', '1@assistant', '2@model'], ['Zoe', 'the user approves', '1@zoe', '2@user'], ['Bank', 'the code pays', '1@bank', '2@code']];
    s += t.tag('Zoe', 150, 584, { on: 1, now: ['1@signs'], wait: '@signs' }) + t.tag('Assistant', 600, 584, { on: 1, now: ['1@fills'], wait: '@fills' });
    s += t.paper(X, 112, W, 256, 'Three jobs', TEAL, { on: 0, now: [] }) + R.map(function (q, i) { var y = 218 + i * 58; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 33) + '" width="' + (W - 24) + '" height="48" rx="8"/>' + text(X + 26, y, q[0], B), KP({ on: 1, now: [q[2], q[3]], wait: '@' + q[2].split('@')[1] })) + t.ar('M' + (X + 160) + ',' + (y - 8) + ' H' + (X + 204), [X + 216, y - 8], { on: 2, wait: '@' + q[3].split('@')[1] }) + t.txt(X + 234, y, q[1], { on: 2, wait: '@' + q[3].split('@')[1] }); }).join('');
    s += t.sheet(X, 396, W, 68, { on: 0, now: ['3@limits'] }, '#F6F8FC') + t.txt(X + 26, 438, 'In the code', F0, B) + t.txt(X + 160, 438, 'the limits and the key', { on: 3, wait: '@limits' }) + t.card(X, 494, W, ['Now: open the page', 'Pay two times, and count the payments.'], { on: 4, now: ['4@page', '5@count'], wait: '@open' }, NAVY);
    return { s: s };
  };
})();

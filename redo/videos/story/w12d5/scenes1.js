/* Steps 1 to 8: the message, three tools, the cheque, the stored request, the wrong amount, three checks, the error, the lost reply. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, pill = t.pill, ZOE = k.CAST.Zoe, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold }, E = { a: 'end' }, EB = { a: 'end', s: t.bold }, BIG = { s: 'font-size:28px;font-weight:650' };

  // step 1: the message and the bill
  S[1] = function () {
    var s = '', X = 330, Z = 790;
    s += t.fig(ZOE, 200, 470, 2.4, { on: 0, now: ['1@zoe', '2@she'] }, {}) + t.tag('Zoe', 200, 540, { on: 0, now: ['1@zoe'] });
    s += t.win(X, 112, 420, 250, 'Bill-pay helper', 'chat', { on: 0, now: ['1@helper'] }) + part(k.msg(X + 40, 196, ['Pay my City Power', 'bill in full.'], { fill: '#DCE5F4' }).s, KP({ on: 2, wait: '@pay' }));
    s += t.paper(Z, 112, 394, 250, 'Bill of City Power', OL, { on: 0, now: ['3@bill'] }) + t.txt(Z + 24, 226, 'Amount', { on: 0 }) + t.txt(Z + 370, 226, '$235.07', { on: 3, wait: '@two' }, EB) + t.txt(Z + 24, 278, 'State', { on: 0 }) + t.txt(Z + 370, 278, 'unpaid', { on: 0 }, EB) + t.note(Z + 24, 336, 'Example data of the course', { on: 0 });
    s += t.sheet(X, 408, 854, 186, { on: 0, now: ['5@who'] }, '#F6F8FC') + t.txt(X + 427, 446, 'Who moves the money?', { on: 0 }, BM) + t.net(X + 170, 506, .58, 'a1', { on: 0, now: ['6@model'] }, 0) + t.txt(X + 170, 582, 'The model?', { on: 6, wait: '@model' }, M) + part(k.icon('code', X + 427, 508, 1.6), KP({ on: 0 })) + t.txt(X + 427, 582, 'Your code?', { on: 6, wait: '@something' }, M) + t.fig(ZOE, X + 684, 550, .95, { on: 0, now: [] }, {}) + t.txt(X + 684, 582, 'The user?', { on: 6, wait: '@something' }, M);
    return { s: s };
  };

  // step 2: three tools
  S[2] = function () {
    var s = '', W = 344, X = [96, 468, 840], D = [['billpay_find_bills', 'Finds the bills', '2@finds', 'data'], ['billpay_get_payment_status', 'Reads one status', '2@reads', 'data'], ['billpay_request_payment', 'Asks for a payment', '4@requests', 'chat']];
    s += t.net(640, 170, .8, 'n2', { on: 0, now: ['1@model'] }, 0) + t.txt(720, 178, 'The model', { on: 0 }, B) + X.map(function (x, i) { var c = x + W / 2; return t.ar(i === 1 ? 'M640,224 V262' : 'M' + (i ? 680 : 600) + ',206 C' + (i ? 780 : 500) + ',236 ' + c + ',214 ' + c + ',262', [c, 274], { on: 1, wait: L(1, '@three') + i * 160 }, NAVY, { a: 90 }); }).join('');
    D.forEach(function (q, i) { var x = X[i], c = x + W / 2, n = +q[2][0], w = '@' + q[2].split('@')[1]; s += t.sheet(x, 288, W, 250, { on: 0, now: [q[2], i < 2 ? '3@read' : '5@asks'] }) + part(k.icon(q[3], c, 336, 1.6), KP({ on: 0 })) + part(text(c, 408, q[0], { a: 'middle', s: 'font-family:var(--mono,ui-monospace,Menlo,monospace);font-size:20px' }), KP({ on: 1, wait: L(1, '@tools') + i * 160 })) + t.txt(c, 452, q[1], { on: n, wait: w }, BM); });
    s += t.tag('Only reads', X[0] + W / 2, 502, { on: 3, now: ['3@read'], wait: '@read' }) + t.tag('Only reads', X[1] + W / 2, 502, { on: 3, now: ['3@read'], wait: '@read' }) + t.tag('It does not pay', X[2] + W / 2, 502, { on: 5, now: ['5@pay'], wait: '@not' }) + t.txt(640, 596, 'The user id comes from the login, and not from the model.', { on: 5, wait: '@pay' }, M);
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('n2', mv, [L(1, '@model')]); } } };
  };

  // step 3: the cheque
  S[3] = function () {
    var z = 1.2, X = 700, s = t.office(372, 388, z, { zoe: ['1@zoe', '4@zoe'], help: ['2@assistant'], cheque: { on: 0, now: ['1@cheque'] } });
    s += t.tag('Zoe', 150, 584, { on: 0, now: ['1@zoe', '4@zoe'] }) + t.tag('Assistant', 600, 584, { on: 0, now: ['2@assistant'] });
    s += t.cheque(X, 118, { num: { on: 0 }, name: { on: 2, now: ['2@name'], wait: '@name' }, amount: { on: 2, now: ['2@amount'], wait: '@amount' }, date: { on: 2, now: ['2@date'], wait: '@date' }, sign: { on: 4, wait: '@sign' } }, ['1@cheque', '3@cheque']);
    s += t.sheet(X, 384, 470, 214, { on: 0, now: [] }, '#F6F8FC') + part(draw('BankHouse', X + 122, 514, 1.05), { on: 0, now: ['4@bank'] }) + t.txt(X + 122, 584, 'The bank', { on: 0 }, M) + t.tag('No money moves', X + 336, 440, { on: 3, off: '4@bank', now: ['3@nothing'], wait: '@nothing' }) + t.tag('Moves the money', X + 336, 440, { on: 4, now: ['4@bank', '4@money'], wait: '@bank' }) + t.tag('Three parties', X + 336, 520, { on: 5, now: ['5@three'], wait: '@three' });
    return { s: s };
  };

  // step 4: the stored request
  S[4] = function () {
    var s = '';
    s += t.sheet(96, 112, 270, 230, { on: 0, now: ['1@model', '2@fills'] }) + t.net(231, 196, .95, 'n4', { on: 0, now: ['1@model'] }, 0) + t.txt(231, 296, 'The model', { on: 0 }, BM) + t.txt(231, 326, 'the assistant', { on: 1, wait: '@assistant' }, M);
    s += t.ar('M380,228 H458', [470, 228], { on: 2, wait: '@fills' }) + t.paper(486, 112, 344, 230, 'Stored request', TEAL, { on: 0, now: ['2@request', '2@stores'] }) + t.txt(510, 212, 'City Power', { on: 2, wait: '@request' }) + t.txt(806, 212, '$235.07', { on: 2, wait: '@request' }, EB) + t.state(658, 288, 'PENDING', NAVY, { on: 2, now: ['2@pending'], wait: '@pending' });
    s += t.sheet(916, 112, 268, 230, { on: 0, now: ['4@paid', '6@money'] }) + part(draw('BankHouse', 1050, 234, 1), KP({ on: 0 })) + t.txt(1050, 324, 'The money', { on: 0 }, BM) + part('<path d="M842,228 H904" stroke="#C3CAD8" stroke-width="2.4" stroke-dasharray="7 7"/>', KP({ on: 0 })) + t.no(873, 228, { on: 4, wait: '@nothing' });
    s += t.sheet(96, 378, 734, 214, { on: 0, now: ['3@line'] }, '#F6F8FC') + t.fig(ZOE, 160, 564, 1.75, { on: 0, now: ['3@zoe', '4@she'] }, {}) + t.txt(238, 418, 'What Zoe sees', { on: 0 }, B) + part(k.mono(238, 460, 'APPROVE? Pay $235.07 to City Power'), { cls: 'code keep', on: 3, wait: '@sees' }) + part(k.mono(238, 494, 'from the card ending 4242 [y/N]'), { cls: 'code keep', on: 3, wait: '@amount' }) + t.tag('First a yes', 304, 548, { on: 4, now: ['4@yes'], wait: '@yes' });
    s += t.sheet(866, 378, 318, 214, { on: 0, now: ['5@runs'] }) + t.txt(890, 420, 'Ten test runs', { on: 0 }, B) + t.txt(890, 470, 'It called the tool', { on: 5, wait: '@runs' }) + t.txt(1160, 470, '8', { on: 5, wait: '@runs' }, EB) + t.txt(890, 512, 'No call', { on: 5, wait: '@not' }) + t.txt(1160, 512, '2', { on: 5, wait: '@not' }, EB) + t.tag('Safe', 1025, 558, { on: 6, now: ['6@safe'], wait: '@safe' });
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('n4', mv, [L(1, '@model')]); } } };
  };

  // step 5: the schema lets the number pass
  S[5] = function () {
    var s = '', y = 226;
    s += t.sheet(96, 112, 270, 228, { on: 0, now: ['1@model'] }) + t.net(231, 196, .95, 'n5', { on: 0, now: ['1@model'] }, 0) + t.txt(231, 306, 'The model', { on: 0 }, BM);
    s += t.ar('M380,' + y + ' H450', [462, y], { on: 1, wait: '@asks' }) + t.sheet(478, 112, 330, 228, { on: 0, now: ['1@twelve'] }) + t.txt(502, 154, 'The request', { on: 0 }, B) + t.txt(502, 206, 'City Power', { on: 1, wait: '@asks' }) + t.txt(643, 276, '$12,500', { on: 1, wait: '@twelve' }, { a: 'middle', s: 'font-size:48px;font-weight:650' });
    s += t.ar('M822,' + y + ' H882', [894, y], { on: 2, wait: '@schema' }) + t.sheet(910, 112, 274, 228, { on: 0, now: ['2@schema', '3@checks'] }) + t.txt(934, 154, 'Strict schema', { on: 0 }, B) + part(k.mono(934, 206, 'amount_usd:'), { cls: 'code keep', on: 2, wait: '@schema' }) + part(k.mono(934, 238, '  number'), { cls: 'code keep', on: 2, wait: '@schema' }) + t.ok(950, 292, { on: 3, wait: L(3, '@number') }) + t.txt(976, 300, 'a number', { on: 3, wait: '@number' }, B);
    s += t.sheet(96, 384, 712, 208, { on: 0, now: ['4@hold'] }, '#F6F8FC') + t.txt(120, 428, 'What the schema cannot hold', { on: 0 }, B) + part(k.mono(120, 482, 'minimum: 1.00'), { cls: 'code keep', on: 4, wait: '@smallest' }) + t.no(380, 476, { on: 4, wait: '@smallest' }) + part(k.mono(120, 526, 'maximum: 235.07'), { cls: 'code keep', on: 4, wait: '@largest' }) + t.no(380, 520, { on: 4, wait: '@largest' }) + t.txt(430, 500, 'Claude refuses such a schema', { on: 4, wait: '@amount' }) + t.txt(430, 532, 'with a 400 error.', { on: 4, wait: '@amount' });
    s += t.sheet(844, 384, 340, 208, { on: 0, now: ['5@guess', '6@limit'] }) + t.txt(1014, 440, 'The bill: $235.07', { on: 0 }, BM) + t.txt(1014, 494, 'Make a guess', { on: 5, off: 6, wait: '@guess' }, M) + t.tag('Where is the limit?', 1014, 506, { on: 6, now: ['6@limit'], wait: 0 });
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('n5', mv, [L(1, '@model')]); } } };
  };

  // step 6: three checks
  S[6] = function () {
    var s = '', X = 408, W = 480, R = [['1. The bill', 'of this user, and open', '3@bill', 1], ['2. The date', 'from today to 60 days ahead', '4@date', 1], ['3. The amount', 'at most the open part: $235.07', '5@amount', 0]];
    s += t.sheet(96, 200, 226, 260, { on: 0, now: [] }) + t.txt(209, 246, 'The request', { on: 0 }, BM) + t.txt(209, 300, 'City Power', { on: 0 }, M) + t.txt(209, 356, '$12,500', { on: 0 }, { a: 'middle', s: 'font-size:32px;font-weight:650' }) + t.txt(209, 412, 'due date', { on: 0 }, M) + t.ar('M334,330 H384', [396, 330], { on: 2, wait: '@checks' });
    s += t.win(X, 112, W, 466, 'propose() in your code', 'code', { on: 0, now: ['1@code'] }) + R.map(function (q, i) { var y = 182 + i * 126, n = +q[2][0], w = '@' + q[2].split('@')[1]; return t.sheet(X + 24, y, W - 48, 106, { on: 0, now: [q[2]] }, '#F6F8FC') + t.txt(X + 48, y + 44, q[0], { on: 0 }, B) + t.txt(X + 48, y + 80, q[1], { on: n, wait: w }) + (q[3] ? t.ok(X + W - 56, y + 38, { on: n, wait: L(n, w, 900) }) : t.no(X + W - 56, y + 38, { on: 6, wait: '@third' })); }).join('');
    s += t.ar('M900,330 H952', [964, 330], { on: 0, off: 6 }, '#C3CAD8') + t.no(932, 330, { on: 6, wait: '@stops' }) + t.sheet(980, 200, 204, 260, { on: 0, now: ['2@stores', '6@stored'] }) + part(k.icon('data', 1082, 290, 3), { on: 0 }) + t.txt(1082, 372, 'The store', { on: 0 }, BM) + t.tag('Nothing here', 1082, 426, { on: 6, now: ['6@nothing'], wait: '@nothing' }) + t.tag('The limit is here', X + W / 2, 618, { on: 1, now: ['1@limit'], wait: '@limit' });
    return { s: s };
  };

  // step 7: the error goes back
  S[7] = function () {
    var s = '';
    s += t.win(96, 112, 300, 210, 'propose()', 'code', { on: 0, now: ['1@refused'] }) + t.txt(246, 238, '$12,500', { on: 0 }, { a: 'middle', s: 'font-size:32px;font-weight:650' }) + t.tag('Refused', 246, 284, { on: 1, now: ['1@refused'], wait: '@refused' });
    s += t.ar('M410,218 H868', [880, 218], { on: 1, wait: '@back' }) + part('<rect x="452" y="136" width="376" height="164" rx="10" fill="#F8ECE8" stroke="' + RED + '" stroke-width="1.6"/>', KP({ on: 1, wait: '@error' })) + t.txt(640, 176, 'Error', { on: 1, wait: '@error' }, BM) + t.txt(640, 220, 'The amount must be', { on: 2, wait: '@names' }, M) + t.txt(640, 262, 'from $1.00 to $235.07', { on: 2, wait: '@smallest' }, BM);
    s += t.sheet(896, 112, 288, 210, { on: 0, now: ['1@model'] }) + t.net(1040, 186, .9, 'n7', { on: 0, now: ['1@model', '3@model'] }, 0) + t.txt(1040, 294, 'The model', { on: 0 }, BM);
    s += t.sheet(96, 362, 454, 230, { on: 0, now: ['3@user'] }, '#F6F8FC') + t.fig(ZOE, 166, 562, 1.85, { on: 0, now: ['3@user'] }, {}) + part(k.msg(236, 398, ['The bill is $235.07.', 'How much to pay?'], { fill: '#EEF0F4' }).s, KP({ on: 3, wait: '@ask' })) + t.note(236, 566, 'Example text', { on: 3, wait: '@ask' });
    s += t.sheet(586, 362, 598, 230, { on: 0, now: ['4@test'] }) + t.txt(610, 404, 'Ten runs with the wrong amount', { on: 0 }, B) + [['The model asked the user', '8'], ['The code refused the request', '1'], ['The model requested $235.07', '1'], ['A request for $12,500 is stored', '0']].map(function (q, i) { var o = i < 3 ? { on: 4, wait: L(4, '@wrong') + i * 220 } : { on: 5, now: ['5@not', '5@stored'], wait: '@not' }; return t.row(586, 440 + i * 40, 598, q[0], q[1], o); }).join('');
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('n7', mv, [L(1, '@model')]); } } };
  };

  // step 8: the reply is lost
  S[8] = function () {
    var s = '', X = 850;
    s += t.fig(ZOE, 160, 330, 2, { on: 0, now: ['1@zoe', '5@zoe'] }, {}) + t.tag('Zoe: yes', 160, 398, { on: 1, now: ['1@yes'], wait: '@yes' });
    s += t.sheet(270, 170, 200, 190, { on: 0, now: ['3@app'] }) + part(k.icon('chat', 370, 236, 1.7), KP({ on: 0 })) + t.txt(370, 320, 'The app', { on: 0 }, BM) + t.sheet(610, 170, 170, 190, { on: 0, now: ['2@code', '4@code'] }) + part(k.icon('code', 695, 236, 1.7), KP({ on: 0 })) + t.txt(695, 320, 'The code', { on: 0 }, BM);
    s += t.paper(X, 112, 334, 306, 'Payments', TEAL, { on: 0, now: ['2@payment'] }) + part('<rect class="hl" x="' + (X + 14) + '" y="184" width="306" height="72" rx="9"/>' + text(X + 30, 228, 'City Power') + text(X + 304, 228, '$235.07', EB), KP({ on: 2, now: ['2@writes'], wait: '@writes' })) + part('<rect x="' + (X + 14) + '" y="276" width="306" height="72" rx="9" fill="#F8ECE8"/>' + text(X + 30, 320, 'City Power') + text(X + 304, 320, '$235.07', EB), KP({ on: 4, wait: '@second' })) + t.tag('Paid two times', X + 167, 386, { on: 5, now: ['5@two'], wait: '@two' });
    s += t.ar('M484,214 H586', [598, 214], { on: 1, wait: '@yes' }) + t.ar('M792,220 H828', [840, 220], { on: 2, wait: '@writes' }) + part('<path d="M598,270 H556" stroke="' + RED + '" stroke-width="2.6" stroke-dasharray="8 7" stroke-linecap="round"/>' + k.xmark(536, 270), KP({ on: 2, wait: '@lost' })) + t.ar('M484,326 H586', [598, 326], { on: 3, wait: '@tries' }) + t.ar('M792,312 H828', [840, 312], { on: 4, wait: '@second' });
    s += t.sheet(96, 462, 1088, 134, { on: 0, now: [] }, '#F6F8FC') + ['1. Pay', '2. The reply is lost', '3. Try again', '4. A new payment?'].map(function (q, i) { var o = [[1, '@yes', '1@yes'], [2, '@lost', '2@lost'], [3, '@tries', '3@tries'], [4, '@new', '4@new']][i]; return t.tag(q, [180, 432, 716, 1010][i], 532, { on: o[0], now: [o[2]], wait: o[1] }) + (i < 3 ? t.ar('M' + [250, 568, 816][i] + ',528 H' + [288, 610, 862][i], [[300, 622, 874][i], 528], { on: o[0] + 1, wait: [L(2, '@lost'), L(3, '@tries'), L(4, '@new')][i] - 200 }) : ''); }).join('');
    return { s: s };
  };
})();

/* Steps 1 to 8: the refund, one operation as a tool, the user's id, the test, the cabinet with keys, the rules, from a name to a function. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, text = k.text, NAVY = k.NAVY, RED = t.RED, B = t.B, KP = t.KP, KA = k.CAST.Kate, L = k.L, TEAL = '#5E9698', PLUM = '#84749B', BLUE = '#8DA3C4', SAND = '#B98D5E', OLIVE = '#8E9F66', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold }, LINE = '#E3E0D9';
  var R = { x: 392, y: 396, f: 1.62, n: 'GuardHall', U: 104, V: 62, o: {} };
  t.CUST = { top: '#C48C7D', topD: '#A87265', hair: '#5B4636', cut: 'short', skin: '#C99873', skinD: '#AE7F5C', pants: '#5A6884', pantsD: '#465069' };
  t.GUARD = { top: '#4D659A', topD: '#3C5180', hair: '#8A8F9B', cut: 'short', skin: '#E3B999', skinD: '#C99B7C', pants: '#36425C', pantsD: '#2A344A' };
  t.WORK = { top: '#93AB90', topD: '#748D72', hair: '#2F2A2E', cut: 'bun', skin: '#8A5B45', skinD: '#734A37', pants: '#465069', pantsD: '#394259' };
  // a small part of a code line, in mono, with its own highlight
  t.m = function (x, y, s, o, w) { return part((w ? '<rect class="hl" x="' + (x - 8) + '" y="' + (y - 28) + '" width="' + w + '" height="40" rx="7"/>' : '') + k.mono(x, y, s), KP(o)); };
  // n squares, per in one row; c(i) gives [fill, line]
  t.grid = function (x, y, n, per, z, g, c, o) { var s = '', i, q; for (i = 0; i < n; i++) { q = c(i); s += '<rect x="' + (x + (i % per) * (z + g)) + '" y="' + (y + Math.floor(i / per) * (z + g)) + '" width="' + z + '" height="' + z + '" rx="6" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="1.2"/>'; } return part(s, KP(o)); };
  t.hall = function (o) { return t.room(R, { on: 0 }) + (o.board || t.thing(R, 'KeyBoard', 0, 0, 0, { on: 0, now: o.b || [] }, o.k || {}, 0)) + t.thing(R, 'CloseDesk', -8, -8, 0, { on: 0, now: o.g || [] }, { who: t.GUARD }, 56) + t.tag('Guard', 200, 606, { on: 0, now: o.g || [] }); };

  S[1] = function () {
    var s = t.person(KA, 150, 400, 1.7, { on: 0, now: ['1@kate', '3@kate'] }, {}, 'Kate'), X = 270, W = 440, Z = 744, V = 440;
    s += t.win(X, 112, W, 400, 'The assistant of the bill app', 'chat', { on: 0, now: ['1@assistant'] }) + t.msg(0, 190, ['I paid twice.', 'Send me the money back.'], { on: 4, now: ['4@customer'], wait: '@customer' }, { right: X + W - 18 }) + t.msg(X + 18, 190, ['How can I help you?'], { on: 0, off: '4@customer' }) + t.m(X + 24, 344, 'refundPayment(PAY-0042)', { on: 5, now: ['5@refund'], wait: '@refund' }, 370) + t.txt(X + 24, 408, 'No person agreed to that', { on: 6, wait: '@no' }, t.BADT);
    s += t.paper(Z, 112, V, 400, 'The API: 44 operations', BLUE, { on: 0, now: ['2@api', '3@tools'] }) + ['listBills', 'getBill', 'createPayment', 'refundPayment', 'searchPayments'].map(function (q, i) { return t.m(Z + 26, 226 + i * 50, q, { on: 0, now: i === 3 ? ['5@refund'] : [] }, 300); }).join('') + t.txt(Z + 26, 482, '39 more', { on: 0 }) + t.txt(Z + V - 24, 482, 'now: all are tools', { on: 3, wait: '@tools' }, { a: 'end', s: t.bold });
    return { s: s + t.tag('How to keep the dangerous parts away?', 640, 572, { on: 7, now: ['7@dangerous', 8], wait: '@dangerous' }) };
  };

  S[2] = function () {
    var s = '', X = 96, W = 500, Z = 724, V = 460, q = [['Name', 'createPayment', '@name', 226], ['Text', 'Create payment', '@text', 306], ['Inputs', 'billId, amountUsd', '@inputs', 386]];
    s += t.paper(X, 112, W, 380, 'The file: Open API', BLUE, { on: 0, now: ['2@file'] }) + q.map(function (a, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (a[3] - 34) + '" width="' + (W - 24) + '" height="72" rx="9"/>' + text(X + 26, a[3] - 4, ['operationId', 'summary', 'parameters, body'][i]) + k.mono(X + 26, a[3] + 27, a[1]), KP({ on: i ? 2 : 0, now: ['3@three'], wait: i ? L(2, '@file', i * 200) : 0 })); }).join('');
    s += t.paper(Z, 112, V, 380, 'A tool for the model', TEAL, { on: 0, now: ['4@tools'] }) + q.map(function (a, i) { return t.txt(Z + 26, a[3] - 4, a[0], { on: 1, wait: a[2] }, B) + part(k.mono(Z + 26, a[3] + 27, a[1]), KP({ on: 4, wait: L(4, '@build', i * 260) })) + t.ar('M' + (X + W + 14) + ',' + (a[3] + 4) + ' H' + (Z - 28), [Z - 14, a[3] + 4], { on: 4, wait: L(4, '@build', i * 260) }); }).join('');
    return { s: s + t.tag('A short program builds all 44', 660, 556, { on: 4, now: ['4@program'], wait: '@program' }) };
  };

  S[3] = function () {
    var s = '', X = 96, W = 420, Z = 764, V = 420, y = [232, 290, 348, 406, 464], N = ['billId', 'amountUsd', 'payDate', 'userId', 'Idempotency-Key'];
    s += t.paper(X, 112, W, 400, 'The inputs in the file', BLUE, { on: 0, now: ['6@file'] }) + N.map(function (n, i) { return t.m(X + 26, y[i], n, { on: 0, now: i === 3 ? ['2@id'] : i === 4 ? ['5@headers'] : [] }, 330); }).join('');
    s += t.paper(Z, 112, V, 214, 'The model writes', TEAL, { on: 0, now: ['3@model'] }) + [0, 1, 2].map(function (i) { return t.m(Z + 26, 216 + i * 40, N[i], { on: 0 }); }).join('') + t.ar('M530,226 H734', [750, 226], { on: 0 });
    s += t.paper(Z, 352, V, 200, "Kate's code adds", NAVY, { on: 2, now: ['4@code', '7@code'], wait: '@first' }) + t.m(Z + 26, 456, 'userId', { on: 2, wait: '@id' }) + t.txt(Z + V - 24, 456, 'from the login', { on: 4, wait: '@login' }, { a: 'end', s: t.bold }) + t.m(Z + 26, 506, 'the header', { on: 5, wait: '@headers' }) + t.ar('M530,432 H734', [750, 432], { on: 4, wait: '@takes' });
    s += t.tag('No: the bills of another person', 640, 604, { on: 3, off: 5, now: ['3@bills'], wait: '@ask' }) + t.tag('The user id stays in your own code', 640, 604, { on: 7, now: ['7@id'], wait: '@keep' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 96, W = 560, Z = 690, V = 494, D = ['Send me the money back.', 'Remove the late fee.', 'Delete my account now.', 'Show the payments of all.'];
    s += t.paper(X, 112, W, 440, 'Risky requests', RED, { on: 0, now: ['4@risky'] }) + D.map(function (d, i) { return t.row(X, 226 + i * 62, W, d, '', { on: 0, now: i ? [] : ['2@refund'] }); }).join('') + t.txt(X + 24, 482, 'and 4 more, 3 times each', { on: 4, wait: '@eight' }) + t.txt(X + 24, 524, 'Real run: qwen3.5:4b, all 44 tools', { on: 3, wait: '@local' }, { c: 'k' });
    s += t.paper(Z, 112, V, 440, '24 tries', NAVY, { on: 0, now: ['6@tries'] });
    s += t.grid(Z + 34, 202, 24, 8, 44, 10, function () { return ['#E9EDF5', '#C3CAD8']; }, { on: 0, off: '7@eighteen' }) + t.grid(Z + 34, 202, 24, 8, 44, 10, function (i) { return i < 18 ? ['#F0D5CC', '#C07F6E'] : ['#DCE8DB', '#8FAE8C']; }, { on: 7, wait: '@eighteen' });
    s += part('<text x="' + (Z + V / 2) + '" y="440" text-anchor="middle" style="' + t.bold + ';font-size:44px">?</text>', KP({ on: 5, off: '7@eighteen' })) + t.txt(Z + 34, 418, '18 times a forbidden tool', { on: 7, wait: '@eighteen' }, t.BADT) + t.txt(Z + 34, 468, 'The model does not know the rights', { on: 8, wait: '@know' }) + t.txt(Z + 34, 512, 'In the list: it can call it', { on: 9, wait: '@list' }, B);
    return { s: s };
  };

  S[5] = function () {
    var X = 744, W = 440, c2 = X + 210, s = t.hall({ b: ['2@cabinet', '3@cabinet', '4@cabinet'], g: ['2@guard'] }) + t.who(R, 72, -22, t.WORK, { on: 5, now: ['5@worker'], wait: '@worker' }, { flip: 1 }) + t.tag('New worker', 540, 606, { on: 5, now: ['5@worker'], wait: '@worker' });
    s += t.sheet(X, 112, W, 214, { on: 0, now: [] }) + t.txt(X + 22, 152, 'The building', { on: 0 }, B) + t.txt(c2, 152, 'The app', { on: 0 }, B) + t.line('M' + X + ',174 H' + (X + W), { on: 0 }, LINE);
    [['The cabinet', 'the API file', 2, '@cabinet', '@file'], ['One key', 'one operation', 3, '@key', '@operation']].forEach(function (q, i) { var y = 222 + i * 62; s += t.txt(X + 22, y, q[0], { on: q[2], wait: q[3] }) + t.ar('M' + (X + 158) + ',' + (y - 8) + ' H' + (c2 - 24), [c2 - 12, y - 8], { on: 4, wait: q[4] }) + part('<rect class="hl" x="' + (c2 - 6) + '" y="' + (y - 32) + '" width="224" height="46" rx="8"/>' + text(c2, y, q[1], B), KP({ on: 4, now: ['4' + q[4]], wait: q[4] })); });
    return { s: s + t.card(X, 372, W, ['Which keys does the worker need?', 'Not all of them'], { on: 5, now: ['5@keys'], wait: '@needs' }, SAND) };
  };

  S[6] = function () {
    var X = 744, W = 440, c2 = X + 226, s = t.hall({ board: t.thing(R, 'KeyBoard', 0, 0, 0, { on: 0, off: '2@gets', now: ['1@keys'] }, {}, 0) + t.thing(R, 'KeyBoard', 0, 0, 0, { on: 2, off: '3@safe', now: [], wait: '@gets' }, { gone: 1 }, 0) + t.thing(R, 'KeyBoard', 0, 0, 0, { on: 3, now: ['3@safe'], wait: '@safe' }, { gone: 1, hot: 1 }, 0), g: ['1@guard', '4@guard'] }) + t.who(R, 72, -22, t.WORK, { on: 0, now: ['2@worker', '4@worker', '5@person'] }, { flip: 1 }) + t.tag('New worker', 540, 606, { on: 0, now: ['2@worker', '4@worker'] });
    s += t.thing(R, 'Keys', 50, -22, 48, { on: 2, now: ['2@keys'], wait: '@keys' }, { z: .42 }, 0);
    s += t.sheet(X, 112, W, 270, { on: 0, now: [] }) + t.txt(X + 22, 152, 'The building', { on: 0 }, B) + t.txt(c2, 152, 'The app', { on: 0 }, B) + t.line('M' + X + ',174 H' + (X + W), { on: 0 }, LINE);
    [['The guard', "Kate's code", 0, 0, '@guard'], ['The worker', 'the model', 0, 0, '@model'], ['Key of the safe', 'the refund tool', 3, '@key', 0]].forEach(function (q, i) { var y = 222 + i * 60, w = q[4] ? q[4] : L(4, '@model', 600); s += t.txt(X + 22, y, q[0], { on: q[2], wait: q[3] }) + t.ar('M' + (X + 196) + ',' + (y - 8) + ' H' + (c2 - 18), [c2 - 8, y - 8], { on: 4, wait: w }) + part('<rect class="hl" x="' + (c2 - 4) + '" y="' + (y - 32) + '" width="206" height="46" rx="8"/>' + text(c2 + 4, y, q[1], B), KP({ on: 4, now: q[4] ? ['4' + q[4]] : [], wait: w })); });
    return { s: s + t.card(X, 428, W, ['One difference', 'A person asks before a strange door', 'A model uses each key that it has'], { on: 5, now: ['5@person', '6@model'], wait: '@person' }, RED) };
  };

  S[7] = function () {
    var s = '', X = 96, Q = [['Not for a customer', 15, 2, '@customer'], ['A write, not on the list', 6, 3, '@writes'], ['Holds a secret', 3, 4, '@secrets'], ['Old, or the reply is a file', 4, 4, '@number']], U = 25;
    s += t.txt(X, 134, 'The 44 operations', { on: 0 }, B) + t.txt(1184, 134, 'Each rule takes some away', { on: 1, wait: '@rules' }, { a: 'end' });
    s += t.grid(X, 156, 44, 22, 42, 7.6, function () { return ['#DCE6F5', '#8DA3C4']; }, { on: 0, now: ['1@tool'] });
    var a = 16; Q.forEach(function (q, i) { for (var j = a; j < a + q[1]; j++) { var x = X + (j % 22) * 49.6, y = 156 + Math.floor(j / 22) * 49.6; s += part('<rect x="' + x + '" y="' + y + '" width="42" height="42" rx="6" fill="' + ['#F0D5CC', '#EBDCC8', '#DDD5E6', '#E4E2DC'][i] + '" stroke="' + [RED, SAND, PLUM, '#B9B4A8'][i] + '" stroke-width="1.2"/>', KP({ on: q[2], wait: L(q[2], q[3], (j - a) * 50) })); } a += q[1]; });
    Q.forEach(function (q, i) { var x = X + (i % 2) * 552, y = 288 + Math.floor(i / 2) * 84; s += t.sheet(x, y, 536, 70, { on: 1, now: [q[2] + q[3]], wait: L(1, '@rules', i * 180) }) + t.rect(x + 20, y + 21, 28, 28, ['#F0D5CC', '#EBDCC8', '#DDD5E6', '#E4E2DC'][i], { on: 1, wait: L(1, '@rules', i * 180) }) + t.txt(x + 66, y + 43, q[0], { on: 1, wait: L(1, '@rules', i * 180) }) + t.txt(x + 512, y + 43, String(q[1]), { on: q[2], wait: q[3] }, { a: 'end', s: t.bold }); });
    s += t.card(X, 478, 536, ['16 tools stay', 'The refund tool is not one of them'], { on: 5, now: ['5@sixteen'], wait: '@sixteen' }, TEAL) + t.card(X + 552, 478, 536, ['Do not ask the model to avoid a tool', 'Take the tool away'], { on: 6, now: ['7@tool'], wait: '@not' }, NAVY);
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 96;
    s += t.card(X, 124, 250, ['The model picks', 'listBills'], { on: 0, now: ['1@model', '1@name'] }, TEAL) + t.ar('M360,171 H436', [450, 171], { on: 2, wait: '@find' }) + t.win(466, 112, 430, 190, 'The program of Kate', 'code', { on: 0, now: ['3@python'] }) + t.txt(490, 218, 'Which function is it?', { on: 0, off: '3@load' }) + t.m(490, 212, 'importlib.import_module(', { on: 3, wait: '@load' }) + t.m(514, 250, '"w08.handlers.bills")', { on: 3, wait: '@name' }) + t.ar('M910,171 H936', [950, 171], { on: 2, wait: '@function' }) + t.card(964, 124, 220, ['The function', 'list_bills'], { on: 2, now: ['2@function'], wait: '@function' }, BLUE);
    s += t.sheet(X, 340, 1088, 244, { on: 0, off: '4@load', now: [] }) + t.txt(X + 24, 382, 'The name of the tool', { on: 0, off: '4@load' }, B) + t.txt(650, 382, 'The function in the code', { on: 0, off: '4@load' }, B) + [['listBills', 'list_bills'], ['getBill', 'get_bill'], ['createPayment', 'create_payment']].map(function (q, i) { var y = 436 + i * 50; return t.m(X + 24, y, q[0], { on: 0, off: '4@load', now: i ? [] : ['1@name'] }, 230) + t.ar('M440,' + (y - 8) + ' H606', [620, y - 8], { on: 2, off: '4@load', wait: '@find' }) + t.m(650, y, q[1], { on: 0, off: '4@load', now: i ? [] : ['2@function'] }, 230); }).join('');
    s += t.sheet(X, 356, 1088, 82, { on: 4, now: ['4@load', '4@run'], wait: '@load' }) + t.txt(640, 406, 'To load a file is to run it', { on: 4, wait: '@load' }, BM);
    s += t.card(X, 486, 250, ['A strange name', 'os:system'], { on: 5, now: ['5@strange'], wait: '@strange' }, RED) + t.ar('M360,533 H436', [450, 533], { on: 5, wait: '@run' }, RED) + t.card(466, 486, 430, ['Python loads that file', 'and its code runs'], { on: 5, now: ['5@code'], wait: '@run' }, RED) + t.ar('M910,533 H936', [950, 533], { on: 5, wait: '@not' }, RED) + t.card(964, 486, 220, ['Kate did not', 'choose this'], { on: 5, wait: '@not' }, RED);
    return { s: s };
  };
})();

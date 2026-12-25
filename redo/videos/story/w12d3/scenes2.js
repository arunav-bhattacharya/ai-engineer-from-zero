/* Steps 8 to 14: the four tables, the unclear reply, the code, the ten messages, the form, the two checks, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, G = t.G, BAD = t.BAD, ZOE = k.CAST.Zoe, MID = { a: 'middle' }, MB = { a: 'middle', s: 'font-weight:650' };

  S[8] = function () {
    var s = '', T = [['users', 'name, card'], ['bills', 'company, amount, date'], ['payment_requests', 'waits for a yes'], ['payments', 'the money that moved']];
    s += t.paper(96, 118, 300, 324, 'fakedata.py', '#84749B', { on: 0, now: ['1@file'] }) + part([0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M124,' + (212 + i * 36) + ' h' + [220, 180, 236, 150, 200, 120][i] + '" stroke="#B9C5DA" stroke-width="7" stroke-linecap="round"/>'; }).join(''), KP({ on: 0 })) + t.ar('M410,280 H458', [470, 280], { on: 1, wait: '@makes' });
    s += T.map(function (q, i) { var x = 486 + (i % 2) * 358, y = 118 + Math.floor(i / 2) * 170; return t.paper(x, y, 340, 154, q[0], '#5E9698', { on: 1, wait: L(1, '@tables') + i * 200, now: i === 0 ? ['3@user', '3@table'] : i > 1 ? ['1@later'] : [] }) + t.txt(x + 26, y + 106, q[1], { on: 1, wait: L(1, '@tables') + i * 200 }, { c: 'k' }); }).join('');
    s += t.tag('Later parts add only code', 246, 484, { on: 2, now: ['2@add'], wait: '@add' });
    s += t.block(486, 480, 340, 66, '4242 4242 4242 4242', '#F4E2DD', RED, { on: 3, now: ['4@test', '5@full'], wait: '@card' }) + t.ar('M840,513 H912', [924, 513], { on: 3, wait: '@last' }) + t.block(940, 480, 244, 66, 'card: 4242', '#E6EFE6', GREEN, { on: 3, now: ['3@four'], wait: '@last' }) + t.txt(656, 584, 'A public test number', { on: 4, wait: '@publishes' }, MID) + t.tag('Not there: it cannot leak', 1040, 588, { on: 5, now: ['5@leak'], wait: '@leak' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', y = [150, 296, 442], n = [['policy', 'read the docs'], ['account', 'read the bills'], ['other', 'a polite handoff']];
    s += t.net(200, 316, 1.2, 'r9', { on: 0, now: ['1@router', '3@router'] }, 'Router') + part(k.msg(330, 268, ['This is about policy,', 'or maybe account.'], { fill: '#F4E2DD' }).s, KP({ on: 3, wait: '@this' })) + t.tag('One word, please', 456, 200, { on: 2, now: ['2@word'], wait: '@word' });
    s += n.map(function (q, i) { return part('<rect class="hl" x="794" y="' + (y[i] - 6) + '" width="396" height="122" rx="16"/><rect x="800" y="' + y[i] + '" width="384" height="110" rx="12" fill="' + (i === 2 ? '#E6EFE6' : '#fff') + '" stroke="' + (i === 2 ? GREEN : '#AEB8CB') + '" stroke-width="1.8"/>' + text(828, y[i] + 48, q[0], B) + text(828, y[i] + 82, q[1]), KP({ on: 0, now: ['2@' + q[0]].concat(i === 2 ? ['6@other'] : ['3@' + q[0]]) })); }).join('');
    s += t.ar('M620,290 H700 V205 H774', [786, 205], { on: 3, wait: '@policy', off: '6@third' }, '#8793AC', { dash: 1 }) + t.ar('M620,320 H700 V351 H774', [786, 351], { on: 3, wait: '@account', off: '6@third' }, '#8793AC', { dash: 1 }) + part(text(700, 420, '?', { a: 'middle', s: 'font-size:44px;font-weight:650' }), KP({ on: 4, wait: '@guess', off: '6@third' })) + t.ar('M456,366 V497 H774', [786, 497], { on: 6, wait: '@third' }, GREEN);
    s += t.tag('Which path runs?', 456, 440, { on: 5, now: ['5@which'], wait: '@which', off: '6@third' }) + t.tag('It takes no action', 992, 592, { on: 6, now: ['6@no'], wait: '@no' });
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('r9', mv, [L(1, '@model')]); } } };
  };

  S[10] = function () {
    var s = '', X = 760, W = 424, y = function (i) { return 200 + i * 124; };
    s += t.code(96, 118, 630, 'helper/intent.py', [['found = [r for r in ROUTES if', { on: 0, now: ['3@each'] }], ['  re.search(rf"\\b{r}\\b",', { on: 0, now: ['3@looks'] }], ['            reply.lower())]', { on: 0, now: ['2@small'] }], ['', { on: 0 }], ['return found[0]', { on: 0, now: ['4@takes'] }], ['  if len(found) == 1', { on: 0, now: ['4@one'] }], ['  else "other"', { on: 0, now: ['5@other'] }]], { on: 0, now: ['1@code'] }, '#84749B', 46);
    s += t.paper(X, 118, W, 402, 'The reply of the router', '#8DA3C4', { on: 0, now: ['1@reply'] });
    s += [['ACCOUNT', 'account', 1, '@reply', 4, '@takes', G], ['policy, or maybe account', 'other', 5, '@two', 5, '@returns', BAD], ['I am not sure', 'other', 5, '@none', 5, '@returns', BAD]].map(function (q, i) { var yy = 224 + i * 100; return t.txt(X + 26, yy, q[0], { on: q[2], wait: q[3] }) + t.txt(X + 60, yy + 40, q[1], { on: q[4], wait: L(q[4], q[5]) + i * 150 }, Object.assign({}, q[6])) + t.ar('M' + (X + 28) + ',' + (yy + 32) + ' H' + (X + 40), [X + 50, yy + 32], { on: q[4], wait: L(q[4], q[5]) + i * 150 }); }).join('');
    s += t.block(96, 562, 420, 58, 'Wrong guess: a wrong action', '#F4E2DD', RED, { on: 6, now: ['6@guess'], wait: '@guess' }) + t.block(540, 562, 420, 58, 'Handoff: no action', '#E6EFE6', GREEN, { on: 6, now: ['6@handoff'], wait: '@handoff' });
    return { s: s };
  };

  S[11] = function () {
    var s = t.home('Zoe', ['3@zoe', '5@she', '6@she']), X = 700, W = 484, i;
    s += t.pic('MoveBox', 790, 226, 1.5, { on: 0, now: ['1@box'] }, {}, [46, 22]) + t.txt(790, 292, 'always a box', { on: 1, wait: '@always' }, MID) + t.net(1050, 176, .85, 'r11', { on: 0, now: ['2@router'] }, 0) + t.txt(1050, 292, 'can pick a wrong path', { on: 2, wait: '@wrong' }, Object.assign({ a: 'middle' }, BAD));
    s += t.tag('Temperature 0: steadier, not certain', 942, 342, { on: 3, now: ['3@temperature', '4@steadier'], wait: '@temperature' });
    s += t.paper(X, 380, W, 220, '10 messages of her own', '#8DA3C4', { on: 0, now: ['5@messages'] });
    for (i = 0; i < 10; i++) s += part(k.cell(X + 46 + i * 43.5, 486, 'off', 36), KP({ on: 0 })) + part(k.cell(X + 46 + i * 43.5, 486, i === 6 || i === 8 ? 'bad' : 'ok', 36), KP({ on: 6, wait: L(6, '@counts') + i * 70 }));
    s += t.txt(X + 26 + 6 * 43.5, 536, '3 tricky', { on: 5, wait: '@three' }, B) + part('<path d="M' + (X + 29 + 6 * 43.5) + ',511 h122" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/>', KP({ on: 5, wait: '@three' })) + t.txt(X + 26, 572, 'Wrong labels: 2', { on: 6, wait: '@wrong' }, BAD) + t.note(1184, 634, 'Example result', { on: 6, wait: '@counts' }, 'end');
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 680, W = 504;
    s += t.paper(96, 118, 520, 350, 'The form of the model', '#6E86AB', { on: 0, now: ['1@form'] }) + [['bill_id', 'BILL-1002'], ['amount', '20000'], ['pay_date', '2027-02-20']].map(function (q, i) { return t.line(108, 226 + i * 74, 240, q[0], { on: 1, wait: L(1, '@fill') + i * 200 }) + (i === 1 ? t.txt(390, 235, '', { on: 0 }) + part(text(390, 309, '20,000 dollars', B), KP({ on: 4, wait: '@twenty' })) : t.txt(390, 235 + i * 74, q[1], { on: 1, wait: L(1, '@fill') + i * 200 }, B)); }).join('');
    s += t.paper(X, 118, W, 350, 'The strict schema', '#84749B', { on: 2, wait: 0, now: ['2@schema'] }) + [['Each field is there', '@each'], ['No other field', '@other'], ['The amount is a number', '@number']].map(function (q, i) { return t.txt(X + 26, 235 + i * 74, q[0], { on: 3, wait: q[1] }, B) + t.ok(X + W - 50, 227 + i * 74, { on: 6, wait: L(6, '@no') + i * 200 }); }).join('');
    s += t.ar('M630,292 H654', [666, 292], { on: 2, wait: '@enforces' }) + t.tag('Does the schema stop it?', 356, 526, { on: 5, now: ['5@does'], wait: '@does' }) + t.tag('No: 20,000 is a number', 932, 526, { on: 6, now: ['6@number'], wait: '@number' }) + t.note(1184, 600, 'Example payment', { on: 1, wait: '@payment' }, 'end');
    return { s: s };
  };

  S[13] = function () {
    var s = '';
    s += t.block(96, 246, 220, 90, '20,000 dollars', '#DCE5F4', '#8DA3C4', { on: 0, now: ['2@amount', '4@amount'] }) + t.ar('M330,291 H374', [386, 291], { on: 0 });
    s += t.paper(402, 150, 340, 290, 'The schema', '#84749B', { on: 0, now: ['1@schema', '6@schema'] }) + t.txt(428, 256, 'Checks the shape', { on: 1, wait: '@shape' }, B) + t.txt(428, 316, 'A number?', { on: 2, wait: '@number' }) + t.ok(690, 308, { on: 2, wait: '@number' }) + t.txt(428, 376, 'A highest amount?', { on: 2, wait: '@highest' }, { c: 'k' }) + t.no(690, 368, { on: 2, wait: '@highest' });
    s += t.ar('M756,291 H800', [812, 291], { on: 3, wait: '@code' }) + t.paper(828, 150, 356, 290, 'The code of Zoe', GREEN, { on: 3, wait: 0, now: ['3@code', '4@code', '6@code'] }) + t.txt(854, 256, 'Checks the rules', { on: 3, wait: '@rule' }, B) + t.txt(854, 316, 'Limit: 10,000', { on: 4, wait: '@limit' }) + t.txt(854, 376, '20,000 is too much', { on: 5, wait: '@twenty' }, BAD) + t.no(1146, 368, { on: 5, wait: '@much' });
    s += t.ar('M1006,454 V504', [1006, 516], { on: 5, wait: '@returns' }, RED, { a: 90 }) + t.block(828, 530, 356, 66, 'An error, no money moves', '#F4E2DD', RED, { on: 5, now: ['5@error'], wait: '@error' });
    s += t.tag('Shape: the schema', 300, 563, { on: 6, now: ['6@shape'], wait: '@shape' }) + t.tag('Rules: the code', 600, 563, { on: 6, now: ['6@rules'], wait: '@rules' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', c = [[['A thin slice of all parts', 'not one full part'], 2, '@thin', '#6E86AB'], [['A trace line', 'for each turn, end to end'], 3, '@runs', '#5E9698'], [['One stub at a time', 'the real code takes its place'], 4, '@one', GREEN], [['A seed and a pinned version', 'the same fake data'], 5, '@seed', '#84749B'], [['An unclear label', 'the path that takes no action'], 6, '@unclear', RED], [['Each limit', 'in the code'], 7, '@limit', NAVY]];
    s += c.map(function (q, i) { return t.card(96 + (i % 2) * 400, 124 + Math.floor(i / 2) * 128, 384, q[0], { on: q[1], wait: q[2], now: [q[1] + q[2]] }, q[3]); }).join('') + part('' + text(488, 307, 'Which part comes first?', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: '2@none' }));
    s += t.who(ZOE, 1050, 420, 1.9, { on: 0, now: ['2@zoe', '8@now'] }, {}, 0) + t.tag('Zoe', 1050, 474, { on: 0, now: ['2@zoe', '8@now'] });
    s += t.ltag('1  Go to the task', 96, 560, { on: 8, now: ['8@task'], wait: '@task' }) + t.ltag('2  Build the skeleton', 340, 560, { on: 9, now: ['9@build'], wait: '@build' }) + t.ltag('3  Send a fake card number', 628, 560, { on: 9, now: ['9@fake'], wait: '@fake' }) + t.ltag('4  Look in the trace', 966, 560, { on: 10, now: ['10@trace'], wait: '@look' });
    return { s: s };
  };
})();

/* Steps 10 to 19: forty sections, two reasons, the pile, one section, fields for code, the schema, the form, the wrong value, the check, the end. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, C = t.C, KA = k.CAST.Kate, tok = k.tok, OKG = { s: 'font-weight:650;fill:#4C7A57' }, BADT = { s: 'font-weight:650;fill:#8E4636' };

  function forty(o, f) { var s = '', i; for (i = 0; i < 40; i++) { var x = 126 + (i % 10) * 54, y = 206 + Math.floor(i / 10) * 74; s += f(i, x, y); } return s; }
  S[10] = function () {
    var s = '', X = 726, V = 458;
    s += t.txt(96, 146, 'The fee policy: 40 sections', { on: 0 }, B) + forty(0, function (i, x, y) { return part(k.page(x, y, 1.05, i === 39 ? NAVY : 0), KP(i < 3 ? { on: 0 } : { on: 2, wait: L(2, '@forty') + i * 28 })); });
    s += part('<rect x="' + (612 - 28) + '" y="' + (428 - 35) + '" width="56" height="70" rx="8" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>', KP({ on: 3, wait: '@right' })) + t.tag('The right rule: section 40', 452, 514, { on: 3, now: ['3@rule'], wait: '@right' }, [606, 464]);
    s += t.paper(X, 118, V, 282, 'What the code sends', C.teal, { on: 1, now: ['1@safe'], wait: '@refund' }) + [['The briefing', C.blue, 1], ['All 40 sections', C.plum, 2], ['The chat so far', C.olive, 1], ['The question', NAVY, 1]].map(function (q, i) { return t.srow(X, 220 + i * 50, V, q[1], q[0], { on: q[2], now: q[2] === 2 ? ['2@sections'] : [], wait: q[2] === 2 ? '@sends' : L(1, '@refund') + 200 * i }); }).join('');
    s += t.ar('M672,300 H700', [714, 300], { on: 2, wait: '@sections' }) + t.card(X, 448, V, ['The answer can still get worse', 'Why?'], { on: 3, now: ['3@worse'], wait: '@still' }, C.red);
    return { s: s };
  };

  S[11] = function () {
    var s = '', X = 96, V = 500, Z = 640, U = 260;
    s += t.paper(X, 118, V, 384, 'Reason 1: the length', C.plum, { on: 0, now: ['1@length'] }) + t.txt(X + 26, 216, 'Right answers', { on: 0 }) + part('<path d="M136,236 V432 H560" fill="none" stroke="#8793AC" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 0 })) + part(text(562, 470, 'Length of the input', { a: 'end' }), KP({ on: 0 }));
    s += t.ar('M146,254 C270,262 400,316 540,404', 0, { on: 2, wait: '@mistakes' }, '#A06353', { w: 4 }) + t.note(X, 536, 'Chroma, 18 models. The line shows only the direction.', { on: 2, wait: '@eighteen' }) + t.tag('More mistakes', 440, 262, { on: 2, now: ['2@mistakes'], wait: '@mistakes' });
    s += t.txt(Z, 152, 'Reason 2: a conflict', { on: 3, wait: '@another' }, B);
    s += t.paper(Z, 178, U, 128, 'Old copy', C.red, { on: 4, now: ['4@old'], wait: '@old' }) + t.row(Z, 278, U, 'Late fee', '$35', { on: 4, now: ['4@thirty'], wait: '@thirty' }) + t.paper(Z + 284, 178, U, 128, 'New rule', C.green, { on: 4, now: ['4@new'], wait: '@new' }) + t.row(Z + 284, 278, U, 'Late fee', '$25', { on: 4, now: ['4@twenty'], wait: '@twenty' });
    s += t.net(912, 402, .62, 'n11', { on: 5, now: ['5@model'], wait: '@model' }, 0) + t.ar('M770,322 V402 H836', [848, 402], { on: 5, wait: '@model' }) + t.ar('M1054,322 V402 H988', [976, 402], { on: 5, wait: '@model' }, NAVY, { a: 180 });
    s += t.person(KA, 912, 584, .95, { on: 5, now: ['5@kate'], wait: '@kate' }, {}, 0) + t.msg(700, 520, ['It is $35.'], { on: 5, now: ['5@two'], wait: '@two' }, { fill: '#F4E2DD' }) + t.msg(990, 520, ['It is $25.'], { on: 5, now: ['5@two'], wait: L(5, '@two') + 300 }, { fill: '#E1ECE2' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', R = t.R, X = 806, V = 378, d = t.desk(-22, 0), z = 1.15, i;
    s += t.office({ on: 0 }, ['2@colleague', '6@she']) + t.who(R, -48, -46, t.MAN, { on: 0, now: ['2@customer'] }, {});
    s += part(k.halo(d[0], d[1] - 20, 44, 50) + draw('PaperPile', d[0], d[1], 1.5, {}), KP({ on: 0, off: '5@away', now: ['1@pile'] })) + part(draw('Sheet', d[0], d[1], .8, {}), KP({ on: 5, wait: '@one' }));
    s += t.who(R, 104, 14, t.BOSS, { on: 5, now: ['5@boss'], wait: '@boss' }, { flip: 1, pose: 'carry' }) + t.tag('Forty papers', 190, 624, { on: 1, off: '5@away', now: ['1@forty'], wait: '@forty' }) + t.tag('One page', 190, 624, { on: 5, now: ['5@one'], wait: '@page' }) + t.tag('Her boss', 510, 624, { on: 5, now: ['5@boss'], wait: '@boss' });
    s += t.paper(X, 118, V, 128, 'Old price list', C.red, { on: 3, off: '5@away', now: ['3@old'], wait: '@old' }) + t.row(X, 220, V, 'Late fee', '35 dollars', { on: 3, off: '5@away', now: ['4@two'], wait: '@old' });
    s += t.paper(X, 276, V, 128, 'Section 40', C.green, { on: 4, now: ['5@page', '6@page'], wait: '@two' }) + t.row(X, 378, V, 'Late fee', '25 dollars', { on: 4, now: ['4@two', '6@fee'], wait: '@two' });
    s += t.tag('Which one is right?', X + V / 2, 450, { on: 4, off: '5@away', now: ['4@which'], wait: '@which' }) + t.card(X, 446, V, ['She says', 'The late fee is 25 dollars.'], { on: 6, now: ['6@gives'], wait: '@gives' }, C.green);
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 96, V = 600, u = .17, Z = 742, U = 442;
    s += t.paper(X, 118, V, 366, 'Policy in the call, in tokens', C.plum, { on: 0 }) + t.txt(X + 26, 222, 'All 40 sections', { on: 0 }) + t.bar(X + 26, 238, 3000 * u, 40, C.red, { on: 0 }) + part(text(X + 26 + 3000 * u - 14, 266, '3,000', { a: 'end', s: 'font-weight:650;fill:#fff' }), KP({ on: 0 }));
    s += t.tag('Money', 216, 318, { on: 1, now: ['1@money'], wait: '@money' }) + t.tag('Time', 326, 318, { on: 1, now: ['1@time'], wait: '@time' }) + t.txt(386, 326, 'on every call', { on: 1, wait: '@every' });
    s += t.txt(X + 26, 398, 'Only section 40', { on: 2, wait: '@only' }) + t.bar(X + 26, 414, 75 * u, 40, GREEN, { on: 2, wait: '@section' }) + t.txt(X + 26 + 75 * u + 14, 442, '75', { on: 2, wait: '@section' }, B) + t.note(X, 520, 'Example sizes', { on: 0 });
    s += t.win(Z, 118, U, 366, 'Support bot of Pay River', 'chat', { on: 0 }) + part(k.msg(0, 192, ['Why was I charged', 'a late fee?'], { right: Z + U - 16 }).s, KP({ on: 2, wait: '@question' })) + t.msg(Z + 16, 304, ['The late fee is $25. We charge', 'it 5 days after the due date.'], { on: 3, now: ['3@answer'], wait: '@answer' }, { fill: '#E1ECE2' }) + t.ok(Z + 40, 430, { on: 3, wait: '@right' }) + t.txt(Z + 62, 438, 'Right again', { on: 3, wait: '@right' }, B);
    s += t.tag('Send what helps, leave the rest out', 640, 580, { on: 4, now: [4], wait: '@send' });
    return { s: s };
  };

  var J = function (n) { return tok.s('"' + n + '"'); };
  S[14] = function () {
    var s = '', X = 96, V = 480, Z = 704, U = 480;
    s += t.paper(X, 104, V, 170, 'Message of Kate', C.olive, { on: 0, now: ['1@message'] }) + t.txt(X + 26, 204, 'I was charged 25 dollars on bill', { on: 0 }) + t.txt(X + 26, 238, 'B-1042, but I paid on the due date.', { on: 0 });
    s += t.ar('M584,190 H682', [694, 190], { on: 2, wait: '@code' }) + part(label(638, 152, 'Bot', null, {}), { on: 1, now: ['1@bot'], wait: '@bot' });
    s += t.paper(Z, 104, U, 226, 'What your code needs', NAVY, { on: 2, now: ['2@code'], wait: '@code' }) + [['Label', 'late_fee', '@label'], ['Bill number', 'B-1042', '@bill'], ['Amount', '25 dollars', '@amount']].map(function (q, i) { return t.row(Z, 204 + i * 50, U, q[0], q[1], { on: 3, now: ['3' + q[2]], wait: q[2] }); }).join('');
    s += t.ltag('Prompt: reply in JSON', X, 318, { on: 4, now: ['4@prompt'], wait: '@ask' });
    var w = 344, r = function (i, ti, c, ls, o) { return t.paper(X + i * 372, 364, w, 196, ti, c, o) + ls.map(function (q, j) { return part(k.mono(X + i * 372 + 22, 464 + j * 34, q), KP(o)); }).join(''); };
    s += r(0, 'Most of the time', C.green, [J('label') + ',', J('bill_id') + ',', J('amount_usd')], { on: 4, now: ['4@most'], wait: '@works' });
    s += r(1, 'A field is missing', C.red, [J('label') + ',', J('amount_usd')], { on: 5, now: ['5@out'], wait: '@leaves' });
    s += r(2, 'A different name', C.red, [J('label') + ',', tok.s('"bill"') + ',', J('amount_usd')], { on: 5, now: ['5@different'], wait: '@different' });
    var i; for (i = 0; i < 50; i++) s += part(k.cell(110 + i * 21.7, 588, i === 31 ? 'bad' : 'ok', 16), KP({ on: 6, wait: L(6, '@one') + i * 14 }));
    s += t.txt(96, 634, '1 of 50 breaks: many times a day', { on: 6, wait: '@fifty' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 96, V = 590, Z = 726, U = 458, y0 = 192;
    s += t.code(X, 104, V, 'The schema (shortened)', [[tok.k('class') + ' Triage(BaseModel):', 0, []], ['  label: Literal[' + tok.s('"late_fee"') + ', ...]', 0, ['2@name']], ['  bill_id: str | ' + tok.k('None'), 0, ['2@field']], ['  amount_usd: float | ' + tok.k('None'), 0, ['2@type']]], { on: 0, now: ['1@schema', '7@schema'] }, 44);
    s += t.code(Z, 104, U, 'The reply', [['{', 3, [], '@write'], [' ' + J('label') + ': ' + tok.s('"late_fee"') + ',', 3, ['3@fits'], '@text'], [' ' + J('bill_id') + ': ' + tok.s('"B-1042"') + ',', 3, ['3@fits'], L(3, '@text') + 200], [' ' + J('amount_usd') + ': ' + tok.n('25.0') + '}', 3, ['3@fits'], L(3, '@text') + 400]], { on: 3, now: ['3@model'], wait: '@model' }, 44);
    s += t.net(180, 470, .7, 'n15', { on: 4, now: ['5@asks'], wait: '@reply' }, 'Model') + t.ar('M252,470 H338', [350, 470], { on: 4, wait: '@reply' }) + t.card(364, 423, 262, ['Your code', 'checks the schema'], { on: 4, now: ['4@checks'], wait: '@code' });
    s += t.ar('M494,520 V572 H254', [242, 572], { on: 5, wait: '@again' }, C.red, { a: 180 }) + t.tag('Wrong: ask again', 378, 612, { on: 5, now: ['5@again'], wait: '@again' }) + [0, 1, 2].map(function (i) { return part(k.cell(520 + i * 44, 612, 'blue', 34) + text(520 + i * 44, 620, String(i + 1), { a: 'middle' }), KP({ on: 5, wait: L(5, '@three') + i * 180 })); }).join('');
    s += t.ar('M634,470 H770', [782, 470], { on: 6, wait: '@person' }) + t.person(t.BOSS, 836, 510, 1.1, { on: 6, now: ['6@person'], wait: '@person' }, {}, 'A person') + t.card(934, 423, 250, ['A contract', 'model and code'], { on: 7, now: ['7@contract'], wait: '@contract' }, GREEN);
    return { s: s };
  };

  S[16] = function () {
    var s = '', R = t.R, X = 780, V = 404, d = t.desk(-20, 0), rows = [['Reason', 'late fee', '@reason'], ['Bill number', 'B-1042', '@bill'], ['Amount', '25 dollars', '@amount']];
    s += t.office({ on: 0 }, ['3@colleague']) + part(draw('Sheet', d[0], d[1], .95, {}), KP({ on: 1, wait: '@form' }));
    s += t.paper(X, 118, V, 330, 'Form for the billing team', NAVY, { on: 1, now: ['1@form'], wait: '@form' });
    rows.forEach(function (q, i) { var y = 214 + i * 78, bx = X + 172, bw = V - 196; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 14) + '" width="' + (V - 24) + '" height="64" rx="8"/>' + text(X + 24, y + 26, q[0]) + '<rect x="' + bx + '" y="' + (y - 6) + '" width="' + bw + '" height="48" rx="6" fill="#fff" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 2, now: ['2' + q[2]].concat(i === 1 ? ['4@number'] : []), wait: q[2] })) + t.txt(bx + 16, y + 26, q[1], { on: 3, off: i === 1 ? '4@wrong' : undefined, wait: L(3, '@fills') + i * 260 }, B); });
    s += t.txt(X + 188, 318, 'B-9999', { on: 4, wait: '@wrong' }, BADT);
    s += t.tag('Schema = form', X + V / 2, 496, { on: 1, now: ['1@schema'], wait: '@schema' }) + t.tag('Each thing in its place', X + V / 2, 552, { on: 3, now: ['3@place'], wait: '@place' }) + t.tag('Full, but wrong', X + V / 2, 608, { on: 4, now: ['4@wrong'], wait: '@wrong' });
    return { s: s };
  };

  S[17] = function () {
    var s = '', X = 96, V = 560, Z = 744, U = 440, ls = [[' ' + J('label') + ': ' + tok.s('"late_fee"') + ',', []], [' ' + J('bill_id') + ': ' + tok.s('"B-9999"') + ',', ['4@bill', '5@value']], [' ' + J('amount_usd') + ': ' + tok.n('25.0') + '}', []]];
    s += t.code(X, 118, V, 'The reply', [['{', 0, []]].concat(ls.map(function (q) { return [q[0], 0, q[1]]; })), { on: 0, now: ['1@reply'] }, 46) + [0, 1, 2].map(function (i) { return t.ok(X + V - 40, 252 + i * 46, { on: 1, wait: L(1, '@right') + i * 220 }); }).join('');
    s += t.srow(X, 440, V, 'ok', 'The right names', { on: 1, now: ['1@name'], wait: '@name' }) + t.srow(X, 488, V, 'ok', 'The right types', { on: 1, now: ['1@type'], wait: '@type' }) + t.ltag('Can your code trust it?', X + 296, 456, { on: 2, off: 3, now: [2], wait: '@trust' }) + t.ltag('Not yet', X + 296, 456, { on: 3, now: [3], wait: '@not' });
    s += t.paper(Z, 118, U, 266, 'Bills of Kate', C.olive, { on: 4, wait: '@bill' }) + ['B-1040', 'B-1041', 'B-1042'].map(function (q, i) { return t.row(Z, 218 + i * 48, U, q, ['$61.20', '$84.75', '$25.00'][i], { on: 4, wait: L(4, '@bill') + 150 * (i + 1) }); }).join('') + t.note(Z, 414, 'Example numbers', { on: 4, wait: '@bill' }) + t.ar('M664,264 H724', [736, 264], { on: 4, wait: '@number' });
    s += t.tag('B-9999 does not exist', Z + U / 2, 456, { on: 4, now: ['4@exists'], wait: '@no' });
    s += t.card(300, 542, 320, ['Shape: perfect', 'The schema sees it'], { on: 5, now: ['5@shape'], wait: '@shape' }, GREEN) + t.card(660, 542, 320, ['Value: wrong', 'The schema cannot see it'], { on: 5, now: ['5@value', '6@cannot'], wait: '@value' }, C.red);
    return { s: s };
  };

  S[18] = function () {
    var s = '', X = 420, V = 420;
    s += t.card(80, 192, 236, ['The reply', 'has the right shape'], { on: 0 }, C.olive) + t.ar('M340,239 H392', [404, 239], { on: 1, wait: '@check' }) + t.paper(X, 118, V, 236, 'One more check in your code', NAVY, { on: 0, now: ['1@check', '4@checks'] });
    s += t.row(X, 224, V, 'Does this bill exist?', '', { on: 2, now: ['2@bill'], wait: '@does' }) + t.txt(X + V - 24, 224, 'no', { on: 2, wait: L(2, '@exist') + 350 }, Object.assign({ a: 'end' }, BADT)) + t.row(X, 282, V, 'Is the amount above zero?', '', { on: 3, now: ['3@amount'], wait: '@is' }) + t.txt(X + V - 24, 282, 'yes', { on: 3, wait: L(3, '@zero') + 350 }, Object.assign({ a: 'end' }, OKG));
    s += t.ar('M848,239 H900', [912, 239], { on: 1, wait: '@acts' }) + t.card(928, 192, 256, ['Your code acts', 'or a person looks'], { on: 1, now: ['1@acts'], wait: '@acts' }, C.teal);
    s += t.paper(216, 404, 406, 180, 'The schema checks the shape', C.plum, { on: 5, now: ['5@schema'], wait: '@schema' }) + t.srow(216, 506, 406, 'ok', 'The names of the fields', { on: 5, wait: '@shape' }) + t.srow(216, 554, 406, 'ok', 'The types of the fields', { on: 5, wait: L(5, '@shape') + 200 });
    s += t.paper(658, 404, 406, 180, 'Your code checks the values', NAVY, { on: 6, now: ['6@code'], wait: '@code' }) + t.srow(658, 506, 406, 'ok', 'The bill exists', { on: 6, wait: '@values' }) + t.srow(658, 554, 406, 'ok', 'The amount is above zero', { on: 6, wait: L(6, '@values') + 200 });
    return { s: s };
  };

  S[19] = function () {
    var s = '', X = 420, V = 764, rows = [['Brief the model', 'rules with their reasons', 3, '@briefing', C.blue], ['Send what helps', 'and leave the rest out', 4, '@helps', C.plum], ['Ask for a fixed shape', 'with a schema', 5, '@shape', C.olive], ['Check the values', 'in your own code', 5, '@check', NAVY]];
    s += t.person(KA, 220, 300, 1.6, { on: 0, now: [] }, { pose: 'phone' }, 'Kate') + t.card(96, 384, 290, ['One line, no rules', 'so the model guessed'], { on: 1, now: ['1@line', '2@guesses'], wait: '@one' }, C.red);
    s += t.paper(X, 104, V, 304, 'What to do', NAVY, { on: 3, wait: 0 }) + rows.map(function (q, i) { var y = 208 + i * 54; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 32) + '" width="' + (V - 24) + '" height="46" rx="8"/><rect x="' + (X + 28) + '" y="' + (y - 18) + '" width="20" height="20" rx="5" fill="' + q[4] + '"/>' + text(X + 62, y, q[0], B) + text(X + 360, y, q[1]), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); }).join('');
    s += t.win(X, 444, V, 178, 'prompt_parts.py', 'code', { on: 6, now: ['6@run'], wait: '@run' }) + t.card(X + 24, 512, 340, ['Run 1', 'the one-line prompt'], { on: 6, now: ['6@one'], wait: '@one' }, C.red) + t.card(X + 400, 512, 340, ['Run 2', 'the full briefing'], { on: 7, now: ['7@full'], wait: '@full' }, GREEN) + t.tag('Compare', 231, 566, { on: 7, now: ['7@compare'], wait: '@compare' });
    return { s: s };
  };
})();

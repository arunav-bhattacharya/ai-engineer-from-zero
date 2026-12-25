/* Steps 10 to 17 */
(function () {
  var k = KIT, S = k.S, t = k.o4, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP;
  var bub = function (x, y, w, lines, o) { var h = lines.length * 32 + 20; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#F0EDE6"/>' + lines.map(function (q, i) { return text(x + 18, y + 35 + i * 32, q); }).join(''), KP(o)); };
  var code = function (x, y, s) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '">' + s + '</text>'; };

  // step 10: Olivia and the envelope
  S[10] = function () {
    var X = t.LX, W = t.LW, s = '', y = [208, 252, 296, 340], nx = X + W - 62, E = X + 60, EY = 512;
    s += t.room({ on: 0 }) + t.singer({ on: 0, now: ['1@singers'] }) + t.olivia({ on: 0, now: ['1@olivia', '2@she', '6@olivia'] }) + t.tag('A singer', 190, 584, { on: 0, now: ['1@singers'] }) + t.tag('Olivia', 480, 584, { on: 0, now: ['1@olivia', '2@she', '6@olivia'] });
    s += t.list(108, 256, { on: 0 }) + t.txt(X + W - 26, 151, 'Receipt', { on: 0 }, { a: 'end', s: t.bold });
    [['Train', '$38', '1'], ['Hotel', '$140', '2'], ['Bus', '$12', '7'], ['Dinner', '$24', '']].forEach(function (q, i) { s += t.cost(y[i], q[0], q[1], { on: 0, now: [[], ['3@two'], ['4@seven'], ['5@line']][i] }) + (q[2] ? t.num(nx, y[i] - 8, q[2], { on: 0, now: [['2@number'], ['2@number', '3@two'], ['2@number', '4@seven'], []][i] }) : part('<circle cx="' + nx + '" cy="' + (y[i] - 8) + '" r="17" fill="none" stroke="' + RED + '" stroke-width="2" stroke-dasharray="5 5"/>', KP({ on: 5, wait: '@no' }))); });
    s += t.envB(E, EY, 410, 110, { on: 2, wait: '@looks' }) + t.slip(E + 40, 420, '1', 'Train', '$38', { on: 2, wait: '@looks' }) + t.slip(E + 220, 420, '2', 'Hotel', '$140', { on: 2, now: ['3@two'], wait: '@looks' }) + t.envF(E, EY, 410, 110, { on: 2, wait: '@looks' }, 'Envelope');
    s += t.ok(X + 270, y[0] - 8, { on: 3, wait: '@gets' }) + t.txt(X + 300, y[0], 'pay', { on: 3, wait: '@gets' }) + t.ok(X + 270, y[1] - 8, { on: 3, wait: '@gets' }) + t.txt(X + 300, y[1], 'pay', { on: 3, wait: '@gets' }) + t.no(X + 270, y[2] - 8, { on: 4, wait: '@gets' }) + t.txt(X + 300, y[2], 'not paid', { on: 4, wait: '@gets' }) + t.no(X + 270, y[3] - 8, { on: 5, wait: '@gets' }) + t.txt(X + 300, y[3], 'not paid', { on: 5, wait: '@gets' });
    s += t.note(X + W, 392, 'Example costs', { on: 0 }, 'end');
    return { s: s };
  };

  // step 11: gate two
  S[11] = function () {
    var s = '', a = ['late-fees.md#0', 'late-fees.md#1', 'late-fees.md#2', 'late-fees.md#3'], r = ['late-fees.md#2', 'late-fees.md#0', 'late-fees.md#1', 'autogen_response.md#157'], y = [198, 248, 298, 348], X = 96, M = 384, C = 812;
    s += t.paper(X, 108, 264, 272, 'Ids that we sent', '#6B87B5', { on: 0, now: ['2@sent'] }) + a.map(function (q, i) { return t.id(X + 20, y[i], q, { on: 0 }); }).join('');
    s += t.paper(M, 108, 404, 272, 'Ids in the reply', '#84749B', { on: 0, now: ['2@reply'] }) + r.map(function (q, i) { return t.id(M + 20, y[i], q, { on: 2, now: i === 3 ? ['3@id'] : [], wait: L(2, '@takes') + i * 120 }, 0) + (i < 3 ? t.ok(M + 290, y[i], { on: 3, wait: L(3, '@real') + i * 120 }) : ''); }).join('') + t.no(M + 380, y[3], { on: 3, wait: '@never' });
    s += t.note(X, 410, 'Real reply of a small model to the question of Olivia', { on: 3, wait: '@real' });
    s += t.paper(C, 108, 374, 272, 'The check', '#8793AC', { on: 0, now: ['1@code'] });
    [['if not cited:', 1], ['    return REFUSAL ...', 1], ['if not cited &lt;= sent:', 0], ['    return REFUSAL ...', 0]].forEach(function (q, i) { s += part('<rect class="hl" x="' + (C + 10) + '" y="' + (y[i] - 20) + '" width="354" height="42" rx="6"/>' + code(C + 24, y[i] + 9, q[0]), KP({ on: 0, now: q[1] ? ['5@no'] : ['4@refusal'] })); });
    s += part(label(C + 187, 418, 'Gate 2'), { on: 6, now: ['6@gate'], wait: '@gate' });
    s += bub(X, 438, 430, ['I don\'t know based on the Acme', 'BillPay docs.'], { on: 4, now: ['4@refusal', '5@refusal'], wait: '@refusal' }) + t.person(610, 556, 1.25, { on: 4, now: ['4@olivia'], wait: '@olivia' }, { pose: 'phone', flip: 1 });
    s += t.grid(C, 454, 100, 20, function (i) { return i % 13 === 6 && i < 98; }, { on: 7 }, 13, L(7, '@hundred')) + t.txt(C, 570, '8 of 100 replies: unknown id', { on: 7, wait: '@eight' }, B);
    s += part(label(0, 612, 'Write it to the log first', null, { left: C, icon: 'code' }), { on: 8, now: ['8@log'], wait: '@log' });
    return { s: s };
  };

  // step 12: a sentence with no id
  S[12] = function () {
    var s = '', X = 96, W = 690, y = [128, 270, 412], T = [['You can request a courtesy waiver for one', 'late fee every 12 months by going to …'], ['This does not refund the amount you already', 'paid but allows you to avoid future fees.'], ['If you want a refund, you must contact the', 'credit bureaus directly, …']], id = ['[late-fees.md#2]', '', '[late-fees.md#3]'], R = 836;
    s += T.map(function (q, i) { return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y[i] - 20) + '" width="' + (W + 12) + '" height="144" rx="15"/><rect x="' + X + '" y="' + (y[i] - 14) + '" width="' + W + '" height="132" rx="14" fill="#F0EDE6"/>' + text(X + 20, y[i] + 20, q[0]) + text(X + 20, y[i] + 52, q[1]), KP({ on: i ? 2 : 0, now: i === 1 ? ['4@sentence', '5@says'] : [], wait: i ? L(2, '@three') + i * 250 : 0 })) + (id[i] ? t.id(X + 20, y[i] + 90, id[i], { on: i ? 2 : 0, now: ['3@id'], wait: i ? L(2, '@three') + i * 250 : 0 }) : ''); }).join('');
    s += part('<rect x="' + (X + 20) + '" y="' + (y[1] + 71) + '" width="243" height="38" rx="8" fill="#FBF1EE" stroke="' + RED + '" stroke-width="1.8" stroke-dasharray="6 5"/>' + text(X + 141, y[1] + 98, 'no id', { a: 'middle' }), KP({ on: 4, wait: '@no' }));
    s += t.note(X, 562, 'Real reply of a small model, one of forty', { on: 2, wait: '@forty' });
    s += t.card(R, 114, 350, ['Gate 2', 'It looks at the ids'], { on: 0, now: ['1@gate'] }) + part(k.tick(R + 26, 254) + text(R + 50, 262, 'The reply passes'), KP({ on: 3, wait: '@passed' }));
    s += part(label(0, 318, 'No help page says that', null, { left: R }), { on: 5, now: ['5@page'], wait: '@page' }) + part(arrow('M' + (R - 8) + ',318 H806', [794, 318], NAVY, { a: 180 }), { on: 5, cls: 'draw keep', wait: '@page' });
    s += t.grid(R, 380, 46, 11, function (i) { return i % 4 === 2 || i === 45; }, { on: 6 }, 26, L(6, '@forty')) + t.txt(R, 564, '12 of 46 have a sentence', { on: 6, wait: '@twelve' }, B) + t.txt(R, 596, 'with no id', { on: 6, wait: '@twelve' }, B);
    s += part(label(0, 612, 'Look for an id in each sentence', null, { left: X, icon: 'code' }), { on: 7, now: ['7@look'], wait: '@look' });
    return { s: s };
  };

  // step 13: the lunch receipt, and the same fault in the bot
  S[13] = function () {
    var s = '', m = 640, X = 690;
    s += part('<path class="rule" d="M' + m + ',112 V636"/>', KP({ on: 5, wait: 0 })) + t.txt(96, 128, 'In the choir', { on: 0 }, B) + t.txt(X, 128, 'In the bot', { on: 5, wait: '@bot' }, B);
    t.A.x = 940;
    s += t.room({ on: 0, off: 5 }) + t.singer({ on: 0, off: 5, now: ['1@singer'] }, null, t.OTHER) + t.olivia({ on: 0, off: 5, now: ['1@olivia', '3@olivia'] }) + t.tag('Another singer', 800, 584, { on: 0, off: 5, now: ['1@singer'] }) + t.tag('Olivia', 1090, 584, { on: 0, off: 5, now: ['1@olivia', '3@olivia'] });
    t.A.x = 330;
    s += t.person(158, 344, 1.4, { on: 5, wait: 0 });
    s += t.sheet(270, 176, 330, 60, { on: 1, wait: '@list' }) + part('<rect class="hl" x="276" y="182" width="318" height="48" rx="8"/>' + text(292, 214, 'Hotel') + text(468, 214, '$140', { a: 'end' }), KP({ on: 1, now: ['1@hotel', '4@hotel'], wait: '@list' })) + t.num(558, 206, '3', { on: 1, now: ['1@receipt', '4@number'], wait: '@receipt' });
    s += part(arrow('M558,246 V324', [558, 336], NAVY, { a: 90 }), { on: 2, cls: 'draw keep', wait: '@receipt' });
    s += t.slip(400, 350, '3', '', '', { on: 2, off: '3@lunch', now: ['2@receipt'], wait: '@receipt' }, 1.35) + t.slip(400, 350, '3', 'Lunch', '$12', { on: 3, now: ['3@lunch'], wait: '@lunch' }, 1.35);
    s += part(label(230, 470, 'A lunch, not a hotel'), { on: 4, now: ['4@prove'], wait: '@prove' }) + t.note(96, 612, 'Example costs', { on: 1, wait: '@list' });
    s += bub(X, 160, 480, ['We do not provide refunds for late fees', 'already charged', ''], { on: 5, now: ['5@fees'], wait: '@reply' }) + t.id(X + 18, 255, '[late-fees.md#1]', { on: 6, now: ['6@id', '8@id'], wait: '@id' });
    s += part(arrow('M' + (X + 320) + ',284 V360', [X + 320, 372], NAVY, { a: 90 }), { on: 7, cls: 'draw keep', wait: 0 }) + t.card(X, 384, 480, ['Fee amount', 'The late fee is $30.'], { on: 7, now: ['7@chunk'], wait: '@chunk' }, '#6B87B5');
    s += part(label(X + 140, 328, 'Not a word of refunds'), { on: 7, now: ['7@only'], wait: '@only' });
    s += part(k.tick(X + 22, 540) + text(X + 46, 548, 'Gate 2: the id exists'), KP({ on: 8, wait: '@gate' })) + t.note(X, 612, 'Real reply of a small model, one of forty', { on: 5, wait: '@reply' });
    return { s: s };
  };

  // step 14: a claim, an id and a quote
  S[14] = function () {
    var s = '', X = 300, W = 470, R = 836;
    s += t.person(172, 350, 1.4, { on: 0, now: ['1@olivia'] }) + t.slip(500, 170, '3', 'Lunch', '$12', { on: 0, off: 2, now: ['1@receipt'] }, 1.5);
    s += part(label(0, 492, 'Give the exact words too', null, { left: X }), { on: 2, off: 3, now: ['2@words'], wait: '@exact' });
    s += t.sheet(X, 108, W, 344, { on: 2, wait: '@ask' });
    var row = function (y, h, name, lines, o, m) { return part('<rect class="hl" x="' + (X + 10) + '" y="' + y + '" width="' + (W - 20) + '" height="' + h + '" rx="9"/>' + (m ? '' : lines.map(function (q, i) { return text(X + 26, y + 60 + i * 32, q); }).join('')), KP(o)); };
    s += row(118, 104, 'Claim', ['You can ask us to waive one', 'late fee every 12 months'], { on: 3, now: ['3@claim'], wait: '@line' }) + row(230, 84, 'Id', [], { on: 3, now: ['3@id'], wait: '@line' }, 1) + t.id(X + 26, 284, '[late-fees.md#2]', { on: 3, wait: '@id' }) + row(326, 116, 'Quote', ['"You can ask us to waive one', 'late fee every 12 months."'], { on: 3, now: ['3@quote'], wait: '@quote' });
    s += [['Claim', 145], ['Id', 257], ['Quote', 353]].map(function (q, i) { return t.note(X + 26, q[1], q[0], { on: 2, wait: ['@ask', '@id', '@words'][i] }); }).join('');
    s += t.note(X, 482, 'Real line of a small model', { on: 3, wait: '@real' });
    s += t.card(R, 218, 350, ['Did we send this id?', ''], { on: 4, now: ['5@id'], wait: '@check' }) + t.card(R, 336, 350, ['Are the words in the chunk?', ''], { on: 4, now: ['5@words'], wait: '@two' }) + t.ok(R + 32, 282, { on: 5, wait: '@id' }) + t.txt(R + 54, 290, 'Yes', { on: 5, wait: '@id' }) + t.ok(R + 32, 400, { on: 5, wait: '@words' }) + t.txt(R + 54, 408, 'Yes', { on: 5, wait: '@words' });
    s += part(label(0, 150, 'Checks in code', null, { left: R, icon: 'code' }), { on: 4, now: ['4@code'], wait: '@code' });
    s += part(arrow('M' + (X + W + 8) + ',272 H814', [826, 272], NAVY), { on: 5, cls: 'draw keep', wait: '@send' }) + part(arrow('M' + (X + W + 8) + ',384 H814', [826, 384], NAVY), { on: 5, cls: 'draw keep', wait: '@are' });
    s += t.grid(96, 524, 50, 17, function (i) { return i === 8 || i === 21 || i === 30 || i === 43; }, { on: 6 }, 20, L(6, '@fifty')) + t.txt(96, 634, '46 of 50 replies: all lines right', { on: 6, wait: '@forty' }, B);
    s += part(label(0, 546, 'Drop the line, or ask again', null, { left: 566 }), { on: 7, now: ['7@drop'], wait: '@drop' }) + part(label(0, 604, 'Claude API: quotes with your ids', null, { left: 566 }), { on: 8, now: ['8@claude'], wait: '@claude' });
    return { s: s };
  };

  // step 15: the claim and the quote side by side
  S[15] = function () {
    var s = '', A = 96, C = 724, W = 460;
    s += t.paper(A, 116, W, 150, 'Claim', '#84749B', { on: 0, now: ['2@claim'] }) + t.txt(A + 26, 224, 'A debit card is free.', { on: 2, wait: '@debit' });
    s += t.paper(C, 116, W, 150, 'Quote', '#6B87B5', { on: 0, now: ['3@quote'] }) + t.txt(C + 26, 224, 'Debit card payments post faster', { on: 3, wait: '@debit' });
    s += [[A, 2], [C, 3]].map(function (q) { return part('<path d="M' + (q[0] + 28) + ',217 h230" stroke="#DDE2EB" stroke-width="9" stroke-linecap="round"/>', KP({ on: 0, off: q[1] + '@debit' })); }).join('');
    s += t.id(C, 312, '[payment-methods.md#1]', { on: 3, now: ['4@id'], wait: '@debit' }) + t.note(A, 312, 'Example from our test code', { on: 2, wait: '@example' });
    s += part(k.tick(C + 14, 366) + text(C + 40, 374, 'The id is real'), KP({ on: 4, wait: '@id' })) + part(k.tick(C + 14, 408) + text(C + 40, 416, 'The words are real'), KP({ on: 4, wait: '@words' }));
    s += part('<path d="M566,191 H714" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="3 8" stroke-linecap="round"/>' + k.cross(640, 191), KP({ on: 5, wait: '@do' })) + part(label(0, 384, 'Free? The words do not say it', null, { left: A }), { on: 5, now: ['5@free'], wait: '@free' });
    s += t.person(430, 566, 1.5, { on: 7, now: ['7@person'], wait: '@person' }, {}, 'A person compares') + k.brain(850, 526, .72, '', { on: 7, now: ['7@model'], wait: '@model' }, 'Or a second model');
    s += part('<rect x="' + (A - 12) + '" y="104" width="' + (C + W - A + 24) + '" height="174" rx="18" fill="none" stroke="' + NAVY + '" stroke-width="2.4"/>', KP({ on: 6, off: 7, wait: '@side' }));
    return { s: s };
  };

  // step 16: what each check proves
  S[16] = function () {
    var s = '', X = 96, W = 1088, c = [122, 420, 800], y = [216, 296, 376, 456];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="396" rx="12"/><path class="rule" d="M' + X + ',166 H' + (X + W) + '"/>' + text(c[0], 146, 'Check', B), KP({ on: 0 })) + t.txt(c[1], 146, 'It proves', { on: 0 }, B) + t.txt(c[2], 146, 'What Olivia does', { on: 6, wait: '@olivia' }, B);
    [['Gate 1', 'A help page is near', '', '2@gate'], ['Gate 2', 'The source exists', 'She finds the receipt', '3@gate'], ['Quote', 'The words are in the source', 'She reads the receipt', '4@quote'], ['Comparison', 'The source supports the claim', 'She compares hotel and lunch', '5@comparison']].forEach(function (q, i) {
      var h = '<rect class="hl" x="' + (X + 12) + '" y="' + (y[i] - 36) + '" width="' + (W - 24) + '" height="72" rx="10"/>', w = ['@near', '@exists', '@words', '@supports'][i];
      s += part(h, KP({ on: 1, now: [q[3]] })) + t.txt(c[0], y[i] + 8, q[0], { on: 0 }, B) + t.txt(c[1], y[i] + 8, q[1], { on: i + 2, wait: w }) + (q[2] ? t.txt(c[2], y[i] + 8, q[2], { on: 6, wait: ['', '@finds', '@reads', '@reads'][i] }) : t.txt(c[2], y[i] + 8, 'In code only', { on: 6, wait: '@olivia' }, { c: 'k' }));
    });
    s += part(k.draw('Figure', 0, 0, 1, Object.assign({}, k.CAST.Olivia)).replace(/^/, '<g transform="translate(1110 626) scale(1.3)">') + '</g>', KP({ on: 6, wait: '@olivia' })) + part(label(0, 580, 'First find it, then read it', null, { right: 1040 }), { on: 6, now: ['6@reads'], wait: '@reads' });
    return { s: s };
  };

  // step 17: what to do now
  S[17] = function () {
    var s = '', X = 96, W = 560, y = [116, 228, 340, 452], T = [['Ask ten questions', 'Five with an answer, five without one'], ['Give each chunk an id', 'Show one example in the rules'], ['Look for each id in code', 'Unknown id or no id: refuse'], ['Open one source', 'Compare it with the answer']], w = ['1@five', '2@id', '3@code', '4@open'];
    s += T.map(function (q, i) { return t.card(X, y[i], W, q, { on: i ? i + 1 : 0, now: [w[i]], wait: i ? '@' + w[i].split('@')[1] : 0 }); }).join('');
    s += t.person(780, 500, 1.7, { on: 0, now: ['5@olivia'] }, { pose: 'phone' });
    s += t.paper(890, 168, 294, 256, 'Late fees', '#6B87B5', { on: 0, now: ['4@source', '5@page'] }) + t.id(912, 262, 'late-fees.md#2', { on: 0 }) + t.txt(914, 318, 'You can ask us to', { on: 0 }) + t.txt(914, 350, 'waive one late fee', { on: 0 }) + t.txt(914, 382, 'every 12 months.', { on: 0 });
    s += part(label(1037, 470, 'Late fee: $30'), { on: 5, now: ['5@thirty'], wait: '@thirty' });
    return { s: s };
  };
})();

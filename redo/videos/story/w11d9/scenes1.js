/* Steps 1 to 9: the thin set, three properties, quality first, Jack in Rome, who is who, the curve, the logs, the agreement. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, OLI = k.CAST.Olivia, JACK = k.CAST.Jack, TEAL = '#5E9698', PLUM = '#84749B';
  t.book = function (x, y, f, op, hw) { return k.part((hw ? '<ellipse class="halo" cx="' + x + '" cy="' + (y - 6 * f) + '" rx="' + hw + '" ry="' + hw * .5 + '"/>' : '') + k.draw('Book', x, y, f), t.KP(op)); };
  // the 192 rows: one column is one wording, eight times
  var SET = function (x, y, z, op, step) { return t.cells(x, y, 192, 24, function () { return 'blue'; }, Object.assign({ step: step || 0 }, op), z, z + 4); };

  // step 1: correct, but few wordings
  S[1] = function () {
    var s = '', X = 280, W = 440, Y = 760, V = 424;
    s += t.person(OLI, 170, 390, 1.8, o(0, 0, ['1@olivia', '7@olivia']), {}, 'Olivia') + t.paper(X, 112, W, 316, 'Her training set', NAVY, o(0, 0, ['2@examples'])) + SET(X + 32, 200, 12, o(2, '@hundred'), 6) + t.txt(X + 26, 366, '192 rows', o(2, '@hundred'), B) + t.ok(X + 146, 358, o(2, '@correct')) + t.txt(X + 172, 366, 'all correct', o(2, '@correct')) + t.txt(X + 26, 402, '24 wordings, 8 times each', o(4, '@wordings'), B);
    s += t.paper(Y, 112, V, 316, 'Real customers', '#8793AC', o(0, 0, ['5@customer'])) + [['Is my power bill paid?', 206], ['did it go thru or what', 262], ['Second time I ask. Is it paid??', 318]].map(function (q, i) { return t.msg(Y + 24, q[1] - 14, [q[0]], o(5, L(5, '@writes') + i * 260), { fill: i ? '#F4E2DD' : '#DCE5F4' }); }).join('');
    s += t.tag('Written by a script', X + W / 2, 468, o(3, '@script', ['3@script'])) + t.tag('Many more ways', Y + V / 2, 468, o(5, '@more', ['5@more']));
    s += t.net(300, 540, .6, 'm1', o(0, 0, ['6@model']), 'Small model') + t.ltag('Fails on real people', 390, 548, o(6, '@fails', ['6@fails'])) + t.ltag('Where does good data come from?', 660, 548, o(8, '@where', ['8@where'])) + t.note(1160, 630, 'Example messages', o(5, '@writes'), 'end');
    return { s: s };
  };

  // step 2: three properties
  S[2] = function () {
    var s = '', X = 96, W = 500, Y = 640, V = 544, C = ['power', 'water', 'phone', 'internet'];
    s += t.paper(X, 112, W, 500, "Olivia's set", NAVY, o(0, 0, ["1@olivias"])) + t.txt(X + 26, 212, '6 labels, 32 rows each', o(1, '@six'), B) + t.ok(X + 310, 204, o(2, '@balanced')) + t.txt(X + 26, 264, 'One wording, 8 times:', o(3, '@wording'), B);
    s += C.map(function (c, i) { return t.chip(X + 24, 286 + i * 60, W - 48, 'Is my ' + c + ' bill paid?', 'q', o(3, L(3, '@eight') + i * 200, i ? [] : ['3@company']), { h: 46 }); }).join('') + t.txt(X + 40, 552, '... 4 more', o(3, L(3, '@eight') + 900)) + t.note(X + 26, 592, 'Example wording', o(3, '@wording'));
    s += t.txt(Y, 142, 'Good training data has', o(0), B);
    s += [['1. Quality', 'correct, and in the right format', 5, '@quality', GREEN], ['2. Coverage', 'the many ways of real people', 6, '@coverage', TEAL], ['3. Quantity', 'enough rows for the goal', 7, '@quantity', PLUM]].map(function (q, i) { return t.sheet(Y, 168 + i * 150, V, 128, o(0)) + t.card(Y + 14, 184 + i * 150, V - 28, [q[0], q[1]], o(q[2], q[3], [q[2]]), q[4]); }).join('');
    return { s: s };
  };

  // step 3: one thousand careful examples
  S[3] = function () {
    var s = '', X = 96, W = 520, Y = 660, V = 524;
    s += t.paper(X, 112, W, 470, 'One research team', TEAL, o(0, 0, ['2@team'])) + t.cells(X + 38, 206, 100, 20, function () { return 'blue'; }, { on: 2, wait: '@thousand', step: 8 }, 16, 23) + t.txt(X + 26, 346, '1,000 careful examples', o(2, '@thousand'), B) + t.ar('M' + (X + W / 2) + ',366 V396', [X + W / 2, 408], o(2, '@got'), NAVY, { a: 90 }) + t.net(X + W / 2, 466, .7, 'm3', o(0, 0, ['2@assistant']), 'A strong assistant') + t.note(X + 26, 620, 'One square stands for 10 examples. The LIMA study.', o(2, '@thousand'));
    s += t.paper(Y, 112, V, 470, 'Check in this order', NAVY, o(0, 0, ['5@check'])) + [['1. Quality', '@quality', 'ok', 3, '@miss'], ['2. Coverage', '@coverage', 'bad', 4, '@coverage'], ['3. Number of rows', '@number', '', 0, 0]].map(function (q, i) { var y = 196 + i * 124; return t.chip(Y + 24, y, V - 48, q[0], 'w', o(0, 0, i < 2 ? [q[3] + q[1], '5' + q[1]] : ['5' + q[1]]), { h: 96 }) + (q[2] === 'ok' ? t.ok(Y + 290, y + 48, o(3, q[4])) + t.txt(Y + 320, y + 56, 'she has it', o(3, q[4])) : q[2] ? t.no(Y + 290, y + 48, o(4, q[4])) + t.txt(Y + 320, y + 56, 'she misses it', o(4, q[4])) : ''); }).join('');
    return { s: s };
  };

  // the rooms
  var R = { x: 300, y: 396, f: 1.2, U: 92, V: 60 }, F = { x: 846, y: 384, f: 1.38, U: 116, V: 76 };
  // step 4: the small book, and the waiter
  S[4] = function () {
    var s = '';
    s += t.room('Study', R, o(0)) + t.thing('StudyDesk', R, 6, 4, o(0, 0, ['1@jack', '2@book', '3@he']), { who: JACK, kind: 'read' }, 0, 50) + t.tag('Jack at home', 300, 568, o(0, 0, ['1@jack']));
    s += t.msg(96, 112, ['Where is the', 'station in Milan?'], o(3, '@said', ['3@name']), { fill: '#DCE5F4' }) + t.tag('24 sentences, 8 times each', 300, 616, o(2, '@sentences', ['2@sentences', '3@eight']));
    s += t.room('Cafe', F, o(0)) + t.thing('CafeTable', F, 10, -18, o(0, 0, []), { r: 17 }) + t.who(F, -28, -22, JACK, o(5, '@sat', ['5@he']), { pose: 'stand' }) + t.thing('Waiter', F, 44, 4, o(6, '@waiter', ['6@waiter']), { pose: 'stand', flip: 1 }, 0, 40);
    s += t.tag('A café in Rome', 846, 612, o(0, 0, ['5@real'])) + t.msg(960, 96, ['Quick, quick,', 'what can I get you?'], o(6, '@fast', ['6@joked']), { fill: '#F4E2DD' }) + t.tag('Not in the book', 1080, 580, o(6, '@none', ['6@none']));
    return { s: s, dy: 4 };
  };
  // step 5: the pairs
  S[5] = function () {
    var s = '', X = [214, 498, 782, 1066], y = 262, F1 = 424, W = 236, up = function (i, op) { return t.ar('M' + X[i] + ',' + (F1 - 12) + ' V368', [X[i], 356], op, NAVY, { a: -90 }); };
    s += t.book(X[0], 252, 3.2, o(0, 0, ['1@book']), 84) + t.person(JACK, X[1], y, 1.7, o(0, 0, ['1@jack#2', '5@jack'])) + k.part(t.book(X[2] - 40, 268, 1.9, o(0)) + t.book(X[2] + 40, 268, 1.9, o(0)) + t.book(X[2], 226, 1.9, o(0)), t.KP(o(0, 0, []))) + k.part('<ellipse class="halo" cx="' + X[3] + '" cy="' + y + '" rx="60" ry="22"/>' + k.draw('Waiter', X[3], y, 1.7, { pose: 'stand' }), t.KP(o(0, 0, ['4@waiter'])));
    ['The small book', 'Jack', 'Eight rounds', 'The waiter'].forEach(function (q, i) { s += t.tag(q, X[i], 330, o(0)); });
    s += t.paper(X[0] - W / 2, F1, W, 150, 'Training set', NAVY, o(1, '@training', ['1@training', '2@sentence'])) + t.txt(X[0] - 92, F1 + 104, 'correct', o(2, '@correct')) + t.ok(X[0] + 16, F1 + 96, o(2, '@quality')) + up(0, o(1, '@training')) + t.net(X[1], F1 + 62, .72, 'm5', o(1, '@small', ['1@small']), 'Small model') + up(1, o(1, '@small'));
    s += t.paper(X[2] - W / 2, F1, W, 150, 'Copies', '#8793AC', o(3, '@repeated', ['3@number', '5@rounds'])) + t.txt(X[2] - 92, F1 + 104, 'no help', o(5, '@help')) + t.no(X[2] + 16, F1 + 96, o(5, '@help')) + up(2, o(3, '@repeated')) + t.paper(X[3] - W / 2, F1, W, 150, 'Real customer', TEAL, o(4, '@customer', ['4@customer'])) + t.txt(X[3] - 92, F1 + 104, 'own words', o(4, '@words')) + up(3, o(4, '@customer'));
    s += t.tag('Coverage: hear many people', 820, 612, o(6, '@coverage', ['6@coverage']));
    return { s: s, dy: 6 };
  };

  // step 6: fifty rows, then three runs
  S[6] = function () {
    var s = '', X = 96, W = 400, Y = 530, V = 654, r = [['A quarter', 48, '@quarter'], ['Half', 96, '@half'], ['All', 192, '@all']];
    s += t.paper(X, 112, W, 480, 'A start', GREEN, o(0, 0, ['1@rows'])) + t.cells(X + 44, 206, 50, 10, function () { return 'ok'; }, { on: 2, wait: '@fifty', step: 25 }, 26, 34) + t.txt(X + 26, 390, '50 good examples', o(2, '@fifty'), B) + t.card(X + 24, 420, W - 48, ['No change?', 'Fix the task or the prompt'], o(3, '@change', ['3@fixes']), RED);
    s += t.paper(Y, 112, V, 480, 'A learning curve: three runs', NAVY, o(0, 0, ['4@curve'])) + r.map(function (q, i) { var y = 232 + i * 92, w = q[1] * 1.25; return t.txt(Y + 26, y + 8, q[0], o(0), B) + t.txt(Y + 26, y + 38, q[1] + ' rows', o(5, q[2])) + k.part('<rect x="' + (Y + 170) + '" y="' + (y - 18) + '" width="' + w + '" height="40" rx="8" fill="#8DA3C4"/>', t.KP(o(5, q[2]))) + t.ar('M' + (Y + 178 + w) + ',' + (y + 2) + ' H' + (Y + 446), [Y + 458, y + 2], o(6, '@test')); }).join('');
    s += t.sheet(Y + 472, 196, 156, 270, o(6, '@test', ['6@same'])) + t.txt(Y + 550, 322, 'The same', o(6, '@test'), { a: 'middle', s: t.bold }) + t.txt(Y + 550, 354, 'test', o(6, '@test'), { a: 'middle', s: t.bold }) + t.txt(Y + 26, 544, 'Change only the number of rows', o(6, '@same'));
    return { s: s };
  };

  // step 7: the curve
  S[7] = function () {
    var s = '', X = 96, W = 600, px = function (n) { return X + 90 + (n - 48) * 3.05 + 30; }, py = function (v) { return 510 - (v - 60) * 10.4; }, P = [[48, 71, '@seventy-one'], [96, 80, '@eighty'], [192, 86, '@eighty-six']], w = [L(1, '@seventy'), L(1, '@eighty'), L(1, '@eighty#2')];
    s += t.paper(X, 112, W, 480, 'Score on the test', NAVY, o(0, 0, ['7@curve'])) + t.line('M' + (X + 90) + ',190 V510 H' + (X + W - 30), '#8793AC', 1.8, o(0)) + P.map(function (q) { return t.txt(px(q[0]), 546, String(q[0]), o(0), { a: 'middle' }); }).join('') + t.txt(X + W - 30, 576, 'rows', o(0), { a: 'end' });
    s += t.line('M' + P.map(function (q) { return px(q[0]) + ',' + py(q[1]); }).join(' L'), '#5E9698', 4, o(1, w[2] + 400)) + P.map(function (q, i) { return t.dot(px(q[0]), py(q[1]), 12, NAVY, o(1, w[i], i === 2 ? ['4@climbs'] : [])) + t.txt(px(q[0]) + (i ? -8 : 4), py(q[1]) - 26, q[1] + ' %', o(1, w[i]), { a: 'middle', s: t.bold }); }).join('') + t.note(X, 624, 'Made-up scores, from the page', o(0));
    s += t.sheet(736, 112, 448, 180, o(0)) + t.tag('Does more data help?', 960, 156, o(3, 0, ['3@help'])) + t.txt(960, 240, 'Probably yes: it still climbs', o(4, '@climbs'), { a: 'middle', s: t.bold });
    s += t.paper(736, 330, 448, 262, 'If the curve is flat', RED, o(0, 0, ['5@flat'])) + t.line('M770,430 L870,424 L1000,422', RED, 4, o(5, '@flat')) + t.txt(1022, 430, 'no more rows', o(5, '@rows')) + t.txt(762, 490, 'Look at', o(6, 0), B) + t.chip(762, 512, 190, 'coverage', 'a', o(6, '@coverage', ['6@coverage']), { mid: 1 }) + t.chip(968, 512, 190, 'labels', 'sum', o(6, '@labels', ['6@labels']), { mid: 1 });
    return { s: s };
  };

  // step 8: hide the card number, and two people with the same messages
  S[8] = function () {
    var s = '', X = 96, W = 520, Y = 650, V = 534, P1 = { top: '#8E9F66', topD: '#72824E', hair: '#5B4032', cut: 'short', wears: 'shirt', pants: '#5B6478', pantsD: '#4A5265' }, P2 = { top: '#A394B8', topD: '#84749B', hair: '#3A2C26', cut: 'pony', wears: 'jumper', pants: '#46506A', pantsD: '#384158' };
    s += t.paper(X, 112, W, 500, 'Support logs, one year', TEAL, o(0, 0, ['1@logs'])) + t.msg(X + 24, 190, ['My card 4111 1111 1111 1111', 'was charged twice.'], o(1, '@logs', ['2@wordings']), { fill: '#DCE5F4' }) + t.txt(X + 26, 322, 'Job 1: hide personal data', o(4, '@hide'), B) + t.ar('M' + (X + 200) + ',336 V360', [X + 200, 372], o(4, '@hide'), NAVY, { a: 90 }) + t.msg(X + 24, 386, ['My card [CARD]', 'was charged twice.'], o(4, '@personal', ['4@card']), { fill: '#E1ECE2' }) + t.net(X + 90, 520, .5, 'm8', o(5, '@model', ['5@model']), 'Model') + t.txt(X + 160, 532, 'A model can repeat', o(5, '@repeat'), B) + t.txt(X + 160, 562, 'what it saw', o(5, '@saw'), B);
    s += t.paper(Y, 112, V, 500, 'Job 2: the labels', PLUM, o(0, 0, ['6@labels'])) + t.person(P1, Y + 110, 312, 1.3, o(0, 0, ['7@two'])) + t.person(P2, Y + V - 110, 312, 1.3, o(0, 0, ['7@two'])) + t.tag('No talk', Y + V / 2, 240, o(7, '@talk', ['7@talk']));
    s += [['late_fee', 'late_fee'], ['autopay', 'autopay'], ['payment_status', 'late_fee']].map(function (q, i) { var y = 356 + i * 58, w = L(7, '@label') + i * 250; return t.chip(Y + 24, y, 212, q[0], 'q', o(7, w), { h: 46, mid: 1 }) + t.chip(Y + V - 236, y, 212, q[1], i > 1 ? 'bad' : 'q', o(7, w), { h: 46, mid: 1 }) + (i < 2 ? t.ok : t.no)(Y + V / 2, y + 23, o(8, L(8, '@measures') + i * 200)); }).join('');
    s += t.txt(Y + 26, 580, 'How often do they agree?', o(8, '@agree'), B) + t.note(X, 640, 'Example messages; the card number is a test number', o(1, '@logs'));
    return { s: s, dy: -4 };
  };

  // step 9: twenty messages, almost all with one label
  S[9] = function () {
    var s = '', X = 96, W = 1088, g = 45, x0 = X + 146, BL = function () { return 'blue'; },
      // the rare labels of the lab: late_fee (L) and autopay (A). In column 19 the two people chose two different ones
      rare = function (x, y, c, op) { var a = c === 'A'; return k.part('<rect x="' + (x - 17) + '" y="' + (y - 17) + '" width="34" height="34" rx="8" fill="' + (a ? '#E9E3EF' : '#F4E2DD') + '" stroke="' + (a ? PLUM : RED) + '" stroke-width="1.8"/>', t.KP(op)) + t.txt(x, y + 8, c, op, { a: 'middle', s: t.bold }); };
    s += t.paper(X, 112, W, 236, '20 messages, two people', PLUM, o(0, 0, ['2@messages'])) + t.txt(X + 26, 224, 'Person A', o(0), B) + t.cells(x0 + 20, 216, 20, 20, BL, o(0), 34, g) + rare(x0 + 20 + 17 * g, 216, 'L', o(0)) + rare(x0 + 20 + 18 * g, 216, 'A', o(0)) + t.txt(X + 26, 280, 'Person B', o(0), B) + t.cells(x0 + 20, 272, 20, 20, BL, o(0), 34, g) + rare(x0 + 20 + 16 * g, 272, 'L', o(0)) + rare(x0 + 20 + 18 * g, 272, 'L', o(0));
    s += t.txt(x0 + 4, 326, 'Blue: payment_status', o(3, '@common'), B) + rare(x0 + 312, 318, 'L', o(2, '@agree')) + t.txt(x0 + 338, 326, 'late_fee', o(2, '@agree')) + rare(x0 + 474, 318, 'A', o(2, '@agree')) + t.txt(x0 + 500, 326, 'autopay', o(2, '@agree'));
    s += k.part('<rect class="ring" x="' + (x0 + 16 * g - 3) + '" y="192" width="' + (3 * g) + '" height="106" rx="10"/>', t.KP(o(2, '@agree', []))) + t.tag('3 differ', X + W - 180, 320, o(2, '@agree', ['2@agree']));
    s += [['Agreement', .85, 2, '@eighty', '#8DA3C4'], ['Chance alone', .81, 3, '@chance', '#C3CAD8'], ['Kappa', .19, 5, '@zero', '#C07F6E']].map(function (q, i) { var y = 406 + i * 58; return t.txt(X, y + 8, q[0], o(i === 2 ? 4 : q[2], i === 2 ? '@kappa' : q[3], i === 2 ? ['4@kappa'] : []), B) + k.part('<rect x="' + (X + 180) + '" y="' + (y - 14) + '" width="500" height="28" rx="6" fill="#EEF0F4"/>', t.KP(o(i === 2 ? 4 : q[2], i === 2 ? '@kappa' : q[3]))) + k.part('<rect x="' + (X + 180) + '" y="' + (y - 14) + '" width="' + 500 * q[1] + '" height="28" rx="6" fill="' + q[4] + '"/>', t.KP(o(q[2], q[3]))) + t.txt(X + 700, y + 8, q[1].toFixed(2), o(q[2], q[3]), B); }).join('');
    s += t.sheet(900, 380, 284, 170, o(0)) + t.txt(1042, 434, 'First fix', o(7, '@fix'), { a: 'middle', s: t.bold }) + t.txt(1042, 468, 'the definition', o(7, '@definition'), { a: 'middle', s: t.bold }) + t.txt(1042, 502, 'of the label', o(7, '@definition'), { a: 'middle' }) + t.tag('No agreement, no lesson for the model', 420, 588, o(6, '@agree', ['6@learn', '6@agree'])) + t.note(X, 636, 'Real output of the lab', o(2, '@eighty'));
    return { s: s };
  };
})();

/* Steps 10 to 17: a number is no proof, the page for Nina, the own list, another model, the limit, the smoke test, a pass, the end. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, C = t.C, NI = k.CAST.Nina;
  var doc = function (x, y, n, a, b, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="404" height="92" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="392" height="80" rx="10"/><rect x="' + (x + 14) + '" y="' + (y + 18) + '" width="44" height="44" rx="8" fill="' + C.plum + '"/>' + text(x + 36, y + 48, n, { a: 'middle', s: 'font-weight:650;fill:#fff' }) + text(x + 74, y + 34, a, B) + text(x + 74, y + 64, b), KP(o)); };

  S[10] = function () {
    var s = '', X = 96, Z = 792;
    s += t.person(NI, 150, 300, 1.25, { on: 0, now: ['1@nina', '2@she'] }, { pose: 'phone' }, 'Nina') + t.msg(236, 196, ['You cannot pay with another', 'credit card.'], { on: 0, now: ['1@answer'] }, { fill: '#E1ECE2' }) + t.tag('[1]', 626, 224, { on: 1, now: ['1@number'], wait: '@number' });
    s += t.txt(Z, 146, 'Sent to the model', { on: 0 }, B) + doc(Z, 166, '1', 'payment-methods.md', 'Not accepted', { on: 0, now: ['1@chunk'] }) + doc(Z, 264, '2', 'autopay.md', 'Set up AutoPay', { on: 0, now: ['5@two'] });
    s += t.ar('M662,224 H766', [778, 224], { on: 1, wait: '@points' }) + t.tag('Can she trust it?', 380, 340, { on: 2, off: 3, now: [2], wait: '@trust' }) + t.tag('Not yet', 380, 340, { on: 3, now: [3], wait: '@not' });
    s += t.paper(96, 386, 612, 246, 'The model writes word by word', NAVY, { on: 4, now: [], wait: '@model' }) + t.net(190, 530, .8, 'n10', { on: 4, now: ['4@model'], wait: '@model' }, 0) + t.ar('M272,530 H306', [318, 530], { on: 4, wait: '@writes' }) + k.words(334, 530, ['credit', 'card', '.', '[3]'], { gap: 8 }).map(function (w, i) { return part(w.s, { on: 4, now: [i < 3 ? '4@word' : '4@number'].concat(i === 3 ? ['5@three'] : []), wait: L(4, '@writes') + i * 220 }); }).join('') + t.txt(334, 592, 'A number is a word, too', { on: 4, wait: '@same' });
    s += part('<rect x="' + Z + '" y="490" width="392" height="80" rx="10" fill="none" stroke="' + C.red + '" stroke-width="2" stroke-dasharray="7 7"/>' + text(Z + 196, 538, 'Chunk 3: never sent', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 5, wait: '@three' })) + t.ar('M628,530 H768', [780, 530], { on: 5, wait: '@three' }, C.red);
    return { s: s };
  };

  S[11] = function () {
    var s = '', X = 780, V = 404;
    s += t.lobby({ on: 0 }) + t.counter('open', { on: 0, now: ['2@receptionist', '2@binder'] }) + t.dog({ on: 0, now: [] }) + t.nina({ on: 0, now: ['1@nina', '2@she'] }) + t.tag('Nina', 210, 624, { on: 0, now: ['1@nina', '2@she'] }) + t.tag('Receptionist', 420, 624, { on: 0, now: ['2@receptionist'] });
    s += t.paper(X, 118, V, 260, 'House rules, page 12', C.plum, { on: 2, now: ['2@page', '3@page'], wait: '@turns' }) + t.txt(X + 26, 222, 'Dogs', { on: 2, wait: '@reads' }, B) + t.txt(X + 26, 262, 'Small dogs can stay.', { on: 2, wait: L(2, '@reads') + 200 }) + t.txt(X + 26, 302, 'One night costs 10 dollars more.', { on: 2, wait: L(2, '@reads') + 400 }) + t.txt(X + 26, 342, 'Not in the breakfast room.', { on: 2, wait: L(2, '@reads') + 600 });
    s += t.srow(X - 12, 440, V, 'ok', 'From the binder of the hotel', { on: 3, now: ['3@binder'], wait: '@binder' }) + t.srow(X - 12, 492, V, 'bad', 'Not from his memory', { on: 3, now: ['3@memory'], wait: '@not' }) + t.note(X, 556, 'Example page', { on: 2, wait: '@reads' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 96, V = 610, Z = 750, U = 434;
    s += t.paper(X, 118, V, 214, 'The list of the bot', C.plum, { on: 0, now: ['1@bot', '2@list'] }) + t.row(X, 220, V, '[1] payment-methods.md > Not accepted', '0.74', { on: 2, now: ['3@score'], wait: '@chunks' }) + t.row(X, 276, V, '[2] autopay.md > Set up AutoPay', '0.52', { on: 2, wait: L(2, '@chunks') + 250 });
    s += t.note(X, 364, 'Example scores', { on: 2, wait: '@chunks' }) + t.win(Z, 118, U, 400, 'Help bot of the bill app', 'chat', { on: 0 }) + part(k.msg(Z + 16, 186, ['You cannot pay with another', 'credit card. [1]'], { fill: '#E1ECE2' }).s, KP({ on: 0 })) + t.txt(Z + 24, 306, 'Sources', { on: 3, wait: '@prints' }, B) + t.txt(Z + 24, 344, '[1] payment-methods.md', { on: 3, wait: '@name' }) + t.txt(Z + 24, 378, '&#160;&#160;&#160;&#160; Not accepted (score 0.74)', { on: 3, wait: '@score' });
    s += t.ar('M714,216 H726 V338 H730', [742, 338], { on: 3, wait: '@prints' }) + t.person(NI, 200, 516, 1.05, { on: 4, now: ['4@nina'], wait: '@nina' }, { pose: 'phone' }, 'Nina') + t.card(300, 404, 400, ['She opens the page', 'and checks the answer'], { on: 4, now: ['4@check'], wait: '@open' }, GREEN);
    s += t.card(300, 520, 400, ['[3] is not in the list', 'a warning sign'], { on: 5, now: ['5@warning'], wait: '@names' }, C.red) + t.srow(Z - 12, 562, U + 24, 'ok', 'Print from your own list', { on: 6, now: ['6@list'], wait: '@print' }) + t.srow(Z - 12, 612, U + 24, 'bad', 'Never from the text of the model', { on: 6, now: ['6@model'], wait: '@never' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 96, Z = 640, V = 544;
    s += t.txt(X, 146, 'The same question, the same index', { on: 0 }, B) + doc(X, 176, '1', 'late-fees.md', 'the best chunk', { on: 0, now: ['5@sources'] }) + part('<ellipse class="halo" cx="160" cy="370" rx="76" ry="58"/>' + k.dev('bill', 160, 370, 1.05) + text(246, 364, 'The index picks the model', {}) + text(246, 396, 'that reads the question', {}), KP({ on: 4, now: ['4@index'], wait: '@index' }));
    s += t.ar('M292,316 V280', [292, 268], { on: 4, wait: '@search' }, NAVY, { a: -90 }) + t.net(Z + 80, 198, .7, 'n13a', { on: 0, now: ['1@local'] }, 'Local model') + t.net(Z + 80, 416, .7, 'n13b', { on: 1, now: ['1@claude'], wait: '@claude' }, 'Claude');
    s += t.ar('M496,206 H638', [650, 206], { on: 0 }) + t.ar('M496,232 H560 V416 H638', [650, 416], { on: 1, wait: '@claude' });
    s += t.tag('What happens to the search?', 300, 470, { on: 2, off: 3, now: [2], wait: '@search' }) + t.tag('Nothing', 300, 470, { on: 3, now: [3], wait: 0 });
    s += [150, 368].map(function (y, i) { return t.card(Z + 206, y, 338, [i ? 'Words of Claude' : 'Words of the local model', 'Source: late-fees.md'], { on: i ? 1 : 0, now: ['5@words'], wait: i ? L(1, '@claude') + 300 : 0 }, i ? C.teal : C.olive); }).join('');
    s += t.srow(X - 12, 560, 520, 'ok', 'The sources and the scores: the same', { on: 5, now: ['5@same'], wait: '@sources' }) + t.srow(Z - 12, 560, 520, C.teal, 'Only the words change', { on: 5, now: ['5@words'], wait: '@words' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 300, u = .19, W = 4000 * u, rows = [['4 chunks', 800, 4, '@eight', C.olive], ['20 chunks', 4000, 5, '@twenty', C.plum]];
    s += t.paper(96, 104, 1088, 386, 'The length of the prompt, in tokens', NAVY, { on: 0, now: [] }) + k.words(120, 206, ['Four', 'chunks', 'need', 'about', '800', 'tokens', '.'], { gap: 7, pad: 20 }).map(function (w, i) { return part(w.s, { on: 1, now: ['2@tokens'], wait: L(1, '@length') + i * 70 }); }).join('') + t.note(120 + 560, 213, 'one card = one token', { on: 2, wait: '@pieces' });
    s += t.txt(284, 292, 'Limit', { on: 3, wait: '@accepts' }, { a: 'end' }) + part('<rect x="' + X + '" y="264" width="' + W + '" height="42" rx="7" fill="#EEF0F4" stroke="#8793AC" stroke-width="1.6"/>', KP({ on: 3, wait: '@accepts' })) + t.txt(X + 18, 293, 'about 4,000 on a small computer', { on: 3, wait: '@four' });
    rows.forEach(function (q, i) { var y = 332 + i * 66; s += t.txt(284, y + 29, q[0], { on: q[2], wait: q[3] }, { a: 'end' }) + t.bar(X, y, q[1] * u, 42, q[4], { on: q[2], wait: q[3] }) + t.txt(X + 18, y + 29, i ? 'about 4,000' : 'about 800', { on: q[2], wait: q[3] }, { s: 'font-weight:650;fill:#fff' }); });
    s += t.ok(X + 176, 353, { on: 4, wait: '@fit' }) + t.txt(X + 196, 361, 'fits', { on: 4, wait: '@fit' });
    s += part('<rect x="' + (X + W + 4) + '" y="398" width="76" height="42" rx="7" fill="#F4E2DD" stroke="' + C.red + '" stroke-width="1.8" stroke-dasharray="6 5"/>', KP({ on: 6, wait: '@cut' })) + t.txt(X + W + 42, 384, 'cut', { on: 6, wait: '@cut' }, { a: 'middle', s: 'font-weight:650;fill:#8E4636' }) + t.note(1160, 472, 'Rules and question need space too', { on: 5, wait: '@about' }, 'end');
    s += t.card(96, 510, 330, ['The server cuts it', 'and gives no warning'], { on: 6, now: ['6@warning'], wait: '@server' }, C.red) + t.card(476, 510, 330, ['1. Raise the limit', 'in the Ollama app'], { on: 7, now: [7], wait: '@raise' }, NAVY) + t.card(856, 510, 328, ['2. Send more chunks', 'only then'], { on: 8, now: [8], wait: '@send' }, NAVY);
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 96, V = 690, Q = [['When does AutoPay run?', 'autopay.md'], ['How much is the late fee?', 'late-fees.md'], ['Can I cancel a payment ...?', 'scheduled-payments.md'], ['My payment bounced ...', 'failed-payments.md'], ['... asked for my PIN. Was that you?', 'security.md'], ['Who won the 1998 World Cup?', 'no page']];
    s += t.paper(X, 104, V, 450, 'Smoke test: 8 questions', C.teal, { on: 0, now: ['2@smoke', '3@eight'] }) + part(text(X + V - 26, 147, 'The page that must come', { a: 'end', c: 'k' }), KP({ on: 4, wait: '@page' }));
    Q.forEach(function (q, i) { var y = 206 + i * 52; s += t.row(X, y, V, q[0], '', { on: 2, now: i === 5 ? ['6@world'] : i === 2 ? ['5@real'] : [], wait: L(2, '@questions') - 600 + i * 130 }) + t.txt(X + V - 24, y, q[1], { on: 4, wait: L(4, '@page') + i * 110 }, { a: 'end', s: 'font-weight:650' + (i === 5 ? ';fill:#8E4636' : '') }); });
    s += t.txt(X + 24, 526, '... and two more', { on: 3, wait: '@eight' }, { c: 'k' });
    s += t.card(830, 196, 354, ['A real question misses', 'The score was too low'], { on: 5, now: ['5@misses'], wait: '@misses' }, C.red) + t.card(830, 420, 354, ['World Cup finds a page', 'The minimum is too low'], { on: 6, now: ['6@finds'], wait: '@finds' }, C.red);
    s += t.tag('Does the whole bot work?', 1007, 124, { on: 1, now: ['1@work'], wait: '@whole' }) + t.ltag('Raise the minimum score', 830, 550, { on: 6, now: ['6@minimum'], wait: '@low' }) + t.ltag('Look at its scores', 830, 326, { on: 5, now: ['5@score'], wait: '@low' });
    return { s: s };
  };

  S[16] = function () {
    var s = '', X = 96, V = 560, Z = 706, U = 478;
    s += t.paper(X, 118, V, 330, 'One test run', C.teal, { on: 0 }) + t.txt(X + 26, 222, 'How much is the late fee?', { on: 0 }, B) + t.srow(X, 280, V, 'ok', 'PASS: the search found late-fees.md', { on: 0, now: ['1@search'] }) + t.txt(X + 26, 344, 'The answer', { on: 2, wait: '@answer' }, B) + t.srow(X, 390, V, C.red, 'Is it right? Does it have a source?', { on: 2, now: ['2@wrong', '2@source'], wait: '@wrong' });
    s += t.card(Z, 118, U, ['The test sees', 'the page that came back'], { on: 1, now: ['1@pass'], wait: '@proves' }, C.teal) + t.card(Z, 236, U, ['The test does not see', 'a wrong answer, or no source'], { on: 2, now: ['2@answer'], wait: '@answer' }, C.red);
    s += t.person(t.YOU, Z + 60, 480, 1.1, { on: 3, now: ['3@read'], wait: '@read' }, { slip: 1, pose: 'carry' }, 'You') + t.card(Z + 130, 390, U - 130, ['Read each answer', 'with your own eyes'], { on: 3, now: ['3@answer'], wait: '@answer' }, NAVY);
    s += part([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return k.cell(X + 22 + i * 44, 508, 'blue', 36); }).join(''), KP({ on: 4, wait: '@keep' })) + part([8, 9, 10, 11].map(function (i) { return k.cell(X + 22 + i * 44, 508, 'off', 36); }).join(''), KP({ on: 5, wait: '@real' })) + t.txt(X, 564, 'Keep them: the start of a real test set', { on: 5, wait: '@start' });
    s += t.tag('Search passed: not yet a correct answer', 640, 620, { on: 6, now: [6], wait: '@passed' });
    return { s: s };
  };

  S[17] = function () {
    var s = '', X = 96, Z = 560, V = 624, rows = [['Numbered chunks', 'use only those', 2, '@numbered', C.plum], ['Refuse in code', 'when nothing is similar', 3, '@code', NAVY], ['The model refuses', 'the difficult cases', 3, '@model', NAVY], ['Your own list', 'print the sources', 4, '@list', C.teal], ['Read the answers', 'not only the test', 5, '@answers', C.olive]];
    s += t.person(NI, 160, 300, 1.45, { on: 0, now: ['1@nina'] }, { pose: 'phone', mood: 'happy' }, 'Nina') + t.msg(246, 176, ['You cannot pay', 'with another', 'credit card. [1]'], { on: 0, now: ['1@answer'] }, { fill: '#E1ECE2' }) + t.ltag('payment-methods.md', 246, 326, { on: 1, now: ['1@pages'], wait: '@pages' });
    s += t.paper(Z, 104, V, 366, 'A bot that you can check', NAVY, { on: 2, wait: 0 }) + rows.map(function (q, i) { var y = 208 + i * 54; return part('<rect class="hl" x="' + (Z + 12) + '" y="' + (y - 32) + '" width="' + (V - 24) + '" height="46" rx="8"/><rect x="' + (Z + 28) + '" y="' + (y - 18) + '" width="20" height="20" rx="5" fill="' + q[4] + '"/>' + text(Z + 62, y, q[0], B) + text(Z + 310, y, q[1]), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); }).join('');
    s += t.win(X, 504, 1088, 134, 'Now you', 'chat', { on: 6, now: ['6@task'], wait: '@task' }) + part(k.msg(X + 24, 568, ['Can I send a check by mail?'], { fill: '#DCE5F4' }).s, KP({ on: 7, wait: '@check' })) + t.ar('M476,591 H560', [572, 591], { on: 8, wait: '@bot' }) + t.txt(590, 599, "I don't know based on the Acme BillPay docs.", { on: 8, wait: '@refuse' }, B);
    return { s: s };
  };
})();

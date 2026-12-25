/* Steps 1 to 9: no answer, the second half, the reception, two things, the rules, the chunks, the World Cup, Bitcoin, the museum and the cat. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, C = t.C, NI = k.CAST.Nina, tok = k.tok;

  S[1] = function () {
    var P = k.chatPlace({ name: 'Nina', app: 'Help bot of the bill app', x: 262, y: 104, w: 430, h: 500 }), s = '', X = 748, V = 436;
    s += t.person(NI, 160, 480, 1.4, { on: 0, now: ['1@nina', '7@nina'] }, { pose: 'phone' }, 'Nina') + P.win({ on: 0 }) + P.q(186, ['Can I pay with a credit card?'], { on: 1, wait: '@can' });
    s += t.paper(X, 104, V, 204, 'Help page', C.teal, { on: 2, now: ['2@pages', '2@piece'], wait: '@pages' }) + t.txt(X + 26, 200, 'Payment methods > Not accepted', { on: 2, wait: '@finds' }, B) + t.txt(X + 26, 240, 'You cannot pay with another', { on: 2, wait: '@finds' }) + t.txt(X + 26, 274, 'credit card, a gift card, or cash.', { on: 2, wait: '@finds' });
    s += t.ar('M700,210 H728', [740, 210], { on: 2, wait: '@searches' });
    s += part(k.bub(278, 272, 84, '', '#F0EDE6') + k.dots(320, 294), KP({ on: 3, now: ['3@stops'], wait: '@stops' })) + t.ltag('It cannot write', 382, 294, { on: 4, now: ['4@write'], wait: '@cannot' });
    s += t.net(X + 90, 424, .78, 'n1', { on: 5, now: ['5@model', '6@model'], wait: '@model' }, 'Language model') + t.srow(X + 190, 412, 250, 'ok', 'It can write', { on: 5, now: ['5@write'], wait: '@write' }) + t.srow(X + 190, 462, 250, 'bad', 'It also guesses', { on: 6, now: ['6@facts'], wait: '@also' });
    s += t.tag('An answer that she can check?', X + V / 2, 584, { on: 7, now: ['7@check', 8], wait: '@answer' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', X = 96, w = 520, Z = 664;
    s += t.paper(X, 118, w, 250, 'First half: you have it', C.grey, { on: 0, now: ['1@first'] });
    s += part(k.page(168, 262, 1.2) + k.page(180, 270, 1.2) + text(174, 334, 'Help pages', { a: 'middle' }), KP({ on: 0 })) + t.ar('M228,266 H262', [274, 266], { on: 0 }) + part('<ellipse class="halo" cx="345" cy="266" rx="70" ry="54"/>' + k.dev('bill', 345, 266, .95) + text(345, 334, 'Index', { a: 'middle' }), KP({ on: 1, now: ['1@index'], wait: '@index' }));
    s += t.ar('M412,266 H448', [460, 266], { on: 1, wait: '@search' }) + [0, 1, 2].map(function (i) { return part('<rect class="hl" x="470" y="' + (216 + i * 36) + '" width="124" height="34" rx="8"/><rect x="474" y="' + (220 + i * 36) + '" width="116" height="26" rx="5" fill="#EBE6F1" stroke="#84749B" stroke-width="1.4"/><path d="M484,' + (229 + i * 36) + ' h92 M484,' + (237 + i * 36) + ' h70" stroke="#84749B" stroke-width="3" stroke-linecap="round"/>', KP({ on: 2, now: ['2@chunks', '3@chunk'], wait: L(2, '@chunks') + i * 160 })); }).join('') + t.txt(532, 346, 'Chunks', { on: 2, wait: '@chunks' }, { a: 'middle' });
    s += t.paper(Z, 118, w, 250, 'Second half: you add it', NAVY, { on: 4, now: ['4@second'], wait: '@second' }) + t.net(Z + 130, 250, .8, 'n2', { on: 5, now: ['5@model'], wait: '@model' }, 'Chat model') + t.ar('M598,250 H706', [718, 250], { on: 5, wait: '@reads' }) + t.ar('M' + (Z + 206) + ',250 H' + (Z + 246), [Z + 258, 250], { on: 5, wait: '@writes' }) + t.msg(Z + 272, 205, ['No, you cannot', 'pay with another', 'credit card. [1]'], { on: 5, now: ['5@answer'], wait: '@answer' }, { fill: '#E1ECE2' });
    s += t.tag('A chunk is not an answer', 356, 420, { on: 3, now: ['3@answer'], wait: '@not' });
    s += t.card(X, 474, w, ['Runs when the pages change', 'then it can rest'], { on: 6, wait: '@half' }, C.grey) + t.card(Z, 474, w, ['Runs again for each question', 'ask.py'], { on: 6, now: ['6@question'], wait: '@again' }, NAVY);
    return { s: s };
  };

  S[3] = function () {
    var s = '', X = 806, V = 378;
    s += t.lobby({ on: 0 }) + t.counter(0, { on: 0, off: '4@binder', now: ['3@receptionist'] }) + t.counter('binder', { on: 4, off: '5@page', now: ['4@binder'], wait: '@binder' }) + t.counter('open', { on: 5, now: ['5@page'], wait: '@page' });
    s += t.dog({ on: 0, now: ['2@dog'] }) + t.nina({ on: 0, now: ['1@nina', '2@she'] }) + t.tag('Nina', 210, 624, { on: 0, now: ['1@nina', '2@she'] }) + t.tag('New receptionist', 420, 624, { on: 3, now: ['3@receptionist', '5@he'], wait: '@receptionist' });
    s += t.card(X, 118, V, ['Nina asks', 'Can I bring my dog?'], { on: 2, now: ['2@can'], wait: '@can' }, C.red) + t.card(X, 234, V, ['The binder: page 12', 'Small dogs can stay.'], { on: 5, now: ['5@page'], wait: '@page' }, C.plum) + t.card(X, 350, V, ['He says', 'Yes, small dogs can stay.'], { on: 5, now: ['5@says'], wait: '@says' }, GREEN);
    s += t.ltag('Search = find the page', X, 492, { on: 6, now: ['6@search'], wait: '@search' }) + t.ltag('Model = say the answer', X, 548, { on: 6, now: ['6@model'], wait: '@model' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 96, V = 480, Z = 664, U = 520;
    s += t.code(X, 118, V, 'ask.py', [[tok.k('def') + ' answer(question):', 0, ['1@function']], ['    ...', 0, []], ['    ' + tok.k('return') + ' text, hits', 1, ['1@two', '4@form'], '@returns']], { on: 0 }, 46);
    s += t.paper(Z, 118, U, 150, '1. The text of the answer', GREEN, { on: 2, now: ['2@text'], wait: '@one' }) + t.txt(Z + 26, 226, 'You cannot pay with another credit card. [1]', { on: 2, wait: '@text' });
    s += t.paper(Z, 306, U, 196, '2. The list of chunks', C.plum, { on: 3, now: ['3@list'], wait: '@other' }) + t.row(Z, 408, U, 'payment-methods.md', 'score 0.74', { on: 3, now: ['3@chunks'], wait: '@chunks' }) + t.txt(Z + 24, 456, 'Not accepted', { on: 3, wait: '@chunks' });
    s += t.ar('M584,262 H620 V194 H640', [652, 194], { on: 2, wait: '@one' }) + t.ar('M584,284 H620 V404 H640', [652, 404], { on: 3, wait: '@other' });
    s += t.srow(X - 12, 416, V, 'ok', 'Tests read the two', { on: 4, now: ['4@tests'], wait: '@tests' }) + t.note(Z, 538, 'Example answer and score', { on: 3, wait: '@chunks' }) + t.tag('The answer together with its sources', 640, 600, { on: 5, now: ['5@sources'], wait: '@answer' });
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 96, V = 640, Z = 790, U = 394, R = [['Use ONLY the numbered context blocks.', 3, '@only', ''], ['Cite the blocks you used, like [1].', 4, '@name', ''], ['Keep the answer under 80 words.', 5, '@short', '']];
    s += t.paper(X, 118, V, 346, 'What the model gets', NAVY, { on: 0, now: ['1@model'] }) + t.txt(X + 26, 222, 'The rules', { on: 2, wait: '@rules' }, B) + t.txt(X + V - 26, 222, 'the same for each question', { on: 2, wait: '@same' }, { a: 'end', c: 'k' });
    s += R.map(function (q, i) { var y = 284 + i * 62; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="' + (V - 24) + '" height="50" rx="8"/><circle cx="' + (X + 40) + '" cy="' + (y - 8) + '" r="15" fill="#DCE5F4"/>' + text(X + 40, y, String(i + 1), { a: 'middle', s: 'font-weight:650' }) + text(X + 70, y, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); }).join('');
    s += [['No guess', 'only what the pages say', 3, '@chunks', C.teal], ['You can trace it', 'number and page', 4, '@number', C.plum], ['Close to the sources', 'long answers move away', 5, '@sources', C.olive]].map(function (q, i) { return t.card(Z, 118 + i * 122, U, [q[0], q[1]], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); }).join('');
    s += t.note(X, 498, 'From ask.py, shortened', { on: 3, wait: '@only' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 96, V = 640, Z = 780, U = 404;
    s += t.code(X, 104, V, 'The prompt', [['[' + tok.n('1') + '] (payment-methods.md > Not accepted)', 1, ['1@chunks', '2@number', '2@page'], '@chunks'], ['You cannot pay with another credit', 1, ['1@chunks'], L(1, '@chunks') + 150], ['card, a gift card, or cash.', 1, ['1@chunks'], L(1, '@chunks') + 300], ['', 1, []], ['Question: Can I pay with a credit card?', 3, ['3@question'], '@question']], { on: 0 }, 42);
    s += t.ltag('Number and page', Z, 192, { on: 2, now: ['2@number'], wait: '@number' }) + t.ltag('Text of the chunk', Z, 254, { on: 2, now: [], wait: '@each' }) + t.ltag('The question comes last', Z, 360, { on: 3, now: ['3@last'], wait: '@last' });
    s += t.paper(X, 432, V, 122, 'One exact sentence', C.red, { on: 4, now: ['4@rule', '5@sentence', '7@same'], wait: '@rule' }) + t.txt(X + 26, 530, "I don't know based on the Acme BillPay docs.", { on: 5, wait: '@exact' });
    s += t.srow(X - 12, 606, V, 'ok', 'Always the same words', { on: 7, now: ['7@same'], wait: '@words' }) + t.card(Z, 434, U, ['Your code finds a refusal', 'as it finds an error code'], { on: 8, now: ['8@refusal'], wait: '@code' }, C.teal) + t.ar('M744,481 H756', [768, 481], { on: 8, wait: '@find' });
    s += part([['Chunks', C.plum], ['Rules', NAVY], ['Refusal', C.red]].map(function (q, i) { return '<rect x="' + (Z + i * 134) + '" y="574" width="126" height="44" rx="8" fill="' + q[1] + '"/>' + text(Z + 63 + i * 134, 604, q[0], { a: 'middle', s: 'font-weight:650;fill:#fff' }); }).join(''), KP({ on: 9, wait: '@numbered' }));
    return { s: s };
  };

  // a line of scores: value 0 to 1 on x
  function scale(x, y, w, min, o) { return part('<path d="M' + x + ',' + y + ' H' + (x + w) + '" stroke="#C3CAD8" stroke-width="3" stroke-linecap="round"/>' + text(x, y + 34, 'not similar', { c: 'k' }) + text(x + w, y + 34, 'similar', { a: 'end', c: 'k' }), KP(o)) + part('<path d="M' + (x + w * min) + ',' + (y - 64) + ' V' + (y + 14) + '" stroke="' + NAVY + '" stroke-width="2.6"/>', KP(o)); }
  S[7] = function () {
    var s = '', X = 96, W = 640, Y = 330, Z = 790, U = 394, d = [.12, .2, .26, .31];
    s += t.person(NI, 144, 206, .95, { on: 0, now: ['1@nina'] }, { pose: 'phone' }, 0) + t.msg(204, 130, ['Who won the 1998 World Cup?'], { on: 1, now: ['1@world'], wait: '@who' }, { fill: '#DCE5F4' });
    s += scale(X, Y, W, .6, { on: 0 }) + t.tag('Minimum score', X + W * .6, 246, { on: 2, now: ['2@minimum'], wait: '@minimum' }) + d.map(function (q, i) { return part('<circle cx="' + (X + W * q) + '" cy="' + Y + '" r="11" fill="' + C.plum + '" stroke="#fff" stroke-width="2"/>', KP({ on: 2, wait: L(2, '@chunk') + i * 120 })); }).join('') + t.txt(X + W * .22, Y - 26, 'all chunks', { on: 2, wait: '@chunk' }, { a: 'middle' });
    s += t.net(Z + 200, 196, .9, 'n7', { on: 0, now: ['6@model'] }, 'Model') + t.tag('Your code: what now?', X + 180, 420, { on: 3, off: 5, now: [3, 4], wait: '@guess' });
    s += t.paper(X, 404, W, 122, 'Your code refuses', NAVY, { on: 5, now: ['5@refuse', '8@refusal'], wait: '@refuse' }) + t.txt(X + 26, 502, "I don't know based on the Acme BillPay docs.", { on: 5, wait: '@refuse' });
    s += t.no(Z + 200, 336, { on: 5, wait: '@call' }) + t.txt(Z + 218, 344, 'no call', { on: 5, wait: '@call' }, B);
    s += t.card(Z, 384, U, ['The danger: a small model', 'answers from its memory'], { on: 6, now: ['6@memory', '7@said'], wait: '@small' }, C.red);
    s += t.srow(X - 12, 580, 190, 'ok', 'Cheap', { on: 8, now: ['8@cheap'], wait: '@cheap' }) + t.srow(X + 200, 580, 190, 'ok', 'Certain', { on: 8, now: ['8@certain'], wait: '@certain' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 96, W = 640, Y = 330, Z = 790, U = 394;
    s += t.person(NI, 144, 206, .95, { on: 0, now: ['1@nina'] }, { pose: 'phone' }, 0) + t.msg(204, 130, ['Do you accept Bitcoin?'], { on: 1, now: ['1@bitcoin'], wait: '@bitcoin' }, { fill: '#DCE5F4' });
    s += scale(X, Y, W, .6, { on: 0 }) + t.tag('Minimum score', X + W * .6, 246, { on: 0, now: [] }) + part('<circle class="halo" cx="' + (X + W * .78) + '" cy="' + Y + '" r="26"/><circle cx="' + (X + W * .78) + '" cy="' + Y + '" r="11" fill="' + C.plum + '" stroke="#fff" stroke-width="2"/>', KP({ on: 3, now: ['3@passes'], wait: '@page' })) + t.txt(X + W * .78, Y - 26, 'it passes', { on: 3, wait: '@passes' }, { a: 'middle' });
    s += t.paper(X, 404, W, 158, 'Payment methods > Not accepted', C.plum, { on: 3, now: ['3@methods', '4@chunk'], wait: '@methods' }) + t.txt(X + 26, 500, 'You cannot pay with another credit card,', { on: 3, wait: '@methods' }) + t.txt(X + 26, 534, 'a gift card, or cash.', { on: 3, wait: '@methods' }) + t.tag('No word about Bitcoin', X + 160, 608, { on: 4, now: ['4@mention'], wait: '@not' });
    s += t.net(Z + 200, 196, .9, 'n8', { on: 0, now: ['5@model'] }, 'Model') + t.ar('M744,470 H764 V200 H872', [884, 200], { on: 5, wait: '@now' }) + t.ar('M' + (Z + 200) + ',322 V358', [Z + 200, 370], { on: 5, wait: '@refuse' }, NAVY, { a: 90 });
    s += t.card(Z, 384, U, ['The model refuses', "I don't know based on ..."], { on: 5, now: ['5@sentence'], wait: '@refuse' }, NAVY) + t.tag('Test it: small models often fail', Z + 190, 520, { on: 6, now: ['6@test'], wait: '@reliably' });
    s += t.tag('First refuse in code', Z + 190, 608, { on: 7, now: [7], wait: '@refuse' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', X = 786, V = 398;
    s += t.lobby({ on: 0 }) + t.counter('binder', { on: 0, off: '4@page', now: ['2@binder'] }) + t.counter('open', { on: 4, now: ['4@page', '5@he'], wait: '@page' }) + t.dog({ on: 0, now: [] }) + t.nina({ on: 0, now: ['2@nina', '3@she'] }) + t.tag('Nina', 210, 624, { on: 0, now: ['2@nina', '3@she'] }) + t.tag('Receptionist', 420, 624, { on: 0, now: ['5@he'] });
    s += t.card(X, 118, V, ['When does the museum open?', 'No page in the binder'], { on: 2, now: ['2@museum', '2@page'], wait: '@museum' }, C.red) + t.card(X, 256, V, ['Can I bring a cat?', 'The page is only about dogs'], { on: 3, now: ['3@cat', '4@mention'], wait: '@cat' }, C.plum);
    s += t.card(X, 420, V, ['He says two times', 'I do not know.'], { on: 5, now: ['5@says'], wait: '@says' }, GREEN) + t.tag('No guess', X + V / 2, 560, { on: 5, now: ['5@guess'], wait: '@not' });
    return { s: s };
  };
})();

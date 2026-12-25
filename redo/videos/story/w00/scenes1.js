/* Steps 1 to 9: the map, the product, the worker of the agency, one call, the prompt, the search. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, GREEN = k.GREEN, RED = h.RED, B = h.B, L = h.L, R = h.R, KP = h.KP;

  S[1] = function () {
    var s = h.person('Zoe', 160, 420, 1.6, { on: 0, now: ['1@zoe', '2@she'] });
    s += h.paper(280, 118, 400, 152, 'New task', '#5E9698', { on: 0, now: ['1@task'] }) + h.txt(306, 214, 'Build a helper that answers', { on: 1, wait: '@build' }) + h.txt(306, 246, 'questions about bills', { on: 1, wait: '@questions' });
    s += h.tag('Knows backend code', 222, 552, { on: 2, now: ['2@backend'], wait: '@backend' });
    [['RAG', '@rag', '#5E9698'], ['Agents', '@agents', '#84749B'], ['Evals', '@evals', '#8E9F66']].forEach(function (q, i) {
      var x = 280 + i * 138, o = { on: 3, now: ['3' + q[1]], wait: '@guide' };
      s += part(h.hl(x, 340, 124, 164) + '<rect class="sheet" x="' + x + '" y="340" width="124" height="164" rx="10"/><path d="M' + x + ',350 a10,10 0 0 1 10,-10 h10 v164 h-10 a10,10 0 0 1 -10,-10 Z" fill="' + q[2] + '"/>' + text(x + 72, 384, 'Guide', { a: 'middle', c: 'k' }), KP(Object.assign({}, o, { wait: L(3, '@guide') + i * 220 })));
      s += h.btxt(x + 72, 436, q[0], { on: 3, wait: q[1] }, 'middle');
    });
    s += h.slot(740, 190, 444, 300) + h.map(966, 336, h.dash(966 - 74, 336 - 32, 148, 64, { on: 0 }, '?'), function (i) { return { on: 0, empty: 1 }; });
    s += h.tag('One map of the field', 966, 540, { on: 4, now: ['4@map'], wait: '@map' });
    return { s: s, dy: 20 };
  };

  S[2] = function () {
    var s = '', X = 660, W = 520;
    s += h.person('Zoe', 1130, 550, 1.2, { on: 0, now: ['1@zoe'] }, { flip: 1 }, 'Zoe') + h.win(85, 112, 440, 250, 'Large lab', 'serve', { on: 0, now: ['2@lab'] });
    [0, 1, 2].forEach(function (i) { s += h.page(134 + i * 12, 234 + i * 12, 1.1, { on: 2, wait: L(2, '@data') + i * 120, now: i === 2 ? ['2@data'] : [] }); });
    s += h.txt(112, 326, 'Data', { on: 2, wait: '@data' }) + h.ar('M206,244 H268', [280, 244], { on: 2, wait: '@learned' }) + h.net(400, 232, .84, 'n2', { on: 1, now: ['1@model', '2@model', '5@model'], wait: '@model' });
    s += h.win(X, 112, W, 250, 'Product of Zoe', 'code', { on: 3, now: ['3@product'], wait: '@calls' }) + h.ar('M650,262 H540', [528, 262], { on: 3, wait: '@calls' }, null, { a: 180 });
    [['APIs', '@ap'], ['Queues', '@queues'], ['Logs', '@logs'], ['Cost limits', '@cost']].forEach(function (q, i) { s += h.box(null, q[0], X + 26 + (i % 2) * 240, 184 + Math.floor(i / 2) * 82, 226, { on: 4, now: ['4' + q[1]], wait: q[1] }, 62); });
    s += h.tag('New', 582, 160, { on: 5, now: ['5@new'], wait: '@new' });
    s += h.msg(85, 440, ['Is my bill late?'], { on: 6, wait: '@same', now: ['6@input'] }, { fill: '#DCE5F4' }) + h.ar('M296,462 C330,462 330,440 366,440', [378, 440], { on: 6, wait: '@two' }, GREEN) + h.ar('M296,464 C330,464 330,514 366,514', [378, 514], { on: 6, wait: '@two' }, GREEN);
    s += h.msg(388, 418, ['Yes, by two days.'], { on: 6, wait: '@answers' }, { fill: '#E1ECE2' }) + h.msg(388, 490, ['No, it is on time.'], { on: 6, wait: L(6, '@answers') + 250 }, { fill: '#E1ECE2' });
    s += h.ltag('Sounds sure', 660, 441, { on: 7, now: ['7@sure'], wait: '@sure' }) + h.ltag('Can be wrong', 660, 513, { on: 7, now: ['7@wrong'], wait: '@wrong' }) + h.no(630, 513, { on: 7, wait: '@wrong' });
    s += h.note(85, 590, 'Example answers', { on: 6, wait: '@answers' });
    return { s: s };
  };

  S[3] = function () {
    var x = 690, w = 490, s = h.office(R, { on: 0, now: ['1@office'] });
    s += h.desk(R, 0, { on: 0, off: '1@worker' }) + h.desk(R, h.W1, { on: 1, off: '2@another', now: ['1@worker'], wait: '@worker' }) + h.desk(R, h.W2, { on: 2, now: ['2@person', 5], wait: '@another' });
    s += h.who(R, -44, -40, 'Zoe', { on: 0, now: ['1@zoe'] }) + h.tag('Zoe', 206, 606, { on: 0, now: ['1@zoe'] }, h.at(R, -44, -40, -4));
    s += h.ltag('Worker of Monday', 320, 606, { on: 1, off: '2@another', now: ['1@agency'], wait: '@worker' }) + h.ltag('Worker of Tuesday', 320, 606, { on: 2, off: 5, now: ['2@another'], wait: '@another' });
    s += h.itag('model', 'Worker = model', 320, 606, { on: 5, now: ['5@model'], wait: '@model' });
    s += h.paper(x, 118, w, 270, 'The worker of today', '#7F93B2', { on: 2, wait: '@person' });
    [['Reads a lot', 1, 3, '@reads'], ['Writes well', 1, 3, '@writes'], ['Knows the company', 0, 4, '@company'], ['Knows about yesterday', 0, 4, '@yesterday']].forEach(function (q, i) { var y = 216 + i * 46, o = { on: q[2], wait: q[3] }; s += h.row(x, y, w, q[0], '', Object.assign({ now: [q[2] + q[3]] }, o)) + (q[1] ? h.ok : h.no)(x + w - 44, y - 8, o); });
    s += h.net(935, 494, .62, 'n3', { on: 6, now: ['6@call'], wait: '@model' }, 'One model call');
    [[770, 456], [770, 524], [1100, 456], [1100, 524]].forEach(function (q, i) { var l = q[0] < 935; s += h.dash(q[0] - 60, q[1] - 22, 120, 44, { on: 7, wait: L(7, '@areas') + i * 130 }) + h.line('M' + (q[0] + (l ? 62 : -62)) + ',' + q[1] + ' L' + (l ? 868 : 1002) + ',' + (490 + (i % 2) * 10), { on: 7, wait: L(7, '@areas') + i * 130 }); });
    return { s: s };
  };

  S[4] = function () {
    var s = '', w = k.words(85, 160, ['Your', 'bill', 'is', 'due', 'on', 'the'], { gap: 9, pad: 26 }), e = w[5].x + w[5].w + 9;
    s += w.map(function (q, i) { return part(q.s, { on: i < 1 ? 0 : 1, now: i === 3 ? ['2@short'] : [], wait: i < 1 ? 0 : L(1, '@writes') + i * 330 }); }).join('') + part(k.slot(e, 160, 100, '?'), KP({ on: 1, off: '4@picked', wait: '@time' })) + h.tag('15th', e + 50, 160, { on: 4, now: ['4@picked'], wait: '@picked' });
    s += h.net(1010, 190, 1, 'n4', { on: 0, now: ['1@model', '3@model'] }) + h.ar('M888,170 H' + (e + 124), [e + 112, 170], { on: 1, wait: '@answer' }, GREEN, { a: 180 });
    s += h.tag('One card = one token', 230, 226, { on: 2, now: ['2@token'], wait: '@token' });
    s += h.paper(85, 296, 620, 258, 'Chance of the next token', '#5E9698', { on: 3, now: ['3@probability'], wait: '@probability' });
    [['15th', .3], ['1st', .2], ['last', .08]].forEach(function (q, i) { var y = 396 + i * 54, o = { on: 3, wait: L(3, '@every') + i * 260 }; s += h.txt(182, y + 8, q[0], o, { a: 'end' }) + h.bar(200, y - 17, 1280 * q[1], 34, o, '#A9B5CD') + h.txt(214 + 1280 * q[1], y + 8, Math.round(q[1] * 100) + '%', o); });
    s += h.bar(200, 379, 1280 * .3, 34, { on: 4, wait: '@picked' });
    s += h.note(110, 586, 'Example numbers', { on: 3, wait: '@every' });
    s += h.btxt(760, 372, 'The same question again', { on: 5, wait: '@same' });
    [['Run 1', 'the', '15th'], ['Run 2', 'the', '1st']].forEach(function (q, i) { var y = 428 + i * 66; s += h.txt(760, y + 8, q[0], { on: 5, wait: L(5, '@two') + i * 260 }) + k.words(846, y, ['due on the'], {}).map(function (z) { return part(z.s, KP({ on: 5, wait: L(5, '@two') + i * 260 })) + h.tag(q[2], z.x + z.w + 48, y, { on: 5, now: ['5@different'], wait: L(5, '@two') + 200 + i * 260 }); }).join(''); });
    return { s: s, dy: 14, go: { 1: function (m) { if (m) k.pulse('n4', m, [L(1, '@model')]); }, 3: function (m) { if (m) k.pulse('n4', m, [L(3, '@model')]); } } };
  };

  S[5] = function () {
    var s = '', X = 85, W = 420, c = function (y, t, q, on, w) { return h.win(X, y, W, 214, t, 'code', { on: on, now: on ? [on + w] : [], wait: w }) + h.msg(0, y + 70, [q], { on: on || 1, wait: on ? '@what' : '@name' }, { right: X + W - 18 }); };
    s += h.win(X, 112, W, 214, 'Call 1', 'code', { on: 0, now: ['1@call'] }) + h.msg(0, 182, ['My name is Zoe.'], { on: 1, wait: '@name' }, { right: X + W - 18 }) + h.msg(X + 18, 248, ['Hello, Zoe.'], { on: 1, wait: L(1, '@call') }, { fill: '#E1ECE2' });
    s += h.win(X, 370, W, 214, 'Call 2', 'code', { on: 2, now: ['2@call'], wait: '@call' }) + h.msg(0, 440, ['What is my name?'], { on: 2, wait: '@what' }, { right: X + W - 18 });
    s += h.net(690, 330, .9, 'n5', { on: 0, now: ['4@model', '6@model'] }) + h.ar('M517,226 H556 V300 H594', [606, 300], { on: 1, wait: '@model' }) + h.ar('M517,476 H556 V366 H594', [606, 366], { on: 2, wait: '@what' });
    s += h.tag('?', X + 50, 528, { on: 3, off: '5@know', now: [4], wait: '@guess' }) + h.msg(X + 18, 506, ['I do not know your name.'], { on: 5, wait: '@know' }, { fill: '#F4E2DD' });
    s += h.tag('Starts from zero', 690, 488, { on: 6, now: ['6@zero'], wait: '@zero' }) + h.line('M' + (X + 40) + ',348 H' + (X + W - 40), { on: 6, wait: '@zero' }, RED) + h.no(X + W / 2, 348, { on: 6, wait: '@zero' });
    s += h.win(850, 112, 334, 378, 'Chat app', 'chat', { on: 7, now: ['7@app'], wait: '@chat' });
    [['My name is Zoe.', 1], ['Hello, Zoe.', 0], ['What is my name?', 1], ['Your name is Zoe.', 0]].forEach(function (q, i) { var o = { on: 7, now: i < 3 ? ['7@whole'] : [], wait: i < 3 ? L(7, '@remember') + i * 200 : L(7, '@time', -250) }; s += h.msg(868, 184 + i * 72, [q[0]], o, q[1] ? { right: 1166 } : { fill: '#E1ECE2' }); });
    s += h.tag('Sends it all again', 1017, 530, { on: 7, now: ['7@whole'], wait: '@sends' }) + h.note(103, 622, 'Example answers', { on: 1, wait: '@call' });
    return { s: s };
  };

  S[6] = function () {
    var x = 700, w = 470, s = h.office(R, { on: 0 }) + h.desk(R, h.W2, { on: 0, now: ['4@worker', '5@worker'] }) + h.onDesk('Sheet', R, 12, -2, { on: 2, now: ['2@note'], wait: '@note' });
    s += h.who(R, -44, -40, 'Zoe', { on: 0, now: ['2@zoe'] }) + h.tag('Zoe', 206, 606, { on: 0, now: ['2@zoe'] }, h.at(R, -44, -40, -4)) + h.itag('model', 'Worker = model', 300, 606, { on: 0, now: ['1@model', '4@worker'] });
    s += h.tag('Prompt = task note', x + w / 2, 138, { on: 1, now: ['1@prompt', '2@note'], wait: '@prompt' });
    s += h.paper(x, 186, w, 160, 'Task note', '#5E9698', { on: 2, now: ['3@note'], wait: '@note' }) + h.txt(x + 26, 294, 'Answer the customer.', { on: 3, wait: '@answer' });
    s += h.tag('Able, but new to the product', x + w / 2, 392, { on: 4, now: ['4@able'], wait: '@able' });
    ['Which facts are true?', 'What is not allowed?', 'How long is the answer?'].forEach(function (q, i) { s += h.card(x, 436 + i * 70, w - 84, [q], { on: 5, wait: L(5, '@guess') + i * 260 }, RED, 1) + h.tag('Guess', x + w - 26, 466 + i * 70, { on: 5, now: ['5@guess'], wait: L(5, '@guess') + i * 260 }); });
    return { s: s };
  };

  S[7] = function () {
    var s = '', x = 85, w = 650, F = [['Task', 'Answer customers of a bill service.', 1, '@task'], ['Facts', 'The policy in the tags', 1, '@facts'], ['Rules', 'Use only the policy.', 1, '@rules'], ['Form', 'Two sentences or fewer', 2, '@form'], ['Not sure', 'Say: I do not know.', 2, '@sure']];
    s += h.paper(x, 112, w, 382, 'Prompt', '#5E9698', { on: 0 });
    F.forEach(function (q, i) { var y = 206 + i * 60, n = [q[2] + q[3]]; if (i === 4) n.push('3@last'); s += part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 30) + '" width="' + (w - 24) + '" height="48" rx="8"/>' + text(x + 28, y + 3, q[0], B) + text(x + 160, y + 3, q[1]), KP({ on: q[2], now: n, wait: q[3] })); });
    s += h.ltag('Stops a guess', x + w - 200, 540, { on: 3, now: ['3@stops'], wait: '@stops' }) + h.line('M' + (x + w - 110) + ',518 V474', { on: 3, wait: '@stops' });
    s += h.card(800, 112, 384, ['Small change in the words', 'can be a large change', 'in the output'], { on: 4, now: ['4@change'], wait: '@small' }, RED);
    s += h.btxt(800, 292, 'Files of the prompt', { on: 5, wait: '@file' });
    ['Version 1', 'Version 2', 'Version 3'].forEach(function (q, i) { var y = 312 + i * 76, o = i < 1 ? { on: 5, now: ['5@version'], wait: '@file' } : { on: 6, now: i === 1 ? ['6@one'] : [], wait: i < 2 ? '@changes' : '@again' }; s += h.box('data', q, 800, y, 180, o, 60); if (i) s += h.txt(1000, y + 38, '1 change', o) + h.ok(1150, y + 30, { on: 6, wait: i < 2 ? '@tests' : '@again' }); });
    s += h.tag('One change, then a test', 994, 580, { on: 6, now: ['6@tests'], wait: '@tests' });
    return { s: s, dy: 10 };
  };

  S[8] = function () {
    var x = 700, w = 484, s = h.office(R, { on: 0 }) + h.desk(R, h.W2, { on: 0, now: ['2@worker'] }) + h.onDesk('Sheet', R, 20, -4, { on: 0 }, {}, .55) + h.onDesk('Binder', R, 2, 0, { on: 3, now: ['3@binder'], wait: '@binder' }, { open: 1, h: 5 }, .52);
    s += h.who(R, -44, -40, 'Zoe', { on: 0, now: ['3@zoe'] }) + h.tag('Zoe', 206, 606, { on: 0, now: ['3@zoe'] }, h.at(R, -44, -40, -4));
    s += h.msg(x, 112, ['Do I pay a late fee?'], { on: 0, now: ['1@customer'] }, { fill: '#DCE5F4' }) + h.note(x + 270, 141, 'Customer', { on: 0 });
    s += h.ltag('Never read the fee policy', x, 200, { on: 2, off: '3@binder', now: ['2@never'], wait: '@never' }) + h.ltag('Can only guess', x, 256, { on: 2, off: '3@binder', now: ['2@guess'], wait: '@guess' });
    s += h.paper(x, 178, w, 132, 'Binder: fee policy', '#6E86AB', { on: 3, now: ['3@page'], wait: '@binder' }) + h.txt(x + 26, 276, 'A late fee is 25 dollars.', { on: 3, wait: '@page' });
    s += h.btxt(x, 366, 'RAG', { on: 4, wait: '@rag' });
    [['data', 'Finds the right text', '@finds'], ['model', 'Model answers from it', '@model']].forEach(function (q, i) { s += h.box(q[0], q[1], x, 386 + i * 96, 340, { on: 5, now: ['5' + q[2]], wait: q[2] }); });
    s += h.ar('M' + (x + 170) + ',448 V468', [x + 170, 480], { on: 5, wait: '@then' }, null, { a: 90 }) + h.tag('Binder = found text', x + 124, 590, { on: 5, now: ['5@text'], wait: '@text' });
    s += h.net(1118, 456, .6, 'n8', { on: 4, now: ['4@model'], wait: '@model' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', C = [['Late fee waiver', '0.021, -0.113, 0.087 ...', '0.82'], ['Late fee amount', '0.034, -0.098, 0.052 ...', '0.71'], ['Turn on autopay', '-0.140, 0.066, 0.009 ...', '0.44']];
    s += h.page(130, 238, 1.7, { on: 0, now: ['1@documents'] }) + h.txt(130, 318, 'Policy', { on: 0 }, { a: 'middle' });
    C.forEach(function (q, i) { var y = 130 + i * 84, o = { on: 1, now: ['1@chunks'], wait: L(1, '@divides') + i * 220 }; if (i < 1) o.now.push('3@nearest', '6@found'); if (i === 2) o.now.push('5@wrong');
      s += h.ar('M178,238 C206,238 200,' + (y + 32) + ' 226,' + (y + 32), [238, y + 32], { on: 1, wait: o.wait }) + h.box(null, q[0], 250, y, 210, o, 64) + h.mono(500, y + 40, q[1], { on: 2, now: ['2@numbers'], wait: L(2, '@list') + i * 220 }) + h.btxt(1000, y + 40, q[2], { on: 3, wait: L(3, '@nearest') + i * 160 }); });
    s += h.btxt(500, 118, 'Meaning as numbers', { on: 2, wait: '@numbers' }) + h.btxt(1000, 118, 'How near', { on: 3, wait: '@nearest' });
    s += h.btxt(85, 432, 'Question', { on: 3, wait: '@question' }) + h.msg(85, 450, ['I was late once.', 'Can you waive the fee?'], { on: 3, now: ['3@question'], wait: '@question' }, { fill: '#DCE5F4' });
    s += h.paper(500, 410, 400, 190, 'Prompt', '#5E9698', { on: 4, now: ['4@prompt'], wait: '@prompt' }) + h.txt(526, 506, 'Question', { on: 4, wait: '@prompt' });
    s += h.ar('M388,496 H476', [488, 496], { on: 4, wait: '@prompt' });
    s += h.txt(526, 552, '+ Late fee waiver', { on: 4, off: '5@wrong', wait: '@puts' }, { s: 'font-weight:650;fill:#4C7A57' }) + h.txt(526, 552, '+ Turn on autopay', { on: 5, wait: '@wrong' }, { s: 'font-weight:650;fill:#8E4636' });
    s += h.ltag('Wrong chunk', 950, 470, { on: 5, now: ['5@wrong'], wait: '@wrong' }) + h.ltag('Wrong answer', 950, 530, { on: 5, now: ['5@answer'], wait: '@answer' });
    s += h.ltag('Check this first', 950, 590, { on: 6, now: ['6@first'], wait: '@first' }) + h.note(1000, 372, 'Example numbers', { on: 3, wait: '@nearest' });
    return { s: s, dy: 22 };
  };
})();

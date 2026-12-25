/* Steps 10 to 16: the job of Alice (count, ask the model, calculate, answer), when to count how, dos and don'ts, the whole way. */
(function () {
  var k = KIT, S = k.S, t = k.t1, h = k.work, d = k.dn, KP = h.KP, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, C = k.tokd;

  // step 11: three tickets, a short program, its output
  S[11] = function () {
    var s = '', X = 96, w = 806, R = 934, F = [['101', 'English'], ['102', 'Hindi'], ['103', 'Bengali']];
    s += h.win(R, 112, 250, 124, 'Issue 88', 'github', { on: 0, now: ['1@issue'] }) + h.txt(R + 24, 210, '1 million clicks?', { on: 0 });
    F.forEach(function (f, i) { s += d.duo(R, 262 + i * 116, 250, 'Ticket ' + f[0], f[1], { on: 2, now: ['2@ticket'], wait: L(2, '@languages', 0) + i * 250 }, '#8DA3C4', {}, { c: 'k' }); });
    s += h.ide(X, 112, w, 288, 'count_tickets.py', { on: 0, now: ['3@program'] });
    [[C.k('import') + ' pathlib, tiktoken', 0], ['enc = tiktoken.get_encoding(' + C.s('"o200k_base"') + ')', 0, '3@tokenizer'], [C.k('for') + ' file ' + C.k('in') + ' sorted(pathlib.Path(' + C.s('"tickets"') + ').glob(' + C.s('"*.txt"') + ')):', 0], ['    text = file.read_text().strip()', 0], ['    words = len(text.split())', '@words', '3@words'], ['    tokens = len(enc.encode(text))', '@tokens', '3@tokens'], ['    ' + C.f('print') + '(file.name, words, ' + C.s('"words"') + ', tokens, ' + C.s('"tokens"') + ')', '@tokens']].forEach(function (l, i) { s += h.src(X + 12, 188 + i * 32, w - 24, i + 1, l[0], { on: 0, now: l[2] ? [l[2]] : [] }); });
    s += h.term(X, 424, w, 200, 'Terminal', { on: 3, wait: '@program' }) + h.cmd(X + 12, 490, w - 24, '$ uv run python count_tickets.py', { on: 3, wait: '@program+300' });
    [['101_en.txt  106 words  124 tokens', 4, '@english'], ['102_hi.txt  114 words  155 tokens', 5, 0], ['103_bn.txt   91 words  182 tokens', 5, '@bengali']].forEach(function (r, i) { s += h.cmd(X + 12, 526 + i * 36, 440, r[0], { on: r[1], now: i === 1 ? [] : [r[1] + r[2]].concat(i ? ['6@ticket'] : []), wait: r[2] }); });
    s += h.tag('Fewest words, most tokens', X + w - 180, 598, { on: 6, now: ['6@most'], wait: '@fewest' });
    return { s: s, dy: 4 };
  };

  // step 12: the usage in the reply of the own model
  S[12] = function () {
    var s = '', X = 96, IX = 640, w = 544;
    s += h.win(X, 112, 300, 172, 'The request', 'code', { on: 0, now: ['2@sends'] }) + h.row(X, 208, 300, 'Instruction', '', { on: 2, now: ['2@instruction', '5@instruction'], wait: '@instruction' }) + h.row(X, 254, 300, 'Ticket 101', '', { on: 0, now: ['2@ticket'] });
    s += h.ar('M404,196 H440', [452, 196], { on: 2, now: ['2@sends'], wait: '@sends' }) + h.net(514, 196, .62, 'm11', { on: 1, now: ['1@model', '2@model'], wait: '@model' }, 'Her model') + h.ar('M576,196 H620', [632, 196], { on: 3, now: ['3@reply'], wait: '@reply' }, GREEN);
    s += h.ide(IX, 112, w, 248, 'The reply', { on: 3, now: ['3@reply'], wait: '@reply' });
    [[C.p('"content"') + ': ' + C.s('"The customer reports ..."') + ',', 3, '@summary', '3@summary'], [C.p('"usage"') + ': {', 3, '@usage', '3@usage'], ['  ' + C.p('"prompt_tokens"') + ': ' + C.n('152') + ',', 4, '@one', '4@in'], ['  ' + C.p('"completion_tokens"') + ': ' + C.n('42'), 4, '@out', '4@out'], ['}', 3, '@usage']].forEach(function (l, i) { s += h.src(IX + 12, 190 + i * 36, w - 24, i + 1, l[0], { on: l[1], now: l[3] ? [l[3]] : [], wait: l[2] }); });
    s += h.paper(X, 396, 480, 220, 'Why 152, and not 124?', '#8DA3C4', { on: 5, now: ['5@why'], wait: 0 });
    [['The ticket, in the pieces of her model', '@first'], ['The instruction', '@instruction'], ['The marks of the chat format', '@format']].forEach(function (r, i) { s += part(k.hi(X + 12, 488 + i * 46, 456) + k.icon(['chat', 'code', 'model'][i], X + 38, 488 + i * 46, .8) + text(X + 62, 496 + i * 46, r[0]), KP({ on: 5, now: i ? ['5' + r[1]] : [], wait: r[1] })); });
    s += d.table(IX, 396, w, [IX + 26, IX + 246, IX + 412], ['Ticket', 'Tokens in', 'Out'], [[['English', 4, '@one'], ['152', 4, '@one'], ['42', 4, '@forty']], [['Hindi', 6, '@hindi'], ['251', 6, '@hindi'], ['53', 6, '@each']], [['Bengali', 6, '@bengali'], ['254', 6, '@bengali'], ['61', 6, '@each']]], { on: 4, h: 54 });
    s += part(t.small(1184, 646, 'Real run: qwen3.5:4b on a laptop', 'end'), { on: 4, cls: 'keep', wait: '@one' });
    return { s: s, dy: -4, go: { 2: function (mv) { if (mv) k.pulse('m11', mv, [L(2, '@model', 0)]); } } };
  };

  // step 13: tokens x price
  S[13] = function () {
    var s = '', X = 96, W = 1088, CX = [X + 28, X + 300, X + 580, X + 850], BX = 300, BW = 884, bar = function (y, a, la, lb) { return k.share(BX, y, BW, 42, [[la, a, '#DCE5F4'], [lb, 1 - a, '#EBD3CB']]); };
    s += d.table(X, 112, W, CX, ['', 'Average ticket', 'Price of 1 million', '1 million clicks'], [
      [['Tokens in', 0, 0, B], ['219', 2, '@two'], ['$1', 3, '@one'], ['$219', 4, '@two']], [['Tokens out', 0, 0, B], ['52', 2, '@fifty'], ['$5', 3, '@five'], ['$260', 4, '@two#2']]], { h: 62 });
    s += h.txt(X, 346, 'Tokens', { on: 5, wait: 0 }, B) + part(bar(317, 219 / 271, 'in', 'out'), KP({ on: 5, now: [], wait: 0 })) + h.txt(X, 402, 'Cost', { on: 5, wait: '@more' }, B) + part(bar(373, 219 / 479, 'in', 'out'), KP({ on: 5, now: [], wait: '@more' }));
    s += part('<rect class="hl" x="90" y="446" width="544" height="136" rx="16"/><rect x="96" y="452" width="532" height="124" rx="12" fill="#E3EFE3" stroke="#7FA487" stroke-width="1.6"/>' + text(124, 498, '1 million clicks cost', B) + text(124, 548, '$479', { s: 'font-size:40px;font-weight:700' }), KP({ on: 6, now: ['6@four'], wait: '@together' }));
    s += part('<rect class="hl" x="646" y="446" width="544" height="136" rx="16"/><rect x="652" y="452" width="532" height="124" rx="12" fill="#F6E9E3" stroke="#C79C8C" stroke-width="1.6"/>' + text(680, 498, 'First guess, from the words', B) + text(680, 548, '$100', { s: 'font-size:40px;font-weight:700' }), KP({ on: 7, now: ['7@guess'], wait: '@first' })) + h.no(1146, 490, { on: 7, wait: '@low' });
    s += part(t.small(X, 620, 'Example prices. The tokens are the average of the three real counts.'), { on: 3, cls: 'keep', wait: '@one' });
    return { s: s };
  };

  // step 14: the answer on GitHub, and one line of code
  S[14] = function () {
    var s = '', X = 246, w = 556, R = 830, rw = 354;
    s += h.issue(X, 106, w, 494, 'What do 1 million clicks cost?', 88, { on: 0, now: ['1@issue'] }, { repo: 'ticket-app / web', by: 'by the team lead' });
    s += h.who('Alice', 154, 320, 1.3, { on: 0, now: ['1@alice', '4@alice'] }) + h.who('Max', 154, 560, 1.3, { on: 3, now: ['3@lead'], wait: 0 }, {}, 'Team lead');
    s += h.comment(X + 16, 240, w - 32, 'alice', [['1 million clicks', 'about $480', { on: 1, now: ['1@about'], wait: '@about' }, '#1F883D'], ['3 tickets', 'in 219, out 52 tokens', { on: 2, now: ['2@three'], wait: '@three' }], ['3 languages', 'English, Hindi, Bengali', { on: 2, now: ['2@languages'], wait: '@languages' }], ['Counted with', 'the model of the app', { on: 2, now: ['2@model'], wait: '@model' }]], { on: 1, wait: '@writes' });
    s += h.comment(X + 16, 458, w - 32, 'team-lead', [['I can check each number.', '', { on: 3, now: ['3@check'], wait: '@check' }], ['Release the button', 'Yes', { on: 3, now: ['3@yes'], wait: '@yes' }, '#1F883D']], { on: 3, wait: 0 });
    s += h.ide(R, 112, rw, 180, 'summarize.py', { on: 4, now: [], wait: '@adds' }) + h.src(R + 12, 190, rw - 24, 14, 'u = reply.usage', { on: 4, now: [], wait: '@line' }, 'add') + h.src(R + 12, 226, rw - 24, 15, 'log.info(u)', { on: 4, now: ['4@log'], wait: '@writes' }, 'add');
    s += d.duo(R, 326, rw, 'Estimate', '219 in, 52 out', { on: 5, now: ['5@estimate'], wait: '@estimate' }, '#8DA3C4') + h.ar('M' + (R + 60) + ',428 V460', [R + 60, 472], { on: 5, wait: '@compare' }, NAVY, { a: 90 }) + h.txt(R + 84, 458, 'compare', { on: 5, wait: '@compare' }) + d.duo(R, 480, rw, 'Real count', 'from the log', { on: 5, now: ['5@real'], wait: '@real' }, '#7FA487');
    return { s: s };
  };

  // step 15: three questions
  S[15] = function () {
    return { s: d.ask([
      ['Is a rough idea enough?', 'And the text is English', 'Yes', 'Characters divided by 4', '541 characters: about 135', 2, 3, '@english', '@divide', '@four', GREEN],
      ['Must your text fit a limit?', 'The model takes only this length', 'Yes', 'Tokenizer library', 'For example tiktoken: fast, no cost', 4, 5, '@length', '@count', '@fast', GREEN],
      ['Do you plan a budget?', 'Or users write other languages', 'Yes', 'The usage of a real reply', 'From the model that you use', 6, 7, '@other', '@send', '@usage', NAVY]], { w: 466, y: 128, h: 158 }) };
  };

  // step 16: the rules
  S[16] = function () {
    return { s: d.dos([
      ['Count with your own model', 'Each model has its own list', 2, '@count', '@each'], ['Test each language', 'Bengali had the most tokens', 3, '@test', '@users'], ['Log the usage of each reply', 'Then you see the real count', 4, '@write', '@log'], ['Count again after a change', 'Same price, but a higher bill', 5, '@count', '@same']],
      [['Count words', 'The price is for tokens', 6, '@count', '@price'], ['Forget the tokens that come out', 'Each one costs more', 7, '@forget', '@each'], ['Let a model count letters', 'It does not see them', 8, '@let', '@because'], ['Send a card number', 'Tokens hide nothing', 9, '@send', '@tokens']]), dy: 2 };
  };

  // step 17: the whole way, and the table of the viewer
  S[17] = function () {
    var s = '', Y = 200, X = [96, 334, 572, 810, 1000], N = 64;
    s += d.duo(96, Y - 47, 196, 'Your text', 'words', { on: 0, now: ['2@text'] }, '#8DA3C4', {}, { c: 'k' }) + h.ar('M298,200 H324', [336, 200], { on: 2, wait: '@cuts' }) + h.block(344, Y - 40, 190, 80, 'Tokenizer', '#DCE5F4', '#8DA3C4', { on: 0, now: ['2@tokenizer'] }, 'code') + h.ar('M540,200 H566', [578, 200], { on: 2, wait: '@tokens' }) + d.duo(586, Y - 47, 200, 'Tokens', '8256 18376', { on: 2, now: ['2@tokens'], wait: '@tokens' }, NAVY, { wait: '@number' });
    s += h.ar('M792,200 H818', [830, 200], { on: 3, wait: '@reads' }) + h.net(888, Y, .56, 'm16', { on: 0, now: ['3@model'] }, 'Model') + h.ar('M942,200 H966', [978, 200], { on: 3, wait: '@writes' }, GREEN) + d.duo(986, Y - 47, 198, 'Reply', 'usage: in, out', { on: 3, now: ['3@reply', '4@usage'], wait: '@writes' }, '#7FA487', { on: 4, wait: '@usage' });
    s += h.tag('You pay for tokens in', 686, 306, { on: 4, now: ['4@pay'], wait: '@pay' }) + h.tag('and out', 1084, 306, { on: 4, now: ['4@both'], wait: '@both' });
    s += h.paper(96, 380, 1088, 220, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['1', 'One real text', 'of your users', 5, '@real'], ['2', 'Send it to your model', 'and read the usage', 6, '@send', '@usage'], ['3', 'Cost of 1 million calls', 'tokens x price', 6, '@cost', '@cost']].forEach(function (r, i) { var x = 128 + i * 344; s += d.num(x + 6, 494, r[0], { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + h.txt(x + 34, 502, r[1], { on: r[3], wait: r[4] }, B) + h.txt(x + 34, 540, r[2], { on: r[3], wait: r[5] || r[4] }, { c: 'k' }); });
    return { s: s, dy: 10, go: { 3: function (mv) { if (mv) k.pulse('m16', mv, [L(3, '@reads', 0)]); } } };
  };
})();

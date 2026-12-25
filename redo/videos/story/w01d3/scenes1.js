/* Steps 1 to 9: the wrong answer, the request, the two changes, the checks, the call, the notes, the model that forgets, the helpline. */
(function () {
  var k = KIT, S = k.S, t = k.t, L = t.L, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok, YOU = t.YOU, BLUE = '#DCE5F4';

  S[1] = function () {
    var s = '', X = 262, W = 440, i;
    s += t.man(YOU, 158, 470, 1.4, '0 1@you', { pose: 'phone' }, 'You') + t.win(X, 104, W, 490, 'Your question', 'chat', 0);
    s += t.net(960, 210, .95, 'm1', '1@model 3@answer', 'Small model') + t.tag('Test server', 960, 360, '1@server');
    s += t.box(X + 24, 172, 250, 92, '2@schedule') + [0, 1, 2].map(function (j) { return t.pg(X + 40 + j * 7, 184 + j * 4, 36, '', '2@schedule~'); }).join('') + t.txt(X + 106, 212, 'Fee schedule', '2@schedule~', B) + t.txt(X + 106, 244, '30 pages', '2@pages~');
    s += t.msg(0, 284, ['What is the rule on page 1?'], '2@ask', { fill: BLUE, right: X + W - 16 });
    s += t.a(714, 210, 852, 210, '2@ask~') + t.a(852, 262, 714, 262, '3@answer~', GREEN);
    s += t.box(X + 24, 356, 300, 104, '3@answer', 'fill:#F0EDE6') + t.lines(X + 48, 386, [240, 220, 130], '3@answer~', '#8793AC') + t.ltag('Sounds sure', X + 24, 490, '3@sure >5@wrong');
    s += t.ltag('200 OK', X + 24, 544, '4@success') + t.ltag('No error', X + 150, 544, '4@error') + t.ltag('Wrong', X + 24, 490, '5@wrong');
    s += t.no(X + 324, 356, '5@wrong');
    for (i = 0; i < 5; i++) s += t.pg(812 + i * 62, 440, 50, i ? String(i + 1) : '', { on: 6, wait: L(6, '@page') + i * 90 }, i ? '' : 'gone');
    s += t.txt(1158, 482, '... 30', '6@page+500~', { a: 'middle' }) + t.tag('Page 1?', 850, 548, '6@one 7') + t.txt(837, 482, '?', '6@one~', { a: 'middle', s: t.bold });
    return { s: s, go: { 3: function (m) { if (m) k.pulse('m1', m, [0]); } } };
  };

  S[2] = function () {
    var s = '', X = 338, W = 500;
    s += t.box(84, 100, 1108, 520, '4@mac 7@mac', 'fill:#F6F8FC') + t.txt(110, 140, 'Your Mac', '4@mac~', B);
    s += t.win(110, 180, 188, 210, 'Script', 'code', '0 1@call') + t.lines(134, 266, [130, 104, 122, 80], 0);
    s += t.code(X, 180, W, 'One web request, in JSON', [['{' + tok.s('"model"') + ': "qwen3.5:4b",', '2@json 3@model'], [' ' + tok.s('"messages"') + ': [{', '2@json~'], ['   ' + tok.s('"role"') + ': "user",', '2@json~'], ['   ' + tok.s('"content"') + ':', '2@json~'], ['     "What is a late fee?"', '2@json 3@question'], [' }]}', '2@json~']], '2@request');
    s += t.a(302, 285, 330, 285, '2@request~') + t.a(844, 285, 878, 285, '4@receives~');
    s += t.win(886, 180, 284, 308, 'Ollama', 'serve', '4@ollama') + t.ltag('Free', 892, 262, '5@free') + t.ltag('Open models', 982, 262, '5@open');
    s += t.net(1028, 366, .74, 'm2', '5@models 6@numbers', 0) + t.tag('Learned numbers', 1028, 456, '6@numbers');
    s += t.box(886, 520, 284, 68, '7@graphics') + t.txt(1028, 562, 'Graphics processor', '7@graphics~', { a: 'middle', s: t.bold }) + t.a(1028, 492, 1028, 514, '7@run~');
    s += t.tag('Your text stays on this Mac', 560, 560, '7@text');
    return { s: s };
  };

  S[3] = function () {
    var s = '', X = 96, W = 640;
    s += t.code(X, 110, W, 'Python', [[tok.k('from') + ' openai ' + tok.k('import') + ' OpenAI', '0 2@package'], ['client = OpenAI(', 0], ['  base_url=' + tok.s('"http://localhost:11434/v1"') + ',', '3@address'], ['  api_key=' + tok.s('"ollama"') + ')', 0], ['resp = client.chat.completions.create(', 0], ['  model=' + tok.s('"qwen3.5:4b"') + ',', '3@model'], ['  messages=[...])', 0]], 0);
    s += t.ltag('Address', 782, 280, '3@address') + t.a(774, 280, 742, 280, '3@address~') + t.ltag('Model name', 782, 394, '3@name') + t.a(774, 394, 742, 394, '3@name~');
    s += t.box(912, 118, 272, 100, '1@open') + part2(k.icon('serve', 946, 168, 1.2), '1@open~') + t.txt(976, 160, 'OpenAI', '1@open~', B) + t.txt(976, 194, 'a large provider', '1@provider~');
    s += t.box(912, 446, 272, 100, '0 1@ollama 3@address') + part2(k.icon('serve', 946, 496, 1.2), 0) + t.txt(976, 488, 'Ollama', 0, B) + t.txt(976, 522, 'on your Mac', 0);
    s += t.path('M1048,224 V432', [1048, 440], '1@format~', NAVY, { a: 90, dash: 1 }) + t.tag('The same format', 1070, 336, '1@format');
    s += t.path('M416,460 V496 H892', [904, 496], '3@change~') + t.ltag('A local call costs 0', 96, 560, '4@nothing') + t.ltag('Make your mistakes here', 356, 560, '5@mistakes');
    return { s: s };
  };
  function part2(h, q) { return k.part(h, t.KP(q)); }

  S[4] = function () {
    var s = '', X = 96, W = 380, Z = 520, V = 660, R = [['1', 'Version of Ollama', '2@version'], ['2', 'List of the models', '3@list'], ['3', 'The list from the server', '5@server'], ['4', 'After a call', '1@checks+600~']];
    s += t.paper(X, 110, W, 280, 'Four checks', 0, NAVY) + R.map(function (q, i) { var y = 204 + i * 50; return part2('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 31) + '" width="' + (W - 24) + '" height="44" rx="8"/>' + k.text(X + 26, y, q[0], { c: 'k' }) + k.text(X + 58, y, q[1]), i === 3 ? '1@checks+600~' : { on: 1, wait: L(1, '@checks') + i * 150, now: [q[2]] }); }).join('') + [['2@version+900~', 204], ['3@mac~', 254], ['5@network~', 304]].map(function (q) { return part2(k.tick(X + W - 34, q[1] - 8), q[0]); }).join('');
    s += t.code(Z, 110, V, 'Terminal', [['$ ollama --version', '2@ask'], ['0.40 or newer', '2@version+500~'], ['$ ollama ls', '3@list'], ['qwen3.5:4b', '3@models+300 4@name#2'], ['nomic-embed-text', '3@models+500~'], ['$ curl -s http://localhost:11434/v1/models', '5@server']], 0);
    s += t.mono(X + 20, 466, 'model=' + tok.s('"qwen3.5:4b"'), '4@code') + t.path('M380,458 H498 V318 H514', [526, 318], '4@match~') + t.tag('Exactly the same', 206, 512, '4@exactly');
    s += t.box(Z, 458, 300, 66, '6@refused', 'fill:#F6E9E4;stroke:#A06353') + t.txt(Z + 150, 499, 'Connection refused', '6@refused~', { a: 'middle', s: t.bold });
    s += t.a(Z + 308, 491, Z + 356, 491, '6@app~') + t.ltag('The app does not run', Z + 366, 491, '6@app') + t.ltag('Open Ollama, and try again', Z + 332, 566, '7@open');
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 96, W = 1088, u = 5.6;
    s += t.code(X, 104, W, 'Terminal', [['$ ollama ps', '0 1@check'], ['NAME          PROCESSOR', '2@show~'], ['qwen3.5:4b    100% GPU', '2@model 3@percent']], 0);
    s += t.txt(X, 366, 'Fits', '3@graphics~', B) + t.bar(X + 180, 340, 100 * u, 40, 'Graphics processor 100%', '3@graphics~', '#A9C3AE') + t.ok(X + 180 + 100 * u + 34, 360, '3@percent~');
    s += t.txt(X, 424, 'Does not fit', '4@normal~', B) + t.bar(X + 180, 398, 60 * u, 40, 'Graphics processor', '4@normal~') + t.bar(X + 184 + 60 * u, 398, 40 * u - 4, 40, 'Normal one', '4@normal~', '#E0B5A7') + t.tag('Slow', X + 180 + 100 * u + 56, 418, '4@slow');
    s += t.txt(X, 512, 'First call', '5@first~', B) + t.bar(X + 180, 486, 330, 40, 'Loads into memory', '5@loads', '#E3DCCD') + t.bar(X + 514, 486, 130, 40, 'Answer', '5@first~');
    s += t.txt(X, 570, 'Next call', '5@memory~', B) + t.bar(X + 180, 544, 130, 40, 'Answer', '5@memory~') + t.note(X + 330, 571, 'Example lengths', '5@memory~');
    s += t.tag('Check the server first', 1010, 566, '6@server');
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 96, W = 380, Z = 806, V = 378;
    s += t.paper(X, 110, W, 256, 'Your list of messages', '0 2@messages');
    s += t.box(X + 18, 184, W - 36, 74, '2@messages+300~ 3@system', 'fill:#F0EDE6') + t.txt(X + 34, 214, 'system: the rules', '2@messages+300~', B) + t.txt(X + 34, 245, 'Answer in two sentences.', '3@rules~');
    s += t.box(X + 18, 274, W - 36, 74, '2@messages+500~ 3@user', 'fill:' + BLUE) + t.txt(X + 34, 304, 'user: your question', '2@messages+500~', B) + t.txt(X + 34, 335, 'What is a late fee?', '3@question~');
    s += t.a(488, 230, 548, 230, '2@sends~') + t.net(642, 230, .84, 'm6', '0 1@call', 'Model') + t.a(734, 230, 794, 230, '4@back~', GREEN);
    s += t.paper(Z, 110, V, 156, 'The reply', '4@things 5@text', GREEN) + t.lines(Z + 28, 200, [300, 280, 150], '5@text~', '#8793AC');
    s += t.paper(Z, 290, V, 180, 'The two counts', '6@pair~ 6@numbers', NAVY) + t.ltag('What comes back?', Z, 230, '2@sends~ >4') + t.row(Z, 390, V, 'Tokens read', '31', '6@read') + t.row(Z, 440, V, 'Tokens written', '58', '6@wrote') + t.note(Z + V, 500, 'Example numbers', '6@read~', 'end');
    var w = k.words(X, 446, ['What', 'is', 'a', 'late', 'fee', '?'], { gap: 8, pad: 12 });
    s += t.txt(X, 420, 'Tokens', '7@token~', B) + w.map(function (q, i) { return k.part(q.s, { on: 7, now: ['7@token'], wait: L(7, '@token') + i * 100 }); }).join('') + t.ltag('A paid service bills each token', X, 560, '7@bills');
    return { s: s, go: { 4: function (m) { if (m) k.pulse('m6', m, [0]); } } };
  };

  S[7] = function () {
    var s = t.net(500, 400, 1.15, 'm7', '0 2@model >5', 'The course model'), X = 290, u = 1;
    s += t.txt(96, 172, 'It thinks first', '0 2@thinks', B) + t.bar(X, 140, 640, 54, 'Working notes', '3@notes', '#E3DCCD') + t.bar(X + 646, 140, 130, 54, 'Answer', '4@answer~');
    s += t.path('M' + X + ',216 V232 H' + (X + 776) + ' V216', null, '3@count~') + t.tag('All of this counts as output tokens', X + 388, 254, '3@output') + t.tag('Many seconds', 1096, 254, '4@many');
    s += t.paper(96, 306, 560, 104, '', '5@line', '#8793AC') + t.mono(124, 372, 'reasoning_effort=' + tok.s('"none"'), '5@line~') + t.tag('Notes off', 750, 366, '5@off');
    s += t.txt(96, 476, 'It answers directly', '5@directly~', B) + t.bar(336, 444, 130, 54, 'Answer', '5@directly~', '#A9C3AE') + t.note(486, 477, 'Example lengths', '5@directly~');
    s += t.paper(850, 316, 334, 180, 'The two counts', '6@read~ 6@counts', NAVY) + t.row(850, 416, 334, 'Tokens read', '', '6@read~') + t.row(850, 466, 334, 'Tokens written', '', '6@read~');
    s += t.a(930, 502, 930, 542, '7@wait~') + t.tag('Your wait', 930, 566, '7@wait') + t.a(1100, 502, 1100, 542, '7@bill~') + t.tag('Your bill', 1100, 566, '7@bill');
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 96, W = 400, Z = 790, V = 394, M = [['system', 'the rules', '8@rules'], ['user', 'What is a late fee?', '8@question'], ['assistant', 'the first answer', '8@answer'], ['user', 'Make it shorter.', '8@request']];
    s += t.box(X, 108, W, 176, '0 1') + t.txt(X + 20, 142, 'First call', 0, B) + t.msg(X + 130, 156, ['What is a late fee?'], '1@late~', { fill: BLUE }) + t.box(X + 20, 218, 250, 48, '1@answer~', 'fill:#E1ECE2') + t.lines(X + 38, 234, [210, 150], '1@answer~', '#8AA791');
    s += t.box(X, 314, W, 176, '2@words 6@fresh') + t.txt(X + 20, 348, 'Second call', '2@words~', B) + t.msg(X + 160, 362, ['Make it shorter.'], '2@shorter', { fill: BLUE });
    s += t.dash(X + 20, 424, 250, 48, '4@what >5') + t.txt(X + 145, 456, '?', '4@what >5', { a: 'middle', s: t.bold }) + t.msg(X + 20, 424, ['Shorter than what?'], '5@asks');
    s += t.a(504, 196, 552, 196, '1@model~') + t.a(504, 402, 552, 402, '2@send~') + t.net(652, 300, 1, 'm8', '0 6@model', 'Model') + t.tag('Keeps nothing', 652, 476, '6@nothing');
    s += t.paper(Z, 108, V, 384, 'The whole chat', '7@chat', NAVY) + M.map(function (q, i) { var y = 184 + i * 74; return t.box(Z + 18, y, V - 36, 62, q[2], 'fill:' + (q[0] === 'user' ? BLUE : q[0] === 'system' ? '#F0EDE6' : '#E1ECE2')) + t.txt(Z + 32, y + 39, q[0], q[2] + '~', B) + t.txt(Z + 154, y + 39, q[1], q[2] + '~'); }).join('');
    s += t.a(782, 300, 748, 300, '8@sends~') + t.ltag('Your script sends all of it, each time', 760, 556, '7@again');
    return { s: s, go: { 5: function (m) { if (m) k.pulse('m8', m, [0]); } } };
  };

  // the helpline: you at the left, the office with the desk at the right
  S[9] = function () {
    var s = '', G = { x: 900, y: 392, f: 1.55 }, p = t.at(G, 22, -16);
    s += t.room(G, 0, { tone: 'blue' }) + t.tag('Helpline', 900, 606, '1@helpline');
    s += t.man(YOU, 170, 440, 1.6, '0 2@you 4@you', { pose: 'phone' }, 'You');
    s += t.who(G, 26, 10, t.MAN, '3@man >5@another', { flip: 1, pose: 'phone' }) + t.who(G, 26, 10, t.WOM, '5@another+700 6@she', { flip: 1, pose: 'phone' }) + k.solid(k.draw('PhoneDesk', p[0], p[1], G.f, { off: 1 }), t.KP(0));
    s += t.txt(280, 146, 'One day', '2@call~', B) + t.msg(280, 162, ['The late fee on my bill?'], '2@ask', { fill: BLUE }) + t.msg(330, 222, ['He explains the fee.'], '3@explains', { fill: '#E1ECE2' });
    s += t.txt(280, 326, 'The next day', '4@next~', B) + t.msg(280, 342, ['Can I still avoid it?'], '4@avoid', { fill: BLUE }) + t.msg(330, 402, ['Avoid what?'], '5@avoid');
    s += t.msg(280, 470, ['The bill, the fee, his answer,', 'and my new question'], '6@story 7@story', { fill: BLUE });
    s += t.ptag('The model', 1104, 150, [962, 276], '7@model') + t.tag('The list of messages', 420, 590, '7@list');
    return { s: s };
  };
})();

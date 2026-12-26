/* Steps 10 to 18 */
(function () {
  var k = KIT, S = k.S, t = k.t3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, w = k.work, d = k.d3, KP = w.KP, C = k.tokd;

  // step 10: the usage of each call, in the code and in the log (real output of w03/usage_log.py first)
  S[10] = function () {
    var s = '', X = 96, W = 1088, G = [['2797', '0', '36'], ['2848', '6', '24'], ['2886', '10', '23'], ['2923', '12', '23']], y = function (i) { return 406 + i * 37; };
    s += w.ide(X, 110, W, 180, 'shop_chat.py', { on: 0, now: ['3@program'] }, 'Python') + w.src(X + 12, 186, W - 24, 1, 'reply = client.messages.' + C.f('create') + '(' + C.n('**call') + ')', { on: 0, now: ['2@answer'] });
    s += w.src(X + 12, 222, W - 24, 2, 'u = reply.usage', { on: 3, now: ['3@lines'], wait: '@adds' }, 'add') + w.src(X + 12, 258, W - 24, 3, C.f('print') + '(' + C.s('"new"') + ', u.input_tokens, ' + C.s('"cached"') + ', u.cache_read_input_tokens)', { on: 3, now: ['3@lines'], wait: '@adds+250' }, 'add');
    s += d.duo(X, 306, 620, 'The same start in each call', 'Does her cache work?', { on: 1, off: 3, now: ['1@same'], wait: '@same' }, NAVY, 0, { on: 1, off: 3, wait: '@work' });
    s += w.term(X, 306, 620, 246, 'Terminal', { on: 3, now: ['4@log'], wait: '@log' }) + w.cmd(X + 12, 370, 596, '$ uv run python shop_chat.py', { on: 3, now: [], wait: '@log' });
    s += G.map(function (g, i) { return w.cmd(X + 12, y(i) + 2, 596, 'new ' + g[0] + '   cached ' + g[1], { on: 4, now: ['5@zero'], wait: L(4, '@questions', 0) + i * 330 }, 1); }).join('');
    s += d.duo(740, 306, 444, 'input_tokens', 'Read new, at the full price', { on: 2, now: ['2@usage', '6@new'], wait: '@usage' }, t.IN) + d.duo(740, 424, 444, 'cache_read_input_tokens', 'Taken from the cache', { on: 2, now: ['2@numbers', '5@cache'], wait: '@numbers' }, '#5E9698');
    s += w.tag('The cache does not work', 962, 566, { on: 6, now: ['6@full'], wait: '@full' }) + w.note(X, 582, 'Real run of a small model on our computer', { on: 4, wait: '@questions' });
    return { s: s };
  };

  // step 11: the time in the first line
  S[11] = function () {
    var s = '', X = 96, W = 560, R = 680, RW = 504, y = function (i) { return 188 + i * 40; }, N = ['', C.s('"You are the support chat …"'), C.s('"Rule 1: …"'), C.s('"Rule 2: …"')], P = ['You are the support chat …', 'Rule 1: …', 'Rule 2: …', 'The chat until now'], py = function (i) { return 426 + i * 37; };
    s += w.ide(X, 110, W, 226, 'prompt.py', { on: 1, now: ['1@file'], wait: '@opens' }, 'Python') + w.src(X + 12, y(0), W - 24, 1, C.k('f') + C.s('"Time: ') + '{now}' + C.s('"'), { on: 1, now: ['2@first', '3@mistake'], wait: '@file' }, 'bad') + [1, 2, 3].map(function (i) { return w.src(X + 12, y(i), W - 24, i + 1, N[i], { on: 1, now: [], wait: L(1, '@file', 0) + i * 120 }); }).join('');
    s += part('<rect class="sheet" x="' + X + '" y="356" width="' + W + '" height="248" rx="12"/>' + text(X + 24, 394, 'What the server gets', B), KP({ on: 2, wait: '@time' })) + part(text(X + 24, py(0) + 8, 'Time: 10:41:07', { s: bold }), KP({ on: 2, off: '2@different', wait: '@time' })) + part(text(X + 24, py(0) + 8, 'Time: 10:41:52', { s: bold + ';fill:' + BAD }), KP({ on: 2, wait: '@different' }));
    s += P.map(function (q, i) { return part(text(X + 24, py(i + 1) + 8, q), KP({ on: 2, off: '3@below', wait: L(2, '@time', 0) + i * 100 })) + part(text(X + 24, py(i + 1) + 8, q, { s: 'fill:' + BAD }) + k.xmark(X + W - 34, py(i + 1)), KP({ on: 3, wait: L(3, '@below', 0) + i * 180 })); }).join('');
    s += w.tag('Why does the cache not work?', 640, 420, { on: 1, off: 2, now: ['1@why'], wait: '@why' });
    s += part(k.paper(R, 110, RW, 340, 'Our test with the time at the top', '#C07F6E'), KP({ on: 4, wait: '@time' })) + [0, 1, 2, 3, 4].map(function (i) { var yy = 210 + i * 50; return part('<rect class="hl" x="' + (R + 12) + '" y="' + (yy - 23) + '" width="' + (RW - 24) + '" height="46" rx="8"/>' + text(R + 26, yy + 8, 'Call ' + (i + 1)) + t.bar(R + 110, yy, 236, 1, NAVY, 26, 0), KP({ on: 5, now: ['5@all'], wait: L(5, '@each', 0) + i * 200 })) + part(text(R + RW - 26, yy + 8, 'about 5 s', { a: 'end', s: 'fill:' + BAD }), KP({ on: 5, wait: L(5, '@five#2', 200) + i * 120 })); }).join('');
    s += w.txt(R, 492, 'Each call read all 3,950 tokens again', { on: 5, wait: '@tokens' }) + w.tag('Exactly the same start, letter by letter', R + RW / 2, 546, { on: 6, now: ['6@same'], wait: '@exactly' }) + w.note(R + RW, 610, 'Real run on our computer', { on: 5, wait: '@tokens' }, 'end');
    return { s: s };
  };

  // step 13: the money
  S[13] = function () {
    var s = '', X = 330;
    s += part(k.paper(96, 106, 1094, 240, 'One chat with 20 questions', '#5B7195'), { on: 1, cls: 'keep', wait: '@price' });
    s += part(k.hi(108, 208, 1070) + text(122, 216.2, 'Input: 140,000') + t.bar(X, 208, 616, 1, t.IN, 28, 0) + text(1160, 216.2, '28 cents', { a: 'end', s: bold }), { on: 2, now: ['2@reads', '6@most'], cls: 'keep', wait: '@reads' }) + part(k.hi(108, 260, 1070) + text(122, 268.2, 'Output: 6,000') + t.bar(X, 260, 132, 1, t.AC, 28, 0) + text(1160, 268.2, '6 cents', { a: 'end', s: bold }), { on: 2, now: ['2@writes'], cls: 'keep', wait: '@writes' });
    s += part('<path class="rule" d="M' + 122 + ',290 H1160"/>' + text(122, 324, 'Together', B) + text(1160, 324, '34 cents', { a: 'end', s: bold }), { on: 3, cls: 'keep', wait: '@thirty' });
    s += part('<rect class="hl" x="90" y="386" width="1106" height="60" rx="10"/>' + text(96, 424, '1 question', B) + '<rect x="' + X + '" y="406" width="11" height="22" rx="3" fill="' + NAVY + '"/>' + text(X + 24, 424, 'about half a cent'), { on: 4, now: ['4@one'], cls: 'keep', wait: '@one' });
    s += part('<rect class="hl" x="90" y="446" width="1106" height="60" rx="10"/>' + text(96, 484, '20 questions', B) + '<rect x="' + X + '" y="466" width="660" height="22" rx="5" fill="' + NAVY + '"/>' + text(X + 674, 484, '34 cents'), { on: 5, now: ['5@twenty'], cls: 'keep', wait: '@twenty' });
    s += part(label(0, 562, '20 times more questions', null, { left: 96 }), { on: 5, now: ['5@more'], wait: '@more' }) + part(label(0, 562, '60 times more money', null, { left: 424 }), { on: 5, now: ['5@sixty'], wait: '@sixty' }) + part(label(0, 562, 'It read this text before', null, { left: 716 }), { on: 6, now: ['6@before'], wait: '@before' });
    return { s: s };
  };

  // step 14: the prices of the cache
  S[14] = function () {
    var s = '', X = 330, R = [['Normal input', 2, '$2.00', t.IN, 2, '@normal'], ['Write', 2.5, '$2.50', '#C07F6E', 2, '@fifty'], ['Read', .1, '$0.10', '#5E9698', 3, '@ten']];
    s += part(k.paper(96, 106, 1094, 238, 'Price of one million input tokens: Claude Sonnet 5.5', '#5B7195'), { on: 1, cls: 'keep', wait: '@price' }) + R.map(function (r, i) { var y = 206 + i * 50; return part(k.hi(108, y, 1070) + text(122, y + 8.2, r[0]) + t.bar(X, y, r[1] * 256, 1, r[3], 26, 0) + text(1160, y + 8.2, r[2], { a: 'end', s: bold }), { on: r[4], now: [r[4] + r[5]], cls: 'keep', wait: r[5] }); }).join('');
    s += part(text(96, 400, 'One chat with 20 questions', B), { on: 4, cls: 'keep', wait: '@input' }) + part(text(122, 448, 'No cache') + t.bar(X, 440, 504, 1, t.IN, 28, 0) + t.bar(X + 506, 440, 108, 1, t.AC, 28, 0) + text(X + 630, 448, '34 cents', { s: bold }), { on: 4, cls: 'keep', wait: '@falls' }) + part('<rect class="hl" x="90" y="470" width="1106" height="56" rx="10"/>' + text(122, 506, 'With the cache') + t.bar(X, 498, 81, 1, t.IN, 28, 0), { on: 4, now: ['4@less', '5@ten'], cls: 'keep', wait: '@less' }) + part(t.bar(X + 83, 498, 108, 1, t.AC, 28, 0) + text(X + 207, 506, '10 cents', { s: bold }), { on: 5, cls: 'keep', wait: '@answers' });
    s += part([['Input', t.IN], ['Output', t.AC]].map(function (q, i) { var x = 960 + i * 116; return '<rect x="' + x + '" y="380" width="22" height="22" rx="5" fill="' + q[1] + '"/>' + text(x + 30, 399.2, q[0], { c: 'k' }); }).join(''), { on: 4, cls: 'keep', wait: '@input' });
    s += part(label(0, 578, 'Input: 28 cents, then less than 5', null, { left: 96 }), { on: 4, now: ['4@five'], wait: '@five' }) + part(label(0, 578, 'About one third of the price', null, { left: 520 }), { on: 5, now: ['5@thirty'], wait: '@thirty' });
    return { s: s };
  };

  // step 15: the wait
  S[15] = function () {
    var s = '', X = 360, z = 150;
    s += part(k.paper(96, 106, 1094, 218, 'Time of two calls', '#5B7195'), { on: 1, cls: 'keep', wait: '@wait' }) + part(k.hi(108, 214, 1070) + text(122, 222.2, 'Read 3,996 tokens') + t.bar(X, 214, 4.6 * z, 1, t.IN, 28, 0) + text(X + 4.6 * z + 16, 222.2, '4.6 s', { s: bold }), { on: 2, now: ['2@read'], cls: 'keep', wait: '@read' }) + part(k.hi(108, 274, 1070) + text(122, 282.2, 'Write 249 tokens') + t.bar(X, 274, 3.5 * z, 1, t.AC, 28, 0) + text(X + 3.5 * z + 16, 282.2, '3.5 s', { s: bold }), { on: 3, now: ['3@write'], cls: 'keep', wait: '@write' });
    s += part('<rect x="96" y="366" width="34" height="34" rx="6" fill="' + t.AC + '"/>' + text(146, 391.2, '1 token written'), { on: 4, cls: 'keep', wait: '@one' }) + part(text(344, 391.2, '=', B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return '<rect x="' + (384 + i * 42) + '" y="366" width="34" height="34" rx="6" fill="' + t.IN + '"/>'; }).join('') + text(900, 391.2, '12 tokens read'), { on: 4, cls: 'keep', wait: '@twelve' });
    s += part('<rect class="hl" x="90" y="432" width="1106" height="74" rx="14"/><rect class="sheet" x="96" y="438" width="1094" height="62" rx="10"/>' + text(122, 477.2, 'The answer: 40', { s: bold }), { on: 5, now: ['5@think'], cls: 'keep', wait: '@think' }) + part('<rect x="' + X + '" y="455" width="580" height="28" rx="5" fill="#D9CDE4"/><rect x="' + (X + 582) + '" y="455" width="8" height="28" rx="2" fill="' + t.AC + '"/>' + text(X + 606, 477.2, '232 hidden + 2', { s: bold }), { on: 5, cls: 'keep', wait: '@hidden' });
    s += part(label(0, 562, 'Ask for two sentences', null, { left: 96 }), { on: 6, now: ['6@short', '6@two'], wait: '@short' }) + part(t.small(1190, 626, 'Real runs of a small model on our computer', 'end'), { on: 2, cls: 'keep', wait: '@read' });
    return { s: s };
  };

  // step 16: the choice
  S[16] = function () {
    var s = d.when([['Do many calls start the same?', 'With the same long text', 'Yes', 'Prompt cache', 'Lives 5 minutes after each use', 1, 2, '@same', '@cache', '@five', 'Then ask'], ['Does nobody wait?', 'For example at night', 'Yes', 'Batch', 'Half the price, up to a day', 3, 4, '@night', '@batch', '@half', 'Then ask'], ['Is the work easy?', 'For example a label', 'Yes', 'Small model', 'Can cost 20 times less', 5, 6, '@label', '@small', '@twenty']]);
    s += w.tag('Short prompts and few chats: change nothing', 640, 548, { on: 7, now: ['7@nothing'], wait: '@short' });
    return { s: s };
  };

  // step 17: dos and don'ts
  S[17] = function () {
    return { s: d.dos([['Log the usage of each call', 'The invoice comes too late', 1, '@usage', '@invoice'], ['Put the fixed text first', 'The cache needs the same start', 2, '@text', '@first'], ['Ask for a short answer', 'Written tokens cost more', 3, '@short', '@written'], ['Look at the price of a full chat', 'Not of one question', 4, '@price', '@question']],
      [['Put a time or a name in line one', 'Then nothing below it can stay', 5, '@time', '@line'], ['Change old messages', 'The text after it is read new', 6, '@change', '@after'], ['Trust a cache with no number', 'It fails with no error', 7, '@trust', '@fails']]) };
  };

  // step 18: the way of one call, and your turn
  S[18] = function () {
    var s = '', X = 96, W = 1088;
    s += w.block(X, 118, 236, 84, 'The same start', d.CLI[0], d.CLI[1], { on: 0, now: ['1@same'] }) + w.block(X, 214, 236, 54, 'New text', d.LOC[0], d.LOC[1], { on: 0, now: ['2@new'] });
    s += w.ar('M344,160 H408', [420, 160], { on: 1, now: ['1@cache'], wait: '@comes' }, NAVY) + w.block(424, 128, 184, 64, 'Prompt cache', d.GIT[0], d.GIT[1], { on: 1, now: ['1@cache'], wait: '@comes' }) + w.ar('M620,160 C668,160 668,196 696,200', [708, 201], { on: 1, wait: '@cache' }, NAVY, { a: 8 }) + w.ar('M344,241 C500,241 560,232 696,222', [708, 221], { on: 2, now: [], wait: '@reads' }, GREEN, { a: -5 });
    s += t.model(782, 206, .66, 'm18', { on: 0, now: ['2@model'] }) + w.ar('M856,206 H898', [910, 206], { on: 2, wait: '@writes' }, NAVY) + w.block(914, 118, 270, 64, 'Answer', d.LOC[0], d.LOC[1], { on: 2, now: ['2@answer'], wait: '@writes' }) + w.block(914, 214, 270, 64, 'Usage, in your log', d.WARM[0], d.WARM[1], { on: 3, now: ['3@usage'], wait: '@usage' });
    s += part('<rect class="sheet" x="' + X + '" y="342" width="' + W + '" height="228" rx="14"/>' + text(X + 28, 384, 'Your turn: the first line of your prompt', B), KP({ on: 4, wait: 0 }));
    s += [['Open your program, and read the first line', 4, '@open'], ['A date or a name changes there? Move it to the end', 5, '@date'], ['Ask two questions, and look at the number', 6, '@ask']].map(function (q, i) { return d.num(X + 44, 428 + i * 46, i + 1, { on: q[1], now: [q[1]], wait: q[2] }) + w.txt(X + 74, 436 + i * 46, q[0], { on: q[1], wait: q[2] }); }).join('');
    s += part(text(840, 470, 'cached') + t.bar(930, 462, 12, 1, '#A9CAC6', 28, 0) + text(956, 470, '0', { s: bold }), KP({ on: 6, off: '6@goes', wait: '@number' })) + part(text(840, 470, 'cached') + t.bar(930, 462, 190, 1, '#5E9698', 28, 0) + k.tick(1146, 462), KP({ on: 6, wait: '@goes' }));
    return { s: s, go: { 2: function (mv) { k.pulse('m18', mv, [L(2, '@model', 0)]); } } };
  };
})();

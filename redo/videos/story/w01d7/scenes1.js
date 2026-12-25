/* Steps 1 to 10: the bot goes live, four messages, the bill, the wait, the trace. */
(function () {
  var k = KIT, S = k.S, t = k.z, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok;
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90';

  S[1] = function () {
    var C = k.chatPlace({ name: 'Max', app: 'Question bot', x: 262, y: 108, w: 420, h: 480 }), s = C.who(A(['1@max'])) + C.win(A()), i;
    s += t.tag('Bill-payment company', 930, 130, N(1, '@company')) + C.q(182, ['When is my payment late?'], O(1, '@bot')) + C.a(250, ['After 6 p.m. on the due day.'], O(2, '@worked'));
    s += t.card(752, 186, 356, ['The demo', 'Every answer was good'], A(['2@demo']), GREEN) + t.badge(1082, 218, 1, O(2, '@every'));
    s += t.card(752, 306, 356, ['First week', 'Real customers'], A(['3@first']), NAVY);
    for (i = 0; i < 9; i++) s += k.solid(k.draw('Figure', 786 + (i % 9) * 46, 500 + (i % 2) * 10, .82, [k.CAST.Nina, k.CAST.Tom, k.CAST.Grace, k.CAST.Leo, k.CAST.Emma, k.CAST.Sam, k.CAST.Alice, k.CAST.Daniel, k.CAST.Rosa][i]), O(3, L(3, '@customers') + i * 80), '');
    s += t.tag('100,000 questions a day', 966, 570, N(4, '@hundred')) + t.note(276, 622, 'Example company and replies', O(1, '@company'));
    return { s: s };
  };

  S[2] = function () {
    var s = t.win(96, 108, 660, 500, 'Messages to the team', 'chat', A(['1@messages'])), y = [174, 280, 386, 492];
    [['Finance', 'The bill is too big.', 2, '@finance', '@bill', NAVY], ['Max', 'The bot is slow.', 3, '@max', '@slow', '#6484B4'], ['Support', 'One wrong answer. Nobody can see why.', 4, '@support', '@answer', TEAL], ['Security engineer', 'A document can give the bot orders.', 5, '@security', '@orders', RED]].forEach(function (q, i) {
      s += t.sheet(120, y[i], 612, 90, N(q[2], q[3])) + t.line('M120,' + (y[i] + 14) + ' v62', O(q[2], q[3]), q[5], 0, 5) + t.b(146, y[i] + 38, q[0], O(q[2], q[3])) + t.txt(146, y[i] + 72, q[1], O(q[2], L(q[2], q[3]) + 200));
    });
    s += t.net(980, 280, 1.1, 'n2', A(['6@model']), 'Model') + ['M856,170 H1104 V404 H856 Z'].map(function (d) { return t.line('M846,150 H1114 a14,14 0 0 1 14,14 V426 a14,14 0 0 1 -14,14 H846 a14,14 0 0 1 -14,-14 V164 a14,14 0 0 1 14,-14 Z', O(6, '@around'), NAVY, 1); }).join('');
    s += t.tag('What must stand around it?', 980, 500, N(6, '@stand', [7]));
    return { s: s };
  };

  S[3] = function () {
    var s = t.person('Max', 146, 470, 1.35, A(['2@max']), { pose: 'phone' }) + t.msg(230, 176, ['When is my', 'payment late?'], N(2, '@question'), { fill: '#DCE5F4' });
    s += t.box(270, 330, 190, 'Bot', 'chat', A(['2@bot'])) + t.net(1020, 356, 1.05, 'n3', A(['2@model']), 'Model') + t.h(196, 262, 360, O(2, '@asks'));
    s += t.b(500, 176, 'To the model', O(2, '@sends')) + t.bar(500, 192, 400, 50, NAVY, O(2, '@two'), '2,000 tokens') + t.h(480, 900, 330, O(2, '@sends'));
    s += t.b(500, 484, 'The answer', O(4, '@answer')) + t.bar(500, 500, 60, 50, GREEN, O(4, '@three')) + t.b(576, 533, '300 tokens', O(4, '@three')) + t.h(900, 480, 390, O(4, '@answer'), GREEN);
    s += k.words(500, 280, ['When', 'is', 'my', 'payment', 'late', '?'], { gap: 7, pad: 12 }).map(function (w, i) { return k.part(w.s, i ? O(3, L(3, '@small') + i * 90) : O(3, '@small')); }).join('');
    s += t.tag('The provider bills each token', 676, 614, N(3, '@bills'));
    return { s: s };
  };

  S[4] = function () {
    var s = t.paper(96, 108, 520, 206, 'One call', NAVY, A(['1@call'])) + t.row(96, 208, 520, '2,000 tokens in, $2 a million', '$0.004', A()) + t.row(96, 254, 520, '300 tokens out, $10 a million', '$0.003', A()) + t.line('M120,268 H592', A()) + t.row(96, 300, 520, 'Together', '$0.007', N(1, '@less'));
    s += t.v(356, 326, 374, A()) + t.paper(96, 386, 520, 158, 'One day', RED, A(['2@calls'])) + t.row(96, 484, 520, '100,000 calls x $0.007', '', O(2, '@hundred')) + t.row(96, 526, 520, 'Together', '$700', N(2, '@seven'), { s: 'font-weight:650;fill:#8E4636' });
    s += t.b(684, 136, 'Price of one token', A()) + t.bar(684, 158, 60, 40, SAGE, A()) + t.txt(758, 186, 'Input: 1', A()) + t.bar(684, 208, 300, 40, NAVY, A(['4@five']), 'Output: 5') + t.tag('Short answers save money', 846, 292, N(4, '@short'));
    s += t.b(684, 384, 'The same call', A()) + t.bar(684, 404, 500, 40, BLUE, A(), 'Model of this example: 20', '#1F2A44') + t.bar(684, 454, 25, 40, SAGE, N(5, '@twenty')) + t.txt(724, 482, 'Cheapest model: 1', O(5, '@twenty')) + t.tag('Test it: is it good enough?', 846, 538, N(6, '@test'));
    s += t.note(96, 624, 'List prices of Claude Sonnet 5.5 and Haiku 5.5, October 2026', A());
    return { s: s };
  };

  S[5] = function () {
    var s = '', row = function (y, n, q, o, on2) { return t.b(96, y - 16, n, o) + t.bar(96, y, 330, 60, BLUE, o, 'Instructions', '#1F2A44') + t.bar(432, y, 330, 60, '#B3C2D9', o, 'Tool descriptions', '#1F2A44') + t.bar(768, y, 330, 60, '#EFE3D8', o, q, '#1F2A44'); };
    s += row(150, 'First prompt', 'When is it late?', A()) + row(276, 'Next prompt', 'Where can I pay?', A());
    s += t.line('M96,228 H762 M96,222 v12 M762,222 v12', O(2, '@same'), GREEN, 0, 3) + t.tag('Exactly the same start', 429, 372, N(2, '@same')) + t.tag('Earlier work, used again', 429, 424, N(2, '@earlier'));
    s += t.tag('Costs less', 429, 476, N(3, '@less')) + t.b(96, 534, 'The order of a prompt', A()) + t.bar(96, 552, 666, 56, '#EEF0F4', A()) + t.bar(768, 552, 330, 56, '#EEF0F4', A()) + t.bar(96, 552, 666, 56, NAVY, N(4, '@fixed'), 'Fixed text first') + t.bar(768, 552, 330, 56, '#E6D3C4', O(4, '@question'), 'The question last', '#1F2A44');
    return { s: s };
  };

  // time line: 1 second is 122 units
  S[6] = function () {
    var X = 260, u = 126, s = t.person('Max', 150, 330, 1.35, A(['1@max']), { pose: 'phone' });
    s += t.line('M' + X + ',440 H' + (X + 7 * u), A(), '#8793AC') + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return t.line('M' + (X + i * u) + ',434 v12', A(), '#8793AC') + t.note(X + i * u, 472, i + ' s', A(), 'middle'); }).join('');
    s += t.b(X, 146, 'His wait', A()) + t.bar(X, 230, 7 * u, 70, '#EEF0F4', A()) + t.bar(X, 230, .5 * u, 70, RED, N(3, '@reads')) + t.bar(X + .5 * u, 230, 6 * u, 70, BLUE, O(4, '@writes'), '300 tokens, one after the other', '#1F2A44');
    s += t.ltag('Reads the prompt', X, 186, N(3, '@prompt')) + t.ltag('Writes the answer', X + 300, 186, N(4, '@answer')) + t.b(X + .5 * u + 8, 336, 'First token: 0.5 s', O(6, '@first')) + t.txt(X + 330, 336, '50 tokens a second', O(6, '@fifty'));
    s += t.tag('6.5 seconds', X + 6.5 * u, 336, N(7, '@six')) + t.bar(X, 366, .5 * u, 50, RED, O(8, '@answer')) + t.bar(X + .5 * u, 366, 3 * u, 50, SAGE, O(8, '@half'), '150 tokens', '#1F2A44') + t.ltag('3.5 seconds', X + 3.5 * u + 16, 391, N(8, '@three'));
    s += t.note(X, 560, 'Made-up numbers for the example', A());
    return { s: s, dy: 30 };
  };

  S[7] = function () {
    var W = ['A', 'payment', 'is', 'late', 'after', '6 p.m.', 'on the', 'due day.'], pos = [[0, 0], [24, 0], [128, 0], [0, 1], [54, 1], [0, 2], [78, 2], [0, 3]], s = '';
    s += t.phone(150, 150, 270, 320, A()) + t.phone(500, 150, 270, 320, A(['1@stream', '2@screen'])) + t.tag('Whole answer at the end', 285, 122, A()) + t.tag('Stream', 635, 122, N(1, '@stream'));
    s += W.map(function (w, i) { return t.txt(530 + pos[i][0], 230 + pos[i][1] * 40, w, i < 4 ? O(2, L(2, '@each') + i * 420) : O(3, i * 420)); }).join('');
    s += k.part(k.dots(285, 310), O(1, 0, '3@sooner')) + W.map(function (w, i) { return t.txt(180 + pos[i][0], 230 + pos[i][1] * 40, w, O(3, L(3, '@sooner') + 500)); }).join('');
    s += t.b(150, 520, 'The end comes at the same time', O(3, '@end')) + t.bar(150, 540, 620, 16, '#C3CAD8', O(3, '@end'));
    s += t.person('Max', 860, 440, 1.35, A(['3@max']), { pose: 'phone' }) + t.ltag('Reads at once', 906, 300, N(3, '@read'));
    s += t.card(850, 118, 330, ['Stream', 'The wait feels shorter'], N(4, '@feels', ['5@streaming']), BLUE) + t.card(850, 522, 330, ['Shorter answer', 'The wait is shorter'], N(6, '@shorter'), GREEN);
    return { s: s };
  };

  S[8] = function () {
    var X = 640, W = 544, s = t.person('Max', 150, 380, 1.35, A(['1@max']), { pose: 'phone' }) + t.msg(230, 168, ['When is my payment late?'], A(), { fill: '#DCE5F4' }) + t.msg(230, 236, ['After 9 p.m.'], N(1, '@wrong'), { fill: '#F4E2DD' }) + t.badge(420, 259, 0, O(1, '@wrong'));
    s += t.box(230, 470, 200, 'Support', 'chat', N(2, '@support')) + t.tag('What happened?', 330, 566, N(2, '@happened'));
    s += t.line('M' + (X + 10) + ',110 H' + (X + W - 10) + ' a10,10 0 0 1 10,10 V600 a10,10 0 0 1 -10,10 H' + (X + 10) + ' a-10,10 0 0 1 -10,-10 V120 a10,10 0 0 1 10,-10 Z', O(2, '@nobody', '3@trace'), '#B9C1D0', 1) + t.b(X + W / 2, 366, 'No record', O(2, '@nobody', '3@trace'), 'middle');
    s += t.paper(X, 110, W, 500, 'Trace of one request', TEAL, N(3, '@trace', ['4@record']));
    [['The prompt', 'When is my payment late?', 5, '@prompt'], ['Texts that the search found', 'help page 7', 5, '@texts'], ['Tool call', 'none', 5, '@tool'], ['The reply', 'After 9 p.m.', 6, '@reply'], ['Tokens', '2,140 in, 96 out', 6, '@tokens'], ['Time', '1,830 ms', 6, '@time']].forEach(function (q, i) { s += t.row(X, 214 + i * 62, W, q[0], q[1], N(q[2], q[3])); });
    s += t.note(X, 636, 'Example record', O(5, '@prompt'));
    return { s: s };
  };

  S[9] = function () {
    var s = t.paper(96, 108, 1088, 326, 'The trace file', TEAL, A()), y = [222, 270, 318, 366, 414], w = [['r-81f2', 'question', 'When is my payment late?'], ['r-90c4', 'question', 'Where can I pay?'], ['r-81f2', 'search', 'help page 7, last changed 2019'], ['r-81f2', 'llm', '2,140 tokens in, 96 out'], ['r-81f2', 'reply', 'After 9 p.m.']];
    w.forEach(function (q, i) { var r = i !== 1; s += k.part(k.hi(110, y[i] - 8, 1060) + '', Object.assign({ cls: 'code' }, A(r ? ['1@number'].concat(i === 2 ? ['3@page'] : [], ['2@follow']) : []))) + t.mono(126, y[i], q[0], A()) + t.txt(300, y[i], q[1], A()) + t.txt(470, y[i], q[2], A()); });
    s += t.tag('The same request number', 250, 480, N(1, '@request')) + t.line('M118,200 V424', O(1, '@same'), NAVY, 0, 3);
    s += t.tag('From start to end', 560, 480, N(2, '@start')) + t.tag('The wrong page', 970, 310, N(3, '@wrong')) + t.tag('Or: a tool error', 860, 480, N(3, '@tool'));
    s += t.b(96, 562, 'One line for each call, in a file:', A()) + t.mono(96, 602, '{' + tok.s('"request_id"') + ': ' + tok.s('"r-81f2"') + ', ' + tok.s('"step"') + ': ' + tok.s('"llm"') + ', ' + tok.s('"ms"') + ': ' + tok.n('1830') + '}', { on: 0, now: [] }) + t.note(1184, 636, 'Example lines', A(), 'end');
    return { s: s, dy: -4 };
  };

  S[10] = function () {
    var s = t.paper(96, 150, 480, 350, 'Trace file', TEAL, A(['1@trace', '3@record'])) + t.paper(704, 150, 480, 350, 'Test cases', NAVY, A(['1@second'])), i;
    [['Where can I pay?', 1], ['When is my payment late?', 0], ['Is there a fee?', 1], ['How do I get a refund?', 1]].forEach(function (q, i) { var y = 262 + i * 60; s += t.row(96, y, 480, q[0], '', A(q[1] ? [] : ['2@bad'])) + t.badge(540, y - 8, q[1], A()); });
    s += t.h(590, 690, 314, O(2, '@becomes')) + t.row(704, 262, 480, 'When is my payment late?', '', N(2, '@test')) + t.row(704, 322, 480, 'Right answer:', '6 p.m.', O(2, '@case'));
    s += t.tag('Every request, from the first day', 640, 590, N(3, '@every')) + t.note(96, 536, 'Example questions', A());
    return { s: s };
  };
})();

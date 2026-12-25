/* Steps 1 to 9: the agent of another team, tool or agent, the drill and the plumber, the standard, the card, the task, its states, the job of the plumber. */
(function () {
  var k = KIT, S = k.S, t = k.t, L = t.L, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok, DA = k.CAST.Daniel, BLUE = '#DCE5F4', SAND = '#F0EDE6', P2 = function (h, q) { return k.part(h, t.KP(q)); };

  S[1] = function () {
    var s = '';
    s += t.man(DA, 150, 330, 1.3, '0 1@daniel', { pose: 'phone' }, 'Daniel') + t.msg(230, 128, ['Is there a fee if I', 'pay by debit card?'], '2@fee', { fill: BLUE });
    s += t.box(250, 236, 470, 370, '0 1@team', 'fill:#F6F8FC') + t.txt(274, 274, 'Your program', 0, B) + t.mod(385, 340, 230, 'Coordinator', '1@agents 5@coordinator');
    s += t.mod(560, 516, 230, 'Help agent', '1@agents+300~ 3@help 5@called >4@service') + t.path('M385,378 V516 H430', [442, 516], '3@knows~ >4@service') + t.ltag('Function call', 268, 440, '5@function') + t.no(462, 440, '6@work~');
    s += t.dash(448, 484, 230, 64, '4@service+600~');
    s += t.box(850, 236, 334, 370, '4@team', 'fill:#F6F8FC') + t.txt(874, 274, 'Another team', '4@team~', B) + P2(k.dev('serve', 1017, 350, 1), '4@service~') + t.txt(1017, 420, 'Its own server', '4@server~', { a: 'middle' }) + t.mod(1017, 516, 230, 'Help agent', '4@agent+700 7@agent');
    s += P2('<path d="M508,340 H842" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 6"/>', '7@how~') + t.tag('How?', 785, 300, '7@how 8') + t.tag('Safe?', 785, 382, '7@safe 8');
    return { s: s };
  };

  S[2] = function () {
    var s = '', R = [['Time', 'A second or two', '3@second', 'Can take minutes', '5@minutes'], ['Use', 'You call it: a result', '3@result', 'It can ask you a question', '6@question'], ['State', 'None', '3@later', 'It keeps its state', '6@state'], ['Inside', 'A function', '2@function', 'You cannot see it', '7@inside']];
    s += P2('<rect class="sheet" x="96" y="112" width="1088" height="510" rx="12"/><path class="rule" d="M96,208 H1184 M620,112 V622"/>', 0);
    s += t.box(216, 128, 380, 64, '1@connect 2@tool', 'fill:#EAF1E8') + P2(k.icon('code', 250, 160, 1.2), '1@connect~') + t.txt(280, 168, 'A tool over MCP', '1@tools~', B);
    s += t.box(644, 128, 516, 64, '4@something 5@agent', 'fill:' + BLUE) + P2(k.icon('model', 678, 160, 1.2), '4@something~') + t.txt(708, 168, 'The agent of another team', '4@something~', B);
    s += R.map(function (q, i) { var y = 260 + i * 100; return t.txt(120, y + 8, q[0], q[2] + '~', B) + t.row(216, y + 8, 390, q[1], '', q[2]) + t.row(634, y + 8, 536, q[3], '', q[4]); }).join('');
    return { s: s };
  };

  var G = { x: 440, y: 392, f: 1.72 };
  S[3] = function () {
    var s = t.bath(G, 0), d = t.at(G, -52, -10), h = [d[0] + 76, d[1] - 107];
    s += t.bath(G, '4@days~', { room: 0, pipe: 1 });
    s += t.who(G, -64, -14, DA, '0 1@daniel 2@presses 5@him', { pose: 'hold' }) + t.tag('Daniel', 200, 610, '0 1@daniel');
    s += t.fly('dr3', k.draw('Drill', d[0] + 14, d[1] - 70, 1.25), '2@drill >3@plumber') + P2('<ellipse cx="' + h[0] + '" cy="' + h[1] + '" rx="5" ry="6" fill="#5B4A40"/>', '2@hole');
    s += t.crew(G, 40, 4, '3@plumber 4@work 5@plumber', { flip: 1 }) + t.tag('Plumber', 560, 610, '3@plumber');
    s += t.card(800, 118, 384, ['The drill', 'Press a button: a hole at once'], '2@drill', GREEN) + t.ltag('A tool', 800, 238, '6@tool');
    s += t.card(800, 306, 384, ['The plumber', 'Works for days'], '3@plumber', NAVY) + t.txt(822, 434, 'You do not see each part', '4@see~') + t.txt(822, 470, 'He can ask you a question', '5@question~') + t.ltag('The agent of another team', 800, 516, '6@agent');
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 640;
    s += t.mod(250, 190, 250, 'Your agent', '0 3@one') + t.mod(1010, 190, 250, 'Another agent', '0 3@another');
    s += t.a(384, 178, 872, 178, '3@sends~') + t.a(872, 206, 384, 206, '3@follows~', GREEN) + t.tag('A2A: agent to agent', 628, 126, '1@name 2@agent 5@a2a') + t.tag('Work, to its end', 628, 256, '3@end');
    s += t.txt(96, 346, 'Without it', 0, B) + ['Agent 1', 'Agent 2', 'Agent 3'].map(function (q, i) { var y = 400 + i * 84, o = { on: 4, wait: L(4, '@every') + i * 220 }; return t.box(96, y - 24, 150, 50, o) + t.txt(171, y + 8, 'Your code', o, { a: 'middle' }) + t.a(254, y, 330, y, o, RED) + t.txt(344, y + 8, q + ', its own way', o); }).join('');
    s += P2('<path d="M640,320 V620" stroke="#E1DED7" stroke-width="1.6"/>', 0);
    s += t.txt(690, 346, 'With the standards', 0, B) + t.card(690, 376, 494, ['MCP', 'Your agent and its tools'], '5@mcp', GREEN) + t.card(690, 490, 494, ['A2A', 'Your agent and the agents of other teams'], '5@a2a', NAVY);
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 440, W = 744, R = [['name', 'billpay-help', '3@who'], ['url', 'https://help.example.com/a2a', '3@where'], ['skills', 'Bill-pay policy questions', '4@skills'], ['examples', 'Is there a fee if I pay by debit card?', '5@question'], ['login', 'A bearer token, a secret text', '6@log']];
    s += t.mod(228, 200, 264, 'Coordinator', '0 1@coordinator') + t.a(368, 200, 424, 200, '2@reads~') + t.ltag('What can it do?', 96, 270, '1@learn');
    s += t.paper(X, 110, W, 450, 'Agent Card', '2@card', NAVY) + t.mod(812, 200, 260, 'Help agent', '0 1@help >2@card', BLUE) + t.mono(X + 210, 152, '/.well-known/agent-card.json', '2@address');
    s += R.map(function (q, i) { var y = 226 + i * 70; return t.row(X, y, W, '', '', q[2]) + t.mono(X + 26, y, tok.s(q[0]), q[2] + '~') + t.txt(X + 180, y, q[1], q[2] + '~', i === 3 ? B : {}); }).join('');
    s += t.man(DA, 170, 470, 1.15, '0 5@question', { pose: 'phone' }, 'Daniel') + t.a(236, 432, 424, 432, '5@debit~');
    return { s: s };
  };

  S[6] = function () {
    var s = '', c = function (x, q, v) { return t.paper(x, 170, 320, 250, 'Agent Card', q, NAVY) + t.lines(x + 28, 264, [240, 200, 170], String(q).split(' ')[0].replace(/~?$/, '~')); };
    s += c(96, '0 1@copy') + t.tag('Your copy', 256, 136, '0 1@copy') + c(864, 0) + t.tag('On the server', 1024, 136, 0);
    s += [[96, 'a1f3'], [864, 'a1f3']].map(function (q, i) { return t.ltag('Fingerprint', q[0] + 28, 382, '2@fingerprint'); }).join('');
    s += t.txt(290, 390, 'a1f3', '2@fingerprint~', B) + t.txt(1058, 390, 'a1f3', '2@fingerprint~ >3@change', B) + t.txt(1058, 390, '7c0e', { on: 3, wait: L(3, '@change') + 500 }, { s: t.bold + ';fill:#8E4636' });
    s += t.a(430, 382, 850, 382, '2@version~') + t.a(850, 290, 430, 290, { on: 3, wait: L(3, '@change') + 700 }, GREEN) + t.tag('The same? No download', 640, 340, '2@fingerprint >3@change') + t.tag('New? Download it', 640, 250, { on: 3, wait: L(3, '@change') + 500, now: ['3@change'] }) + t.note(1184, 460, 'Example fingerprints', '2@fingerprint~', 'end');
    s += t.card(330, 510, 620, ['First read the card', 'Then call the agent'], '4@read', GREEN);
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 420, W = 420;
    s += t.mod(228, 200, 264, 'Coordinator', '0 1@coordinator') + t.msg(96, 252, ['Is there a fee if I', 'pay by debit card?'], '1@question', { fill: BLUE });
    s += t.mod(1062, 200, 244, 'Help agent', '0 4@help') + t.path('M228,162 V122 H1062 V150', [1062, 162], '1@sends~', NAVY, { a: 90 });
    s += t.paper(X, 170, W, 430, 'Task', '0 2@task', NAVY) + t.row(X, 276, W, 'id', 't-81', '2@id') + t.row(X, 340, W, 'state', '', '2@state 3@state 5@state') + t.txt(X + W - 24, 340, 'WORKING', '3@working~ >5@completed', { a: 'end', s: t.bold }) + t.txt(X + W - 24, 340, 'COMPLETED', { on: 5, wait: L(5, '@completed') + 500 }, { a: 'end', s: t.bold + ';fill:#4C7A57' });
    s += t.a(934, 276, 854, 276, '2@back~', GREEN) + t.man(DA, 170, 500, 1.15, '0 1@question', { pose: 'phone' }, 'Daniel');
    s += [0, 1, 2].map(function (i) { return t.pg(966 + i * 66, 300, 54, '', { on: 4, wait: L(4, '@docs') + i * 160, now: [] }, i === 1 ? 'hot' : ''); }).join('') + t.tag('Its docs', 1060, 410, '4@docs');
    s += t.box(X + 20, 386, W - 40, 80, '5@answer', 'fill:#E1ECE2') + t.txt(X + 38, 434, 'Artifact: the answer', '5@answer~', B) + t.box(X + 20, 490, W - 40, 80, '5@sources', 'fill:' + SAND) + t.txt(X + 38, 538, 'Its sources', '5@sources~', B);
    return { s: s };
  };

  S[8] = function () {
    var s = t.man(DA, 160, 618, 1.15, '0 3@message', { pose: 'phone' }) , st = function (x, y, w, n, q, f) { return t.box(x, y, w, 64, q, 'fill:' + (f || '#fff')) + t.txt(x + w / 2, y + 40, n, String(q).split(' ')[0].replace(/~?$/, '~'), { a: 'middle', s: t.bold }); };
    s += st(96, 140, 180, 'Submitted', 0) + t.a(284, 172, 330, 172, 0) + st(340, 140, 180, 'Working', '0 3@goes') + t.a(528, 172, 846, 172, 0) + st(860, 140, 324, 'Completed', 0, '#E1ECE2');
    s += t.a(400, 212, 400, 316, '1@stop~') + st(300, 330, 260, 'Input required', '1@middle 2@waits', BLUE) + t.path('M470,322 V224', [470, 212], '3@goes~', GREEN, { a: -90 });
    s += t.msg(96, 440, ['I need more from you.'], '2@needs') + t.msg(440, 500, ['Your next message'], '3@message', { fill: BLUE }) + t.ltag('To the same task', 440, 580, '3@same');
    s += t.path('M690,172 V362 H846', [860, 362], '4@fail~', RED) + st(874, 330, 310, 'Failed', '4@fail', '#F4E2DD') + t.path('M690,362 V472 H846', [860, 472], '4@reject~', RED) + st(874, 440, 310, 'Rejected', '4@reject', '#F4E2DD') + t.note(1184, 548, 'A fourth end state: canceled', '4@agent~', 'end');
    return { s: s };
  };

  S[9] = function () {
    var s = t.bath(G, 0), X = 790, W = 394;
    s += t.bath(G, '3@work~', { room: 0, pipe: 1 }) + t.bath(G, '5@goes~', { room: 0, tiles: 1 }) + t.bath(G, '6@ready~', { room: 0, cabinet: 1, tub: 1 });
    s += t.who(G, -54, -14, DA, '0 2@daniel 5@daniel', { pose: 'phone' }) + t.crew(G, 24, -8, '3@plumber 4@asks 6@plumber', { flip: 1 }) + t.tag('Daniel', 200, 610, '0 2@daniel') + t.tag('Plumber', 560, 610, '0 1@plumber');
    s += t.card(X, 108, W, ['Business card', 'Pipes and bathrooms'], '2@card', '#5E9698') + t.rtag('Agent Card', 1172, 138, '2@reads');
    s += t.paper(X, 232, W, 300, 'Job 81', '3@number', NAVY) + t.row(X, 332, W, 'State', '', '3@starts') + t.txt(X + W - 24, 332, 'he works', '3@starts~ >4@asks', { a: 'end', s: t.bold }) + t.txt(X + W - 24, 332, 'he waits', { on: 4, off: '5@goes', wait: L(4, '@asks') + 500 }, { a: 'end', s: t.bold }) + t.txt(X + W - 24, 332, 'he works', { on: 5, off: '6@closes', wait: L(5, '@goes') + 500 }, { a: 'end', s: t.bold }) + t.txt(X + W - 24, 332, 'closed', { on: 6, wait: L(6, '@closes') + 500 }, { a: 'end', s: t.bold + ';fill:#4C7A57' });
    s += t.msg(X + 20, 360, ['White tiles, or green?'], '4@tiles') + t.msg(0, 424, ['Green.'], '5@green', { fill: BLUE, right: X + W - 20 }) + t.row(X, 510, W, 'Bathroom', 'ready', '6@ready');
    s += t.rtag('Task', 1172, 264, '3@job') + t.ltag('Input required', X, 566, '4@asks') + t.ltag('Completed', X + 200, 566, '6@closes');
    return { s: s };
  };
})();

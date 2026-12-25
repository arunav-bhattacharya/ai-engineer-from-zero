/* Steps 10 to 18: three ways to wait, the server and the import, what you share, the login, the time limit, two plumbers, the parts, the choice, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.t, L = t.L, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok, DA = k.CAST.Daniel, BLUE = '#DCE5F4', SAND = '#F0EDE6', P2 = function (h, q) { return k.part(h, t.KP(q)); };
  var dot = function (x, y, q, c) { return P2('<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + (c || GREEN) + '" stroke="#fff" stroke-width="2"/>', q); };

  S[10] = function () {
    var s = '', X = 330, W = 700, R = [['Wait', 'One long wait', '1@wait'], ['Stream', 'An event for each change', '1@stream'], ['Ask', 'You ask from time to time', '2@ask']], i;
    s += R.map(function (q, j) { var y = 156 + j * 112, o = q[2]; return t.txt(96, y + 2, q[0], 0, B) + t.txt(96, y + 34, q[1], j ? o + '~' : 0, { c: 'k' }) + t.bar(X + 80, y - 16, W - 80, 30, '', 0, BLUE); }).join('');
    s += dot(X + W, 155, '1@end~') + t.txt(X + W + 24, 163, 'Result', '1@end~');
    for (i = 0; i < 6; i++) s += dot(X + 130 + i * 114, 267, { on: 1, wait: L(1, '@events') + i * 150 });
    for (i = 0; i < 4; i++) s += P2('<circle cx="' + (X + 160 + i * 170) + '" cy="379" r="15" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + k.text(X + 160 + i * 170, 387, '?', { a: 'middle', s: t.bold }), { on: 2, wait: L(2, '@state') + i * 160 });
    s += t.box(96, 490, 440, 100, '3@call', 'fill:' + SAND) + t.txt(316, 548, 'A call with a result', '3@call~', { a: 'middle' }) + t.no(536, 490, '3@result~') + t.a(556, 540, 636, 540, '4@think~') + t.box(656, 490, 528, 100, '4@task', 'fill:' + BLUE) + t.txt(920, 548, 'A task that you follow', '4@follow~', { a: 'middle', s: t.bold });
    return { s: s };
  };

  S[11] = function () {
    var s = '', X = 520, W = 664;
    s += t.mod(270, 150, 348, 'Another team calls', '0 1@teams', 0, 'chat') + t.a(270, 190, 270, 232, '1@call~');
    s += t.box(96, 246, 348, 280, '2@server', 'fill:#F6F8FC') + P2(k.icon('serve', 130, 280, 1.2), '2@server~') + t.txt(160, 288, 'A small server', '2@server~', B) + t.mod(270, 400, 260, 'Your agent', '0 1@agent 2@same') + t.tag('Stays the same', 270, 470, '2@stays');
    s += t.code(X, 116, W, 'The coordinator', [['# before', '3@one'], ['# from rag_agent.agent import ask_agent', '3@one'], [tok.k('from') + ' mas.remote_help ' + tok.k('import') + ' ask_agent', '4@imports'], ['', 0], ['text, hits, steps = ask_agent(question)', '5@returns']], '0 3@coordinator');
    s += t.ltag('One line changes', X, 440, '3@place') + t.ltag('Calls the remote agent', X + 240, 440, '4@remote') + t.ltag('The same kind of result', X, 500, '5@result') + t.ltag('The team sees no difference', X, 560, '5@difference');
    return { s: s };
  };

  S[12] = function () {
    var s = '', c = function (x, title, q, now) { return t.box(x, 110, 390, 226, q) + t.txt(x + 24, 148, title, String(q).split(' ')[0].replace(/~?$/, '~'), B); };
    s += c(96, 'At home', '0 1@home') + t.mod(290, 206, 340, 'Search the docs', 0, 0, 'data') + t.mod(290, 284, 340, 'Read the bills', '0 2@bills 3@bills', 0, 'data');
    s += t.ltag('Any caller with the token gets the bills', 96, 374, '3@token') ;
    s += c(794, 'For other teams', '0 4@remote') + t.mod(988, 206, 340, 'Search the docs', '4@docs', '#EAF1E8', 'data') + t.dash(818, 252, 340, 64, '4@only~') + t.txt(988, 292, 'No bills', '4@only~', { a: 'middle', c: 'k' }) + t.a(500, 222, 780, 222, '4@version~') + t.tag('Only this', 640, 180, '4@only');
    s += t.code(96, 416, 640, 'One full reply', [['artifacts: the answer', '5@reply'], ['history: late_fee(days_late=4.0)', '6@internal']], '5@reply') + t.ltag('An internal call of the tool', 760, 545, '6@tool') + t.note(760, 590, 'Real test with the library of Google', '6@library~');
    s += t.ltag('Only what the card promises', 760, 480, '7@card');
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 96;
    s += t.txt(X, 140, '1  The login', '0 2@login', B) + t.paper(X, 164, 250, 150, 'Agent Card', '2@login~ 3@card', NAVY) + t.txt(X + 26, 260, 'Login: a token', '3@describes~') + t.txt(X + 26, 292, 'It checks nothing', '3@anything~', { s: 'fill:#8E4636' });
    s += t.a(420, 200, 480, 200, '4@code~', GREEN) + t.a(420, 284, 480, 284, '4@code~', RED) + t.txt(372, 178, 'Right token', '4@token~') + t.txt(372, 320, 'Wrong token', '4@token~');
    s += t.mod(670, 242, 344, 'Your code checks it', '0 4@code', 0, 'code') + t.a(852, 222, 922, 200, '4@check~', GREEN) + t.mod(1062, 192, 244, 'Help agent', '0 1@crosses 4@check') + t.path('M852,262 H930', [942, 262], '4@nobody~', RED) + t.ltag('401: stop', 956, 276, '4@nobody');
    s += P2('<path d="M96,360 H1184" stroke="#E1DED7" stroke-width="1.6"/>', 0) + t.txt(X, 406, '2  The time', '0 5@time', B);
    s += t.txt(X, 468, 'Help agent', '6@slow~') + t.bar(290, 442, 760, 40, '', '6@slow~', '#E3DCCD') + t.txt(850, 470, 'Slow work', '6@slow~', { a: 'middle', s: t.bold }) + t.txt(X, 534, 'Coordinator', '6@coordinator~') + t.bar(290, 508, 340, 40, 'It waits', '6@coordinator~') + P2('<path d="M632,430 V568" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="7 6"/>', '6@limit~') + t.ltag('Time limit', 648, 528, '6@limit') + t.note(1184, 600, 'Example lengths', '6@slow~', 'end');
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 290;
    s += P2('<path d="M' + X + ',150 H1184" stroke="#C3CAD8" stroke-width="2"/>' + k.text(X, 136, 'Time', { c: 'k' }), 0);
    s += t.txt(96, 214, 'Coordinator', 0, B) + t.bar(X, 186, 250, 44, 'It waits', 0) + P2('<path d="M542,170 V480" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="7 6"/>', 0) + t.ltag('Time limit', 556, 208, '0 1');
    s += t.txt(96, 316, 'Help agent', 0, B) + t.bar(X, 288, 250, 44, 'Task 1', '2@work~', '#A9C3AE') + t.txt(562, 320, '?', '2@happens >3', { s: t.bold }) + t.bar(X, 288, 560, 44, 'Task 1 goes on', '3', '#A9C3AE') + t.ltag('It finished', 866, 310, '4@finished');
    s += t.bar(700, 186, 250, 44, 'It asks again', '5@retry~') + t.a(740, 236, 740, 406, '5@started~') + t.bar(700, 420, 470, 44, 'Task 2: the same work', '5@second~', '#E0B5A7') + t.ltag('The work is done two times', 700, 510, '5@same') + t.note(1184, 590, 'From a real test, example lengths', '4@test~', 'end');
    return { s: s };
  };

  var G = { x: 440, y: 392, f: 1.72 };
  S[15] = function () {
    var s = t.bath(G, 0, { pipe: 1 }), X = 790, W = 394;
    s += t.who(G, -54, -14, DA, '0 1@daniel 2@he 3@he', { pose: 'phone' }) + t.crew(G, 14, 0, '0 1@plumber 4@first', { flip: 1 }) + t.crew(G, 62, 0, '4@two', { flip: 1, who: { hair: '#A9865C', skin: '#E3BFA2', skinD: '#C79F80' } });
    s += t.tag('Daniel', 200, 610, '0 1@daniel') + t.tag('Two plumbers', 540, 610, '4@two');
    s += t.paper(X, 112, W, 116, 'Job 81', 0, NAVY) + t.txt(X + 26, 206, 'He works', '0 4@stopped') + t.ltag('No message yet', X, 268, '2@nothing');
    s += t.paper(X, 312, W, 116, 'Job 82', '3@again', RED) + t.txt(X + 26, 406, 'The same pipes', '3@same~') + t.ltag('Double work', X, 468, '4@same');
    s += t.ltag('A timeout ends only your wait', X, 540, '5@timeout') + t.ltag('First ask: GetTask', X, 594, '6@ask');
    return { s: s };
  };

  S[16] = function () {
    var s = '', R = [['A server', 'serve', '1@server'], ['A token', 'code', '1@token'], ['A card', 'chat', '1@card'], ['Two logs', 'data', '2@logs']];
    s += t.txt(96, 150, 'More to run', '0 1@parts', B) + R.map(function (q, i) { return t.mod(218 + i * 281, 226, 244, q[0], q[2], 0, q[1]); }).join('');
    s += t.txt(96, 386, 'Function call', 0, B) + t.bar(320, 356, 700, 50, 'The model', 0, '#A9C3AE') + t.txt(96, 476, 'Over A2A', '3@extra~', B) + t.bar(320, 446, 700, 50, 'The model', '3@extra~', '#A9C3AE') + t.bar(1024, 446, 26, 50, '', '3@extra~', RED) + t.ltag('The extra time is small', 900, 540, '3@small') + t.note(96, 560, 'On one Mac, example lengths', 0);
    return { s: s };
  };

  S[17] = function () {
    var s = '';
    s += t.table(96, 116, 1088, [26, 700], ['Your case', 'Take'], [[['Another team or company owns the agent', 'A2A'], '1@owns'], [['The work runs long', 'A2A'], '2@long'], [['The agent uses another language', 'A2A'], '2@language'], [['Both run in the same program', 'A plain function call'], '4@same']], 0, 66);
    s += t.ltag('Billing agent', 520, 397, '3@billing') + t.box(96, 490, 480, 96, '5@inside', 'fill:#F6F8FC') + t.txt(336, 546, 'Inside: a function', '5@inside~', { a: 'middle' }) + P2('<path d="M640,482 V588" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 9"/>', '5@border~') + t.tag('Border', 640, 618, '5@border') + t.box(704, 490, 480, 96, '5@teams', 'fill:' + BLUE) + t.txt(944, 546, 'Between teams: A2A', '5@teams~', { a: 'middle', s: t.bold });
    return { s: s };
  };

  S[18] = function () {
    var s = '', C = [['Check every token', 'in your own code', '3@token'], ['A timeout', 'ends only your wait', '4@timeout'], ['Share only', 'what the card promises', '5@share'], ['Inside one program', 'call a function', '6@program']];
    s += t.mod(210, 172, 228, 'Your agent', '0 1@agent') + t.a(332, 172, 376, 172, '2@card~') + t.ltag('1 Card', 388, 172, '2@card') + t.a(486, 172, 530, 172, '2@message~') + t.ltag('2 Message', 542, 172, '2@message') + t.a(688, 172, 732, 172, '2@task~') + t.ltag('3 Task', 744, 172, '2@task') + t.a(844, 172, 896, 172, '2@end~') + t.mod(1046, 172, 276, 'Another agent', '0 1@another');
    s += C.map(function (q, i) { return t.card(96 + (i % 2) * 552, 252 + Math.floor(i / 2) * 122, 536, [q[0], q[1]], q[2], i === 3 ? '#8793AC' : NAVY); }).join('');
    s += t.box(96, 504, 1088, 110, '7@lab') + t.mono(122, 567, 'HELP_TIMEOUT_S=0.5', '8@short') + t.a(392, 559, 450, 559, '8@count~') + t.ltag('How many times does the server work?', 464, 559, '8@times');
    return { s: s };
  };
})();

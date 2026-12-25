/* Steps 1 to 9: the false answer, the three jobs, the four rounds, real work, the method, two candidates, the old name, the habits, the question. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, ZOE = k.CAST.Zoe, tok = k.tok, TEAL = '#5E9698', PLUM = '#84749B';
  t.ASK = { top: '#6F7F8F', topD: '#5A6875', hair: '#3A2C26', cut: 'short', wears: 'blazer', tie: 1, pants: '#3F4B66', pantsD: '#323D56' };

  // step 1: a payment that does not exist
  S[1] = function () {
    var s = '', X = 396;
    s += t.person(ZOE, 156, 350, 1.7, o(0, 0, ['1@zoe']), {}, 'Zoe') + t.person(t.ASK, 296, 350, 1.7, o(0, 0, ['2@interviewer']), { flip: 1 }, 'Interviewer') + t.clock(226, 500, 62, 5, o(0, 0, ['2@clock']));
    s += t.paper(X, 112, 440, 480, 'The bill-pay agent', NAVY, o(0, 0, ['2@agent', '4@agent'])) + t.txt(X + 26, 206, 'answers about payments', o(0)) + t.msg(X + 60, 236, ['Did my payment', 'PAY-0042 go through?'], o(3, '@user', ['3@payment']), { fill: '#DCE5F4' }) + t.msg(X + 26, 340, ['No, your payment PAY-0042', 'did not go through.'], o(4, '@answers', ['4@not']), { fill: '#F4E2DD' });
    s += t.tag('False', X + 96, 462, o(6, '@false', ['6@false'])) + t.tag('And it sounds sure', X + 270, 462, o(6, '@sure', ['6@sure'])) + t.net(X + 220, 530, .5, 'm1', o(0), 0);
    s += t.win(872, 112, 312, 480, 'The real payments', 'data', o(0, 0, ['5@number']), '#F6EBE7') + t.chip(896, 194, 264, 'PAY-0007', 'a', o(0), { h: 60 }) + t.txt(898, 292, 'City Power, $84.50', o(0)) + t.txt(898, 326, 'settled', o(0)) + t.chip(896, 390, 264, 'PAY-0042', 'off', o(5, '@number', ['5@exist']), { h: 60, dash: 1 }) + t.no(1126, 420, o(5, '@exist')) + t.txt(898, 494, 'does not exist', o(5, '@exist'), B);
    return { s: s, dy: 6 };
  };

  // step 2: three jobs
  S[2] = function () {
    var s = '', X = 96, J = [['1. Find the fault', '@find', RED], ['2. Repair it', '@repair', GREEN], ['3. Explain each line', '@explain', NAVY]];
    s += t.person(ZOE, 190, 330, 1.9, o(0, 0, ['1@zoe', '2@she']), {}, 'Zoe') + t.clock(1070, 246, 92, 12, o(0, 0, ['2@clock']));
    s += t.sheet(330, 124, 590, 250, o(0)) + t.mono(356, 178, 'payment = PAYMENTS.get(id)', o(0)) + t.mono(356, 224, 'if payment ' + tok.k('is None') + ':', o(0)) + t.mono(356, 270, '    ' + tok.k('return') + ' ' + tok.s('"None"') + ', False', o(0)) + t.txt(356, 340, 'code that Zoe did not write', o(0));
    s += J.map(function (j, i) { return t.paper(X + i * 372, 430, 344, 110, j[0], j[2], o(0, 0, ['1' + j[1]])); }).join('') + J.map(function (j, i) { return t.ok(X + i * 372 + 300, 458, o(1, L(1, j[1]) + 300)); }).join('');
    s += t.tag('How does she work when the clock runs?', 640, 590, o(2, 0, ['2@how', '2@runs']));
    return { s: s, dy: 4 };
  };

  // step 3: four kinds of rounds
  S[3] = function () {
    var s = '', X = 96, W = 530, C = [['1. Many files, and an assistant', TEAL, 3, '@first'], ['2. One problem in levels', PLUM, 5, '@second'], ['3. A small AI task', RED, 6, '@third'], ['4. A practical task', GREEN, 7, '@fourth']], p = function (i) { return [X + (i % 2) * 558, 112 + (i > 1 ? 250 : 0)]; };
    s += C.map(function (c, i) { var q = p(i); return t.paper(q[0], q[1], W, 226, c[0], c[1], o(0, 0, [c[2] + c[3]])); }).join('');
    s += [0, 1, 2, 3, 4, 5].map(function (i) { return t.sheet(122 + (i % 3) * 62, 186 + (i > 2 ? 66 : 0), 48, 54, o(3, L(3, '@files') + i * 90)); }).join('') + t.net(364, 236, .5, 'm3', o(3, '@assistant'), 0) + t.txt(430, 222, '1. fix a fault', o(4, '@fault')) + t.txt(430, 262, '2. build', o(4, '@builds')) + t.txt(430, 296, 'something new', o(4, '@new'));
    s += [0, 1, 2, 3].map(function (i) { return t.chip(680 + i * 122, 268 - i * 28, 112, 'level ' + (i + 1), 'sum', o(5, L(5, '@grows') + i * 260), { h: 46, mid: 1 }); }).join('');
    s += t.net(200, 496, .6, 'm3b', o(6, '@agent'), 0) + ['call', 'tool', 'call', 'tool'].map(function (w, i) { return t.chip(290 + i * 80, 446, 70, w, i % 2 ? 'sum' : 'q', o(6, L(6, '@never') + i * 160), { h: 46, mid: 1 }); }).join('') + t.txt(290, 548, 'and it never stops', o(6, '@never'), B);
    s += t.chip(680, 446, 200, 'input', 'q', o(7, '@input'), { h: 50, mid: 1 }) + t.ar('M888,471 h28', [928, 471], o(7, '@rules')) + t.chip(940, 446, 220, 'business rules', 'a', o(7, '@rules'), { h: 50, mid: 1 }) + t.txt(680, 548, 'for example a list of payments', o(7, '@input'));
    s += t.person(ZOE, 330, 440, 2.1, o(0, 0, ['1@zoe'], 3), {}, 'Zoe') + t.win(480, 180, 470, 280, 'Her screen', 'code', o(0, 0, ['1@screen'], 3)) + t.txt(715, 344, '?', o(0, 0, [], 3), { a: 'middle', s: 'font-size:64px;font-weight:650' }) + t.tag('Four kinds of rounds', 715, 510, o(2, '@four', ['2@kinds'], 3));
    s += t.note(X, 624, 'From reports of interviewers and candidates', o(0, 0, ['2@reports']));
    return { s: s };
  };

  // step 4: real work
  S[4] = function () {
    var s = '', X = 96, W = 560, Y = 690, D = ['Retry', 'Tiny search', 'Agent loop', 'Answer check'];
    s += t.paper(X, 112, W, 480, 'Four short drills', NAVY, o(0, 0, ['3@drills'])) + D.map(function (d, i) { var y = 194 + i * 92; return t.chip(X + 24, y, 250, d, 'q', o(0, 0, ['2@pieces']), { h: 66 }) + t.chip(X + 300, y, 236, [5, 4, 4, 3][i] + ' tests', 'a', o(3, L(3, '@tests') + i * 160), { h: 66, mid: 1 }); }).join('');
    s += t.person(ZOE, 790, 290, 1.5, o(0), {}, 'Zoe') + t.tag('Not a puzzle', 1010, 160, o(1, '@puzzle', ['1@puzzle'])) + t.tag('Small pieces of real work', 1010, 224, o(2, '@small', ['2@work']));
    s += t.paper(Y, 380, 494, 212, 'How to practice', GREEN, o(0, 0, ['4@practice', '5@practice'])) + [['the language of the round', 4, '@language'], ['real tasks', 5, '@real'], ['always with a clock', 5, '@clock']].map(function (q, i) { return t.ok(Y + 42, 466 + i * 44, o(q[1], q[2])) + t.txt(Y + 72, 474 + i * 44, q[0], o(q[1], q[2])); }).join('');
    return { s: s, dy: 6 };
  };

  // step 5: the method
  S[5] = function () {
    var s = '', X = 96, w = 200, M = [['Read', 'the code first', 2, '@reads'], ['Say it back', 'and ask', 3, '@says'], ['Run one test', 'it fails', 4, '@runs'], ['Write', 'a little code', 6, '@writes'], ['Read again', 'the real output', 7, '@reads']];
    s += M.map(function (m, i) { return t.card(X + i * 222, 130, w, [m[0], m[1]], o(0, 0, [m[2] + m[3]]), [NAVY, NAVY, RED, GREEN, NAVY][i]) + (i < 4 ? t.ar('M' + (X + i * 222 + w + 2) + ',177 h6', [X + (i + 1) * 222 - 3, 177], o(M[i + 1][2], M[i + 1][3])) : ''); }).join('');
    s += t.ar('M' + (X + 988) + ',240 V272 H' + (X + 544) + ' V252', [X + 544, 240], o(7, '@next'), NAVY, { a: -90 }) + t.txt(X + 766, 304, 'the next test', o(7, '@next'), { a: 'middle' });
    s += t.sheet(X, 340, 370, 250, o(0)) + t.person(ZOE, 170, 540, 1.35, o(0, 0, ['1@zoe']), {}, 0) + t.txt(250, 400, 'Two sentences', o(3, '@two'), B) + t.txt(250, 440, 'What if the', o(3, '@edge')) + t.txt(250, 470, 'error is final?', o(3, '@edge')) + t.txt(250, 500, 'She asks.', o(3, '@asks'));
    s += t.win(500, 340, 684, 250, 'Terminal', 'code', o(0, 0, ['4@test'])) + t.mono(526, 434, 'uv run pytest w14/drills -k retry -x -q', o(4, '@test')) + t.mono(526, 484, '1 failed, 11 deselected', o(5, '@fails', ['5@fails'])) + t.no(886, 477, o(5, '@fails')) + t.mono(526, 534, '1 passed, then the next test fails', o(6, '@passes', ['6@passes'])) + t.ok(1020, 527, o(6, '@passes')) + t.note(1184, 626, 'Real run on our computer, shortened', o(4, '@test'), 'end');
    return { s: s };
  };

  // step 6: how you solve it
  S[6] = function () {
    var s = '', X = 96, W = 400, c = function (x, n, ok, on, w) { return t.paper(x, 112, W, 330, n, ok ? GREEN : RED, o(0)) + t.txt(x + 26, 216, 'Exercise complete', o(on, w), B) + t.ok(x + W - 50, 208, o(on, w)) + t.txt(x + 26, 270, ok ? 'talks about each choice' : 'says nothing', o(ok ? 4 : 3, ok ? '@how' : '@still')) + t.chip(x + 24, 340, W - 48, ok ? 'yes' : 'no', ok ? 'a' : 'bad', o(ok ? 4 : 3, ok ? '@solve' : '@no', [ok ? '4@solve' : '3@no']), { h: 62, mid: 1 }); };
    s += c(X, 'Candidate A', 0, 3, '@completed') + c(X + 428, 'Candidate B', 1, 3, '@completed');
    s += t.person(ZOE, 1060, 320, 1.7, o(0, 0, ['1@she', '5@she']), {}, 'Zoe') + t.msg(966, 104, ['I read this first,', 'because ...'], o(1, '@talks', ['1@talks']), { fill: '#DCE5F4' });
    s += t.sheet(X, 476, 1088, 120, o(0)) + t.clock(160, 536, 44, 50, o(0, 0, ['5@time', '6@time'])) + t.txt(230, 526, 'The biggest problem of several candidates: time', o(6, '@biggest'), B) + t.txt(230, 562, 'Read first, run one test, write only what passes it', o(7, 0)) + t.note(1184, 628, 'From reports; the two candidates are an example', o(2, '@report'), 'end');
    return { s: s };
  };

  // step 7: the old name
  S[7] = function () {
    var s = '', X = 96;
    s += t.paper(X, 112, 420, 220, 'Zoe and the assistant', NAVY, o(0, 0, ['1@assistant', '2@zoe'])) + t.net(200, 250, .62, 'm7', o(0, 0, ['1@assistant']), 0) + t.txt(290, 222, 'writes a part', o(1, '@write')) + t.txt(290, 266, 'Zoe owns it all', o(2, '@owns')) + t.txt(290, 300, 'her review counts', o(2, '@review'));
    s += t.win(552, 112, 632, 220, 'One import, two versions', 'code', o(0, 0, ['3@trap', '4@library'])) + t.txt(578, 210, 'old', o(3, '@old'), B) + t.mono(650, 210, 'mcp.server.fastmcp', o(3, '@old', ['3@name'])) + t.txt(578, 282, 'new', o(4, '@changes'), B) + t.mono(650, 282, 'mcp.server.mcpserver', o(4, '@changes', ['4@changes']));
    s += t.paper(X, 366, 640, 226, 'Ten answers of a local model', TEAL, o(0, 0, ['5@model'])) + t.cells(146, 462, 10, 10, function () { return 'off'; }, { on: 0, off: '6@three', step: 0 }, 46, 58) + t.cells(146, 462, 10, 10, function (i) { return i < 3 ? 'bad' : 'off'; }, { on: 6, wait: '@three', step: 0 }, 46, 58) + t.txt(122, 552, '3 of 10: the old name', o(6, '@three'), B);
    s += t.paper(772, 366, 412, 226, 'The old line today', RED, o(0, 0, ['7@fails'])) + t.mono(798, 464, 'No module named', o(7, '@fails')) + t.mono(798, 506, "'mcp.server.fastmcp'", o(7, '@fails')) + t.no(1140, 552, o(7, '@fails')) + t.note(X, 628, 'Real runs on our computer', o(5, '@asked'));
    return { s: s };
  };

  // step 8: three habits
  S[8] = function () {
    var s = '', X = 96, H = [['Read the imports first', 2, '@import'], ['Check the version, or the docs', 3, '@version'], ['Say what each line does', 4, '@line']];
    s += t.win(X, 112, 520, 300, 'Code of the assistant', 'code', o(0, 0, ['4@line'])) + k.part('<rect class="hl" x="114" y="180" width="484" height="86" rx="8"/>', t.KP(o(0, 0, ['2@import']))) + t.mono(122, 214, tok.k('import') + ' json', o(0)) + t.mono(122, 252, tok.k('import') + ' llm', o(0)) + t.mono(122, 310, 'seen[call] = seen.get(call, 0) + 1', o(0, 0, ['4@each'])) + t.mono(122, 354, tok.k('if') + ' seen[call] &gt;= max_repeats:', o(0));
    s += t.paper(652, 112, 532, 300, 'Three habits', GREEN, o(0, 0, ['1@habits'])) + H.map(function (h, i) { return t.chip(676, 194 + i * 70, 484, (i + 1) + '. ' + h[0], 'a', o(h[1], h[2], [h[1] + h[2]]), { h: 56 }); }).join('');
    s += t.person(t.ASK, 170, 566, 1.05, o(0, 0, ['5@manager']), {}, 0) + t.msg(236, 460, ['Why three repeats?'], o(5, '@clear'), { fill: '#EEF1F7' }) + t.msg(236, 536, ['The agent chose it.'], o(6, 0, ['6@agent']), { fill: '#F4E2DD' }) + t.no(486, 558, o(6, '@not')) + t.paper(652, 448, 532, 144, 'You cannot explain a line?', RED, o(0, 0, ['7@cannot'])) + t.txt(678, 556, 'Do not keep it.', o(7, '@keep'), B) + t.note(1184, 628, 'The question is an example', o(5, '@clear'), 'end');
    return { s: s };
  };

  // step 9: the open question
  S[9] = function () {
    var s = '', X = 96;
    s += t.net(210, 250, 1.1, 'm9', o(0, 0, ['1@agent', '5@model']), 'Model') + t.ar('M322,214 H458', [470, 214], o(2, '@looks')) + t.txt(396, 196, 'PAY-0042', o(2, '@looks'), { a: 'middle' });
    s += t.paper(484, 130, 330, 220, 'The status tool', TEAL, o(0, 0, ['2@tool', '3@tool', '5@tool'])) + t.txt(510, 232, 'looks up', o(0)) + t.txt(510, 266, 'the status of a payment', o(0)) + t.ar('M826,240 H878', [890, 240], o(2, '@payment'));
    s += t.win(904, 130, 280, 220, 'Payments', 'data', o(0, 0, ['3@nothing']), '#F6EBE7') + t.chip(926, 204, 236, 'PAY-0007', 'a', o(0), { h: 52, mid: 1 }) + t.chip(926, 274, 236, 'PAY-0042', 'off', o(3, '@number'), { h: 52, mid: 1, dash: 1 }) + t.no(1140, 300, o(3, '@nothing'));
    s += t.ar('M470,302 H334', [322, 302], o(5, '@back'), NAVY, { a: 180, dash: 1 }) + t.sheet(X, 420, 1088, 180, o(0)) + t.txt(122, 474, 'What does the tool give back?', o(5, 0, ['5@what']), B) + ['an error?', 'an empty text?', 'the word None?', 'a list?'].map(function (q, i) { return t.chip(122 + i * 262, 506, 244, q, 'w', o(5, 250 + i * 250), { h: 60, mid: 1 }); }).join('');
    return { s: s, dy: 4 };
  };
})();

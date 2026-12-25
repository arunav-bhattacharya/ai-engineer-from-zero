/* Steps 1 to 9: the lost result, the run and the chat, the needs, the fixed path, the tokens, the history, the key, the bank, who is who. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, ZOE = k.CAST.Zoe, TEAL = '#5E9698', PLUM = '#84749B';
  t.ASK = { top: '#6F7F8F', topD: '#5A6875', hair: '#3A2C26', cut: 'short', wears: 'blazer', tie: 1, pants: '#3F4B66', pantsD: '#323D56' };

  // step 1: paid, and then a crash
  S[1] = function () {
    var s = '', X = 400, W = 784;
    s += t.person(ZOE, 160, 380, 1.7, o(0, 0, ['1@zoe', '7@zoe']), {}, 'Zoe') + t.person(t.ASK, 290, 380, 1.7, o(0, 0, ['2@interviewer']), { flip: 1 }, 'Interviewer');
    s += t.paper(X, 112, W, 322, 'One run of the agent', NAVY, o(0, 0, ['2@platform'])) + t.net(X + 110, 252, .8, 'm1', o(0, 0, ['2@agents', '3@agent', '5@agent']), 'Agent') + t.ar('M' + (X + 200) + ',250 H' + (X + 276), [X + 288, 250], o(3, '@sends')) + t.win(X + 300, 178, 220, 144, 'Payments', 'data', o(0, 0, ['3@payment#2']), '#F6EBE7') + t.txt(X + 324, 278, '$84.50 paid', o(3, '@through'), B) + t.ok(X + 490, 270, o(3, '@through'));
    s += t.ar('M' + (X + 532) + ',250 H' + (X + 568), [X + 580, 250], o(4, '@crashes'), NAVY, { dash: 1 }) + t.sheet(X + 592, 178, 168, 144, o(0)) + t.txt(X + 676, 220, 'Save the', o(0), { a: 'middle' }) + t.txt(X + 676, 250, 'result', o(0), { a: 'middle' }) + t.cut(X + 676, 290, o(4, '@crashes')) + t.tag('The machine crashes', X + 410, 384, o(4, '@crashes', ['4@crashes']));
    s += t.sheet(96, 478, 1088, 120, o(0)) + t.txt(122, 548, 'Second start:', o(5, '@starts'), B) + t.chip(300, 512, 330, 'did the customer pay?', 'bad', o(6, '@know', ['6@know']), { h: 54 }) + t.tag('How to never charge twice?', 900, 539, o(7, 0, ['7@twice'])) + t.note(1160, 632, 'Example payment', o(0), 'end');
    return { s: s, dy: 6 };
  };

  // step 2: the chat and the run
  S[2] = function () {
    var s = '', X = 96, W = 1088, i, T = ['call', 'tool', 'call', 'tool', 'call', 'tool', 'call', 'tool'];
    s += t.paper(X, 112, W, 160, 'A chatbot', TEAL, o(0, 0, ['1@chatbot'])) + t.chip(X + 24, 190, 260, 'one question', 'q', o(1, '@question'), { h: 56, mid: 1 }) + t.ar('M' + (X + 296) + ',218 h52', [X + 360, 218], o(1, '@sends')) + t.chip(X + 374, 190, 260, 'one reply', 'a', o(1, '@reply'), { h: 56, mid: 1 });
    s += t.paper(X, 306, W, 280, 'An agent: a model that calls tools in a loop', NAVY, o(0, 0, ['2@agent', '3@run']));
    for (i = 0; i < 8; i++) s += t.chip(X + 24 + i * 131, 392, 104, T[i], i % 2 ? 'sum' : 'q', o(2, L(2, '@calls') + i * 260), { h: 60, mid: 1 }) + (i < 7 ? t.ar('M' + (X + 131 + i * 131) + ',422 h6', [X + 149 + i * 131, 422], o(2, L(2, '@calls') + i * 260 + 130)) : '');
    s += t.tag('It picks each next step', X + 170, 520, o(2, '@picks', ['2@picks'])) + t.tag('Many calls', X + 440, 520, o(3, '@many', ['3@many'])) + t.tag('Minutes', X + 620, 520, o(3, '@minutes', ['3@minutes'])) + t.tag('It can move money', X + 850, 520, o(4, '@money', ['4@money']));
    return { s: s };
  };

  // step 3: what a run needs
  S[3] = function () {
    var s = '', X = 96, W = 640, N = [['A safe place for its state', 1, '@state', TEAL], ['A closed box for code', 2, '@box', PLUM], ['Limits for tools and money', 3, '@limits', RED], ['A record of each run', 3, '@record', NAVY], ['Walls between customers', 3, '@walls', GREEN]];
    s += t.paper(X, 112, W, 500, 'What a run needs', NAVY, o(0, 0, ['1@zoe'])) + N.map(function (n, i) { var y = 192 + i * 82; return t.chip(X + 24, y, W - 48, '', 'w', o(0, 0, [n[1] + n[2]]), { h: 66 }) + k.part('<circle cx="' + (X + 58) + '" cy="' + (y + 33) + '" r="17" fill="#EEF1F7" stroke="' + n[3] + '" stroke-width="1.6"/><text x="' + (X + 58) + '" y="' + (y + 41) + '" text-anchor="middle" style="font-weight:650">' + (i + 1) + '</text>', t.KP(o(0))) + t.txt(X + 94, y + 42, n[0], o(n[1], n[2]), B); }).join('');
    s += t.person(ZOE, 850, 330, 1.7, o(0, 0, ['3@she']), {}, 'Zoe') + t.msg(920, 150, ['We use Docker.'], o(4, '@docker', ['4@docker']), { fill: '#F4E2DD' }) + t.no(1130, 172, o(4, '@stop')) + t.card(906, 236, 278, ['What can go wrong?', 'who can cause it?'], o(5, '@say', ['5@wrong', '5@cause']), GREEN);
    s += t.paper(770, 420, 414, 192, 'A run', RED, o(0, 0, ['6@run'])) + [['long', '@long'], ['has state', '@state'], ['can act', '@act']].map(function (q, i) { return t.chip([794, 896, 1036][i], 508, [90, 128, 124][i], q[0], 'q', o(6, q[1], ['6' + q[1]]), { h: 54, mid: 1 }); }).join('');
    return { s: s, dy: 4 };
  };

  // step 4: a fixed path, or an agent
  S[4] = function () {
    var s = '', X = 96, W = 524, Y = 660;
    s += t.msg(X, 112, ['Pay my power bill on the due date.'], o(0, 0, ['1@pay']), { fill: '#DCE5F4' }) + t.tag('Does this need an agent?', 740, 136, o(2, 0, ['2@agent'], 3)) + t.tag('No: the path is known', 740, 136, o(3, 0, ['3@no', '4@known']));
    s += t.paper(X, 190, W, 400, 'A workflow: your code picks the path', GREEN, o(0, 0, ['4@code', '5@workflow'])) + ['Read the bill', 'Wait for the due date', 'Pay', 'Tell the customer'].map(function (q, i) { return t.chip(X + 80, 268 + i * 76, W - 160, q, 'a', i ? o(4, L(4, '@path') + i * 260, ['5@steps']) : o(0, 0, ['5@steps']), { h: 50, mid: 1 }) + (i < 3 ? t.ar('M' + (X + W / 2) + ',' + (322 + i * 76) + ' v4', [X + W / 2, 340 + i * 76], o(4, L(4, '@path') + i * 260 + 150), NAVY, { a: 90 }) : ''); }).join('');
    s += t.paper(Y, 190, W, 400, 'An agent: the model picks the path', RED, o(0, 0, ['6@agent', '7@agent'])) + t.net(Y + W / 2, 390, .9, 'm4', o(0, 0, ['6@model']), 'Model') + [[Y + 90, 296, 'search'], [Y + W - 90, 296, 'read'], [Y + 90, 500, 'write'], [Y + W - 90, 500, 'ask']].map(function (q, i) { return t.chip(q[0] - 62, q[1] - 26, 124, q[2], 'sum', o(0), { h: 52, mid: 1 }) + t.txt(q[0], q[1] + 54, '?', o(6, L(6, '@chooses') + i * 160), { a: 'middle', s: t.bold }); }).join('');
    s += t.tag('Only if nobody can write the path', Y + W / 2, 622, o(7, '@nobody', ['7@nobody']));
    return { s: s, dy: 2 };
  };

  // step 5: the tokens
  S[5] = function () {
    var s = '', X = 96, W = 720, bar = function (y, n, v, on, w, c, now) { return t.txt(X + 26, y + 8, n, o(0), B) + k.part('<rect class="hl" x="' + (X + 196) + '" y="' + (y - 26) + '" width="' + (v * 25 + 8) + '" height="52" rx="10"/><rect x="' + (X + 200) + '" y="' + (y - 22) + '" width="' + v * 25 + '" height="44" rx="8" fill="' + c + '"/>', t.KP(o(on, w, now))) + t.txt(X + 214 + v * 25, y + 8, v + '×', o(on, w), B); };
    s += t.paper(X, 112, W, 330, 'Tokens: the pieces of text that you pay for', NAVY, o(0, 0, ['1@cost', '3@tokens'])) + bar(224, 'A chat', 1, 0, 0, '#C3CAD8', ['2@chat']) + bar(304, 'One agent', 4, 2, '@four', '#8DA3C4', ['2@four', '6@one']) + bar(384, 'A group', 15, 4, '@fifteen', '#C07F6E', ['4@fifteen', '5@group']);
    s += t.paper(850, 112, 334, 330, 'Good for a group', TEAL, o(0, 0, ['5@research'])) + [0, 1, 2, 3].map(function (i) { return t.chip(874, 192 + i * 58, 286, 'search ' + (i + 1), 'q', o(5, L(5, '@searches') + i * 180), { h: 46, mid: 1 }); }).join('');
    s += t.sheet(X, 478, 1088, 112, o(0)) + t.txt(122, 544, 'A payment:', o(0), B) + t.chip(280, 508, 340, 'first a fixed flow', 'a', o(7, '@fixed', ['7@fixed']), { h: 54, mid: 1 }) + t.chip(644, 508, 270, 'then one agent', 'q', o(6, '@one', ['6@enough']), { h: 54, mid: 1 }) + t.chip(938, 508, 220, 'often: none', 'off', o(6, '@none'), { h: 54, mid: 1, dash: 1 }) + t.note(X, 624, 'Numbers of Anthropic, June 2025', o(2, '@anthropic'));
    return { s: s };
  };

  // step 6: the history
  S[6] = function () {
    var s = '', X = 96, W = 600, H = [['1. Read the bill', 7, 0], ['2. Check the balance', 7, 400], ['3. Pay the bill', 0, 0]], Y = 740, V = 444;
    s += t.paper(X, 112, W, 340, 'The run', NAVY, o(0, 0, ['7@run', '9@run'])) + H.map(function (h, i) { var y = 190 + i * 84; return t.chip(X + 24, y, W - 48, h[0], i < 2 ? 'w' : 'bad', o(0, 0, i < 2 ? [] : ['2@payment']), { h: 66 }) + (i < 2 ? t.txt(X + W - 80, y + 42, 'saved', o(7, L(7, '@saves') + h[2]), { a: 'end' }) + t.ok(X + W - 54, y + 33, o(7, L(7, '@saves') + h[2])) : t.txt(X + W - 80, y + 42, 'paid, not saved', o(0, 0, ['2@lost']), { a: 'end' }) + t.no(X + W - 54, y + 33, o(0))); }).join('');
    s += t.paper(Y, 112, V, 340, 'What stops a second charge?', RED, o(0, 0, ['4@charge'])) + t.chip(Y + 24, 194, V - 48, 'a rule in the prompt', 'w', o(5, 0, ['5@rule']), { h: 60 }) + t.no(Y + V - 60, 224, o(5, '@cannot')) + t.chip(Y + 24, 276, V - 48, '1. a durable workflow', 'a', o(7, '@durable', ['7@durable']), { h: 60 }) + t.chip(Y + 24, 356, V - 48, '2. a key', 'a', o(6, '@two'), { h: 60 });
    s += t.sheet(X, 486, 1088, 118, o(0)) + t.txt(122, 554, 'After the crash:', o(0), B) + ['1 skipped', '2 skipped', '3 open'].map(function (q, i) { return t.chip(312 + i * 188, 518, 172, q, i < 2 ? 'off' : 'q', o(9, L(9, '@skips') + i * 300, ['9@skips']), { h: 54, mid: 1, dash: i < 2 }); }).join('') + t.tag('Temporal: open source', 1024, 545, o(8, '@temporal', ['8@temporal']));
    return { s: s };
  };

  // step 7: the key
  S[7] = function () {
    var s = '', X = 96, W = 500, Y = 780;
    var tr = function (y, n, on, now) { return t.paper(X, y, W, 206, n, on ? TEAL : NAVY, o(0, 0, now)) + t.txt(X + 26, y + 104, 'Pay $84.50', o(on ? 1 : 0, on ? '@runs' : 0), B) + t.txt(X + 26, y + 162, 'key', o(on ? 4 : 3, on ? '@same' : '@key')) + t.chip(X + 90, y + 132, 300, 'run 7 : step 3', 'sum', o(on ? 4 : 3, on ? '@same' : '@key', on ? ['4@key'] : ['3@key', '3@step']), { h: 50, mid: 1 }) + t.ar('M' + (X + W + 12) + ',' + (y + 103) + ' H' + (Y - 24), [Y - 12, y + 103], o(on ? 4 : 3, on ? '@sends' : '@carries')); };
    s += tr(112, 'First try', 0, ['1@payment']) + tr(362, 'Second try, after the crash', 1, ['1@again', '4@second']);
    s += t.win(Y, 112, 404, 456, 'Payments service', 'data', o(0, 0, ['5@service']), '#F6EBE7') + t.txt(Y + 26, 212, 'Known keys', o(0), B) + t.chip(Y + 24, 234, 356, 'run 7 : step 3', 'sum', o(3, L(3, '@step') + 400, ['5@knows']), { h: 54 }) + t.txt(Y + 26, 340, 'first result: PAY-0001', o(3, L(3, '@step') + 700)) + t.chip(Y + 24, 432, 356, 'returns PAY-0001', 'a', o(5, '@returns', ['5@returns']), { h: 58 }) + t.txt(Y + 26, 536, 'one payment', o(5, '@first'), B) + t.ok(Y + 190, 528, o(5, '@first'));
    s += t.note(X, 604, 'Example key; the result comes from our test', o(3, '@key'));
    return { s: s, dy: 6 };
  };

  // the bank
  var R = { x: 366, y: 380, f: 1.2, U: 134, V: 78 }, CLK = { top: '#EEF1F6', topD: '#CBD3E0', hair: '#5B4032', cut: 'short', wears: 'shirt', tie: 1, pants: '#3F4B66', pantsD: '#323D56' };
  // step 8: the same form a second time
  S[8] = function () {
    var s = '', X = 720;
    s += t.room('CityOffice', R, o(0)) + t.thing('HotelCounter', R, 4, 10, o(0, 0, ['3@clerk', '6@clerk']), { who: CLK, book: 'open', bell: 0 }, 0, 54) + t.who(R, 14, -40, ZOE, o(0, 0, ['1@zoe', '2@she', '5@zoe']), { flip: 1 });
    s += t.tag('Zoe', 250, 602, o(0, 0, ['1@zoe'])) + t.tag('The clerk with the book', 440, 602, o(0, 0, ['3@clerk', '6@clerk']));
    s += t.form(X, 112, 226, '318', o(2, '@form', ['2@form', '2@number', '5@form'])) + t.tag('Its own number', X + 360, 150, o(2, '@number', ['2@number'])) + t.tag('The lights go out', X + 354, 216, o(3, '@lights', ['3@lights'])) + t.tag('Paid or not?', X + 125, 306, o(4, 0, ['4@money'], '5@comes')) + t.tag('The next day: the same form', X + 168, 306, o(5, '@comes', ['5@same']));
    s += t.paper(X, 350, 464, 250, 'The book of the clerk', TEAL, o(0, 0, ['6@book'])) + [['No. 316', 'gas'], ['No. 317', 'phone'], ['No. 318', 'rent']].map(function (q, i) { return k.part('<rect class="hl" x="' + (X + 12) + '" y="' + (418 + i * 54) + '" width="440" height="46" rx="8"/>' + k.text(X + 26, 449 + i * 54, q[0], B) + k.text(X + 170, 449 + i * 54, q[1]), t.KP(i < 2 ? o(0) : o(6, '@finds', ['6@number']))) + t.txt(X + 420, 449 + i * 54, 'paid', i < 2 ? o(0) : o(6, '@paid'), { a: 'end' }) ; }).join('');
    s += k.part('<rect x="60" y="100" width="600" height="456" rx="24" fill="#26324F" opacity=".5"/>', { on: 3, wait: '@lights', off: '5@comes', cls: 'keep' });
    return { s: s };
  };
  // step 9: who is who
  S[9] = function () {
    var s = '', X = [260, 640, 1020], F = 420, W = 330, up = function (i, op) { return t.ar('M' + X[i] + ',' + (F - 12) + ' V366', [X[i], 354], op, NAVY, { a: -90 }); };
    s += t.form(X[0] - 125, 140, 250, '318', o(0, 0, ['1@form', '1@number', '4@number'])) + k.part('<ellipse class="halo" cx="' + X[1] + '" cy="280" rx="118" ry="34"/>' + k.draw('HotelCounter', X[1], 262, 1.7, { who: CLK, book: 'open', bell: 0 }), t.KP(o(0, 0, ['2@clerk']))) + k.part('<rect class="hl" x="' + (X[2] - 104) + '" y="142" width="208" height="144" rx="14"/><rect x="' + (X[2] - 96) + '" y="150" width="192" height="128" rx="10" fill="#3A4866"/><circle cx="' + X[2] + '" cy="206" r="24" fill="#5A6884"/><path d="M' + (X[2] - 10) + ',232 h20 M' + (X[2] - 7) + ',240 h14" stroke="#8792A8" stroke-width="4" stroke-linecap="round"/>', t.KP(o(0, 0, ['3@moment'])));
    ['The form with its number', 'The clerk with the book', 'The lights go out'].forEach(function (q, i) { s += t.tag(q, X[i], 328, o(0)); });
    s += t.paper(X[0] - W / 2, F, W, 116, 'The payment step', NAVY, o(1, '@payment', ['1@payment'])) + t.txt(X[0] - W / 2 + 26, F + 96, 'the number = the key', o(1, '@key'), B) + up(0, o(1, '@payment')) + t.win(X[1] - W / 2, F, W, 116, 'Payments service', 'data', o(2, '@payments', ['2@service']), '#F6EBE7') + t.txt(X[1] - W / 2 + 24, F + 92, 'knows the old keys', o(2, '@service')) + up(1, o(2, '@payments')) + t.paper(X[2] - W / 2, F, W, 116, 'The crash', RED, o(3, '@crash', ['3@crash'])) + t.txt(X[2] - W / 2 + 26, F + 96, 'paid, but not saved', o(3, '@crash')) + up(2, o(3, '@crash'));
    s += t.ok(140, 588, o(4, '@same')) + t.txt(168, 596, 'The same number: paid one time', o(4, '@same'), B) + t.no(660, 588, o(5, '@new')) + t.txt(688, 596, 'A new number: paid two times', o(6, '@two'), B);
    return { s: s };
  };
})();

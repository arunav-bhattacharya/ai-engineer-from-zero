/* Steps 11 to 20: the votes of people, the test set, the same case in the hotel, the wrong ticket, the price, the pick. */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP, tok = k.tok;
  var skel = function (x, y, ws, p, c) { return part('<path d="' + ws.map(function (w, i) { return 'M' + x + ',' + (y + i * 24) + ' h' + w; }).join(' ') + '" stroke="' + (c || '#D3D8E3') + '" stroke-width="8" stroke-linecap="round"/>', KP(p)); };
  S[11] = function () {
    var s = '', i, X = 112, sq = '', gr = '';
    for (i = 0; i < 100; i++) { var x = X + (i % 10) * 38, y = 176 + Math.floor(i / 10) * 38, r = function (f, c) { return '<rect x="' + x + '" y="' + y + '" width="32" height="32" rx="6" fill="' + f + '" stroke="' + c + '" stroke-width="1.2"/>'; }; gr += r('#F1F3F7', '#C3CAD8'); if (i < 51) sq += r('#6E86AB', '#5B7195'); }
    s += h.b(X, 146, 'Votes in 100 pairs', o(0)) + part(gr, KP(o(0))) + part(sq, KP(o('1@one'))) + h.ltag('51 votes', X, 594, o('1@one', '.')) + h.ltag('Almost a coin flip', X + 148, 594, o('2@chance', '.'));
    s += h.b(560, 146, 'Votes reward style', o('3@style'));
    s += h.sheet(560, 166, 270, 196, o(0, '4@long')) + h.b(584, 204, 'Long, clean format', o(0)) + skel(584, 232, [210, 180, 200, 150, 190], o('3@votes')) + h.badge(800, 336, 1, o('4@win'));
    s += h.sheet(860, 166, 324, 196, o(0, '4@short')) + h.b(884, 204, 'Short, does the job', o(0)) + skel(884, 232, [200], o('3@votes'));
    s += h.card(560, 396, 270, ['Asked by voters', 'their own questions'], o('5@voters', '.'), C.plum) + h.card(860, 396, 324, ["Leo's customers", 'questions about bills'], o('5@customers', '.'), C.teal) + h.b(845, 456, '≠', o('5@not'), 'middle');
    s += h.badge(580, 558, 1, o('6@shows')) + h.txt(610, 566, 'A vote shows which answer people like.', o('6@shows')) + h.badge(580, 610, 0, o('7@not')) + h.txt(610, 618, 'It does not show who does your task.', o('7@not'));
    return { s: s };
  };
  var T = [['I was charged twice for my card bill.', 'BILLING'], ['My password is wrong.', 'LOGIN'], ['Do you have a dark mode?', 'OTHER'], ['My autopay came on the wrong day.', 'BILLING']];
  S[12] = function () {
    var s = '', X = 270, W = 560;
    s += h.person('Leo', 160, 440, 1.4, o(0, '1@leo'), { pose: 'phone' }) + h.paper(X, 112, W, 372, 'The test of Leo', NAVY, o(0, '1@test')) + h.b(X + 26, 208, 'Example', o('2@examples')) + h.b(X + W - 26, 208, 'Right answer', o('3@right'), 'end');
    T.forEach(function (t, i) { var y = 258 + i * 48; s += h.txt(X + 26, y, t[0], Object.assign(o('2@examples'), { wait: k.when(2, '@realistic') + i * 260 })) + part('<text class="mono" text-anchor="end" x="' + (X + W - 26) + '" y="' + y + '">' + tok.s(t[1]) + '</text>', KP(Object.assign(o('3@right'), { wait: k.when(3, '@right') + i * 200 }))); });
    s += h.note(X + 26, 456, 'Fake data, shortened. 20 to 30 examples', o('2@fake'));
    [180, 330, 480].forEach(function (y, i) { s += h.net(980, y, .62 + i * .1, '', o(0, '4@model')) + h.ar('M842,300 C890,300 880,' + y + ' 900,' + y, [912, y], o('4@examples')) + h.tag(['5 of 5?', '5 of 5?', '5 of 5?'][i].replace(/.*/, '? right'), 1126, y, o('5@counts', '.')); });
    s += h.tag('The same examples and the same prompt', 550, 536, o('4@same', '.'));
    return { s: s };
  };
  S[13] = function () {
    var A = h.A, F = h.F, P = k.APP, s = h.lobby(0), X = 720, W = 464, g = A(6, -40), g2 = A(32, -48), W3 = [['3@guest', '4@one', 0, 0], ['5@other', '', 1, 2], ['5@two', '', 1, 3]];
    s += h.desk(k.CAST.Leo, o(0, '1@leo', '2@each')) + h.desk(P[0], o('2@each', '2@person 4@person', '5@other')) + h.desk(P[2], o('5@other', '.'));
    s += k.solid(k.draw('Trolley', g2[0], g2[1], F) + k.draw('Figure', g[0], g[1], F, { top: '#B98A5E', topD: '#9C7148', hair: '#3A2E28', cut: 'short', pants: '#4A5568', pantsD: '#3A4456' }), o('3@guest', '3@guest', 6), k.halo(g[0], g[1], 44, 22));
    s += h.tag('Front desk', 160, 624, o(0, '1@hotel 2@desk')) + h.tag('A guest at midnight', 380, 624, o('3@midnight', '3@midnight', 6));
    s += h.paper(X, 112, W, 330, 'The same case for each person', C.teal, o(0, '1@same 2@case')) + h.txt(X + 26, 210, 'Midnight. The room is not free.', o('3@room', '.'));
    [[0, '4@sent', 'sends him away', 0], [2, '5@found', 'finds a free room', 1], [3, '5@free', 'finds a free room', 1]].forEach(function (q, i) { var y = 284 + i * 62; s += part(k.draw('Figure', X + 50, y + 10, .62, P[q[0]]), KP(o(0))) + h.txt(X + 100, y - 8, q[2], o(q[1])) + h.badge(X + W - 44, y - 16, q[3], o(q[1])); });
    s += h.card(X, 480, W, ['School report', 'did not show it'], o('6@report', '.'), h.RED) + h.tag('The case showed it', X + 118, 612, o('6@case', '.'));
    return { s: s };
  };
  var cells = function (x, y, res, p, d) { return res.map(function (r, i) { return part(k.cell(x + i * 56, y, r ? 'ok' : 'bad', 46), KP(Object.assign({}, p, { now: [], wait: k.when(p.on, p.wait) + i * (d || 100) }))); }).join(''); };
  S[14] = function () {
    var s = '', X = 96, W = 1088, i, a = [1, 1, 1, 0, 1, 1, 1, 1], b = [1, 1, 1, 0, 1, 1, 0, 1], one = [1, 1, 1, 1, 1, 1, 1, 1];
    s += h.paper(X, 112, W, 246, 'Eight support tickets', C.teal, o(0, '1@test')) + h.note(1158, 155, 'Real runs on our Mac. The cross at 7 is an example place.', o('2@seven'), 'end');
    for (i = 0; i < 8; i++) s += part('<rect x="' + (437 + i * 56) + '" y="184" width="46" height="34" rx="6" fill="#DCE5F4"/>' + text(460 + i * 56, 209, i + 1, { a: 'middle' }), KP(o('1@eight', i === 3 ? '4@wrong 5@ticket' : '')));
    s += h.txt(X + 26, 262, 'Larger model', o(0)) + cells(460, 254, a, o('2@larger')) + h.b(950, 262, '7 of 8', o('2@seven')) + h.txt(X + 26, 322, 'Small model', o(0)) + cells(460, 314, b, o('3@small')) + h.b(950, 322, '6, 6 and 7 of 8', o('3@six'));
    s += part('<rect x="598" y="178" width="60" height="170" rx="10" fill="none" stroke="' + NAVY + '" stroke-width="2.4"/>', KP(o('4@wrong'))) + h.ar('M628,350 V382', [628, 394], o('5@ticket'), { a: 90 });
    s += h.msg(352, 402, ['The code by text message never arrives,', 'so I am locked out.'], o('5@ticket', '.'), { fill: '#DCE5F4' });
    s += h.card(96, 402, 220, ['OTHER', 'both models'], o('5@failed', '.'), h.RED) + h.card(850, 402, 334, ['LOGIN = ?', 'the prompt does not say'], o('6@prompt', '6@explain 6@label'), h.RED);
    s += h.sheet(96, 526, 1088, 96, o(0, '7@clearer')) + h.txt(122, 584, 'With a clearer prompt', o(0)) + cells(460, 574, one, o('7@both'), 60) + h.b(950, 582, 'Both: 8 of 8', o('7@eight'));
    return { s: s };
  };
  S[15] = function () {
    var s = '', X = 96, W = 640;
    s += h.paper(X, 112, W, 176, 'The first prompt', h.RED, o(0, '1@fault')) + h.mono(X + 26, 214, 'Classify the ticket as BILLING, LOGIN', o(0)) + h.mono(X + 26, 254, 'or OTHER. Reply with one word.', o(0));
    s += h.ar('M416,300 V330', [416, 342], o('1@prompt'), { a: 90 }) + h.paper(X, 356, W, 214, 'The clearer prompt', GREEN, o('1@prompt', '.'));
    ['BILLING', 'LOGIN', 'OTHER'].forEach(function (t, i) { s += h.mono(X + 26, 456 + i * 42, tok.k(t), o('1@prompt')) + h.txt(X + 160, 456 + i * 42, '= its meaning, in one line', o('1@prompt')); });
    s += h.net(920, 200, .62, '', o(0, '1@small')) + h.ltag('Small model', 996, 176, o(0, '1@small')) + h.ltag('Good enough', 996, 226, o('1@good', '.'));
    s += h.card(790, 330, 394, ['1. Read the wrong answers', '2. Repair the prompt', '3. Then think of a larger model'], o('2@read', '2@read'), GREEN) + h.net(920, 566, .82, '', o('2@larger', '2@larger')) + h.ltag('Costs more', 1010, 566, o('2@larger', '2@pay'));
    return { s: s };
  };
  S[16] = function () {
    var s = '', X = 96, W = 520, Z = 650, V = 534, u = 68, c = 1.38;
    s += h.paper(X, 112, W, 420, 'Price of one million tokens', C.teal, o(0, '1@price')) + h.note(X + 26, 206, 'Claude Haiku 5.5, December 2026', o('2@list'));
    s += h.b(X + 26, 252, 'Input', o(0)) + h.bar(X + 26, 268, u, 40, '#8DA3C4', '$0.10', o('2@input')) + h.b(X + 26, 352, 'Output', o(0)) + h.bar(X + 26, 368, u * 5, 40, NAVY, '$0.50', o('2@output', '2@five'));
    s += part('<rect x="' + (X + 26) + '" y="432" width="' + (W - 52) + '" height="70" rx="10" fill="none" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(X + 50, 475, 'Hidden thinking is billed as output', B), KP(o('3@hidden')));
    s += h.paper(Z, 112, V, 420, 'Wait for the first word', C.plum, o(0, '4@time')) + h.note(Z + 26, 206, 'Claude Opus 5.5, Artificial Analysis, December 2026', o('5@model'));
    s += h.b(Z + 26, 252, 'Medium effort', o(0)) + h.bar(Z + 26, 268, 19 * c, 40, '#A394B8', 'about 19 s', o('5@nineteen', '.')) + h.b(Z + 26, 352, 'Highest effort', o(0)) + h.bar(Z + 26, 368, 277 * c, 40, C.plum, '277 s', o('6@seconds', '.'));
    s += h.txt(Z + 26, 482, 'Score', o('7@score')) + h.b(Z + 130, 482, '48', o('7@score')) + h.ar('M' + (Z + 170) + ',474 H' + (Z + 220), [Z + 232, 474], o('7@eleven')) + h.b(Z + 250, 482, '59', o('7@eleven')) + h.txt(Z + 310, 482, '11 points more', o('7@eleven'));
    s += h.tag('More points, but a much longer wait', Z + V / 2, 588, o('7@higher', '.')) + h.tag('Output costs 5 times as much', X + W / 2, 588, o('2@five', '2@five'));
    return { s: s };
  };
  S[17] = function () {
    var s = '', x = [250, 560, 870], z = [1.05, .8, .55], n = ['Claude Opus 5.5', 'Claude Sonnet 5.5', 'Claude Haiku 5.5'], p = ['$140', '$70', '$3.50'], W = ['2@strongest', '3@cheaper', '3@ones'];
    s += x.map(function (q, i) { return h.net(q, 256, z[i], '', o(0, i ? '3@cheaper' + (i === 2 ? ' 4@cheapest' : '') : '2@model')) + h.tag(n[i], q, 374, o(0, i ? '3@cheaper' + (i === 2 ? ' 4@cheapest' : '') : '2@model')) + h.b(q, 424, p[i] + ' a month', o(0), 'middle'); }).join('');
    s += h.tag('First', 250, 128, o('2@first', '.')) + h.ar('M372,256 H444', [456, 256], o('3@then')) + h.ar('M650,256 H784', [796, 256], o('3@then')) + h.badge(338, 176, 1, o('2@possible')) + h.badge(640, 176, 1, o('3@examples')) + h.badge(940, 176, 1, o('4@passes'));
    s += h.tag('The task is possible', 250, 480, o('2@possible', '.')) + h.tag('The same examples', 715, 480, o('3@same', '.')) + h.ltag('Keep it', 1010, 256, o('4@keeps', '.'));
    s += h.note(1184, 514, 'Example result', o('5@test'), 'end') + h.sheet(96, 536, 1088, 92, o('5@keep', '5@setup')) + h.b(122, 590, 'Claude Haiku 5.5', o('5@cheapest')) + h.badge(400, 582, 1, o('5@test')) + h.txt(428, 590, 'passes the test of Leo', o('5@test')) + h.b(800, 590, '$3.50 a month', o('5@price')) + h.b(1158, 590, 'Dec 2026', o('5@date'), 'end');
    return { s: s };
  };
  S[18] = function () {
    var s = '', P = k.APP, d = function (x, w, p) { return h.obj('HotelCounter', x, 300, 1.5, p, { who: w }, 96, 46); };
    s += d(340, P[2], o(0, '1@people 2@one 3@first')) + d(900, P[3], o(0, '1@people 2@other'));
    s += h.badge(236, 176, 1, o('1@passed')) + h.badge(796, 176, 1, o('1@passed')) + h.tag('20 dollars an hour', 340, 390, o('2@twenty', '2@twenty 3@first')) + h.tag('40 dollars an hour', 900, 390, o('2@forty', '.')) + h.ltag('Leo takes this person', 440, 200, o('3@first', '.')) + h.note(1184, 126, 'Example pay', o('2@twenty'), 'end');
    s += h.net(200, 500, .62, '', o(0, '4@model')) + h.ltag('Claude Haiku 5.5: $3.50', 270, 500, o(0, '4@model')) + h.net(760, 500, .85, '', o(0)) + h.ltag('Claude Opus 5.5: $140', 850, 500, o(0));
    s += h.tag('A new model starts in one afternoon', 340, 600, o('5@model', '.')) + h.ar('M560,600 H680', [692, 600], o('6@test')) + h.tag('Do the test again', 810, 600, o('6@test', '.'));
    return { s: s };
  };
  S[19] = function () {
    var s = '', X = [96, 470, 844], W = 340, H = 190, Y = 236, t = ['1. Hard limits', '2. His own test', '3. The price'], w = ['2@limits', '3@test', '4@price'], c = [C.teal, NAVY, C.olive], cnt = [4, 3, 2];
    X.forEach(function (x, i) { s += h.paper(x, Y, W, H, t[i], c[i], o([0, '3@own', '4@then'][i], w[i])); for (var j = 0; j < cnt[i]; j++) { s += h.net(x + 56 + j * 76, Y + 122, .34, '', o(i ? w[i] : 0)); if (j === cnt[i] - 1) s += part('<path d="M' + (x + 32 + j * 76) + ',' + (Y + 100) + ' l48,44 m0,-44 l-48,44" stroke="' + h.RED + '" stroke-width="4" stroke-linecap="round"/>', KP(o(['2@remove', '3@enough', '4@decides'][i]))); } });
    s += h.ar('M438,330 H456', [468, 330], o('3@own')) + h.ar('M812,330 H830', [842, 330], o('4@then'));
    s += h.tag('Public scores, votes', 266, 150, o('5@scores', '.')) + h.ar('M266,172 V218', [266, 230], o('5@help'), { a: 90 }) + h.txt(400, 158, 'only for the shortlist', o('5@shortlist'));
    s += h.card(470, 462, 340, ['Read the wrong answers', 'the prompt can be wrong'], o('6@wrong', '.'), h.RED) + h.tag('Leo keeps one model', 1014, 482, o('4@decides', '4@decides'));
    s += part('<path class="wire" pathLength="1" d="M1014,508 V606 H266 V452" fill="none" stroke="' + GREEN + '" stroke-width="2.4"/><path class="tip" d="M0,0 L-13,-6.5 L-10,0 L-13,6.5 Z" transform="translate(266 440) rotate(-90)" fill="' + GREEN + '"/>', { on: 7, wait: '@again', cls: 'draw keep' }) + h.tag('New model or new price: test again', 640, 606, o('7@test', '.'));
    return { s: s };
  };
  S[20] = function () {
    var s = '', X = 270, W = 914;
    s += h.person('Leo', 160, 440, 1.4, o(0, '1@page'), { pose: 'phone' }) + h.win(X, 112, W, 330, 'Terminal', 'code', o(0, '1@run')) + h.mono(X + 26, 210, tok.d('$') + ' uv run python w02/compare_models.py'.replace('w02/', ''), o('1@run'));
    s += h.mono(X + 26, 262, 'qwen3.5:4b: ' + tok.n('6 of 8') + ' right | middle wait 0.12s', o('1@comparison')) + h.note(X + 26, 412, 'Real run on our Mac, shortened. Your numbers can be different.', o('1@mac'));
    s += part('<rect x="' + (X + 16) + '" y="300" width="' + (W - 32) + '" height="76" rx="10" fill="#F6E9E4"/>' + k.mono(X + 26, 332, tok.k('WRONG') + '  The code by text message never') + k.mono(X + 26, 364, '       arrives ...  -> OTHER'), KP(o('2@wrong')));
    s += h.card(X, 486, 600, ['Does the prompt explain LOGIN?'], o('2@prompt', '.'), GREEN);
    return { s: s };
  };
})();

/* Steps 1 to 10: the two prices, five points and effort, the hard limits, the hotel, the benchmark, the votes. */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP;
  S[1] = function () {
    var s = h.person('Leo', 160, 480, 1.4, o(0, '1@leo'), { pose: 'phone' });
    s += h.win(262, 112, 350, 420, 'Support bot', 'chat', o(0, '1@bot')) + h.msg(0, 184, ['Why is there a late fee', 'on my statement?'], o(0), { right: 598 }) + h.msg(276, 280, ['. . .'], o(0)) + part(k.input(278, 470, 318), KP(o(0)));
    s += h.tag('10,000 replies a month', 437, 578, o('1@ten', '.'));
    s += h.paper(660, 112, 524, 420, 'Cost of one month', C.teal, o(0, '2@job'));
    s += h.net(730, 262, .5, '', o(0, '2@model')) + h.b(796, 246, 'Claude Haiku 5.5', o(0)) + h.bar(796, 264, 6, 40, C.teal, '$3.50', o('2@three', '.'));
    s += h.net(736, 420, .62, '', o(0, '3@another')) + h.b(812, 404, 'Claude Opus 5.5', o(0)) + h.bar(812, 422, 240, 40, NAVY, '$140', o('3@costs', '.'));
    return { s: s + h.note(922, 566, 'List prices, December 2026. Bars to scale.', o('3@costs'), 'middle') };
  };
  S[2] = function () {
    var who = [k.APP[1], k.APP[0], k.APP[2]], s = h.person('Leo', 180, 500, 1.4, o(0, '3@he'));
    who.forEach(function (w, i) { s += h.person(w, 400 + i * 120, 500, 1.4, o(0, '1@colleagues'), { flip: 1 }, 0); });
    s += h.tag('Colleagues', 520, 540, o(0, '1@colleagues')) + part(k.bubble(520, 270, 'Take the famous one!', 520), o('1@talk', '.'));
    s += h.net(940, 220, 1.05, 'n2', o('1@famous', '1@model')) + h.tag('Famous model', 940, 340, o('1@famous', '1@model')) + h.tag('Feels safe', 750, 220, o('1@safe', '1@safe 2@feeling'));
    s += h.card(780, 400, 340, ['No test, no proof'], o('2@test', '.'), h.RED);
    s += h.card(780, 490, 340, ['The cheapest model', 'that is good enough?'], o('3@cheapest', '3@cheapest 4@question'));
    return { s: s };
  };
  S[3] = function () {
    var s = '', n = [['Fast', 440], ['Cheap', 700], ['Best answers', 960]], X = 360, W = 800, R = [['Quality', 'How good are the answers?', '3@answers'], ['Cost', 'What does one request cost?', '4@request'], ['Wait', 'How long does the user wait?', '5@user'], ['Window', 'Does the longest prompt fit?', '6@prompt'], ['Privacy', 'Can this data leave the company?', '7@data']];
    n.forEach(function (q, i) { s += h.net(q[1], 158, .5, '', o(0, '1@model')) + h.ltag(q[0], q[1] + 50, 158, o(i ? '1@best' : 0, '1@best')); });
    s += h.person('Leo', 200, 480, 1.4, o(0, '2@leo'), { pose: 'phone' });
    s += h.paper(X, 244, W, 372, 'Five points for this task', NAVY, o(0, '2@five'));
    R.forEach(function (r, i) { var y = 346 + i * 54; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 31) + '" width="' + (W - 24) + '" height="44" rx="8"/>' + text(X + 230, y, r[1]), KP(o(r[2], '.'))) + h.b(X + 26, y, r[0], Object.assign(o('2@five'), { wait: k.when(2, '@five') + i * 180 })); });
    return { s: s };
  };
  S[4] = function () {
    var s = '', X = 96, Z = 560, sc = 13.5, row = function (y, n, t, v, c, p) { return h.txt(Z + 26, y, n, o('3@always')) + h.bar(Z + 26, y + 14, t * sc, 34, c, v, p); };
    s += h.win(X, 112, 400, 300, 'Settings of the model', 'model', o(0, '1@point')) + h.b(X + 28, 212, 'Effort', o('1@effort', '.'));
    s += part('<path d="M130,262 H456" stroke="#D3D8E3" stroke-width="8" stroke-linecap="round"/><path d="M130,262 H290" stroke="' + NAVY + '" stroke-width="8" stroke-linecap="round"/><circle cx="290" cy="262" r="14" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/>' + text(130, 308, 'low') + text(456, 308, 'max', { a: 'end' }), KP(o('1@effort')));
    s += h.txt(X + 28, 374, 'How much it thinks first', o('2@setting', '.'));
    s += h.ltag('Better answer: possible', X, 460, o('3@better', '.')) + h.ltag('Longer wait: always', X, 516, o('3@longer', '.'));
    s += h.paper(Z, 112, 624, 416, 'Wait for one answer', C.teal, o('3@always', '3@wait 4@measured')) + h.note(1158, 155, 'Real runs on our Mac', o('4@mac'), 'end');
    s += row(208, 'Small model, no thinking', .9, '0.9 s', C.teal, o('5@answer', '.')) + row(308, 'Small model, with thinking', 29, '29 s', NAVY, o('6@thinking', '.')) + row(408, 'Larger model, with thinking', 14, '14 s', C.olive, o('7@larger', '.'));
    s += h.tag('Model', 640, 596, o('8@model', '.')) + h.txt(700, 604, '+', o('8@effort')) + h.tag('Effort level', 800, 596, o('8@effort', '.')) + h.ar('M886,596 H930', [942, 596], o('9@one')) + h.tag('for one task', 1030, 596, o('9@task', '.'));
    return { s: s };
  };
  S[5] = function () {
    var s = '', x = [96, 472, 848], w = 336, T = ['1. The data', '2. The window', '3. The features'], W = ['3@data', '5@window', '7@features'], c = [C.teal, C.plum, C.olive];
    s += h.person('Leo', 160, 236, 1.05, o(0, '1@leo'), {}, 0) + [0, 1, 2, 3].map(function (i) { return h.net(330 + i * 130, 180, .5, '', o(0, i === 3 ? '1@cannot' : '1@models')); }).join('');
    s += part('<path d="M676,142 L764,218 M764,142 L676,218" stroke="' + h.RED + '" stroke-width="4" stroke-linecap="round"/>', KP(o('1@cannot'))) + h.ltag('Pass', 880, 180, o('2@pass', '.')) + h.ltag('Fail', 980, 180, o('2@fail', '.'));
    T.forEach(function (t, i) { s += h.paper(x[i], 286, w, 330, t, c[i], o(0, W[i])); });
    s += [['Can the data', 'leave the company?', '4@private'], ['Does the', 'longest prompt fit?', '5@window'], ['Can the model', 'do what the bot needs?', '8@bot']].map(function (q, i) { return h.txt(x[i] + 26, 386, q[0], o(0, '', q[2])) + h.txt(x[i] + 26, 422, q[1], o(0, '', q[2])); }).join('') + h.b(x[0] + 26, 386, 'Private data', o('4@private')) + h.badge(x[0] + 42, 436, 1, o('4@local')) + h.txt(x[0] + 72, 444, 'Local model', o('4@local')) + h.badge(x[0] + 42, 492, 1, o('4@vendor')) + h.txt(x[0] + 72, 500, 'Cleared vendor', o('4@vendor')) + h.badge(x[0] + 42, 548, 0, o('4@cleared')) + h.txt(x[0] + 72, 556, 'Each other vendor', o('4@cleared'));
    s += part('<rect x="' + (x[1] + 28) + '" y="366" width="280" height="150" rx="10" fill="none" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="7 6"/>', KP(o('5@window'))) + part('<rect x="' + (x[1] + 38) + '" y="376" width="260" height="84" rx="7" fill="#DCE5F4"/>' + text(x[1] + 168, 426, 'Longest prompt', { a: 'middle' }), KP(o('6@prompt'))) + part('<rect x="' + (x[1] + 38) + '" y="466" width="260" height="40" rx="7" fill="#E1ECE2"/>' + text(x[1] + 168, 494, 'Reply', { a: 'middle' }), KP(o('6@reply'))) + h.b(x[1] + 168, 566, 'Both must fit', o('6@fit'), 'middle');
    s += h.net(x[2] + 80, 420, .5, '', o('8@bot')) + h.ar('M' + (x[2] + 126) + ',420 H' + (x[2] + 160), [x[2] + 172, 420], o('8@call')) + part(k.icon('code', x[2] + 200, 420, 1.3) + text(x[2] + 228, 428, 'function', B), KP(o('8@functions'))) + h.txt(x[2] + 26, 512, 'Can the model call', o('8@support')) + h.txt(x[2] + 26, 546, 'a function?', o('8@support'));
    return { s: s };
  };
  S[6] = function () {
    var s = '', x = [202, 490, 780, 1078], n = ['nomic-embed-text', 'Claude Haiku 5.5', 'Claude Sonnet 5.5', 'Claude Opus 5.5'];
    n.forEach(function (t, i) { s += i ? h.net(x[i], 214, .8, '', o(0, '4@models')) + h.tag(t, x[i], 308, o(0, '4@models')) : h.net(x[0], 214, .8, '', o(0, '1@one 3@out')) + h.tag(t, x[0], 308, o(0, '1@one')); });
    s += h.tag('For search', x[0], 120, o('1@search', '.')) + h.msg(96, 350, ['late fee'], o('2@text'), { fill: '#DCE5F4' }) + h.ar('M' + 154 + ',402 V424', [154, 436], o('2@numbers'), { a: 90 }) + h.mono(96, 466, '0.12 -0.40 ...', o('2@numbers')) + h.note(96, 496, 'Example numbers', o('2@numbers')) + h.tag('It cannot chat', 190, 540, o('2@cannot', '.'));
    s += part('<path d="M132,166 L248,262 M248,166 L132,262" stroke="' + h.RED + '" stroke-width="5" stroke-linecap="round"/>', KP(o('3@out'))) + h.tag('Out', 190, 596, o('3@out', '.'));
    s += part('<path class="wire" pathLength="1" d="M384,350 V370 H1176 V350" fill="none" stroke="' + NAVY + '" stroke-width="2.4"/>', { on: 4, wait: '@shortlist', cls: 'draw keep' }) + h.tag('The shortlist of Leo', 780, 402, o('4@shortlist', '.')) + h.tag('Two to four models', 780, 456, o('5@four', '.'));
    s += h.tag('1. Hard limits', 610, 556, o(0, '6@limits')) + h.ar('M704,556 H752', [764, 556], o(0)) + h.tag('2. Quality', 840, 556, o(0, '6@quality'));
    return { s: s };
  };
  // the lobby of the hotel, with the counter; A gives a point on its floor
  var X0 = 352, Y0 = 398, F = 1.45, A = h.at(X0, Y0, F);
  k.h.lobby = function (hour) { return h.place('HotelLobby', X0, Y0, F, o(0), { hour: hour || 0 }); };
  k.h.desk = function (who, p) { var q = A(-14, 14); return h.obj('HotelCounter', q[0], q[1], F, p, who ? { who: who } : {}, 84, 42); };
  k.h.A = A; k.h.F = F;
  S[7] = function () {
    var s = h.lobby(300) + h.desk('', o(0, '1@front')), P = k.APP, X = 700, W = 484, up = [[-30, -34], [0, -34], [30, -34], [60, -34]];
    var l = A(-20, 35); s = h.lobby(300) + h.desk(k.CAST.Leo, o(0, '1@leo 1@front'));
    up.forEach(function (u, i) { var q = A(u[0], u[1]); s += h.fig(P[i], q[0], q[1], F, i === 1 ? o('2@four', '2@four 4@man', '5@report') : o('2@four', '2@four 6@people')); });
    s += h.tag('Leo and the front desk', 230, 624, o(0, '1@leo'));
    s += h.paper(X, 112, W, 420, 'Front desk, at night', C.teal, o(0, '1@night')) + h.note(X + 26, 206, 'Must speak English', o('3@must')) + h.note(X + W - 26, 206, 'School report', o('5@report'), 'end');
    P.forEach(function (p, i) { var y = 276 + i * 74; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 52) + '" width="' + (W - 24) + '" height="66" rx="8"/>' + k.draw('Figure', X + 60, y + 6, .66, p), KP(o('2@people', i === 1 ? '4@man' : '6@three')));
      s += i === 1 ? h.txt(X + 120, y - 12, 'No English', o('4@not')) + h.badge(X + 290, y - 20, 0, o('4@out')) + h.txt(X + W - 26, y - 12, 'very good', o('5@good'), { a: 'end' }) : h.txt(X + 120, y - 12, 'English', o('3@speak')) + h.badge(X + 290, y - 20, 1, o('3@speak')); });
    s += h.tag('Out', 760, 574, o('4@out', '4@out 5@result')) + h.tag('Three people = the shortlist', 1010, 574, o('6@shortlist', '.'));
    return { s: s };
  };
  S[8] = function () {
    var s = '', X = 96, Z = 560, i;
    s += h.paper(X, 112, 380, 300, 'Benchmark', C.plum, o(0, '1@benchmark')) + h.txt(X + 26, 214, 'The same questions', o('2@fixed', '.')) + h.txt(X + 26, 262, 'for each model,', o('2@fixed')) + h.txt(X + 26, 310, 'open to all people', o('2@public', '.')) + h.b(X + 26, 370, 'Result: a score', o('2@score', '.'));
    s += h.card(X, 452, 380, ['Problem 1', 'The test gets too easy'], o('3@two', '3@problems 4@easy'), h.RED) + h.card(X, 560, 380, ['Problem 2'], o('3@problems', '3@problems'), h.RED);
    s += h.paper(Z, 112, 624, 420, 'A famous test: MMLU, 57 subjects', C.teal, o(0, '5@test'));
    for (i = 0; i < 5; i++) { var y = 196 + i * 58; s += part('<g transform="translate(' + (Z + 56) + ' ' + (y + 17) + ') scale(.32)">' + k.net('') + '</g><rect x="' + (Z + 100) + '" y="' + y + '" width="440" height="34" rx="6" fill="#EEF0F4"/>', KP(o(0))) + part('<rect x="' + (Z + 100) + '" y="' + y + '" width="' + 440 * .915 + '" height="34" rx="6" fill="#6E86AB"/>', KP(Object.assign(o('5@all'), { wait: k.when(5, '@all') + i * 120 }))); }
    s += part('<path d="M' + (Z + 100 + 396) + ',184 V486" stroke="' + h.RED + '" stroke-width="2.4" stroke-dasharray="7 6"/>' + text(Z + 496, 514, '90%', { a: 'middle', s: h.bold }), KP(o('5@ninety'))) + h.note(872, 566, 'Not to scale: all are above 90%', o('5@ninety'), 'middle');
    s += h.tag('Who is the best? The test cannot say', 872, 606, o('6@rank', '.'));
    return { s: s };
  };
  S[9] = function () {
    var s = '', y = 178, i, cell = function (x, y0, p) { return [0, 1, 2, 3].map(function (i) { return part(k.cell(x + i * 50, y0, 'ok', 40), KP(Object.assign({}, p, { now: [], wait: k.when(p.on, p.wait) + i * 130 }))); }).join(''); };
    s += h.paper(96, 112, 270, 150, 'Test questions', C.plum, o(0, '1@questions')) + part(k.page(150, 222, .8) + k.page(200, 222, .8) + k.page(250, 222, .8), KP(o(0)));
    s += h.ar('M378,190 H446', [458, 190], o('1@get')) + h.paper(470, 112, 270, 150, 'Training data', h.RED, o(0, '1@training')) + part(k.page(524, 222, .8) + k.page(574, 222, .8), KP(o(0))) + part(k.page(624, 222, .8, NAVY) + k.page(674, 222, .8, NAVY), KP(o('1@into')));
    s += h.ar('M752,190 H820', [832, 190], o('2@then')) + h.net(920, 190, .8, '', o(0, '2@score')) + h.ltag('Good score', 1016, 162, o('2@score', '.')) + h.ltag('Memory?', 1016, 218, o('2@memory', '.'));
    s += h.ltag('New math questions: up to 8 points lower', 96, 312, o('3@new', '3@new 3@points'));
    s += h.paper(96, 362, 560, 214, 'Four checks on our Mac', C.teal, o(0, '4@first 4@problem')) + h.txt(122, 474, 'Small model', o(0, '5@small')) + cell(330, 466, o('5@small')) + h.b(540, 474, '4 of 4', o('5@four')) + h.txt(122, 532, 'Larger model', o(0, '5@larger')) + cell(330, 524, o('5@larger')) + h.b(540, 532, '4 of 4', o('5@four'));
    s += h.tag('No difference: it cannot choose', 376, 616, o('6@cannot', '.'));
    s += h.card(720, 380, 464, ['A benchmark can', 'help with the shortlist'], o('7@helps', '.'), GREEN) + h.badge(1140, 427, 1, o('7@shortlist')) + h.card(720, 500, 464, ['A benchmark cannot', 'test your task'], o('8@not', '.'), h.RED) + h.badge(1140, 547, 0, o('8@task'));
    return { s: s };
  };
  S[10] = function () {
    var s = '', X = 270, i;
    s += h.person(k.APP[2], 170, 480, 1.4, o(0, '2@person'), { pose: 'phone' }, 'A voter') + h.win(X, 112, 480, 430, 'Arena', 'chat', o(0, '1@people 2@arena'));
    s += h.sheet(X + 20, 182, 210, 220, o('2@sees', '2@answers')) + h.sheet(X + 250, 182, 210, 220, o('2@sees', '2@answers 2@better')) + h.b(X + 40, 222, 'Answer A', o('2@answers')) + h.b(X + 270, 222, 'Answer B', o('2@answers'));
    [0, 1].forEach(function (j) { s += part('<path d="' + [252, 280, 308, 336, 364].map(function (y, i) { return 'M' + (X + 40 + j * 230) + ',' + y + ' h' + [160, 130, 150, 100, 140][(i + j) % 5]; }).join(' ') + '" stroke="#D3D8E3" stroke-width="8" stroke-linecap="round"/>', KP(o('2@answers'))); });
    s += h.txt(X + 240, 446, 'No names', o('2@names', '.'), { a: 'middle' }) + part('<rect x="' + (X + 270) + '" y="466" width="170" height="48" rx="9" fill="' + NAVY + '"/>' + text(X + 355, 498, 'B is better', { a: 'middle', s: 'fill:#fff;font-weight:650' }), KP(o('2@votes')));
    s += h.paper(800, 112, 384, 240, 'Rating of the models', C.teal, o('3@millions', '3@rating')) + h.row(800, 212, 384, 'First model', '1527', o('3@rating', '4@first')) + h.row(800, 264, 384, 'Second model', '1520', o('3@rating')) + h.row(800, 320, 384, 'Lead', '7 points', o('4@lead', '.')) + h.note(1184, 386, 'Text board of Arena, November 2026', o('4@points'), 'end');
    s += h.card(800, 430, 384, ['How many wins', 'in 100 votes?'], o('5@guess', '5@guess 6@often'));
    return { s: s };
  };
})();

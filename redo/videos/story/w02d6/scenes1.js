/* Steps 1 to 8: the empty line, two feelings, the hotel (one time), the way to a model, the hard limits, public scores, the test. */
(function () {
  var k = KIT, S = k.S, h = k.h, w = k.work, o = h.o, T = k.tokd, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP;
  S[2] = function () {
    var s = h.person('Leo', 552, 480, 1.7, o(0, '1@leo'));
    s += w.phone(96, 106, 244, o(0, '1@support'), { name: 'Support bot' }) + w.chat(96, 106, 244, [{ t: 'Ask me about your bill', o: o('1@support') }, { me: 1, t: 'Why is there a late fee?', o: o('3@questions', '3@bills') }]);
    s += h.file(364, 112, 376, 'settings.py', [['BOT = ' + T.s('"card-bills"')], ['MODEL = ' + T.s('""'), { now: ['2@empty'] }], ['EFFORT = ' + T.s('"none"')]], { on: 0, now: ['1@settings'] }) + h.tag('10,000 answers a month', 552, 580, o('3@ten', '.'));
    s += h.paper(764, 112, 420, 420, 'Cost of one month', C.teal, o('3@month'));
    s += part(k.logo('claude', 808, 222, 30), KP(o('4@claude'))) + h.b(836, 230, 'Claude Haiku 5.5', o('4@claude', '4@haiku')) + h.bar(790, 258, 6, 44, C.teal, '$3.50', o('4@three', '.'));
    s += part(k.logo('claude', 808, 382, 30), KP(o('5@claude'))) + h.b(836, 390, 'Claude Opus 5.6', o('5@claude', '5@opus')) + h.bar(790, 418, 240, 44, NAVY, '$140', o('5@cost', '.'));
    return { s: s + h.note(974, 574, 'List prices, December 2026. Bars to scale.', o('4@three'), 'middle') };
  };
  S[3] = function () {
    var X = 96, s = w.pr(X, 108, 1088, 350, 'A model for the support bot', 12, { on: 0, now: ['1@pull'] }), row = function (n, i, a, p, q) { return w.comment(X + 20, 172 + i * 94, 1048, n, [[a, '', q]], p); };
    s += row('leo', 0, 'Which model do we use?', o(0), o(0, '1@asks')) + row('kate', 1, 'Take the famous model. It is the best.', o('2@teammate'), o('2@famous', '.')) + row('max', 2, 'Take the cheap one.', o('3@teammate'), o('3@cheap', '.'));
    s += h.tag('A feeling: nobody tried it with real messages', 640, 486, o('4@feelings', '4@feelings 4@nobody'));
    s += h.duo(96, 520, 340, 'Too small', 'Wrong answers', o('5@small', '5@small'), h.RED, {}, o('5@wrong')) + h.duo(470, 520, 340, 'Too large', 'Money for nothing', o('6@large', '6@large'), h.RED, {}, o('6@money')) + h.duo(844, 520, 340, 'Good enough', 'And the cheapest', o('7@cheapest', '7@good'), GREEN, {}, o('7@cheapest'));
    return { s: s, dy: 2 };
  };
  // the lobby of the hotel, with the counter; A gives a point on its floor
  var X0 = 352, Y0 = 398, F = 1.45, A = h.at(X0, Y0, F);
  k.h.lobby = function (hour) { return h.place('HotelLobby', X0, Y0, F, o(0), { hour: hour || 0 }); };
  k.h.desk = function (who, p) { var q = A(-14, 14); return h.obj('HotelCounter', q[0], q[1], F, p, who ? { who: who } : {}, 84, 42); };
  k.h.A = A; k.h.F = F;
  var FACE = ['Mia', 'Max', 'Daniel', 'Sam'];      // the drawings that play the four people (cv.py people)
  S[4] = function () {
    var s, P = k.APP, X = 700, W = 484, up = [[-30, -34], [0, -34], [30, -34], [60, -34]];
    s = h.lobby(300) + h.desk(k.CAST.Leo, o(0, '1@leo 2@front'));
    up.forEach(function (u, i) { var q = A(u[0], u[1]); s += h.fig(P[i], q[0], q[1], F, i === 1 ? o('2@four', '2@four 4@man', '5@report') : o('2@four', '2@four 5@result')); });
    s += h.tag('Leo at the front desk', 230, 624, o(0, '1@leo'));
    s += h.paper(X, 112, W, 420, 'Front desk, at night', C.teal, o('2@four', '2@night')) + h.note(X + 26, 206, 'Must speak English', o('3@must')) + h.note(X + W - 26, 206, 'School report', o('5@report'), 'end');
    P.forEach(function (p, i) { var y = 276 + i * 74; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 52) + '" width="' + (W - 24) + '" height="66" rx="8"/>' + k.ink.portrait(X + 60, y + 10, .7, FACE[i], 1, {}), KP(o('2@people', i === 1 ? '4@man' : '')));
      s += i === 1 ? h.txt(X + 120, y - 12, 'No English', o('4@not')) + h.badge(X + 290, y - 20, 0, o('4@out')) + h.txt(X + W - 26, y - 12, 'very good', o('5@good'), { a: 'end' }) : h.txt(X + 120, y - 12, 'English', o('3@speak')) + h.badge(X + 290, y - 20, 1, o('3@speak')); });
    s += h.tag('Out', 760, 574, o('4@out', '4@out 5@result')) + h.tag('Three people are left', 1010, 574, o('5@change', '.'));
    return { s: s };
  };
  S[5] = function () {
    var A = h.A, F = h.F, P = k.APP, s = h.lobby(0), X = 720, W = 464, g = A(6, -40), g2 = A(32, -48);
    s += h.desk(P[0], o(0, '1@each 3@one', '4@other')) + h.desk(P[2], o('4@other', '.', '4@passed')) + h.desk(P[3], o('4@passed', '. 5@took'));
    // the guest goes to the door when the first person sends him away, and comes again for the other two
    s += part('<g id="gu5">' + k.halo(g[0], g[1], 44, 22) + k.draw('Trolley', g2[0], g2[1], F) + k.draw('Figure', g[0], g[1], F, { who: 'cu21' }) + '</g>', KP(o('2@guest', '2@guest')));
    s += h.tag('Front desk', 160, 624, o(0, '1@desk')) + h.tag('A guest at midnight', 380, 624, o('2@midnight', '2@midnight'));
    s += h.paper(X, 112, W, 330, 'The same case for each person', C.teal, o(0, '1@same')) + h.txt(X + 26, 210, 'Midnight. The room is not free.', o('2@room', '.'));
    [[0, '3@sent', 'sends him away', 0], [2, '4@found', 'finds a free room', 1], [3, '4@free', 'finds a free room', 1]].forEach(function (q, i) { var y = 284 + i * 62; s += part(k.ink.portrait(X + 52, y + 10, .6, FACE[q[0]], 1, {}), KP(o(0))) + h.txt(X + 100, y - 8, q[2], o(q[1])) + h.badge(X + W - 44, y - 16, q[3], o(q[1])); });
    s += h.duo(X, 466, 222, '40 dollars', 'for one hour', o('5@less'), C.grey) + h.duo(X + 242, 466, 222, '20 dollars', 'Leo: yes', o('5@less', '5@took'), k.GREEN, B, o('5@took')) + [2, 3].map(function (f, i) { return part(k.ink.portrait(X + 194 + i * 242, 526, .42, FACE[f], 1, {}), KP(o('5@less'))); }).join('') + h.note(X, 596, 'Example pay for one hour. Both passed the test.', o('5@less'));
    return { s: s, go: { 3: function (mv) { var t = k.when(3, '@sent', 0), d = [-112, -84]; k.fly('gu5', mv, [[0, [0, 0], 1], [t, [0, 0], 1, 'cubic-bezier(.45,0,.2,1)'], [t + 1000, d, 1], [t + 1300, d, 0]]); }, 4: function (mv) { k.fly('gu5', mv, [[0, [0, 0], 0], [400, [0, 0], 1]]); }, 5: function (mv) { k.fly('gu5', mv, [[0, [0, 0], 1]]); } } };
  };
  S[6] = function () {
    var s = '', R = [['To speak English', 'He does not: he is out', 'A hard limit', 'A model passes it, or it is out', 2, '@english', '@limit', '@out'], ['The school report', 'Very good', 'A public score', 'Good to read, but it does not decide', 3, '@school', '@public', '@good'], ['The guest at midnight', 'The same case for each person', 'A test', 'With your own messages', 4, '@guest', '@test', '@own'], ['The pay', 'For one hour', 'The price', 'For the tokens of each answer', 5, '@pay', '@price', '@price']];
    s += h.b(96, 126, 'The hotel', o(0)) + h.b(684, 126, 'The model', o(0, '1@model'));
    R.forEach(function (r, i) { var y = 146 + i * 105, q = r[4]; s += h.duo(96, y, 440, r[0], r[1], { on: 0, now: [q + r[5]] }, C.sand) + h.ar('M550,' + (y + 47) + ' H656', [668, y + 47], { on: q, wait: r[6] }) + h.duo(684, y, 500, r[2], r[3], { on: q, now: [q + r[6]], wait: r[6] }, NAVY, {}, { on: q, wait: r[7] }); });
    s += h.tag('1. Limits', 440, 604, o('6@limits', '.')) + h.ar('M508,604 H560', [572, 604], o('6@test')) + h.tag('2. Test', 630, 604, o('6@test', '.')) + h.ar('M686,604 H738', [750, 604], o('6@price')) + h.tag('3. Price', 812, 604, o('6@price', '.'));
    return { s: s, dy: 4 };
  };
  S[8] = function () {
    var s = '', c = function (y, n, p, g) { return h.b(676, y + 8, n, o(0 + 2)) + [0, 1, 2, 3].map(function (i) { return part(k.cell(872 + i * 54, y, 'ok', 44), KP({ on: 3, wait: k.when(3, p) + i * 90 })); }).join('') + part('<rect class="hl" x="1080" y="' + (y - 23) + '" width="92" height="46" rx="8"/>' + text(1126, y + 8.4, '4 of 4', { a: 'middle', s: h.bold }), KP({ on: 3, now: [g], wait: p })); };
    s += h.win(96, 112, 1088, 214, 'A public list, December 2026', 'web', { on: 0, off: 2, now: ['1@websites'] }) + [['1', 'Claude Fable 5.2', '65'], ['2', 'Claude Opus 5.5', '59']].map(function (r, i) { return part(text(130, 220 + i * 54, r[0]) + text(190, 220 + i * 54, r[1], B) + text(1150, 220 + i * 54, r[2], { a: 'end', s: h.bold }), KP({ on: 0, off: 2, now: i ? [] : ['1@best'] })); }).join('');
    s += h.paper(96, 112, 524, 250, 'Four short orders', C.grey, o(2, '2@four')) + ['Use no capital letters', 'Use at most 12 words', 'Use the words “due date”', 'Return only JSON'].map(function (q, i) { return h.row(96, 212 + i * 44, 524, q, '', o('2@orders', i ? '' : '2@capital')); }).join('');
    s += h.paper(652, 112, 532, 250, 'Which model is better?', C.teal, o(2, '4@better')) + c(214, 'qwen3.5:4b', '@four', '3@small') + c(280, 'qwen3.5:9b', '@larger', '3@larger') + h.tag('Too easy', 918, 336, o('4@easy', '.'));
    s += h.duo(96, 398, 346, 'Benchmark', 'A public test, often easy', o('5@tests', '5@benchmark'), h.RED, {}, o('5@problem')) + h.duo(467, 398, 346, 'In the training data?', 'The model knows it', o('6@questions', '6@training'), h.RED, {}, o('6@knows')) + h.duo(838, 398, 346, 'Arena: votes', 'People like long answers', o('7@arena', '7@vote'), h.RED, {}, o('8@long'));
    s += h.tag('None of them asks the questions of Leo’s customers', 640, 560, o('8@questions', '.'));
    return { s: s, dy: 14 };
  };
  S[9] = function () {
    var s = '', q = function (a, b) { return '    (' + T.s('"' + a + '"') + ', ' + T.s('"' + b + '"') + '),'; };
    s += h.file(96, 112, 1088, 'compare_models.py', [['TICKETS = [', { now: ['1@list'] }], [q('I was charged twice for my card bill.', 'BILLING'), { on: 3, now: ['3@message', '4@billing'], wait: '@writes' }], [q('I cannot sign in. The app says that my password is wrong.', 'LOGIN'), { on: 5, now: ['5@message', '5@login'], wait: '@adds' }], [T.c('    # six more, for example: "Do you have a dark mode?", "OTHER"'), { on: 6, now: ['6@eight'], wait: '@eight' }], [']']], { on: 0, now: [] });
    s += h.txt(96, 432, 'The three groups:', o('2@sort')) + h.ltag('BILLING', 310, 424, o('2@bill', '2@bill 4@billing')) + h.ltag('LOGIN', 440, 424, o('2@login', '2@login 5@login')) + h.ltag('OTHER', 546, 424, o('2@other', '2@other'));
    s += h.duo(96, 490, 320, 'The same 8 messages', 'And the same prompt', o('7@each', '7@messages'), NAVY, {}, o('7@prompt')) + h.ar('M430,524 H502', [514, 512], o('7@model')) + h.ar('M430,550 H502', [514, 562], o('7@model'));
    s = s.replace('M430,524 H502', 'M430,524 L502,513').replace('M430,550 H502', 'M430,550 L502,561');
    s += [['qwen3.5:4b', 'small', 500], ['qwen3.5:9b', 'larger', 574]].map(function (r) { return part('<rect class="hl" x="522" y="' + (r[2] - 34) + '" width="300" height="68" rx="13"/><rect class="sheet" x="528" y="' + (r[2] - 28) + '" width="288" height="56" rx="10"/>' + k.logo('qwen', 558, r[2], 26) + text(584, r[2] + 8.4, r[0], B) + text(796, r[2] + 8.4, r[1], { a: 'end', c: 'k' }), KP(o('7@model'))); }).join('');
    s += h.duo(884, 490, 300, 'The goal', '7 of 8 must be right', o('8@goal', '8@goal 8@seven'), GREEN, {}, o('8@seven'));
    return { s: s, dy: 4 };
  };
})();

/* Steps 1 to 8: one big prompt, the desks of the bank, five patterns, routing, three checks, the lead model, the head of the team, the price. */
(function () {
  var k = KIT, S = k.S, t = k.t, L = t.L, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, NI = k.CAST.Nina, BLUE = '#DCE5F4', SAND = '#F0EDE6', P2 = function (h, q) { return k.part(h, t.KP(q)); };
  // the people of the bank: they have no name
  var ONE = t.MAN, TWO = t.WOM, TRE = { top: '#B98D5E', topD: '#9A7248', hair: '#3A2C26', cut: 'crop', skin: '#A97C5F', skinD: '#946A50', wears: 'shirt', pants: '#5B6478', pantsD: '#4A5265' }, FOR = { top: '#8E7BA3', topD: '#746189', hair: '#8A8F9C', cut: 'bob', wears: 'cardigan', pants: '#4A4F5E', pantsD: '#3B404D' };
  t.TEAM = [ONE, TWO, TRE, FOR];
  // a clerk behind a desk in a room; u, v: the desk; f: options of the desk
  t.clerk = function (g, u, v, who, q, f, fig) { var p = t.at(g, u, v); return t.who(g, u - 4, v + 24, who, q, Object.assign({ flip: 1 }, fig)) + k.solid(k.draw('TrayDesk', p[0], p[1], g.f, f || {}), t.KP(typeof q === 'string' ? q.split(' ')[0] : q)); };
  // a small model with its name in a card; (x, y) the middle
  t.mod = function (x, y, w, s, q, c) { var z = typeof q === 'object' ? Object.assign({}, q, { now: [] }) : typeof q === 'number' ? q : q.split(' ').filter(function (e, i) { return !i || e[0] === '>'; }).map(function (e, i) { return i || e.indexOf('@') < 0 || e.slice(-1) === '~' ? e : e + '~'; }).join(' '); return t.box(x - w / 2, y - 32, w, 64, q, c ? 'fill:' + c : '') + P2(k.icon('model', x - w / 2 + 32, y, 1.15), z) + t.txt(x - w / 2 + 60, y + 8, s, z, B); };

  S[1] = function () {
    var s = '', J = [['Label the question', '@label'], ['Look things up', '@looked'], ['Write the reply', '@wrote'], ['Check the reply', '@checked']], X = 262;
    s += t.man(NI, 158, 470, 1.4, '0 1@nina', { pose: 'phone' }, 'Nina') + t.win(X, 104, 400, 480, 'Bill bot', 'chat', '0 1@bot');
    s += t.msg(0, 176, ['Why was I charged a late', 'fee this month?'], '2@why', { fill: BLUE, right: X + 384 }) + t.box(X + 24, 290, 290, 92, '3@reply', 'fill:' + SAND) + t.lines(X + 46, 316, [240, 210, 120], '3@reply~', '#8793AC') + t.no(X + 314, 290, '3@wrong~') + t.ltag('Wrong', X + 24, 416, '3@wrong');
    s += t.a(670, 300, 736, 300, '4@prompt~') + t.paper(750, 104, 434, 330, 'One big prompt', '4@prompt', NAVY);
    s += J.map(function (q, i) { var y = 206 + i * 56; return t.row(750, y, 434, q[0], '', '5' + q[1]) + t.txt(1150, y, '?', { on: 6, wait: L(6, '@which') + i * 160 }, { a: 'middle', s: t.bold + ';fill:' + RED }); }).join('');
    s += t.ltag('Which job failed?', 750, 470, '6@failed') + t.ltag('What do we repair?', 750, 522, '7@repair');
    s += t.ltag('Parts that you can check', 750, 574, '8@parts 9');
    return { s: s };
  };

  var R4 = { x: 620, y: 392, f: 1.36 }, D4 = [-126, -46, 34, 114], W4 = [['Sorts', '5@sorts', '5@one'], ['Looks up', '5@looks', '5@second'], ['Writes', '6@writes', '6@one'], ['Checks', '6@checks', '6@last']];
  S[2] = function () {
    var s = t.room(R4, 0, { U: 176, V: 62 }), i, p;
    for (i = 3; i >= 0; i--) s += t.clerk(R4, D4[i], -14, t.TEAM[i], i ? '4@four ' + W4[i][2] : '0 2@clerk 3@clerk 5@one', {}, i ? {} : {});
    s += t.man(NI, 130, 560, 1.15, '0 1@nina', { slip: 1 }, 0) + t.tag('Nina', 206, 540, '0 1@nina');
    s += t.ltag('Opened', 880, 126, '2@opened >4') + t.ltag('Looked', 1010, 126, '2@looked >4') + t.ltag('Wrote', 880, 180, '2@wrote >4') + t.ltag('Checked', 1010, 180, '2@checked >4') + t.ltag('Where?', 880, 234, '3@where >4');
    for (i = 0; i < 4; i++) { p = t.at(R4, D4[i], -62); s += t.ptag((i + 1) + ' ' + W4[i][0], p[0] - 96, p[1] + 112, t.at(R4, D4[i], -26, 14), W4[i][1]); }
    s += t.tag('A wrong reply', 184, 230, '1@wrong >4') + t.ltag('One mistake, one desk', 850, 150, '7@desk');
    return { s: s };
  };

  // five small drawings: blue = a call to a model, grey = your code
  function five(i, x, y, q) {
    var m = function (a, b) { return '<circle cx="' + a + '" cy="' + b + '" r="9" fill="#8DA3C4" stroke="' + NAVY + '" stroke-width="1.6"/>'; }, ln = function (d) { return '<path d="' + d + '" stroke="#8793AC" stroke-width="2" fill="none"/>'; }, g = function (a, b) { return '<rect x="' + (a - 8) + '" y="' + (b - 8) + '" width="16" height="16" rx="3" fill="#fff" stroke="#46536E" stroke-width="1.8"/>'; };
    var d = [ln('M0,0 H120') + m(0, 0) + m(60, 0) + m(120, 0), ln('M0,0 H56 L120,-20 M56,0 L120,20 M56,0 H120') + m(0, 0) + g(56, 0) + m(120, -20) + m(120, 0) + m(120, 20), ln('M0,0 L60,-20 L120,0 L60,20 Z M0,0 H120') + g(0, 0) + m(60, -20) + m(60, 0) + m(60, 20) + g(120, 0), ln('M0,0 L60,-20 L120,0 L60,20 Z') + m(0, 0) + m(60, -20) + m(60, 20) + m(120, 0), ln('M0,-8 H112 M112,8 H8') + m(0, 0) + m(120, 0)][i];
    return P2('<g transform="translate(' + x + ' ' + y + ')">' + d + '</g>', q);
  }
  t.five = five;
  S[3] = function () {
    var s = '', R = [['Chain', 'Each step uses the last output', '4@chain'], ['Routing', 'A label picks the place', '5@routing'], ['Parallel calls', 'Several checks at one time', '6@parallel'], ['Lead and workers', 'A model splits the task', '7@lead'], ['Write and grade', 'One writes, one grades', '8@writes']], y0 = 204;
    s += t.ltag('Several small calls', 96, 126, '0 1@calls') + t.ltag('One job for each call', 344, 126, '2@job') + P2('<circle cx="634" cy="126" r="9" fill="#8DA3C4" stroke="' + NAVY + '" stroke-width="1.6"/>' + k.text(652, 134, 'call to a model') + '<rect x="836" y="118" width="16" height="16" rx="3" fill="#fff" stroke="#46536E" stroke-width="1.8"/>' + k.text(862, 134, 'your code'), 0);
    s += t.box(96, 166, 1088, 390, '3@five~');
    s += ['Label', 'Look up', 'Write', 'Check'].map(function (q, i) { var x = 210 + i * 286; return t.mod(x, 330, 200, q, { on: 1, off: 3, wait: L(1, '@several') + i * 200, now: i === 2 ? ['2@fails'] : [] }) + (i ? t.a(x - 178, 330, x - 108, 330, { on: 1, off: 3, wait: L(1, '@several') + i * 200 }) : ''); }).join('') + t.no(882, 298, { on: 2, off: 3, wait: '@fails' });
    s += R.map(function (q, i) { var y = y0 + i * 76, n = q[2] + (i < 3 ? ' 9@three' : i === 3 ? ' 10@fourth' : '') ; return P2('<rect class="hl" x="104" y="' + (y - 32) + '" width="1072" height="66" rx="9"/>', n) + t.txt(122, y + 9, q[0], q[2] + '~', B) + five(i, 356, y, { on: 3, wait: L(3, '@five') + i * 150 }) + t.txt(530, y + 9, q[1], q[2] + '~') + (i ? '' : ''); }).join('');
    s += P2('<path d="M926,176 V400" stroke="#93AB90" stroke-width="5" stroke-linecap="round"/>', '9@code~') + t.ltag('Fixed by your code', 940, 288, '9@code') + t.ltag('Chosen by a model', 940, 432, '10@model') + t.tag('Take the simplest one that passes your tests', 640, 600, '11@simplest');
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 880, P = [['Billing', 180], ['Payments', 300], ['Other', 420]];
    s += t.man(NI, 130, 300, 1.2, '0 1@nina', { pose: 'phone' }, 'Nina') + t.msg(210, 184, ['Why was I charged', 'a late fee?'], '1@question', { fill: BLUE });
    s += t.a(330, 266, 330, 326, '2@first~') + t.mod(330, 366, 230, 'Router', '2@call 7@router') + t.a(452, 366, 500, 366, '2@returns~') + t.ltag('billing', 512, 366, '2@billing >5@label') + t.a(656, 366, 698, 366, '3@code~');
    s += t.box(708, 318, 130, 96, '3@code') + P2(k.icon('code', 773, 348, 1.2), '3@code~') + t.txt(773, 396, 'Your code', '3@code~', { a: 'middle' });
    s += P.map(function (q, i) { return t.paper(X, q[1] - 48, 304, 96, '', i ? '3@picks~' + (i === 1 ? ' 6@payments' : '') : '3@billing', i === 1 ? '#C07F6E' : '#5E9698') + t.txt(X + 26, q[1] + 2, q[0] + ' prompt', '3@picks~', B); }).join('');
    s += t.path('M844,350 C866,350 840,180 860,180', [872, 180], '3@prompt~ >5@wrong', GREEN) + t.path('M844,366 C864,366 842,300 860,300', [872, 300], '6@goes~', RED);
    s += t.ltag('payments', 508, 366, { on: 5, wait: L(5, '@label') + 500, now: ['5@label'] }) + t.no(576, 418, '5@wrong~') + t.tag('Routing', 773, 450, '4@routing');
    s += t.box(X, 520, 304, 74, '6@answer', 'fill:' + SAND) + t.txt(X + 152, 565, 'Confident and wrong', '6@wrong~', { a: 'middle', s: t.bold });
    s += t.card(96, 490, 640, ['Test the router alone', 'Questions with a label that you know, one by one'], '7@test', GREEN);
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 96, C = [['Polite?', '2@polite', 'yes', 1], ['Clear?', '3@clear', 'yes', 1], ['Promises money back?', '4@promise', 'yes', 0]], u = 70, l = [3, 2, 4], i, x = 0;
    s += t.paper(X, 112, 330, 190, 'The draft', '0 1@draft', '#8793AC') + t.txt(X + 26, 214, 'Sure! I have waived', 0) + t.txt(X + 26, 246, 'your late fee,', '0 5@promise') + t.txt(X + 26, 278, 'no problem at all.', 0);
    C.forEach(function (q, i) { var y = 142 + i * 72; s += t.path('M432,206 H466 V' + y + ' H494', [506, y], '1@checks~') + t.mod(690, y, 350, q[0], { on: 1, wait: L(1, '@three') + i * 200, now: [q[1]] }) + (i < 2 ? t.ok(900, y, q[1] + '+400~') : t.no(900, y, '5@finds~')); });
    s += t.tag('Stop: not sent', 1040, 286, '5@out');
    s += t.txt(X, 388, 'One after another', '7@three~', B) + t.txt(X, 508, 'At the same time', '7@same~', B);
    l.forEach(function (n, i) { s += t.bar(330 + x * u, 360, n * u - 6, 44, 'Check ' + (i + 1), { on: 7, wait: L(7, '@three') + i * 150 }); x += n; s += t.bar(330, 440 + i * 50, n * u - 6, 42, 'Check ' + (i + 1), { on: 7, wait: L(7, '@same') + i * 150 }, '#A9C3AE'); });
    s += t.tag('What do you save?', 1080, 382, '8@save >9') + t.ltag('Time: yes', 1000, 440, '9@time') + t.ltag('Money: no', 1000, 492, '9@money');
    s += P2('<path d="M' + (330 + 4 * u - 6) + ',432 V600" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="6 5"/>', '10@slowest~') + t.ltag('The slowest one', 636, 566, '10@slowest') + t.ltag('You pay for all three', 636, 462, '10@pay') + t.note(96, 630, 'Example lengths', '7@run~');
    return { s: s };
  };

  S[6] = function () {
    var s = '';
    s += t.man(NI, 130, 300, 1.2, '0 1@nina', { pose: 'phone' }, 'Nina') + t.msg(206, 168, ['Compare a bank payment', 'with a card payment.'], '2@compare', { fill: BLUE });
    s += t.card(206, 270, 290, ['A list of steps?', 'Nobody wrote one'], '3@list', RED) + t.a(524, 210, 564, 210, '4@lead~');
    s += t.net(650, 200, .8, 'm6', '0 4@lead 6@lead', 'Lead model');
    s += t.path('M736,176 H800 V160 H846', [858, 160], '4@cost~') + t.path('M736,222 H800 V290 H846', [858, 290], '4@speed~');
    s += t.mod(1020, 160, 320, 'Worker', '5@two~ 5@worker') + t.mod(1020, 290, 320, 'Worker', '5@two+200~ 5@worker') + t.ltag('Cost', 1070, 160, '4@cost') + t.ltag('Speed', 1070, 290, '4@speed');
    s += t.box(880, 372, 130, 62, '5@answer', 'fill:' + SAND) + t.lines(902, 396, [84, 60], '5@answer~', '#8793AC') + t.box(1040, 372, 130, 62, '5@answer', 'fill:' + SAND) + t.lines(1062, 396, [84, 60], '5@answer~', '#8793AC');
    s += t.path('M1025,440 V494 H806', [794, 494], '6@merges~', GREEN, { a: 180 }) + t.box(508, 440, 280, 108, '6@reply', 'fill:#E1ECE2') + t.txt(648, 480, 'One reply', '6@reply~', { a: 'middle', s: t.bold }) + t.lines(538, 506, [220, 160], '6@reply~', '#8AA791') + t.a(500, 494, 240, 494, '6@reply~', GREEN) + t.tag('To Nina', 170, 494, '6@reply~');
    return { s: s, go: { 4: function (m) { if (m) k.pulse('m6', m, [0]); } } };
  };

  var R3 = { x: 640, y: 378, f: 1.36 };
  S[7] = function () {
    var s = t.room(R3, 0, { U: 138, V: 66, tone: 'teal' });
    s += t.clerk(R3, 92, -2, TRE, '0 3@another', { pile: [] }) + t.clerk(R3, 6, -2, ONE, '0 3@one', { pile: [] }) + t.clerk(R3, -88, -2, FOR, '0 2@head 2@she 4@she', { pile: ['#C07F6E'] });
    s += t.ltag('A large case', 96, 126, '0 1@case') + t.ltag('Head of the team', 96, 190, '2@head') + t.ltag('Lead model', 96, 244, '2@splits');
    s += [['Cost', 6, '3@cost'], ['Time', 92, '3@time']].map(function (q) { var p = t.at(R3, q[1], -50); return t.ptag(q[0], p[0] - 96, p[1] + 112, t.at(R3, q[1], -14, 14), q[2]); }).join('') + t.ltag('Workers', 96, 606, '3@clerk');
    s += t.ltag('Two notes', 820, 140, '4@notes') + t.a(968, 140, 1008, 140, '4@notes~', GREEN) + t.ltag('One answer', 1020, 140, '4@answer');
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 318, u = 57, i;
    s += t.txt(96, 146, 'Search 1', '1@search~', B) + t.bar(X, 116, 170, 46, 'Found A', '1@found~', BLUE) + t.a(X + 178, 139, X + 222, 139, '1@next~') + t.bar(X + 234, 116, 170, 46, 'Search 2', '1@next', BLUE) + t.a(X + 412, 139, X + 456, 139, '1@found#1~') + t.dash(X + 468, 116, 170, 46, '1@found~') + t.txt(X + 553, 147, '?', '1@found~', { a: 'middle', s: t.bold }) + t.tag('Research', 1100, 139, '0 1@research');
    s += t.txt(96, 276, 'A chat', 0, B) + t.bar(X, 246, u, 46, '1', '2@expensive~', '#A9C3AE') + t.txt(96, 350, 'Lead and workers', 0, B);
    for (i = 0; i < 15; i++) s += t.bar(X + i * u, 320, u - 4, 46, String(i + 1), { on: 3, wait: L(3, '@fifteen') + i * 60 }, '#C07F6E', '#fff');
    s += t.tag('15 times the tokens', X + 435, 402, '3@times') + t.note(1184, 410, 'Anthropic, June 2025', '3@anthropic~', 'end');
    s += t.txt(96, 484, 'Tokens', 0, B) + k.words(X, 474, ['pieces', 'of', 'text', 'that', 'you', 'pay', 'for'], { gap: 8, pad: 12 }).map(function (q, i) { return k.part(q.s, { on: 4, now: ['4@tokens'], wait: L(4, '@pieces') + i * 90 }); }).join('');
    s += t.tag('Only when nobody can list the parts in advance', 640, 584, '5@only');
    return { s: s };
  };
})();

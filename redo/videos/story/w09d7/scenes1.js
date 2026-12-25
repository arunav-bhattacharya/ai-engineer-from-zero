/* Steps 1 to 9: the question of Victor, the way through the city, the path of one payment, the team, the tests. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = h.B, L = h.L, VI = k.CAST.Victor;

  // the office of the interview: Victor at the left, you at the right of the table
  h.talk = function (g, a, b) {
    var p = h.at(g, -24, -6), q = h.at(g, 26, -10), t = h.at(g, 2, -10), z = g.f;
    return h.put('TalkRoom', g, 0, 0, 0, { on: 0 }) + k.solid(draw('Seated', p[0], p[1], z, { who: VI }), a, k.halo(p[0], p[1] + 10 * z, 27 * z, 13 * z)) + k.solid(draw('Seated', q[0], q[1], z, { who: h.YOU, flip: 1 }), b, k.halo(q[0], q[1] + 10 * z, 27 * z, 13 * z)) + h.raw(draw('CafeTable', t[0], t[1] + 8 * z, z, { r: 15 }), { on: 0 });
  };
  S[1] = function () {
    var g = { x: 384, y: 392, f: 1.72 }, s = h.talk(g, { on: 0, now: ['1@victor', '2@he', '5@victor'] }, { on: 0, now: ['1@you', '4@you'] }), X = 740;
    s += h.tag('Victor', 210, 610, { on: 0, now: ['1@victor', '2@he', '5@victor'] }) + h.tag('You', 560, 610, { on: 0, now: ['1@you', '4@you'] });
    s += h.card(X, 120, 440, ['An agent pays bills', 'How do you make it', 'ready for production?'], { on: 2, now: ['3@ready'], wait: '@agent' });
    s += h.txt(X, 292, 'The pieces that you know', { on: 4, wait: '@pieces' }, B) + [['The tools', 72, 334, '@tools'], ['The approval', 300, 350, '@approval'], ['The durable run', 124, 400, '@durable'], ['The team', 356, 416, '@team']].map(function (q) { return h.tag(q[0], X + q[1], q[2], { on: 4, now: ['4' + q[3]], wait: q[3] }); }).join('');
    s += h.tag('One answer, two minutes', X + 156, 482, { on: 5, now: ['5@answer'], wait: '@answer' }) + h.card(X, 528, 440, ['In which order?'], { on: 6, now: ['6@order', 7], wait: '@order' });
    return { s: s };
  };

  var WAY = [[-112, -14], [100, -14], [100, -3]], X = 800;
  S[2] = function () {
    var s = h.city({ on: 0 }), rnd = [[-34, 40], [60, 46], [-96, 14], [36, 10], [98, -30], [10, 46], [-82, -50], [70, -42], [-34, -30], [76, -14]];
    rnd.forEach(function (q, i) { s += h.spot(q[0], q[1], { on: 3, off: 5, wait: L(3, '@ten') + i * 170 }, '?'); });
    s += h.way(WAY, { on: 5, now: ['6@way'], wait: '@way' }) + h.lead('Station', 690, 590, h.at(h.C, 104, 0, 10), { on: 0, now: ['2@station'] });
    s += h.fig('Victor', X + 40, 290, 1.5, { on: 0, now: ['1@victor', '2@he', '4@victor'] }) + h.pic('TravelCase', X + 100, 298, 1.9, { on: 0 }, {}, 12);
    s += h.fig(h.MAN, X + 330, 290, 1.5, { on: 2, off: 5, now: ['3@man'], wait: '@man' }, { flip: 1 }, 'A man') + h.fig(h.WOMAN, X + 330, 290, 1.5, { on: 5, now: ['5@woman'], wait: L(5, '@woman') }, { flip: 1, pose: 'type' }, 'A woman');
    s += h.ltag('Which way?', X + 130, 170, { on: 2, off: 5, now: ['2@way'], wait: '@way' });
    s += h.card(X, 386, 380, ['Ten streets, no order', 'Right, but no help'], { on: 3, now: ['4@right'], wait: '@order' }, h.RED);
    s += h.card(X, 510, 380, ['One way', 'bridge, park, church, station'], { on: 5, now: ['6@payment'], wait: '@way' }, GREEN);
    s += h.tag('Street = piece', 175, 600, { on: 6, now: ['6@pieces'], wait: '@pieces' }) + h.tag('Way = one payment', 420, 600, { on: 6, now: ['6@payment'], wait: '@payment' });
    return { s: s };
  };

  S[3] = function () {
    var s = '', A = 90;
    s += h.ltag('One payment', A, 140, { on: 0, now: ['1@payment'] }) + h.ar([[A + 190, 140], [1180, 140]], { on: 1, wait: '@follow' }) + h.note(1180, 176, 'its way through the system', { on: 1, wait: '@order' }, 'end');
    s += h.win(440, 220, 330, 300, 'MCP server', 'serve', { on: 0, now: ['2@tools', '3@server'] }) + ['Find the bills', 'Check a status', 'Schedule a payment'].map(function (t, i) { return h.cell(466, 292 + i * 74, 278, 58, t, { on: 2, wait: L(2, '@tools') + i * 180 }, i === 2 ? '#F6E9E4' : '#EAF1F8', i === 2 ? h.RED : '#8DA3C4'); }).join('');
    s += h.net(1020, 330, .95, 'm3', { on: 0, now: ['3@agent', '5@agent'] }, 'One agent') + h.ar([[782, 340], [900, 340]], { on: 3, wait: '@offers' }) + h.ar([[900, 376], [782, 376]], { on: 3, wait: '@agent' });
    s += h.win(A, 260, 250, 150, 'Login', 'data', { on: 4, now: ['4@login'] }) + h.txt(A + 26, 366, 'user id', { on: 4, wait: '@id' }, B) + h.ar([[A + 260, 340], [430, 340]], { on: 4, wait: '@login' });
    s += h.ar([[1020, 456], [1020, 580], [605, 580], [605, 532]], { on: 4, wait: '@model' }, h.RED) + h.no(812, 552, { on: 4, wait: '@never' }) + h.txt(812, 616, 'no user id from the model', { on: 4, wait: '@never' }, { a: 'middle', s: h.BAD.s });
    s += h.tag('Each step needs the step before', 280, 580, { on: 5, now: ['5@step'], wait: '@each' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', T = 176;
    s += h.raw('<rect x="82" y="112" width="1108" height="356" rx="20" fill="#F3EEF6" stroke="#84749B" stroke-width="2" stroke-dasharray="7 7"/>', { on: 5, wait: '@temporal' }) + h.ltag('Temporal saves each step', 104, 146, { on: 5, now: ['5@temporal', '6@temporal'], wait: '@temporal' });
    s += h.net(200, 280, .9, 'm4', { on: 0, now: ['2@model', '8@model'] }, 'Model') + h.ar([[310, 290], [424, 290]], { on: 2, wait: '@proposes' }) + h.txt(366, 266, '$84.20', { on: 2, wait: '@payment' }, { a: 'middle', s: B.s });
    s += h.paper(440, T, 400, 270, 'The gate, in your code', NAVY, { on: 0, now: ['1@gate', '2@code', '8@code'] }) + [['One exact request', '@exact'], ['One approver', '@approver'], ['A deadline', '@deadline']].map(function (q, i) { return h.txt(506, T + 108 + i * 44, q[0], { on: 3, wait: q[1] }) + h.ok(478, T + 100 + i * 44, { on: 3, wait: q[1] }); }).join('');
    s += h.tag('Silence = no', 640, 412, { on: 4, now: ['4@silence'], wait: '@silence' });
    s += h.win(960, 226, 210, 120, 'Bank', 'data', { on: 0, now: ['8@pays'] }) + h.txt(1065, 320, 'payment', { on: 0 }, h.MID) + h.ar([[850, 295], [950, 295]], { on: 3, wait: '@yes' }, GREEN) + h.txt(900, 278, 'yes', { on: 3, wait: '@yes' }, { a: 'middle', s: h.GOOD.s });
    s += h.card(870, 362, 300, ['1 layer of retries', '2 layers: 3 x 3 = 9 calls'], { on: 6, now: ['6@multiply'], wait: '@retry' }, h.PLUM);
    s += h.raw('<path d="M90,540 H1190" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>', { on: 0 }) + h.ltag('Log', 90, 504, { on: 0, now: ['7@log'] }) + [['proposal', 200, '@proposal'], ['decision', 640, '@decision'], ['payment', 1065, '@payment']].map(function (q) { return h.raw('<circle cx="' + q[1] + '" cy="540" r="9" fill="' + NAVY + '"/>' + text(q[1], 580, q[0], { a: 'middle' }), { on: 7, wait: q[2] }); }).join('');
    s += h.tag('The model proposes, only your code pays', 640, 622, { on: 8, now: [8], wait: '@only' });
    return { s: s };
  };

  S[5] = function () {
    var s = '', c = function (x, y, w, t, o, col) { return h.cell(x, y, w, 76, t, o, '#fff', col || '#8DA3C4', B); };
    s += h.fig('Victor', 134, 330, 1.7, { on: 0, now: ['1@victor'] }) + h.ltag('What changes?', 90, 140, { on: 2, now: ['2@changes'], wait: 200 }) + h.txt(302, 148, 'Less than you expect', { on: 3, wait: '@less' }, B);
    s += c(260, 270, 200, 'One agent', { on: 0, off: '4@coordinator', now: ['1@agent'] }) + c(260, 270, 200, 'Coordinator', { on: 4, now: ['4@coordinator'], wait: L(4, '@coordinator') + 300 }, NAVY);
    s += c(560, 180, 220, 'Billing agent', { on: 1, now: ['4@billing'], wait: '@team' }, h.TEAL) + c(560, 360, 220, 'Help agent', { on: 1, wait: '@team' }, h.OLIVE) + h.ar([[466, 296], [510, 296], [510, 218], [550, 218]], { on: 4, wait: '@sends' }) + h.ar([[466, 320], [510, 320], [510, 398], [550, 398]], { on: 4, wait: '@worker' });
    s += h.paper(900, 130, 280, 176, 'The gate', NAVY, { on: 4, now: ['5@gate', '5@code'], wait: '@pay' }) + h.txt(926, 246, 'waits for a yes', { on: 5, wait: '@waits' }) + h.note(926, 284, 'in your code', { on: 5, wait: '@code' }) + h.ar([[790, 218], [888, 218]], { on: 4, wait: '@pay' });
    s += h.ar([[1040, 316], [1040, 406]], { on: 5, wait: '@yes' }, GREEN) + h.cell(940, 416, 200, 76, 'Payment', { on: 0, now: ['4@pay'] }, '#EAF1E8', GREEN, B) + h.no(860, 398, { on: 4, wait: '@only' }) + h.ar([[790, 398], [840, 398]], { on: 4, wait: '@only' }, h.RED) + h.txt(670, 476, 'cannot pay', { on: 4, wait: '@only' }, { a: 'middle', s: h.BAD.s });
    s += h.tag('The same rules for a team', 640, 580, { on: 5, now: ['5@still'], wait: '@still' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', c = function (x, y, w, t, o, col) { return h.cell(x, y, w, 50, t, o, '#fff', col || '#8DA3C4'); };
    s += h.box(90, 116, 520, 250, { on: 0, now: ['2@team', '2@parallel'] }) + h.txt(116, 156, 'Parallel parts', { on: 0 }, B) + h.box(660, 116, 520, 250, { on: 0, now: ['3@planning'] }) + h.txt(686, 156, 'Work in steps', { on: 0 }, B);
    s += [0, 1, 2].map(function (i) { return c(250, 184 + i * 58, 150, 'Part ' + (i + 1), { on: 0 }, h.TEAL) + h.ar([[196, 267], [220, 267], [220, 209 + i * 58], [244, 209 + i * 58]], { on: 2, wait: L(2, '@splits') + i * 150 }); }).join('') + c(110, 242, 84, 'Task', { on: 0 }) + h.ltag('A team helps', 418, 267, { on: 2, now: ['2@helps'], wait: '@helps' }) + h.ok(584, 150, { on: 2, wait: '@helps' });
    s += [0, 1, 2].map(function (i) { return c(690 + i * 164, 220, 124, 'Step ' + (i + 1), { on: 0 }, h.PLUM) + (i ? h.ar([[690 + i * 164 - 36, 245], [690 + i * 164 - 6, 245]], { on: 3, wait: L(3, '@needs') + i * 200 }) : ''); }).join('') + h.txt(686, 326, 'Each team: 39 to 70 percent worse', { on: 3, wait: '@worse' }, h.BAD) + h.no(1150, 148, { on: 3, wait: '@worse' });
    s += h.txt(90, 426, 'Check each place', { on: 0 }, B);
    ['Routing', 'Handoffs', 'Each agent', 'End state'].forEach(function (t, i) { var x = 90 + i * 280; s += h.cell(x, 450, 230, 66, t, { on: 0, off: i === 2 ? '5@failed' : undefined, now: i < 3 ? ['5@place'] : [] }) + (i < 2 ? h.ok(x + 204, 483, { on: 5, wait: L(5, '@place') + i * 220 }) : '') + (i ? h.ar([[x - 44, 483], [x - 8, 483]], { on: 5, wait: L(5, '@place') + i * 220 }) : ''); });
    s += h.cell(650, 450, 230, 66, 'Each agent', { on: 5, wait: L(5, '@failed') + 300 }, '#F6E9E4', h.RED, h.BAD) + h.tag('First failed check: fix this agent', 765, 576, { on: 5, now: ['5@names'], wait: '@names' });
    return { s: s };
  };

  S[7] = function () {
    var s = '';
    s += h.box(90, 116, 430, 410, { on: 0 }, '#F6F8FC') + h.txt(116, 158, 'Your team', { on: 0 }, B) + h.box(750, 116, 430, 410, { on: 0, now: ['1@team'] }, '#F6F3F8') + h.txt(776, 158, 'Another team', { on: 0 }, B);
    s += h.net(230, 260, .95, 'a7', { on: 0 }, 'Your agent') + h.net(1010, 260, .95, 'b7', { on: 0, now: ['1@agent'] }, 'Help agent');
    s += h.ar([[350, 250], [890, 250]], { on: 2, wait: '@call' }) + h.ar([[890, 300], [350, 300]], { on: 2, wait: L(2, '@call') + 700 }) + h.tag('A2A', 635, 196, { on: 2, now: ['2@standard', '2@a'], wait: '@a' }) + h.note(635, 344, 'the standard', { on: 2, wait: '@standard' }, 'middle') + h.note(635, 372, 'between agents', { on: 2, wait: '@standard' }, 'middle');
    s += h.paper(776, 402, 378, 116, 'Check the login', NAVY, { on: 3, now: ['3@check'], wait: '@check' }) + h.txt(802, 494, 'in your own code', { on: 3, wait: '@code' });
    s += h.card(116, 408, 378, ['The gate', 'The approval stays with you'], { on: 0 }, h.TEAL);
    s += h.tag('New parts', 440, 590, { on: 4, now: ['4@parts'], wait: '@parts' }) + h.tag('No new trust in the model', 740, 590, { on: 4, now: ['4@trust'], wait: '@trust' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('b7', mv, [L(2, '@call') + 500]); } } };
  };

  S[8] = function () {
    var s = '', X = 640, W = 540;
    s += h.win(90, 116, 480, 200, 'Reply of the agent', 'chat', { on: 0 }) + h.raw(k.msg(110, 208, ['Your bill is paid.'], {}).s, { on: 0 }) + h.txt(540, 292, 'only words', { on: 3, wait: '@reply' }, { a: 'end', s: h.BAD.s });
    s += h.win(X, 116, W, 260, 'Payments', 'data', { on: 0, now: ['3@database'] }) + h.txt(X + 26, 208, 'key', { on: 0 }, B) + h.txt(X + 210, 208, 'amount', { on: 0 }, B) + h.txt(X + 360, 208, 'approved by', { on: 0 }, B) + h.raw('<path class="rule" d="M' + (X + 26) + ',226 H' + (X + W - 26) + '"/>', { on: 0 });
    s += h.raw('<rect class="hl" x="' + (X + 12) + '" y="240" width="' + (W - 24) + '" height="46" rx="8"/>' + text(X + 26, 271, 'pay-1001') + text(X + 210, 271, '$84.20') + text(X + 360, 271, 'Dana'), { on: 3, now: ['4@approval', '6@first'], wait: '@database' });
    s += h.tag('Check here', X + W / 2, 336, { on: 3, now: ['3@check'], wait: '@check' }) + h.ltag('No approval, no payment', 90, 366, { on: 4, now: ['4@payment'], wait: '@no' });
    s += h.card(90, 420, 480, ['Try 1', 'key pay-1001'], { on: 2, now: ['5@key'], wait: '@tests' }, h.TEAL) + h.card(90, 534, 480, ['Try 2', 'the same key pay-1001'], { on: 5, now: ['6@second'], wait: '@again' }, h.PLUM) + h.ar([[578, 467], [720, 467], [720, 388]], { on: 5, wait: '@key' }) + h.ar([[578, 581], [840, 581], [840, 388]], { on: 6, wait: '@finds' }, h.GREY) + h.txt(870, 500, 'finds the first payment', { on: 6, wait: '@finds' }) + h.txt(870, 540, 'pays nothing', { on: 6, wait: '@nothing' }, h.GOOD) + h.note(1180, 616, 'Example values', { on: 0 }, 'end');
    return { s: s };
  };

  S[9] = function () {
    var s = '', X = 330, u = 7.4, rows = [['One run', 90, 2, '@ninety', '#5E9698'], ['3 in a row', 73, 5, '@seventy', '#84749B'], ['5 in a row', 59, 6, '@fifty', '#C07F6E']];
    rows.forEach(function (q, i) {
      var y = 128 + i * 120, o = { on: 0 }, n = [1, 3, 5][i];
      s += h.txt(90, y + 26, q[0], o, B) + h.raw([0, 1, 2, 3, 4].slice(0, n).map(function (j) { return '<circle cx="' + (102 + j * 34) + '" cy="' + (y + 56) + '" r="12" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="2"/><path d="M' + (96 + j * 34) + ',' + (y + 56) + ' l4,4 l8,-8" fill="none" stroke="' + GREEN + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'; }).join(''), o);
      s += h.raw('<rect x="' + X + '" y="' + (y + 8) + '" width="' + 100 * u + '" height="58" rx="8" fill="#EEF0F4"/>', o) + part('<rect class="hl" x="' + (X - 6) + '" y="' + (y + 2) + '" width="' + (100 * u + 12) + '" height="70" rx="12"/><rect x="' + X + '" y="' + (y + 8) + '" width="' + q[1] * u + '" height="58" rx="8" fill="' + q[4] + '"/>' + text(X + q[1] * u + (i ? 14 : -14), y + 45, q[1] + '%', i ? B : { a: 'end', s: 'font-weight:650;fill:#fff' }), h.KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] }));
    });
    s += h.tag('Your guess?', X + 370, 285, { on: 4, off: 5, now: [4], wait: '@how' }) + h.tag('One good run proves little', 330, 530, { on: 7, now: ['7@little'], wait: '@one' }) + h.tag('Count a case only when each try passes', 830, 530, { on: 8, now: ['8@count'], wait: '@count' });
    s += h.mono(330, 606, '0.9 x 0.9 x 0.9 = 0.729', { on: 5, wait: '@seventy' });
    return { s: s };
  };
})();

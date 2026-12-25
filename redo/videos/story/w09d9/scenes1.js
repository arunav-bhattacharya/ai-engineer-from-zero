/* Steps 1 to 10: the message of Nina, the team, one run, the repair company, the shared state, the ticket that asks for too much. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, draw = k.draw, BLUE = '#8DA3C4', TEAL = '#5E9698', VIO = '#84749B';
  // the stop: a gate with a name
  var gate = z.gate = function (x, y, w, h, title, sub, o) { return z.gh(x, y, w, h, o) + part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="15"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/><path d="M' + (x + w / 2 - 34) + ',' + (y + 20) + ' v42 M' + (x + w / 2 + 34) + ',' + (y + 20) + ' v42" stroke="' + NAVY + '" stroke-width="5" stroke-linecap="round"/><path d="M' + (x + w / 2 - 28) + ',' + (y + 33) + ' h56 M' + (x + w / 2 - 28) + ',' + (y + 49) + ' h56" stroke="#8DA3C4" stroke-width="4"/>' + text(x + w / 2, y + 98, title, { a: 'middle', s: B.s }) + (sub ? text(x + w / 2, y + 128, sub, { a: 'middle' }) : ''), KP(o)); };

  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Nina', app: 'Bill app', x: 236, y: 112, w: 400, h: 480, nx: 148, ny: 450 }), X = 700, W = 484;
    s += C.who({ on: 0, now: ['1@nina'] }) + C.win({ on: 0 }) + C.q(200, ['How much is the late fee?'], { on: 1, now: [2], wait: '@message' }) + C.q(264, ['And pay my power bill.'], { on: 1, now: [3], wait: L(1, '@message') + 500 });
    s += z.win(X, 112, W, 176, 'One agent', 'model', { on: 0, now: ['6@agent'] }) + z.net(X + 90, 226, .58, 'a1', { on: 0 }, 0) + z.txt(X + 190, 218, 'Reads the docs', { on: 6, now: ['6@reads'], wait: '@reads' }) + z.txt(X + 190, 256, 'Holds the payment tool', { on: 6, now: ['6@holds'], wait: '@holds' });
    s += z.tile(X, 366, 230, 118, 'data', 'Help docs', ['read only'], { on: 4, now: ['4@docs'], wait: '@needs' }) + z.tile(X + 254, 366, 230, 118, 'serve', 'Payment tool', ['moves money'], { on: 5, now: ['5@money'], wait: '@moves' });
    s += z.ar('M' + (X + 115) + ',300 V346', [X + 115, 358], { on: 6, wait: '@reads' }, NAVY, { a: 90 }) + z.ar('M' + (X + 369) + ',300 V346', [X + 369, 358], { on: 6, wait: '@holds' }, RED, { a: 90 });
    s += z.ltag('You do not want that', X, 560, { on: 7, now: ['7@want'], wait: '@want' }) + z.badge(X + k.tw('You do not want that') + 62, 560, 0, { on: 7, wait: '@want' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', X = 96, i, a = function (i) { return X + 30 + i * 214; };
    s += z.sheet(X, 112, 700, 280, { on: 0, now: ['1@team'] }) + z.txt(X + 26, 158, 'A small team', { on: 0 }, B);
    for (i = 0; i < 3; i++) s += part('<rect x="' + a(i) + '" y="188" width="196" height="172" rx="12" fill="#F6F8FC" stroke="' + BLUE + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(a(i) + 98, 340, 'Agent', { a: 'middle' }), KP({ on: 0 })) + z.net(a(i) + 98, 258, .66, 'b' + i, { on: 0 }, 0);
    s += z.ar('M' + (a(2) + 208) + ',274 H890', [902, 274], { on: 1, wait: '@pay' }, GREEN) + z.tile(914, 214, 270, 118, 'serve', 'Payment tool', ['for one agent only'], { on: 0, now: ['1@one', '1@pay'] });
    s += z.paper(X, 440, 700, 170, 'Payment', GREEN, { on: 0, now: ['1@payment'] }) + z.row(X, 552, 700, 'Power bill', '$84.20', { on: 0 }) + z.ltag('It must not get lost', 914, 500, { on: 1, now: ['1@lost'], wait: '@lost' }) + z.ltag('Keep that in mind', 914, 560, { on: 2, now: [2] });
    return { s: s };
  };

  // the map of the team in the window of LangGraph. w: the times of its parts
  z.team = function (w, sub) {
    var s = '', o = function (q, n) { return Object.assign({ on: 0, now: n || [] }, q); };
    s += z.win(256, 104, 940, 400, 'LangGraph' + (sub || ''), 'code', o(w.g, w.gn));
    s += z.tile(280, 250, 226, 140, 'model', 'Coordinator', ['plans the work', 'writes tickets'], o(w.c, w.cn));
    s += z.ar('M518,300 H536 V236 H738', [750, 236], o(w.h)) + z.tag('Ticket: the fee', 640, 200, o(w.ht || w.h, w.hn)) + z.tile(762, 166, 226, 140, 'model', 'Help', ['reads the docs', 'cannot pay'], o(w.h, w.hn));
    s += z.ar('M518,340 H536 V412 H738', [750, 412], o(w.b)) + z.tag('Ticket: the bill', 640, 450, o(w.bt || w.b, w.bn)) + z.tile(762, 342, 226, 140, 'model', 'Billing', ['finds bills', 'can pay'], o(w.b, w.bn));
    return s + z.ar('M1000,412 H1022', [1034, 412], o(w.s)) + gate(1046, 342, 128, 140, 'Stop', 'a yes', o(w.s, w.sn));
  };

  S[3] = function () {
    var s = z.person('Nina', 160, 380, 1.5, { on: 0, now: ['3@ninas', '7@nina'] }, { pose: 'phone' });
    s += z.team({ gn: ['1@langgraph', '1@graph'], c: { on: 2, wait: '@three' }, cn: ['3@coordinator', '3@writes'], h: { on: 2, wait: L(2, '@three') + 300 }, ht: { on: 4, wait: '@ticket' }, hn: ['4@help', '5@search'], b: { on: 2, wait: L(2, '@three') + 600 }, bt: { on: 6, wait: '@ticket' }, bn: ['6@billing', '6@bill'], s: { on: 7, wait: '@stops' }, sn: ['7@stops', '7@yes'] }, ': runs agents as a graph of steps');
    return { s: s + z.ltag('Three agents share the work', 280, 560, { on: 2, now: ['2@three'], wait: '@three' }) + z.rtag('The stop: Nina must say yes', 1184, 560, { on: 7, now: ['7@yes'], wait: '@say' }) };
  };

  S[4] = function () {
    var s = '', X = 96;
    s += z.tile(X, 112, 210, 104, 'model', 'Help', ['the late fee'], { on: 0, now: ['1@help'] }) + z.ar('M318,164 H376', [388, 164], { on: 1, wait: '@answered' }) + z.msg(400, 126, ['The late fee is $30.', '[source: a page of the docs]'], { on: 1, now: ['1@thirty', '1@source'], wait: '@answered' }, { fill: '#E1ECE2' });
    s += z.tile(X, 254, 210, 104, 'model', 'Billing', ['the power bill'], { on: 0, now: ['2@billing'] }) + z.ar('M318,306 H376', [388, 306], { on: 2, wait: '@stopped' }) + gate(400, 244, 150, 120, 'Stop', '', { on: 2, now: ['2@stopped'], wait: '@stopped' }) + z.ar('M562,306 H660', [672, 306], { on: 2, wait: '@scheduled' }, GREEN) + z.txt(596, 290, 'yes', { on: 2, wait: '@scheduled' }, { s: OK });
    s += z.paper(684, 232, 500, 142, 'Payment', GREEN, { on: 2, now: ['2@scheduled'], wait: '@scheduled' }) + z.row(684, 334, 500, 'BILL-1001, power', '$84.20', { on: 2, wait: '@scheduled' });
    s += z.sheet(X, 410, 1088, 124, { on: 0, now: ['3@ten'] }) + z.txt(X + 24, 458, 'Model calls', { on: 0 }, B) + z.txt(X + 24, 498, '10 in most runs', { on: 3, wait: '@ten' }) + k.cells(372, 454, 10, 10, function () { return 'off'; }, { on: 0, step: 0 }, 38, 64) + [[3, 'coordinator', 0], [4, 'help', 3], [3, 'billing', 7]].map(function (q) { var x = 372 + q[2] * 64; return k.cells(x, 454, q[0], q[0], function () { return 'blue'; }, { on: 3, wait: L(3, '@ten') + q[2] * 90, step: 90 }, 38, 64) + z.txt(x - 19, 512, q[1], { on: 3, wait: L(3, '@ten') + q[2] * 90 }); }).join('');
    s += z.tags(X, 592, [['The reason is permission', { on: 4, now: ['4@permission'], wait: '@reason' }], ['Only billing holds the payment tool', { on: 5, now: ['5@one'], wait: '@one' }]]);
    return { s: s };
  };

  // the kitchen of Nina. R: its place; d: its state
  var kit = function (R, d) {
    var p = z.at(R, -38, 22), l = z.at(R, 88, 30), s = '';
    s += part(k.under(R.x, R.y, 104, 66, R.f) + draw('HomeKitchen', R.x, R.y, R.f), KP({ on: 0 }));
    if (d.glow) s += part(draw('LampLight', l[0], l[1], R.f), KP(d.glow));
    return s + part(k.halo(l[0], l[1], 30, 15) + draw('FloorLamp', l[0], l[1], R.f), KP(d.lamp)) + part(k.halo(p[0], p[1], 40, 20) + draw('LeakPool', p[0], p[1], R.f), KP(d.leak));
  };

  S[5] = function () {
    var s = '', R = { x: 350, y: 400, f: 1.42 }, n = z.at(R, -72, -24), l = z.at(R, 88, 30), p = z.at(R, -38, 22), D = [890, 340];
    s += kit(R, { lamp: { on: 0, now: ['2@lamp'] }, leak: { on: 0, now: ['2@pipe'] } }) + z.person('Nina', n[0], n[1], R.f, { on: 0, now: ['2@nina'] }, { pose: 'phone' }, 0) + z.tag('Nina', n[0], n[1] + 36, { on: 2, now: ['2@nina'] });
    s += z.lead('Dark lamp', 640, 214, [l[0] + 8, l[1] - 80 * R.f], { on: 2, now: ['2@lamp'], wait: '@lamp' }) + z.tag('Leak', p[0] + 4, p[1] + 40, { on: 2, now: ['2@pipe'], wait: '@pipe' });
    s += part(k.halo(D[0], D[1], 96, 50) + draw('PhoneDesk', D[0], D[1], 1.9, { who: k.CAST.Sam, off: 1 }), KP({ on: 0, now: ['1@company', '3@sam', '3@desk'] })) + z.tag('Repair company', D[0], 122, { on: 0, now: ['1@company'] }) + z.tag('Sam takes the call', 1084, 262, { on: 3, now: ['3@sam', '3@call'], wait: '@sam' });
    s += z.paper(690, 448, 270, 176, 'Work ticket', NAVY, { on: 0, now: ['4@ticket'] }) + z.txt(714, 546, ['Repair the lamp', 'Technician: one'], { on: 4, wait: '@ticket' }) + z.ar('M972,536 H1014', [1026, 536], { on: 4, wait: '@sends' }) + part(k.halo(1084, 566, 46, 22) + draw('Crew', 1084, 566, 1.5, { job: 'fit' }), { on: 4, now: ['4@technician'], wait: '@sends' }) + z.tag('Electrician', 1084, 612, { on: 4, now: ['4@technician'], wait: '@technician' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', R = { x: 350, y: 400, f: 1.42 }, n = z.at(R, -72, -24), l = z.at(R, 88, 30), e = z.at(R, 58, -14), p = z.at(R, 14, 18), X = 706, W = 478;
    s += kit(R, { lamp: { on: 0, now: ['1@lamp'] }, glow: { on: 1, wait: '@lamp' }, leak: { on: 0, now: ['3@pipe'] } }) + z.person('Nina', n[0], n[1], R.f, { on: 0, now: ['3@ninas'] }, {}, 0) + z.tag('Nina', n[0], n[1] + 36, { on: 0, now: ['3@ninas'] });
    s += part(k.halo(e[0], e[1], 40, 20) + draw('Crew', e[0], e[1], R.f, { job: 'fit' }), { on: 0, off: '2@plumber', now: ['1@electrician'] }) + z.tag('Electrician', e[0], e[1] + 36, { on: 0, off: '2@plumber', now: ['1@electrician'] });
    s += part(k.halo(p[0], p[1], 40, 20) + draw('Crew', p[0], p[1], R.f, { job: 'pipe', tool: 'wrench' }), { on: 2, now: ['2@plumber', '3@plumber'], wait: '@plumber' }) + z.tag('Plumber', p[0], p[1] + 36, { on: 2, now: ['2@plumber', '3@plumber'], wait: '@plumber' });
    s += z.paper(X, 112, W, 286, 'Job sheet', NAVY, { on: 0, now: ['1@sheet', '2@note'] }) + z.row(X, 214, W, 'Lamp', 'works again', { on: 1, now: ['1@note', '2@note'], wait: '@note' }, OK) + z.row(X, 266, W, 'Pipe', 'plumber goes', { on: 2, wait: '@sends' }) + z.row(X, 318, W, 'New pipe', 'costs money', { on: 3, now: ['3@money'], wait: '@money' }, NO) + z.txt(X + 24, 370, 'Signature', { on: 0 }) + part('<path d="M' + (X + 170) + ',374 H' + (X + W - 24) + '" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="7 6"/>', KP({ on: 0, now: ['3@signature'] }));
    s += z.ltag('No signature, no new pipe', X, 444, { on: 3, now: ['3@signature'], wait: '@signature' });
    s += z.paper(X, 488, W, 126, 'House rule', TEAL, { on: 0, now: ['4@rule'] }) + z.txt(X + 24, 586, 'Same technician, same job: two times', { on: 4, now: ['4@twice'], wait: '@technician' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', w = 204, x = function (i) { return 96 + i * 221; }, m = function (i) { return x(i) + w / 2; }, T = 322, Y = 424;
    var n = [['1@sam', '1@coordinator'], ['1@sheet', '1@state'], [2], [3], [4]], o1 = [{ on: 1, wait: '@coordinator' }, { on: 1, wait: '@shared' }, { on: 2, wait: '@agents' }, { on: 3, wait: '@yes' }, { on: 4, wait: '@limit' }], b = function (i) { return { on: 0, now: n[i] }; }, c = function (i) { return Object.assign({ now: n[i] }, o1[i]); };
    var card = function (i, t) { return part('<rect class="hl" x="' + (m(i) - 84) + '" y="158" width="168" height="112" rx="14"/><rect class="sheet" x="' + (m(i) - 77) + '" y="165" width="154" height="98" rx="10"/>' + t, KP(b(i))); };
    s += part(k.halo(m(0), 262, 48, 22) + draw('Figure', m(0), 262, 1.9, k.CAST.Sam), b(0)) + part(k.halo(m(1), 262, 58, 14) + draw('JobSheet', m(1), 262, 2.7), b(1));
    s += part(k.halo(m(2), 262, 84, 24) + draw('Crew', m(2) - 42, 256, 1.75, { job: 'fit' }) + draw('Crew', m(2) + 34, 266, 1.75, { job: 'pipe' }), b(2));
    s += card(3, '<path d="M' + (m(3) - 52) + ',226 q14,-46 24,-10 q8,28 24,-8 q12,-30 24,4 q8,16 26,-8" fill="none" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/><path d="M' + (m(3) - 58) + ',242 h116" stroke="#C3CAD8" stroke-width="2"/>') + card(4, text(m(4), 204, 'Same job', { a: 'middle' }) + text(m(4), 242, 'two times', { a: 'middle', s: B.s }));
    ['Sam', 'Job sheet', 'Technicians', 'Signature', 'House rule'].forEach(function (t, i) { s += z.tag(t, m(i), T, b(i)) + z.ar('M' + m(i) + ',350 V' + (Y - 20), [m(i), Y - 8], o1[i], NAVY, { a: 90 }); });
    s += [['model', 'Coordinator', 'writes tickets'], ['data', 'Shared state', 'keeps notes'], ['model', 'Two agents', 'help, billing'], ['chat', 'The yes', 'of the user'], ['code', 'A limit', 'in your code']].map(function (q, i) { return z.tile(x(i), Y, w, 108, '', q[1], [q[2]], c(i)); }).join('');
    s += z.tags(96, 594, [['A technician remembers the last visit', { on: 5, now: ['5@remembers'], wait: '@technician' }], ['An agent knows only its ticket and the state', { on: 6, now: ['6@only'], wait: '@agent' }]]);
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 410, W = 440, Y = 112;
    s += [['Coordinator', 126, '5@coordinator'], ['Help', 262, '6@worker'], ['Billing', 398, '7@billing']].map(function (q, i) { return z.tile(96, q[1], 214, 74, 'model', q[0], [], { on: 0, now: i === 2 ? ['6@worker', q[2]] : i ? [q[2]] : [q[2], '6@back'] }) + z.ar('M322,' + (q[1] + 37) + ' H386', [398, q[1] + 37], { on: 2, wait: '@read' }); }).join('');
    s += z.paper(X, Y, W, 394, 'Shared state', NAVY, { on: 0, now: ['2@state'] }) + z.txt(X + 24, 202, 'Key', { on: 3, now: ['3@key'], wait: '@name' }, B) + z.txt(X + 200, 202, 'Owner', { on: 4, now: ['4@owner'], wait: '@owner' }, B);
    [['task', 'coordinator', '5@ticket'], ['answer', 'coordinator', '5@answer'], ['notes', 'help, billing', '6@note'], ['question', 'the app', '']].forEach(function (q, i) { var y = 260 + i * 60; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 31) + '" width="' + (W - 24) + '" height="46" rx="8"/>' + text(X + 24, y, q[0]), KP({ on: 2, wait: L(2, '@named') + i * 150, now: q[2] ? [q[2]] : [] })) + z.txt(X + 200, y, q[1], { on: 4, wait: L(4, '@one') + i * 160 }); });
    s += part(draw('JobSheet', 1047, 290, 3), KP({ on: 0, off: '7@private' })) + z.tag('Like the job sheet', 1047, 336, { on: 0, off: '7@private' });
    s += z.paper(910, 190, 274, 150, 'Private notes', VIO, { on: 7, now: ['7@private'], wait: L(7, '@private') + 400, ghost: 0 }) + z.txt(934, 292, 'billing messages', { on: 7, wait: L(7, '@private') + 600 }) + z.ar('M203,484 V548 H1047 V364', [1047, 352], { on: 7, wait: L(7, '@private') + 600 }, VIO, { a: -90 }) + z.rtag('The coordinator never reads them', 1184, 600, { on: 7, now: ['7@never'], wait: '@never' });
    s += z.ltag('One owner for each key', X, 600, { on: 4, now: ['4@owner'], wait: '@one' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', X = 96;
    s += z.win(X, 112, 330, 160, 'Your code', 'code', { on: 0, now: ['2@code'] }) + part(k.mono(X + 24, 222, 'user_id'), { cls: 'keep', on: 1, wait: '@id' }) + z.ar('M438,192 H610', [622, 192], { on: 2, wait: '@passes' }, GREEN) + z.tag('with each run', 526, 152, { on: 2, now: ['2@run'], wait: '@run' }) + z.win(634, 112, 250, 160, 'The run', 'model', { on: 0 }) + z.txt(658, 222, 'three agents', { on: 0 }) + z.txt(916, 182, ['No agent can', 'change the id'], { on: 2, wait: '@agent' }, B);
    s += z.tile(X, 336, 300, 156, 'model', 'Billing', [], { on: 0, now: ['4@billing', '4@question'] }) + z.txt(X + 20, 424, ['Which bill do you', 'want to pay?'], { on: 4, wait: '@question' }) + z.ar('M408,414 H466', [478, 414], { on: 3, wait: '@becomes' }, RED) + z.paper(490, 336, 300, 156, 'Shared state', NAVY, { on: 0, now: ['1@state', '3@input'] }) + z.txt(514, 438, 'no user id', { on: 1, wait: '@id', off: '4@note' }) + z.txt(514, 438, 'note: a question', { on: 4, wait: L(4, '@note') + 500 });
    s += z.ar('M802,414 H860', [872, 414], { on: 5, wait: '@coordinator' }, RED) + z.tile(884, 336, 300, 156, 'chat', 'The answer', [], { on: 0, now: ['5@answer'] }) + z.txt(904, 424, ['Which bill do you', 'want to pay?'], { on: 5, wait: '@question' }) + z.note(884, 530, 'Nina gets an agent question', { on: 5, wait: '@answer' });
    s += z.tags(X, 590, [['Give every key one owner', { on: 6, now: ['6@owner'], wait: '@give' }], ['Keep private notes private', { on: 6, now: ['6@private'], wait: '@keep' }]]);
    return { s: s };
  };

  S[10] = function () {
    var s = '', X = 96;
    s += z.paper(X, 112, 400, 180, 'Ticket for billing', NAVY, { on: 0, now: ['1@tickets', '2@ticket'] }) + z.txt(X + 24, 214, 'Look up the power bill.', { on: 0 }) + part(k.hi(X + 12, 252, 376) + text(X + 24, 260, 'Get a yes from the user.', { s: NO }), KP({ on: 1, now: ['2@approval'], wait: '@much' }));
    s += z.ar('M508,204 H556', [568, 204], { on: 3, wait: '@billing' }) + z.msg(580, 180, ['Do you want me to pay it?'], { on: 3, now: ['3@text'], wait: '@asked' }) + z.note(580, 258, 'Only text in the chat', { on: 3, wait: '@text' });
    s += z.tile(934, 142, 250, 118, 'serve', 'Payment tool', [], { on: 0, now: ['3@tool'] }) + z.txt(954, 226, 'no call', { on: 3, wait: '@never' }) + z.badge(1150, 218, 0, { on: 3, wait: '@tool' });
    s += z.sheet(X, 336, 1088, 100, { on: 0, now: ['4@one'] }) + z.txt(X + 24, 394, 'Runs that reached the stop', { on: 0 }, B) + k.cells(500, 386, 5, 5, function () { return 'off'; }, { on: 0, step: 0 }, 46, 60) + k.cells(500, 386, 5, 5, function (i) { return i ? 'bad' : 'ok'; }, { on: 4, wait: '@one', step: 130 }, 46, 60) + z.ltag('1 of 5', 820, 386, { on: 4, now: ['4@five'], wait: '@five' });
    s += z.msg(X, 516, ['Your payment is scheduled.'], { on: 5, now: ['5@scheduled'], wait: '@answer' }) + z.badge(X + k.tw('Your payment is scheduled.') + 66, 539, 0, { on: 5, wait: '@empty' }) + z.paper(600, 474, 584, 140, 'Payments table', RED, { on: 0, now: ['5@table'] }) + z.txt(624, 574, 'empty: no payment', { on: 5, wait: '@empty' }, { s: NO });
    return { s: s };
  };
})();

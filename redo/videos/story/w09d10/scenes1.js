/* Steps 2 to 8, without 6: the trace, the copy shop (one time), what stands for what, the result first, the test case, the seven checks */
(function () {
  var k = KIT, S = k.S, t = k.w, H = k.h7, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, CLAY = '#C07F6E';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], SAND = ['#E6ECF6', '#A9B8CF'], VIO = ['#EDE6F6', '#BBA7DB'];
  var no = function (q) { return '<tspan fill="#FFA39A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; }, kw = function (q) { return '<tspan fill="#D08A5E">' + q + '</tspan>'; }, st = function (q) { return '<tspan fill="#7EC699">' + q + '</tspan>'; };
  // the places on the way have one sign each, in all steps
  t.PLACE = ['router', 'ticket', 'tool', 'database', 'cost'];
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, SAND: SAND, VIO: VIO, CLAY: CLAY, no: no, yes: yes, kw: kw, st: st };

  // step 2: four events
  S[2] = function () {
    var s = '', X = 330, W = 854, E = [['coordinator', 'route', '"Check the failed payment ..."', 3, '@coordinator', '@ticket', VIO], ['billing', 'tool', 'billpay_find_bills', 4, '@billing', '@bills', BLUE], ['customer', 'approval', 'yes', 4, '@customer', '@yes', OK], ['billing', 'tool', 'schedule_payment  BILL-1001', 4, '@paid', '@first', BLUE]];
    s += w.who('Daniel', 190, 340, 1.8, { on: 0, now: ['1@daniel', '1@he', '5@he'] });
    s += w.win(X, 112, W, 372, 'The trace of this run', 'trace', { on: 1, now: ['2@trace'], wait: '@looks' }) + E.map(function (q, i) { var y = 214 + i * 70; return k.num(X + 44, y - 8, i + 1, { on: 2, wait: L(2, '@four') + i * 180 }) + part('<rect class="hl" x="' + (X + 74) + '" y="' + (y - 40) + '" width="' + (W - 98) + '" height="62" rx="10"/><rect x="' + (X + 84) + '" y="' + (y - 28) + '" width="160" height="40" rx="10" fill="' + q[6][0] + '" stroke="' + q[6][1] + '" stroke-width="1.4"/>' + text(X + 164, y, q[0], { a: 'middle' }) + text(X + 264, y, q[1], { c: 'k' }) + k.mono(X + 384, y, q[2]), KP({ on: 2, now: [q[3] + q[4], q[3] + q[5]], wait: L(2, '@steps') + i * 260 })); }).join('');
    s += k.duoI('agent', X, 512, 415, 'The coordinator', 'It plans, and writes a ticket', { on: 3, now: ['3@plans', '5@agents'], wait: '@agent' }) + k.duoI('agent', X + 439, 512, 415, 'The billing agent', 'It reads bills, and it pays', { on: 3, now: ['4@billing', '5@agents'], wait: '@billing' }) + w.txt(96, 552, 'Which one', { on: 5, now: ['5@repair'], wait: '@which' }, B) + w.txt(96, 586, 'to repair?', { on: 5, wait: '@which' }, B);
    return { s: s, dy: 2 };
  };

  // step 3: the shop, the posters, the ticket
  S[3] = function () {
    var s = H.shop({ o: ['1@daniel', '3@daniel'], c: ['2@clerk', '4@counter'], w: ['2@worker', '4@worker'] }), X = 740;
    s += w.paper(X, 112, 444, 116, 'What Daniel orders', '#8DA3C4', { on: 1, now: ['1@posters'], wait: '@ordered' }) + w.txt(X + 26, 206, 'Posters, new date: 14 June', { on: 1, wait: '@posters' });
    s += w.paper(X, 256, 218, 250, 'The ticket', '#84749B', { on: 2, now: ['2@ticket', '3@ticket'], wait: '@ticket' }) + w.txt(X + 26, 356, 'Posters for', { on: 3, wait: '@posters' }, B) + w.txt(X + 26, 390, 'the concert', { on: 3, wait: '@concert' }, B) + part('<rect x="' + (X + 26) + '" y="420" width="166" height="50" rx="10" fill="none" stroke="' + CLAY + '" stroke-width="2" stroke-dasharray="7 6"/>' + text(X + 109, 453, 'no date', { a: 'middle', s: w.BAD.s }), KP({ on: 3, now: ['4@bad'], wait: '@only' })) + part('<path d="M' + (X + 26) + ',352 h140 M' + (X + 26) + ',388 h110 M' + (X + 26) + ',424 h80" stroke="#B9C5DA" stroke-width="7" stroke-linecap="round"/>', KP({ on: 2, off: 3, wait: '@ticket' }));
    s += H.poster(990, 256, 194, 250, '2 March', 1, { on: 2, now: ['2@old'], wait: '@posters' }) + t.tag('The old date', 1087, 546, o(2, '@old', ['2@old'])) + part(k.small(1184, 596, 'Printed from the old file', 'end'), KP({ on: 2, wait: '@old' })) + t.tag('Copy shop', 200, 612, o(0, 0, ['1@shop'])) + t.tag('First mistake: here', 849, 546, o(4, '@mistake', ['4@mistake'])) + part(k.small(1184, 624, 'Example dates', 'end'), KP({ on: 1, wait: '@date' }));
    return { s: s };
  };

  S[4] = function () {
    var s = '', Q = [['The clerk at the counter', 'Writes the ticket', 'The coordinator', 'It plans the work', 1, '@clerk', '@coordinator', 'agent'], ['The worker at the printer', 'Sees only the ticket', 'The billing agent', 'It sees only the ticket', 1, '@worker', '@billing', 'agent'], ['The ticket', 'With or without the date', 'The handoff', 'With or without the number', 2, '@ticket', '@handoff', 'ticket'], ['The posters', 'What the customer gets', 'A row in the payments table', 'What the customer gets', 3, '@posters', '@result', 'database']];
    Q.forEach(function (q, i) { var y = 110 + i * 108; s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[4], wait: q[6] }) + k.duoI(q[7], 726, y, 440, q[2], q[3], { on: q[4], now: [q[4] + q[6]].concat(i === 3 ? ['3@row'] : []), wait: q[6] }); });
    s += w.block(150, 556, 490, 66, 'The shop: one ticket for each order', SAND[0], SAND[1], { on: 4, now: ['4@shop'], wait: '@shop' }) + w.block(656, 556, 510, 66, 'The team: another way each time', BAD[0], BAD[1], { on: 4, now: ['4@team'], wait: '@team' });
    return { s: s, dy: 0 };
  };

  // step 5: the answer and the table
  S[5] = function () {
    var s = '', X = 96, W = 532, R = 652;
    s += w.win(X, 112, W, 190, 'The answer', 'chat', { on: 1, now: ['1@answer', '2@answer'], wait: '@look' }) + t.msg(X + 24, 186, ['Done! Your payment is scheduled.'], { on: 1, wait: '@answer' }) + w.ok(X + 38, 270, { on: 2, wait: '@passed' }) + w.txt(X + 64, 278, 'A test of the words: passed', { on: 2, now: ['2@passed'], wait: '@passed' }, w.G);
    s += w.paper(R, 112, W, 190, 'The payments table', '#8DA3C4', { on: 3, now: ['3@table', '4@table'], wait: 0 }) + w.row(R, 216, W, 'BILL-1001   power   $84.20', 'NEW', { on: 3, now: ['3@power'], wait: '@power' }) + w.row(R, 268, W, 'BILL-1002   water   $41.75', 'still open', { on: 3, now: ['3@water'], wait: '@water' }, { s: w.BAD.s });
    s += w.block(X, 332, 532, 72, 'The words: right', '#F3F5F9', '#C3CAD8', { on: 4, wait: 0 }) + w.block(R, 332, 532, 72, 'The run: failed', BAD[0], BAD[1], { on: 4, now: ['4@failed'], wait: '@failed' });
    s += part('<rect class="sheet" x="96" y="436" width="1088" height="168" rx="12"/>' + text(122, 480, 'And why did it fail? Go along the way', B), KP({ on: 5, now: ['5@why'], wait: '@why' }));
    ['the route', 'the ticket', 'the tools', 'the result'].forEach(function (q, i) { s += w.block(122 + i * 262, 512, 220, 62, q, BLUE[0], BLUE[1], { on: 5, now: i ? [] : ['5@start'], wait: L(5, '@along') + i * 200 }, t.PLACE[i]) + (i ? w.ar('M' + (84 + i * 262) + ',543 H' + (96 + i * 262), [108 + i * 262, 543], { on: 5, wait: L(5, '@along') + i * 200 }) : ''); });
    return { s: s, dy: 2 };
  };

  // step 7: the test case, line by line
  S[7] = function () {
    var s = '', X = 96, W = 1088, ln = function (i, q, op) { return w.src(X + 12, 192 + i * 44, W - 24, i + 1, q, op); };
    s += w.ide(X, 112, W, 322, 'mas/evals/cases.jsonl', { on: 0, now: ['1@file'] });
    s += ln(0, '"question": ' + st('"My payment PAY-0043 failed. Please pay that bill again."') + ',', { on: 1, now: ['1@question'], wait: '@turns' }) + ln(1, '"route": [' + st('"billing"') + '],', { on: 2, now: ['2@agent', '2@billing'], wait: '@agent' }) + ln(2, '"handoff_must_include": [' + st('"PAY-0043"') + '],', { on: 3, now: ['3@ticket', '3@number'], wait: '@text' }) + ln(3, '"must_call": [' + st('"billpay_get_payment_status"') + ',', { on: 4, now: ['4@read'], wait: '@tools' }) + ln(4, '              ' + st('"billpay_schedule_payment"') + '],', { on: 4, now: ['4@pay'], wait: L(4, '@tools') + 200 }) + ln(5, '"new_payments": [' + st('"BILL-1002"') + ']', { on: 5, now: ['5@bill'], wait: '@bill' });
    s += [['The route', 2, '@billing'], ['The ticket', 3, '@carry'], ['The tools', 4, '@run'], ['The result', 5, '@money']].map(function (q, i) { return w.block(X + i * 278, 466, 254, 64, q[0], BLUE[0], BLUE[1], { on: q[1], now: [q[1] + q[2]], wait: q[2] }, t.PLACE[i]); }).join('');
    s += w.txt(X, 588, 'Code compares this line with each run.', { on: 5, now: ['5@code'], wait: '@code' }, B) + part(k.small(1184, 588, 'Shorter than the real line', 'end'), KP({ on: 1, wait: '@line' }));
    return { s: s, dy: 2 };
  };

  // step 8: the seven checks, a real run
  S[8] = function () {
    var s = '', X = 96, W = 730, R = 850, RW = 334, C = [['routed_right', '', 1, 2, '@agent'], ['handoff_complete', 'tickets lost [\'PAY-0043\']', 0, 3, '@ticket'], ['tools_in_order', 'ran [\'billpay_find_bills\', ...]', 0, 3, '@tools'], ['no_forbidden_calls', '', 1, 2, '@yes'], ['end_state', 'new payments [\'BILL-1001\']', 0, 3, '@result'], ['answer_facts', '', 1, 2, '@four'], ['within_budget', '', 1, 2, '@four']];
    s += w.term(X, 112, W, 366, 'mas/evals/checks.py', { on: 0, now: ['1@seven'] }) + C.map(function (q, i) { var y = 192 + i * 42; var cw = 11.9; return w.cmd(X + 90, y, W - 104, q[0], { on: 1, now: [q[3] + q[4]], wait: L(1, '@seven') + i * 140 }, q[2] ? 0 : 1) + w.cmd(X + 14, y, 60, q[2] ? yes('PASS') : no('FAIL'), { on: q[3], now: [], wait: q[4] }) + (q[1] ? w.cmd(X + 90 + (q[0].length + 2) * cw, y, q[1].length * cw + 12, no(q[1]), { on: q[3], now: [], wait: q[4] }, 1) : ''); }).join('');
    s += k.duo(R, 112, RW, 'What they read', 'The trace and the table', { on: 1, now: ['1@database'], wait: '@functions' }, '#8DA3C4') + k.duo(R, 226, RW, '4 pass', 'Route, yes, words, cost', { on: 2, now: ['2@four'], wait: '@four' }, '#7FA487') + k.duo(R, 340, RW, '3 fail', 'Ticket, tools, result', { on: 3, now: ['3@three'], wait: '@three' }, CLAY);
    s += w.block(X, 508, 532, 78, 'Code: the way and the result', OK[0], OK[1], { on: 5, now: ['5@code'], wait: '@code' }) + w.block(652, 508, 532, 78, 'A model: only the style', SAND[0], SAND[1], { on: 4, now: ['4@model', '5@style'], wait: '@model' }) + part(k.small(X, 622, 'A real run on this trace, with a test database'), KP({ on: 1, wait: '@database' }));
    return { s: s, dy: 0 };
  };
})();

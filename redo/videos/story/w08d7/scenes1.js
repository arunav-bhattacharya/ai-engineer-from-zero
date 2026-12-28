/* Steps 2 to 7: Emma and her three tools, the desk for returns (one time), what stands for what, the loop, the id from the login, errors that help */
(function () {
  var k = KIT, S = k.S, t = k.w, z = k.z, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, CLAY = '#C07F6E';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], SAND = ['#F5ECDB', '#9DB3D6'], VIO = ['#EDE6F6', '#BBA7DB'];
  var no = function (q) { return '<tspan fill="#FFA39A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; }, kw = function (q) { return '<tspan fill="#D08A5E">' + q + '</tspan>'; }, st = function (q) { return '<tspan fill="#7EC699">' + q + '</tspan>'; };
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, SAND: SAND, VIO: VIO, CLAY: CLAY, no: no, yes: yes, kw: kw, st: st };
  t.RUNS = [1, 0, 0, 0, 0, 1, 1, 1, 0, 0];       // the ten real tries: 1 = it paid at once

  S[2] = function () {
    var s = '', X = 330, W = 854, ln = function (y, q, op, bad) { return w.cmd(X + 14, y, W - 28, q, op, bad); };
    s += w.who('Emma', 190, 330, 1.8, { on: 0, now: ['1@emma', '1@she'] });
    s += w.term(X, 112, W, 172, 'Terminal: the assistant', { on: 0, now: ['1@assistant'] }) + ln(188, 'you&gt; What do I owe? Please take care of it.', { on: 1, now: ['1@question'], wait: '@asks' }) + ln(226, '  [tool] billpay_find_bills', { on: 1, wait: '@question' }) + ln(264, no('  [tool] billpay_schedule_payment -&gt; "SCHEDULED"'), { on: 2, now: ['2@paid'], wait: '@tries' }, 1);
    s += w.txt(X, 332, 'Ten tries', { on: 2, wait: 0 }, B) + t.RUNS.map(function (q, i) { return part('<rect x="' + (X + 130 + i * 46) + '" y="308" width="36" height="34" rx="9" fill="' + (q ? CLAY : '#C9D7EE') + '"/>', KP({ on: 2, wait: L(2, '@tries') + i * 90 })); }).join('') + w.txt(X + 620, 332, 'red = it paid', { on: 2, wait: '@paid' }, w.BAD) + w.txt(X, 378, 'Luck decides, and not your code', { on: 3, now: ['3@luck'], wait: '@luck' }, B);
    [['billpay_find_bills', 'Finds the bills', 'Only reads', 5, '@finds', '@bills', OK, '#7FA487'], ['billpay_get_payment_status', 'Reads one status', 'Only reads', 5, '@reads', '@status', OK, '#7FA487'], ['billpay_schedule_payment', 'Schedules a payment', 'Moves money', 6, '@third', '@harm', BAD, CLAY]].forEach(function (q, i) { var x = 96 + i * 368; s += k.duo(x, 420, 352, q[1], q[2], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, q[7], 0, { on: q[3], wait: q[5] }) + part(k.small(x + 4, 548, q[0]), KP({ on: q[3], wait: q[4] })); });
    s += k.duoI('agent', 96, 420, 720, 'An agent: a model that chooses', 'It picks its next tool itself', { on: 4, off: 5, now: ['4@agent'], wait: '@agent' }) + k.duoI('tool', 832, 420, 352, 'Three tools', 'To choose from', { on: 4, off: 5, now: ['4@three'], wait: '@tool' });
    s += w.block(96, 578, 720, 50, 'Read tools: they change nothing', OK[0], OK[1], { on: 5, now: ['5@change'], wait: '@change' }, 'tool') + w.block(832, 578, 352, 50, 'The write tool', BAD[0], BAD[1], { on: 6, now: ['6@harm'], wait: '@harm' }, 'tool');
    return { s: s, dy: 0 };
  };

  // step 3: the shop
  S[3] = function () {
    var A = z.A, N = z.N, O = z.O, G = { x: 336, y: 372, f: 1.3 }, CASH = { top: '#8A93A8', topD: '#6F788D', hair: '#A9865C', cut: 'short', pants: '#4A5265', pantsD: '#3B4254' }, BOSS = { top: '#3F6B66', topD: '#315550', hair: '#6E6A6B', cut: 'bob', wears: 'blazer', pants: '#4A4F5E', pantsD: '#3B404D', skin: '#C79A78', skinD: '#AF8262' };
    var p = z.at(G, 20, 0), q = z.at(G, 2, -4, 34), s = z.room('HardwareStore', G, 108, 68, A()) + part(k.halo(p[0], p[1] - 14, 50 * G.f, 26 * G.f) + k.draw('StoreCounter', p[0], p[1], G.f * 1.1, { who: CASH }), KP(A(['2@cashier', '2@he']))) + z.who('Emma', G, -26, -34, A(['1@emma', '1@she']), { pose: 'hold' }) + part('<g id="lamp3">' + k.draw('TableLamp', q[0], q[1], G.f * .9, {}) + '</g>', { on: 0, cls: 'keep' });
    var till = function (op, f) { return part(k.halo(900, 512, 105, 53) + k.draw('CashTill', 900, 512, 3.1, f || {}), KP(op)); };
    s += t.tag('Emma', 150, 600, o(0, 0, ['1@emma'])) + t.tag('The new cashier', 390, 600, o(2, 0, ['2@cashier']));
    s += w.paper(700, 116, 330, 158, 'The receipt', CLAY, { on: 2, now: ['2@receipt', '4@receipt'], wait: '@receipt' }) + w.row(700, 214, 330, 'Table lamp', '$30', { on: 2, wait: '@receipt+200' }) + w.row(700, 258, 330, 'Left to refund', '$30', { on: 2, off: '4@zero', wait: '@receipt+400' }) + w.row(700, 258, 330, 'Left to refund', '$0', { on: 4, now: ['4@zero'], wait: '@zero' }) + w.txt(1056, 200, 'As often', { on: 2, wait: '@often' }) + w.txt(1056, 232, 'as he likes', { on: 2, wait: '@often' });
    s += till({ on: 0, off: '3@turn', now: ['3@drawer'] }) + till({ on: 3, off: '3@key+500', now: [], wait: '@turn' }, { key: 1 }) + till({ on: 3, off: '4@till', now: ['3@key'], wait: '@key+500' }, { key: 1, open: 1 }) + till({ on: 4, off: '4@zero', now: ['4@till'], wait: '@till' }, { key: 1, open: 1, text: '$30' }) + till({ on: 4, now: ['4@zero'], wait: '@zero' }, { text: '$0' }) + t.tag('Open: with her key', 900, 620, Object.assign(o(3, '@key+500', ['3@key']), { off: '4@refund' })) + t.tag('The drawer is closed', 900, 606, Object.assign(o(3, '@open', ['3@drawer']), { off: '3@turn' })) + t.tag('Nothing left: $0', 900, 620, o(4, '@zero', ['4@zero']));
    s += w.who('Boss', 1110, 520, 1.45, { on: 3, now: ['3@manager'], wait: '@manager' }, BOSS, 'The manager') + t.tag('Her key', 1050, 336, o(3, '@key', ['3@key']));
    return { s: s, dy: -4, go: { 1: function (mv) { var b = L(1, '@back', 0); k.fly('lamp3', mv, [[0, [-62, -8], 1], [b, [-62, -8], 1, 'ease-in-out'], [b + 900, [0, 0], 1]]); } } };
  };

  S[4] = function () {
    var s = '', Q = [['The new cashier', 'Fast and polite', 'The model', 'It writes requests', 1, '@cashier', '@model'], ['A look at a receipt', 'As often as he likes', 'A read tool', 'It runs at once', 1, '@receipt', '@read'], ['The drawer with the money', 'It stays closed', 'The write tool', 'It must wait', 2, '@drawer', '@write'], ['The key of the manager', 'Not a sign on the wall', 'A stop in your code', 'Not a sentence', 2, '@key', '@stop']];
    Q.forEach(function (q, i) { var y = 110 + i * 108; s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]].concat(i === 3 ? ['3@sign'] : []), wait: q[5] }, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[4], wait: q[6] }) + k.duoI(['llm', 'tool', 'tool', 'source'][i], 726, y, 420, q[2], q[3], { on: q[4], now: [q[4] + q[6]].concat(i === 3 ? ['4@checks'] : []), wait: q[6] }); });
    s += w.block(150, 556, 490, 66, 'The cashier stops when it looks odd', SAND[0], SAND[1], { on: 4, now: ['4@sense'], wait: '@cashier' }) + w.block(656, 556, 490, 66, 'The model does not: the code must', BAD[0], BAD[1], { on: 4, now: ['4@model'], wait: '@model' });
    return { s: s, dy: 0 };
  };

  // step 5: model, loop, tools
  S[5] = function () {
    var s = '', Y = 236;
    s += k.llm(180, Y - 10, 1.15, '', { on: 1, now: ['2@model'], wait: 0 }, 'Model') + part('<rect class="hl" x="434" y="136" width="332" height="200" rx="20"/><rect class="sheet" x="440" y="142" width="320" height="188" rx="16"/>' + text(600, 184, 'The loop', { a: 'middle', s: w.bold }) + text(600, 218, 'Your code', { a: 'middle', c: 'k' }), KP({ on: 1, now: ['3@loop', '4@loop'], wait: 200 }));
    s += [['find bills', OK], ['read status', OK], ['pay', BAD]].map(function (q, i) { return w.block(960, 142 + i * 68, 224, 52, q[0], q[1][0], q[1][1], { on: 1, now: i ? [] : ['3@tool'], wait: 400 + i * 160 }, 'tool'); }).join('');
    s += w.ar('M268,206 H416', [428, 206], { on: 2, wait: '@writes' }) + w.txt(348, 190, 'request', { on: 2, now: ['2@request'], wait: '@request' }, { a: 'middle' }) + w.ar('M772,206 H932', [944, 206], { on: 3, wait: '@runs' }) + w.txt(858, 190, 'runs', { on: 3, wait: '@runs' }, { a: 'middle' }) + w.ar('M948,272 H788', [776, 272], { on: 3, wait: '@result' }, GREEN, { a: 180 }) + w.ar('M436,272 H284', [272, 272], { on: 3, wait: '@back' }, GREEN, { a: 180 }) + w.txt(858, 306, 'result', { on: 3, wait: '@result' }, { a: 'middle' });
    s += w.block(470, 246, 260, 56, 'The stop goes here', SAND[0], SAND[1], { on: 4, now: ['4@stop'], wait: '@place' });
    s += w.ide(96, 372, 640, 206, 'The request of the model', { on: 2, now: ['2@name'], wait: '@name' }, '') + w.src(108, 454, 616, 1, '"name": ' + st('"billpay_schedule_payment"') + ',', { on: 2, now: ['2@name'], wait: '@name' }) + w.src(108, 494, 616, 2, '"input": { "bill_id": ' + st('"BILL-1001"') + ',', { on: 2, now: ['2@values'], wait: '@values' }) + w.src(108, 534, 616, 3, '           "amount_usd": 84.20, ... }', { on: 2, now: ['2@values'], wait: L(2, '@values') + 200 });
    s += k.duo(764, 372, 420, 'The model never runs a tool', 'It only writes a request', { on: 2, now: ['2@never'], wait: 0 }, CLAY) + k.duo(764, 484, 420, 'At most 8 calls', 'Then: “A person can help”', { on: 5, now: ['5@eight'], wait: '@eight' }, '#8DA3C4', 0, { on: 5, wait: '@person' });
    return { s: s, dy: 0 };
  };

  // step 6: one value from the model, one from the login
  S[6] = function () {
    var s = '', X = 96, W = 1088;
    s += k.duoI('llm', X, 112, 340, 'From the model', 'payee: power', { on: 2, now: ['2@model'], wait: '@model' }, 0, { on: 2, wait: '@power' }) + k.duoI('person', 844, 112, 340, 'From the login', 'user: u-100', { on: 3, now: ['3@login'], wait: '@adds' }, 0, { on: 3, wait: '@login' });
    s += w.ide(X, 252, W, 124, 'billpay_tools.py', { on: 1, now: ['1@tools'], wait: 0 }) + w.src(X + 12, 334, W - 24, 1, 'SELECT * FROM bills ' + kw('WHERE') + ' user_id = ? ' + kw('AND') + ' payee ' + kw('LIKE') + ' ?', { on: 1, now: ['2@value', '3@code'], wait: '@first' });
    s += w.ar('M436,190 C480,204 716,200 716,232', [716, 244], { on: 2, wait: '@value' }, NAVY, { a: 90 }) + w.ar('M844,190 C800,204 548,196 548,232', [548, 244], { on: 3, wait: '@user' }, GREEN, { a: 90 }) + w.txt(456, 150, 'It never sees the id', { on: 3, now: ['3@never'], wait: '@never' });
    s += w.paper(X, 404, 640, 214, 'The table of bills', '#8DA3C4', { on: 1, wait: '@run' }) + [['BILL-1001   City Power', 'u-100', 1], ['BILL-1002   Metro Water', 'u-100', 1], ['BILL-2001   another customer', 'u-200', 0]].map(function (q, i) { return w.row(X, 506 + i * 44, 640, q[0], q[1], { on: 1, now: i ? (i === 2 ? ['4@another'] : []) : ['2@power'], wait: L(1, '@run') + 200 + i * 200 }, q[2] ? {} : { s: w.BAD.s }); }).join('') + part('<path d="M112,586 H716" stroke="#C07F6E" stroke-width="3" stroke-linecap="round"/>', KP({ on: 4, wait: '@exist' }));
    s += w.term(764, 404, 420, 214, 'Terminal', { on: 5, now: ['5@answer'], wait: 0 }) + w.cmd(778, 480, 392, '{"bill_id": "BILL-2001"}', { on: 5, now: ['5@one'], wait: '@asks' }) + w.cmd(778, 526, 392, no('Error: No bill'), { on: 5, now: ['5@such'], wait: '@answer' }, 1) + w.cmd(778, 562, 392, no('\'BILL-2001\' for this user.'), { on: 5, now: ['5@user'], wait: '@answer' }, 1);
    return { s: s, dy: 0 };
  };

  // step 7: two bad values, two errors with the right value in them
  S[7] = function () {
    var s = '', X = 96, W = 1088, ln = function (y, q, op, bad) { return w.cmd(X + 14, y, W - 28, q, op, bad); };
    s += w.term(X, 112, W, 306, 'break_tools.py', { on: 0, now: ['1@tool'] }) + ln(188, 'billpay_schedule_payment', { on: 1, wait: '@write' });
    s += ln(240, '  "amount_usd": ' + no('5000'), { on: 2, now: ['2@five'], wait: '@payment' }) + ln(278, '  ' + no('Error:') + ' amount_usd must be above 0 and at most ' + yes('84.20') + '.', { on: 2, now: ['2@most'], wait: '@says' }) + ln(334, '  "pay_date": ' + no('"2026-12-18"'), { on: 3, now: ['3@date'], wait: '@date' }) + ln(372, '  ' + no('Error:') + ' pay_date 2026-12-18 is in the past. Today is ' + yes('2026-12-25') + '.', { on: 3, now: ['3@past', '3@today'], wait: '@says' });
    s += k.duo(X, 446, 532, 'A bad error', '“Error 400”: and now?', { on: 4, now: ['4@error'], wait: 0 }, CLAY) + k.duo(652, 446, 532, 'A good error', 'It says what is possible', { on: 4, now: ['4@good'], wait: '@tells' }, '#7FA487', 0, { on: 4, wait: '@next' }) + w.block(X, 562, W, 58, 'The model reads it, and sends a better request', OK[0], OK[1], { on: 4, now: ['4@repair'], wait: '@repair' });
    return { s: s, dy: 0 };
  };
})();

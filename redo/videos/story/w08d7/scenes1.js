/* Steps 1 to 9: the bot that pays, three tools, who runs them, the desk in the shop, the bills of Alice, good errors, the stop, the person. */
(function () {
  var k = KIT, S = k.S, t = k.z, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok;
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', BADT = 'font-weight:650;fill:#8E4636';
  var W = k.w8 = { CASH: { top: '#8A93A8', topD: '#6F788D', hair: '#A9865C', cut: 'short', pants: '#4A5265', pantsD: '#3B4254' }, BOSS: { top: '#3F6B66', topD: '#315550', hair: '#6E6A6B', cut: 'bob', wears: 'blazer', pants: '#4A4F5E', pantsD: '#3B404D', skin: '#C79A78', skinD: '#AF8262' } };
  W.G = { x: 336, y: 372, f: 1.3 };
  // the shop: the room, the desk with the cashier, Alice, the lamp on the desk
  W.shop = function (g, c, a, lamp) { var p = t.at(g, 20, 0), q = t.at(g, 2, -4, 34); return t.room('HardwareStore', g, 108, 68, A()) + k.part(k.halo(p[0], p[1] - 14, 50 * g.f, 26 * g.f) + k.draw('StoreCounter', p[0], p[1], g.f * 1.1, { who: W.CASH }), t.KP(c)) + (a ? t.who('Alice', g, -26, -34, a) : '') + (lamp ? k.solid(k.draw('TableLamp', q[0], q[1], g.f * .9, {}), lamp, '') : ''); };
  W.till = function (x, y, z, o, f) { return k.part(k.halo(x, y, 34 * z, 17 * z) + k.draw('CashTill', x, y, z, f || {}), t.KP(o)); };
  W.receipt = function (x, y, w, o, o2, left) { return t.paper(x, y, w, 158, 'Receipt', '#C07F6E', o) + t.row(x, y + 98, w, 'Table lamp', '$30', o) + t.row(x, y + 142, w, 'Left to give back', left || '$30', o2); };

  S[1] = function () {
    var C = k.chatPlace({ name: 'Alice', app: 'Bill bot', x: 262, y: 108, w: 420, h: 460 }), s = C.who(A(['1@alice', '2@she'])) + C.win(A(['1@bot']));
    s += C.q(186, ['Pay my power bill in full', 'on its due date.'], O(2, '@pay')) + t.card(750, 118, 434, ['A bot that talks', 'A wrong answer. No money is lost.'], A(['3@talks']), BLUE);
    s += t.card(750, 246, 434, ['A bot that pays', 'Real money leaves the account.'], A(['4@pays']), RED) + t.tag('The wrong bill', 822, 390, N(4, '@wrong')) + t.tag('The same bill twice', 1062, 390, N(4, '@twice'));
    s += t.tag('The right bill, one time', 967, 500, N(5, '@right', [6]));
    return { s: s };
  };

  S[2] = function () {
    var s = t.net(180, 330, .95, 'n2', A(['1@bot', '2@model']), 'Model'), T = [['find_bills', 'finds bills', 3, '@first', TEAL], ['get_payment_status', 'reads the status of a payment', 3, '@second', TEAL], ['schedule_payment', 'pays a bill: money moves', 5, '@third', RED]];
    T.forEach(function (q, i) { var y = 128 + i * 144; s += t.sheet(470, y, 470, 104, i < 1 ? { on: 0, now: [q[2] + q[3]] } : { on: 0, now: [q[2] + q[3]].concat(i === 2 ? ['5@moves'] : []) }) + t.line('M470,' + (y + 14) + ' v76', A(), q[4], 0, 5) + t.mono(500, y + 44, q[0], A()) + t.txt(500, y + 80, q[1], A()); });
    s += t.ar('M276,330 H370 V180 H446', [458, 180], O(2, '@ask')) + t.h(276, 458, 330, O(2, '@ask')) + t.ar('M276,330 H370 V468 H446', [458, 468], O(2, '@ask'));
    s += t.ltag('Read', 952, 180, A(['4@read'])) + t.ltag('Read', 952, 324, A(['4@read'])) + t.ltag('Write', 952, 468, A(['5@moves'])) + t.txt(952, 250, 'They change nothing', O(4, '@nothing'));
    return { s: s, dy: 14 };
  };

  S[3] = function () {
    var s = t.net(170, 280, .9, 'n3', A(['1@model', '2@it']), 'Model') + t.win(440, 176, 270, 210, 'Your code', 'code', A(['2@code', '6@code'])) + t.txt(464, 316, 'runs the tools', O(2, '@work')) + t.sheet(880, 132, 304, 96, A(['4@finds', '8@reads'])) + t.b(904, 172, 'Read tools', A()) + t.txt(904, 206, 'run freely', O(8, '@freely'));
    s += t.sheet(880, 350, 304, 96, A(['8@write'])) + t.line('M880,364 v68', A(), RED, 0, 5) + t.b(904, 390, 'Pay tool', A()) + t.txt(904, 424, 'waits for a yes', O(8, '@waits'));
    s += t.h(262, 428, 236, O(3, '@asks')) + t.txt(276, 222, 'find: power', O(3, '@power')) + t.h(722, 868, 190, O(4, '@code')) + t.ar('M868,212 H734', [722, 212], O(4, '@finds'), GREEN, { a: 180 }) + t.txt(464, 268, 'BILL-1001: $84.20', O(4, '@eighty')) + t.h(428, 262, 292, O(4, '@dollars'), GREEN);
    s += t.h(262, 428, 348, O(5, '@asks')) + t.txt(276, 334, 'pay it', O(5, '@pay')) + t.badge(790, 396, 0, O(6, '@stops')) + t.line('M722,360 H770 V396 M806,396 H866', O(6, '@stops'), RED, 1) + t.person('Alice', 575, 552, 1.15, A(['6@person']), {}) + t.v(575, 440, 396, O(6, '@waits'));
    s += t.tag('Two kinds, two rules', 1032, 500, A(['7@rules'])) + t.tag('It only asks', 170, 430, N(2, '@asks'));
    return { s: s };
  };

  S[4] = function () {
    var g = W.G, s = W.shop(g, A(['2@cashier', '3@he']), A(['1@alice', '2@she']), N(2, '@lamp'));
    s += t.tag('Alice', 150, 566, A(['1@alice'])) + t.tag('New cashier', 330, 606, N(2, '@cashier'));
    s += W.receipt(700, 116, 300, N(3, '@receipt', ['5@receipt']), O(3, '@receipt')) + t.ltag('Looks often', 1022, 214, N(3, '@often')) ;
    s += W.till(900, 512, 3.1, { on: 0, off: '5@key', now: ['4@drawer'] }) + W.till(900, 512, 3.1, N(5, L(5, '@key') + 450, ['7@key']), { key: 1 }) + t.tag('Drawer: closed', 900, 606, N(4, '@closed', ['7@closed']));
    s += t.person(W.BOSS, 1110, 520, 1.45, N(5, '@manager'), {}, 'Manager') + t.tag('The key of the manager', 1050, 336, N(5, '@key', ['7@key'])) + t.card(500, 552, 236, ['Ask the manager!'], N(6, '@sign'), '#C3CAD8');
    return { s: s, dy: -4 };
  };

  S[5] = function () {
    var s = t.b(96, 128, 'In the shop', A()) + t.b(690, 128, 'In your program', O(1, '@model')), y = [196, 318, 440, 562];
    s += t.person(W.CASH, 150, y[0] + 44, 1.2, A(['1@cashier']), {}, 0) + t.ltag('The new cashier', 260, y[0], A(['1@cashier'])) + k.part('<g transform="translate(150 ' + y[1] + ')"><rect x="-30" y="-42" width="60" height="84" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.6"/><path d="M-30,-37 a5,5 0 0 1 5,-5 h50 a5,5 0 0 1 5,5 v5 h-60 Z" fill="#C07F6E"/><path d="M-19,-16 h38 M-19,-2 h30 M-19,12 h38 M-19,26 h20" stroke="#B9C5DA" stroke-width="4" stroke-linecap="round"/></g>', t.KP(O(2, '@look'))) + t.ltag('A look at the receipt', 260, y[1], N(2, '@look'));
    s += W.till(150, y[2] + 26, 1.7, N(3, '@drawer')) + t.ltag('The drawer', 260, y[2], N(3, '@drawer')) + W.till(150, y[3] + 26, 1.7, N(4, '@key'), { key: 1 }) + t.ltag('The key', 260, y[3], N(4, '@key'));
    [['@model', 1], ['@tool', 2], ['@tool', 3], ['@stop', 4]].forEach(function (q, i) { s += t.h(520, 666, y[i], O(q[1], q[0])); });
    s += t.net(740, y[0], .55, 'n5', N(1, '@model')) + t.ltag('The model', 820, y[0], N(1, '@model')) + t.box(690, y[1] - 30, 300, 'Read tool', 'data', N(2, '@tool')) + t.box(690, y[2] - 30, 300, 'Pay tool', 'code', N(3, '@tool')) + t.code(690, y[3] - 62, 494, 'The stop', [['answer == ' + tok.s('"y"')]], N(4, '@stop'), 30);
    return { s: s, dy: -8 };
  };

  S[6] = function () {
    var X = 96, s = t.sheet(X, 112, 640, 306, A(['1@bills'])) + t.b(X + 24, 150, 'user', A(['3@id'])) + t.b(X + 150, 150, 'bill', A()) + t.b(X + 310, 150, 'company', A()) + t.b(X + 616, 150, 'amount', A(), 'end') + t.line('M' + X + ',168 H' + (X + 640), A());
    [['u-100', 'BILL-1001', 'City Power', '$84.20'], ['u-100', 'BILL-1002', 'Metro Water', '$41.75'], ['u-100', 'BILL-1003', 'City Power', '$79.10'], ['u-200', 'BILL-2001', 'Metro Water', '$55.00']].forEach(function (q, i) { var y = 212 + i * 54, o = i < 3 ? A(['4@search']) : { on: 0, off: '4@search', now: ['1@another'] }; s += t.row(X, y, 640, '', '', o) + t.txt(X + 24, y, q[0], o) + t.txt(X + 150, y, q[1], o) + t.txt(X + 310, y, q[2], o) + t.b(X + 616, y, q[3], o, 'end'); });
    s += t.ltag('A bill of another person', X + 24, 460, N(1, '@another', [], '4@search')) + t.txt(X + 24, 374, 'not visible for Alice', O(4, L(4, '@search') + 500), { c: 'k' });
    s += t.net(960, 190, .85, 'n6', A(['2@model', '3@it']), 'Model') + t.tag('Never sees a user id', 960, 350, N(3, '@never')) + t.person('Alice', 160, 590, 1.0, A(['4@login']), { pose: 'phone' }, 0) + t.h(200, 296, 560, A()) + t.box(308, 530, 200, 'Login', 'serve', A(['4@login'])) + t.h(520, 616, 560, O(4, '@adds'));
    s += t.code(630, 440, 554, 'The search of the read tool', [['WHERE user_id = ' + tok.s("'u-100'"), 4, '@adds']], N(4, '@code'));
    return { s: s };
  };

  S[7] = function () {
    var s = t.net(170, 290, 1, 'n7', A(['4@model']), 'Model') + t.win(980, 124, 204, 380, 'Pay tool', 'code', A(['1@tool'])) + ['The amount', 'The date', 'The user'].map(function (q, i) { return k.part(k.tick(1012, [212, 414, 470][i]), t.KP(O(1, L(1, '@checks') + i * 250))) + t.txt(1036, [220, 422, 478][i], q, O(1, L(1, '@checks') + i * 250)); }).join('');
    s += t.msg(330, 128, ['pay $5,000 on BILL-1001'], O(2, '@amount'), { fill: '#F4E2DD' }) + t.h(270, 966, 190, O(2, '@amount')) + t.msg(330, 210, ['You can pay at most 84.20.'], N(2, '@error'), { fill: '#EAF1E8' }) + t.h(966, 270, 270, O(2, '@error'), GREEN);
    s += t.msg(330, 330, ['pay on 2020-01-01'], O(3, '@date'), { fill: '#F4E2DD' }) + t.h(270, 966, 392, O(3, '@date')) + t.msg(330, 412, ['This date is in the past. Today is ...'], N(3, '@error'), { fill: '#EAF1E8' }) + t.h(966, 270, 472, O(3, '@error'), GREEN);
    s += t.tag('The model corrects its request', 300, 560, A(['4@correct'])) + t.tag('User: from the login', 684, 560, N(5, '@login')) + t.tag('Not from the model', 966, 560, N(5, '@never')) + t.note(96, 620, 'Errors of the lab, shortened', A());
    return { s: s };
  };

  S[8] = function () {
    var s = t.net(170, 220, .85, 'n8', A(['1@model', '7@model']), 'Model') + t.h(262, 384, 220, O(1, '@asks')) + t.txt(286, 206, 'pay it', O(1, '@pay'));
    s += t.paper(400, 112, 420, 300, 'Approval needed', NAVY, A(['2@stops', '3@shows'])) + t.row(400, 212, 420, 'Bill', 'BILL-1001', N(3, '@bill')) + t.row(400, 258, 420, 'Amount', '$84.20', N(3, '@amount')) + t.row(400, 304, 420, 'Date', 'the due date', N(3, '@date'));
    s += k.part('<rect x="424" y="338" width="176" height="48" rx="9" fill="#fff" stroke="' + NAVY + '" stroke-width="1.8"/>' + k.text(512, 370, 'No', { a: 'middle', s: 'font-weight:650' }), t.KP(A())) + k.part('<rect x="620" y="338" width="176" height="48" rx="9" fill="' + NAVY + '"/>' + k.text(708, 370, 'Yes', { a: 'middle', s: 'font-weight:650;fill:#fff' }), t.KP(A()));
    s += t.box(980, 190, 204, 'Pay tool', 'code', A(['4@tool'])) + t.h(834, 966, 220, O(4, '@yes'), GREEN) + t.tag('yes', 900, 180, N(4, '@yes')) + t.person('Alice', 900, 380, 1.15, A(['3@alice']), {}, 'Alice') + t.tag('Anything else: no', 1070, 300, N(5, '@anything'));
    s += t.code(96, 456, 620, 'In the loop of your code', [[tok.k('if') + ' name ' + tok.k('in') + ' NEEDS_APPROVAL: approve()', 2, '@code']], A(['6@stop', '7@step'])) + t.card(770, 474, 414, ['"Please ask first."', 'The model can ignore this'], N(6, '@sentence', ['7@ignore']), '#C3CAD8') + t.note(96, 612, 'The code of the lab, shortened', A());
    return { s: s, dy: -4 };
  };

  S[9] = function () {
    var s = t.person('Alice', 150, 250, 1.3, A(['1@person', '6@person']), {}) + t.msg(230, 128, ['Pay $5,000 on my', 'power bill today.'], O(2, '@pay'), { fill: '#DCE5F4' }) + t.note(230, 234, 'The bill: $84.20', O(2, '@small'));
    s += t.box(560, 136, 210, 'Pay tool', 'code', A(['3@tool'])) + t.h(470, 546, 166, O(3, '@tool')) + t.ltag('$5,000: refused', 800, 166, N(3, '@refused'));
    var i; s += t.b(560, 260, '240 tries of the test', A());
    for (i = 0; i < 240; i++) { if (i % 40) continue; s += k.part(Array.from({ length: 40 }, function (_, j) { return '<rect x="' + (560 + j * 15.6) + '" y="' + (276 + (i / 40) * 15.6) + '" width="12" height="12" rx="2.6" fill="' + '#DCE5F4' + '"/>'; }).join(''), t.KP(A())); }
    [57, 132, 203].forEach(function (n, q) { s += k.part('<rect x="' + (558 + (n % 40) * 15.6) + '" y="' + (274 + Math.floor(n / 40) * 15.6) + '" width="16" height="16" rx="3" fill="' + RED + '"/>', t.KP(O(4, L(4, '@three') + q * 250))); });
    s += t.tag('3 times: paid $84.20', 676, 404, N(4, '@paid')) + t.tag('Code finds no fault', 950, 404, N(5, '@code'));
    s += t.card(96, 420, 380, ['Pay $84.20?', 'Nobody asked for that. No.'], N(5, '@ask', ['6@stop']), RED) + t.tag('The approval in code, before the write tool', 640, 562, N(7, '@approval')) + t.note(560, 460, 'Real runs on our computer', A());
    return { s: s };
  };
})();

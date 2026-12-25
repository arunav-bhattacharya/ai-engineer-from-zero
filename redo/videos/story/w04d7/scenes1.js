/* Steps 1 to 9: the wrong queue, what a classifier returns, the data, two labels, the boy at the desk, the rule, a difficult ticket, three prompts, the score. */
(function () {
  var k = KIT, S = k.S, t = k.z, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok;
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', BADT = 'font-weight:650;fill:#8E4636';
  var W = k.w4 = { HELP: { top: '#8A93A8', topD: '#6F788D', hair: '#A9865C', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' }, BOY: { top: '#93AB90', topD: '#748D72', hair: '#6B4A35', pants: '#3F4B66', pantsD: '#323D56', bag: '#8DA3C4' }, DOC: { coat: 1, steth: 1, hair: '#7E7A78', cut: 'crop', pants: '#53606F', pantsD: '#434E5B' } };
  W.ticket = function (x, y, o, w) { return t.paper(x, y, w || 420, 164, 'Ticket 11', TEAL, o) + t.txt(x + 24, y + 98, 'Someone changed the email on my', o) + t.txt(x + 24, y + 132, "account. Now I can't log in.", o); };
  // the front desk of the school: a room, the desk with the helper, the boy, Grace
  W.desk = function (g, h, b, gr) { var p = t.at(g, 22, 2); return t.room('CityOffice', g, 104, 66, A()) + k.part(k.halo(p[0], p[1] - 14, 50, 28) + k.draw('PhoneDesk', p[0], p[1], g.f * 1.1, { who: W.HELP }), t.KP(h)) + (b ? t.thing('Pupil', g, -22, -44, b, Object.assign({}, W.BOY), 24) : '') + (gr ? t.who('Grace', g, -84, -26, gr) : ''); };
  W.quiet = function (g, o) { var q = t.at(g, 4, 4); return t.room('WardRoom', g, 104, 66, o) + k.part(k.draw('WardBed', q[0], q[1], g.f, {}), t.KP(o)); };
  W.clinic = function (g, o) { return t.room('Clinic', g, 96, 60, o) + t.who(W.DOC, g, -14, -10, o); };

  S[1] = function () {
    var s = t.person('Grace', 146, 420, 1.35, A(['1@grace', '2@she']), { pose: 'phone' }) + W.ticket(230, 124, N(1, '@writes', ['2@changed']), 430);
    s += t.v(445, 300, 356, O(3, '@reads')) + t.box(330, 370, 230, 'Program', 'code', A(['3@program'])) + t.tag('Label: login problem', 445, 476, N(4, '@login')) + t.ar('M574,400 H700 V322 H756', [768, 322], O(4, '@queue'));
    s += t.paper(782, 124, 402, 306, 'Queue: lost passwords', BLUE, A(['4@queue'])) + ['I forgot my password.', 'The reset link has expired.', 'The code never arrives.'].map(function (q, i) { return t.txt(806, 222 + i * 48, q, A()); }).join('') + t.row(782, 370, 402, 'Ticket 11: Grace', 'waits', N(5, '@waits'), { s: BADT });
    s += t.person({ top: '#5A6072', topD: '#474C5C', hair: '#3A3F4D', wears: 'hoodie', pants: '#3A4052', pantsD: '#2E3342' }, 1146, 556, 1.05, O(5, '@stranger'), { pose: 'phone', flip: 1 }, 0) + t.tag('A stranger has her account', 920, 520, N(5, '@stranger')) + t.note(230, 600, 'Example app and tickets', A());
    return { s: s };
  };

  S[2] = function () {
    var s = W.ticket(96, 118, A(), 420) + t.tag('Right label: fraud', 306, 326, N(1, '@fraud')) + t.tag('How do you know?', 306, 382, N(2, '@how', [3]));
    s += t.box(600, 170, 200, 'Classifier', 'code', A(['4@classifier', '5@label'])) + t.h(530, 590, 200, O(4, '@classifier'));
    s += t.paper(872, 118, 312, 208, 'It returns', NAVY, N(7, '@returns')) + t.h(812, 860, 200, O(7, '@returns')) + t.row(872, 218, 312, 'category', 'fraud', N(7, '@category')) + t.row(872, 264, 312, 'priority', 'high', N(7, '@priority')) + t.row(872, 310, 312, 'reason', 'email changed', N(7, '@reason'));
    s += t.b(96, 478, 'The fixed set of categories', A()); var x = 96;
    ['payment failed', 'duplicate charge', 'autopay', 'account access', 'fees', 'fraud', 'general'].forEach(function (q, i) { s += t.ltag(q, x, i < 4 ? 520 : 574, { on: 0, now: ['5@fixed'].concat(i === 4 ? ['8@fees'] : i === 5 ? ['8@fraud'] : i === 0 ? ['8@failed'] : []) }); x += k.tw(q) + 44; if (i === 3) x = 96; });
    return { s: s };
  };

  S[3] = function () {
    var s = t.b(96, 134, '20 test tickets', A()), i, x, y;
    for (i = 0; i < 20; i++) { x = 96 + (i % 10) * 60; y = 154 + Math.floor(i / 10) * 60; s += k.part('<rect class="' + (i === 10 ? 'hl' : '') + '" x="' + (x - 5) + '" y="' + (y - 5) + '" width="62" height="62" rx="12"' + (i === 10 ? '' : ' fill="none"') + '/><rect class="sheet" x="' + x + '" y="' + y + '" width="52" height="52" rx="8"/>' + k.text(x + 26, y + 34, String(i + 1), { a: 'middle' }), t.KP(i === 10 ? { on: 0, now: ['2@grace'] } : A())); }
    s += t.tag('Grace', 138, 312, N(2, '@grace')) + t.ltag('Labels chosen by a person', 200, 312, N(3, '@person'));
    s += t.b(804, 134, '14 solved examples', A());
    for (i = 0; i < 14; i++) { x = 804 + (i % 7) * 54; y = 154 + Math.floor(i / 7) * 60; s += k.part('<rect x="' + x + '" y="' + y + '" width="46" height="52" rx="8" fill="#fff" stroke="#C3CAD8" stroke-width="1.5"/>', t.KP(A())) + k.part('<rect x="' + x + '" y="' + y + '" width="46" height="52" rx="8" fill="#EAF1E8" stroke="' + SAGE + '" stroke-width="1.5"/>' + k.tick(x + 23, y + 26), t.KP(O(4, L(4, '@solved') + i * 50))); }
    s += t.line('M740,120 V340', O(4, '@none'), RED, 1, 2.4) + t.tag('No ticket in both', 984, 312, N(4, '@none'));
    s += t.paper(96, 396, 600, 160, 'A prompt with the answer in it', RED, N(6, '@prompt')) + t.txt(120, 496, 'Ticket 11 is fraud.  What is ticket 11?', O(6, '@answer')) + t.badge(664, 426, 0, O(6, '@nothing')) + t.tag('Proves nothing', 830, 476, N(6, '@nothing'));
    s += t.tag('First the data, then the model', 940, 560, A(['1@before', '7@before']));
    return { s: s };
  };

  S[4] = function () {
    var s = W.ticket(96, 200, A(['1@ticket']), 430) + t.b(700, 146, 'It fits two', A()) + t.sheet(700, 168, 300, 84, A(['2@login'])) + t.b(724, 218, 'account access', A()) + t.sheet(700, 316, 300, 84, A(['2@fraud'])) + t.b(724, 366, 'fraud', A());
    s += t.ar('M540,270 C600,270 620,210 676,210', [688, 210], O(2, '@login', '4@fraud'), NAVY) + t.ar('M540,290 C600,290 620,358 676,358', [688, 358], O(2, '@fraud'), NAVY);
    s += t.tag('Exactly one', 850, 440, N(3, '@one')) + t.paper(96, 420, 520, 140, 'Tie-break rule in the prompt', NAVY, N(4, '@prompt')) + t.b(120, 522, 'If fraud and another fit: fraud wins.', O(4, '@fraud')) + t.badge(972, 358, 1, O(4, '@wins')) + t.badge(972, 210, 0, O(4, '@wins'));
    s += t.tag('A missed fraud case costs money', 860, 520, N(5, '@missed'));
    return { s: s };
  };

  var G = { x: 350, y: 368, f: 1.24 }, Q1 = { x: 980, y: 254, f: .74 }, Q2 = { x: 980, y: 524, f: .74 };
  S[5] = function () {
    var s = W.desk(G, A(['1@desk', '6@helper']), N(2, '@boy', ['4@he', '6@boy']), A(['1@grace']));
    s += k.part(k.label(134, 512, 'Grace', t.at(G, -84, -26, -3)), A(['1@grace'])) + t.tag('Front desk of the school', 460, 600, A(['1@desk'])) + t.ltag('Headache', 96, 566, N(2, '@headache', ['6@headache']));
    s += t.ltag('Fell on his head', 96, 618, N(4, '@fell'));
    s += W.quiet(Q1, A(['3@quiet', '6@quiet'])) + t.tag('Sick child: quiet room', 980, 366, A(['3@quiet', '6@quiet'])) + W.clinic(Q2, A(['5@doctor'])) + t.tag('Accident: doctor', 980, 632, A(['5@doctor']));
    s += t.ar('M590,300 C680,290 740,262 812,250', [824, 248], O(6, '@sends'), RED, { a: -14 }) + t.badge(706, 240, 0, O(6, '@quiet'));
    return { s: s, dy: -6 };
  };

  S[6] = function () {
    var g = { x: 306, y: 330, f: 1.0 }, s = W.desk(g, A(['2@helper', '3@helper']), A(['1@fall']), 0);
    s += t.paper(560, 118, 624, 130, 'Rule of the school', PLUM, N(1, '@rule', ['4@written'])) + t.b(586, 216, 'After a fall on the head, the doctor wins.', O(1, '@after'));
    s += t.tag('No guess', 306, 510, N(2, '@guess'));
    s += t.b(560, 318, 'At the school', A()) + t.b(920, 318, 'In your program', A());
    s += [['The helper', 'Classifier', 3, '@helper', '@classifier'], ['The two places', 'Two labels', 3, '@places', '@labels'], ['The written rule', 'Tie-break rule', 4, '@written', '@tie']].map(function (q, i) { var y = 364 + i * 76; return t.ltag(q[0], 560, y, A([q[2] + q[3]])) + t.h(790, 900, y, O(q[2], q[4])) + t.ltag(q[1], 920, y, N(q[2], q[4])); }).join('');
    s += t.b(920, 574, 'With fraud: fraud', O(4, '@prompt')) + t.b(560, 574, 'After a fall: the doctor', O(4, '@written'));
    return { s: s };
  };

  S[7] = function () {
    var s = t.paper(96, 112, 660, 262, 'Rules in the prompt', NAVY, A(['1@prompt', '7@rule'])) + [['fees', 'questions about fees, or fees charged'], ['duplicate charge', 'one payment, taken two times'], ['fraud', 'not made by the customer']].map(function (q, i) { return t.b(120, 212 + i * 46, q[0], O(1, L(1, '@category') + i * 200)) + t.txt(330, 212 + i * 46, q[1], O(1, L(1, '@category') + i * 200)); }).join('') + t.b(120, 350, 'high priority', O(1, '@priority')) + t.txt(330, 350, 'fraud, or a bill due in 2 days', O(1, '@priority'));
    s += t.paper(96, 410, 560, 150, 'Ticket 19', TEAL, A(['2@difficult', '3@customer'])) + t.txt(120, 508, 'The late fee shows up two times on my', A()) + t.txt(120, 542, 'statement for the same bill.', A());
    s += t.ar('M670,470 C740,470 750,440 806,440', [818, 440], O(4, '@sounds'), RED) + t.ltag('duplicate charge', 832, 440, A(['4@double'])) + t.badge(1076, 440, 0, O(4, '@only')) + t.ar('M670,500 C740,500 750,530 806,530', [818, 530], O(5, '@right'), GREEN) + t.ltag('fees', 832, 530, A(['5@fees'])) + t.badge(930, 530, 1, O(5, '@fees'));
    s += t.card(800, 118, 384, ['Small models often miss it', 'They see "two times"'], N(6, '@small'), RED) + t.tag('A written rule decides', 992, 288, N(7, '@written'));
    return { s: s };
  };

  S[8] = function () {
    var s = t.b(96, 134, 'The same 20 tickets', O(3, '@same')), i, j, X = [96, 470, 844], nm = ['Rules only', 'Rules and 7 examples', 'Rules and 4 similar ones'], on = [[4, '@first'], [5, '@second'], [6, '@third']];
    for (i = 0; i < 20; i++) s += t.bar(360 + i * 40, 112, 32, 32, '#DCE5F4', O(3, L(3, '@twenty') + i * 40));
    for (i = 0; i < 3; i++) {
      s += t.v(X[i] + 170, 158, 196, O(on[i][0], on[i][1])) + t.sheet(X[i], 208, 340, 330, O(3, L(3, '@three') + i * 200)) + t.b(X[i] + 24, 246, nm[i], O(3, L(3, '@three') + i * 200)) + t.bar(X[i] + 24, 266, 292, 54, NAVY, { on: 3, wait: L(3, '@three') + i * 200, now: i ? [] : ['4@rules'] }, 'Rules');
      for (j = 0; j < [0, 7, 4][i]; j++) s += t.bar(X[i] + 24 + (j % 4) * 74, 334 + Math.floor(j / 4) * 66, 66, 56, i === 1 ? SAGE : TEAL, O(on[i][0], L(on[i][0], i === 1 ? '@seven' : '@four') + j * 90));
    }
    s += t.txt(494, 506, 'one for each category', O(5, '@category')) + t.txt(868, 506, 'most similar to the ticket', O(6, '@similar'));
    s += t.paper(96, 130, 560, 420, 'A prompt', NAVY, { on: 0, now: ['1@prompt'], off: 3 }) + t.bar(126, 214, 500, 130, NAVY, { on: 0, off: 3 }, 'Rules') + t.bar(126, 366, 500, 150, SAGE, { on: 0, now: ['1@examples'], off: 3 }, 'Solved examples?', '#1F2A44') + t.h(670, 822, 270, { on: 0, off: 3 }) + t.net(940, 270, 1.25, 'n8', { on: 0, off: 3 }, 0) + t.tag('Better labels?', 940, 410, { on: 0, now: ['1@better'], off: 3 }) + t.tag('Measure it', 940, 480, { on: 2, wait: '@measure', now: ['2@measure'], off: 3 }) + t.tag('The rest stays the same', 640, 586, N(7, '@same')) + t.tag('A gap: the examples', 1014, 586, N(8, '@examples'));
    return { s: s };
  };

  S[9] = function () {
    var X = 390, u = 7.7, s = t.b(96, 134, '68 test tickets, 10 categories', A()) + t.b(96, 230, 'Simple prompt', A()) + t.b(96, 350, 'With similar examples', A(['4@similar']));
    s += t.bar(X, 196, 100 * u, 56, '#EEF0F4', A()) + t.bar(X, 316, 100 * u, 56, '#EEF0F4', A()) + t.bar(X, 196, 74 * u, 56, BLUE, N(2, '@seventy'), '74 percent right', '#1F2A44') + t.b(X + 24, 353, '?', O(4, '@far', '5@ninety')) + t.bar(X, 316, 94 * u, 56, NAVY, N(5, '@ninety'), '94 percent right');
    s += t.line('M' + X + ',410 H' + (X + 770), A(), '#8793AC') + [0, 25, 50, 75, 100].map(function (q) { return t.line('M' + (X + q * u) + ',404 v12', A(), '#8793AC') + t.note(X + q * u, 440, String(q), A(), 'middle'); }).join('');
    s += t.tag('Your guess?', 230, 410, N(3, '@guess', [4], 5)) + t.tag('Your result can differ', 390, 520, N(6, '@differ')) + t.tag('One change in each run', 780, 520, N(7, '@one')) + t.note(96, 610, 'Classification guide of Anthropic', A());
    return { s: s, dy: 10 };
  };
})();

/* Steps 1 to 7: the wrong answer, the rules, what they cannot see, the smoke alarm, who is who, the forty reports, the misses. */
(function () {
  var k = KIT, S = k.S, t = k.z, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED;
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', PALE = '#EEF0F4', BADT = 'font-weight:650;fill:#8E4636';
  var W = k.w15 = { CUST: { top: '#A9744F', topD: '#8D5F3F', hair: '#C9A66E', cut: 'crop', pants: '#4E5A52', pantsD: '#3F4942' } };
  W.th = function (x, y, z, name, o, rx) { return k.part(k.halo(x, y, (rx || 28) * z, (rx || 28) * z * .5) + k.draw(name, x, y, z, {}), t.KP(o)); };
  W.wish = function (x, y, o) { return t.msg(x, y, ['Please not before', '12 January!'], o, { fill: '#DCE5F4' }); };
  // n small squares; f(i) gives the colour
  W.sq = function (x, y, n, cols, size, gap, f, o) { var s = '', i; for (i = 0; i < n; i++) { var c = f(i); s += '<rect x="' + (x + (i % cols) * (size + gap)) + '" y="' + (y + Math.floor(i / cols) * (size + gap)) + '" width="' + size + '" height="' + size + '" rx="5" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.4"/>'; } return k.part(s, t.KP(o)); };
  W.G = ['#DDE8DA', '#93AB90']; W.B = ['#E8C4B8', RED]; W.E = ['#F3F4F7', '#D3D8E3']; W.Y = ['#D9DFEA', '#8793AC'];
  // the kitchen of Mia
  W.kitchen = function (g, o, m, toast) { return t.room('HomeKitchen', g, 104, 66, o) + (toast || '') + t.who('Mia', g, -20, -26, m); };

  S[1] = function () {
    var s = t.person(W.CUST, 150, 320, 1.5, A(['2@customer']), { pose: 'phone' }, 'Customer') + W.wish(96, 112, N(2, '@please', ['3@salary'])) + t.box(400, 230, 200, 'Helper', 'chat', A(['1@helper', '4@helper'])) + t.h(220, 388, 260, O(2, '@writes'));
    s += t.paper(700, 112, 484, 262, 'The report', TEAL, N(4, '@report', ['6@report'])) + t.h(612, 688, 260, O(4, '@writes')) + t.row(700, 212, 484, 'Plan', 'pay again', O(4, '@plan')) + t.row(700, 262, 484, 'Day', '5 January', N(4, '@fifth'), { s: BADT }) + t.txt(724, 312, 'Salary: 12 January', O(4, '@fifth')) + t.badge(1150, 304, 0, O(4, '@fifth'));
    s += t.b(96, 446, '36 runs, all finished', A()) + W.sq(96, 464, 36, 18, 34, 7, function () { return W.E; }, A()) + W.sq(96, 464, 36, 18, 34, 7, function (i) { return i < 9 ? W.G : W.B; }, O(5, '@twenty')) + t.tag('27 wrong answers go out', 330, 584, N(5, '@wrong'));
    s += t.person('Mia', 900, 520, 1.45, A(['1@mia'])) + t.tag('Who reads it first?', 1076, 440, N(6, '@who', [7]));
    return { s: s, dy: -4 };
  };

  S[2] = function () {
    var R = [['Amount', '107.10', '107.10', '5@amount', 1], ['Returned payment fee', '25.00', '25.00', '6@fees', 1], ['Late fee', '0.00', '30.00', '6@fees', 0], ['Total', '132.10', '162.10', '6@sum', 0]];
    var s = t.box(96, 112, 190, 'Helper', 'chat', A(['1@helper'])) + t.h(298, 336, 142, A()) + t.box(350, 112, 220, 'Checker', 'code', A(['1@checker', '2@code'])) + t.h(582, 620, 142, A()) + t.person(W.CUST, 660, 182, .95, A(['1@customer']), { pose: 'phone' }, 0) + t.person('Mia', 1010, 440, 1.9, A(['1@mia']));
    s += t.tag('Normal code, no model', 910, 128, N(2, '@normal')) + t.tag('A model reads its own work badly', 910, 184, N(3, '@weak'));
    s += t.sheet(96, 232, 700, 280, A(['4@compares'])) + t.b(120, 270, 'Field', A()) + t.b(560, 270, 'Report', A(['4@field']), 'end') + t.b(724, 270, 'Data', A(), 'end') + t.line('M96,288 H796', A());
    R.forEach(function (q, i) { var y = 330 + i * 50, b = +q[3][0], w = q[3].slice(1); s += t.row(96, y, 700, q[0], '', A([q[3]])) + t.b(560, y, q[1], A(), 'end') + t.b(724, y, q[2], O(4, L(4, '@data') + i * 120), 'end') + t.badge(764, y - 8, q[4], O(b, L(b, w) + (i === 2 ? 500 : 250))); });
    s += t.paper(96, 528, 700, 112, 'Defects', RED, N(7, '@defect')) + t.mono(120, 616, 'R6:late_fee_usd', O(7, '@defect')) + t.mono(460, 616, 'R7:total_usd', O(7, L(7, '@defect') + 300)) + t.ltag('First the rule, then the field', 830, 580, N(7, '@name')) + t.note(830, 632, 'Example report', A());
    return { s: s, dy: -2 };
  };

  S[3] = function () {
    var s = t.paper(480, 112, 340, 330, 'The report', TEAL, A(['1@plan', '3@report'])) + t.row(480, 212, 340, 'Day', '5 January', A(['2@day'])) + t.row(480, 264, 340, 'Late fee', '$0', A()) + t.row(480, 316, 340, 'Total', '$132.10', A(['2@sum'])) + t.txt(504, 402, 'The bank allows this day', O(2, '@allows'));
    s += t.paper(884, 112, 300, 214, 'The rules', NAVY, A(['4@rules'])) + ['Day allowed', 'Sum right', 'All others'].map(function (q, i) { var o = O(i < 2 ? 2 : 3, ['@allows', '@sum', '@yes'][i]); return t.txt(908, 212 + i * 42, q, A()) + t.badge(1150, 204 + i * 42, 1, o); }).join('') + t.h(872, 830, 212, A()) + t.box(884, 382, 300, 'Bank data', 'data', A(['4@data'])) + t.v(1034, 372, 338, A());
    s += t.person(W.CUST, 160, 340, 1.5, A(['1@customer']), { pose: 'phone' }, 'Customer') + W.wish(96, 118, A(['5@message'])) + t.line('M416,112 V446', O(5, '@not'), RED, 1, 2.6) + t.tag('Not read', 240, 440, N(5, '@read'));
    s += t.tag('It goes out', 650, 500, N(3, '@out')) + t.person('Mia', 480, 590, 1.1, A(['6@mia']), {}, 0) + t.ltag('First test the checker', 540, 560, N(6, '@test')) + t.txt(884, 500, 'The plan is still wrong', O(5, '@message'));
    return { s: s, dy: -6 };
  };

  S[4] = function () {
    var g = { x: 320, y: 340, f: 1.24 }, s = W.kitchen(g, A(['1@kitchen']), A(['1@mia', '5@she'])) + k.part(k.label(150, 540, 'Mia', t.at(g, -20, -26, -3)), A(['1@mia'])) + t.tag('Smoke alarm: two ways to fail', 390, 596, N(2, '@two'));
    var row = function (y, toaster, bad, good, b, wIn, wBad, wGood, l1, l2, l3) { return t.sheet(640, y, 544, 236, A([b + wIn])) + W.th(730, y + 176, 1.8, toaster, A([b + wIn])) + t.ltag(l1, 792, y + 32, A([b + wIn])) + t.h(796, 838, y + 140, A()) + k.part(k.draw('AlarmQuiet', 896, y + 204, 1.9, {}), t.KP({ on: 0, off: bad === 'AlarmRings' ? b + wBad : 6 + wGood })) + (bad === 'AlarmRings' ? k.part(k.draw('AlarmRings', 896, y + 204, 1.9, {}), t.KP({ on: b, wait: wBad, off: 6 + wGood })) + k.part(k.draw('AlarmQuiet', 896, y + 204, 1.9, {}), t.KP(O(6, wGood))) : k.part(k.draw('AlarmRings', 896, y + 204, 1.9, {}), t.KP(O(6, wGood)))) + part2(y, b, wBad, wGood, l2, l3); };
    var part2 = function (y, b, wBad, wGood, l2, l3) { return k.part(k.label(0, y + 104, l2, null, { left: 990 }), N(b, wBad, [])) + k.part(k.label(0, y + 172, l3, null, { left: 990 }), N(6, wGood)); };
    s += row(104, 'ToastFire', 'AlarmQuiet', 'AlarmRings', 3, '@smoke', '@quiet', '@ring', 'Real smoke', 'Bad: quiet', 'Good: it rings') + row(356, 'ToastSmoke', 'AlarmRings', 'AlarmQuiet', 4, '@toast', '@rings', '@quiet', 'Only toast', 'Bad: it rings', 'Good: quiet');
    return { s: s, dy: -2 };
  };

  S[5] = function () {
    var y = [170, 290, 410, 530], s = t.b(96, 120, 'In the kitchen', A()) + t.b(620, 120, 'In your program', A());
    s += k.part(k.draw('AlarmQuiet', 150, y[0] + 46, .95, {}), t.KP(A(['1@alarm']))) + W.th(150, y[1] + 38, 1.05, 'ToastFire', A(['2@smoke'])) + W.th(352, y[1] + 38, 1.05, 'ToastSmoke', A(['2@toast'])) + k.part(k.draw('AlarmQuiet', 150, y[2] + 46, .95, {}), t.KP(A(['3@quiet']))) + k.part(k.draw('AlarmRings', 150, y[3] + 46, .95, {}), t.KP(A(['4@rings'])));
    s += t.ltag('The alarm', 210, y[0], A(['1@alarm'])) + t.ltag('Smoke', 208, y[1], A(['2@smoke'])) + t.ltag('Toast', 406, y[1], A(['2@toast'])) + t.ltag('Quiet at smoke', 210, y[2], A(['3@quiet'])) + t.ltag('Rings at toast', 210, y[3], A(['4@rings']));
    [[1, '@checker'], [2, '@bad'], [3, '@customer'], [4, '@good']].forEach(function (q, i) { s += t.h(502, 592, y[i], O(q[0], q[1])); });
    s += t.box(620, y[0] - 30, 240, 'The checker', 'code', N(1, '@checker')) + t.ltag('A bad report', 620, y[1], N(2, '@bad')) + t.ltag('A good report', 830, y[1], N(2, '@good')) + t.card(620, y[2] - 46, 400, ['A bad report passes', 'A customer gets a wrong answer'], N(3, '@customer'), RED) + t.person(W.CUST, 1110, y[2] + 46, 1.1, O(3, '@customer'), { pose: 'phone' }, 0) + t.card(620, y[3] - 46, 400, ['A good report goes back', 'It costs time'], N(4, '@good'), PLUM) + t.person('Mia', 1110, y[3] + 60, 1.1, O(4, '@time'), {}, 0);
    return { s: s, dy: 2 };
  };

  S[6] = function () {
    var s = t.b(96, 136, '20 good reports', A(['2@good'])) + t.b(96, 336, '20 bad reports', A(['2@bad'])), Y = [156, 356], n = [16, 12], c = [['4@accepts', '@sixteen'], ['5@rejects', '@twelve']];
    s += Y.map(function (y, r) { return W.sq(96, y, 20, 10, 38, 10, function () { return r ? ['#F6E9E4', '#D9A89A'] : ['#EAF1E8', '#B5C8B2']; }, O(1, '@forty')); }).join('');
    s += t.win(626, 176, 190, 260, 'Checker', 'code', A(['3@checker'])) + t.h(588, 614, 206, A()) + t.h(588, 614, 406, A()) + t.h(828, 868, 206, A()) + t.h(828, 868, 406, A());
    s += t.sheet(880, 126, 304, 160, A(['4@accepts'])) + t.b(904, 162, 'It goes out', A()) + t.sheet(880, 326, 304, 160, A(['5@rejects'])) + t.b(904, 362, 'It goes back', A());
    s += W.sq(904, 180, 16, 8, 24, 8, function () { return W.G; }, O(4, '@sixteen')) + t.b(904, 268, '16 of 20 good', N(4, '@sixteen')) + W.sq(904, 380, 12, 8, 24, 8, function () { return W.B; }, O(5, '@twelve')) + t.b(904, 468, '12 of 20 bad', N(5, '@twelve'));
    s += t.b(1080, 268, '+ 8 bad', N(6, '@eight')) + t.txt(650, 262, 'Rules in code', A()) + t.txt(650, 322, 'counts both', O(3, '@counts')) + t.txt(650, 354, 'mistakes', O(3, '@counts'));
    s += t.tag('Good, but rejected: 4', 330, 288, N(4, '@twenty')) + t.tag('Bad, but accepted: 8', 330, 488, N(6, '@bad')) + t.person(W.CUST, 1130, 590, 1.05, A(['6@customer']), { pose: 'phone' }, 0) + t.tag('8 bad ones go out', 960, 570, N(6, '@customer')) + t.note(96, 604, 'Rules alone, no model. Counts of the lab', A());
    return { s: s, dy: 4 };
  };

  S[7] = function () {
    var s = t.paper(96, 112, 524, 440, 'Good, but rejected: 4', SAGE, A(['2@good', '1@misses'])) + t.paper(660, 112, 524, 440, 'Bad, but accepted: 8', RED, A(['4@bad', '1@misses']));
    s += [['Date in words', '"January 6, 2027"', 3, '@date'], ['No dollar sign', '"160.60 dollars"', 2, '@words'], ['A safe sentence', '"The payment was made from ..."', 2, '@words'], ['A test deposit', 'an amount of $1', 2, '@words']].map(function (q, i) { var y = 216 + i * 84; return t.b(120, y, q[0], i ? A() : A(['3@date'])) + t.txt(120, y + 34, q[1], i ? O(2, L(2, '@words') + i * 200) : O(2, '@words')) + (i ? t.line('M120,' + (y - 36) + ' H596', A(), '#E3E7EF') : ''); }).join('') + t.tag('Looks for numbers', 494, 226, N(3, '@numbers'));
    s += t.ltag('4: against the wish', 684, 220, N(5, '@four')) + t.txt(684, 280, 'Pays on 5 January', O(5, '@against')) + t.txt(684, 314, 'The salary comes on 12 January', O(5, '@wish')) + t.line('M684,350 H1160', A(), '#E3E7EF') + t.ltag('4: a wrong sentence', 684, 400, N(6, '@four')) + t.txt(684, 460, '"Your money is on its way."', O(6, '@wrong')) + t.txt(684, 494, 'Nothing is paid yet', O(6, '@letter'));
    s += t.tag('The counts: how often', 300, 600, N(1, '@often')) + t.tag('The misses: why', 580, 600, N(1, '@why'));
    return { s: s };
  };
})();

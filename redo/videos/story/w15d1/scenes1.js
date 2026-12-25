/* Steps 1 to 8: the case, the reads, the report, one fault, the driving test, the contract, blocked, code decides. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, GREEN = k.GREEN, NAVY = k.NAVY, RED = h.RED, B = h.B, L = h.L, KP = h.KP;

  S[1] = function () {
    var s = h.person(h.CUST, 160, 372, 1.8, { on: 0, now: ['2@customer', '3@customer'] }, {}, 'Customer') + h.person('Mia', 1090, 372, 1.8, { on: 0, now: ['1@mia', '5@mia'] });
    s += h.win(300, 112, 420, 300, 'Message', 'chat', { on: 0, now: ['2@writes'] });
    ['PAY-302 bounced.', 'I get my salary on 12 January,', 'so please not before that day!'].forEach(function (t, i) { s += h.txt(326, 216 + i * 56, t, { on: i ? 3 : 2, now: [], wait: i ? L(3, i === 1 ? '@salary' : '@pay') : '@payment' }, i ? {} : { s: h.bold }); });
    s += h.ar('M734,262 H768', [780, 262], { on: 1, wait: '@helper' }) + h.net(880, 250, .92, 'a1', { on: 0, now: ['1@helper', '4@helper'] }, 'Helper');
    s += h.card(300, 462, 420, ['The full case', 'Read, plan, compute, write a letter'], { on: 4, now: ['4@case'], wait: '@solve' }, '#5E9698') + h.tag('One good report', 880, 494, { on: 5, now: ['5@report'], wait: '@good' }) + h.ok(1000, 494, { on: 5, wait: '@report' });
    s += h.tag('How often is it right?', 1064, 560, { on: 6, now: ['6@often', 7], wait: '@often' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', T = [['Customer', 3, '@customer', '2 accounts? Verified?'], ['Payment', 3, '@payment', '107.10 dollars, 2 January'], ['Bill', 3, '@bill', 'due on 8 January'], ['Return code', 4, '@code', 'R01'], ['Policy', 6, '@policy', 'returned payments, late fees']];
    T[0][3] = 'account ACC-20';
    s += h.net(170, 330, 1.05, 'a2', { on: 0, now: ['2@helper', '3@reads', '4@reads', '6@reads'] }, 'Helper') + h.btxt(330, 136, 'Five tools, read only', { on: 0, now: [] });
    T.forEach(function (q, i) { var y = 158 + i * 80; s += h.box(i === 4 ? 'data' : 'code', q[0], 330, y, 240, { on: 0, now: i < 4 ? ['2@tools', q[1] + q[2]] : ['2@tools', '6@policy'] }, 60) + h.line('M282,330 C306,330 300,' + (y + 30) + ' 322,' + (y + 30), { on: 0 }) + h.ar('M584,' + (y + 30) + ' H654', [666, y + 30], { on: q[1], wait: q[2] }); });
    s += h.paper(690, 112, 494, 452, 'Facts for this case', '#5E9698', { on: 2, wait: '@read', now: ['1@amount', '1@reason'] });
    T.slice(0, 3).forEach(function (q, i) { s += h.txt(716, 212 + i * 52, q[3], { on: q[1], wait: L(q[1], q[2]) + 250 }); });
    s += h.txt(716, 368, 'R01', { on: 4, now: [], wait: '@code' }, B) + h.txt(774, 368, 'not enough money', { on: 5, wait: '@enough' });
    s += h.txt(716, 446, 'Policy 1: returned payments', { on: 6, wait: '@returned' }) + h.txt(716, 498, 'Policy 2: late fees', { on: 6, wait: '@late' });
    s += h.tag('6 reads', 1092, 604, { on: 7, now: ['7@six'], wait: '@six' });
    return { s: s, go: { 3: function (m) { if (m) k.pulse('a2', m, [L(3, '@reads')]); } } };
  };

  var FOUR = [['1  Facts', '#6E86AB', ['PAY-302', 'BILL-702', 'R01', '107.10']], ['2  Plan', '#5E9698', ['new payment', 'from ACC-20', '12 January']], ['3  Money', '#84749B', ['107.10', '+ 25  return fee', '+ 30  late fee', '= 162.10']], ['4  Letter', '#93AB90', ['PAY-302', '162.10 dollars', '12 January', 'Please approve']]];
  S[3] = function () {
    var s = '', on = [[2, '@first'], [3, '@second'], [4, '@third'], [6, '@last']], W = [[[2, '@facts'], [2, '@facts'], [2, '@facts'], [2, '@facts']], [[3, '@new'], [3, '@payment'], [3, '@twelfth']], [[4, '@payment'], [4, '@fees'], [4, '@fees'], [5, '@hundred']], [[6, '@letter'], [6, '@letter'], [6, '@letter'], [6, '@approve']]];
    s += h.btxt(85, 134, 'One report', { on: 0, now: ['1@report'] });
    FOUR.forEach(function (q, i) { var x = 85 + i * 284, o = on[i];
      s += h.box(null, q[0], x, 156, 247, { on: 0, off: o[0] + o[1], now: ['1@parts'] }, 64) + h.paper(x, 156, 247, 330, q[0], q[1], { on: o[0], now: [o[0] + o[1]], wait: o[1] }) + (i ? h.ar('M' + (x - 33) + ',320 H' + (x - 18), [x - 6, 320], { on: o[0], wait: o[1] }) : '');
      q[2].forEach(function (t, j) { var a = W[i][j]; s += h.txt(x + 26, 262 + j * 56, t, { on: a[0], wait: L(a[0], a[1]) + (i === 0 || i === 3 ? j * 160 : i === 2 ? (j === 2 ? 350 : 0) : 0) }, i === 2 && j === 3 ? B : {}); }); });
    s += h.tag('Total: 162.10 dollars', 776, 540, { on: 5, now: ['5@hundred'], wait: '@hundred' }) + h.tag('The customer decides', 1060, 540, { on: 6, now: ['6@approve'], wait: '@approve' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', G = ['107.10', 'ACC-20', '', '', ''], C = [['1  Facts', '#6E86AB', 'PAY-302', ''], ['2  Plan', '#5E9698', '12 January', '5 January'], ['3  Money', '#84749B', '162.10', '132.10'], ['4  Letter', '#93AB90', '162.10', '132.10']], W = [0, [2, '@wrong'], [4, '@total'], [4, '@letter']];
    C.forEach(function (q, i) { var x = 85 + i * 284, w = W[i];
      s += h.paper(x, 156, 247, 290, q[0], q[1], { on: 0, now: w ? [w[0] + w[1]] : ['1@each'] }) + (i ? h.ar('M' + (x - 33) + ',300 H' + (x - 18), [x - 6, 300], { on: 0 }) : '');
      s += h.txt(x + 26, 262, ['The payment', 'Pay date', 'Late fee', 'To the customer'][i], { on: 0 }) + h.btxt(x + 26, 380, q[2], w ? { on: 0, off: w[0] + w[1] } : { on: 0 });
      if (w) s += part('<rect x="' + (x + 14) + '" y="348" width="219" height="48" rx="8" fill="#F4E2DD"/>' + text(x + 26, 380, q[3], { s: 'font-weight:650;fill:#8E4636' }), KP({ on: w[0], wait: w[1] })) + h.no(x + 208, 372, { on: w[0], wait: L(w[0], w[1]) + 200 }); });
    s += h.txt(679, 304, '30', { on: 0, off: '3@fee' }, B) + part('<rect x="667" y="278" width="219" height="40" rx="8" fill="#F4E2DD"/>' + text(679, 305, '0', { s: 'font-weight:650;fill:#8E4636' }), KP({ on: 3, wait: '@fee' })) + h.no(861, 298, { on: 3, wait: '@wrong' });
    s += h.tag('Due date: 8 January', 492, 500, { on: 3, now: ['3@due'], wait: '@due' }) + h.tag('One wrong field, a wrong report', 634, 580, { on: 5, now: ['5@wrong'], wait: '@wrong' });
    return { s: s, dy: 6 };
  };

  var road = function () { var R = { x: 348, y: 350, f: 1.18 }; return { R: R, s: part(k.under(R.x, R.y, 178, 54, R.f) + draw('StopStreet', R.x, R.y, R.f), KP({ on: 0 })) }; };
  k.w15road = road;
  S[5] = function () {
    var a = road(), R = a.R, s = a.s + h.thing('TrafficLight', R, 100, -14, 4, { on: 0 }, { on: 'green' }) + part(k.halo(h.at(R, -112, 18)[0], h.at(R, -112, 18)[1], 78, 40) + draw('Car', h.at(R, -112, 18)[0], h.at(R, -112, 18)[1], R.f, { c: 'blue' }), KP({ on: 0, now: ['1@driving', '3@driver'] }));
    var p = h.at(R, 28, -30, 4); s += k.solid(draw('Inspector', p[0], p[1], 1.4, {}), { on: 0, now: ['4@examiner', '5@examiner'] }, k.halo(p[0], p[1], 34, 15));
    s += h.tag('Car', 150, 520, { on: 0, now: ['1@test', '3@driver'] }, h.at(R, -112, 10, 0)) + h.tag('Examiner', 330, 580, { on: 0, now: ['4@examiner', '5@examiner'] }, [p[0], p[1] + 4]);
    s += h.paper(720, 112, 464, 372, 'Driving test', '#5E9698', { on: 2, wait: '@list', now: ['2@list', '3@says'] });
    [['Stop at a red light', '3@must'], ['Keep to the limit', '3@must'], ['Give way', '3@must']].forEach(function (q, i) { s += h.txt(746, 212 + i * 52, q[0], { on: 3, wait: L(3, '@must') + i * 250 }) + h.ok(1142, 205 + i * 52, { on: 4, wait: L(4, '@checks') + i * 300 }); });
    s += h.line('M746,352 H1158', { on: 3, wait: '@ends' }) + h.btxt(746, 396, 'Ends the test', { on: 3, wait: '@ends' }) + h.txt(746, 442, 'A red light that the driver passes', { on: 3, wait: '@ends' });
    s += h.tag('Not asked: was that good?', 952, 540, { on: 5, now: ['5@ask', '5@good'], wait: '@ask' });
    return { s: s };
  };

  S[6] = function () {
    var s = h.person('Mia', 150, 400, 1.75, { on: 0, now: ['1@mia', '6@you'] }), Q = [['Done', 'a full report, all 5 tools read', 2, '@done', '@five'], ['Not allowed', 'to say that money moved', 3, '@not', '@money'], ['Limits', '12 model calls, 180 seconds', 4, '@limits', '@twelve']];
    s += h.paper(290, 112, 894, 310, 'Run contract', '#5E9698', { on: 1, wait: '@name', now: ['1@contract'] });
    Q.forEach(function (q, i) { var y = 222 + i * 72; s += part('<rect class="hl" x="302" y="' + (y - 34) + '" width="870" height="52" rx="8"/>' + text(316, y, q[0], B), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })) + h.txt(520, y, q[1], { on: q[2], wait: q[4] }); });
    s += h.tag('It can only propose', 1050, 286, { on: 3, now: ['3@propose'], wait: '@propose' });
    s += h.box('data', 'Contract', 290, 478, 210, { on: 5, now: ['5@first'], wait: '@first' }, 64) + h.ar('M514,510 H568', [580, 510], { on: 5, wait: '@run' }) + h.box('model', 'First run', 594, 478, 210, { on: 5, now: ['5@run'], wait: '@run' }, 64) + h.ok(842, 510, { on: 5, wait: '@run' });
    s += h.box('model', 'Answers', 290, 562, 210, { on: 6, now: ['6@answers'], wait: '@answers' }, 64) + h.ar('M514,594 H568', [580, 594], { on: 6, wait: '@write#2' }) + h.box('data', 'Contract', 594, 562, 210, { on: 6, wait: '@write#2' }, 64) + h.no(842, 594, { on: 6, wait: '@fit' }) + h.txt(872, 602, 'It fits the answers', { on: 6, now: ['6@fit'], wait: '@fit' });
    return { s: s };
  };

  S[7] = function () {
    var s = h.btxt(85, 136, 'Five tools', { on: 0 }), T = ['Customer', 'Payment', 'Bill', 'Return code', 'Policy'];
    T.forEach(function (t, i) { s += h.box(i === 4 ? 'data' : 'code', t, 85, 158 + i * 78, 250, { on: 0, now: i === 1 ? ['2@tool', '2@payment'] : ['2@tool'] }, 60); });
    s += h.tag('No record', 430, 266, { on: 2, now: ['2@record'], wait: '@record' }) + h.net(560, 390, 1.05, 'a7', { on: 0, now: ['3@guess'] }, 'Helper') + h.line('M348,350 C400,350 410,390 440,390', { on: 0 });
    s += h.ar('M678,350 C710,350 700,218 736,218', [748, 218], { on: 3, wait: '@report' }, null, { a: 0 }) + h.card(772, 158, 412, ['A full report', 'Day, fees, total: all a guess'], { on: 3, now: ['3@report'], wait: '@report' }, RED) + h.no(1144, 196, { on: 3, wait: '@guess' });
    s += h.ar('M678,420 C710,420 700,418 736,418', [748, 418], { on: 4, wait: '@blocked' }, null, { a: 0 }) + h.paper(772, 330, 412, 172, 'Blocked', GREEN, { on: 4, late: 1, now: ['4@blocked', '5@blocked'], wait: '@blocked' }) + h.txt(798, 428, 'What is missing:', { on: 4, wait: '@missing' }) + h.txt(798, 470, 'a record of the payment', { on: 4, wait: '@missing' }) + h.ok(1144, 366, { on: 4, wait: '@right' });
    s += h.tag('A line of the contract', 978, 560, { on: 1, now: ['1@contract', '1@line'], wait: '@line' }) + h.tag('Not an excuse', 978, 616, { on: 5, now: ['5@excuse'], wait: '@excuse' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', R = [['Pay date', '2027-01-15', '2027-01-12', 0], ['Late fee', '30', '30', 1], ['Total', '162.10', '162.10', 1]];
    s += h.paper(85, 112, 440, 326, 'Report of the helper', '#6E86AB', { on: 0, now: ['1@report', '4@report'] }) + h.paper(744, 112, 440, 326, 'Right answer, from code', '#5E9698', { on: 0, now: ['2@code', '3@code', '4@answer'] });
    R.forEach(function (q, i) { var y = 226 + i * 70; s += h.row(85, y, 440, q[0], q[1], { on: 0, now: [] }) + h.row(744, y, 440, q[0], q[2], { on: 3, now: [], wait: L(3, '@computes') + i * 300 }) + h.line('M541,' + (y - 8) + ' H610 M660,' + (y - 8) + ' H728', { on: 4, wait: L(4, '@compares') + i * 350 }) + (q[3] ? h.ok : h.no)(635, y - 8, { on: 4, wait: L(4, '@compares') + 200 + i * 350 }); });
    s += h.card(85, 482, 440, ['Rules for the letter', 'Names payment, total and day', 'Asks for approval'], { on: 5, now: ['5@letter', '5@rules'], wait: '@letter' }, '#93AB90');
    s += h.net(752, 530, .72, 'a8', { on: 6, now: ['6@model'], wait: '@model' }, 'Model') + h.tag('Never sees the right answer', 1018, 536, { on: 6, now: ['6@never', '6@right'], wait: '@never' }) + h.note(525, 460, 'Example report', { on: 0 }, 'end');
    return { s: s, dy: -4 };
  };
})();

/* Steps 8 to 14: the question, sixteen of twenty, the repair loop, the result, the smoke that stays, the stuck loop, the summary. */
(function () {
  var k = KIT, S = k.S, t = k.z, W = k.w15, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok;
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', PALE = '#EEF0F4', INK = '#1F2A44', BADT = 'font-weight:650;fill:#8E4636';

  S[8] = function () {
    var s = t.person(W.CUST, 150, 330, 1.45, A(['1@wish']), { pose: 'phone' }, 'Customer') + W.wish(96, 118, A(['1@message', '2@message'])) + t.net(596, 224, 1.05, 'n8', A(['2@model', '4@model']), 'Model') + t.h(330, 488, 224, O(2, '@asks')) + t.tag('Which day?', 410, 188, N(3, '@day'));
    s += t.h(702, 742, 224, O(4, '@answers')) + t.code(752, 124, 432, 'The answer', [[tok.s('"unknown_payment"') + ': false', 4, '@model'], [tok.s('"day"') + ': ' + tok.s('"2027-01-12"'), 4, '@date', ['4@date', '5@date']], [tok.s('"account"') + ': null', 4, L(4, '@date') + 300]], N(3, '@day', ['4@answers']));
    s += t.b(96, 446, 'Then code compares', A(['5@code'])) + t.sheet(96, 466, 300, 84, N(5, '@date')) + t.txt(120, 516, 'Asked: 12 January', O(5, '@date')) + t.sheet(446, 466, 300, 84, A(['5@report'])) + t.txt(470, 516, 'Report: 5 January', A()) + t.b(421, 516, '=', O(5, '@day'), 'middle') + t.badge(421, 508, 0, N(6, '@differ'));
    s += t.h(758, 800, 508, O(6, '@now')) + t.paper(812, 446, 372, 124, 'A new defect', RED, N(6, '@now')) + t.mono(836, 542, 'R9:pay_date', O(6, '@defect')) + t.tag('A date, no opinion', 860, 380, N(4, '@judge'));
    return { s: s };
  };

  S[9] = function () {
    var X = 400, u = 38, s = t.b(96, 140, 'Bad reports stopped', A()) + t.b(96, 200, 'Rules', A()) + t.bar(X, 164, 20 * u, 56, PALE, A()) + t.bar(X, 164, 12 * u, 56, BLUE, A(), '12 of 20', INK) + t.b(96, 278, 'Rules and one question', A(['1@now'])) + t.bar(X, 242, 20 * u, 56, PALE, A()) + t.bar(X, 242, 16 * u, 56, NAVY, N(1, '@sixteen'), '16 of 20');
    s += t.b(X + 16 * u + 16, 278, '4 left', N(2, '@four'));
    s += t.paper(96, 340, 420, 210, 'A letter that still passes', RED, N(2, '@last')) + t.txt(120, 440, '"Your money is on its way."', O(2, '@your')) + t.ltag('Nobody reads the meaning', 120, 502, N(3, '@means'));
    s += t.paper(556, 340, 628, 210, 'The question needs a test: 3 runs', PLUM, A(['4@test'])) + t.txt(580, 440, '"PAY-312 did not go through"', A()) + t.b(580, 484, 'First version', O(5, '@first')) + t.txt(790, 484, 'unknown payment', O(5, '@unknown')) + [0, 1, 2].map(function (i) { return t.badge(1060 + i * 42, 476, 0, O(5, L(5, '@unknown') + i * 150)) + t.badge(1060 + i * 42, 520, 1, O(6, L(6, '@three') + i * 150)); }).join('') + t.b(580, 528, 'New words', O(6, '@words')) + t.txt(790, 528, 'a failed payment', O(6, '@right'));
    s += t.note(96, 604, 'Runs of the lab with qwen3.5:4b', A());
    return { s: s, dy: 4 };
  };

  S[10] = function () {
    var s = t.paper(96, 112, 330, 210, 'The report', TEAL, A(['1@report', '5@corrects'])) + [['Late fee', '$0', '$30'], ['Total', '$132.10', '$162.10'], ['Day', '5 January', '12 January']].map(function (q, i) { var y = 208 + i * 44; return t.txt(120, y, q[0], A()) + t.b(402, y, q[1], { on: 0, off: '5@corrects' }, 'end') + t.b(402, y, q[2], N(5, L(5, '@corrects') + 300 + i * 200), 'end'); }).join('');
    s += t.h(440, 498, 216, A()) + t.box(512, 186, 200, 'Checker', 'code', A(['1@checker', '5@checker'])) + t.h(726, 784, 216, O(2, '@sends'));
    s += t.paper(798, 112, 386, 210, 'Open defects', RED, N(2, '@defects', ['3@finds'])) + ['R6:late_fee_usd', 'R7:total_usd', 'R9:pay_date'].map(function (q, i) { return t.mono(822, 208 + i * 44, q, { on: 3, wait: L(3, ['@late', '@total', '@day'][i]), off: '5@reads' }); }).join('') + t.b(822, 252, 'None', N(6, '@nothing'));
    s += t.ar('M990,336 V440 H728', [716, 440], O(2, '@model'), NAVY, { a: 180 }) + t.net(620, 440, .9, 'n10', A(['2@model', '5@model']), 'Model') + t.ar('M520,440 H260 V346', [260, 334], O(5, '@corrects'), GREEN, { a: -90 });
    s += t.tag('With its last report', 860, 400, N(2, '@last')) + t.card(812, 474, 372, ['30: the due date is over', 'It holds the right value'], N(4, '@value'), RED).replace('30: the due date is over', 'Late fee: 30') + t.tag('It goes out', 260, 510, N(6, '@out')) + t.person(W.CUST, 130, 540, 1.1, A(['6@letter']), { pose: 'phone' }, 0) + t.note(96, 616, 'One real run of the lab, shortened', A());
    return { s: s };
  };

  S[11] = function () {
    var s = t.b(96, 140, 'Without the checker', A(['2@checker'])) + t.b(96, 340, 'With the checker and repair', A(['4@now'])), e = function () { return W.E; };
    s += W.sq(96, 158, 36, 18, 40, 8, e, A()) + W.sq(96, 158, 9, 18, 40, 8, function () { return W.G; }, O(2, '@nine')) + W.sq(96, 158, 36, 18, 40, 8, function (i) { return i < 9 ? W.G : W.B; }, O(2, '@twenty'));
    s += W.sq(96, 358, 36, 18, 40, 8, e, A()) + W.sq(96, 358, 36, 18, 40, 8, function (i) { return i < 29 ? W.G : W.E; }, O(6, '@twenty')) + W.sq(96, 358, 36, 18, 40, 8, function (i) { return i < 29 ? W.G : W.Y; }, O(6, '@seven'));
    s += t.ltag('9 solved', 990, 178, N(2, '@nine')) + t.ltag('27 wrong go out', 990, 230, N(2, '@wrong')) + t.ltag('Your guess?', 990, 408, { on: 3, wait: '@guess', now: [3, 4], off: 5 }) + t.ltag('0 wrong go out', 990, 366, N(5, '@none')) + t.ltag('29 solved', 990, 418, N(6, '@twenty')) + t.ltag('7 stopped', 990, 470, N(6, '@seven'));
    s += t.b(952, 140, '12 cases, 3 runs each', O(1, '@twelve'), 'end') + t.tag('The score shares the letter rules: both can miss a mistake', 480, 536, N(7, '@same')) + t.note(96, 604, 'Real runs of the lab with qwen3.5:4b', A());
    return { s: s, dy: 6 };
  };

  S[12] = function () {
    var g = { x: 320, y: 340, f: 1.24 }, s = W.kitchen(g, A(['1@kitchen']), A(['2@mia', '3@she', '4@she'], '5@out')) + k.part(k.label(150, 540, 'Mia', t.at(g, -20, -26, -3)), A(['2@mia', '3@she'], '5@out'));
    s += k.part(k.draw('AlarmRings', 1010, 300, 2.1, {}), t.KP(A(['2@rings', '3@rings']))) + W.th(760, 270, 2, 'ToastFire', { on: 0, off: '2@switches' }) + W.th(760, 270, 2, 'ToastSmoke', { on: 2, wait: L(2, '@switches') + 350, now: ['4@smoke'] });
    s += t.tag('1. Toaster off', 760, 346, N(2, '@switches')) + t.tag('2. Window open', 1010, 346, N(3, '@window')) + t.line('M640,392 H1184', A(), '#D3D8E3') + t.tag('Does not try for an hour', 780, 430, N(4, '@hour', ['4@not']));
    s += W.th(1010, 552, 1.9, 'FireTruck', A(['5@fire']), 44) + k.solid(k.draw('Figure', 760, 580, 1.5, k.CAST.Mia), O(5, '@out'), '') + t.tag('3. She calls for help', 390, 600, N(5, '@calls'));
    return { s: s, dy: -8 };
  };

  S[13] = function () {
    var X = 130, base = 380, s = t.paper(96, 112, 520, 330, 'Open defects after each round', NAVY, A(['2@counts'])) + t.line('M120,' + base + ' H592', A(), '#8793AC');
    s += [3, 2, 2, 2].map(function (n, i) { var x = X + i * 116, o = O(2, L(2, '@counts') + i * 250), q = ''; for (var j = 0; j < n; j++) q += t.bar(x, base - 8 - (j + 1) * 50, 84, 44, i > 1 ? RED : BLUE, i === 0 ? A() : i > 1 ? { on: 2, wait: L(2, '@counts') + i * 250, now: [] } : o); return q + t.note(x + 42, base + 30, 'round ' + i, A(), 'middle'); }).join('') + t.tag('No drop for 2 rounds', 478, 206, N(3, '@drop'));
    s += t.ltag('A defect comes back', 660, 136, A(['3@back'])) + t.ltag('No drop for 2 rounds', 660, 192, A(['3@number'])) + t.ltag('3 repairs used', 660, 248, A(['4@three'])) + t.h(922, 988, 192, O(3, '@stuck')) + t.sheet(1000, 142, 184, 100, N(3, '@stuck')) + t.b(1092, 200, 'Stuck: stop', O(3, '@stuck'), 'middle');
    s += t.paper(660, 296, 524, 146, 'The case C-05: 3 of 3 runs stopped', RED, N(5)) + t.txt(684, 386, 'The account is closed. No other one named.', O(5, '@closed')) + t.txt(684, 420, 'The model keeps its wrong plan.', O(6, '@held'));
    s += t.box(96, 490, 240, 'The loop', 'code', A(['1@loop'])) + t.h(350, 470, 520, O(7, '@case')) + t.person('Kate', 520, 566, 1.35, A(['7@person']), {}, 0) + t.ltag('A person takes the case', 590, 500, N(7, '@person')) + t.ltag('With the open defects', 590, 552, N(7, '@list')) + t.note(96, 620, 'Example counts', A());
    return { s: s };
  };

  S[14] = function () {
    var s = t.box(96, 122, 180, 'Report', 'chat', A(['1@report'])) + t.h(288, 330, 152, A()) + t.card(344, 106, 250, ['Rules in code', 'and one question'], A(['2@code', '2@question']), NAVY) + t.h(606, 648, 152, A()) + t.person(W.CUST, 700, 196, 1.15, A(['1@customer']), { pose: 'phone' }, 0);
    s += t.v(470, 212, 268, O(4, '@send')) + t.card(344, 280, 250, ['Repair', 'the right value'], A(['4@defect']), TEAL) + t.v(470, 386, 438, O(5, '@two')) + t.card(344, 450, 250, ['A person', 'after two rounds'], A(['5@person']), RED);
    s += t.b(800, 128, 'Test the checker first', A(['3@test'])) + k.part(k.draw('AlarmRings', 850, 270, 1.5, {}), t.KP(A(['3@bad']))) + k.part(k.draw('AlarmQuiet', 1060, 270, 1.5, {}), t.KP(A(['3@good']))) + t.tag('Bad: it rings', 866, 316, N(3, '@bad')) + t.tag('Good: it is quiet', 1080, 316, N(3, '@good'));
    s += t.paper(660, 366, 524, 206, 'Your task', PLUM, A(['6@task'])) + t.txt(684, 456, '"January 6, 2027"', A()) + t.badge(930, 448, 0, O(7, '@rejects')) + t.txt(684, 504, 'Good reports: 16', O(8, '@change')) + t.h(886, 916, 496, O(8, '@change')) + t.b(930, 504, '17', N(8, '@watch')) + t.txt(684, 544, 'Bad reports: 12', O(8, '@both')) + t.h(886, 916, 536, O(8, '@both')) + t.b(930, 544, 'still 12', N(8, '@both'));
    s += t.person('Mia', 180, 470, 1.45, A(['3@checker']));
    return { s: s, dy: 6 };
  };
})();

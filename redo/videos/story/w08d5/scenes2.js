/* Steps 9 to 16: the writer and the judge, the limits, the plan, the second person, the gap in the rules, the failures, the scores, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.t, L = t.L, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok, NI = k.CAST.Nina, BLUE = '#DCE5F4', SAND = '#F0EDE6', P2 = function (h, q) { return k.part(h, t.KP(q)); };

  S[9] = function () {
    var s = '';
    s += t.card(96, 112, 300, ['The facts', '100.00 dollars', 'the 15th, no fee'], '0 1@payment', '#5E9698') + t.a(404, 176, 452, 176, '2@model~') + t.mod(560, 176, 200, 'Writer', '2@model 10@writer');
    s += t.a(668, 176, 716, 176, '4@code~') + t.box(722, 132, 222, 88, '4@code 5@fails') + P2(k.icon('code', 758, 176, 1.1), '4@code~') + t.txt(788, 184, 'Count words', '4@counts~', B) + t.a(950, 176, 980, 176, '6@then~') + t.mod(1086, 176, 196, 'Judge', '2@second 3@judge 6@judge');
    s += t.ltag('Over 80 words: fails', 716, 262, '5@long') + t.ltag('Free', 972, 262, '5@free');
    s += t.table(96, 322, 1088, [26, 330, 560, 800], ['The judge asks', 'Amount and date?', 'Nothing extra?', 'Result'], [[['Draft 1', '', '', ''], '6@draft~ 9@draft'], [['Draft 2', '', '', ''], '10@again~ 10@second']], '6@judge~', 66) + t.txt(96, 350, 'Draft 1', '2@writes~ >6', B) + t.msg(96, 374, ['Your payment of 100.00 dollars is planned.', 'We charge no fee for it.'], '2@writes~ 4@words >6');
    s += t.no(480, 405, '9@date~') + t.txt(510, 414, 'no date', '9@date~') + t.ok(676, 405, '9@first~') + t.txt(896, 414, 'Add the date', '9@repair', B);
    s += t.ok(480, 471, '10@passes~') + t.ok(676, 471, '10@passes~') + t.txt(896, 480, 'PASS', '10@passes', { s: t.bold + ';fill:#4C7A57' });
    s += t.path('M1086,214 V300 H560 V226', [560, 216], '9@repair~ >10', RED, { a: -90 }) + t.path('M620,216 V290', null, '10@again~ >10@passes');
    s += t.ltag('What is wrong goes back to the writer', 96, 574, '9@judge') + t.note(1184, 582, 'Example of a run', '9@first~', 'end');
    return { s: s };
  };

  S[10] = function () {
    var s = '', X = 96, W = 520, Z = 664, V = 520, i;
    s += t.box(X, 108, W, 330, '0 2@agree') + t.txt(X + 24, 146, 'Risk 1: both agree on a mistake', '2@agree~', B) + t.mod(X + 130, 214, 200, 'Writer', '2@writer') + t.mod(X + 384, 214, 200, 'Judge', '2@judge') + t.a(X + 236, 214, X + 278, 214, '2@agree~');
    s += t.box(X + 150, 290, 220, 74, '2@wrong', 'fill:' + SAND) + t.lines(X + 176, 316, [170, 120], '2@wrong~', '#8793AC') + t.no(X + 370, 290, '2@wrong~') + t.txt(X + 260, 410, 'The judge says PASS', '2@wrong~', { a: 'middle' });
    s += t.card(X, 470, W, ['Test the judge', 'on drafts that you graded yourself'], '3@test', GREEN);
    s += t.box(Z, 108, V, 330, '0 4@never') + t.txt(Z + 24, 146, 'Risk 2: it never says yes', 0, B);
    for (i = 0; i < 3; i++) s += t.box(Z + 28 + i * 162, 184, 140, 92, { on: 4, wait: L(4, '@keeps') + i * 300 }) + t.txt(Z + 98 + i * 162, 222, 'Round ' + (i + 1), { on: 4, wait: L(4, '@keeps') + i * 300 }, { a: 'middle', s: t.bold }) + t.txt(Z + 98 + i * 162, 256, 'FAIL', { on: 4, wait: L(4, '@keeps') + i * 300 }, { a: 'middle', s: 'fill:#8E4636' });
    s += P2('<path d="M' + (Z + 34) + ',300 H' + (Z + 486) + '" stroke="' + NAVY + '" stroke-width="3"/>', '5@limit~') + t.tag('Limit: 3 rounds', Z + 260, 330, '5@limit 6@three') + t.a(Z + 260, 356, Z + 260, 452, '6@person~');
    s += t.box(Z, 466, V, 104, '6@person') + P2(k.draw('Figure', Z + 70, 560, 1, t.WOM), '6@person~') + t.txt(Z + 130, 526, 'A person takes over', '6@takes~', B);
    return { s: s };
  };

  var PLAN = function (x, y, w, q, amt, q2) { return t.code(x, y, w, 'The plan of the model', [['1 get_balance', q], ['    account_id: ACC-1001', q], ['2 propose_payment', q], ['    account_id: ACC-1001', q], ['    amount: ' + amt, q2], ['    pay_date: 2030-01-15', q]], q, NAVY); };
  S[11] = function () {
    var s = '', X = 96, W = 440, Z = 640, V = 544, C = [['Does each tool exist?', '5@tool'], ['The right values?', '6@values'], ['No step two times?', '7@repeat'], ['Under the limit?', '8@amount']];
    s += t.ltag('Nina: pay 900 dollars', X, 120, '0 1@nina') + PLAN(X, 156, W, '2@plan~', '900', '2@plan~ 8@amount 9@limit') + t.ltag('Nothing runs yet', X, 506, '3@nothing');
    s += t.a(546, 300, 624, 300, '4@code~') + t.paper(Z, 110, V, 270, 'Plain code reads the plan', '4@code', '#8793AC') + t.mod(Z + 200, 300, 230, 'Model', '2@model >4', BLUE) + t.a(Z + 74, 300, 546, 300, '2@writes~ >4') + C.map(function (q, i) { var y = 204 + i * 46; return t.row(Z, y, V, q[0], '', q[1]) + (i < 3 ? P2(k.tick(Z + V - 44, y - 8), q[1] + '+500~') : P2(k.xmark(Z + V - 44, y - 8), '9@fails~')); }).join('');
    s += t.card(Z, 404, V, ['step 2: amount 900', 'is over the 500.0 limit'], '9@five', RED);
    s += t.path('M912,506 V562 H390 V490', [390, 478], '10@back~', RED, { a: -90 }) + t.tag('The error goes back: write a new plan', 650, 562, '10@new') + t.ltag('After 3 plans: a person', Z + 270, 618, '11@person');
    return { s: s };
  };

  var G = { x: 480, y: 392, f: 1.62 };
  S[12] = function () {
    var s = t.room(G, 0, { U: 112, V: 64, tone: 'blue' }), T = t.TEAM;
    s += t.who(G, 70, 6, T[3], '0 3@person 5@person', { flip: 1 }) + t.clerk(G, -44, -6, T[0], '0 2@clerk 5@clerk', { form: 1 });
    s += t.tag('Clerk', 300, 620, '0 2@clerk') + t.tag('Second person', 620, 620, '3@person');
    s += t.paper(850, 112, 334, 236, 'Payment form', '2@form 3@form', '#5E9698') + t.row(850, 212, 334, 'Account', 'ACC-1001', '2@step~') + t.row(850, 262, 334, 'Amount', '900', '2@step~ 4@amount') + t.row(850, 312, 334, 'Day', 'the 15th', '2@step~');
    s += t.paper(850, 372, 334, 130, 'Rules of the bank', '3@rules', '#84749B') + t.row(850, 470, 334, 'At most', '500', '3@rules~ 4@limit');
    s += t.no(1040, 252, '4@over~') + t.ltag('No money moves', 850, 544, '2@money') + t.ltag('Back', 1074, 544, '4@back');
    s += t.ltag('Model', 200, 126, '5@model') + t.ltag('Your code', 660, 126, '5@code');
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 96, W = 1088;
    s += t.mod(226, 146, 260, 'My plan is good', '0 1@model') + t.no(380, 146, '1@ask~') + t.ltag('A model is no proof', 412, 146, '1@good') + t.ltag('Code is exact', 668, 146, '2@code');
    s += t.table(X, 196, W, [26, 420], ['Plan', 'What the checker says'], [[['A tool that does not exist', 'there is no tool called refund_everything'], '3@checks~'], [['Too much money', 'amount 900 is over the 500.0 limit'], '3@rules~'], [['The same step two times', 'the plan repeats a step'], '3@wrote~'], [['Two payments, two dates', 'OK'], '4@double']], '2@exact~', 52);
    s += t.no(580, 429, '4@passes~') + t.ltag('It passes: a gap in your rules', 612, 429, '4@passes');
    s += t.card(X, 480, 640, ['New rule', 'propose_payment: at most one time in a plan'], '5@rule', GREEN) + t.a(746, 526, 790, 526, '5@stops~') + t.ltag('Two payments: stopped', 804, 526, '5@stops');
    s += t.tag('Check a plan in code before anything runs', 640, 616, '6@check');
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 96, bad = { 3: 1, 9: 1, 13: 1, 16: 1, 22: 1 }, F = [['Bad plan', '4@plan'], ['Wrong tool', '4@tool'], ['Wrong values', '5@values'], ['Wasted steps', '5@wastes'], ['No stop', '5@stop']], i, D = ['The steps miss the goal', 'Or a tool that does not exist', 'Such as the wrong account', 'The same call two times', 'It does not end'];
    s += t.txt(X, 140, 'One run', '0 1@agent', B) + P2(k.cell(X + 24, 184, 'ok', 44), 0) + t.ltag('Says little', X + 66, 184, '2@one');
    s += t.txt(X, 260, '5 tasks, 5 runs each', '2@tasks~', B);
    for (i = 0; i < 25; i++) s += P2(k.cell(X + 24 + (i % 5) * 56, 304 + Math.floor(i / 5) * 56, bad[i] ? 'bad' : 'ok', 46), { on: 2, wait: L(2, '@tasks') + i * 40 });
    s += t.note(X, 588, 'Example of a test', '2@times~');
    s += t.mod(842, 190, 260, 'The agent', '0 1@agent >4', BLUE) + t.tag('5 of 25 runs fail', 842, 290, '3@fails >4') + t.paper(500, 110, 684, 380, 'The same few failures', '4@plan~', RED) + F.map(function (q, i) { var y = 212 + i * 58; return t.row(500, y, 684, q[0], '', q[1]) + t.txt(730, y, D[i], q[1] + '~'); }).join('');
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 96, W = 640, R = [['1', 'End state', 'Is the payment really there?', '2@end', 'data'], ['2', 'Errors', 'How many plans did the code reject?', '3@errors', 'code'], ['3', 'Cost', 'Steps, tokens and seconds', '4@cost', 'serve']];
    s += t.paper(X, 110, W, 350, 'Score of each task', '0 1@scores', NAVY) + R.map(function (q, i) { var y = 190 + i * 88; return P2('<rect class="hl" x="' + (X + 12) + '" y="' + y + '" width="' + (W - 24) + '" height="78" rx="9"/>' + k.icon(q[4], X + 50, y + 38, 1.3), q[3]) + t.txt(X + 90, y + 32, q[1], q[3] + '~', B) + t.txt(X + 90, y + 64, q[2], q[3] + '~'); }).join('');
    s += t.txt(790, 146, 'Many tools', '5@tools~', B); for (var i = 0; i < 24; i++) s += P2('<rect x="' + (790 + (i % 8) * 46) + '" y="' + (164 + Math.floor(i / 8) * 46) + '" width="36" height="36" rx="7" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.4"/>', { on: 5, wait: L(5, '@more') + i * 25 });
    s += t.txt(790, 350, 'Few tools, clear names', '5@few~', B) + ['get_balance', 'propose_payment'].map(function (q, i) { return t.box(790, 368 + i * 62, 300, 50, '5@names', 'fill:#EAF1E8') + t.mono(812, 401 + i * 62, q, '5@names~'); }).join('');
    s += t.tag('Each kind of failure needs its own check', 640, 556, '6@name');
    return { s: s };
  };

  S[16] = function () {
    var s = '', C = [['Split one big prompt', 'You see which part fails', '1@split'], ['Start simple', 'The simplest pattern first', '2@simplest'], ['Your code fixes the path', 'When you can list the steps', '3@code'], ['A lead model', 'Only when you cannot', '4@lead'], ['A limit', 'On every loop', '5@limit'], ['Check the plan in code', 'Before it touches money', '6@check']];
    C.forEach(function (q, i) { var x = 96 + (i % 2) * 552, y = 108 + Math.floor(i / 2) * 116; s += t.box(x, y, 536, 98, i ? q[2] : '0 1@split') + P2('<circle cx="' + (x + 46) + '" cy="' + (y + 49) + '" r="22" fill="' + BLUE + '"/>' + k.text(x + 46, y + 57, String(i + 1), { a: 'middle', s: t.bold }), i ? q[2] + '~' : 0) + t.txt(x + 88, y + 42, q[0], i ? q[2] + '~' : 0, B) + t.txt(x + 88, y + 74, q[1], i ? q[2] + '~' : 0); });
    s += t.box(96, 474, 1088, 116, '7@lab 8@plan') + t.txt(122, 516, 'In the lab', '7@lab~', B) + t.mono(122, 560, 'propose_payment + propose_payment', '8@plan~') + t.a(596, 552, 640, 552, '8@write~') + t.ltag('Your rule stops the second payment', 654, 552, '8@rule');
    return { s: s };
  };
})();

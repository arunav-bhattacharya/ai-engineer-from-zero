/* Steps 10 to 17: the four rules, the back office, the design doc, the decision record, the budget, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, ZOE = t.ZOE, hole = t.hole, PX = 812, PW = 372;

  // step 10: four checks
  S[10] = function () {
    var s = t.box(96, 112, 1088, 72, 'data', 'A payment request from the agent', { on: 0, now: ['1@rules'] });
    s += [['Amount', '$1 to $10,000', '', 2, '@amount', '@one'], ['Date', 'today, or at most', '60 days ahead', 3, '@date', '@past'], ['Owner', 'the bill belongs', 'to this user', 4, '@owner', '@bill'], ['Approval', 'a person says yes', 'in 15 minutes', 5, '@approval', '@person']].map(function (q, i) {
      var x = 96 + i * 280, w = 248, c = x + w / 2; return t.v(c, 196, 240, { on: q[3], wait: q[4] }) + t.sheet(x, 252, w, 210, { on: q[3], now: [q[3] + q[4]], wait: q[4] }) + t.bt(c, 296, q[0], { on: q[3], wait: q[4] }, 'middle') + t.txt(c, 344, q[1], { on: q[3], wait: q[5] }, { a: 'middle' }) + (q[2] ? t.txt(c, 376, q[2], { on: q[3], wait: L(q[3], q[5]) + 500 }, { a: 'middle' }) : '') + t.ok(c, 426, { on: q[3], wait: L(q[3], q[5]) + 1100 }); }).join('');
    s += t.box(96, 510, 620, 80, 'serve', 'Executor: the only code that moves money', { on: 0, now: ['6@money'] }) + hole(748, 510, 436, 80) + t.res(790, 527, 'One FAIL: no money moves', 0, { on: 6, now: ['6@no'], wait: '@fails' });
    s += t.person(ZOE, 640, 440, 2, { on: 0, off: '2@amount', now: ['1@zoe'] }, {});
    return { s: s, dy: 6 };
  };

  // step 11: the bank says no
  S[11] = function () {
    var a = t.at(20, 36, 30), b = t.at(74, 6, 44), s = t.place({ clerk: { on: 0, now: ['2@clerk', '5@clerk'] }, back: { on: 0, now: ['3@office'] }, safe: { on: 0, now: ['4@safe', '5@safe'] } }) + t.put('Figure', -36, -44, 0, .9, { on: 0 }, ZOE, 0, 28) + t.put('Form', 20, 36, 30, .95, { on: 0, now: ['2@form'] }, {}, 'f11', 13);
    var c = t.at(12, 60, 73), o = t.at(108, 52, 44);
    s += t.pin(560, 118, 'Clerk', c, { on: 0, off: '5@key', now: ['2@clerk'] }) + t.pin(560, 118, 'Clerk: no key', c, { on: 5, now: ['5@key'], wait: '@key' }) + t.pin(700, 196, 'Safe', o, { on: 0, now: ['4@safe'] });
    s += t.paper(PX, 112, PW, 124, 'The form', '#5E9698', { on: 0, now: ['2@form', '4@form'] }) + t.row(PX, 210, PW, 'Amount', '', { on: 0 }) + t.bt(PX + PW - 24, 210, '$12,500', { on: 2, wait: '@amount' }, 'end') + t.paper(PX, 256, PW, 124, 'The list of the back office', '#C07F6E', { on: 0, now: ['3@rules'] }) + t.row(PX, 354, PW, 'At most', '', { on: 0 }) + t.bt(PX + PW - 24, 354, '$10,000', { on: 3, wait: '@list' }, 'end');
    s += hole(PX, 400, PW, 50) + t.res(PX + 70, 402, 'Too high: no', 0, { on: 4, now: ['4@high'], wait: '@high' }) + hole(PX, 470, PW, 94) + t.card(PX, 470, PW, ['Least privilege', 'only the access that it needs'], { on: 6, now: ['6@privilege'], wait: '@only' });
    var to = [b[0] - a[0], b[1] - a[1]];
    return { s: s, go: { 0: function () { k.fly('f11', false, [[0, [0, 0], 1]]); }, 2: function () { k.fly('f11', false, [[0, [0, 0], 1]]); }, 3: function (mv) { var T = L(3, '@office'); k.fly('f11', mv, [[0, [0, 0], 1], [T, [0, 0], 1], [T + 500, [to[0] / 2, to[1] / 2 - 30], 1], [T + 1000, to, 1]]); }, 4: function (mv) { var T = L(4, '@goes'); k.fly('f11', mv, [[0, to, 1], [T, to, 1], [T + 500, [to[0] / 2, to[1] / 2 - 30], 1], [T + 1000, [0, 0], 1]]); }, 5: function () { k.fly('f11', false, [[0, [0, 0], 1]]); } } };
  };

  // step 12: the lost reason
  S[12] = function () {
    var X = 690, W = 494, REV = k.CAST.Helen, s = t.person(REV, 190, 370, 1.6, { on: 0, now: ['1@reviewer'] }, {}, 'Reviewer') + t.person(ZOE, 500, 370, 1.6, { on: 0, now: ['2@zoe'] }, { flip: 1 }, 'Zoe') + t.answer(104, 128, ['Why Haiku?'], { on: 1, now: ['1@why'], wait: '@why' }, '#DCE5F4') + t.answer(384, 128, ['I do not remember.'], { on: 2, now: ['2@remember'], wait: '@remember' });
    s += t.paper(96, 446, 540, 146, 'Two kinds of record', '#8793AC', { on: 3, now: ['3@two'], wait: '@two' }) + hole(120, 516, 236, 56) + hole(376, 516, 236, 56) + t.box(120, 516, 236, 56, 0, 'Design doc', { on: 4, now: ['4@design'], wait: '@design' }) + t.box(376, 516, 236, 56, 0, '?', { on: 3, wait: '@record' });
    s += t.paper(X, 180, W, 260, 'A choice, months ago', '#A394B8', { on: 0, off: '4@design', now: ['1@agent'] }) + t.row(X, 286, W, 'Model of the agent', 'Haiku', { on: 0, off: '4@design', now: ['1@haiku'] }) + t.row(X, 336, W, 'Price', 'cheaper', { on: 0, off: '4@design', now: ['1@cheaper'] }) + t.row(X, 386, W, 'Reason', '?', { on: 0, off: '4@design', now: ['2@reason'] }) + t.paper(X, 112, W, 480, 'Design doc: one page', '#5E9698', { on: 4, now: ['4@doc'], wait: '@design' }) + [['Why', 'the reason to build it', 5, '@why'], ['What', 'what it must do', 5, '@what'], ['How', 'the parts and the paths', 5, '@how'], ['Out of scope', 'what it does not do', 6, '@out']].map(function (q, i) { var y = 180 + i * 100; return k.part(t.hl(X + 24, y, W - 48, 84) + '<rect x="' + (X + 24) + '" y="' + y + '" width="' + (W - 48) + '" height="84" rx="10" fill="#F3F5FA" stroke="#D5DBE7" stroke-width="1.4"/>', { on: 4, wait: '@page', now: [q[2] + q[3]], cls: 'keep' }) + t.bt(X + 46, y + 36, q[0], { on: 4, wait: L(4, '@page') + i * 180 }) + t.txt(X + 46, y + 68, q[1], { on: q[2], wait: q[3] }); }).join('');
    return { s: s, dy: 6 };
  };

  // step 13: the decision record
  S[13] = function () {
    var X = 96, W = 700, s = t.paper(X, 112, W, 480, 'Decision record 2: the model of the agent', '#A394B8', { on: 0, now: ['1@record'] });
    s += [['Context', 180, 92, 2, '@context'], ['Decision', 284, 92, 2, '@decision'], ['Consequences', 388, 184, 2, '@consequences']].map(function (q) { return k.part(t.hl(X + 24, q[1], W - 48, q[2]) + '<rect x="' + (X + 24) + '" y="' + q[1] + '" width="' + (W - 48) + '" height="' + q[2] + '" rx="10" fill="#F3F5FA" stroke="#D5DBE7" stroke-width="1.4"/>', { on: 0, now: ['2' + q[4]], cls: 'keep' }) + t.bt(X + 46, q[1] + 36, q[0], { on: 0 }); }).join('');
    s += t.txt(X + 46, 250, 'Haiku is cheaper, Sonnet is stronger.', { on: 2, wait: '@context+400' }) + t.txt(X + 46, 354, 'Start with Haiku.', { on: 2, wait: '@decision+400' });
    s += t.ok(X + 64, 464, { on: 3, wait: '@good' }) + t.txt(X + 96, 471, 'Good: about 20 times cheaper for each turn', { on: 3, now: ['3@cheaper'], wait: '@haiku' }) + t.no(X + 64, 528, { on: 4, wait: '@bad' }) + t.txt(X + 96, 535, 'Bad: more wrong tool arguments', { on: 4, now: ['4@wrong'], wait: '@wrong' });
    s += t.person(ZOE, 1010, 330, 2, { on: 0, now: ['5@zoe'] }, {}, 'Zoe') + hole(850, 446, 334, 94) + t.card(850, 446, 334, ['Only good news?', 'It reads like an advert.'], { on: 5, now: ['5@advert'], wait: '@note' }, RED);
    return { s: s, dy: 6 };
  };

  // step 14: superseded
  S[14] = function () {
    var A = 96, B = 724, W = 460, s = t.paper(A, 112, W, 290, 'Record 2', '#A394B8', { on: 0, now: ['2@old', '3@old'] }) + t.row(A, 224, W, 'Decision', 'Haiku', { on: 0 }) + t.row(A, 284, W, 'Status', '', { on: 0, now: ['3@superseded'] }) + t.bt(A + W - 24, 284, 'Accepted', { on: 0, off: '3@superseded' }, 'end') + t.txt(A + W - 24, 284, 'Superseded', { on: 3, wait: '@superseded' }, { a: 'end', s: t.BADT }) + t.row(A, 344, W, 'Next', '', { on: 0 }) + t.bt(A + W - 24, 344, 'record 5', { on: 4, now: ['4@links'], wait: '@links' }, 'end');
    s += hole(B, 112, W, 290) + t.paper(B, 112, W, 290, 'Record 5', '#5E9698', { on: 3, now: ['3@new'], wait: '@writes' }) + t.row(B, 224, W, 'Decision', 'Sonnet', { on: 3, wait: '@new' }) + t.row(B, 284, W, 'Status', 'Accepted', { on: 3, wait: '@new' }) + t.row(B, 344, W, 'Before', '', { on: 3, wait: '@new' }) + t.bt(B + W - 24, 344, 'record 2', { on: 4, now: ['4@links'], wait: '@links' }, 'end');
    s += t.h(568, 712, 238, { on: 4, wait: '@links' }) + t.h(712, 568, 338, { on: 4, wait: '@two' });
    s += t.sheet(96, 446, 1088, 146, { on: 0, now: ['1@tests', '4@history'] }) + t.bt(124, 490, 'Payment tests', { on: 0 }) + k.part('<path d="M330,482 H560 L640,506 L700,556" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>', { on: 1, cls: 'draw keep', wait: '@tests' }) + t.txt(124, 530, 'on Haiku', { on: 0 }) + t.note(124, 568, 'Example', { on: 0 }) + t.bt(748, 526, 'on Sonnet', { on: 1, wait: '@sonnet' }) + k.part('<path d="M890,518 H1146" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-dasharray="12 11" stroke-linecap="round"/>', { on: 1, cls: 'keep', wait: '@sonnet' });
    return { s: s, dy: 8 };
  };

  // step 15: the price of one run
  S[15] = function () {
    var A = 96, W = 600, X = 736, V = 448, s = t.paper(A, 112, W, 260, 'One test run', '#8793AC', { on: 0, now: ['2@run'] }) + t.note(A + 330, 196, 'each case', { on: 0 }, 'middle') + t.note(A + 500, 196, 'all cases', { on: 0 }, 'middle');
    s += [['Cases', '1', '200', 3, '@two', 3, '@hundred'], ['Tokens in', '6,000', '1.2 million', 4, '@six', 4, '@out'], ['Tokens out', '500', '0.1 million', 4, '@five', 4, '@out']].map(function (q, i) { var y = 242 + i * 50; return t.row(A, y, W, q[0], '', { on: 0, now: [q[3] + q[4]] }) + t.bt(A + 330, y, q[1], { on: q[3], wait: q[4] }, 'middle') + t.bt(A + 500, y, q[2], { on: q[5], wait: i ? L(4, '@out') + 300 : q[6] }, 'middle'); }).join('');
    s += t.paper(A, 396, W, 196, 'Price of one million tokens', '#A394B8', { on: 0, now: ['5@output'] }) + t.note(A + 330, 480, 'in', { on: 0 }, 'middle') + t.note(A + 500, 480, 'out', { on: 0 }, 'middle') + [['Sonnet 5.5', '$2', '$10'], ['Haiku 5.5', '$0.10', '$0.50']].map(function (q, i) { var y = 520 + i * 46; return t.row(A, y, W, q[0], '', { on: 0 }) + t.bt(A + 330, y, q[1], { on: 5, wait: '@output' }, 'middle') + t.bt(A + 500, y, q[2], { on: 5, now: ['5@five'], wait: '@five' }, 'middle'); }).join('');
    s += t.paper(X, 112, V, 480, 'Cost of the run', '#5E9698', { on: 6, now: ['6@costs'], wait: 0 }) + t.desk(ZOE, 960, 360, 2.3, { on: 0, off: 6, now: ['2@zoe', '3@she'] }, 'Zoe') + k.part('<path d="M' + (X + 40) + ',530 H' + (X + V - 40) + '" stroke="#8792A8" stroke-width="2.4"/>', { on: 6, wait: 0, cls: 'keep' }) + t.bt(X + 140, 566, 'Sonnet', { on: 6, wait: 0 }, 'middle') + t.bt(X + 310, 566, 'Haiku', { on: 6, wait: 0 }, 'middle');
    s += k.part('<rect x="' + (X + 90) + '" y="238" width="100" height="291" rx="8" fill="' + NAVY + '"/>', { on: 6, wait: '@costs', cls: 'keep' }) + t.bt(X + 140, 222, '$3.40', { on: 6, now: ['6@dollars'], wait: '@three' }, 'middle') + k.part('<rect x="' + (X + 260) + '" y="514" width="100" height="15" rx="4" fill="' + GREEN + '"/>', { on: 7, wait: '@costs', cls: 'keep' }) + t.bt(X + 310, 498, '$0.17', { on: 7, now: ['7@cents'], wait: '@seventeen' }, 'middle');
    return { s: s, dy: 6 };
  };

  // step 16: the budget
  S[16] = function () {
    var A = 96, W = 640, X = 776, V = 408, s = t.paper(A, 112, W, 300, 'The budget', '#5E9698', { on: 0, now: ['1@script'] }) + t.note(A + 370, 200, 'one chat turn', { on: 0 }, 'middle') + t.note(A + 540, 200, 'one month', { on: 0 }, 'middle');
    s += [['Sonnet 5.5', '$0.0195', '$117.00', 1], ['Haiku 5.5', '$0.0010', '$5.85', 1], ['Local model', '$0', '$0', 4]].map(function (q, i) { var y = 254 + i * 58; return t.row(A, y, W, q[0], '', { on: 0, now: i === 2 ? ['4@local'] : [] }) + t.bt(A + 370, y, q[1], { on: q[3], wait: i === 2 ? '@nothing' : '@turn' }, 'middle') + t.bt(A + 540, y, q[2], { on: q[3], wait: i === 2 ? '@nothing' : '@month' }, 'middle'); }).join('');
    s += t.paper(X, 112, V, 300, 'Per turn', '#8793AC', { on: 0, now: ['2@counts', '3@counts'] }) + [['Model calls', '3'], ['Tokens in', '7,500'], ['Tokens out', '450']].map(function (q, i) { return t.row(X, 212 + i * 54, V, q[0], q[1], { on: 0 }); }).join('') + t.txt(X + 24, 386, 'A guess', { on: 2, off: '3@traces', wait: '@guesses' }, { s: t.BADT }) + t.txt(X + 24, 386, 'Then: real counts', { on: 3, wait: '@real' }, { s: t.OKT });
    s += t.box(X, 500, V, 88, 'data', 'Traces of the helper', { on: 0, now: ['3@traces'] }) + t.ar('M' + (X + V / 2) + ',488 V436', [X + V / 2, 424], { on: 3, wait: '@puts' }, NAVY, { a: -90 });
    s += t.v(A + 150, 424, 488, { on: 5, wait: '@work' }) + t.v(A + 480, 424, 488, { on: 5, wait: '@policy' }) + hole(A, 500, 300, 88) + hole(A + 340, 500, 300, 88) + t.box(A, 500, 300, 88, 'code', 'Router', { on: 5, now: ['5@router'], wait: '@router' }) + t.box(A + 340, 500, 300, 88, 'chat', 'Policy path', { on: 5, now: ['5@policy'], wait: '@policy' });
    return { s: s, dy: 6 };
  };

  // step 17: what to remember
  S[17] = function () {
    var X = 96, R = [['Layers', 'One at a time, the write action last', 2, '@layer', '#8793AC'], ['Workflow or agent', 'An agent only where the steps are open', 3, '@workflow', '#A394B8'], ['Money rules', 'In code, never only in the prompt', 4, '@rule', '#C07F6E'], ['Choices', 'Write down the bad side too', 5, '@choice', '#5E9698'], ['Price', 'Know it before you build', 6, '@price', '#C9A66B']];
    var s = R.map(function (r, i) { return hole(X, 112 + i * 100, 540, 94) + t.card(X, 112 + i * 100, 540, [r[0], r[1]], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[4]); }).join('') + t.person(ZOE, 800, 320, 1.8, { on: 0 }, {}, 'Zoe') + t.paper(920, 140, 264, 220, 'The design', '#5E9698', { on: 0, now: ['1@design'] }) + ['1. Layers', '2. Money rules', '3. Choices', '4. Price'].map(function (q, i) { return t.txt(946, 226 + i * 38, q, { on: 0 }); }).join('');
    s += t.paper(690, 412, 494, 186, 'Now: the lab on the page', '#8793AC', { on: 7, now: ['7@lab'], wait: '@lab' }) + t.txt(716, 514, 'The script checks your design', { on: 7, wait: '@checks' }) + t.txt(716, 558, 'Each FAIL is an open decision', { on: 7, wait: '@missing' });
    return { s: s };
  };
})();
